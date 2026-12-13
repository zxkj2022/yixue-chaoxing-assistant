'use strict';

const { createUniversalWatch, isElementVisible } = require('./universal-watch');
const { createUniversalQuiz } = require('./universal-quiz');

function handleVideoQuizPopup({ document, log, name }) {
    const dialogs = [...document.querySelectorAll('.el-dialog, .el-message-box, .layui-layer, .modal, .dialog, .popup, [role="dialog"]')]
        .filter(isElementVisible);
    const popup = dialogs.find(box => /继续学习|随堂|弹题|答题|提交|确认|确定/.test(box.textContent || ''));
    if (!popup) return '';
    const input = popup.querySelector('input[type="radio"]:not(:checked), input[type="checkbox"]:not(:checked)');
    if (input) input.click();
    else {
        const opt = [...popup.querySelectorAll('label, .option-item, li')].find(el => isElementVisible(el) && /^[A-D\u5bf9\u9519]/i.test((el.textContent || '').trim()));
        if (opt) opt.click();
    }
    const btn = [...popup.querySelectorAll('button, a, input[type="button"], input[type="submit"], [role="button"]')]
        .filter(isElementVisible)
        .find(el => /^(?:提交|确定|确认|继续|继续学习|继续播放|关闭)$/.test((el.textContent || el.value || '').replace(/\s+/g, '')));
    if (btn) {
        btn.click();
        log(`${name}：已自动处理视频中途弹窗，继续播放。`);
        return 'handled';
    }
    return '';
}

function nextInCatalog(document, listSelector, activeSelector, doneTest) {
    const items = [...document.querySelectorAll(listSelector)].filter(isElementVisible);
    if (!items.length) return null;
    const activeIdx = items.findIndex(el => el.matches(activeSelector) || el.querySelector(activeSelector));
    const start = activeIdx >= 0 ? activeIdx + 1 : 0;
    for (let i = start; i < items.length; i++) {
        if (!doneTest || !doneTest(items[i])) return items[i];
    }
    return null;
}

const DEFAULT_QUIZ_PROFILE = {
    roots: ['.question-item', '.subject-item', '.exam-question', '.topic-item'],
    title: ['.question-title', '.subject-title', '.stem', '.title', 'h4, h3'],
    type: ['.question-type', '.subject-type', '.el-tag', '.tag'],
    options: ['label.el-radio', 'label.el-checkbox', '.ant-radio-wrapper', '.ant-checkbox-wrapper', '.option-item', 'ul li label', 'label'],
    optionText: ['.el-radio__label', '.el-checkbox__label', '.option-text'],
    blanks: ['textarea', 'input[type="text"]'],
};

