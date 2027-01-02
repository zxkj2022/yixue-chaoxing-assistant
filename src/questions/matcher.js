'use strict';

const TYPE_NAMES = ['single', 'multiple', 'fill', 'judge', 'answer'];
const EXACT_TYPE_ALIASES = Object.freeze({
    '0': 'single', single: 'single', choice: 'single', 单选题: 'single', 单选: 'single', 单项选择题: 'single', 单项选择: 'single',
    '1': 'multiple', multiple: 'multiple', multi: 'multiple', 多选题: 'multiple', 多选: 'multiple', 多项选择题: 'multiple', 多项选择: 'multiple', 不定项: 'multiple', 不定项选择: 'multiple', 不定项选择题: 'multiple',
    '2': 'fill', '8': 'fill', '9': 'fill', '10': 'fill', fill: 'fill', completion: 'fill', blank: 'fill', 'fill-in-the-blank': 'fill', 填空题: 'fill', 填空: 'fill', 填空客观题: 'fill',
    '3': 'judge', judge: 'judge', judgement: 'judge', judgment: 'judge', truefalse: 'judge', true_false: 'judge', tf: 'judge', 判断题: 'judge', 判断: 'judge', 是非题: 'judge', 是非: 'judge',
    '4': 'answer', '5': 'answer', '6': 'answer', '7': 'answer', answer: 'answer', short: 'answer', short_answer: 'answer', essay: 'answer', subjective: 'answer', qa: 'answer',
    简答题: 'answer', 简答: 'answer', 问答题: 'answer', 问答: 'answer', 论述题: 'answer', 论述: 'answer', 名词解释: 'answer',
    计算题: 'answer', 计算: 'answer', 作文题: 'answer', 作文: 'answer', 主观题: 'answer', 主观: 'answer',
    分录题: 'answer', 分录: 'answer', 资料题: 'answer', 资料: 'answer', 分析题: 'answer', 其他题: 'answer', 其它题: 'answer', 其他: 'answer', 其它: 'answer',
    '11': 'matching', matching: 'matching', 连线题: 'matching', 连线: 'matching', 匹配题: 'matching',
    '14': 'cloze', cloze: 'cloze', 完形填空: 'cloze', 完型填空: 'cloze',
    '15': 'reading', reading: 'reading', 阅读理解: 'reading',
});

const EDITOR_NOISE_RE = /^(?:填写答案|请输入答案|作答区|答题区)\s*(?:段落|字体|字号|arial|\d+px|点击上传|\[媒体\]|上传附件|插入图片|公式)*|(?:段落\s*arial\s*\d+px|点击上传\s*x?\s*\[媒体\]|\[媒体\]\s*$)/i;
const EDITOR_NOISE_COMPACT = new Set(['填写答案', '请输入答案', '作答区', '答题区', '点击上传', '[媒体]', '段落arial16px', '上传附件']);

function isEditorNoiseText(value) {
    const text = String(value ?? '').replace(/[\u200b\u200c\u200d\ufeff]/g, '').trim();
    if (!text) return false;
    const compact = text.replace(/\s+/g, '').toLowerCase();
    if (EDITOR_NOISE_COMPACT.has(compact)) return true;
    return EDITOR_NOISE_RE.test(text) && /段落|arial|点击上传|\[媒体\]|填写答案|请输入答案|上传附件/i.test(text);
}

function normalizeType(value) {
    const text = String(value ?? '').trim().toLowerCase();
    if (!text) return 'unknown';
    if (Object.hasOwn(EXACT_TYPE_ALIASES, text)) return EXACT_TYPE_ALIASES[text];
    if (/连线题?|匹配题/.test(text)) return 'matching';
    if (/完形填空|完型填空/.test(text)) return 'cloze';
    if (/阅读理解/.test(text)) return 'reading';
    if (/不定项(?:选择题?)?|多选题?|多项/.test(text)) return 'multiple';
    if (/单选题?|单项/.test(text)) return 'single';
    if (/判断题?|是非题?/.test(text)) return 'judge';
    if (/填空(?:客观)?题?/.test(text)) return 'fill';
    if (/简答题?|问答题?|论述题?|计算题?|名词解释|作文题|分录题|资料题|分析题|主观题|其他题|其它题/.test(text)) return 'answer';
    return 'unknown';
}

