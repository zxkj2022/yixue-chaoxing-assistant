'use strict';

const { createUniversalWatch } = require('./universal-watch');
const { createUniversalQuiz } = require('./universal-quiz');
const { delay, abortError } = require('../core/primitives');

function classifyQingshu(href) {
    try {
        const url = new URL(href);
        if (!/(^|\.)qingshuxuetang\.com$/i.test(url.hostname)) return '';
        const full = url.pathname + url.search;
        if (/ExercisePaper|ExamPaper|Homework|Quiz/i.test(full)) return 'quiz';
        if (/\/Student\/Course\/(?:CourseStudy|CourseShow)/i.test(url.pathname)) return 'study';
        return 'entry';
    } catch (_) { return ''; }
}

function qingshuCourseKey(href) {
    try {
        const url = new URL(href);
        const cid = url.searchParams.get('courseId') || '';
        const pid = url.searchParams.get('teachPlanId') || url.searchParams.get('classId') || '';
        return cid ? `qs:${cid}:${pid}` : 'qs:' + url.hostname + url.pathname;
    } catch (_) { return ''; }
}

function parseQingshuContext(href) {
    try {
        const url = new URL(href);
        const seg = url.pathname.split('/').filter(Boolean)[0] || '';
        const schoolPrefix = seg && !/^Student$/i.test(seg) ? '/' + seg : '';
        return {
            origin: url.origin,
            apiBase: url.origin + schoolPrefix,
            teachPlanId: url.searchParams.get('teachPlanId') || url.searchParams.get('classId') || '',
            courseId: url.searchParams.get('courseId') || '',
            periodId: url.searchParams.get('periodId') || '',
            nodeId: url.searchParams.get('nodeId') || 'kcjs_1_1',
            quizId: url.searchParams.get('quizId') || url.searchParams.get('paperId') || '',
            isProtocolPage: /\/Student\/Course\/CourseStudy/i.test(url.pathname),
        };
    } catch (_) {
        return { origin: '', apiBase: '', teachPlanId: '', courseId: '', periodId: '', nodeId: 'kcjs_1_1', quizId: '', isProtocolPage: false };
    }
}

function buildMultipart(fields) {
    const boundary = '----YixueQs' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    let body = '';
    for (const [key, val] of Object.entries(fields || {})) {
        body += `--${boundary}\r\nContent-Disposition: form-data; name="${key}"\r\n\r\n${val == null ? '' : val}\r\n`;
    }
    body += `--${boundary}--\r\n`;
    return { body, contentType: `multipart/form-data; boundary=${boundary}` };
}

