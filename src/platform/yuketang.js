'use strict';

const { createUniversalWatch, isElementVisible } = require('./universal-watch');
const { createUniversalQuiz, readProfileQuestions } = require('./universal-quiz');
const { createYktFontDecoder } = require('../questions/ykt-font');

const YKT_EXAM_CHANNEL = 'yixue-ykt-exam-v1';
const YKT_EXAM_HOSTS = new Set(['examination.xuetangx.com', 'changjiang-exam.yuketang.cn']);

function isYktExamOrigin(hrefOrOrigin) {
    try {
        const url = new URL(hrefOrOrigin);
        if (!/^https?:$/.test(url.protocol)) return false;
        return YKT_EXAM_HOSTS.has(url.hostname.toLowerCase());
    } catch (_) { return false; }
}

function isYktParentOrigin(origin) {
    try {
        const url = new URL(origin);
        return /^https?:$/.test(url.protocol) && /(?:^|\.)yuketang\.cn$/i.test(url.hostname);
    } catch (_) { return false; }
}

function classifyYuketang(href) {
    try {
        const url = new URL(href);
        const host = url.hostname.toLowerCase();
        const full = url.pathname + url.hash;
        if (!/(^|\.)yuketang\.cn$/i.test(host)) return '';
        if (YKT_EXAM_HOSTS.has(host) && /^\/exam/i.test(url.pathname)) return 'quiz';
        if (/\/ai-workspace\/.*(?:self-test|exercise|practice)|\/homework\/|\/exam\/|\/paper\/|\/exercise|studentExercise|quiz/i.test(full)) return 'quiz';
        if (/\/v2\/web\/|\/pro\/lms\/|\/video\/|\/lms\/learn|\/ppt\/|\/lesson\//i.test(full)) return 'study';
        return 'entry';
    } catch (_) { return ''; }
}

function yuketangCourseKey(href) {
    try {
        const url = new URL(href);
        const m = (url.pathname + url.hash).match(/(?:studentLog|lms|course|classroom|sign)\/(\d+)/i);
        return m ? 'ykt:' + m[1] : 'ykt:' + url.hostname + url.pathname;
    } catch (_) { return ''; }
}

function createYktExamHostBridge({ document, window = document?.defaultView, settings, bank, onLog = () => {}, onSummary = () => {} } = {}) {
    if (!document || !window) return { sync: () => false, stop: () => {} };
    let target = null;
    let epoch = 1;
    let timer = null;
    const findExamFrame = () => {
        const frames = [...document.querySelectorAll('iframe#iframeQuizId, iframe[src*="examination.xuetangx.com/exam"], iframe[src*="changjiang-exam.yuketang.cn/exam"]')]
            .filter(frame => isElementVisible(frame) && frame.contentWindow);
        if (frames.length !== 1) return null;
        const frame = frames[0];
        let origin = '';
        try {
            const url = new URL(frame.getAttribute('src') || frame.src, window.location.href);
            if (isYktExamOrigin(url.href)) origin = url.origin;
        } catch (_) {}
        return origin ? { win: frame.contentWindow, origin } : null;
    };
    const send = enabled => {
        if (!target) return;
        try {
            target.win.postMessage({
                channel: YKT_EXAM_CHANNEL,
                type: 'sync',
                enabled: Boolean(enabled),
                epoch,
            }, target.origin);
        } catch (_) {}
    };
    const reset = () => {
        send(false);
        target = null;
        epoch += 1;
    };
    const onMessage = event => {
        if (!target || event.source !== target.win || event.origin !== target.origin) return;
        const data = event.data;
        if (!data || typeof data !== 'object' || data.channel !== YKT_EXAM_CHANNEL || data.epoch !== epoch) return;
        if (data.type === 'summary' && Number.isFinite(data.total)) {
            onSummary({ total: data.total, answered: data.answered || 0 });
            const rate = data.total > 0 ? ((data.answered || 0) / data.total * 100).toFixed(1) : '0.0';
            onLog(`雨课堂跨域试卷当前页已填 ${data.answered || 0}/${data.total} 题（匹配率 ${rate}%），请人工核对后保存或提交。`, 'info');
        } else if (data.type === 'log' && typeof data.message === 'string') {
            onLog(data.message, data.tone || 'info');
        }
    };
    const sync = () => {
        const found = findExamFrame();
        if (target && (!found || target.win !== found.win || target.origin !== found.origin)) reset();
        if (!found) return false;
        const enabled = settings?.get?.('assistAnswer', true) !== false && Boolean(bank?.getToken?.());
        if (!target) {
            target = found;
            onLog(enabled ? '已识别雨课堂跨域考试 iframe，已建立跨源桥接（默认只填不交卷）。' : '已识别雨课堂跨域考试 iframe，请先连接题库并开启答题助手。', 'info');
        }
        send(enabled);
        return true;
    };
    window.addEventListener('message', onMessage);
    timer = window.setInterval(sync, 1500);
    sync();
    return {
        sync,
        stop() {
            window.clearInterval(timer);
            timer = null;
            reset();
            window.removeEventListener('message', onMessage);
        },
    };
}

function setupYktExamFrameBridge({ document, window = document?.defaultView, settings, store, bank, answerCache, unsafeWindow, fetchBytes, glyphTable } = {}) {
    if (!document || !window || window === window.top || !isYktExamOrigin(window.location?.href || '')) return () => {};
    let activeEpoch = -1;
    let leaseUntil = 0;
    let parentOrigin = '';
    let running = false;
    let lastFingerprint = '';
    let controller = null;
    const adapter = createYuketangAdapter({ document, window, settings, store, bank, answerCache, unsafeWindow, fetchBytes, glyphTable });
    const quiz = adapter.createQuiz();
    const stopCurrent = () => {
        leaseUntil = 0;
        controller?.abort();
        controller = null;
        running = false;
    };
    const pageFingerprint = () => {
        const items = [...document.querySelectorAll('.exam-question, .paper-question, .question-item, .subject-item, .container-problem')];
        return items.map(el => String(el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60)).filter(Boolean).join('|');
    };
    const runOnce = async epoch => {
        if (running || Date.now() >= leaseUntil || !bank?.getToken?.()) return;
        const fp = pageFingerprint();
        if (!fp || fp === lastFingerprint) return;
        running = true;
        controller = new AbortController();
        try {
            const res = await quiz.run(document, { signal: controller.signal });
            if (epoch === activeEpoch && Date.now() < leaseUntil && parentOrigin) {
                lastFingerprint = fp;
                window.parent.postMessage({
                    channel: YKT_EXAM_CHANNEL,
                    type: 'summary',
                    epoch,
                    total: Number(res?.total) || 0,
                    answered: Number(res?.answered) || 0,
                }, parentOrigin);
            }
        } catch (err) {
            if (err?.name !== 'AbortError' && epoch === activeEpoch && parentOrigin) {
                window.parent.postMessage({ channel: YKT_EXAM_CHANNEL, type: 'log', epoch, message: '雨课堂跨域试卷处理提示：' + err.message, tone: 'warning' }, parentOrigin);
            }
        } finally {
            running = false;
            controller = null;
        }
    };
    const onMessage = event => {
        if (event.source !== window.parent || !isYktParentOrigin(event.origin)) return;
        const data = event.data;
        if (!data || typeof data !== 'object' || data.channel !== YKT_EXAM_CHANNEL || data.type !== 'sync') return;
        if (typeof data.enabled !== 'boolean' || !Number.isSafeInteger(data.epoch)) return;
        if (!data.enabled || data.epoch !== activeEpoch) {
            stopCurrent();
            lastFingerprint = '';
        }
        if (!data.enabled) return;
        activeEpoch = data.epoch;
        parentOrigin = event.origin;
        leaseUntil = Date.now() + 4000;
        void runOnce(activeEpoch);
    };
    window.addEventListener('message', onMessage);
    window.addEventListener('pagehide', stopCurrent);
    return () => {
        stopCurrent();
        window.removeEventListener('message', onMessage);
        window.removeEventListener('pagehide', stopCurrent);
    };
}

function createYuketangAdapter({ document, window = document?.defaultView, settings, store, bank, answerCache, unsafeWindow, attentionGuard, fetchBytes, glyphTable, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused } = {}) {
    const decoder = createYktFontDecoder({ fetchBytes, store, glyphTable });

    const classicProfile = {
        id: 'ykt',
        name: '雨课堂',
        roots: ['.container-problem .subject-item', '.container-problem .el-scrollbar__view .subject-item', '.container-problem'],
        title: ['.problem-body', '.subject-title', '.problem-title'],
        type: ['.item-type', '.subject-type'],
        options: ['ul[class*="list-unstyled"] li label', 'label.el-radio.homeworkElRadio', 'label.el-checkbox', 'ul[class*="-radio"] li label'],
        optionText: ['.radioText', '.checkboxText', '.el-radio__label', '.el-checkbox__label'],
        blanks: ['input.blank-item-dynamic', 'input[placeholder="输入答案"]', 'textarea'],
        captcha: '#homework-automation-risk-challenge',
        isEncrypted: root => decoder.hasUnresolvedEncrypted(root),
        preDecode: doc => decoder.decodeDocument(doc),
    };

    const aiWorkspaceProfile = {
        id: 'ykt-ai',
        name: '雨课堂 AI 工作台',
        roots: ['section.problem-common__main', '.problem-common__main'],
        title: ['.problem-common__body'],
        type: ['.item-type'],
        options: ['ul.problem-common__options li label'],
        optionText: ['.option-item__text'],
        blanks: ['textarea', 'input[type="text"]'],
        captcha: '#homework-automation-risk-challenge',
        isEncrypted: root => decoder.hasUnresolvedEncrypted(root),
        preDecode: doc => decoder.decodeDocument(doc),
    };

    const pptQuizProfile = {
        id: 'ykt-ppt',
        name: '雨课堂 PPT 课件习题',
        roots: ['.ppt-problem', '.slide-problem', '.lesson-problem', '.problem-box', '.subject-item'],
        title: ['.problem-body', '.problem-title', '.slide-problem-title', '.subject-title'],
        type: ['.item-type', '.problem-type', '.tag'],
        options: ['.problem-options li', '.slide-options li', 'label.el-radio', 'label.el-checkbox', '.option-item'],
        optionText: ['.option-text', '.radioText', '.checkboxText', '.el-radio__label', '.el-checkbox__label'],
        blanks: ['input.blank-item-dynamic', 'textarea', 'input[type="text"]'],
        captcha: '#homework-automation-risk-challenge',
        isEncrypted: root => decoder.hasUnresolvedEncrypted(root),
        preDecode: doc => decoder.decodeDocument(doc),
    };

    const changjiangExamProfile = {
        id: 'ykt-exam',
        name: '雨课堂长江考试系统',
        roots: ['.exam-question', '.paper-question', '.question-item', '.subject-item'],
        title: ['.question-title', '.problem-body', '.subject-title', '.stem'],
        type: ['.question-type', '.item-type', '.el-tag'],
        options: ['label.el-radio', 'label.el-checkbox', '.ant-radio-wrapper', '.ant-checkbox-wrapper', '.option-item', 'ul li label'],
        optionText: ['.el-radio__label', '.el-checkbox__label', '.radioText', '.checkboxText', '.option-text'],
        blanks: ['input.blank-item-dynamic', 'textarea', 'input[type="text"]'],
        captcha: '#homework-automation-risk-challenge',
        isEncrypted: root => decoder.hasUnresolvedEncrypted(root),
        preDecode: doc => decoder.decodeDocument(doc),
    };

    const activeProfile = () => {
        if (document?.querySelector?.('section.problem-common__main,.problem-common__main')) return aiWorkspaceProfile;
        if (document?.querySelector?.('.ppt-problem,.slide-problem,.lesson-problem')) return pptQuizProfile;
        if (document?.querySelector?.('.container-problem')) return classicProfile;
        if (document?.querySelector?.('.exam-question,.paper-question,.question-item')) return changjiangExamProfile;
        return classicProfile;
    };

    function createStudy() {
        return createUniversalWatch({
            id: 'yuketang',
            name: '雨课堂',
            document,
            window,
            settings,
            signal,
            attentionGuard,
            emit,
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.xt_video_bit_play_btn', '.vjs-big-play-button', '.prism-big-play-btn', '[class*="play-btn"]'],
            nextSelectors: [
                '.btn-next:not([disabled]):not(.is-disabled)',
                '.el-icon-arrow-right:not(.is-disabled):not([disabled])',
                '[class*="next-btn"]:not([disabled]):not(.is-disabled)',
                '[class*="next"]:not([disabled]):not(.is-disabled)',
            ],
            findNext: ({ document: doc }) => {
                // 跳过已禁用的翻节箭头（父按钮 disabled / aria-disabled / is-disabled）
                const arrows = [...doc.querySelectorAll('.btn-next, .el-icon-arrow-right, [class*="arrow-right"], [class*="next-btn"]')]
                    .filter(isElementVisible)
                    .filter(el => {
                        const host = el.closest('button, a') || el;
                        return !host.disabled && host.getAttribute('aria-disabled') !== 'true' && !/(?:^|\s)(?:disabled|is-disabled)(?:\s|$)/i.test(host.className || '');
                    });
                return arrows[0] || null;
            },
            captchaSelectors: ['#homework-automation-risk-challenge', '.yidun_popup', '.geetest_panel'],
            onDocTask: ({ document: doc, ticks }) => {
                // 课件/图文阅读自动翻页或等待停留完成
                const nextSlide = [...doc.querySelectorAll('.ppt-next:not(.is-disabled),.next-page:not(.is-disabled),[class*="slide-next"]:not(.is-disabled)')].find(isElementVisible);
                if (nextSlide && !nextSlide.disabled) { nextSlide.click(); return 'progress'; }
                if (doc.querySelector('.kejian,.slide-wrap,.ppt-container,.article-content') && ticks >= 4) return 'done';
                return '';
            },
        });
    }

    function createQuiz() {
        const profileProxy = {
            get id() { return activeProfile().id; },
            get name() { return activeProfile().name; },
            get captcha() { return activeProfile().captcha; },
            preDecode: doc => decoder.decodeDocument(doc),
            read: doc => readProfileQuestions(doc, activeProfile()),
        };
        return createUniversalQuiz({
            profile: profileProxy,
            bank,
            settings,
            unsafeWindow,
            answerCache,
            onLog: onLog || (msg => emit({ type: 'log', message: msg })),
            onQuestionProgress,
            waitIfPaused,
        });
    }

    return {
        id: 'yuketang',
        name: '雨课堂',
        decoder,
        createStudy,
        createQuiz,
        courseKey: yuketangCourseKey,
    };
}

module.exports = {
    YKT_EXAM_CHANNEL,
    YKT_EXAM_HOSTS,
    isYktExamOrigin,
    isYktParentOrigin,
    classifyYuketang,
    yuketangCourseKey,
    createYktExamHostBridge,
    setupYktExamFrameBridge,
    createYuketangAdapter,
};
