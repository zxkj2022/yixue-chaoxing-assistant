'use strict';

const { normalizeType, stripOptionLabel, matchAnswer, isBooleanChoice, normalizeBooleanOptions, isEditorNoiseText, dedupeDirtyJudgeOptions, extractSubTypeLabel, formatQueryTitle } = require('../questions/matcher');
const { applyAnswerAsync } = require('../questions/writer');
const { visibleText, cleanTitle } = require('../questions/reader');
const { delay, abortError } = require('../core/primitives');

function setNativeInputValue(element, value) {
    if (!element) return false;
    const view = element.ownerDocument?.defaultView;
    const proto = element.tagName === 'TEXTAREA' ? view?.HTMLTextAreaElement?.prototype : view?.HTMLInputElement?.prototype;
    const setter = proto && Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (typeof setter === 'function') setter.call(element, value);
    else element.value = value;
    if (view?.Event) {
        element.dispatchEvent(new view.Event('focus', { bubbles: true }));
        element.dispatchEvent(new view.Event('input', { bubbles: true }));
        element.dispatchEvent(new view.Event('change', { bubbles: true }));
        element.dispatchEvent(new view.Event('blur', { bubbles: true }));
    }
    return true;
}

function fillQuillEditor(element, value) {
    if (!element) return false;
    const doc = element.ownerDocument;
    const view = doc?.defaultView;
    const lines = String(value ?? '').split(/\r?\n/);
    element.replaceChildren(...lines.map(line => {
        const p = doc.createElement('p');
        p.textContent = line;
        return p;
    }));
    if (view?.Event) {
        element.dispatchEvent(new view.Event('input', { bubbles: true }));
        element.dispatchEvent(new view.Event('change', { bubbles: true }));
        element.dispatchEvent(new view.Event('blur', { bubbles: true }));
    }
    return true;
}

