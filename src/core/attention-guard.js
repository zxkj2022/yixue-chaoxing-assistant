'use strict';

const { delay, abortError } = require('./primitives');

const FACE_OVERLAY_SELECTOR = [
    '[class*="face"]', '[id*="face"]',
    '[class*="Face"]', '[id*="Face"]',
    '[class*="mask"]', '[id*="mask"]',
    '[class*="Mask"]', '[id*="Mask"]',
    '[class*="popup"]', '[id*="popup"]',
    '[class*="Popup"]', '[id*="Popup"]',
    '[class*="dialog"]', '[role="dialog"]',
    '.el-dialog', '.el-message-box', '.layui-layer', '.popDiv', '.AlertCon',
].join(',');

const FACE_TEXT_RE = /(?:请使用手机\s*APP\s*采集人脸|人脸识别验证|人脸认证|活体检测|扫码完成人脸|请先完成人脸(?:识别|采集|验证))/i;
const CAPTCHA_SELECTOR = '.yidun_popup,.yidun_modal,.geetest_panel,.geetest_holder,.yidun_bgimg,.nc-container .nc_wrapper';
const CAPTCHA_OVERLAY_RE = /(?:请完成安全验证|滑动验证|拖动滑块|点击完成人机验证|行为验证)/;

function isOwnUi(node) {
    return Boolean(node?.closest?.('#yixue-ui-root,[data-yixue-course-ui]'));
}

function isElementVisible(node, win) {
    if (!node || node.nodeType !== 1 || node.isConnected === false || isOwnUi(node)) return false;
    const view = win || node.ownerDocument?.defaultView;
    for (let cursor = node; cursor && cursor.nodeType === 1; cursor = cursor.parentElement) {
        if (cursor.hidden || cursor.getAttribute?.('aria-hidden') === 'true') return false;
        const style = view?.getComputedStyle ? view.getComputedStyle(cursor) : cursor.style;
        if (style?.display === 'none' || style?.visibility === 'hidden' || style?.opacity === '0') return false;
    }
    if (typeof node.getClientRects === 'function' && node.getClientRects().length === 0) return false;
    if (typeof node.getBoundingClientRect === 'function') {
        const rect = node.getBoundingClientRect();
        if (rect && rect.width === 0 && rect.height === 0 && node.dataset?.yixueForceVisible !== '1') return false;
    }
    return true;
}

function collectDocuments(rootDocument, limit = 20) {
    if (!rootDocument) return [];
    const docs = [];
    const queue = [rootDocument];
    const seen = new Set();
    while (queue.length && docs.length < limit) {
        const doc = queue.shift();
        if (!doc || seen.has(doc)) continue;
        seen.add(doc);
        docs.push(doc);
        try {
            doc.querySelectorAll?.('iframe,frame').forEach(frame => {
                try { if (frame.contentDocument) queue.push(frame.contentDocument); } catch (_) {}
            });
        } catch (_) {}
    }
    return docs;
}

function detectChaoxingFaceDialog(document, window = document?.defaultView) {
    for (const doc of collectDocuments(document)) {
        const win = doc.defaultView || window;
        try {
            const legacy = [...doc.querySelectorAll('#fcqrimg')].find(el => Boolean(el.getAttribute('src')) && isElementVisible(el, win));
            if (legacy) return { kind: 'face', reason: 'chaoxing-face-qr', label: '检测到超星人脸识别二维码弹窗，请在手机学习通完成人脸验证。' };
            const modern = [...doc.querySelectorAll('.chapterVideoFaceMaskDiv')].find(el => isElementVisible(el, win));
            if (modern) return { kind: 'face', reason: 'chaoxing-face-mask', label: '检测到超星新版人脸识别遮罩，请完成验证后自动继续。' };
            // 仅在弹窗/遮罩容器内做文本匹配，避免《人工智能与人脸识别》类课程目录或正文误报
            const overlays = [...doc.querySelectorAll(FACE_OVERLAY_SELECTOR)];
            for (const overlay of overlays) {
                if (!isElementVisible(overlay, win)) continue;
                if (overlay.closest('.chapter_item,.catalog_title,.TiMu,.questionLi')) continue;
                const text = String(overlay.textContent || '').replace(/\s+/g, ' ').trim();
                if (text.length > 0 && text.length <= 600 && FACE_TEXT_RE.test(text)) {
                    return { kind: 'face', reason: 'chaoxing-face-overlay', label: '检测到超星人脸识别提示弹窗，请完成验证后自动继续。' };
                }
            }
        } catch (_) {}
    }
    return null;
}

