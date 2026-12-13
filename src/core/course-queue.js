'use strict';

const { readCourseContext, consoleUrl } = require('./routes');

const STORAGE_PREFIX = 'yixueCourseQueueV1:';
const HEARTBEAT_MS = 5000;
const STALE_LOCK_MS = 30000;

function randomId(window) {
    try { if (window?.crypto?.randomUUID) return window.crypto.randomUUID(); } catch (_) {}
    return 'q-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

function emptyState(platform) {
    return {
        platform: String(platform || 'chaoxing'),
        status: 'idle',
        ownerId: '',
        heartbeat: 0,
        currentKey: '',
        items: [],
        updatedAt: 0,
    };
}

function normalizeItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const key = String(raw.key || (raw.courseId && raw.classId ? `${raw.courseId}:${raw.classId}` : raw.url || '')).trim();
    if (!key) return null;
    const allowedStatus = ['pending', 'running', 'done', 'skipped', 'failed'];
    return {
        key,
        name: String(raw.name || raw.courseName || '未命名课程').trim().slice(0, 120),
        url: String(raw.url || '').trim(),
        origin: String(raw.origin || '').trim(),
        prefix: String(raw.prefix || '').trim(),
        courseId: String(raw.courseId || '').trim(),
        classId: String(raw.classId || '').trim(),
        cpi: String(raw.cpi || '').trim(),
        uid: String(raw.uid || '').trim(),
        fid: String(raw.fid || '').trim(),
        status: allowedStatus.includes(raw.status) ? raw.status : 'pending',
        note: String(raw.note || '').slice(0, 200),
        updatedAt: Number(raw.updatedAt) || 0,
    };
}

function normalizeState(platform, raw) {
    const base = emptyState(platform);
    if (!raw || typeof raw !== 'object') return base;
    const allowed = ['idle', 'running', 'paused', 'done'];
    const seen = new Set();
    const items = [];
    for (const entry of Array.isArray(raw.items) ? raw.items : []) {
        const item = normalizeItem(entry);
        if (item && !seen.has(item.key)) { seen.add(item.key); items.push(item); }
    }
    return {
        platform: base.platform,
        status: allowed.includes(raw.status) ? raw.status : 'idle',
        ownerId: typeof raw.ownerId === 'string' ? raw.ownerId : '',
        heartbeat: Number(raw.heartbeat) || 0,
        currentKey: typeof raw.currentKey === 'string' ? raw.currentKey : '',
        items,
        updatedAt: Number(raw.updatedAt) || 0,
    };
}

