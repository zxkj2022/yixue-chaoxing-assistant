'use strict';

// 0.2 秒 8kHz 8-bit 单声道静音 WAV，跨浏览器防后台深度休眠，体积不足 0.5KB
const SILENT_AUDIO_URI = [
    'data:audio/wav;base64,',
    'UklGRqQAAABXQVZFZm10IBAAAAABAAEAwF0AAIC7AAACABAAZGF0YYAAAAAAAAAA',
    'gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA',
    'gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA',
    'gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA',
].join('');

const COURSE_ENDED_RE = /本课程已结课|已开启结课|已開啟結課|课程已结束/;

function isCourseEnded(text) {
    return COURSE_ENDED_RE.test(String(text || ''));
}

function createBackgroundKeepAlive({ document, window, onStatus } = {}) {
    let enabled = false, running = false, disposed = false, audio = null, baseTitle = '';
    const isGarbled = text => !text || /\uFFFD/.test(text);
    const syncTitle = () => {
        if (!document || !running) return;
        const current = String(document.title || '').trim();
        if (!baseTitle && current && current !== '简易学习中' && !isGarbled(current)) baseTitle = current;
        document.title = '简易学习中';
    };
    const restoreTitle = () => {
        if (!document) return;
        if (baseTitle && !isGarbled(baseTitle)) document.title = baseTitle;
        baseTitle = '';
    };
    const stopAudio = () => {
        if (!audio) return;
        try { audio.pause(); audio.currentTime = 0; } catch (_) {}
    };
    const sync = () => {
        if (disposed || !document) return;
        if (!running) { stopAudio(); restoreTitle(); return; }
        const hidden = Boolean(document.hidden);
        syncTitle();
        if (!enabled) { stopAudio(); return; }
        if (hidden) {
            try {
                if (!audio && typeof window?.Audio === 'function') {
                    audio = new window.Audio(SILENT_AUDIO_URI);
                    audio.loop = true;
                    audio.volume = 0.01;
                }
                if (audio) Promise.resolve(audio.play()).then(() => onStatus?.('active'), () => onStatus?.('blocked'));
            } catch (_) { onStatus?.('blocked'); }
        } else {
            stopAudio();
            onStatus?.('foreground');
        }
    };
    document?.addEventListener('visibilitychange', sync);
    return {
        update(values = {}) {
            if (disposed) return;
            if (values.enabled !== undefined) enabled = Boolean(values.enabled);
            if (values.running !== undefined) running = Boolean(values.running);
            sync();
        },
        destroy() {
            if (disposed) return;
            disposed = true;
            document?.removeEventListener('visibilitychange', sync);
            stopAudio();
            audio = null;
            restoreTitle();
        },
    };
}

function todayKey(now = Date.now) {
    const date = new Date(now());
    const y = date.getFullYear(), m = String(date.getMonth() + 1).padStart(2, '0'), d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function createStudyTimeTracker({ store, uid = '', courseId = '', now = Date.now } = {}) {
    const STORAGE_KEY = 'yixueDailyStudyTime';
    const userKey = 'u' + (uid || 'default');
    const readAll = () => {
        try {
            const raw = store?.read?.(STORAGE_KEY, {});
            return raw && typeof raw === 'object' ? { ...raw } : {};
        } catch (_) { return {}; }
    };
    const readEntry = () => {
        const today = todayKey(now);
        const all = readAll();
        const entry = all[userKey];
        if (!entry || entry.today !== today) return { today, minutes: 0, courses: {} };
        return { today, minutes: Number(entry.minutes) || 0, courses: entry.courses && typeof entry.courses === 'object' ? { ...entry.courses } : {} };
    };
    return {
        todayMinutes: () => readEntry().minutes,
        record(deltaMinutes) {
            const add = Number(deltaMinutes);
            if (!Number.isFinite(add) || add <= 0) return readEntry().minutes;
            const all = readAll();
            const entry = readEntry();
            entry.minutes = Math.round((entry.minutes + add) * 100) / 100;
            if (courseId) entry.courses['c' + courseId] = Math.round(now() / 1000);
            all[userKey] = entry;
            try { store?.write?.(STORAGE_KEY, all); } catch (_) {}
            return entry.minutes;
        },
        status(limitHours = 18) {
            const minutes = readEntry().minutes;
            const hours = Math.round(minutes / 60 * 100) / 100;
            const limit = Math.max(1, Number(limitHours) || 18);
            return { minutes, hours, limit, nearLimit: hours >= Math.max(1, limit - 2), overLimit: hours >= limit };
        },
    };
}

module.exports = { createBackgroundKeepAlive, createStudyTimeTracker, isCourseEnded, SILENT_AUDIO_URI };
