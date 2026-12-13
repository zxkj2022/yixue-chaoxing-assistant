'use strict';

const { createUniversalWatch, isElementVisible } = require('./universal-watch');
const { createUniversalQuiz, readProfileQuestions } = require('./universal-quiz');

function classifyXuetangx(href) {
    try {
        const url = new URL(href);
        if (!/(^|\.)xuetangx\.com$/i.test(url.hostname)) return '';
        const full = url.pathname + url.hash;
        if (url.hostname.startsWith('examination.') || /\/exam\/|\/homework\/|\/exercise|\/quiz/i.test(full)) return 'quiz';
        if (/\/learn\//i.test(full)) return 'study';
        return 'entry';
    } catch (_) { return ''; }
}

function xuetangxCourseKey(href) {
    try {
        const url = new URL(href);
        const m = url.pathname.match(/\/learn\/([^/]+)\/([^/]+)/i);
        return m ? `xtzx:${m[1]}:${m[2]}` : 'xtzx:' + url.hostname + url.pathname;
    } catch (_) { return ''; }
}

function createXuetangxAdapter({ document, window = document?.defaultView, settings, bank, answerCache, unsafeWindow, attentionGuard, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused } = {}) {
    const workProfile = {
        id: 'xtzx-work',
        name: '学堂在线作业',
        roots: ['.subject-item', '.problem-item', '.exercise-item'],
        title: ['.item-body', '.problem-body', '.subject-title', 'h4, h3'],
        type: ['.item-type', '.problem-type'],
        options: ['.answerList .radio_xtb', '.answerList li label', 'ul.list-unstyled li label', 'label.el-radio', 'label.el-checkbox'],
        optionText: ['.radioText', '.checkboxText', '.el-radio__label', '.el-checkbox__label'],
        blanks: ['.answerList .input textarea', '.answerList input[type="text"]', 'iframe#ueditor_0', '.subject-item iframe', 'textarea'],
        splitMergedOptions: true,
    };

    const examProfile = {
        id: 'xtzx-exam',
        name: '学堂在线考试',
        roots: ['.exam-question', '.subject-item', '.question-item'],
        title: ['.question-title', '.item-body', '.stem'],
        type: ['.question-type', '.item-type'],
        options: ['.el-radio', '.el-checkbox', '.option-item'],
        optionText: ['.el-radio__label', '.el-checkbox__label', '.option-text'],
        blanks: ['.subject-item iframe', 'textarea', 'input[type="text"]'],
        splitMergedOptions: true,
    };

    function createStudy() {
        return createUniversalWatch({
            id: 'xuetangx',
            name: '学堂在线',
            document,
            window,
            settings,
            signal,
            attentionGuard,
            emit,
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.xt_video_bit_play_btn', '.vjs-big-play-button', '[class*="play-btn"]'],
            nextSelectors: ['.next-btn:not([disabled])', '[class*="next"]:not([disabled])'],
            captchaSelectors: ['.yidun_popup', '.geetest_panel'],
            findNext: ({ document: doc }) => {
                // 跳过带有 .is-finish 已完成标记的左侧目录小节
                const items = [...doc.querySelectorAll('.leaf-detail, .chapter-list li, .course-catalog li')].filter(isElementVisible);
                const activeIdx = items.findIndex(el => el.matches('.active,.current,.is-active') || el.querySelector('.active,.current'));
                for (let i = Math.max(0, activeIdx + 1); i < items.length; i++) {
                    if (!items[i].querySelector('.iconfont.is-finish, .is-finish')) return items[i];
                }
                return null;
            },
            onDocTask: ({ document: doc, log, ticks }) => {
                // 图文小节：滚动到底并点击「标记看完」
                const markBtn = [...doc.querySelectorAll('button, .btn, a')].find(el => isElementVisible(el) && /标记看完|标记已读|完成阅读/.test(el.textContent || ''));
                if (markBtn) {
                    markBtn.click();
                    log('学堂在线：已点击图文“标记看完”。');
                    return 'done';
                }
                const article = doc.querySelector('.article-wrap, .graphic-content, .tuwen-content');
                if (article) {
                    article.scrollTop = article.scrollHeight;
                    if (ticks >= 3) return 'done';
                    return 'progress';
                }
                return '';
            },
        });
    }

    function createQuiz() {
        const profile = {
            id: 'xuetangx',
            name: '学堂在线',
            read: doc => {
                const isExam = /(^|\.)examination\.xuetangx\.com$/i.test(doc.location?.hostname || '');
                const order = isExam ? [examProfile, workProfile] : [workProfile, examProfile];
                for (const candidate of order) {
                    const qs = readProfileQuestions(doc, candidate);
                    if (qs.length) return qs;
                }
                return [];
            },
        };
        return createUniversalQuiz({
            profile,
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
        id: 'xuetangx',
        name: '学堂在线',
        createStudy,
        createQuiz,
        courseKey: xuetangxCourseKey,
    };
}

module.exports = { classifyXuetangx, xuetangxCourseKey, createXuetangxAdapter };