function parseChaoxingCourseList(html, { baseOrigin = 'https://mooc2-ans.chaoxing.com', cookie = '', document: pageDoc } = {}) {
    if (typeof html !== 'string' || !html.trim()) return [];
    const results = [];
    const seen = new Set();
    const pushLink = (href, name) => {
        try {
            const absolute = new URL(href.replace(/&amp;/g, '&'), baseOrigin).href;
            const ctx = readCourseContext(absolute, { title: name, cookie, document: pageDoc });
            if (!ctx.courseId || !ctx.classId) return;
            const key = `${ctx.courseId}:${ctx.classId}`;
            if (seen.has(key)) return;
            seen.add(key);
            results.push(normalizeItem({
                key,
                name: name || ctx.courseName || `课程 ${ctx.courseId}`,
                url: consoleUrl(ctx),
                origin: ctx.origin,
                prefix: ctx.prefix,
                courseId: ctx.courseId,
                classId: ctx.classId,
                cpi: ctx.cpi,
                uid: ctx.uid,
                fid: ctx.fid,
                status: 'pending',
            }));
        } catch (_) {}
    };

    // 优先使用 DOMParser（浏览器环境），无 DOMParser 时回退正则提取（Node 单测）
    if (typeof DOMParser === 'function') {
        try {
            const doc = new DOMParser().parseFromString(html, 'text/html');
            const cards = [...doc.querySelectorAll('li.course, .course-info, .Mcon1img, .course-list li, [courseid][clazzid]')];
            for (const card of cards) {
                const link = card.querySelector('a[href*="courseid="],a[href*="courseId="],a[href*="mycourse/stu"],a[href*="studentcourse"]');
                const href = link?.getAttribute('href') || '';
                const nameNode = card.querySelector('.course-name,.color1,h3 a,h3,.name');
                const name = String(nameNode?.getAttribute?.('title') || nameNode?.textContent || link?.getAttribute('title') || link?.textContent || '').replace(/\s+/g, ' ').trim();
                if (href) pushLink(href, name);
            }
            if (!results.length) {
                for (const anchor of doc.querySelectorAll('a[href*="courseid="],a[href*="courseId="]')) {
                    const name = String(anchor.getAttribute('title') || anchor.textContent || '').replace(/\s+/g, ' ').trim();
                    pushLink(anchor.getAttribute('href') || '', name);
                }
            }
            return results;
        } catch (_) {}
    }

    const linkRe = /<a\b[^>]*href=["']([^"']*(?:courseid|courseId)=[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let match;
    while ((match = linkRe.exec(html)) !== null) {
        const href = match[1];
        const titleAttr = match[0].match(/\btitle=["']([^"']+)["']/i)?.[1] || '';
        const text = match[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        pushLink(href, titleAttr || text);
    }
    return results;
}

function zhihuishuCourseKey(href) {
    try {
        const url = new URL(href);
        const param = (...keys) => keys.map(k => url.searchParams.get(k)).find(Boolean) || '';
        const id = param('recruitAndCourseId', 'courseId', 'courseid', 'secret', 'sourceId');
        if (id) return 'zhs:' + id;
        const hashId = url.hash.match(/(?:recruitAndCourseId|courseId|secret)=([^&#]+)/i)?.[1];
        if (hashId) return 'zhs:' + hashId;
        return 'zhs:' + url.hostname + url.pathname;
    } catch (_) {
        return '';
    }
}

function createCourseQueue({
    platform = 'chaoxing',
    store,
    window,
    addValueChangeListener = typeof GM_addValueChangeListener === 'function' ? GM_addValueChangeListener : null,
    removeValueChangeListener = typeof GM_removeValueChangeListener === 'function' ? GM_removeValueChangeListener : null,
    now = Date.now,
    heartbeatMs = HEARTBEAT_MS,
    staleLockMs = STALE_LOCK_MS,
} = {}) {
    const storageKey = STORAGE_PREFIX + platform;
    const pageId = randomId(window);
    const listeners = new Set();
    let heartbeatTimer = null;
    let listenerId = null;
    let disposed = false;

    const read = () => normalizeState(platform, store?.read?.(storageKey, null));
    let state = read();

    const snapshot = () => ({
        ...state,
        pageId,
        isOwner: state.ownerId === pageId,
        ownedByOther: Boolean(state.ownerId) && state.ownerId !== pageId && now() - state.heartbeat < staleLockMs,
        items: state.items.map(item => ({ ...item })),
    });

    const emit = () => {
        const current = snapshot();
        for (const listener of [...listeners]) {
            try { listener(current); } catch (_) {}
        }
        return current;
    };

    const write = next => {
        state = normalizeState(platform, { ...next, updatedAt: now() });
        try { store?.write?.(storageKey, state); } catch (_) {}
        return emit();
    };

    const isLockStale = (heartbeat = state.heartbeat) => !heartbeat || now() - heartbeat >= staleLockMs;
    const isOwner = () => state.ownerId === pageId;
    const isOwnedByOther = () => Boolean(state.ownerId) && state.ownerId !== pageId && !isLockStale(state.heartbeat);

    function stopHeartbeat() {
        if (heartbeatTimer !== null) {
            const clearInt = window?.clearInterval?.bind(window) || clearInterval;
            try { clearInt(heartbeatTimer); } catch (_) {}
            heartbeatTimer = null;
        }
    }

    function startHeartbeat() {
        stopHeartbeat();
        const setInt = window?.setInterval?.bind(window) || setInterval;
        heartbeatTimer = setInt(() => {
            if (disposed) { stopHeartbeat(); return; }
            state = read();
            if (state.ownerId !== pageId || state.status !== 'running') { stopHeartbeat(); return; }
            write({ ...state, heartbeat: now() });
        }, Math.max(500, heartbeatMs));
        try { heartbeatTimer?.unref?.(); } catch (_) {}
    }

    function claimOwnership() {
        state = read();
        if (isOwnedByOther()) return false;
        write({ ...state, ownerId: pageId, heartbeat: now() });
        if (state.status === 'running') startHeartbeat();
        return true;
    }

    function releaseOwnership() {
        stopHeartbeat();
        state = read();
        if (state.ownerId !== pageId) return;
        write({ ...state, ownerId: '', heartbeat: 0 });
    }

    if (typeof addValueChangeListener === 'function') {
        try {
            listenerId = addValueChangeListener(storageKey, (_name, _oldValue, newValue, remote) => {
                if (disposed || !remote) return;
                state = normalizeState(platform, newValue);
                if (!isOwner()) stopHeartbeat();
                emit();
            });
        } catch (_) { listenerId = null; }
    }

    const onBeforeUnload = () => releaseOwnership();
    try { window?.addEventListener?.('beforeunload', onBeforeUnload); } catch (_) {}

    function addMany(entries) {
        state = read();
        const existing = new Map(state.items.map(item => [item.key, item]));
        const items = state.items.map(item => ({ ...item }));
        let added = 0;
        for (const entry of [].concat(entries || [])) {
            const normalized = normalizeItem(entry);
            if (!normalized) continue;
            if (existing.has(normalized.key)) {
                const target = items.find(item => item.key === normalized.key);
                if (target) {
                    target.name = normalized.name || target.name;
                    if (normalized.url) target.url = normalized.url;
                    if (normalized.cpi) target.cpi = normalized.cpi;
                }
            } else {
                existing.set(normalized.key, normalized);
                items.push(normalized);
                added++;
            }
        }
        write({ ...state, items });
        return added;
    }

    function remove(key) {
        state = read();
        const items = state.items.filter(item => item.key !== key);
        const currentKey = state.currentKey === key ? '' : state.currentKey;
        const status = items.length ? state.status : 'idle';
        write({ ...state, items, currentKey, status });
    }

    function move(key, delta) {
        state = read();
        const items = state.items.map(item => ({ ...item }));
        const index = items.findIndex(item => item.key === key);
        const nextIndex = index + delta;
        if (index < 0 || nextIndex < 0 || nextIndex >= items.length) return false;
        const [item] = items.splice(index, 1);
        items.splice(nextIndex, 0, item);
        write({ ...state, items });
        return true;
    }

    function resetStatuses() {
        state = read();
        const items = state.items.map(item => ({ ...item, status: 'pending', note: '', updatedAt: now() }));
        write({ ...state, items, currentKey: '', status: 'idle' });
    }

    function clear() {
        stopHeartbeat();
        write(emptyState(platform));
    }

    function nextPending() {
        state = read();
        return state.items.find(item => item.status === 'pending' || item.status === 'running') || null;
    }

    function currentItem() {
        state = read();
        return state.items.find(item => item.key === state.currentKey) || null;
    }

    function start() {
        state = read();
        if (isOwnedByOther()) return { ok: false, reason: 'owned-by-other' };
        const items = state.items.map(item => ({ ...item }));
        if (!items.length) return { ok: false, reason: 'empty' };
        // 若所有课程都已结束，重新启动队列时自动重置状态方便再来一轮
        if (!items.some(item => item.status === 'pending' || item.status === 'running')) {
            for (const item of items) { item.status = 'pending'; item.note = ''; }
        }
        const first = items.find(item => item.status === 'pending' || item.status === 'running');
        first.status = 'running';
        first.updatedAt = now();
        write({ ...state, status: 'running', ownerId: pageId, heartbeat: now(), currentKey: first.key, items });
        startHeartbeat();
        return { ok: true, item: { ...first } };
    }

    function pause() {
        stopHeartbeat();
        state = read();
        write({ ...state, status: 'paused', ownerId: '', heartbeat: 0 });
    }

    function stop() {
        stopHeartbeat();
        state = read();
        const items = state.items.map(item => item.status === 'running' ? { ...item, status: 'pending', updatedAt: now() } : item);
        write({ ...state, status: 'idle', ownerId: '', heartbeat: 0, currentKey: '', items });
    }

    function markItem(key, itemStatus, note = '') {
        state = read();
        const items = state.items.map(item => item.key === key
            ? { ...item, status: itemStatus, note: String(note || '').slice(0, 200), updatedAt: now() }
            : item);
        write({ ...state, items });
    }

    function advance(previousStatus = 'done', note = '') {
        state = read();
        const items = state.items.map(item => {
            if (item.key === state.currentKey) {
                return { ...item, status: previousStatus, note: String(note || '').slice(0, 200), updatedAt: now() };
            }
            return item;
        });
        const next = items.find(item => item.status === 'pending');
        if (!next) {
            stopHeartbeat();
            write({ ...state, status: 'done', ownerId: '', heartbeat: 0, currentKey: '', items });
            return null;
        }
        next.status = 'running';
        next.updatedAt = now();
        write({ ...state, status: 'running', ownerId: pageId, heartbeat: now(), currentKey: next.key, items });
        startHeartbeat();
        return { ...next };
    }

    return {
        storageKey,
        pageId,
        snapshot,
        refresh: () => { state = read(); return emit(); },
        add: entry => addMany([entry]),
        addMany,
        remove,
        move,
        clear,
        resetStatuses,
        start,
        pause,
        stop,
        markItem,
        advance,
        nextPending,
        currentItem,
        isOwner,
        isOwnedByOther,
        claimOwnership,
        releaseOwnership,
        subscribe(listener) {
            listeners.add(listener);
            listener(snapshot());
            return () => listeners.delete(listener);
        },
        destroy() {
            if (disposed) return;
            disposed = true;
            releaseOwnership();
            listeners.clear();
            try { window?.removeEventListener?.('beforeunload', onBeforeUnload); } catch (_) {}
            if (listenerId !== null && typeof removeValueChangeListener === 'function') {
                try { removeValueChangeListener(listenerId); } catch (_) {}
            }
        },
    };
}

module.exports = {
    createCourseQueue,
    parseChaoxingCourseList,
    zhihuishuCourseKey,
    STORAGE_PREFIX,
    HEARTBEAT_MS,
    STALE_LOCK_MS,
};