const SUB_TYPE_PATTERNS = [
    [/名词解释/, '名词解释'],
    [/论述题?/, '论述题'],
    [/计算题?/, '计算题'],
    [/简答题?/, '简答题'],
    [/问答题?/, '问答题'],
    [/作文题?/, '作文题'],
    [/分录题?/, '分录题'],
    [/资料题?/, '资料题'],
    [/连线题?/, '连线题'],
    [/不定项(?:选择题?)?/, '不定项'],
    [/分析题/, '分析题'],
    [/[其其]他题?|其它题?/, '其他题'],
];

function matchSubTypeLabel(text) {
    const raw = String(text ?? '').trim();
    if (!raw) return '';
    for (const [pattern, label] of SUB_TYPE_PATTERNS) {
        if (pattern.test(raw)) return label;
    }
    return '';
}

function extractSubTypeLabel(typeText, titleText) {
    const fromType = matchSubTypeLabel(typeText);
    if (fromType) return fromType;
    const rawTitle = String(titleText ?? '').trim();
    if (!rawTitle) return '';
    const leading = rawTitle
        .replace(/^\s*(?:⚑\s*)?(?:已)?标记\s+/u, '')
        .replace(/^\s*(?:第\s*[\d一二三四五六七八九十百零〇]+\s*题\s*[:：.、]?|[（(【[]?\s*[\d一二三四五六七八九十百零〇]+\s*[）)】\].、．:：])\s*/, '')
        .match(/^\s*[（(【[]\s*([^）)】\]]{2,20})\s*[）)】\]]/);
    if (!leading) return '';
    return matchSubTypeLabel(leading[1]);
}

function formatQueryTitle(title, subType) {
    const clean = String(title ?? '').trim();
    const label = String(subType ?? '').trim();
    if (!clean || !label) return clean;
    if (/^[（(【[]\s*(?:名词解释|论述题?|计算题?|简答题?|问答题?|作文题?|分录题?|资料题?|连线题?|不定项(?:选择题?)?|分析题|其他题?|其它题?)\s*[）)】\]]/.test(clean)) {
        return clean;
    }
    return `【${label}】${clean}`;
}

function stripOptionLabel(value) {
    return String(value ?? '').normalize('NFKC').replace(/^\s*[A-Z]\s*[.、:)]\s*/i, '').trim();
}

function normalizeText(value) {
    return stripOptionLabel(value).toLowerCase().replace(/[\s\u200b-\u200d\ufeff]/g, '').replace(/[。?？!！:：;；，,]+$/g, '');
}

function normalizeSignedText(value) {
    return stripOptionLabel(value)
        .replace(/[\u2212\uFF0D\u2013\u2014\uFE63]/g, '-')
        .replace(/[\uFF0B\uFE62]/g, '+')
        .replace(/[\s\u200b-\u200d\ufeff]/g, '')
        .replace(/[。?？!！:：;；，,]+$/g, '')
        .toLowerCase();
}

function narrowCandidates(answer, candidates, options) {
    if (!Array.isArray(candidates) || candidates.length <= 1) return candidates || [];
    const normalizers = [
        text => normalizeSignedText(text),
        text => stripOptionLabel(text).replace(/[\s\u200b-\u200d\ufeff]/g, '').toLowerCase(),
        text => stripOptionLabel(text).replace(/[\s\u200b-\u200d\ufeff]/g, ''),
    ];
    for (const normalize of normalizers) {
        const target = normalize(answer);
        if (!target) continue;
        const strict = candidates.filter(index => normalize(options[index]) === target);
        if (strict.length > 0 && strict.length < candidates.length) return strict;
    }
    return candidates;
}

