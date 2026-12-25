'use strict';

const { readQuestions, collectQuestions, isReviewDocument, waitForQuestions, questionsReady } = require('./reader.js');
const { matchAnswer, isBooleanChoice } = require('./matcher.js');
const { applyAnswer, applyAnswerAsync } = require('./writer.js');
const { decodeDocumentInPlace, prepareDocumentFonts } = require('./font-codec.js');
const { delay, abortError } = require('../core/primitives.js');

function waitForResult(promise, signal) {
    if (!signal) return Promise.resolve(promise);
    return new Promise((resolve, reject) => {
        const cleanup = () => signal.removeEventListener('abort', cancel);
        const cancel = () => { cleanup(); reject(abortError()); };
        signal.addEventListener('abort', cancel, { once: true });
        Promise.resolve(promise).then(value => { cleanup(); resolve(value); }, error => { cleanup(); reject(error); });
        if (signal.aborted) cancel();
    });
}

function createQuestionWorkflow({ bank, settings, transport, unsafeWindow, answerCache, onLog, onQuestionProgress, waitIfPaused, onCollect, wait = delay, now = Date.now } = {}) {
    void transport;
    const log = (message, level = 'info') => { if (typeof onLog === 'function') onLog(message, level); };
    let running = null;
    let lastQueryEndedAt = null, queryDelay = 2000, queryFailures = 0;

    async function execute(document, { signal, useAi, apply = true } = {}) {
        try { await prepareDocumentFonts(document); decodeDocumentInPlace(document); } catch (_) {}
        let questions = readQuestions(document);
        const results = [];
        let stopped = false;
        const collectReview = async () => {
            try { await onCollect?.(document); } catch { /* Keep review pages available when collection is offline. */ }
            return { total: questions.length, matched: 0, answered: 0, accuracy: 0, results, stopped: Boolean(signal?.aborted), review: true };
        };
        if (signal?.aborted) return { total: questions.length, matched: 0, answered: 0, accuracy: 0, results, stopped: true };
        if (isReviewDocument(document)) return collectReview();
        if (typeof bank?.search !== 'function') throw new TypeError('A question-bank search client is required.');
        if (typeof bank.getToken === 'function' && !bank.getToken()) {
            log('请先连接题库并保存有效 Token。', 'warn');
            return { total: questions.length, answered: 0, accuracy: 0, results, stopped: true };
        }
        if (!questionsReady(questions) && !signal?.aborted) {
            try { questions = await waitForQuestions(document, { signal }); }
            catch (error) {
                if (error?.name !== 'AbortError') throw error;
                return { total: 0, answered: 0, accuracy: 0, results, stopped: true };
            }
        }
        // 超星章节测验部分题型选项存在延迟渲染，发现客观题空选项时自动重读一次
        if (!signal?.aborted && questions.some(question => ['single', 'multiple', 'judge'].includes(question.type) && !question.choices.length)) {
            try { await wait(600, signal); }
            catch (error) {
                if (error?.name === 'AbortError') return { total: questions.length, answered: 0, accuracy: 0, results, stopped: true };
                throw error;
            }
            const refreshed = readQuestions(document);
            if (refreshed.length) questions = refreshed;
        }
        if (signal?.aborted) return { total: questions.length, answered: 0, accuracy: 0, results, stopped: true };
        if (questions.some(question => question.encryptedFont)) {
            try {
                await prepareDocumentFonts(document);
                decodeDocumentInPlace(document);
                questions = await waitForQuestions(document, { signal, timeoutMs: 1500, settleMs: 75, requireDecoded: true });
            } catch (error) {
                if (error?.name === 'AbortError') return { total: questions.length, answered: 0, accuracy: 0, results, stopped: true };
                decodeDocumentInPlace(document);
                questions = readQuestions(document);
            }
        }
        if (isReviewDocument(document)) return collectReview();
        // Start collection alongside answering; retain the page snapshot until it is sent.
        let collection;
        try { collection = Promise.resolve(onCollect?.(document)).catch(() => {}); } catch { collection = Promise.resolve(); }
        for (let qIndex = 0; qIndex < questions.length; qIndex++) {
            const question = questions[qIndex];
            if (signal?.aborted) { stopped = true; break; }
            if (typeof waitIfPaused === 'function') {
                try { await waitIfPaused(signal); }
                catch (error) {
                    if (signal?.aborted || error?.name === 'AbortError') { stopped = true; break; }
                    throw error;
                }
            }
            if (signal?.aborted) { stopped = true; break; }
            if (question.encryptedFont) {
                results.push({ id: question.id, matched: false, answer: '', applied: false, reason: 'encrypted-font', fatal: false });
                onQuestionProgress?.({ index: qIndex, total: questions.length, id: question.id, status: 'miss', title: question.title, options: question.options, answer: '', analysis: '', element: question.element });
                log('题目 ' + question.id + '：加密字体未还原，已跳过查询；页面字体可能尚未加载或当前字形不受支持，请重新加载题目后重试。', 'warn');
                continue;
            }
            onQuestionProgress?.({ index: qIndex, total: questions.length, id: question.id, status: 'searching', title: question.title, options: question.options, answer: '', analysis: '', element: question.element });

            const apiType = isBooleanChoice(question) ? 'judge'
                : question.type === 'matching' ? 'answer'
                : ['single', 'multiple', 'fill', 'judge', 'answer'].includes(question.type) ? question.type
                : 'unknown';
            const queryTitle = question.queryTitle || question.title;
            const queryOptions = ['fill', 'answer'].includes(apiType) ? [] : question.options.slice();

            const cooldown = lastQueryEndedAt === null ? 0 : Math.max(0, queryDelay - (now() - lastQueryEndedAt));
            if (cooldown) {
                try {
                    await wait(cooldown, signal);
                    await waitIfPaused?.(signal);
                } catch (error) {
                    if (signal?.aborted || error?.name === 'AbortError') { stopped = true; break; }
                    throw error;
                }
            }
            if (signal?.aborted) { stopped = true; break; }
            let response;
            try {
                const ai = useAi ?? settings?.get?.('doAI', true) ?? true;
                response = await bank.search({
                    title: queryTitle, options: queryOptions, type: apiType, use_ai: ai === true,
                }, {
                    signal,
                    onTimeoutRetry: ms => log('题目 ' + question.id + '：题库查询超时，' + ms / 1000 + ' 秒后重试本题，沿用原请求标识。'),
                });
                const queryFailed = Number(response?.code) !== 1 && response?.reason !== 'not-found';
                queryFailures = queryFailed ? queryFailures + 1 : 0;
                queryDelay = queryFailed ? Math.min(60000, 5000 * 2 ** (queryFailures - 1)) : 2000;
                if (signal?.aborted) { stopped = true; break; }
                const successful = Number(response?.code) === 1;
                const answer = successful ? response.data : '';
                const answerFormat = response?.answer_format || 'text';
                const analysis = typeof response?.analysis === 'string' ? response.analysis : '';
                const isAi = response?.metadata?.is_ai === true || response?.msg === 'ai';
                if (successful) {
                    answerCache?.save?.({ title: question.title, options: queryOptions, type: apiType, answer, answer_format: answerFormat, analysis, is_ai: isAi, saved: response?.metadata?.saved });
                }
                const matched = successful ? matchAnswer(question, answer, { answerFormat }) : { matched: false, reason: response?.reason || 'not-found' };
                const outcome = matched.matched && apply ? await applyAnswerAsync(question, answer, { unsafeWindow, answerFormat }) : { ...matched, applied: false };
                results.push({ id: question.id, hit: successful, matched: outcome.matched, answer, answer_format: answerFormat, applied: outcome.applied, reason: outcome.reason || '', fatal: response?.fatal === true, analysis, metadata: response?.metadata ? { ...response.metadata } : {} });
                const progressStatus = successful && outcome.matched && (!apply || outcome.applied) ? (isAi ? 'ai' : 'bank') : 'miss';
                onQuestionProgress?.({ index: qIndex, total: questions.length, id: question.id, status: progressStatus, title: question.title, options: question.options, answer, analysis, source: isAi ? 'AI' : successful ? '题库' : '未命中', element: question.element });
                const reasons = { 'empty-answer': '参考答案为空', 'blank-count': '参考答案数量与填空数量不符', 'unsupported-type': '暂不支持此题型', 'answer-count': '参考答案数量与题型不符', 'ambiguous-option': '存在同名选项，无法唯一确定答案', 'unmatched-option': '参考答案与当前选项不符', 'unavailable-editor': '当前题目编辑器暂未就绪' };
                const failureMessage = !successful ? response?.msg || '题库未返回参考答案' : '题库已命中，' + (reasons[outcome.reason] || '尚未确认填写') + '，请人工核对。';
                const answerKind = isAi ? 'AI 参考答案' : '参考答案';
                const aiNotice = isAi ? '请核实 AI 参考结果。' : '';
                if (successful && !outcome.applied && apply) log('题目 ' + question.id + ' 的' + (answerFormat === 'letters' ? '上游选项' : answerKind) + '：' + String(answer), 'info');
                if (successful && !outcome.matched && question.choices.length) {
                    log('题目 ' + question.id + ' 的当前选项：' + question.choices.map((choice, index) => (choice.letter || String.fromCharCode(65 + index)) + ' ' + choice.text.slice(0, 1000)).join('；'), 'warn');
                }
                log(outcome.matched ? '题目 ' + question.id + (outcome.applied ? ' 已填写' + answerKind + '。' : apply ? ' 已找到' + answerKind + '，但未确认写入，请人工核对。' : ' 已找到' + answerKind + '。') + aiNotice : '题目 ' + question.id + '：' + failureMessage, outcome.matched && (!apply || outcome.applied) ? 'info' : 'warn');
                if (response?.fatal) { stopped = true; log(response.msg || '题库已停止查询，请检查账户或额度。', 'warn'); break; }
            } catch (error) {
                if (signal?.aborted || error?.name === 'AbortError') { stopped = true; break; }
                queryFailures++;
                queryDelay = Math.min(60000, 5000 * 2 ** (queryFailures - 1));
                results.push({ id: question.id, matched: false, answer: '', applied: false, reason: 'search-failed' });
                onQuestionProgress?.({ index: qIndex, total: questions.length, id: question.id, status: 'miss', title: question.title, options: question.options, answer: '', analysis: '', source: '查询失败', element: question.element });
                log('题目 ' + question.id + ' 查询失败。', 'warn');
            } finally {
                try { if (!signal?.aborted) await waitForResult(bank.refreshBalance?.(), signal); } catch (_) { /* A free balance failure does not invalidate an answer. */ }
                lastQueryEndedAt = now();
            }
        }
        if (!signal?.aborted) {
            try { await waitForResult(collection, signal); }
            catch (error) { if (signal?.aborted || error?.name === 'AbortError') stopped = true; else throw error; }
        }
        if (signal?.aborted) stopped = true;
        const answered = results.filter(result => result.matched && (!apply || result.applied)).length;
        return { total: questions.length, matched: results.filter(result => result.hit).length, answered, accuracy: questions.length ? answered / questions.length * 100 : 0, results, stopped };
    }

    return {
        read: readQuestions,
        collect: collectQuestions,
        run(document, options) {
            if (running) return running;
            running = execute(document, options).finally(() => { running = null; });
            return running;
        },
    };
}

module.exports = { createQuestionWorkflow, readQuestions, applyAnswer, applyAnswerAsync, collectQuestions };

