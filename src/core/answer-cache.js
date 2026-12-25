'use strict';

const STORAGE_KEY = 'yixueAnswerRecords';
const MAX_RECORDS = 200;

function normalizeKeyText(value) {
    return String(value ?? '').normalize('NFKC').toLowerCase().replace(/[\s\u200b-\u200d\ufeff]/g, '');
}

function cacheKey(question) {
    const type = String(question?.type || 'unknown').trim().toLowerCase();
    const title = normalizeKeyText(question?.title);
    if (!title) return '';
    const options = Array.isArray(question?.options)
        ? question.options.map(normalizeKeyText).filter(Boolean).sort()
        : [];
    return JSON.stringify([type, title, options]);
}

function createAnswerCache({ store, now = Date.now } = {}) {
    const readAll = () => {
        try {
            const raw = store?.read?.(STORAGE_KEY, []);
            return Array.isArray(raw) ? raw.filter(item => item && typeof item === 'object' && typeof item.answer === 'string') : [];
        } catch (_) { return []; }
    };
    const writeAll = records => {
        try { store?.write?.(STORAGE_KEY, records.slice(0, MAX_RECORDS)); } catch (_) {}
    };
    return {
        lookup(question) {
            const key = cacheKey(question);
            if (!key) return null;
            // 按协议要求：仅已保存（saved !== false）且为正文答案（text）可免重查复用
            const hit = readAll().find(record => record.key === key && record.answer_format === 'text' && record.saved !== false && record.answer.trim());
            return hit ? { ...hit } : null;
        },
        save(entry) {
            if (!entry || !entry.title || !String(entry.answer || '').trim()) return null;
            const key = cacheKey(entry);
            if (!key) return null;
            const record = {
                key,
                title: String(entry.title).slice(0, 500),
                options: Array.isArray(entry.options) ? entry.options.slice(0, 30).map(v => String(v).slice(0, 300)) : [],
                type: String(entry.type || 'unknown'),
                answer: String(entry.answer),
                answer_format: entry.answer_format === 'letters' ? 'letters' : 'text',
                analysis: typeof entry.analysis === 'string' ? entry.analysis.slice(0, 2000) : '',
                is_ai: entry.is_ai === true,
                saved: entry.saved !== false,
                createdAt: now(),
            };
            const list = readAll().filter(item => item.key !== key);
            list.unshift(record);
            writeAll(list);
            return record;
        },
        list({ filter = 'all' } = {}) {
            const records = readAll();
            if (filter === 'all') return records;
            const current = new Date(now());
            const startOfToday = new Date(current.getFullYear(), current.getMonth(), current.getDate()).getTime();
            const dayMs = 24 * 60 * 60 * 1000;
            if (filter === 'today') return records.filter(r => r.createdAt >= startOfToday);
            if (filter === 'yesterday') return records.filter(r => r.createdAt >= startOfToday - dayMs && r.createdAt < startOfToday);
            if (filter === 'week') return records.filter(r => r.createdAt >= startOfToday - 6 * dayMs);
            if (filter === 'month') return records.filter(r => r.createdAt >= startOfToday - 29 * dayMs);
            return records;
        },
        clear() { writeAll([]); },
    };
}

module.exports = { createAnswerCache, cacheKey };
