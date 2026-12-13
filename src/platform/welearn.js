'use strict';

const { createUniversalWatch } = require('./universal-watch');
const { createUniversalQuiz, setNativeInputValue } = require('./universal-quiz');
const { visibleText, cleanTitle } = require('../questions/reader');

const WELEARN_CHANNEL = 'yixue-welearn-v1';
const COURSEWARE_ORIGIN = 'https://centercourseware.sflep.com';
const PARENT_ORIGIN = 'https://welearn.sflep.com';
const OPEN_ANSWER_RE = /answers?\s+(?:will|may)\s+vary/i;

function classifyWelearn(href) {
    try {
        const url = new URL(href);
        if (/^centercourseware\.sflep\.com$/i.test(url.hostname)) return 'frame';
        if (/^welearn\.sflep\.com$/i.test(url.hostname)) {
            if (/\/student\/(?:StudyCourse|TryCourse)\.aspx/i.test(url.pathname)) return 'study';
            return 'entry';
        }
        return '';
    } catch (_) { return ''; }
}

function welearnCourseKey(href) {
    try {
        const url = new URL(href);
        const cid = url.searchParams.get('cid') || url.searchParams.get('courseId') || '';
        return cid ? `welearn:${cid}` : 'welearn:' + url.hostname + url.pathname;
    } catch (_) { return ''; }
}

function parseWordLimit(text) {
    const m = String(text || '').match(/(?:at least|no (?:less|fewer) than|minimum of)\s+(\d{2,4})\s+words/i);
    return m ? Number(m[1]) : 0;
}

function parseAngularDataHtml(html) {
    const map = new Map();
    if (typeof html !== 'string' || !html.trim() || typeof DOMParser !== 'function') return map;
    try {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        [...doc.querySelectorAll('et-item[uuid]')].forEach(item => {
            const uuid = item.getAttribute('uuid');
            if (!uuid) return;
            const controls = [...item.querySelectorAll('et-choice, et-tof, et-blank, et-mark, et-matching')];
            controls.forEach((ctrl, idx) => {
                const keyId = `u${uuid}_${idx}`;
                const tag = ctrl.tagName.toLowerCase();
                if (tag === 'et-choice' || tag === 'et-tof' || tag === 'et-matching') {
                    const key = String(ctrl.getAttribute('key') || '').trim();
                    if (key && !OPEN_ANSWER_RE.test(key)) map.set(keyId, key);
                } else if (tag === 'et-mark') {
                    const raw = ctrl.innerHTML || '';
                    const marks = [];
                    let pos = 0;
                    for (const token of raw.split(/(\||\^)/)) {
                        if (token === '|') marks.push(pos);
                        else if (token === '^') pos++;
                    }
                    if (marks.length) map.set(keyId, marks.join(','));
                } else if (tag === 'et-blank') {
                    const keyNode = ctrl.querySelector(':scope > .wrapper > .key, .key');
                    const key = String(keyNode?.textContent || ctrl.getAttribute('key') || '').trim();
                    if (key && !OPEN_ANSWER_RE.test(key)) map.set(keyId, key);
                }
            });
        });
    } catch (_) {}
    return map;
}

function patchWelearnIframeAutoplay(document) {
    let patched = 0;
    try {
        document.querySelectorAll('iframe').forEach(frame => {
            const src = frame.getAttribute('src') || '';
            if (!/centercourseware\.sflep\.com/i.test(src) && !frame.id?.includes('content')) return;
            const allow = frame.getAttribute('allow') || '';
            if (!allow.includes('autoplay')) {
                frame.setAttribute('allow', (allow ? allow + '; ' : '') + `autoplay ${COURSEWARE_ORIGIN}`);
                patched++;
            }
        });
    } catch (_) {}
    return patched;
}

function extractLegacyLocalAnswer(node) {
    const sol = String(node.getAttribute?.('data-solution') || '').trim();
    if (sol && !OPEN_ANSWER_RE.test(sol)) return sol;
    const resNode = node.querySelector?.('[data-itemtype="result"]');
    const resText = String(resNode?.textContent || '').trim();
    if (resText && !OPEN_ANSWER_RE.test(resText)) return resText;
    const choiceSolutions = [...(node.querySelectorAll?.('[data-itemtype="options"] > li') || [])]
        .map((li, idx) => (li.hasAttribute('data-solution') && li.getAttribute('data-solution') !== 'false' ? String.fromCharCode(65 + idx) : ''))
        .filter(Boolean);
    if (choiceSolutions.length) return choiceSolutions.join(',');
    const inputSolutions = [...(node.querySelectorAll?.('input[data-solution], textarea[data-solution]') || [])]
        .map(el => String(el.getAttribute('data-solution') || '').trim())
        .filter(s => s && !OPEN_ANSWER_RE.test(s));
    if (inputSolutions.length) return inputSolutions.join('#');
    return '';
}