function normalizePresentation(value) {
    let text = String(value ?? '');
    if (text.includes('<')) {
        const paired = new Set([...text.matchAll(/<\/(span|p|div|b|strong|em|i|u|font|small|sub|sup)\s*>/gi)].map(match => match[1].toLowerCase()));
        text = text.replace(/<\/?(span|p|div|b|strong|em|i|u|font|small|sub|sup|br)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi, (tag, name) => name.toLowerCase() === 'br' || paired.has(name.toLowerCase()) ? ' ' : tag);
    }
    const entities = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
    text = text.replace(/&(#x[0-9a-f]+|#\d+|nbsp|amp|lt|gt|quot|apos);/gi, (entity, name) => {
        if (!name.startsWith('#')) return entities[name.toLowerCase()];
        const point = /^#x/i.test(name) ? parseInt(name.slice(2), 16) : Number(name.slice(1));
        return Number.isInteger(point) && point >= 0 && point <= 0x10ffff ? String.fromCodePoint(point) : entity;
    });
    // Only equivalent separators between Chinese prose are relaxed. Keep numeric
    // commas, decimal points, Latin expressions and mathematical operators intact.
    return normalizeSignedText(text).replace(/(\p{Script=Han})[,;:、。]+(?=\p{Script=Han})/gu, '$1,');
}

function splitAnswer(value, { allowSingleHash = true } = {}) {
    if (Array.isArray(value)) return value.map(item => String(item).trim()).filter(Boolean);
    const raw = String(value ?? '').trim();
    if (!raw) return [];
    const pattern = allowSingleHash ? /#!#|#{1,3}/ : /#!#|#{2,3}/;
    return raw.split(pattern).map(item => item.trim()).filter(Boolean);
}

function splitFillAnswer(value, expectedCount) {
    if (Array.isArray(value)) return value.map(item => String(item).trim()).filter(Boolean);
    const raw = String(value ?? '').trim();
    if (!raw) return [];
    // 单空填空题禁止按 # 拆分，防止破坏 #include / C# 等正常答案
    if (expectedCount === 1) return [raw];
    for (const pattern of [/#!#|###(?!#)/, /##(?!#)/, /\r?\n/, /(?<!^)#(?!$)/]) {
        const parts = raw.split(pattern).map(item => item.trim()).filter(Boolean);
        if (parts.length === expectedCount) return parts;
    }
    return splitAnswer(raw, { allowSingleHash: false });
}

function booleanValue(value) {
    let key = normalizeText(value);
    const closing = { '(': ')', '[': ']', '【': '】' };
    for (let depth = 0; depth < 2 && key.length > 1 && closing[key[0]] === key.at(-1); depth++) key = normalizeText(key.slice(1, -1));
    if (['对', '正确', '是', '真', 'true', 'yes', 'right', 'correct', '√', '✓', '1', 't', 'ri'].includes(key)) return true;
    if (['错', '错误', '否', '假', 'false', 'no', 'wrong', 'incorrect', '×', '✗', '0', 'f', 'wr'].includes(key)) return false;
    return null;
}

function parseBooleanOption(value) {
    const raw = String(value ?? '').normalize('NFKC').trim();
    const labelled = raw.match(/^([A-Z])([\s\u200b-\u200d\ufeff.、:)]*)(.+)$/iu);
    if (labelled) {
        const text = labelled[3].trim(), truth = booleanValue(text);
        // A whole boolean token can follow a badge without punctuation. Compact
        // numeric or short Latin values (A1, AT) remain ordinary choice bodies.
        const clearBody = labelled[2] || /[\p{Script=Han}√✓×✗]/u.test(text) || /^(?:true|false)$/i.test(text);
        if (clearBody && truth !== null) return { text, truth, letter: labelled[1].toUpperCase() };
    }
    const text = stripOptionLabel(raw), truth = booleanValue(text);
    return truth === null ? null : { text, truth, letter: '' };
}

function normalizeBooleanOptions(question) {
    if (!['single', 'judge'].includes(normalizeType(question.type))) return null;
    const choices = question.choices?.length ? question.choices : (question.options || []).map(text => ({ text }));
    if (choices.length !== 2) return null;
    const parsed = choices.map((choice, index) => {
        const result = parseBooleanOption(choice.text);
        if (!result) return null;
        const label = result.letter || choice.letter || '';
        return { ...result, letter: /^[A-Z]$/i.test(label) ? label.toUpperCase() : String.fromCharCode(65 + index) };
    });
    if (parsed.some(option => !option) || parsed[0].truth === parsed[1].truth || parsed[0].letter === parsed[1].letter) return null;
    return parsed;
}

