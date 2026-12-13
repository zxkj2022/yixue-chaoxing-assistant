'use strict';

const { setMediaPlaybackRate } = require('./zhihuishu');

function isElementVisible(node) {
    if (!node || node.nodeType !== 1 || node.isConnected === false) return false;
    if (node.closest?.('#yixue-ui-root,[data-yixue-course-ui]')) return false;
    const view = node.ownerDocument?.defaultView;
    for (let cursor = node; cursor && cursor.nodeType === 1; cursor = cursor.parentElement) {
        const style = view?.getComputedStyle ? view.getComputedStyle(cursor) : cursor.style;
        if (cursor.hidden || cursor.getAttribute?.('aria-hidden') === 'true') return false;
        if (style?.display === 'none' || style?.visibility === 'hidden' || style?.opacity === '0') return false;
    }
    return typeof node.getClientRects !== 'function' || node.getClientRects().length > 0;
}

function collectMediaElements(rootDoc, limit = 12) {
    const out = [];
    const seen = new Set();
    const queue = [rootDoc];
    while (queue.length && seen.size < limit) {
        const doc = queue.shift();
        if (!doc || seen.has(doc)) continue;
        seen.add(doc);
        try {
            for (const el of doc.querySelectorAll('video,audio')) out.push(el);
            for (const frame of doc.querySelectorAll('iframe')) {
                try { if (frame.contentDocument) queue.push(frame.contentDocument); } catch (_) {}
            }
        } catch (_) {}
    }
    return out;
}

