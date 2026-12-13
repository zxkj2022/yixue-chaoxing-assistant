'use strict';

const { createUniversalWatch, isElementVisible } = require('./universal-watch');
const { createUniversalQuiz, readProfileQuestions } = require('./universal-quiz');
const { createYktFontDecoder } = require('../questions/ykt-font');

function classifyYuketang(href) {
    try {
        const url = new URL(href);
        if (!/(^|\.)yuketang\.cn$/i.test(url.hostname)) return '';
        const full = url.pathname + url.hash;
        if (/\/ai-workspace\/.*(?:self-test|exercise|practice)|\/homework\/|\/exam\/|\/exercise|studentExercise|quiz/i.test(full)) return 'quiz';
        if (/\/v2\/web\/|\/pro\/lms\/|\/video\/|\/lms\/learn/i.test(full)) return 'study';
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

    const activeProfile = () => (document?.querySelector?.('section.problem-common__main,.problem-common__main') ? aiWorkspaceProfile : classicProfile);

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
            nextSelectors: ['.btn-next:not([disabled])', '.el-icon-arrow-right', '[class*="next-btn"]:not([disabled])', '[class*="next"]:not([disabled])'],
            captchaSelectors: ['#homework-automation-risk-challenge', '.yidun_popup', '.geetest_panel'],
            onDocTask: ({ document: doc, ticks }) => {
                // 课件/图文阅读自动翻页或等待停留完成
                const nextSlide = [...doc.querySelectorAll('.ppt-next,.next-page,[class*="slide-next"]')].find(isElementVisible);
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

module.exports = { classifyYuketang, yuketangCourseKey, createYuketangAdapter };