const LONGTAIL_SPECS = [
    {
        id: 'weiban',
        name: '安全微伴',
        hostRe: /(^|\.)(?:weiban|mcwk)\.mycourse\.cn$/i,
        quizRe: /\/exam|\/quiz|\/test|\/paper/i,
        studyRe: /\/course|\/study|\/detail|mcwk\.mycourse\.cn/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.vjs-play-control.vjs-paused', '[class*="big-play"]'],
            nextSelectors: [],
            onDocTask: ({ document, ticks }) => {
                const finishBtn = [...document.querySelectorAll('button, a')].filter(isElementVisible)
                    .find(el => /^(?:完成学习|下一步|继续学习)$/.test((el.textContent || '').trim()));
                if (finishBtn) { finishBtn.click(); return 'progress'; }
                return ticks >= 6 && document.querySelector('.course-content, .page-container') ? 'done' : '';
            },
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'ulearning',
        name: '优学院',
        hostRe: /(^|\.)ulearning\.cn$/i,
        quizRe: /\/exam|\/homework|\/quiz|\/test|doHomework|examPage/i,
        studyRe: /learnCourse|\/course|\/study/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.mediaelement-play', '.mejs__overlay-play', '[class*="play"]'],
            nextSelectors: ['.next-page-btn:not([disabled])', '.btn-next:not([disabled])'],
            findNext: ({ window }) => {
                const vm = window?.koLearnCourseViewModel;
                if (vm && typeof vm.nextPage === 'function') return () => vm.nextPage();
                return null;
            },
        },
        quiz: {
            roots: ['.question-wrapper', '.question-element-node', '.question-item'],
            title: ['.question-title-html', '.question-title', '.title'],
            type: ['.question-type-tag', '.question-type'],
            options: ['.choice-btn', '.option-item', 'label'],
            optionText: ['.choice-title', '.option-content'],
            blanks: ['textarea', 'input[type="text"]', '.blank-input'],
        },
    },
    {
        id: 'coolcollege',
        name: '酷学院',
        hostRe: /(^|\.)coolcollege\.cn$/i,
        quizRe: /\/exam|\/paper|\/test|question-list/i,
        studyRe: /\/training\/learning|\/course|\/study/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.prism-big-play-btn', '.prism-play-btn', '[class*="big-play"]'],
            nextSelectors: [],
        },
        quiz: {
            roots: ['div[id^="question"]:not([id="question-list"])', '.question-item'],
            title: ['p[class*="subject"]', '.question-title'],
            type: ['p[class*="subject"]', '.question-type'],
            options: ['div[class^="option___"] label', '.ant-radio-wrapper', '.ant-checkbox-wrapper'],
            optionText: [],
            blanks: ['div[class*="blank-option"] textarea', 'div[class*="options"] > textarea', 'textarea', 'input[type="text"]'],
        },
    },
    {
        id: 'webtrn',
        name: '网梯继续教育',
        hostRe: /(^|\.)webtrn\.cn$/i,
        quizRe: /\/exam|\/homework|\/test|\/paper/i,
        studyRe: /\/learnspace|\/course|\/study|\/play/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.jw-icon-display', '.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            findNext: ({ document }) => nextInCatalog(
                document,
                '#mainCont .s_point, #mainContent .s_point, .catalog-list li',
                '.s_pointerct, .active, .current',
                el => /已完成|100%/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'mosoteach',
        name: '蓝墨云班课',
        hostRe: /(^|\.)mosoteach\.cn$/i,
        quizRe: /(?:\/|[?&]c=)(?:interaction_quiz|quiz|exam|homework|test|interaction)/i,
        studyRe: /(?:\/|[?&]c=)(?:res|resource|course|study|watch)/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '[class*="big-play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
        },
        quiz: {
            roots: ['.pt-10.d-flex.list-item', '.topic-item'],
            title: ['.topic-subject', '.t-subject'],
            type: ['.v-chip__content', '.t-type'],
            options: ['.topic-answer-align', 'label.d-flex.align-center', '.t-option.t-item label', '.t-judge.t-item label'],
            optionText: ["[class*='opt-content']", '.topic-answer-align'],
            blanks: ['textarea', 'input[type="text"]'],
        },
    },
    {
        id: 'olearn',
        name: '景德镇艺术职业学院',
        hostRe: /(^|\.)o-learn\.cn$/i,
        quizRe: /\/exam|\/homework|\/quiz|\/test/i,
        studyRe: /\/course|\/study|\/learn|\/video/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.prism-big-play-btn', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])', '[class*="next"]:not([disabled])'],
            handleQuizPopup: true,
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'ytccr',
        name: '绎通云',
        hostRe: /(^|\.)ytccr\.com$/i,
        quizRe: /\/exam|\/homework|\/quiz|\/test|\/paper/i,
        studyRe: /\/course|\/study|\/learn|\/play/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: ['[class*="next"]:not([disabled])'],
        },
        quiz: {
            roots: ['.border-item', '.question-item'],
            title: ['.title.qa-title', '.qa-title', '.question-title'],
            type: ['.qtype', '.question-box .tag'],
            options: ['.opts-list .opt-title-cnt', '.opts-list li', 'label'],
            optionText: [],
            blanks: ['textarea', 'input[type="text"]'],
        },
    },
    {
        id: 'treewises',
        name: '山东专技',
        hostRe: /(^|\.)treewises\.com$/i,
        quizRe: /\/exam|\/test|\/paper|\/quiz/i,
        studyRe: /\/course|\/study|\/play|\/video/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['#replaybtn', '.bplayer-play-btn', '[class*="play"]'],
            nextSelectors: ['.btn-next:not([disabled])'],
            handleQuizPopup: true,
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'swufe',
        name: '西财在线',
        hostRe: /(^|\.)swufe-online\.com$/i,
        quizRe: /\/exam|\/homework|\/test|\/quiz|\/paper/i,
        studyRe: /\/course|\/study|\/learn|\/play/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.screen-player-btn-icon.icon-play-sp-fill', '[class*="play"]'],
            nextSelectors: ['.btn-next:not([disabled])'],
        },
        quiz: {
            roots: ['.test_item_theme', '.timu_title'],
            title: ['.timu_title'],
            type: [],
            options: ['ul > li', '.question-item-opt'],
            optionText: [],
            blanks: ['textarea', 'input[type="text"]'],
        },
    },
    {
        id: 'wlxy',
        name: '成都职业培训网络学院',
        hostRe: /(^|\.)wlxy\.org\.cn$/i,
        quizRe: /\/exam|\/test|\/quiz|\/paper/i,
        studyRe: /\/course|\/study|\/learn|\/play/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.tcp-play-btn', '[class*="play"]'],
            nextSelectors: [],
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'huayi',
        name: '华医网',
        hostRe: /(^|\.)91huayi\.com$/i,
        quizRe: /\/pages\/exam\.aspx|\/exam/i,
        studyRe: /course_ware|\/pages\/course\.aspx|\/study/i,
        watch: {
            // 华医网按实际播放时长计进度，必须保持 1 倍速
            maxRate: 1,
            allowedRates: [1],
            playSelectors: ['.vjs-big-play-button', '.prism-big-play-button', '[class*="play"]'],
            nextSelectors: [],
        },
        quiz: {
            roots: ['table.tablestyle'],
            title: ['.q_name'],
            type: [],
            typeFrom: root => (/判断/.test(root?.textContent || '') ? 'judge' : ''),
            options: ['label'],
            optionText: [],
            blanks: [],
        },
    },
    {
        id: 'juming',
        name: '举名教育',
        hostRe: /(^|\.)jumingedu\.com$/i,
        quizRe: /\/medicalAssess|\/exam|\/assess/i,
        studyRe: /\/videoPlay|\/MedicalIndex|\/course|\/study/i,
        watch: {
            maxRate: 1,
            allowedRates: [1],
            playSelectors: ['.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: [],
            findNext: ({ document }) => nextInCatalog(
                document,
                '.directoryList .item',
                '.active, .current, .playing',
                el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: {
            roots: ['.itemTopic'],
            title: ['.title', '.stem'],
            type: [],
            typeFrom: root => (/判断题/.test(root?.textContent || '') ? 'judge' : ''),
            options: ['label.el-radio', 'label.el-checkbox', 'label'],
            optionText: ['.el-radio__label', '.el-checkbox__label'],
            blanks: [],
        },
    },
    {
        id: 'henanyixue',
        name: '河南继续医学教育',
        hostRe: /(^|\.)henanyixue\.com$/i,
        quizRe: /\/remoteProject\/examine\/|\/exam/i,
        studyRe: /\/remoteProject\/studyInterface\/|\/study|\/course/i,
        watch: {
            maxRate: 1,
            allowedRates: [1],
            playSelectors: ['.by-player__play-btn--center', '.by-player__replay-btn', 'button[aria-label="播放"]'],
            nextSelectors: [],
            findNext: ({ document }) => nextInCatalog(
                document,
                '.listRight li.flexbtw.mousePointer[id], .listRight li',
                '.active, .current',
                el => /已完成|100%/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: {
            roots: ['.subject-item', '.question-item', '.exam-question', '.el-radio-group', '.el-checkbox-group'],
            title: ['.subject-title', '.question-title', '.stem', '.title'],
            type: ['.subject-type', '.question-type'],
            options: ['label.el-radio', 'label.el-checkbox'],
            optionText: ['.el-radio__label', '.el-checkbox__label'],
            blanks: ['textarea', 'input[type="text"]'],
        },
    },
];

function classifyBySpec(spec, href) {
    try {
        const url = new URL(href);
        if (!spec.hostRe.test(url.hostname)) return '';
        const full = url.hostname + url.pathname + url.hash + url.search;
        if (spec.quizRe.test(full)) return 'quiz';
        if (spec.studyRe.test(full)) return 'study';
        return 'entry';
    } catch (_) {
        return '';
    }
}

function buildLongtailPlatform(spec) {
    const classify = href => classifyBySpec(spec, href);
    const courseKey = href => {
        try {
            const url = new URL(href);
            return `${spec.id}:${url.hostname}${url.pathname}${url.hash.split('?')[0]}`;
        } catch (_) {
            return spec.id;
        }
    };
    const create = ({ document, window = document?.defaultView, settings, bank, answerCache, unsafeWindow, attentionGuard, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused } = {}) => {
        const log = (message, tone = 'info') => { (onLog || (m => emit({ type: 'log', message: m, tone })))(message, tone); };
        return {
            id: spec.id,
            name: spec.name,
            courseKey,
            createStudy() {
                const w = spec.watch || {};
                return createUniversalWatch({
                    id: spec.id,
                    name: spec.name,
                    document,
                    window,
                    settings,
                    signal,
                    attentionGuard,
                    emit,
                    maxRate: w.maxRate ?? 2,
                    allowedRates: w.allowedRates || [0.5, 1, 1.25, 1.5, 2],
                    playSelectors: w.playSelectors,
                    nextSelectors: w.nextSelectors,
                    captchaSelectors: w.captchaSelectors || ['.yidun_popup', '.geetest_panel'],
                    findNext: w.findNext,
                    onDocTask: w.onDocTask,
                    onPopup: w.handleQuizPopup ? ctx => handleVideoQuizPopup({ ...ctx, name: spec.name }) : null,
                });
            },
            createQuiz() {
                return createUniversalQuiz({
                    profile: { id: spec.id, name: spec.name, ...(spec.quiz || DEFAULT_QUIZ_PROFILE) },
                    bank,
                    settings,
                    unsafeWindow,
                    answerCache,
                    onLog: log,
                    onQuestionProgress,
                    waitIfPaused,
                });
            },
        };
    };
    return { id: spec.id, name: spec.name, classify, create, spec };
}

const LONGTAIL_PLATFORMS = LONGTAIL_SPECS.map(buildLongtailPlatform);

module.exports = {
    LONGTAIL_SPECS,
    LONGTAIL_PLATFORMS,
    buildLongtailPlatform,
    handleVideoQuizPopup,
};