function dedupeDirtyJudgeOptions(items, type = 'unknown') {
    if (!Array.isArray(items) || items.length <= 2) return items || [];
    const normalized = normalizeType(type);
    if (!['judge', 'single', 'unknown'].includes(normalized)) return items;
    const textOf = item => typeof item === 'string' ? item : String(item?.text ?? '');
    const semantic = items.filter(item => !/^[A-Z][.、:)]?$/i.test(textOf(item).normalize('NFKC').trim()));
    if (semantic.length !== 2) return items;
    const parsed = semantic.map(item => parseBooleanOption(textOf(item)));
    if (parsed.every(Boolean) && parsed[0].truth !== parsed[1].truth) return semantic;
    return items;
}

function cleanScrapedOptions(rawOptions, type = 'unknown') {
    const normalized = normalizeType(type);
    if (normalized === 'fill' || normalized === 'answer') return [];
    const list = (Array.isArray(rawOptions) ? rawOptions : [])
        .map(item => String(item ?? '').replace(/[\u200b\u200c\u200d\ufeff]/g, '').trim())
        .filter(text => text && !isEditorNoiseText(text));
    return dedupeDirtyJudgeOptions(list, normalized);
}

function isBooleanChoice(question) {
    return normalizeType(question.type) === 'single' && normalizeBooleanOptions(question) !== null;
}