function fillTinymceEditor(element, value, unsafeWindow) {
    const id = element?.id || element?.getAttribute?.('id') || '';
    const tinymce = unsafeWindow?.tinymce;
    const editor = (id && tinymce?.get?.(id)) || tinymce?.activeEditor || null;
    if (editor && typeof editor.setContent === 'function') {
        editor.setContent('<p>' + String(value ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(/\r?\n/g, '<br>') + '</p>');
        try { editor.fire?.('change'); editor.fire?.('input'); editor.save?.(); } catch (_) {}
        return true;
    }
    const iframe = id ? element?.ownerDocument?.getElementById?.(id + '_ifr') : element?.parentElement?.querySelector?.('iframe');
    const body = iframe?.contentDocument?.body;
    if (body) {
        body.textContent = String(value ?? '');
        const view = iframe.contentWindow;
        if (view?.Event) {
            body.dispatchEvent(new view.Event('input', { bubbles: true }));
            body.dispatchEvent(new view.Event('blur', { bubbles: true }));
        }
        return true;
    }
    return false;
}

function fillUeditorIframe(element, value, unsafeWindow) {
    const id = element?.id?.replace(/_iframe$/, '') || element?.getAttribute?.('name') || '';
    const ue = id ? unsafeWindow?.UE?.getEditor?.(id) : null;
    if (ue && typeof ue.setContent === 'function') {
        ue.setContent('<p>' + String(value ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(/\r?\n/g, '<br>') + '</p>');
        try { ue.fireEvent?.('contentChange'); } catch (_) {}
        return true;
    }
    const body = element?.tagName === 'IFRAME' ? element.contentDocument?.body : element?.querySelector?.('iframe')?.contentDocument?.body;
    if (body) {
        const doc = body.ownerDocument;
        const lines = String(value ?? '').split(/\r?\n/);
        body.replaceChildren(...lines.map(line => {
            const p = doc.createElement('p');
            p.textContent = line;
            return p;
        }));
        const view = doc.defaultView;
        if (view?.Event) {
            body.dispatchEvent(new view.Event('input', { bubbles: true }));
            body.dispatchEvent(new view.Event('compositionend', { bubbles: true }));
            body.dispatchEvent(new view.Event('blur', { bubbles: true }));
        }
        return true;
    }
    return false;
}

// 学堂在线等平台偶发将两个选项合并在同一段落中（如 "A. 选项一 B. 选项二"），按字母标号拆分便于匹配
function splitMergedOptionText(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const matches = [...clean.matchAll(/(?:^|\s)([A-H])\s*[.、．:：)）]\s*/g)];
    if (matches.length < 2) return [stripOptionLabel(clean)];
    const parts = [];
    for (let i = 0; i < matches.length; i++) {
        const start = matches[i].index + matches[i][0].length;
        const end = i + 1 < matches.length ? matches[i + 1].index : clean.length;
        const body = clean.slice(start, end).trim();
        if (body) parts.push({ letter: matches[i][1].toUpperCase(), text: body });
    }
    return parts.length >= 2 ? parts : [stripOptionLabel(clean)];
}

function queryFirst(root, selectors) {
    for (const sel of [].concat(selectors || [])) {
        if (!sel) continue;
        try {
            const node = root.querySelector(sel);
            if (node) return node;
        } catch (_) {}
    }
    return null;
}

function queryAllDedup(root, selectors) {
    const found = [];
    const seen = new Set();
    for (const sel of [].concat(selectors || [])) {
        if (!sel) continue;
        try {
            for (const el of root.querySelectorAll(sel)) {
                if (!seen.has(el) && !el.closest('#yixue-ui-root,[data-yixue-course-ui]')) {
                    seen.add(el);
                    found.push(el);
                }
            }
        } catch (_) {}
    }
    return found.filter(el => !found.some(other => other !== el && other.contains(el)));
}

function readProfileQuestions(document, profile) {
    if (!document?.querySelectorAll || !profile) return [];
    const roots = queryAllDedup(document, profile.roots);
    return roots.map((root, idx) => {
        const titleNode = queryFirst(root, profile.title);
        const titleRaw = titleNode ? visibleText(titleNode) : visibleText(root);
        const title = cleanTitle(titleRaw);
        if (!title) return null;

        let rawType = typeof profile.typeFrom === 'function' ? profile.typeFrom(root) : '';
        if (!rawType) {
            const typeNode = queryFirst(root, profile.type);
            rawType = typeNode ? visibleText(typeNode) : '';
        }
        let type = normalizeType(rawType);
        if (type === 'unknown') type = normalizeType(titleRaw);

        const optEls = ['fill', 'answer'].includes(type) ? [] : queryAllDedup(root, profile.options);
        const rawChoices = [];
        optEls.forEach((el, optIdx) => {
            if (el.closest('.edui-editor,.edui-toolbar,.ql-toolbar,.tox-toolbar,.tox-tinymce')) return;
            const input = el.matches('input[type="radio"],input[type="checkbox"]') ? el : el.querySelector('input[type="radio"],input[type="checkbox"]');
            const textNode = queryFirst(el, profile.optionText) || el;
            const rawOpt = visibleText(textNode, { excludeMarkers: true }) || visibleText(el, { excludeMarkers: true });
            const explicitLetter = String(input?.value || el.getAttribute('data-letter') || '').trim().toUpperCase();
            const letter = /^[A-Z]$/.test(explicitLetter) ? explicitLetter : String.fromCharCode(65 + optIdx);
            const parts = profile.splitMergedOptions ? splitMergedOptionText(rawOpt) : [stripOptionLabel(rawOpt)];
            if (parts.length > 1 && typeof parts[0] === 'object') {
                parts.forEach(part => {
                    if (part.text && !isEditorNoiseText(part.text)) rawChoices.push({ index: rawChoices.length, letter: part.letter, text: part.text, element: el, input });
                });
            } else {
                const text = typeof parts[0] === 'string' ? parts[0] : stripOptionLabel(rawOpt);
                if (text && !isEditorNoiseText(text)) rawChoices.push({ index: rawChoices.length, letter, text, element: el, input });
            }
        });

        const blankEls = queryAllDedup(root, profile.blanks);
        const fields = blankEls.map(el => {
            const kind = el.matches('.ql-editor') ? 'quill'
                : el.closest('.tinymce-editor,.tox-tinymce') ? 'tinymce'
                : (el.tagName === 'IFRAME' || el.matches('.edui-editor')) ? 'ueditor'
                : (el.isContentEditable || el.getAttribute('contenteditable') === 'true') ? 'contenteditable'
                : 'input';
            return { kind, element: el, id: el.id || '' };
        });

        let choices = dedupeDirtyJudgeOptions(rawChoices, type).map((choice, i) => ({ ...choice, index: i }));
        if (type === 'unknown' && choices.length) {
            type = root.querySelector('input[type="checkbox"],.el-checkbox,.ivu-checkbox,.ant-checkbox-input,[role="checkbox"]') ? 'multiple' : 'single';
        }
        if (type === 'unknown' && fields.length) {
            type = fields.some(f => f.kind === 'quill' || f.kind === 'tinymce' || f.kind === 'ueditor' || f.element.tagName === 'TEXTAREA') ? 'answer' : 'fill';
        }
        if (['fill', 'answer'].includes(type)) choices = [];

        const booleanOptions = normalizeBooleanOptions({ type, choices });
        if (booleanOptions) {
            choices.forEach((choice, i) => {
                choice.text = booleanOptions[i].text;
                choice.letter = booleanOptions[i].letter;
            });
        }

        const subType = extractSubTypeLabel(rawType, titleRaw) || (type === 'matching' ? '连线题' : '');
        const queryTitle = formatQueryTitle(title, subType);
        const encryptedFont = typeof profile.isEncrypted === 'function' ? Boolean(profile.isEncrypted(root)) : false;
        const id = root.dataset?.questionId || root.id || `${profile.id || 'q'}-${idx + 1}`;
        return {
            id,
            title,
            subType,
            queryTitle,
            type,
            options: ['fill', 'answer'].includes(type) ? [] : choices.map(c => c.text),
            choices,
            fields,
            matchingBoxes: [],
            subQuestions: [],
            element: root,
            assets: [],
            host: null,
            encryptedFont,
        };
    }).filter(Boolean);
}

async function applyUniversalAnswer(question, answer, { unsafeWindow, answerFormat = 'text' } = {}) {
    const type = normalizeType(question.type);
    if ((type === 'fill' || type === 'answer') && question.fields?.length) {
        const match = matchAnswer(question, answer, { answerFormat });
        if (!match.matched) return { ...match, applied: false };
        let ok = true;
        question.fields.forEach((field, index) => {
            const value = match.values[index] ?? match.values[0] ?? '';
            if (field.kind === 'quill') ok = fillQuillEditor(field.element, value) && ok;
            else if (field.kind === 'tinymce') ok = fillTinymceEditor(field.element, value, unsafeWindow) && ok;
            else if (field.kind === 'ueditor') ok = fillUeditorIframe(field.element, value, unsafeWindow) && ok;
            else if (field.kind === 'contenteditable') { field.element.textContent = value; }
            else ok = setNativeInputValue(field.element, value) && ok;
        });
        return { ...match, applied: ok };
    }
    return applyAnswerAsync(question, answer, { unsafeWindow, answerFormat });
}

function createUniversalQuiz({
    profile,
    bank,
    settings,
    unsafeWindow,
    answerCache,
    onLog = () => {},
    onQuestionProgress,
    waitIfPaused,
    wait = delay,
    now = Date.now,
} = {}) {
    let lastQueryAt = null;

    async function run(document, { signal, apply = true } = {}) {
        if (signal?.aborted) return { total: 0, matched: 0, answered: 0, accuracy: 0, results: [], stopped: true };
        if (typeof profile.preDecode === 'function') {
            try { await profile.preDecode(document); } catch (_) {}
        }
        if (profile.captcha && document.querySelector(profile.captcha)) {
            onLog(`${profile.name || profile.id}：检测到风控人机校验，已暂停答题，请手动验证后重试。`, 'warning');
            return { total: 0, matched: 0, answered: 0, accuracy: 0, results: [], stopped: true };
        }
        if (typeof bank?.search !== 'function' || (typeof bank.getToken === 'function' && !bank.getToken())) {
            onLog('请先连接题库并保存有效 Token。', 'warning');
            return { total: 0, matched: 0, answered: 0, accuracy: 0, results: [], stopped: true };
        }
        const questions = typeof profile.read === 'function' ? profile.read(document) : readProfileQuestions(document, profile);
        const results = [];
        let stopped = false;

        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            if (signal?.aborted) { stopped = true; break; }
            if (typeof waitIfPaused === 'function') {
                try { await waitIfPaused(signal); }
                catch (err) { if (signal?.aborted || err?.name === 'AbortError') { stopped = true; break; } throw err; }
            }
            if (q.encryptedFont) {
                results.push({ id: q.id, matched: false, applied: false, reason: 'encrypted-font' });
                onQuestionProgress?.({ index: i, total: questions.length, id: q.id, status: 'miss', title: q.title, options: q.options, answer: '', source: '加密字体未还原', element: q.element });
                onLog(`题目 ${q.id}：加密字体尚未还原，为避免误答已跳过。`, 'warning');
                continue;
            }
            onQuestionProgress?.({ index: i, total: questions.length, id: q.id, status: 'searching', title: q.title, options: q.options, answer: '', element: q.element });
            const cooldown = lastQueryAt === null ? 0 : Math.max(0, 1500 - (now() - lastQueryAt));
            if (cooldown) {
                try { await wait(cooldown, signal); }
                catch (err) { if (signal?.aborted || err?.name === 'AbortError') { stopped = true; break; } throw err; }
            }
            const apiType = isBooleanChoice(q) ? 'judge'
                : q.type === 'matching' ? 'answer'
                : ['single', 'multiple', 'fill', 'judge', 'answer'].includes(q.type) ? q.type : 'unknown';
            const queryTitle = q.promptTitle || q.queryTitle || q.title;
            const queryOptions = ['fill', 'answer'].includes(apiType) ? [] : q.options.slice();
            const useAi = settings?.get?.('doAI', true) !== false;
            try {
                const res = await bank.search({ title: queryTitle, options: queryOptions, type: apiType, use_ai: useAi }, { signal });
                lastQueryAt = now();
                if (signal?.aborted) { stopped = true; break; }
                const ok = Number(res?.code) === 1;
                const answer = ok ? res.data : '';
                const answerFormat = res?.answer_format || 'text';
                const analysis = typeof res?.analysis === 'string' ? res.analysis : '';
                const isAi = res?.metadata?.is_ai === true || res?.msg === 'ai';
                if (ok) answerCache?.save?.({ title: q.title, options: queryOptions, type: apiType, answer, answer_format: answerFormat, analysis, is_ai: isAi, saved: res?.metadata?.saved });
                let outcome;
                if (!ok) {
                    outcome = { matched: false, applied: false, reason: res?.reason || 'not-found' };
                } else if (typeof q.customApply === 'function') {
                    const applied = apply ? Boolean(await q.customApply(answer, { unsafeWindow })) : false;
                    outcome = { matched: true, applied };
                } else {
                    outcome = apply ? await applyUniversalAnswer(q, answer, { unsafeWindow, answerFormat }) : { ...matchAnswer(q, answer, { answerFormat }), applied: false };
                }
                results.push({ id: q.id, hit: ok, matched: outcome.matched, applied: outcome.applied, answer, analysis, fatal: res?.fatal === true });
                const status = ok && outcome.matched && (!apply || outcome.applied) ? (isAi ? 'ai' : 'bank') : 'miss';
                onQuestionProgress?.({ index: i, total: questions.length, id: q.id, status, title: q.title, options: q.options, answer, analysis, source: isAi ? 'AI' : ok ? '题库' : '未命中', element: q.element });
                onLog(outcome.matched && outcome.applied ? `题目 ${q.id} 已填写参考答案。` : `题目 ${q.id}：${ok ? '已找到答案但未确认写入，请人工核对。' : (res?.msg || '题库未命中。')}`, outcome.matched && outcome.applied ? 'info' : 'warning');
                if (res?.fatal) { stopped = true; break; }
            } catch (err) {
                lastQueryAt = now();
                if (signal?.aborted || err?.name === 'AbortError') { stopped = true; break; }
                results.push({ id: q.id, hit: false, matched: false, applied: false, reason: 'search-failed' });
                onLog(`题目 ${q.id} 查询失败：${err?.message || err}`, 'warning');
            }
        }
        const answered = results.filter(r => r.matched && (!apply || r.applied)).length;
        return { total: questions.length, matched: results.filter(r => r.hit).length, answered, accuracy: questions.length ? (answered / questions.length) * 100 : 0, results, stopped };
    }

    return {
        read: doc => (typeof profile.read === 'function' ? profile.read(doc) : readProfileQuestions(doc, profile)),
        run,
    };
}

module.exports = {
    createUniversalQuiz,
    readProfileQuestions,
    applyUniversalAnswer,
    splitMergedOptionText,
    setNativeInputValue,
    fillQuillEditor,
    fillTinymceEditor,
    fillUeditorIframe,
};