function detectZhihuishuCaptcha(document, window = document?.defaultView) {
    for (const doc of collectDocuments(document)) {
        const win = doc.defaultView || window;
        try {
            const direct = [...doc.querySelectorAll(CAPTCHA_SELECTOR)].find(el => isElementVisible(el, win));
            if (direct) return { kind: 'captcha', reason: 'zhihuishu-captcha', label: '检测到智慧树人机/易盾验证弹窗，请完成后自动继续。' };
            const dialogs = [...doc.querySelectorAll('.el-dialog,.el-message-box,[role="dialog"],[class*="popup"],[class*="captcha"]')];
            for (const dialog of dialogs) {
                if (!isElementVisible(dialog, win)) continue;
                if (dialog.matches('#playTopic-dialog,.ai-test-question-wrapper,.ai-class-exercise-dialog')) continue;
                const text = String(dialog.textContent || '').replace(/\s+/g, ' ').trim();
                if (text.length > 0 && text.length <= 400 && CAPTCHA_OVERLAY_RE.test(text)) {
                    return { kind: 'captcha', reason: 'zhihuishu-captcha-dialog', label: '检测到智慧树安全验证弹窗，请完成后自动继续。' };
                }
            }
        } catch (_) {}
    }
    return null;
}

function detectAttentionNeeded(document, window = document?.defaultView, { platform = 'all' } = {}) {
    if (platform === 'chaoxing') return detectChaoxingFaceDialog(document, window);
    if (platform === 'zhihuishu') return detectZhihuishuCaptcha(document, window);
    return detectChaoxingFaceDialog(document, window) || detectZhihuishuCaptcha(document, window);
}

function playAlertTone(window) {
    try {
        const AudioCtx = window?.AudioContext || window?.webkitAudioContext;
        if (typeof AudioCtx !== 'function') return false;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const playBeep = (freq, startOffset, duration) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + startOffset);
            gain.gain.setValueAtTime(0.001, now + startOffset);
            gain.gain.exponentialRampToValueAtTime(0.12, now + startOffset + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + startOffset);
            osc.stop(now + startOffset + duration + 0.02);
        };
        playBeep(880, 0, 0.16);
        playBeep(1174.66, 0.2, 0.22);
        window.setTimeout?.(() => { try { ctx.close?.(); } catch (_) {} }, 600);
        return true;
    } catch (_) {
        return false;
    }
}

function sendDesktopNotification({ window, title, body, gmNotification }) {
    try {
        if (typeof gmNotification === 'function') {
            gmNotification({ title, text: body, onclick: () => { try { window?.focus?.(); } catch (_) {} } });
            return true;
        }
    } catch (_) {}
    try {
        const NotificationApi = window?.Notification;
        if (typeof NotificationApi !== 'function') return false;
        if (NotificationApi.permission === 'granted') {
            const note = new NotificationApi(title, { body });
            note.onclick = () => { try { window?.focus?.(); note.close?.(); } catch (_) {} };
            return true;
        }
        if (NotificationApi.permission === 'default' && typeof NotificationApi.requestPermission === 'function') {
            Promise.resolve(NotificationApi.requestPermission()).then(permission => {
                if (permission === 'granted') {
                    const note = new NotificationApi(title, { body });
                    note.onclick = () => { try { window?.focus?.(); note.close?.(); } catch (_) {} };
                }
            }).catch(() => {});
        }
    } catch (_) {}
    return false;
}