function createUniversalWatch({
    id,
    name,
    document,
    window = document?.defaultView,
    settings = { get: (_k, f) => f },
    signal,
    attentionGuard,
    emit = () => {},
    pollMs = 1500,
    maxRate = 2,
    allowedRates = null,
    forceMute = true,
    playSelectors = ['.vjs-big-play-button', '.prism-big-play-btn', '.xgplayer-start', '.dplayer-play-icon', '[class*="big-play"]'],
    nextSelectors = ['.next-btn:not([disabled])', '[class*="next"]:not([disabled])'],
    captchaSelectors = [],
    onTick = null,
    onPopup = null,
    onDocTask = null,
    findNext = null,
    isCourseFinished = null,
} = {}) {
    if (!document || !window) throw new Error(`缺少 ${name || id || '平台'} 页面环境`);

    let running = false;
    let userPaused = false;
    let status = 'idle';
    let blocked = '';
    let media = null;
    let source = '';
    let timer = null;
    let lastSnapshot = '';
    let lastNotice = '';
    let removeMediaListeners = () => {};
    let docTicks = 0;

    const log = (message, tone = 'info') => emit({ type: 'log', message, tone });
    const notice = (key, message, tone = 'warning') => { if (lastNotice !== key) { lastNotice = key; log(message, tone); } };
    const snapshot = () => ({ id, name, status, running, paused: userPaused, blocked, rate: Number(media?.playbackRate) || 1 });
    const publish = () => {
        const snap = snapshot();
        const encoded = JSON.stringify(snap);
        if (encoded !== lastSnapshot) { lastSnapshot = encoded; emit({ type: 'state', ...snap }); }
    };

    function pickRate() {
        const requested = Number(settings.get('beisu', 1)) || 1;
        const clamped = Math.max(0.5, Math.min(maxRate, requested));
        if (Array.isArray(allowedRates) && allowedRates.length) {
            return allowedRates.reduce((best, candidate) => (Math.abs(candidate - clamped) < Math.abs(best - clamped) ? candidate : best), allowedRates[0]);
        }
        return clamped;
    }

    function mediaSource(el) {
        return el?.currentSrc || el?.getAttribute?.('src') || el?.querySelector?.('source')?.getAttribute?.('src') || '';
    }

    function findMedia() {
        const list = collectMediaElements(document);
        return list.find(el => el.tagName === 'VIDEO' && isElementVisible(el)) ||
            list.find(el => el.tagName === 'AUDIO') ||
            list[0] || null;
    }

    function hasCaptcha() {
        for (const selector of captchaSelectors) {
            try {
                const hit = [...document.querySelectorAll(selector)].find(isElementVisible);
                if (hit) return { kind: 'captcha', reason: `${id}-captcha`, label: `检测到 ${name} 人机或风控验证弹窗，请手动完成后自动继续。` };
            } catch (_) {}
        }
        return null;
    }

    function clickPlayOverlays() {
        for (const selector of playSelectors) {
            try {
                const btn = [...document.querySelectorAll(selector)].find(isElementVisible);
                if (btn) { btn.click(); return true; }
            } catch (_) {}
        }
        return false;
    }

    function applyPlayback(target) {
        if (!target) return;
        if (forceMute) { try { target.muted = true; } catch (_) {} }
        const rate = pickRate();
        if (Number(target.playbackRate) !== rate) setMediaPlaybackRate(target, rate);
    }

    function playMedia(target = media) {
        if (!target || userPaused || blocked || target.ended) return;
        applyPlayback(target);
        try {
            const p = target.play?.();
            if (p && typeof p.catch === 'function') {
                p.catch(() => {
                    clickPlayOverlays();
                    notice('autoplay', `${name} 播放器等待自动播放许可，若未开始请轻点视频区域。`);
                });
            }
        } catch (_) {
            clickPlayOverlays();
        }
    }

    function pauseMedia() {
        try { if (media && !media.paused) media.pause(); } catch (_) {}
    }

    function unbind() {
        removeMediaListeners();
        removeMediaListeners = () => {};
        media = null;
        source = '';
    }

    function advance(manual = false) {
        if (!manual && isCourseFinished?.({ document, window })) {
            status = 'finished';
            running = false;
            cleanup();
            log(`${name} 当前课程已全部遍历完成。`, 'success');
            publish();
            return true;
        }
        let target = null;
        if (typeof findNext === 'function') {
            try { target = findNext({ document, window, manual }); } catch (_) {}
        }
        if (!target) {
            for (const selector of nextSelectors) {
                try {
                    const candidate = [...document.querySelectorAll(selector)].find(el => isElementVisible(el) && !el.disabled && el.getAttribute('aria-disabled') !== 'true');
                    if (candidate) { target = candidate; break; }
                } catch (_) {}
            }
        }
        if (target) {
            status = 'switching';
            docTicks = 0;
            unbind();
            if (typeof target === 'function') target();
            else if (typeof target.click === 'function') target.click();
            log(`${name}：已切换到下一节学习任务。`);
            publish();
            return true;
        }
        if (!manual) {
            status = 'finished';
            running = false;
            cleanup();
            log(`${name}：未发现后续未完成小节，本轮学习已结束。`, 'success');
            publish();
        }
        return false;
    }

    function bind(nextMedia) {
        unbind();
        media = nextMedia;
        source = mediaSource(nextMedia);
        const onEnded = () => {
            if (!running || userPaused) return;
            status = 'ended';
            publish();
            advance(false);
        };
        const onPause = () => {
            if (!running || userPaused || blocked || nextMedia.ended) return;
            window.setTimeout(() => { if (running && !userPaused && !blocked && media === nextMedia && nextMedia.paused && !nextMedia.ended) playMedia(nextMedia); }, 600);
        };
        const onPlaying = () => {
            status = 'playing';
            lastNotice = '';
            publish();
        };
        nextMedia.addEventListener('ended', onEnded);
        nextMedia.addEventListener('pause', onPause);
        nextMedia.addEventListener('playing', onPlaying);
        removeMediaListeners = () => {
            nextMedia.removeEventListener('ended', onEnded);
            nextMedia.removeEventListener('pause', onPause);
            nextMedia.removeEventListener('playing', onPlaying);
        };
        playMedia(nextMedia);
    }

    function tick() {
        if (!running || signal?.aborted) return;
        const captcha = hasCaptcha();
        if (captcha) {
            blocked = 'captcha';
            status = 'blocked';
            pauseMedia();
            attentionGuard?.trigger?.(captcha);
            notice('captcha', captcha.label);
            publish();
            return;
        }
        if (blocked === 'captcha') {
            blocked = '';
            lastNotice = '';
            attentionGuard?.resolve?.();
        }
        if (userPaused) { status = 'paused'; pauseMedia(); publish(); return; }

        if (typeof onPopup === 'function') {
            try {
                const handled = onPopup({ document, window, log, media });
                if (handled === 'pause') return;
            } catch (_) {}
        }

        if (typeof onTick === 'function') {
            try {
                const custom = onTick({ document, window, log, media, advance, settings });
                if (custom === 'handled') { publish(); return; }
            } catch (_) {}
        }

        const nextMedia = findMedia();
        if (nextMedia) {
            docTicks = 0;
            if (nextMedia.ended) { advance(false); return; }
            if (nextMedia !== media || mediaSource(nextMedia) !== source) bind(nextMedia);
            else {
                applyPlayback(nextMedia);
                if (nextMedia.paused && !nextMedia.ended) playMedia(nextMedia);
                else { status = 'playing'; publish(); }
            }
            return;
        }

        if (typeof onDocTask === 'function') {
            try {
                const docResult = onDocTask({ document, window, log, ticks: ++docTicks });
                if (docResult === 'progress') { status = 'playing'; publish(); return; }
                if (docResult === 'done') { advance(false); return; }
            } catch (_) {}
        }

        status = 'waiting';
        notice('waiting', `${name}：等待视频或课件加载，请确认已进入具体学习小节。`, 'info');
        publish();
    }

    function cleanup() {
        if (timer !== null) {
            try { window.clearInterval(timer); } catch (_) { clearInterval(timer); }
            timer = null;
        }
        unbind();
        signal?.removeEventListener?.('abort', stop);
        window.removeEventListener?.('pagehide', stop);
    }

    function start() {
        if (signal?.aborted) { status = 'stopped'; publish(); return snapshot(); }
        if (running) return resume();
        running = true;
        userPaused = false;
        blocked = '';
        status = 'waiting';
        lastNotice = '';
        emit({ type: 'pauseSync', paused: false });
        timer = window.setInterval(tick, Math.max(100, Number(pollMs) || 1500));
        signal?.addEventListener?.('abort', stop, { once: true });
        window.addEventListener?.('pagehide', stop, { once: true });
        tick();
        return snapshot();
    }

    function pause(value = true) {
        if (!value) return resume();
        userPaused = true;
        if (running) status = 'paused';
        pauseMedia();
        emit({ type: 'pauseSync', paused: true });
        publish();
        return snapshot();
    }

    function resume() {
        if (!running) return start();
        userPaused = false;
        blocked = '';
        lastNotice = '';
        emit({ type: 'pauseSync', paused: false });
        tick();
        return snapshot();
    }

    function stop() {
        running = false;
        userPaused = false;
        blocked = '';
        status = 'stopped';
        pauseMedia();
        cleanup();
        publish();
        return snapshot();
    }

    return { start, pause, resume, next: () => advance(true), stop, destroy: stop, snapshot };
}

module.exports = { createUniversalWatch, isElementVisible, collectMediaElements };
