'use strict';

const STORAGE_KEY = 'yixueCompletedTasksV1';
const MAX_ENTRIES = 2000;
const TTL_MS = 7 * 24 * 3600 * 1000;

function cacheKey({ uid = '', courseId = '', classId = '', chapterId = '', taskId = '' } = {}) {
    if (!courseId || !chapterId || !taskId) return '';
    return [uid || 'u', courseId, classId || '', chapterId, taskId].map(v => String(v).trim()).join(':');
}

function createTaskCache({ store, now = Date.now } = {}) {
    const readMap = () => {
        try {
            const raw = store?.read?.(STORAGE_KEY, {});
            return raw && typeof raw === 'object' && !Array.isArray(raw) ? { ...raw } : {};
        } catch (_) { return {}; }
    };
    const writeMap = data => {
        try { store?.write?.(STORAGE_KEY, data); } catch (_) {}
    };
    return {
        has(meta) {
            const key = cacheKey(meta);
            if (!key) return false;
            const map = readMap();
            const entry = map[key];
            if (!entry || typeof entry.doneAt !== 'number') return false;
            if (now() - entry.doneAt > TTL_MS) {
                delete map[key];
                writeMap(map);
                return false;
            }
            return true;
        },
        mark(meta) {
            const key = cacheKey(meta);
            if (!key) return false;
            const current = now();
            const map = readMap();
            map[key] = {
                doneAt: current,
                type: String(meta.type || ''),
                name: String(meta.name || '').slice(0, 120),
            };
            const valid = Object.entries(map).filter(([, item]) => item && typeof item.doneAt === 'number' && current - item.doneAt <= TTL_MS);
            if (valid.length > MAX_ENTRIES) {
                valid.sort((a, b) => b[1].doneAt - a[1].doneAt);
                valid.length = MAX_ENTRIES;
            }
            writeMap(Object.fromEntries(valid));
            return true;
        },
        clearCourse({ uid = '', courseId = '', classId = '' } = {}) {
            if (!courseId) return 0;
            const prefix = [uid || 'u', courseId, classId || ''].map(v => String(v).trim()).join(':') + ':';
            const map = readMap();
            let removed = 0;
            for (const key of Object.keys(map)) {
                if (key.startsWith(prefix)) { delete map[key]; removed++; }
            }
            if (removed) writeMap(map);
            return removed;
        },
    };
}

module.exports = { createTaskCache, cacheKey, STORAGE_KEY, MAX_ENTRIES, TTL_MS };
