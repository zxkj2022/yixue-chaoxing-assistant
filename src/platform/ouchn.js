'use strict';

const { createUniversalWatch, isElementVisible } = require('./universal-watch');
const { createUniversalQuiz } = require('./universal-quiz');

const DONE_EXAMS_KEY = 'yixueOuchnDoneExamsV1';

function classifyOuchn(href) {
    try {
        const url = new URL(href);
        if (!/(^|\.)ouchn\.(?:cn|edu\.cn)$/i.test(url.hostname)) return '';
        const full = url.pathname + url.hash + url.search;
        if (/\/exam\/|\/quiz\/|\/homework\/|take-exam|doExam|testPaper/i.test(full)) return 'quiz';
        if (/learning-activity|full-screen|\/course\/|\/study/i.test(full)) return 'study';
        return 'entry';
    } catch (_) { return ''; }
}

function ouchnCourseKey(href) {
    try {
        const url = new URL(href);
        const m = (url.pathname + url.hash).match(/\/course\/(\d+)/i);
        return m ? `ouchn:${m[1]}` : 'ouchn:' + url.hostname + url.pathname;
    } catch (_) { return ''; }
}

function ouchnExamId(href) {
    try {
        const url = new URL(href);
        const m = (url.pathname + url.hash + url.search).match(/(?:exam|quiz|learning-activity|submission)[/=](\d+)/i);
        return m ? m[1] : url.pathname + url.hash;
    } catch (_) { return ''; }
}

function createOuchnAdapter({ document, window = document?.defaultView, settings, store, bank, answerCache, unsafeWindow, attentionGuard, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused } = {}) {
    const log = (message, tone = 'info') => { (onLog || (m => emit({ type: 'log', message: m, tone })))(message, tone); };

    function readDoneExams() {
        const raw = store?.read?.(DONE_EXAMS_KEY, []);
        return Array.isArray(raw) ? raw : [];
    }

    function markExamDone(id) {
        if (!id || !store?.write) return;
        const next = [...new Set([...readDoneExams(), String(id)])].slice(-200);
        store.write(DONE_EXAMS_KEY, next);
    }

    function isExamDone(id) {
        return Boolean(id) && readDoneExams().includes(String(id));
    }

    function isAlreadySubmittedPage(doc) {
        const text = String(doc?.body?.textContent || '');
        if (/已交卷|已提交本次测验|查看本次作答结果|本次测验得分/.test(text) && !doc.querySelector('li.subject input:not([disabled]), .everyQuest input:not([disabled])')) {
            return true;
        }
        return false;
    }

    function createStudy() {
        return createUniversalWatch({
            id: 'ouchn',
            name: '国家开放大学',
            document,
            window,
            settings,
            signal,
            attentionGuard,
            emit,
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.mvp-fonts-play', '.prism-big-play-btn', '.xgplayer-start', '.xgplayer-play', '.dplayer-play-icon', '.plyr__control--overlaid', '.vjs-big-play-button', '[class*="big-play"]'],
            nextSelectors: ['.next-btn:not([disabled])', '[class*="next"]:not([disabled])'],
            captchaSelectors: ['.yidun_popup', '.geetest_panel'],
            onDocTask: ({ document: doc, ticks }) => {
                // 国开 PDF / 图文课件自动滚动或翻页完成后切换下一节
                const nextBtn = [...doc.querySelectorAll('.pdf-next, .next-page, [class*="next-page"]')].find(isElementVisible);
                if (nextBtn && !nextBtn.disabled) { nextBtn.click(); return 'progress'; }
                const docViewer = doc.querySelector('.pdf-viewer, .material-view, .rich-text-content, .page-activity');
                if (docViewer) {
                    docViewer.scrollTop = docViewer.scrollHeight;
                    if (ticks >= 3) return 'done';
                    return 'progress';
                }
                return '';
            },
        });
    }

    function createQuiz() {
        const profile = {
            id: 'ouchn-lms',
            name: '国家开放大学',
            roots: ['li.subject', '.everyQuest'],
            title: ['.summary-title .subject-description', '.topicTitle'],
            type: ['.summary-sub-title', '.subject-point > span', '.question-box .tag'],
            options: ['.subject-options li.option', '.optionList .topicTitle', '.optionList li'],
            optionText: ['.option-content', '.topicTitle'],
            blanks: ['.subject-body textarea', '.subject-body input[type="text"]', 'textarea', 'input[type="text"]'],
        };
        const baseQuiz = createUniversalQuiz({
            profile,
            bank,
            settings,
            unsafeWindow,
            answerCache,
            onLog: log,
            onQuestionProgress,
            waitIfPaused,
        });
        return {
            read: baseQuiz.read,
            async run(doc, opts) {
                const examKey = ouchnExamId(window?.location?.href || '');
                if (isAlreadySubmittedPage(doc)) {
                    markExamDone(examKey);
                    log('国家开放大学：当前形考已提交，已记录防重复进入。', 'info');
                    return { total: 0, matched: 0, answered: 0, accuracy: 0, results: [], stopped: false, alreadySubmitted: true };
                }
                if (isExamDone(examKey)) {
                    log('国家开放大学：本地记录显示该形考已完成，已跳过重复作答。', 'info');
                    return { total: 0, matched: 0, answered: 0, accuracy: 0, results: [], stopped: false, alreadySubmitted: true };
                }
                // 若处于考前须知弹窗，勾选确认框方便用户直接进入
                const noticeCheck = doc.querySelector('.exam-notice input[type="checkbox"], .agree-checkbox input[type="checkbox"]');
                if (noticeCheck && !noticeCheck.checked) noticeCheck.click();
                return baseQuiz.run(doc, opts);
            },
        };
    }

    return {
        id: 'ouchn',
        name: '国家开放大学',
        createStudy,
        createQuiz,
        markExamDone,
        isExamDone,
        courseKey: ouchnCourseKey,
    };
}

module.exports = { classifyOuchn, ouchnCourseKey, ouchnExamId, DONE_EXAMS_KEY, createOuchnAdapter };
