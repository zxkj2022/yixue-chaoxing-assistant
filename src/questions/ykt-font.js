'use strict';

const { parseSafeFont, glyphHash8 } = require('./font-codec');

const CACHE_KEY = 'yixueYktFontTableV1';
const CACHE_TTL_MS = 7 * 24 * 3600 * 1000;
const ENCRYPTED_SELECTOR = '.xuetangx-com-encrypted-font';

function extractYktFontRules(document) {
    const rules = [];
    const seen = new Set();
    const pushCss = cssText => {
        if (!cssText || !cssText.includes('@font-face')) return;
        for (const match of cssText.matchAll(/@font-face\s*\{([^}]+)\}/gi)) {
            const body = match[1];
            const family = body.match(/font-family\s*:\s*(['"]?)([^'";}]+)\1/i)?.[2]?.trim() || '';
            const urlMatch = body.match(/url\(\s*(['"]?)([^'")]+)\1\s*\)/i);
            const url = urlMatch?.[2]?.trim() || '';
            if (!url || (!/exam_font|xuetang|yuketang|\.ttf|\.woff|^data:/i.test(url) && !/exam_font|xuetang/i.test(family))) continue;
            const key = `${family}|${url}`;
            if (!seen.has(key)) { seen.add(key); rules.push({ family, url }); }
        }
    };
    try { document.querySelectorAll('style').forEach(node => pushCss(node.textContent)); } catch (_) {}
    try {
        for (const sheet of Array.from(document.styleSheets || [])) {
            try {
                for (const rule of Array.from(sheet.cssRules || [])) pushCss(rule.cssText || '');
            } catch (_) {}
        }
    } catch (_) {}
    return rules;
}

function decodeBase64DataUrl(url) {
    const match = String(url || '').match(/^data:(?:application|font)\/[^,;\s]+(?:;[^,]*)?;base64,([A-Za-z\d+/=\s]+)$/i);
    if (!match) return null;
    try {
        const binary = atob(match[1].replace(/\s/g, ''));
        return Uint8Array.from(binary, ch => ch.charCodeAt(0));
    } catch (_) { return null; }
}

function createYktFontDecoder({ fetchBytes, store, glyphTable = null, tableUrl = '', fetchJson = null, now = Date.now } = {}) {
    let table = glyphTable && typeof glyphTable === 'object' ? glyphTable : null;
    const fontCache = new Map();

    async function ensureTable() {
        if (table) return table;
        const cached = store?.read?.(CACHE_KEY, null);
        if (cached?.data && typeof cached.data === 'object' && cached.updatedAt && now() - cached.updatedAt < CACHE_TTL_MS) {
            table = cached.data;
            return table;
        }
        if (tableUrl && typeof fetchJson === 'function') {
            try {
                const loaded = await fetchJson(tableUrl);
                if (loaded && typeof loaded === 'object' && Object.keys(loaded).length > 100) {
                    table = loaded;
                    try { store?.write?.(CACHE_KEY, { updatedAt: now(), data: loaded }); } catch (_) {}
                    return table;
                }
            } catch (_) {}
        }
        return null;
    }

    async function loadFont(url, baseUri) {
        const resolved = url.startsWith('data:') ? url : new URL(url, baseUri || 'https://www.yuketang.cn').href;
        if (fontCache.has(resolved)) return fontCache.get(resolved);
        let bytes = decodeBase64DataUrl(resolved);
        if (!bytes && typeof fetchBytes === 'function') {
            try { bytes = await fetchBytes(resolved); } catch (_) { bytes = null; }
        }
        const parsed = bytes ? await parseSafeFont(bytes) : null;
        fontCache.set(resolved, parsed);
        return parsed;
    }

    function decodeTextWithFont(raw, font, map) {
        let unresolved = false;
        let changed = false;
        const out = Array.from(raw, ch => {
            const code = ch.codePointAt(0);
            if (code < 0x3400 || code > 0xfaff || (code > 0x9fff && code < 0xe000)) return ch;
            const hash = glyphHash8(font, code);
            if (!hash) return ch;
            const mapped = map[hash];
            if (mapped) {
                const real = String.fromCodePoint(Number(mapped)).normalize('NFKC');
                if (real !== ch) changed = true;
                return real;
            }
            unresolved = true;
            return ch;
        }).join('');
        return { text: out, changed, unresolved };
    }

    async function decodeDocument(document) {
        if (!document?.querySelectorAll) return { decoded: 0, unresolved: 0 };
        const nodes = [...document.querySelectorAll(ENCRYPTED_SELECTOR)].filter(el => !el.dataset.yixueYktDone && !el.closest('#yixue-ui-root'));
        if (!nodes.length) return { decoded: 0, unresolved: 0 };
        const map = await ensureTable();
        const rules = extractYktFontRules(document);
        if (!map || !rules.length) return { decoded: 0, unresolved: nodes.length };

        const familyFonts = new Map();
        let defaultFont = null;
        for (const rule of rules) {
            const font = await loadFont(rule.url, document.baseURI);
            if (!font) continue;
            if (!defaultFont) defaultFont = font;
            if (rule.family) familyFonts.set(rule.family.replace(/^['"]|['"]$/g, '').trim(), font);
        }
        if (!defaultFont) return { decoded: 0, unresolved: nodes.length };

        const view = document.defaultView;
        const NodeFilterRef = view?.NodeFilter || { SHOW_TEXT: 4 };
        let decoded = 0;
        let unresolved = 0;

        for (const node of nodes) {
            // 防止嵌套 .xuetangx-com-encrypted-font 重复解码
            if (node.parentElement?.closest(`${ENCRYPTED_SELECTOR}[data-yixue-ykt-done="1"]`)) continue;
            const family = String(view?.getComputedStyle?.(node)?.fontFamily || '').split(',')[0].replace(/^['"]|['"]$/g, '').trim();
            const font = familyFonts.get(family) || defaultFont;
            const walker = document.createTreeWalker(node, NodeFilterRef.SHOW_TEXT);
            const updates = [];
            let nodeUnresolved = false;
            for (let t = walker.nextNode(); t; t = walker.nextNode()) {
                const raw = t.textContent || '';
                if (!raw.trim()) continue;
                const res = decodeTextWithFont(raw, font, map);
                if (res.unresolved) nodeUnresolved = true;
                if (res.changed) updates.push([t, res.text]);
            }
            if (!nodeUnresolved) {
                for (const [textNode, value] of updates) textNode.textContent = value;
                node.dataset.yixueYktDone = '1';
                node.classList.remove('xuetangx-com-encrypted-font');
                decoded++;
            } else {
                unresolved++;
            }
        }
        return { decoded, unresolved };
    }

    return {
        setTable(nextTable) { table = nextTable && typeof nextTable === 'object' ? nextTable : null; },
        hasUnresolvedEncrypted(root) {
            if (!root?.querySelectorAll) return false;
            return [...root.querySelectorAll(ENCRYPTED_SELECTOR)].some(el => el.dataset.yixueYktDone !== '1');
        },
        decodeDocument,
        extractYktFontRules,
    };
}

module.exports = { createYktFontDecoder, extractYktFontRules, ENCRYPTED_SELECTOR, CACHE_KEY };
