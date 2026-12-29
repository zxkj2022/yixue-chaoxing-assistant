'use strict';

const { createUniversalWatch, isElementVisible } = require('./universal-watch');
const { createUniversalQuiz, readProfileQuestions, setNativeInputValue } = require('./universal-quiz');
const { visibleText, cleanTitle } = require('../questions/reader');

function classifyMooc163(href) {
    try {
        const url = new URL(href);
        if (!/(^|\.)icourse163\.org$/i.test(url.hostname)) return '';
        const full = url.pathname + url.hash + url.search;
        if (/ojhw|examObject|newExam|\/quiz\b|\/hw\b|type=(?:quiz|exam|hw|ojhw)/i.test(full)) return 'quiz';
        if (/\/mooc\/learn\/|\/learn\/|type=detail/i.test(full)) return 'study';
        return 'entry';
    } catch (_) { return ''; }
}

function mooc163CourseKey(href) {
    try {
        const url = new URL(href);
        const tid = url.searchParams.get('tid') || url.hash.match(/tid=(\d+)/i)?.[1] || '';
        const slug = url.pathname.match(/\/(?:mooc\/)?learn\/([^/?#]+)/i)?.[1] || '';
        return tid ? `mooc:${tid}` : slug ? `mooc:${slug}` : 'mooc:' + url.pathname;
    } catch (_) { return ''; }
}

function stripCodeFence(raw) {
    const text = String(raw || '').trim();
    const match = text.match(/```[a-zA-Z0-9_+#-]*\r?\n([\s\S]*?)```/);
    return (match ? match[1] : text).trim();
}

function dispatchMouseUpClick(el) {
    if (!el) return false;
    const view = el.ownerDocument?.defaultView;
    try {
        if (typeof view?.MouseEvent === 'function') {
            el.dispatchEvent(new view.MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 0 }));
            el.dispatchEvent(new view.MouseEvent('mouseup', { bubbles: true, cancelable: true, button: 0 }));
        }
        el.click?.();
        return true;
    } catch (_) {
        try { el.click?.(); return true; } catch (__) { return false; }
    }
}

function findMoocLearnNext(doc) {
    // 新版 /mooc/learn 顺序：同小节内容标签 → 小节下拉下一项 → 章节下拉下一项
    const tabs = [...doc.querySelectorAll('.learn-unit-tabs-scroll button, .learn-unit-tabs-scroll [role="tab"], [role="tablist"] [role="tab"]')]
        .filter(el => isElementVisible(el) && !el.disabled && el.getAttribute('aria-disabled') !== 'true');
    if (tabs.length > 1) {
        const activeIdx = tabs.findIndex(el => el.getAttribute('aria-selected') === 'true' || /\b(?:active|current|selected)\b/i.test(el.className || ''));
        if (activeIdx >= 0 && activeIdx + 1 < tabs.length) return () => tabs[activeIdx + 1].click();
    }
    const dropdownItems = [...doc.querySelectorAll('.j-unit-list li, .j-chapter-list li, [class*="unit-menu"] li, [class*="chapter-menu"] li')]
        .filter(isElementVisible);
    if (dropdownItems.length > 1) {
        const activeIdx = dropdownItems.findIndex(el => /\b(?:active|current|selected)\b/i.test(el.className || ''));
        if (activeIdx >= 0 && activeIdx + 1 < dropdownItems.length) return () => dropdownItems[activeIdx + 1].click();
    }
    return null;
}

function readOjQuestions(document) {
    const items = [...document.querySelectorAll('.m-ojhomework .u-ojQuestion, .m-onlineJudge .u-ojQuestion')];
    return items.map((root, idx) => {
        const textarea = root.querySelector('.u-edu-codeEditor textarea.j-textarea, textarea.j-textarea');
        if (!textarea) return null;
        const langDisplay = root.querySelector('.u-edu-codeEditor .j-lang .j-up');
        let lang = String(langDisplay?.textContent || '').trim();
        if (!lang || /选择语言/.test(lang)) {
            const firstOpt = root.querySelector('.u-edu-codeEditor .j-lang .list li, .u-edu-codeEditor .j-lang .list a');
            if (firstOpt) {
                try { firstOpt.click(); } catch (_) {}
                lang = String(firstOpt.textContent || 'C').trim() || 'C';
            } else {
                lang = 'C';
            }
        }
        const stemNode = root.querySelector('.j-title, .qaDescription, .u-ojTitle') || root;
        const title = cleanTitle(visibleText(stemNode));
        if (!title) return null;
        return {
            id: root.id || `mooc-oj-${idx + 1}`,
            title,
            promptTitle: `${title}\n请使用 ${lang} 语言编写完整可提交程序，仅返回代码，不要解释。`,
            type: 'answer',
            options: [],
            choices: [],
            fields: [{ kind: 'input', element: textarea, id: textarea.id || '' }],
            element: root,
            encryptedFont: false,
            customApply: rawAnswer => {
                const code = stripCodeFence(rawAnswer);
                if (!code) return false;
                return setNativeInputValue(textarea, code);
            },
        };
    }).filter(Boolean);
}

function createMooc163Adapter({ document, window = document?.defaultView, settings, bank, answerCache, unsafeWindow, attentionGuard, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused } = {}) {
    const legacyProfile = {
        id: 'mooc',
        name: '中国大学MOOC',
        roots: ['.u-questionItem', '[class*="questionBody"]'],
        title: ['.j-title .j-richTxt', '.j-title', '[class*="questionInfo"]'],
        type: ['.j-qacate', '.qaCate span'],
        options: ['.choices li', '[class*="optionBody"]'],
        optionText: ['.f-richEditorText', '.optionCnt'],
        blanks: ['.m-FillBlank textarea', '.quill .ql-editor', 'textarea', 'input[type="text"]'],
        captcha: '',
    };

    const newExamProfile = {
        id: 'mooc-new-exam',
        name: '中国大学MOOC新版考试',
        roots: ['.ant-form-item:not(#timeBox)'],
        title: ['.ant-form-item-label', '[class*="title"]'],
        type: ['.ant-tag'],
        options: ['[class*="__option__"]', '.ant-radio-wrapper', '.ant-checkbox-wrapper'],
        optionText: [],
        blanks: ['.quill .ql-editor', 'textarea'],
        captcha: '',
    };

    function handleVideoPopup({ document: doc, log }) {
        // 视频弹题：自动选一项并点「提交」与「继续学习」，防止卡住视频
        const popup = [...doc.querySelectorAll('.m-videoQuiz, .u-videoQuiz, .j-quiz-dialog, .m-modal')].find(el => isElementVisible(el) && el.querySelector('.j-submit,.j-continue,.choices li,input[type="radio"],input[type="checkbox"]'));
        if (!popup) return '';
        const continueBtn = [...popup.querySelectorAll('.j-continue, button, a')].find(el => isElementVisible(el) && /继续学习|继续播放/.test(el.textContent || ''));
        if (continueBtn) {
            continueBtn.click();
            log('中国大学MOOC：已关闭视频弹题并继续播放。');
            return 'pause';
        }
        const checked = popup.querySelector('input[type="radio"]:checked, input[type="checkbox"]:checked');
        if (!checked) {
            const firstOpt = popup.querySelector('.choices li input, input[type="radio"], input[type="checkbox"]') || popup.querySelector('.choices li');
            if (firstOpt) firstOpt.click();
        }
        const submitBtn = [...popup.querySelectorAll('.j-submit, button, a')].find(el => isElementVisible(el) && /提交|确定/.test(el.textContent || ''));
        if (submitBtn) {
            submitBtn.click();
            log('中国大学MOOC：已自动处理视频内弹题。');
            return 'pause';
        }
        return '';
    }

    function createStudy() {
        return createUniversalWatch({
            id: 'mooc163',
            name: '中国大学MOOC',
            document,
            window,
            settings,
            signal,
            attentionGuard,
            emit,
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.prism-big-play-btn', '.ux-video-player .play', '[class*="big-play"]'],
            nextSelectors: ['.j-next', '[class*="next"]:not([disabled])'],
            captchaSelectors: ['.yidun_popup', '.geetest_panel'],
            onPopup: handleVideoPopup,
            findNext: ({ document: doc }) => findMoocLearnNext(doc),
            onDocTask: ({ document: doc, ticks }) => {
                // 新版 /mooc/learn 缩略图文档阅读器（mooc-docs-reader）逐页翻页
                const thumbs = [...doc.querySelectorAll('.mooc-docs-reader .thumbnail-item, .mooc-docs-reader [class*="thumb-item"], .mooc-docs-reader [class*="thumbnail"]')].filter(isElementVisible);
                if (thumbs.length > 1) {
                    const activeIdx = thumbs.findIndex(el => /\b(?:active|current|selected)\b/i.test(el.className || '') || el.getAttribute('aria-current') === 'true');
                    if (activeIdx >= 0 && activeIdx + 1 < thumbs.length) {
                        thumbs[activeIdx + 1].click();
                        return 'progress';
                    }
                    if (activeIdx === thumbs.length - 1 && ticks >= 2) return 'done';
                }
                // 老版 ux-h5pdfreader：翻页按钮监听 mouseup
                const h5Next = doc.querySelector('a.ux-h5pdfreader_container_footer_pages_next');
                if (h5Next && isElementVisible(h5Next) && !h5Next.classList.contains('disable')) {
                    const curIn = doc.querySelector('input.ux-h5pdfreader_container_footer_pages_in');
                    const totalText = doc.querySelector('[class*="ux-h5pdfreader_container_footer_pages_total"]')?.textContent || '';
                    const cur = Number(curIn?.value);
                    const total = Number((totalText.match(/\d+/) || [])[0]);
                    if (Number.isFinite(cur) && Number.isFinite(total) && total > 0 && cur >= total) return 'done';
                    dispatchMouseUpClick(h5Next);
                    return 'progress';
                }
                const nextBtn = [...doc.querySelectorAll('.ux-pdf-reader .next, .j-next-page, [class*="nextPage"]')].find(isElementVisible);
                if (nextBtn && !nextBtn.disabled) { nextBtn.click(); return 'progress'; }
                if (doc.querySelector('.mooc-docs-reader, .ux-h5pdfreader, .ux-pdf-reader, .u-learn-moduletitle, .m-richText') && ticks >= 3) return 'done';
                return '';
            },
        });
    }

    function normalizeJudgeOptions(questions) {
        for (const q of questions) {
            if (q.type === 'judge' && (!q.options || q.options.length === 0)) {
                q.options = ['正确', '错误'];
            }
        }
        return questions;
    }

    function createQuiz() {
        const profile = {
            id: 'mooc163',
            name: '中国大学MOOC',
            read: doc => {
                const oj = readOjQuestions(doc);
                if (oj.length) return oj;
                const legacy = readProfileQuestions(doc, legacyProfile);
                if (legacy.length) return normalizeJudgeOptions(legacy);
                return normalizeJudgeOptions(readProfileQuestions(doc, newExamProfile));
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
        id: 'mooc163',
        name: '中国大学MOOC',
        createStudy,
        createQuiz,
        courseKey: mooc163CourseKey,
    };
}

module.exports = { classifyMooc163, mooc163CourseKey, stripCodeFence, readOjQuestions, findMoocLearnNext, createMooc163Adapter };