function createQingshuAdapter({ document, window = document?.defaultView, settings, bank, answerCache, unsafeWindow, attentionGuard, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused, fetchApi, wait = delay } = {}) {
    const log = (message, tone = 'info') => { (onLog || (m => emit({ type: 'log', message: m, tone })))(message, tone); };

    async function qsFetch(ctx, endpoint, { method = 'GET', json, multipart } = {}) {
        const target = new URL(endpoint, (ctx.apiBase || 'https://www.qingshuxuetang.com') + '/');
        target.searchParams.set('_t', String(Date.now()));
        const headers = { Accept: '*/*', 'X-Requested-With': 'XMLHttpRequest' };
        let body;
        if (json !== undefined) {
            headers['Content-Type'] = 'application/json; charset=utf-8';
            body = JSON.stringify(json);
        } else if (multipart !== undefined) {
            const packed = buildMultipart(multipart);
            headers['Content-Type'] = packed.contentType;
            body = packed.body;
        }
        const raw = typeof fetchApi === 'function'
            ? await fetchApi(target.href, { method, headers, body })
            : await (async () => {
                const res = await window.fetch(target.href, { method, headers, body, credentials: 'include' });
                return { status: res.status, text: await res.text() };
            })();
        if (raw.status === 401 || raw.status === 403) throw new Error('青书登录已失效，请重新登录');
        if (raw.status === 429) throw new Error('青书请求过于频繁（429），已暂停');
        if (raw.status < 200 || raw.status >= 300) throw new Error(`青书接口返回 HTTP ${raw.status}`);
        let parsed = {};
        try { parsed = JSON.parse(raw.text || '{}'); } catch (_) {}
        return parsed;
    }

    function createProtocolStudy({ stepSeconds = 60, totalSeconds = 300, intervalMs = 30000 } = {}) {
        let running = false;
        let paused = false;
        let status = 'idle';
        let ctrl = null;
        const publish = () => emit({ type: 'state', id: 'qingshu', name: '青书学堂', status, running, paused, blocked: '', rate: 1 });

        async function loop() {
            const ctx = parseQingshuContext(window?.location?.href || '');
            if (!ctx.courseId || !ctx.teachPlanId) {
                status = 'waiting';
                log('青书学堂：当前地址缺少 courseId/teachPlanId，请从课程学习页进入。', 'warning');
                publish();
                running = false;
                return;
            }
            try {
                status = 'playing';
                publish();
                const begin = await qsFetch(ctx, 'Student/Course/UploadStudyRecordBegin', {
                    method: 'POST',
                    json: {
                        classId: ctx.teachPlanId,
                        courseId: ctx.courseId,
                        contentId: ctx.nodeId,
                        contentType: 11,
                        periodId: ctx.periodId,
                        position: 0,
                        detectId: null,
                    },
                });
                const recordId = begin?.data && typeof begin.data === 'object' ? (begin.data.recordId || begin.data.id) : begin?.data;
                if (!recordId) throw new Error(begin?.message || '青书未返回学习记录号');
                log(`青书学堂：已开启协议学习记录（${ctx.nodeId}，recordId=${recordId}）。`);

                let pos = 0;
                while (running && !ctrl.signal.aborted && pos < totalSeconds) {
                    while (paused && running && !ctrl.signal.aborted) await wait(500, ctrl.signal);
                    if (!running || ctrl.signal.aborted) break;
                    await wait(intervalMs, ctrl.signal);
                    pos = Math.min(totalSeconds, pos + stepSeconds);
                    const done = pos >= totalSeconds;
                    await qsFetch(ctx, 'Student/Course/UploadStudyRecordContinue', {
                        method: 'POST',
                        multipart: { recordId: String(recordId), end: done ? 'true' : 'false', position: String(pos), timeOutConfirm: 'true' },
                    });
                    log(`青书学堂：协议心跳已上报（${pos}/${totalSeconds} 秒）。`);
                }
                if (running && !ctrl.signal.aborted) {
                    status = 'finished';
                    running = false;
                    log('青书学堂：当前节协议学习上报完成。', 'success');
                    publish();
                }
            } catch (error) {
                if (error?.name !== 'AbortError') log('青书学堂协议上报异常：' + (error?.message || error), 'warning');
                status = 'stopped';
                running = false;
                publish();
            }
        }

        return {
            start() {
                if (running) { paused = false; status = 'playing'; publish(); return; }
                running = true; paused = false; ctrl = new AbortController();
                signal?.addEventListener?.('abort', () => ctrl?.abort(abortError()), { once: true });
                void loop();
            },
            pause(v = true) { paused = Boolean(v); status = paused ? 'paused' : 'playing'; publish(); },
            resume() { paused = false; if (!running) this.start(); else { status = 'playing'; publish(); } },
            next() { log('青书学堂：协议模式正在按当前节上报，如需换节请切换目录或加入多课队列。'); },
            stop() { running = false; paused = false; status = 'stopped'; ctrl?.abort(abortError()); publish(); },
            destroy() { this.stop(); },
            snapshot: () => ({ id: 'qingshu', name: '青书学堂', status, running, paused }),
        };
    }

    function createStudy(opts) {
        const ctx = parseQingshuContext(window?.location?.href || '');
        if (ctx.isProtocolPage) return createProtocolStudy(opts);
        return createUniversalWatch({
            id: 'qingshu',
            name: '青书学堂',
            document,
            window,
            settings,
            signal,
            attentionGuard,
            emit,
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            nextSelectors: ['.next-btn:not([disabled])', '[class*="next"]:not([disabled])'],
        });
    }

    function createQuiz() {
        const profile = {
            id: 'qingshu',
            name: '青书学堂',
            roots: ['.question-detail-container', '.question_item', '.exercise-question', '.test_item'],
            title: ['.question-detail-description', '.question_title', '.title', 'h4, h3'],
            type: ['.question-detail-type', '.question_type', '.type'],
            options: ['.question-detail-options label', '.question-detail-options li', '.options li', 'label'],
            optionText: ['.question-detail-option-desc', '.option-text'],
            blanks: ['textarea', 'input[type="text"]'],
        };
        return createUniversalQuiz({
            profile,
            bank,
            settings,
            unsafeWindow,
            answerCache,
            onLog: log,
            onQuestionProgress,
            waitIfPaused,
        });
    }

    return {
        id: 'qingshu',
        name: '青书学堂',
        createStudy,
        createProtocolStudy,
        createQuiz,
        courseKey: qingshuCourseKey,
    };
}

module.exports = { classifyQingshu, qingshuCourseKey, parseQingshuContext, buildMultipart, createQingshuAdapter };
