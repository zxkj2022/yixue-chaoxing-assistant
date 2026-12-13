'use strict';
const md5 = require('../core/md5.js');
let paths, fingerprints;

const documents = new WeakMap();
const MAX_FONT_BYTES = 2 * 1024 * 1024;

// Only bounded TrueType outlines are needed. Do not invoke optional SVG, bitmap,
// CFF or remote shaping facilities in the vendored parser.
function validFont(bytes) {
    if (bytes.length < 64 || bytes.length > MAX_FONT_BYTES) return false;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (view.getUint32(0) !== 0x00010000) return false;
    const count = view.getUint16(4), tables = {};
    if (!count || count > 64 || 12 + count * 16 > bytes.length) return false;
    for (let index = 0; index < count; index++) {
        const at = 12 + index * 16;
        const tag = String.fromCharCode(...bytes.subarray(at, at + 4));
        const offset = view.getUint32(at + 8), length = view.getUint32(at + 12);
        if (offset + length > bytes.length || tables[tag]) return false;
        tables[tag] = { offset, length };
    }
    if (!['head', 'maxp', 'loca', 'glyf', 'cmap'].every(tag => tables[tag])) return false;
    if (['CFF ', 'CFF2', 'SVG ', 'CBLC', 'sbix', 'COLR'].some(tag => tables[tag])) return false;
    if (tables.head.length < 54 || tables.maxp.length < 6 || tables.cmap.length < 4) return false;
    const glyphCount = view.getUint16(tables.maxp.offset + 4);
    const format = view.getInt16(tables.head.offset + 50);
    if (!glyphCount || glyphCount > 8192 || ![0, 1].includes(format)) return false;
    const width = format ? 4 : 2;
    if (tables.loca.length < (glyphCount + 1) * width) return false;
    const offsets = Array.from({ length: glyphCount + 1 }, (_, index) => format ? view.getUint32(tables.loca.offset + index * 4) : view.getUint16(tables.loca.offset + index * 2) * 2);
    if (offsets.some((offset, index) => offset > tables.glyf.length || (index && offset < offsets[index - 1]))) return false;
    const seen = new Set(), active = new Set(), complexity = new Map();
    function glyphSafe(id, depth = 0) {
        if (id >= glyphCount || depth > 24 || active.has(id)) return false;
        if (seen.has(id)) return true;
        if (offsets[id] === offsets[id + 1]) { complexity.set(id, 0); return true; }
        active.add(id);
        const start = tables.glyf.offset + offsets[id], end = tables.glyf.offset + offsets[id + 1];
        if (start + 10 > end) return false;
        const contours = view.getInt16(start);
        if (contours > 4096) return false;
        let points = 0;
        if (contours > 0) {
            if (start + 10 + contours * 2 > end) return false;
            points = view.getUint16(start + 10 + (contours - 1) * 2) + 1;
            if (points > 32768) return false;
        }
        if (contours < 0) {
            let at = start + 10, flags;
            do {
                if (at + 4 > end) return false;
                flags = view.getUint16(at);
                const child = view.getUint16(at + 2);
                if (!glyphSafe(child, depth + 1)) return false;
                points += complexity.get(child);
                if (points > 32768) return false;
                at += 4 + (flags & 1 ? 4 : 2) + (flags & 128 ? 8 : flags & 64 ? 4 : flags & 8 ? 2 : 0);
                if (at > end) return false;
            } while (flags & 32);
        }
        active.delete(id); seen.add(id); complexity.set(id, points); return true;
    }
    if (!Array.from({ length: glyphCount }, (_, id) => id).every(id => glyphSafe(id))) return false;
    const cmap = tables.cmap.offset, cmapEnd = cmap + tables.cmap.length;
    const maps = view.getUint16(cmap + 2);
    if (!maps || maps > 32 || cmap + 4 + maps * 8 > cmapEnd) return false;
    for (let index = 0; index < maps; index++) {
        const at = cmap + view.getUint32(cmap + 8 + index * 8);
        if (at + 4 > cmapEnd) return false;
        const type = view.getUint16(at);
        if (type === 4 && (at + 8 > cmapEnd || view.getUint16(at + 6) > 16384)) return false;
        if (type === 12 && (at + 16 > cmapEnd || view.getUint32(at + 12) > 16384)) return false;
    }
    return true;
}

