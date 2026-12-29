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
            playSelectors: ['.vjs-big-play-button', '.vjs-play-control.vjs-paused', '[class*="big-play"]', '.play-btn'],
            nextSelectors: [],
            handleQuizPopup: true,
            onDocTask: ({ document, ticks }) => {
                // 互动微课分支：优先触发未点过的热点/卡片/知识弹层、开始/继续/下一步/提交/完成/返回列表按钮
                const pageWhBtn = [...document.querySelectorAll('.page-WH button, .page-WH [class*="btn"], [class*="page-wh"] button, [class*="submit-btn"], .btn-submit')]
                    .filter(isElementVisible)
                    .find(el => !el.disabled && /提交|确认|确定|完成|继续/.test((el.textContent || '').trim()));
                if (pageWhBtn) { pageWhBtn.click(); return 'progress'; }
                const actionBtn = [...document.querySelectorAll('button, a, [role="button"], .btn, .start-btn, .next-btn, .continue-btn, .finish-btn')]
                    .filter(isElementVisible)
                    .find(el => !el.disabled && /^(?:开始|开始学习|进入学习|下一步|下一页|继续|继续学习|继续播放|完成学习|学完了|返回列表|返回课程|知道了|我知道了|确定|确认|提交)$/.test((el.textContent || '').replace(/\s+/g, '')));
                if (actionBtn) { actionBtn.click(); return 'progress'; }
                // 互动微课中的热点/标签卡片（如蚊子/擦伤/中暑/昏厥/扭伤/国土篇/海因里希法则等交互项）
                const hotspot = [...document.querySelectorAll('[class*="hotspot"]:not(.done):not(.visited), [class*="point-item"]:not(.active):not(.visited), [class*="card-item"]:not(.visited), .interactive-item:not(.visited)')]
                    .filter(isElementVisible)
                    .find(el => el.dataset.yixueClicked !== '1');
                if (hotspot) {
                    hotspot.dataset.yixueClicked = '1';
                    hotspot.click();
                    return 'progress';
                }
                return ticks >= 6 && document.querySelector('.course-content, .page-container, .page-WH, .micro-course') ? 'done' : '';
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
    {
        id: 'zjooc',
        name: '浙江在线开放课程',
        hostRe: /(^|\.)zjooc\.cn$/i,
        quizRe: /\/exam|\/homework|\/quiz|\/test|\/paper|\/assignment/i,
        studyRe: /\/course|\/study|\/learn|\/ucenter/i,
        watch: {
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.prism-big-play-btn', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            findNext: ({ document }) => nextInCatalog(
                document,
                '.el-menu-item, .catalog-item, .chapter-item',
                '.is-active, .active, .current',
                el => /已完成|100%/.test(el.textContent || '') || el.classList.contains('done') || Boolean(el.querySelector('.icon-finish, .el-icon-check'))
            ),
        },
        quiz: {
            roots: ['.common-question .questiono-item', '.questiono-item', '.question-item'],
            title: ['.questiono-header .processing_img', '.questiono-header h6', '.questiono-header', '.question-title'],
            type: [],
            typeFrom: root => {
                if (root?.querySelector?.('.el-checkbox')) return 'multiple';
                if (root?.querySelector?.('.el-radio')) {
                    const texts = [...root.querySelectorAll('.el-radio__label, label.el-radio')].map(el => (el.textContent || '').trim());
                    if (texts.length === 2 && texts.every(t => /^(?:[A-B][.、\s]*)?(?:正确|错误|对|错|是|否)$/i.test(t))) return 'judge';
                    return 'single';
                }
                if (root?.querySelector?.('textarea, input[type="text"]')) return 'fill';
                return '';
            },
            options: ['label.el-radio', 'label.el-checkbox', '.option-item', 'label'],
            optionText: ['.el-radio__label', '.el-checkbox__label', '.processing_img'],
            blanks: ['textarea', 'input[type="text"]'],
        },
    },
    {
        id: 'chinahrt',
        name: '呼伦贝尔专技继续教育',
        hostRe: /(^|\.)chinahrt\.cn$/i,
        quizRe: /\/exam|\/test|\/paper|\/quiz|exam\.asp/i,
        studyRe: /onlineVideo\.asp|\/course|\/study|\/video|\/play/i,
        watch: {
            maxRate: 4,
            allowedRates: [1, 1.5, 2, 3, 4],
            playSelectors: ['.ck-bar-btn-play', '.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: [],
            handleQuizPopup: true,
            findNext: ({ document }) => nextInCatalog(
                document,
                '#cc a[vid], .chapter-list a[vid], .catalog-list li',
                '.active, .current, .on',
                el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'scgb',
        name: '四川干部网络学院',
        hostRe: /^web\.scgb\.gov\.cn$/i,
        quizRe: /\/h5\/evaluation|\/exam|\/test|\/quiz|\/evaluation/i,
        studyRe: /\/course|\/study|\/play|\/learn/i,
        watch: {
            // 按实际播放时长计学时，必须锁定 1 倍速
            maxRate: 1,
            allowedRates: [1],
            playSelectors: ['.vjs-big-play-button', '.vjs-play-control.vjs-paused', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            handleQuizPopup: true,
            findNext: ({ document }) => nextInCatalog(
                document,
                '.course-list li, .catalog-item, .chapter-item',
                '.active, .current, .is-active',
                el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: {
            roots: ['.question-item', '.exam-item', '.subject-item', '.van-radio-group', '.van-checkbox-group'],
            title: ['.question-title', '.subject-title', '.title', 'h4, h3'],
            type: ['.question-type', '.tag'],
            options: ['.van-radio', '.van-checkbox', 'label.el-radio', 'label.el-checkbox', '.option-item', 'label'],
            optionText: ['.van-radio__label', '.van-checkbox__label', '.el-radio__label', '.el-checkbox__label', '.option-text'],
            blanks: ['textarea', 'input[type="text"]'],
        },
    },
    {
        id: 'hubeizj',
        name: '湖北专技继续教育',
        hostRe: /(^|\.)chinamde\.(?:cn|net\.cn)$/i,
        quizRe: /\/me\/exams|\/exam|\/test|\/paper/i,
        studyRe: /\/play|\/me\/courses|\/course|\/study/i,
        watch: {
            maxRate: 2,
            allowedRates: [1, 1.25, 1.5, 2],
            playSelectors: ['.xgplayer-play', '.xgplayer-start', '.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: [],
            findNext: ({ document }) => {
                // 先自动展开折叠章节
                for (const header of document.querySelectorAll('.ant-collapse-header[aria-expanded="false"], .el-collapse-item__header:not(.is-active)')) {
                    if (isElementVisible(header) && header.dataset.yixueExpanded !== '1') {
                        header.dataset.yixueExpanded = '1';
                        try { header.click(); } catch (_) {}
                    }
                }
                return nextInCatalog(
                    document,
                    '.Play_child_item[data-id], .Play_child_item, .catalog-item',
                    '.active, .current, [class*="active"]',
                    el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
                );
            },
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'smjyxy',
        name: '福建开大三明学院继教',
        hostRe: /(^|\.)smjyxy\.cn$/i,
        quizRe: /\/exam|\/homework|\/test|\/quiz|\/paper/i,
        studyRe: /\/course|\/study|\/learn|\/play|\/video/i,
        watch: {
            // 未完成任务点平台禁止倍速时默认按 1 倍速稳妥推进
            maxRate: 1,
            allowedRates: [1],
            playSelectors: ['.vjs-big-play-button', '.prism-big-play-btn', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            findNext: ({ document }) => nextInCatalog(
                document,
                '.catalog-item, .chapter-item, .course-tree li',
                '.active, .current, .is-active',
                el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'hdu',
        name: '杭电继续教育',
        hostRe: /^(?:cjyw\.hdu\.edu\.cn|lmshzdz\.sccchina\.net)$/i,
        quizRe: /\/oxer|\/exam|\/homework|\/test|\/paper/i,
        studyRe: /\/course|\/study|\/learn|\/video|\/activity|\/venus/i,
        watch: {
            maxRate: 1,
            allowedRates: [1],
            playSelectors: ['.vjs-play-control', '.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            findNext: ({ window, document }) => {
                if (typeof window?.autoplay === 'function') return () => window.autoplay();
                return nextInCatalog(
                    document,
                    '.catalog-item, .chapter-item, .activity-item',
                    '.active, .current',
                    el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
                );
            },
        },
        quiz: {
            roots: ['.question-item', '.exam-question', '.subject-item', '.ots-question', '.item-box'],
            title: ['.question-title', '.subject-title', '.stem', '.title', 'h4, h3'],
            type: ['.question-type', '.subject-type', '.tag'],
            options: ['label.el-radio', 'label.el-checkbox', '.option-item', 'ul li label', 'label'],
            optionText: ['.el-radio__label', '.el-checkbox__label', '.option-text'],
            blanks: ['textarea', 'input[type="text"]', '[contenteditable="true"]'],
        },
    },
    {
        id: 'ludong',
        name: '鲁东大学继续教育',
        hostRe: /(^|\.)ludong\.tv$/i,
        quizRe: /\/exam|\/homework|\/test|\/paper|\/oxer/i,
        studyRe: /videolearning|\/course|\/study|\/learn|\/video/i,
        watch: {
            maxRate: 2,
            allowedRates: [1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.prism-big-play-btn', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            findNext: ({ window, document }) => {
                if (typeof window?.showRes === 'function' && Array.isArray(window?.courseInfo?.resList)) {
                    const list = window.courseInfo.resList;
                    const idx = list.findIndex(item => item.active || item.current);
                    const next = list[idx + 1];
                    if (next?.id) return () => window.showRes(next.id);
                }
                return nextInCatalog(
                    document,
                    '.catalog-item, .chapter-item, .res-item, .video-list li',
                    '.active, .current, .on',
                    el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
                );
            },
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'sccchina',
        name: '弘成学起Plus继续教育',
        hostRe: /(?:(^|\.)(?:sccchina\.net|chinaedu\.net|zhichenghz\.com)|^cjmanagerjxjy\.sdfmu\.edu\.cn)$/i,
        quizRe: /\/oxer|\/exam|\/homework|\/test|\/paper|\/quiz/i,
        studyRe: /\/preview\/index|\/course|\/study|\/learn|\/video|\/rspcourse|\/play/i,
        watch: {
            maxRate: 2,
            allowedRates: [1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.prism-big-play-btn', '.vjs-play-control', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            findNext: ({ window, document }) => {
                if (typeof window?.showRes === 'function' && Array.isArray(window?.courseInfo?.resList)) {
                    const list = window.courseInfo.resList;
                    const idx = list.findIndex(item => item.active || item.current);
                    const next = list[idx + 1];
                    if (next?.id) return () => window.showRes(next.id);
                }
                return nextInCatalog(
                    document,
                    '.catalog-item, .chapter-item, .res-item, .section-item, .el-tree-node',
                    '.active, .current, .is-current',
                    el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
                );
            },
        },
        quiz: {
            roots: ['.question-item', '.exam-question', '.subject-item', '.ots-question', '.question-box', '.topic-item'],
            title: ['.question-title', '.subject-title', '.stem', '.q-title', '.title', 'h4, h3'],
            type: ['.question-type', '.subject-type', '.q-type', '.el-tag', '.tag'],
            options: ['label.el-radio', 'label.el-checkbox', '.ant-radio-wrapper', '.ant-checkbox-wrapper', '.option-item', 'ul li label', 'label'],
            optionText: ['.el-radio__label', '.el-checkbox__label', '.option-text', '.opt-content'],
            blanks: ['textarea', 'input[type="text"]', '[contenteditable="true"]'],
        },
    },
    {
        id: 'xiaoxiang',
        name: '小象学习平台',
        hostRe: /(^|\.)xiaoxiangedu\.com$/i,
        quizRe: /\/exam\/answer|\/exam|\/quiz|\/test|\/paper/i,
        studyRe: /\/course\/|\/study|\/learn|\/video/i,
        watch: {
            // 平台限制 1 倍速按实际播放计进度
            maxRate: 1,
            allowedRates: [1],
            playSelectors: ['.art-state', '.art-icon-play', '.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            findNext: ({ document }) => nextInCatalog(
                document,
                '.n-tree-node, .chapter-item, .catalog-item',
                '.n-tree-node--selected, .active, .current',
                el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: {
            roots: ['.question-item', '.exam-question', '.subject-item', '.n-card'],
            title: ['.question-title', '.subject-title', '.stem', '.title'],
            type: ['.question-type', '.n-tag', '.tag'],
            options: ['.n-radio', '.n-checkbox', 'label.el-radio', 'label.el-checkbox', '.option-item', 'label'],
            optionText: ['.n-radio__label', '.n-checkbox__label', '.el-radio__label', '.el-checkbox__label', '.option-text'],
            blanks: ['textarea', 'input[type="text"]'],
        },
    },
    {
        id: 'learnin',
        name: '上海大学继续教育',
        hostRe: /(^|\.)(?:learnin\.com\.cn|icce\.shu\.edu\.cn)$/i,
        quizRe: /\/exam|\/homework|\/quiz|\/test|\/paper/i,
        studyRe: /\/learn\/|\/course\/|\/study/i,
        watch: {
            maxRate: 2,
            allowedRates: [1, 1.25, 1.5, 2],
            playSelectors: ['.pv-cover span', '.pv-playpause', '.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            onDocTask: ({ document, ticks }) => (ticks >= 4 && document.querySelector('.article-content, .rich-text, .doc-viewer, .pdf-viewer') ? 'done' : ''),
            findNext: ({ document }) => nextInCatalog(
                document,
                '.outline-item, .catalog-item, .chapter-item, .el-menu-item',
                '.active, .current, .is-active',
                el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'smartir',
        name: '智慧航安',
        hostRe: /(^|\.)smartirsecurity\.com$/i,
        quizRe: /\/exam|\/practice|\/exercise|\/test|\/quiz|\/paper/i,
        studyRe: /\/study|\/learn|\/course|\/knowledge|\/plan/i,
        watch: {
            maxRate: 2,
            allowedRates: [1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: [],
            onDocTask: ({ document, ticks }) => {
                // ASP.NET MVC 知识图文/识图逐页翻页，每页加载时平台自动上报记录
                const nextBtn = [...document.querySelectorAll('a, button, input[type="button"], input[type="submit"]')]
                    .filter(isElementVisible)
                    .find(el => !el.disabled && /^(?:下一页|下一节|下一步|继续学习|完成学习|开始学习)$/.test((el.textContent || el.value || '').replace(/\s+/g, '')));
                if (nextBtn) { nextBtn.click(); return 'progress'; }
                return ticks >= 5 && document.querySelector('.knowledge-content, .study-content, .img-viewer, .course-detail') ? 'done' : '';
            },
        },
        quiz: {
            roots: ['.question-box', '.question-item', '.exam-question', '.subject-item', 'form.exam-form'],
            title: ['.question-title', '.subject-title', '.stem', '.title', 'h4, h3'],
            type: ['.question-type', '.subject-type', '.badge', '.tag'],
            options: ['label.radio', 'label.checkbox', '.option-item', 'ul li label', 'label'],
            optionText: ['.option-text', 'span'],
            blanks: ['textarea', 'input[type="text"]'],
        },
    },
    {
        id: 'yxb',
        name: '亿学宝云服务平台',
        hostRe: /(^|\.)yxbyun\.com$/i,
        quizRe: /\/exam|\/homework|\/test|\/quiz|\/paper|\/unified/i,
        studyRe: /\/course|\/study|\/learn|\/video|\/chapter/i,
        watch: {
            maxRate: 2,
            allowedRates: [1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.prism-big-play-btn', '[class*="play"]'],
            nextSelectors: ['.next-btn:not([disabled])'],
            findNext: ({ document }) => nextInCatalog(
                document,
                '.chapter-menu-item, .el-menu-item, .catalog-item, .chapter-item',
                '.is-active, .active, .current',
                el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: DEFAULT_QUIZ_PROFILE,
    },
    {
        id: 'rsyp',
        name: '人社优培',
        hostRe: /^rsyp\.12333k\.cn$/i,
        quizRe: /\/train-exam|\/exam|\/test|\/paper/i,
        studyRe: /\/train-detail-course|\/studyVideo|\/course|\/study/i,
        watch: {
            // 平台支持前台自动播放最高 1.5 倍速
            maxRate: 1.5,
            allowedRates: [1, 1.25, 1.5],
            playSelectors: ['.prism-big-play-btn', '.prism-play-btn', '.vjs-big-play-button', '[class*="play"]'],
            nextSelectors: [],
            handleQuizPopup: true,
            findNext: ({ document }) => nextInCatalog(
                document,
                '.catalog-item',
                '.active, .current, .is-active',
                el => /已完成|100%|已学完/.test(el.textContent || '') || el.classList.contains('done')
            ),
        },
        quiz: DEFAULT_QUIZ_PROFILE,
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
