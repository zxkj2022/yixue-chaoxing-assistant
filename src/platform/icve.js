'use strict';

const { createUniversalWatch, isElementVisible } = require('./universal-watch');
const { createUniversalQuiz, readProfileQuestions } = require('./universal-quiz');

function classifyIcve(href) {
    try {
        const url = new URL(href);
        if (!/(^|\.)icve\.com\.cn$/i.test(url.hostname)) return '';
        const full = url.pathname + url.hash + url.search;
        if (/preview-exam|spocjobTest|studentExam|homework|doHomework|doExam|workExam|testPaper/i.test(full)) return 'quiz';
        if (/excellent-study|\/kcnr|study|courseware|learn|process/i.test(full)) return 'study';
        return 'entry';
    } catch (_) { return ''; }
}

function icveCourseKey(href) {
    try {
        const url = new URL(href);
        const id = url.searchParams.get('courseOpenId') || url.searchParams.get('courseId') || url.pathname.match(/\/([a-z0-9]{10,})/i)?.[1] || '';
        return id ? `icve:${id}` : 'icve:' + url.hostname + url.pathname;
    } catch (_) { return ''; }
}

function createIcveAdapter({ document, window = document?.defaultView, settings, bank, answerCache, unsafeWindow, attentionGuard, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused } = {}) {
    const aiProfile = {
        id: 'icve-ai',
        name: '智慧职教 AI / MOOC 学院',
        roots: ['.examination-paper .content-item', '.questions-content .content-item'],
        title: ['.single-title-content', '.multiple-title-content', '.judge-title-content', '.fill-title-content', '[class*="title-content"]'],
        type: ['.single-title-fz', '.multiple-title-fz', '[class*="title-fz"]'],
        typeFrom: root => {
            const tx = root.getAttribute('txdmmc') || '';
            if (tx) return tx;
            if (root.querySelector('.multiple')) return '多选';
            if (root.querySelector('.judge')) return '判断';
            if (root.querySelector('.fill')) return '填空';
            if (root.querySelector('.single')) return '单选';
            return '';
        },
        options: ['.sinle-item label.ivu-radio-wrapper', '.single-item label.ivu-radio-wrapper', '.multiple-item label.ivu-checkbox-wrapper', 'label.ivu-radio-wrapper', 'label.ivu-checkbox-wrapper'],
        optionText: ['.single-item-xxnr', '.multiple-item-xxnr', '.judge-item-xx', '[class*="item-xxnr"]'],
        blanks: ['.tinymce-editor textarea', '.ivu-input-wrapper input', '.ivu-input-group input', '.fill-item input', 'textarea', '[contenteditable="true"]'],
    };

    const zjyProfile = {
        id: 'icve-zjy',
        name: '职教云',
        roots: ['.subjectDet'],
        title: ['.titleBox .seeTitle .htmlP', '.titleBox .seeTitle', '.titleTest span', 'h3, h4'],
        type: ['.titleBox .seeTitle .xvhao', '.titleTest span'],
        options: ['.optionList label.el-radio', '.optionList label.el-checkbox'],
        optionText: [],
        blanks: ['.tkInput input[type="text"]', '.tkInput textarea', '.tinymce-editor textarea', 'textarea'],
    };

    const spocProfile = {
        id: 'icve-spoc',
        name: '智慧职教 SPOC',
        roots: ['.e-q-body', '.question-item', '.topic-item'],
        title: ['.e-q-q', '.question-title', '.topic-title'],
        type: ['.e-q-type', '.question-type'],
        options: ['.e-a-g li', 'label.el-radio', 'label.el-checkbox', 'label.ivu-radio-wrapper', 'label.ivu-checkbox-wrapper'],
        optionText: ['.e-a-content', '.el-radio__label', '.el-checkbox__label'],
        blanks: ['.tinymce-editor textarea', 'input[type="text"]', 'textarea'],
    };

    function createStudy() {
        return createUniversalWatch({
            id: 'icve',
            name: '智慧职教',
            document,
            window,
            settings,
            signal,
            attentionGuard,
            emit,
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.jw-icon-display', '.prism-big-play-btn', '[class*="big-play"]'],
            nextSelectors: ['.next-btn:not([disabled])', '.center_btn .ivu-btn:nth-child(2)', '[class*="next"]:not([disabled])'],
            captchaSelectors: ['.yidun_popup', '.geetest_panel'],
            onDocTask: ({ document: doc, ticks }) => {
                const nextPage = [...doc.querySelectorAll('.MPreview-arrowRight, .next-page, .pdf-next, [class*="arrow-right"]')].find(isElementVisible);
                if (nextPage && !nextPage.disabled) { nextPage.click(); return 'progress'; }
                if (doc.querySelector('.MPreview-box, .doc-preview, .pdf-viewer') && ticks >= 4) return 'done';
                return '';
            },
        });
    }

    function createQuiz() {
        const profile = {
            id: 'icve',
            name: '智慧职教',
            read: doc => {
                for (const candidate of [aiProfile, zjyProfile, spocProfile]) {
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
        id: 'icve',
        name: '智慧职教',
        createStudy,
        createQuiz,
        courseKey: icveCourseKey,
    };
}

module.exports = { classifyIcve, icveCourseKey, createIcveAdapter };