function fontSource(document) {
    const chunks = Array.from(document.querySelectorAll('style')).map(node => node.textContent).filter(text => text.includes('font-cxsecret'));
    try {
        for (const sheet of Array.from(document.styleSheets || [])) {
            let rules;
            try { rules = sheet.cssRules; } catch (_) { continue; }
            for (const rule of Array.from(rules || [])) {
                const css = rule.cssText || '';
                if (css.includes('font-cxsecret')) chunks.push(css);
            }
        }
    } catch (_) {}
    const faces = [...chunks.join('\n').matchAll(/@font-face\s*\{[^}]*\}/gi)].map(match => match[0]).filter(rule => /font-family\s*:\s*(['"]?)font-cxsecret\1\s*[;}]/i.test(rule));
    return faces.at(-1) || '';
}

function parseWoffHeader(bytes) {
    if (bytes.length < 44) return null;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (view.getUint32(0) !== 0x774f4646) return null; // 'wOFF'
    const flavor = view.getUint32(4);
    const numTables = view.getUint16(12);
    const totalSfntSize = view.getUint32(16);
    if (flavor !== 0x00010000 || !numTables || numTables > 64 || totalSfntSize > MAX_FONT_BYTES || 44 + numTables * 20 > bytes.length) return null;
    const entries = [];
    for (let i = 0; i < numTables; i++) {
        const at = 44 + i * 20;
        const tag = view.getUint32(at);
        const offset = view.getUint32(at + 4);
        const compLength = view.getUint32(at + 8);
        const origLength = view.getUint32(at + 12);
        const origChecksum = view.getUint32(at + 16);
        if (offset + compLength > bytes.length || compLength > origLength || origLength > MAX_FONT_BYTES) return null;
        entries.push({ tag, offset, compLength, origLength, origChecksum });
    }
    return { flavor, numTables, totalSfntSize, entries };
}

function buildSfntFromTables(header, decodedTables) {
    const tableDirSize = 12 + header.numTables * 16;
    let totalSize = tableDirSize;
    for (const table of decodedTables) totalSize += (table.length + 3) & ~3;
    if (totalSize > MAX_FONT_BYTES) return null;
    const out = new Uint8Array(totalSize);
    const view = new DataView(out.buffer);
    view.setUint32(0, header.flavor);
    view.setUint16(4, header.numTables);
    let maxPow2 = 1, entrySelector = 0;
    while (maxPow2 * 2 <= header.numTables) { maxPow2 *= 2; entrySelector++; }
    view.setUint16(6, maxPow2 * 16);
    view.setUint16(8, entrySelector);
    view.setUint16(10, header.numTables * 16 - maxPow2 * 16);
    let cursor = tableDirSize;
    for (let i = 0; i < header.entries.length; i++) {
        const meta = header.entries[i], data = decodedTables[i];
        const dir = 12 + i * 16;
        view.setUint32(dir, meta.tag);
        view.setUint32(dir + 4, meta.origChecksum);
        view.setUint32(dir + 8, cursor);
        view.setUint32(dir + 12, data.length);
        out.set(data, cursor);
        cursor += (data.length + 3) & ~3;
    }
    return out;
}

function unpackUncompressedWoff(bytes) {
    const header = parseWoffHeader(bytes);
    if (!header || header.entries.some(e => e.compLength !== e.origLength)) return null;
    const tables = header.entries.map(e => bytes.subarray(e.offset, e.offset + e.origLength));
    return buildSfntFromTables(header, tables);
}

async function inflateZlib(slice) {
    if (typeof DecompressionStream !== 'function') return null;
    const stream = new Blob([slice]).stream().pipeThrough(new DecompressionStream('deflate'));
    const buffer = await new Response(stream).arrayBuffer();
    return new Uint8Array(buffer);
}

async function unpackWoffAsync(bytes) {
    const header = parseWoffHeader(bytes);
    if (!header) return null;
    const tables = [];
    for (const entry of header.entries) {
        const raw = bytes.subarray(entry.offset, entry.offset + entry.compLength);
        if (entry.compLength === entry.origLength) tables.push(raw);
        else {
            const inflated = await inflateZlib(raw);
            if (!inflated || inflated.length !== entry.origLength) return null;
            tables.push(inflated);
        }
    }
    return buildSfntFromTables(header, tables);
}

function extractBase64FontBytes(source) {
    const urls = [...source.matchAll(/url\(\s*(['"]?)data:(?:application|font)\/[^,;\s]+(?:;[^,]*)?;base64,([A-Za-z\d+/=\s]+)\1\s*\)/gi)];
    for (const match of urls) {
        const encoded = match[2];
        if (!encoded || encoded.length > MAX_FONT_BYTES * 1.4) continue;
        try {
            const binary = atob(encoded.replace(/\s/g, ''));
            return Uint8Array.from(binary, character => character.charCodeAt(0));
        } catch (_) {}
    }
    return null;
}

function parseTrueTypeState(source, bytes) {
    if (!bytes || !validFont(bytes)) return null;
    paths ||= require('./font-path.js');
    fingerprints ||= require('./font-glyphs.js');
    const font = paths.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))[0];
    return font ? { source, font, characters: new Map() } : null;
}

async function prepareDocumentFonts(document) {
    if (!document) return false;
    const source = fontSource(document);
    if (!source) return false;
    const cached = documents.get(document);
    if (cached?.source === source && cached.font) return true;
    const raw = extractBase64FontBytes(source);
    if (!raw) return false;
    let bytes = raw;
    if (raw.length >= 4 && new DataView(raw.buffer, raw.byteOffset, 4).getUint32(0) === 0x774f4646) {
        bytes = await unpackWoffAsync(raw);
    }
    const state = parseTrueTypeState(source, bytes);
    if (state) { documents.set(document, state); return true; }
    return false;
}

function fontState(document) {
    const source = fontSource(document);
    const cached = documents.get(document);
    if (cached?.source === source) return cached.font ? cached : null;
    const state = { source, font: null, characters: new Map() };
    documents.set(document, state);
    try {
        let bytes = extractBase64FontBytes(source);
        if (!bytes) return null;
        if (bytes.length >= 4 && new DataView(bytes.buffer, bytes.byteOffset, 4).getUint32(0) === 0x774f4646) {
            bytes = unpackUncompressedWoff(bytes);
        }
        const parsed = parseTrueTypeState(source, bytes);
        if (parsed) { documents.set(document, parsed); return parsed; }
        return null;
    } catch { return null; }
}

function characterText(character, state) {
    const code = character.codePointAt(0);
    if (code < 0x3400 || code > 0xfaff || (code > 0x9fff && code < 0xe000)) return { text: character, resolved: true };
    if (state.characters.has(character)) return state.characters.get(character);
    let result = { text: character, resolved: false };
    try {
        const glyph = paths.codeToGlyph(state.font, code);
        if (!glyph) result = { text: character, resolved: true }; // Browser fallback font renders this code point unchanged.
        else {
            const outline = paths.glyphToPath(state.font, glyph);
            const value = fingerprints[md5(JSON.stringify(outline)).slice(24)];
            if (value) result = { text: String.fromCodePoint(value).normalize('NFKC'), resolved: true };
        }
    } catch { /* Unknown outlines remain unresolved; never guess an answer. */ }
    state.characters.set(character, result);
    return result;
}

// Decode a detached copy when reading text/assets.
function decodeFontCopy(original, copy, { ignoreSelector, ignoreNode } = {}) {
    let state, checked = false, unresolved = false;
    function visit(source, target, inherited) {
        if (source.nodeType === 1) {
            if (source !== original && ((ignoreSelector && source.matches(ignoreSelector)) || ignoreNode?.(source))) return;
            const encrypted = inherited || source.classList.contains('font-cxsecret');
            for (let index = 0; index < source.childNodes.length; index++) visit(source.childNodes[index], target.childNodes[index], encrypted);
        } else if (source.nodeType === 3 && inherited && source.textContent.trim()) {
            if (!checked) { state = fontState(original.ownerDocument); checked = true; }
            if (!state) { unresolved = true; return; }
            target.textContent = Array.from(source.textContent, character => {
                const result = characterText(character, state);
                if (!result.resolved) unresolved = true;
                return result.text;
            }).join('');
        }
    }
    visit(original, copy, Boolean(original.parentElement?.closest('.font-cxsecret')));
    return unresolved;
}

// 原地安全还原页面加密乱码为明文（仅修改 TextNode 内容，保留原生元素与点击事件）
function decodeDocumentInPlace(document) {
    if (!document?.querySelectorAll) return 0;
    const encryptedRoots = Array.from(document.querySelectorAll('.font-cxsecret'));
    if (!encryptedRoots.length) return 0;
    const state = fontState(document);
    if (!state) return 0;
    const NodeFilterRef = document.defaultView?.NodeFilter || { SHOW_TEXT: 4 };
    let decodedElements = 0;
    for (const root of encryptedRoots) {
        if (root.closest('#yixue-ui-root')) continue;
        const updates = [];
        let allResolved = true;
        const walker = document.createTreeWalker(root, NodeFilterRef.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const raw = node.textContent || '';
            if (!raw.trim()) continue;
            let changed = false;
            const decoded = Array.from(raw, ch => {
                const res = characterText(ch, state);
                if (!res.resolved) allResolved = false;
                if (res.text !== ch) changed = true;
                return res.text;
            }).join('');
            if (changed) updates.push([node, decoded]);
        }
        if (allResolved) {
            for (const [node, text] of updates) node.textContent = text;
            root.classList.remove('font-cxsecret');
            decodedElements++;
        }
    }
    return decodedElements;
}

async function parseSafeFont(rawBytes) {
    if (!rawBytes || rawBytes.length < 44) return null;
    let bytes = rawBytes;
    if (new DataView(bytes.buffer, bytes.byteOffset, 4).getUint32(0) === 0x774f4646) {
        bytes = await unpackWoffAsync(bytes);
    }
    if (!bytes || !validFont(bytes)) return null;
    paths ||= require('./font-path.js');
    return paths.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))[0] || null;
}

function glyphHash8(font, codePoint) {
    if (!font) return '';
    paths ||= require('./font-path.js');
    const glyph = paths.codeToGlyph(font, codePoint);
    if (!glyph) return '';
    const outline = paths.glyphToPath(font, glyph);
    return md5(JSON.stringify(outline)).slice(24);
}

module.exports = { decodeFontCopy, decodeDocumentInPlace, prepareDocumentFonts, parseSafeFont, glyphHash8 };