function applyAngularControl(ctrl, answer) {
    const tag = ctrl.tagName.toLowerCase();
    const raw = String(answer || '').trim();
    if (!raw) return false;
    if (tag === 'et-choice' || tag === 'et-tof') {
        const items = [...ctrl.querySelectorAll('.wrapper > ol > li, .wrapper > span, .wrapper > .controls > span')];
        const letters = raw.toUpperCase().split(/[,#\s]+/).filter(Boolean);
        let clicked = 0;
        items.forEach((el, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const num = String(idx + 1);
            const match = letters.includes(letter) || letters.includes(num) || (tag === 'et-tof' && ((/^(T|TRUE|对|正确)$/i.test(raw) && idx === 0) || (/^(F|FALSE|错|错误)$/i.test(raw) && idx === 1)));
            if (match && !el.classList.contains('chosen')) { el.click(); clicked++; }
        });
        return clicked > 0;
    }
    if (tag === 'et-blank') {
        const wordBankBlank = ctrl.querySelector('[ng-bind="blank.value"]');
        if (wordBankBlank) {
            wordBankBlank.click();
            const opt = [...(ctrl.ownerDocument.querySelectorAll('et-options [option], .optionsPicker.visible [option]') || [])]
                .find(el => visibleText(el).toLowerCase() === raw.toLowerCase());
            if (opt) { opt.click(); return true; }
        }
        const input = ctrl.querySelector('textarea.blank, input.blank, textarea, input[type="text"], [contenteditable="true"]');
        if (!input) return false;
        if (input.isContentEditable || input.getAttribute('contenteditable') === 'true') {
            input.textContent = raw;
            return true;
        }
        return setNativeInputValue(input, raw);
    }
    if (tag === 'et-mark') {
        const markers = [...ctrl.querySelectorAll('.wrapper .m')];
        const indices = raw.split(/[,#\s]+/).map(Number).filter(n => Number.isInteger(n) && n >= 0);
        let count = 0;
        for (const i of indices) { if (markers[i]) { markers[i].click(); count++; } }
        return count > 0;
    }
    if (tag === 'et-matching') {
        const view = ctrl.ownerDocument?.defaultView;
        const pairs = raw.split(/[,;\n]+/).map(p => p.trim()).filter(Boolean);
        let linked = 0;
        for (const pair of pairs) {
            const m = pair.match(/^(\d+)\s*[-:]\s*(\d+)$/);
            if (!m) continue;
            const cA = ctrl.querySelector(`g.circles circle[data-circle="A"][data-index="${m[1]}"]`);
            const cB = ctrl.querySelector(`g.circles circle[data-circle="B"][data-index="${m[2]}"]`);
            if (cA && cB && typeof view?.MouseEvent === 'function') {
                cA.dispatchEvent(new view.MouseEvent('click', { bubbles: true }));
                cB.dispatchEvent(new view.MouseEvent('click', { bubbles: true }));
                linked++;
            }
        }
        return linked > 0;
    }
    return false;
}

function applyLegacyControl(ctrl, answer) {
    const kind = String(ctrl.getAttribute('data-controltype') || '').toLowerCase();
    const raw = String(answer || '').trim();
    if (!raw) return false;
    if (kind === 'choice' || kind === 'multichoice') {
        const items = [...ctrl.querySelectorAll('[data-itemtype="options"] > li')];
        const letters = raw.toUpperCase().match(/[A-Z]/g) || [];
        let clicked = 0;
        items.forEach((li, idx) => {
            const letter = String.fromCharCode(65 + idx);
            if (letters.includes(letter) || visibleText(li).toLowerCase() === raw.toLowerCase()) {
                if (li.getAttribute('data-choiced') !== 'true') li.click();
                clicked++;
            }
        });
        return clicked > 0;
    }
    if (kind === 'writing') {
        const createBtn = ctrl.querySelector('.writing_create');
        if (createBtn && !ctrl.querySelector('textarea[data-itemtype="textarea"]')) createBtn.click();
        const ta = ctrl.querySelector('textarea[data-itemtype="textarea"], textarea');
        return ta ? setNativeInputValue(ta, raw) : false;
    }
    if (kind === 'fillinglong') {
        const ta = ctrl.querySelector('textarea[data-itemtype="textarea"], textarea');
        return ta ? setNativeInputValue(ta, raw) : false;
    }
    if (kind === 'filling') {
        const inputs = [...ctrl.querySelectorAll('input[data-itemtype="input"], input[type="text"]')];
        const parts = inputs.length > 1 ? raw.split(/###|#!#|#/).map(s => s.trim()) : [raw];
        let ok = true;
        inputs.forEach((inp, i) => { ok = setNativeInputValue(inp, parts[i] ?? parts[0] ?? '') && ok; });
        return inputs.length > 0 && ok;
    }
    return false;
}

function createWelearnAdapter({ document, window = document?.defaultView, settings, bank, answerCache, unsafeWindow, attentionGuard, fetchText, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused } = {}) {
    const mode = classifyWelearn(window?.location?.href || '');
    const log = (msg, tone = 'info') => { (onLog || (m => emit({ type: 'log', message: m, tone })))(msg, tone); };

    async function loadAngularAnswers() {
        const hash = String(window?.location?.hash || '');
        const m = hash.match(/#\/([^/?#]+)\/([^/?#]+)/);
        if (!m) return new Map();
        const base = /^https?:\/\//i.test(window?.location?.href || '') ? window.location.href : COURSEWARE_ORIGIN + '/';
        const url = new URL(`data/${m[1]}/${m[2]}.html`, base).href;
        try {
            const text = typeof fetchText === 'function'
                ? await fetchText(url)
                : await (await window.fetch(url, { credentials: 'omit' })).text();
            return parseAngularDataHtml(text);
        } catch (_) {
            return new Map();
        }
    }

    async function solveFrame(doc, { signal: runSignal } = {}) {
        const isAngular = Boolean(doc.querySelector('[ng-app="app"], et-item[uuid]'));
        let localAnswered = 0;
        const aiQuestions = [];

        if (isAngular) {
            const answerMap = await loadAngularAnswers();
            [...doc.querySelectorAll('et-item[uuid]')].forEach(item => {
                const uuid = item.getAttribute('uuid');
                const controls = [...item.querySelectorAll('et-choice, et-tof, et-blank, et-mark, et-matching')];
                controls.forEach((ctrl, idx) => {
                    const keyId = `u${uuid}_${idx}`;
                    const localKey = answerMap.get(keyId) || '';
                    const isLong = ctrl.tagName.toLowerCase() === 'et-blank' && (ctrl.hasAttribute('block') || ctrl.hasAttribute('multiline'));
                    if (localKey && !isLong) {
                        if (applyAngularControl(ctrl, localKey)) localAnswered++;
                    } else {
                        const stem = cleanTitle(visibleText(item));
                        const minWords = parseWordLimit(stem);
                        aiQuestions.push({
                            id: keyId,
                            title: stem || `WeLearn 小题 ${keyId}`,
                            promptTitle: isLong
                                ? `${stem}\n请用英文原创作答，不要复制官方示例。${minWords ? `字数不少于 ${minWords} 词。` : ''}`
                                : stem,
                            type: isLong ? 'answer' : ctrl.tagName.toLowerCase() === 'et-blank' ? 'fill' : 'single',
                            options: [],
                            choices: [],
                            fields: [],
                            element: ctrl,
                            encryptedFont: false,
                            customApply: ans => applyAngularControl(ctrl, ans),
                        });
                    }
                });
            });
        } else {
            const controls = [...doc.querySelectorAll('[data-controltype="choice"], [data-controltype="multichoice"], [data-controltype="filling"], [data-controltype="fillinglong"], [data-controltype="writing"]')];
            controls.forEach((ctrl, idx) => {
                const kind = String(ctrl.getAttribute('data-controltype') || '').toLowerCase();
                const localKey = kind === 'writing' ? '' : extractLegacyLocalAnswer(ctrl);
                if (localKey) {
                    if (applyLegacyControl(ctrl, localKey)) localAnswered++;
                } else {
                    const stem = cleanTitle(visibleText(ctrl));
                    const minWords = parseWordLimit(stem);
                    aiQuestions.push({
                        id: `wl-legacy-${idx + 1}`,
                        title: stem || `WeLearn 小题 ${idx + 1}`,
                        promptTitle: (kind === 'writing' || kind === 'fillinglong')
                            ? `${stem}\n请用英文原创写作，严禁照搬模板或官方范文。${minWords ? `字数不少于 ${minWords} 词。` : ''}`
                            : stem,
                        type: kind === 'writing' || kind === 'fillinglong' ? 'answer' : kind === 'filling' ? 'fill' : 'single',
                        options: [],
                        choices: [],
                        fields: [],
                        element: ctrl,
                        encryptedFont: false,
                        customApply: ans => applyLegacyControl(ctrl, ans),
                    });
                }
            });
        }

        if (localAnswered > 0) log(`WE Learn：已通过课件同源标准答案本地填写 ${localAnswered} 项（零题库消耗）。`, 'info');
        let aiSummary = { total: 0, matched: 0, answered: 0, results: [], stopped: false };
        if (aiQuestions.length) {
            const quiz = createUniversalQuiz({
                profile: { id: 'welearn', name: 'WE Learn', read: () => aiQuestions },
                bank, settings, unsafeWindow, answerCache, onLog: log, onQuestionProgress, waitIfPaused,
            });
            aiSummary = await quiz.run(doc, { signal: runSignal });
        }
        const total = localAnswered + aiSummary.total;
        const answered = localAnswered + aiSummary.answered;
        return { total, matched: localAnswered + aiSummary.matched, answered, accuracy: total ? answered / total * 100 : 0, results: aiSummary.results, stopped: aiSummary.stopped, localAnswered };
    }

    function createStudy() {
        if (mode === 'study') {
            patchWelearnIframeAutoplay(document);
        }
        return createUniversalWatch({
            id: 'welearn',
            name: 'WE Learn',
            document,
            window,
            settings,
            signal,
            attentionGuard,
            emit,
            maxRate: 4,
            allowedRates: [0.5, 1, 1.25, 1.5, 2, 3, 4],
            nextSelectors: ['.next-btn:not([disabled])', '#aNext:not([disabled])', '[title*="下一"]'],
            onTick: ({ document: doc }) => {
                if (mode === 'study') {
                    patchWelearnIframeAutoplay(doc);
                    doc.querySelectorAll('iframe').forEach(frame => {
                        try { frame.contentWindow?.postMessage({ channel: WELEARN_CHANNEL, type: 'play', rate: Number(settings?.get?.('beisu', 1)) || 1 }, COURSEWARE_ORIGIN); } catch (_) {}
                    });
                }
                return '';
            },
        });
    }

    function createQuiz() {
        return {
            read: doc => {
                const isAngular = Boolean(doc.querySelector('[ng-app="app"], et-item[uuid]'));
                return isAngular ? [...doc.querySelectorAll('et-item[uuid]')] : [...doc.querySelectorAll('[data-controltype]')];
            },
            run: async (doc, opts) => {
                if (mode === 'study') {
                    // 父页面向子课件 iframe 发消息触发填答，严格限定目标 origin
                    let dispatched = false;
                    doc.querySelectorAll('iframe').forEach(frame => {
                        try {
                            frame.contentWindow?.postMessage({ channel: WELEARN_CHANNEL, type: 'solve' }, COURSEWARE_ORIGIN);
                            dispatched = true;
                        } catch (_) {}
                    });
                    if (dispatched) log('WE Learn：已向课件内嵌帧发送填答指令（请核对后手动提交）。', 'info');
                    return { total: 0, matched: 0, answered: 0, accuracy: 0, results: [], stopped: false };
                }
                return solveFrame(doc, opts);
            },
        };
    }

    return {
        id: 'welearn',
        name: 'WE Learn',
        mode,
        solveFrame,
        createStudy,
        createQuiz,
        courseKey: welearnCourseKey,
    };
}

function setupWelearnFrameBridge({ document, window, settings, bank, answerCache, unsafeWindow }) {
    const adapter = createWelearnAdapter({ document, window, settings, bank, answerCache, unsafeWindow });
    const onMessage = event => {
        if (event.origin !== PARENT_ORIGIN || event.data?.channel !== WELEARN_CHANNEL) return;
        if (event.data.type === 'play') {
            document.querySelectorAll('video,audio').forEach(media => {
                try {
                    media.muted = true;
                    const rate = Math.max(0.5, Math.min(4, Number(event.data.rate) || 1));
                    media.playbackRate = rate;
                    Promise.resolve(media.play?.()).catch(() => {});
                } catch (_) {}
            });
        } else if (event.data.type === 'solve') {
            void adapter.solveFrame(document).then(summary => {
                try { event.source?.postMessage({ channel: WELEARN_CHANNEL, type: 'solve-result', summary }, PARENT_ORIGIN); } catch (_) {}
            });
        }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
}

module.exports = {
    classifyWelearn,
    welearnCourseKey,
    parseWordLimit,
    parseAngularDataHtml,
    patchWelearnIframeAutoplay,
    extractLegacyLocalAnswer,
    applyAngularControl,
    applyLegacyControl,
    createWelearnAdapter,
    setupWelearnFrameBridge,
    WELEARN_CHANNEL,
};
