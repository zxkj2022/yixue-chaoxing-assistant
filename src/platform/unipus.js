'use strict';

const { createUniversalWatch, isElementVisible } = require('./universal-watch');
const { createUniversalQuiz, setNativeInputValue } = require('./universal-quiz');
const { visibleText, cleanTitle } = require('../questions/reader');

function classifyUnipus(href) {
    try {
        const url = new URL(href);
        if (!/(^|\.)unipus\.cn$/i.test(url.hostname)) return '';
        const full = url.pathname + url.hash;
        if (/(?:ucontent|uai|ucloud|ipub)\.unipus\.cn/i.test(url.hostname) && (/\/courseware\/|\/pc\/index\.html|\/unit|\/task|\/resource-detail\/|\/reader\/|\/study/i.test(full) || url.hash.length > 2)) return 'study';
        if (/\/exam|\/test|\/quiz/i.test(full)) return 'quiz';
        if (/\/courseware\/|\/learn|\/resource-detail\/|\/reader\//i.test(full)) return 'study';
        return 'entry';
    } catch (_) { return ''; }
}

function unipusCourseKey(href) {
    try {
        const url = new URL(href);
        const m = (url.pathname + url.hash).match(/(?:course|book|tutorial|resource-detail)[/=_-]([a-z0-9_-]+)/i);
        return m ? `unipus:${m[1]}` : 'unipus:' + url.hostname + url.pathname;
    } catch (_) { return ''; }
}

function robustClick(element) {
    if (!element) return false;
    const view = element.ownerDocument?.defaultView;
    const rect = typeof element.getBoundingClientRect === 'function' ? element.getBoundingClientRect() : { left: 0, top: 0, width: 10, height: 10 };
    const init = {
        bubbles: true,
        cancelable: true,
        clientX: rect.left + rect.width / 2,
        clientY: rect.top + rect.height / 2,
        button: 0,
    };
    try {
        if (typeof view?.PointerEvent === 'function') element.dispatchEvent(new view.PointerEvent('pointerdown', { ...init, pointerId: 1 }));
        if (typeof view?.MouseEvent === 'function') element.dispatchEvent(new view.MouseEvent('mousedown', init));
        if (typeof view?.PointerEvent === 'function') element.dispatchEvent(new view.PointerEvent('pointerup', { ...init, pointerId: 1 }));
        if (typeof view?.MouseEvent === 'function') element.dispatchEvent(new view.MouseEvent('mouseup', init));
        element.click?.();
        return true;
    } catch (_) {
        try { element.click?.(); return true; } catch (__) { return false; }
    }
}

async function dragElementToElement(sourceEl, targetEl, { steps = 16, stepMs = 16 } = {}) {
    if (!sourceEl || !targetEl) return false;
    const view = sourceEl.ownerDocument?.defaultView;
    if (!view || typeof view.MouseEvent !== 'function') return false;
    const sRect = sourceEl.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();
    const startX = sRect.left + sRect.width / 2;
    const startY = sRect.top + sRect.height / 2;
    const endX = tRect.left + tRect.width / 2;
    const endY = tRect.top + tRect.height / 2;
    const fire = (target, type, x, y, buttons) => {
        const init = { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons };
        if (type.startsWith('pointer') && typeof view.PointerEvent === 'function') {
            target.dispatchEvent(new view.PointerEvent(type, { ...init, pointerId: 1 }));
        } else {
            target.dispatchEvent(new view.MouseEvent(type, init));
        }
    };
    fire(sourceEl, 'pointerdown', startX, startY, 1);
    fire(sourceEl, 'mousedown', startX, startY, 1);
    for (let i = 1; i <= steps; i++) {
        const ratio = i / steps;
        const x = startX + (endX - startX) * ratio;
        const y = startY + (endY - startY) * ratio;
        fire(sourceEl.ownerDocument, 'pointermove', x, y, 1);
        fire(sourceEl.ownerDocument, 'mousemove', x, y, 1);
        if (stepMs > 0) await new Promise(r => view.setTimeout(r, stepMs));
    }
    fire(targetEl, 'pointerup', endX, endY, 0);
    fire(targetEl, 'mouseup', endX, endY, 0);
    return true;
}

function parseReviseMistakeAnswer(raw) {
    const text = String(raw || '').trim();
    const m = text.match(/(?:将|把|修改)?\s*[“"']?([^“"'\s为改=\->]+)[”"']?\s*(?:修改为|改为|替换为|->|=>|为)\s*[“"']?([^”"'\n]+)[”"']?/);
    if (!m) return null;
    return { source: m[1].trim(), target: m[2].trim() };
}

function extractReactFiberProps(element) {
    if (!element || typeof element !== 'object') return null;
    const key = Object.keys(element).find(k => k.startsWith('__reactFiber$') || k.startsWith('__reactInternalInstance$'));
    let fiber = key ? element[key] : null;
    for (let depth = 0; fiber && depth < 18; depth++, fiber = fiber.return) {
        const props = fiber.memoizedProps || fiber.pendingProps;
        if (props?.question?.contents?.[0]?.points || props?.question?.contents?.[0]?.path) return props.question;
    }
    return null;
}

function extractUnipusContext(document) {
    const parts = [];
    // 提取题目要求与指导语
    const direction = [...document.querySelectorAll('.direction, .question-direction, .task-requirement, [class*="direction-text"]')]
        .map(el => visibleText(el)).filter(Boolean).join(' ');
    if (direction) parts.push('题目要求：' + direction.slice(0, 300));
    // 提取选词填空词库与生词提示
    const wordBank = [...document.querySelectorAll('.question-material-banked-cloze .word-item, .banked-cloze-words li, .word-bank span')]
        .map(el => visibleText(el)).filter(Boolean);
    if (wordBank.length) parts.push('备选词库：' + wordBank.join(' / '));
    const glossary = [...document.querySelectorAll('.glossary-item, [class*="vocab-hint"]')]
        .map(el => visibleText(el)).filter(Boolean);
    if (glossary.length) parts.push('生词提示：' + glossary.join(' / '));
    // 提取已加载的听力文本或视频字幕轨道（含 TextTrack cues）
    const scriptChunks = [...document.querySelectorAll('.audio-script, .listening-script, .transcript-content, .vtt-cue, [class*="subtitle-text"], [class*="caption-text"]')]
        .map(el => visibleText(el)).filter(Boolean);
    for (const media of document.querySelectorAll('video, audio')) {
        try {
            const tracks = [...(media.textTracks || [])];
            for (const track of tracks) {
                const cues = [...(track.cues || track.activeCues || [])];
                for (const cue of cues) {
                    if (cue?.text) scriptChunks.push(String(cue.text).replace(/<[^>]+>/g, '').trim());
                }
            }
        } catch (_) {}
    }
    const scriptText = [...new Set(scriptChunks)].join(' ');
    if (scriptText) parts.push('视听说字幕/原文：' + scriptText.slice(0, 900));
    return parts.join('\n');
}

function installUnipusOralBridge(targetWindow) {
    if (!targetWindow?.navigator?.mediaDevices) return null;
    const mediaDevices = targetWindow.navigator.mediaDevices;
    if (mediaDevices.__yixueOralBridge) return mediaDevices.__yixueOralBridge;
    const rawGetUserMedia = typeof mediaDevices.getUserMedia === 'function' ? mediaDevices.getUserMedia : null;
    if (!rawGetUserMedia) return null;

    let armed = null;
    let activeCleanup = () => {};

    function createVirtualAudioStream(config) {
        const AudioCtx = targetWindow.AudioContext || targetWindow.webkitAudioContext;
        if (typeof AudioCtx !== 'function') return null;
        const ctx = new AudioCtx();
        const dest = ctx.createMediaStreamDestination();
        const mediaEl = config.kind === 'video' ? targetWindow.document.createElement('video') : new targetWindow.Audio();
        mediaEl.crossOrigin = 'anonymous';
        mediaEl.src = config.url;
        if (config.kind === 'video') {
            mediaEl.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px';
            targetWindow.document.body?.append(mediaEl);
        }
        const source = ctx.createMediaElementSource(mediaEl);
        source.connect(dest);
        let stopTimer = null;
        const cleanup = () => {
            if (stopTimer !== null) { targetWindow.clearInterval(stopTimer); stopTimer = null; }
            try { mediaEl.pause(); mediaEl.remove?.(); } catch (_) {}
            try { ctx.close?.(); } catch (_) {}
        };
        const startPlay = () => {
            if (Number.isFinite(config.start) && config.start > 0) {
                try { mediaEl.currentTime = config.start; } catch (_) {}
            }
            Promise.resolve(mediaEl.play?.()).catch(() => {});
            if (Number.isFinite(config.end) && config.end > 0) {
                stopTimer = targetWindow.setInterval(() => {
                    if (mediaEl.currentTime >= config.end || mediaEl.ended) cleanup();
                }, 80);
            }
        };
        const delayMs = Math.max(0, Number(config.startBufferMs) || 0);
        if (delayMs > 0) targetWindow.setTimeout(startPlay, delayMs);
        else startPlay();
        activeCleanup = cleanup;
        return dest.stream;
    }

    const patched = async function getUserMedia(constraints) {
        if (armed && constraints?.audio) {
            const cfg = armed;
            armed = null;
            try {
                const stream = createVirtualAudioStream(cfg);
                if (stream) return stream;
            } catch (_) {}
        }
        return rawGetUserMedia.call(mediaDevices, constraints);
    };

    mediaDevices.getUserMedia = patched;
    const api = {
        armAudio(url, { startBufferMs = 1200 } = {}) {
            if (!url) return false;
            activeCleanup();
            armed = { kind: 'audio', url, startBufferMs };
            return true;
        },
        armVideoDub(url, { start = 0, end = 0, startBufferMs = 400 } = {}) {
            if (!url) return false;
            activeCleanup();
            armed = { kind: 'video', url, start, end, startBufferMs };
            return true;
        },
        isArmed: () => Boolean(armed),
        uninstall() {
            armed = null;
            activeCleanup();
            if (mediaDevices.getUserMedia === patched) mediaDevices.getUserMedia = rawGetUserMedia;
            delete mediaDevices.__yixueOralBridge;
        },
    };
    mediaDevices.__yixueOralBridge = api;
    return api;
}

function readUnipusQuestions(document, unsafeWindow) {
    const questions = [];
    const contextPrefix = extractUnipusContext(document);
    const withCtx = title => (contextPrefix ? `${contextPrefix}\n${title}` : title);

    // 1. 单选 / 多选（.question-common-abs-choice）
    [...document.querySelectorAll('.question-common-abs-choice')].forEach((root, idx) => {
        const isMulti = root.classList.contains('multipleChoice') || Boolean(root.querySelector('[class*="multiple"]'));
        const stemEl = root.querySelector('.question-common-abs-stem, .stem, .question-title') || root;
        const title = cleanTitle(visibleText(stemEl));
        const optEls = [...root.querySelectorAll('.option')];
        if (!title || optEls.length < 2) return;
        const choices = optEls.map((el, i) => {
            const cap = el.querySelector('.caption');
            const letter = String(cap?.textContent || String.fromCharCode(65 + i)).replace(/[^A-Za-z]/g, '').toUpperCase() || String.fromCharCode(65 + i);
            const text = visibleText(el.querySelector('.content, .option-text') || el, { excludeMarkers: true });
            return { index: i, letter, text, element: el, input: el.querySelector('input') };
        });
        questions.push({
            id: root.id || `unipus-choice-${idx + 1}`,
            title,
            promptTitle: withCtx(title),
            type: isMulti ? 'multiple' : 'single',
            options: choices.map(c => c.text),
            choices,
            fields: [],
            element: root,
            encryptedFont: false,
            customApply: async answer => {
                const letters = String(answer || '').toUpperCase().match(/[A-Z]/g) || [];
                const targetSet = new Set(isMulti ? letters : letters.slice(0, 1));
                let hit = 0;
                for (const c of choices) {
                    const matched = targetSet.has(c.letter) || String(answer || '').trim().toLowerCase() === c.text.trim().toLowerCase();
                    if (matched) { robustClick(c.element); hit++; }
                }
                return hit > 0;
            },
        });
    });

    // 2. 填空 / 选词填空 / 文本匹配 / 心得 / 写作（原生 React setter）
    const inputConfigs = [
        { sel: '.fill-blank-reply .fe-scoop', input: '.input-user-answer input, input', type: 'fill', prefix: 'unipus-blank' },
        { sel: '.question-material-banked-cloze-scoop .fe-scoop', input: '.input-wrapper input, input', type: 'fill', prefix: 'unipus-cloze' },
        { sel: '.question-common-abs-textmatch', input: '.input-wrapper input.textbox, input', type: 'fill', prefix: 'unipus-match' },
        { sel: '.question-common-abs-reply .question-inputbox', input: '.question-inputbox-body textarea, textarea', type: 'answer', prefix: 'unipus-thought' },
        { sel: '.comp-scoop-reply .fe-scoop', input: '.question-textarea textarea, textarea', type: 'answer', prefix: 'unipus-write' },
    ];
    for (const cfg of inputConfigs) {
        [...document.querySelectorAll(cfg.sel)].forEach((root, idx) => {
            const inputs = [...root.querySelectorAll(cfg.input)].filter(el => !el.disabled);
            if (!inputs.length) return;
            const title = cleanTitle(visibleText(root.closest('.question-item, .component-htmlview, section') || root));
            if (!title) return;
            questions.push({
                id: root.id || `${cfg.prefix}-${idx + 1}`,
                title,
                promptTitle: withCtx(title),
                type: cfg.type,
                options: [],
                choices: [],
                fields: inputs.map(el => ({ kind: 'input', element: el, id: el.id || '' })),
                element: root,
                encryptedFont: false,
                customApply: answer => {
                    const parts = inputs.length > 1 ? String(answer || '').split(/###|#!#|#|\r?\n/).map(s => s.trim()).filter(Boolean) : [String(answer || '').trim()];
                    let ok = true;
                    inputs.forEach((input, i) => {
                        const val = cfg.prefix === 'unipus-match' ? String(parts[i] ?? parts[0] ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 1) : String(parts[i] ?? parts[0] ?? '');
                        if (!val) { ok = false; return; }
                        ok = setNativeInputValue(input, val) && ok;
                    });
                    return ok;
                },
            });
        });
    }

    // 3. 下拉选择（DropdownSelection）
    [...document.querySelectorAll('.comp-scoop-reply-dropdown-selection-overflow .fe-scoop')].forEach((root, idx) => {
        const trigger = root.querySelector('.ant-dropdown-trigger.user-answer, .ant-dropdown-trigger');
        if (!trigger) return;
        const title = cleanTitle(visibleText(root.closest('.component-htmlview, section') || root));
        if (!title) return;
        questions.push({
            id: root.dataset?.scoopIndex ? `unipus-drop-${root.dataset.scoopIndex}` : `unipus-drop-${idx + 1}`,
            title,
            promptTitle: withCtx(title),
            type: 'single',
            options: [],
            choices: [],
            fields: [],
            element: root,
            encryptedFont: false,
            customApply: async answer => {
                robustClick(trigger);
                await new Promise(r => (document.defaultView?.setTimeout || setTimeout)(r, 120));
                const options = [...document.querySelectorAll('.scoop-select-dropdown:not(.ant-dropdown-hidden) .select-option')];
                const needle = String(answer || '').trim().toLowerCase();
                const hit = options.find(el => visibleText(el).toLowerCase() === needle || visibleText(el).toLowerCase().includes(needle)) ||
                    (/^[A-Z]$/i.test(needle) ? options[needle.toUpperCase().charCodeAt(0) - 65] : null);
                if (!hit) return false;
                robustClick(hit);
                return true;
            },
        });
    });

    // 4. 短文改错（ReviseMistake）
    [...document.querySelectorAll('.revise-mistake-reply-content .mistake-marker')].forEach((root, idx) => {
        const title = cleanTitle(visibleText(root));
        if (!title) return;
        questions.push({
            id: `unipus-revise-${idx + 1}`,
            title,
            promptTitle: `请找出并改正短文错误，格式为“修改 原词 为 新词”：\n${title}`,
            type: 'answer',
            options: [],
            choices: [],
            fields: [],
            element: root,
            encryptedFont: false,
            customApply: async answer => {
                const parsed = parseReviseMistakeAnswer(answer);
                if (!parsed) return false;
                const atom = [...root.querySelectorAll('.word.mistake-atom')].find(el => visibleText(el).toLowerCase() === parsed.source.toLowerCase());
                if (!atom) return false;
                robustClick(atom.querySelector('.mistake-atom-text') || atom);
                await new Promise(r => (document.defaultView?.setTimeout || setTimeout)(r, 80));
                const changeBtn = document.querySelector('.popover-mistake-atom .mistake-item-action');
                if (changeBtn) robustClick(changeBtn);
                const editInput = document.querySelector('#edit-form_text, input.edit-form-input');
                if (!editInput) return false;
                setNativeInputValue(editInput, parsed.target);
                const submitBtn = document.querySelector('.button-mistake-submit');
                if (submitBtn) robustClick(submitBtn);
                return true;
            },
        });
    });

    // 5. 拖拽排序（SortableSequence）
    const sortWrapper = document.querySelector('#sortableListWrapper.sortable-list-wrapper');
    if (sortWrapper) {
        const items = [...sortWrapper.querySelectorAll('.sequence-reply-view-item, li')];
        if (items.length >= 2) {
            const labels = items.map(el => visibleText(el));
            questions.push({
                id: 'unipus-sort-1',
                title: '请按正确顺序排列以下条目（返回如 A,B,C 或 1,2,3）：' + labels.join(' | '),
                type: 'answer',
                options: labels,
                choices: [],
                fields: [],
                element: sortWrapper,
                encryptedFont: false,
                customApply: async answer => {
                    const order = String(answer || '').toUpperCase().match(/[A-Z]/g) || [];
                    if (order.length < 2) return false;
                    for (let targetIdx = 0; targetIdx < order.length; targetIdx++) {
                        const currentItems = [...sortWrapper.querySelectorAll('.sequence-reply-view-item, li')];
                        const sourceEl = currentItems.find(el => visibleText(el).trim().toUpperCase().startsWith(order[targetIdx]));
                        const targetEl = currentItems[targetIdx];
                        if (sourceEl && targetEl && sourceEl !== targetEl) {
                            await dragElementToElement(sourceEl, targetEl, { steps: 8, stepMs: 10 });
                        }
                    }
                    return true;
                },
            });
        }
    }

    // 6. 口语跟读 & 视频配音（调用虚拟麦克风桥接）
    const oralSentences = [...document.querySelectorAll('.oral-study-sentence')].filter(el => !visibleText(el.querySelector('.score_layout')));
    if (oralSentences.length) {
        questions.push({
            id: 'unipus-oral-1',
            title: 'U校园口语跟读任务（共 ' + oralSentences.length + ' 句）',
            type: 'answer',
            options: [],
            choices: [],
            fields: [],
            element: oralSentences[0],
            encryptedFont: false,
            customApply: async () => {
                const bridge = installUnipusOralBridge(unsafeWindow || document.defaultView);
                if (!bridge) return false;
                let triggered = 0;
                for (const sentence of oralSentences) {
                    const audioUrl = sentence.querySelector('.question-audio.audio-origin audio, audio')?.getAttribute('src') || '';
                    const recBtn = sentence.querySelector('.record-icon, button[class*="record"]');
                    if (audioUrl && recBtn && bridge.armAudio(audioUrl)) {
                        robustClick(recBtn);
                        triggered++;
                    }
                }
                return triggered > 0;
            },
        });
    }

    const dubNode = document.querySelector('.question-video-dub-pc');
    if (dubNode) {
        const dubData = extractReactFiberProps(dubNode);
        const videoUrl = dubData?.contents?.[0]?.path || '';
        const points = dubData?.contents?.[0]?.points || [];
        if (videoUrl && points.length) {
            questions.push({
                id: 'unipus-dub-1',
                title: 'U校园视频配音任务（共 ' + points.length + ' 段）',
                type: 'answer',
                options: [],
                choices: [],
                fields: [],
                element: dubNode,
                encryptedFont: false,
                customApply: async () => {
                    const bridge = installUnipusOralBridge(unsafeWindow || document.defaultView);
                    if (!bridge) return false;
                    const first = points[0];
                    const recBtn = dubNode.querySelector('.record-icon, button[class*="record"]');
                    if (recBtn && bridge.armVideoDub(videoUrl, { start: first.start, end: first.end })) {
                        robustClick(recBtn);
                        return true;
                    }
                    return false;
                },
            });
        }
    }

    return questions;
}

function createUnipusAdapter({ document, window = document?.defaultView, settings, bank, answerCache, unsafeWindow, attentionGuard, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused } = {}) {
    function createStudy() {
        return createUniversalWatch({
            id: 'unipus',
            name: 'U校园',
            document,
            window,
            settings,
            signal,
            attentionGuard,
            emit,
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.prism-big-play-btn', '[class*="play-btn"]'],
            nextSelectors: ['[class*="layoutHeaderStyle--next"]', '.next-btn:not([disabled])', '[class*="next"]:not([disabled])'],
            onPopup: ({ document: doc, log }) => {
                const closeBtn = [...doc.querySelectorAll('.ant-modal-close, .video-popup-close, [class*="popup"] button')].find(el => isElementVisible(el) && /关闭|跳过|继续/.test(el.textContent || ''));
                if (closeBtn) { closeBtn.click(); log('U校园：已关闭视频弹窗继续学习。'); return 'pause'; }
                return '';
            },
            onDocTask: ({ document: doc, ticks }) => {
                // 探索版精读/词汇卡片/说明页自动推进
                const nextCard = [...doc.querySelectorAll('.vocab-next, .card-next, [class*="next-card"], button')]
                    .filter(isElementVisible)
                    .find(el => !el.disabled && /^(?:下一步|继续学习|下一页|跳过录音|跳过)$/.test((el.textContent || '').replace(/\s+/g, '')));
                if (nextCard) { nextCard.click(); return 'progress'; }
                // 纯口语录音任务自动跳过，避免挂机卡住
                if (doc.querySelector('.oral-record, [class*="speaking-record"], .record-btn-wrap') && !doc.querySelector('video') && ticks >= 2) return 'done';
                if (doc.querySelector('.component-htmlview, .vocabulary-list, .review-checklist, .reader-content, [class*="intro-page"], [class*="vocab-card"]') && ticks >= 4) return 'done';
                return '';
            },
        });
    }

    function createQuiz() {
        return createUniversalQuiz({
            profile: {
                id: 'unipus',
                name: 'U校园',
                read: doc => readUnipusQuestions(doc, unsafeWindow || window),
            },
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
        id: 'unipus',
        name: 'U校园',
        createStudy,
        createQuiz,
        courseKey: unipusCourseKey,
    };
}

module.exports = {
    classifyUnipus,
    unipusCourseKey,
    robustClick,
    dragElementToElement,
    parseReviseMistakeAnswer,
    extractReactFiberProps,
    extractUnipusContext,
    installUnipusOralBridge,
    readUnipusQuestions,
    createUnipusAdapter,
};