function matchAnswer(question, answer, { answerFormat = 'text' } = {}) {
    const type = normalizeType(question.type);
    const noMatch = reason => ({ matched: false, indices: [], values: [], reason });
    const rawText = Array.isArray(answer) ? answer.map(v => String(v ?? '').trim()).filter(Boolean).join('\n') : String(answer ?? '').trim();
    if (!rawText) return noMatch('empty-answer');

    if (answerFormat === 'letters' && ['fill', 'answer'].includes(type)) return noMatch('unsupported-type');
    if (type === 'fill') {
        const count = question.fields?.length || 0;
        const fillParts = splitFillAnswer(answer, count);
        return count && count === fillParts.length
            ? { matched: true, indices: [], values: fillParts }
            : noMatch('blank-count');
    }
    if (type === 'answer') {
        const count = question.fields?.length || 0;
        if (!count) return noMatch('unavailable-editor');
        const values = count === 1 ? [rawText] : splitFillAnswer(answer, count);
        return values.length === count
            ? { matched: true, indices: [], values }
            : { matched: true, indices: [], values: [rawText, ...Array(Math.max(0, count - 1)).fill('')] };
    }
    if (type === 'matching') {
        const count = question.matchingBoxes?.length || 0;
        if (!count) return noMatch('blank-count');
        const candidates = [
            splitAnswer(answer, { allowSingleHash: false }),
            rawText.split(/[\r\n,;，；、]+/).map(item => item.trim()).filter(Boolean),
            rawText.replace(/\s+/g, '').split(''),
        ];
        const parts = candidates.find(list => list.length === count);
        if (!parts) return noMatch('blank-count');
        return { matched: true, indices: [], values: parts.map(item => item.replace(/^\d+\s*[-:：.]\s*/, '').trim().toUpperCase()) };
    }
    if (type === 'cloze' || type === 'reading') {
        const subs = question.subQuestions || [];
        if (!subs.length) return noMatch('unsupported-type');
        const candidates = [
            splitAnswer(answer, { allowSingleHash: false }),
            rawText.split(/[\r\n,;，；、]+/).map(item => item.trim()).filter(Boolean),
            /^[A-Z]+$/i.test(rawText.replace(/\s+/g, '')) ? rawText.replace(/\s+/g, '').toUpperCase().split('') : [],
        ];
        const parts = candidates.find(list => list.length === subs.length);
        if (!parts) return noMatch('blank-count');
        return { matched: true, indices: [], values: parts };
    }

    let parts = splitAnswer(answer);
    if (!parts.length) return noMatch('empty-answer');
    if (!['single', 'multiple', 'judge'].includes(type)) return noMatch('unsupported-type');
    const booleanOptions = normalizeBooleanOptions(question);
    const options = booleanOptions ? booleanOptions.map(item => item.text) : question.choices?.length ? question.choices.map(item => item.text) : question.options || [];
    const optionLetters = options.map((option, index) => String(booleanOptions?.[index]?.letter || (type === 'judge' && parseBooleanOption(option)?.letter) || question.choices?.[index]?.letter || String.fromCharCode(65 + index)).toUpperCase());
    const letterMatches = letter => optionLetters.flatMap((value, index) => value === letter ? [index] : []);
    if (answerFormat === 'letters') {
        const labels = String(answer ?? '').normalize('NFKC').trim().toUpperCase();
        if (!/^[A-Z](?:[A-Z]|[\s,，、;；]+[A-Z])*$/.test(labels)) return noMatch('unmatched-option');
        const letters = [...new Set(labels.replace(/[\s,，、;；]/g, '').split(''))];
        if (type !== 'multiple' && letters.length !== 1) return noMatch('answer-count');
        const indices = [];
        for (const letter of letters) {
            const matches = letterMatches(letter);
            if (matches.length !== 1) return noMatch(matches.length ? 'ambiguous-option' : 'unmatched-option');
            indices.push(matches[0]);
        }
        return { matched: true, indices, values: [] };
    }
    const keys = options.map(normalizeText);
    const signedKeys = options.map(normalizeSignedText);
    const presentationKeys = options.map(normalizePresentation);
    const judge = type === 'judge' || Boolean(booleanOptions);
    const optionMatches = part => {
        const truth = judge ? parseBooleanOption(part)?.truth ?? parseBooleanOption(normalizePresentation(part))?.truth ?? null : null;
        if (truth !== null) return options.flatMap((option, index) => booleanValue(option) === truth ? [index] : []);
        const key = normalizeText(part);
        const exact = keys.flatMap((value, index) => value === key ? [index] : []);
        if (exact.length) return narrowCandidates(part, exact, options);
        const signed = normalizeSignedText(part);
        const signedMatches = signed ? signedKeys.flatMap((value, index) => value === signed ? [index] : []) : [];
        if (signedMatches.length) return narrowCandidates(part, signedMatches, options);
        const presentation = normalizePresentation(part);
        const presMatches = presentation ? presentationKeys.flatMap((value, index) => value === presentation ? [index] : []) : [];
        return narrowCandidates(part, presMatches, options);
    };
    // A complete option can itself contain '#', commas or letter sequences.
    // Resolve the whole body before interpreting it as several answer parts.
    if (typeof answer === 'string') {
        const whole = optionMatches(answer);
        if (whole.length === 1) return { matched: true, indices: whole, values: [] };
        if (whole.length > 1) return noMatch('ambiguous-option');
    }
    if (type === 'multiple' && parts.length === 1) {
        const labels = parts[0].normalize('NFKC').trim();
        if (/^[A-Z]{2,}$/i.test(labels)) parts = labels.split('');
        else if (/^[A-Z](?:[\s,，、;；]+[A-Z])+$/i.test(labels)) parts = labels.split(/[\s,，、;；]+/);
    }
    if (type !== 'multiple' && parts.length !== 1) return noMatch('answer-count');
    const indices = [];
    for (const part of parts) {
        const matches = optionMatches(part);
        let index;
        if (matches.length === 1) index = matches[0];
        else if (matches.length > 1) return noMatch('ambiguous-option');
        else if (/^[A-Z][.、:)]?$/i.test(part.trim())) {
            const labels = letterMatches(part.trim()[0].toUpperCase());
            if (labels.length !== 1) return noMatch(labels.length ? 'ambiguous-option' : 'unmatched-option');
            index = labels[0];
        }
        if (index === undefined || index < 0 || index >= options.length) return noMatch('unmatched-option');
        if (!indices.includes(index)) indices.push(index);
    }
    return { matched: true, indices, values: [] };
}

module.exports = {
    matchAnswer, normalizeText, normalizeSignedText, narrowCandidates, normalizeType, splitAnswer, splitFillAnswer, stripOptionLabel,
    booleanValue, isBooleanChoice, normalizeBooleanOptions,
    isEditorNoiseText, dedupeDirtyJudgeOptions, cleanScrapedOptions, extractSubTypeLabel, formatQueryTitle,
};