function createAttentionGuard({
    document,
    window = document?.defaultView,
    settings = { get: (_key, fallback) => fallback },
    platform = 'all',
    onDetect,
    onResolve,
    onLog,
    gmNotification,
    playTone = playAlertTone,
    wait = delay,
    pollMs = 2500,
    timeoutMs = 600000,
    now = Date.now,
} = {}) {
    let activeAlert = null;
    let blinkTimer = null;
    let baseTitle = '';
    let blinkTick = false;
    let disposed = false;
    let manualResolvers = new Set();

    function stopBlink() {
        if (blinkTimer !== null) {
            try { window?.clearInterval?.(blinkTimer); } catch (_) {}
            blinkTimer = null;
        }
        if (document && baseTitle) {
            document.title = baseTitle;
            baseTitle = '';
        }
    }

    function startBlink(prefix) {
        if (!document || blinkTimer !== null) return;
        baseTitle = String(document.title || '');
        blinkTick = false;
        blinkTimer = window?.setInterval?.(() => {
            blinkTick = !blinkTick;
            document.title = blinkTick ? `${prefix} ${baseTitle}` : baseTitle;
        }, 900) ?? null;
    }

    function triggerAlert(hit) {
        if (disposed || !hit) return;
        if (activeAlert && activeAlert.reason === hit.reason) return;
        activeAlert = hit;
        const title = hit.kind === 'face' ? '易学助手：需要人脸识别' : '易学助手：需要完成验证';
        const prefix = hit.kind === 'face' ? '【需人脸识别】' : '【需人工验证】';
        startBlink(prefix);
        if (settings?.get?.('alertNotify', true) !== false) {
            sendDesktopNotification({ window, title, body: hit.label, gmNotification });
        }
        if (settings?.get?.('alertSound', true) !== false) {
            try { playTone(window); } catch (_) {}
        }
        onLog?.(hit.label, 'warning');
        onDetect?.(hit);
    }

    function clearAlert(message) {
        if (!activeAlert) return;
        const previous = activeAlert;
        activeAlert = null;
        stopBlink();
        for (const resolve of [...manualResolvers]) resolve();
        manualResolvers.clear();
        if (message) onLog?.(message, 'success');
        onResolve?.(previous);
    }

    function inspect() {
        if (disposed) return null;
        return detectAttentionNeeded(document, window, { platform });
    }

    async function waitUntilClear({ hit, signal, check = inspect } = {}) {
        const initial = hit || check();
        if (!initial) return { resolved: true, hit: null };
        triggerAlert(initial);
        const deadline = now() + timeoutMs;
        let clearStreak = 0;
        let manualDone = false;
        const onManual = () => { manualDone = true; };
        manualResolvers.add(onManual);
        try {
            while (!disposed) {
                if (signal?.aborted) throw signal.reason || abortError();
                if (manualDone) {
                    clearAlert('已确认完成验证，继续执行学习任务。');
                    return { resolved: true, manual: true, hit: initial };
                }
                const current = check();
                if (!current) {
                    clearStreak++;
                    if (clearStreak >= 2) {
                        clearAlert('验证弹窗已消除，自动恢复学习任务。');
                        return { resolved: true, hit: initial };
                    }
                } else {
                    clearStreak = 0;
                }
                if (now() >= deadline) {
                    stopBlink();
                    onLog?.('等待验证超时，请处理完成后手动重新启动任务。', 'warning');
                    return { resolved: false, timedOut: true, hit: initial };
                }
                await wait(Math.min(pollMs, Math.max(100, deadline - now())), signal);
            }
            return { resolved: false, hit: initial };
        } finally {
            manualResolvers.delete(onManual);
            if (signal?.aborted || disposed) stopBlink();
        }
    }

    return {
        inspect,
        trigger: triggerAlert,
        resolve: () => clearAlert('验证已完成，自动恢复任务。'),
        markResolved: () => {
            for (const resolve of [...manualResolvers]) resolve();
            clearAlert('已确认完成验证，继续执行学习任务。');
        },
        active: () => activeAlert,
        waitUntilClear,
        destroy() {
            if (disposed) return;
            disposed = true;
            activeAlert = null;
            manualResolvers.clear();
            stopBlink();
        },
    };
}

module.exports = {
    detectChaoxingFaceDialog,
    detectZhihuishuCaptcha,
    detectAttentionNeeded,
    playAlertTone,
    createAttentionGuard,
};
