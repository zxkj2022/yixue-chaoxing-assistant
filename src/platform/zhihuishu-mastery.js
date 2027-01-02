'use strict';

const { delay, abortError } = require('../core/primitives');

const MASTERY_STORAGE_KEY = 'yixueZhsMasteryStateV1';
const MASTERY_THRESHOLD = 80;
const MAX_ATTEMPTS = 3;
const RECORD_TTL_MS = 12 * 3600 * 1000;
const TASK_TTL_MS = 30 * 60 * 1000;

function getZhsUserId(cookieStr = '') {
    try {
        const part = String(cookieStr || '').split(';').map(item => item.trim()).find(item => item.startsWith('CASLOGC='));
        if (!part) return '';
        const parsed = JSON.parse(decodeURIComponent(part.slice('CASLOGC='.length)));
        if (parsed && typeof parsed === 'object' && parsed.userId !== undefined && parsed.userId !== null) {
            return String(parsed.userId);
        }
    } catch (_) {}
    return '';
}

function parsePercent(text) {
    const m = String(text ?? '').match(/(\d+(?:\.\d+)?)\s*%/);
    if (!m) return null;
    const val = Number(m[1]);
    return Number.isFinite(val) ? val : null;
}

function isMasteryCenterUrl(href) {
    try {
        const url = new URL(href);
        const host = url.hostname.toLowerCase();
        if (host === 'studywisdomh5.zhihuishu.com' && /^\/study\/mastery\/?$/i.test(url.pathname)) return true;
        if (['ai-smart-course-student-pro.zhihuishu.com', 'smartcoursestudent.zhihuishu.com'].includes(host)
            && /^\/masteryHistory\//i.test(url.pathname)) return true;
        return false;
    } catch (_) { return false; }
}

function isMasteryResultUrl(href) {
    try {
        const url = new URL(href);
        const host = url.hostname.toLowerCase();
        if (host === 'studywisdomh5.zhihuishu.com' && /^\/pointOfMastery\//i.test(url.pathname)) return true;
        if (['ai-smart-course-student-pro.zhihuishu.com', 'smartcoursestudent.zhihuishu.com'].includes(host)
            && /^\/point\//i.test(url.pathname)) return true;
        return false;
    } catch (_) { return false; }
}

function createMasteryReturnTask(href, userId = '', now = Date.now()) {
    try {
        const url = new URL(href);
        const host = url.hostname.toLowerCase();
        if (host === 'studywisdomh5.zhihuishu.com' && /^\/exam\/?$/i.test(url.pathname)) {
            const course = url.searchParams.get('recruitAndCourseId') || '';
            const knowledgeId = url.searchParams.get('knowledgeId') || '';
            const idStr = url.searchParams.get('idStr') || '';
            if (!course || !knowledgeId || !idStr) return null;
            const center = new URL('/study/mastery', url.origin);
            center.searchParams.set('recruitAndCourseId', course);
            return { kind: 'wisdom', userId, course, knowledgeId, idStr, returnUrl: center.href, startedAt: now };
        }
    } catch (_) {}
    return null;
}

function isMasteryPracticeUrl(href, activeTask = null, now = Date.now()) {
    if (createMasteryReturnTask(href, activeTask?.userId || '', now)) return true;
    try {
        const url = new URL(href);
        const host = url.hostname.toLowerCase();
        if (host === 'studentexamcomh5.zhihuishu.com' && activeTask && now - activeTask.startedAt <= TASK_TTL_MS) {
            return /^\/studentReviewTestOrExam/i.test(url.pathname);
        }
        return false;
    } catch (_) { return false; }
}

function getMasteryReturnUrl(href, task, userId = '', now = Date.now()) {
    if (!task || typeof task !== 'object' || !task.returnUrl) return null;
    if (task.userId && userId && task.userId !== userId) return null;
    if (!Number.isFinite(task.startedAt) || now < task.startedAt || now - task.startedAt > TASK_TTL_MS) return null;
    try {
        const current = new URL(href);
        const target = new URL(task.returnUrl);
        if (!/^https?:$/.test(target.protocol) || !/(^|\.)zhihuishu\.com$/i.test(target.hostname)) return null;
        if (task.kind === 'wisdom') {
            if (current.hostname.toLowerCase() !== 'studywisdomh5.zhihuishu.com') return null;
            const m = /^\/pointOfMastery\/[^/]+\/[^/]+\/([^/]+)\/([^/]+)\/[^/]+\/?$/i.exec(current.pathname);
            if (!m) return null;
            if (decodeURIComponent(m[1]) !== task.knowledgeId || decodeURIComponent(m[2]) !== task.idStr) return null;
            return target.href;
        }
        if (isMasteryResultUrl(href)) return target.href;
    } catch (_) {}
    return null;
}

function getImproveBlocker(settings) {
    if (settings?.get?.('autoMastery', false) !== true) return '已在设置中关闭「掌握度自动提升」';
    if (settings?.get?.('assistAnswer', true) === false) return '答题助手已关闭';
    if (settings?.get?.('autoSubmit', true) !== true) return '自动提交开关未开启';
    return '';
}

function loadMasteryState(store, now = Date.now()) {
    const empty = { active: null, records: {} };
    try {
        const raw = store?.read?.(MASTERY_STORAGE_KEY, null);
        if (!raw || typeof raw !== 'object') return empty;
        const records = {};
        if (raw.records && typeof raw.records === 'object') {
            for (const [k, rec] of Object.entries(raw.records)) {
                if (rec && typeof rec.count === 'number' && typeof rec.before === 'number' && typeof rec.at === 'number' && now - rec.at <= RECORD_TTL_MS) {
                    records[k] = rec;
                }
            }
        }
        const active = raw.active && typeof raw.active === 'object' && Number.isFinite(raw.active.startedAt) && now - raw.active.startedAt <= TASK_TTL_MS
            ? raw.active
            : null;
        return { active, records };
    } catch (_) {
        return empty;
    }
}

function saveMasteryState(store, state, now = Date.now()) {
    const cleaned = { active: state?.active || null, records: {} };
    for (const [k, rec] of Object.entries(state?.records || {})) {
        if (rec && typeof rec.at === 'number' && now - rec.at <= RECORD_TTL_MS) cleaned.records[k] = rec;
    }
    try { store?.write?.(MASTERY_STORAGE_KEY, cleaned); } catch (_) {}
}

function canImproveCard(records, card, threshold = MASTERY_THRESHOLD) {
    if (!card || card.exempt || card.mastery === null || card.mastery >= threshold) return false;
    const rec = records?.[card.key];
    if (!rec) return true;
    // 防死循环硬规则：达到最大重试次数，或上轮练习后掌握度毫无增长时立刻停止
    return rec.count < MAX_ATTEMPTS && card.mastery > rec.before;
}

function readMasteryCards(document, courseKey = '') {
    if (!document?.querySelectorAll) return [];
    const heatmapCards = [...document.querySelectorAll('li.item-box')];
    if (heatmapCards.length) {
        const popovers = [...document.querySelectorAll('.mastery-box-custom-popover')];
        return heatmapCards.map((card, index) => {
            const name = String(card.textContent || '').replace(/\s+/g, ' ').trim();
            const pop = popovers[index] || null;
            const popName = String(pop?.querySelector?.('.name')?.textContent || '').replace(/\s+/g, ' ').trim();
            const matched = Boolean(pop && (!popName || popName === name));
            const btn = matched ? pop.querySelector('button') : null;
            const mastery = matched ? parsePercent(pop.querySelector('.text span, .text')?.textContent || '') : null;
            return {
                key: `${courseKey}:${name || index}`,
                name: name || `知识点 ${index + 1}`,
                mastery,
                exempt: card.classList.contains('blue') || !btn,
                button: btn || null,
            };
        });
    }
    const genericCards = [...document.querySelectorAll('[class*="knowledge-item"], [class*="mastery-card"], .point-card, [class*="knowledge-point"]')];
    return genericCards.map((card, index) => {
        const text = String(card.textContent || '').replace(/\s+/g, ' ').trim();
        const name = String(card.querySelector('.name, .title, [class*="name"], [class*="title"]')?.textContent || text).replace(/\s+/g, ' ').trim().slice(0, 60);
        const mastery = parsePercent(text);
        const btn = card.querySelector('button, a') || card;
        const id = card.dataset?.id || card.getAttribute('data-knowledge-id') || name || String(index);
        return {
            key: `${courseKey}:${id}`,
            name: name || `知识点 ${index + 1}`,
            mastery,
            exempt: card.classList.contains('blue') || card.classList.contains('exempt') || /免考/.test(text),
            button: btn,
        };
    }).filter(card => card.mastery !== null);
}

function readCurrentQuestionNumber(document) {
    const el = document?.querySelector?.('.letterSortNum, .ques-num, .current-num');
    const m = String(el?.textContent || '').match(/\d+/);
    return m ? Number(m[0]) : null;
}

function readUnansweredCount(document) {
    const sheetNodes = [...(document?.querySelectorAll?.('.sheet-box .el-tree-node__children .el-tree-node__content, .answer-card .card-item') || [])];
    if (!sheetNodes.length) return 0;
    const markedAnswered = sheetNodes.filter(node => /(?:done|answered|active-done|is-done|finished|completed)/i.test(node.className || ''));
    if (!markedAnswered.length) return 0;
    return Math.max(0, sheetNodes.length - markedAnswered.length);
}

function clickSubmitConfirm(document) {
    const btns = [...(document?.querySelectorAll?.('.el-message-box__btns .el-button--primary, .el-dialog__footer .el-button--primary, [role="dialog"] button') || [])];
    const target = btns.find(el => /确定|确认|提交/.test(String(el.textContent || '').trim()));
    if (target) {
        try { target.click(); return true; } catch (_) {}
    }
    return false;
}

function createMasteryController({ document, window = document?.defaultView, store, settings, onLog = () => {}, now = Date.now, wait = delay } = {}) {
    const userId = () => {
        try { return getZhsUserId(document?.cookie || ''); } catch (_) { return ''; }
    };

    async function rewindToFirstQuestion(signal) {
        const cur = readCurrentQuestionNumber(document);
        if (!cur || cur <= 1) return;
        const firstNode = [...document.querySelectorAll('.sheet-box .el-tree-node__children .el-tree-node__content')].find(
            node => String(node.querySelector('.font-sec-style-node')?.textContent || node.textContent || '').trim() === '1',
        );
        if (firstNode) {
            try { firstNode.click(); } catch (_) {}
            await wait(300, signal);
            if (readCurrentQuestionNumber(document) === 1) return;
        }
        for (let i = 0; i < 60; i++) {
            if (signal?.aborted) throw abortError();
            const current = readCurrentQuestionNumber(document);
            const prev = document.querySelector('.pre-next .pre-topic');
            if (!current || current <= 1 || !prev || /nopre|disabled/i.test(prev.className || '')) break;
            prev.click();
            await wait(250, signal);
            if (readCurrentQuestionNumber(document) === current) break;
        }
    }

    async function triggerLastQuestionSave(signal) {
        const prev = document.querySelector('.pre-next .pre-topic');
        if (!prev || /nopre|disabled/i.test(prev.className || '')) return;
        const before = readCurrentQuestionNumber(document);
        try { prev.click(); } catch (_) {}
        await wait(350, signal);
        if (before !== null && readCurrentQuestionNumber(document) === before) await wait(250, signal);
    }

    async function trySubmitMastery({ isMastery, accuracy, signal }) {
        if (!isMastery) return { submitted: false, reason: 'not-mastery' };
        if (settings?.get?.('autoSubmit', true) !== true) {
            onLog('自动提交未开启，掌握度练习已填答完成，请核对后手动提交。', 'warning');
            return { submitted: false, reason: 'auto-submit-off' };
        }
        const threshold = Number(settings?.get?.('vgqtlv', 85)) || 80;
        const effectiveThreshold = Math.min(threshold, 85);
        if (!Number.isFinite(accuracy) || accuracy < effectiveThreshold) {
            onLog(`掌握度练习匹配率 ${Number(accuracy || 0).toFixed(1)}% 低于阈值 ${effectiveThreshold}%，暂不自动提交。`, 'warning');
            return { submitted: false, reason: 'low-accuracy' };
        }
        const unanswered = readUnansweredCount(document);
        if (unanswered > 0) {
            onLog(`检测到仍有 ${unanswered} 题未作答，暂不自动提交，请核对后手动提交。`, 'warning');
            return { submitted: false, reason: 'unanswered' };
        }
        const submitBtn = document.querySelector('.reviewDone, .header .submit');
        if (!submitBtn || submitBtn.disabled) {
            onLog('未找到可点击的掌握度提交按钮，请手动提交。', 'warning');
            return { submitted: false, reason: 'no-button' };
        }
        await triggerLastQuestionSave(signal);
        const startHref = window.location.href;
        for (let attempt = 1; attempt <= 3; attempt++) {
            if (signal?.aborted) throw abortError();
            submitBtn.click();
            await wait(600, signal);
            clickSubmitConfirm(document);
            onLog(`掌握度练习匹配率达标（${accuracy.toFixed(1)}%），已自动提交（第 ${attempt}/3 次）。`, 'success');
            if (attempt >= 3) break;
            await wait(2500, signal);
            if (window.location.href !== startHref) break;
            const stillBtn = document.querySelector('.reviewDone, .header .submit');
            if (!stillBtn || stillBtn.disabled) break;
        }
        return { submitted: true, reason: 'submitted' };
    }

    function pickAndEnterNextCard(courseKey) {
        const blocker = getImproveBlocker(settings);
        const cards = readMasteryCards(document, courseKey);
        const lowCards = cards.filter(card => !card.exempt && card.mastery !== null && card.mastery < MASTERY_THRESHOLD);
        if (!lowCards.length) {
            if (cards.length) onLog(`当前页面所有非免考知识点掌握度均已达到 ${MASTERY_THRESHOLD}% 以上。`, 'success');
            return { entered: false, reason: 'all-passed' };
        }
        if (blocker) {
            onLog(`发现 ${lowCards.length} 个低于 ${MASTERY_THRESHOLD}% 的知识点，自动提升已跳过（${blocker}）。`, 'info');
            return { entered: false, reason: 'blocked' };
        }
        const state = loadMasteryState(store, now());
        const target = lowCards
            .filter(card => canImproveCard(state.records, card))
            .sort((a, b) => (state.records[a.key]?.count || 0) - (state.records[b.key]?.count || 0))[0];
        if (!target || !target.button) {
            const names = lowCards.slice(0, 4).map(c => `${c.name}(${c.mastery}%)`).join('、');
            onLog(`仍有 ${lowCards.length} 个知识点低于 ${MASTERY_THRESHOLD}%（${names}），重复练习无提升已自动停止。`, 'warning');
            return { entered: false, reason: 'no-gain' };
        }
        const prevCount = state.records[target.key]?.count || 0;
        state.records[target.key] = { count: prevCount + 1, before: target.mastery, at: now() };
        state.active = {
            kind: 'smart',
            userId: userId(),
            knowledgeId: target.key,
            name: target.name,
            returnUrl: window.location.href,
            startedAt: now(),
        };
        saveMasteryState(store, state, now());
        onLog(`知识点「${target.name}」掌握度 ${target.mastery}% < ${MASTERY_THRESHOLD}%，开始第 ${prevCount + 1}/${MAX_ATTEMPTS} 次自动提升…`, 'info');
        try { target.button.click(); } catch (_) {}
        return { entered: true, target };
    }

    async function handleResultReturn(signal) {
        const blocker = getImproveBlocker(settings);
        if (blocker) return false;
        const state = loadMasteryState(store, now());
        const returnUrl = getMasteryReturnUrl(window.location.href, state.active, userId(), now());
        if (!returnUrl) return false;
        const pct = parsePercent(document.querySelector('.charts-label-rate, [class*="mastery-rate"]')?.textContent || '');
        state.active = null;
        saveMasteryState(store, state, now());
        onLog(`掌握度练习已提交${pct !== null ? `（当前 ${pct}%）` : ''}，3 秒后返回掌握度中心继续…`, 'success');
        await wait(3000, signal);
        if (signal?.aborted) return false;
        window.location.replace(returnUrl);
        return true;
    }

    function recordPracticeEntry(href) {
        const task = createMasteryReturnTask(href, userId(), now());
        if (!task) return null;
        if (getImproveBlocker(settings)) return task;
        const state = loadMasteryState(store, now());
        state.active = task;
        saveMasteryState(store, state, now());
        return task;
    }

    return {
        isMasteryCenter: () => isMasteryCenterUrl(window.location.href),
        isMasteryResult: () => isMasteryResultUrl(window.location.href),
        isMasteryPractice: () => isMasteryPracticeUrl(window.location.href, loadMasteryState(store, now()).active, now()),
        recordPracticeEntry,
        rewindToFirstQuestion,
        triggerLastQuestionSave,
        trySubmitMastery,
        pickAndEnterNextCard,
        handleResultReturn,
    };
}

module.exports = {
    MASTERY_STORAGE_KEY,
    MASTERY_THRESHOLD,
    MAX_ATTEMPTS,
    getZhsUserId,
    parsePercent,
    isMasteryCenterUrl,
    isMasteryResultUrl,
    isMasteryPracticeUrl,
    createMasteryReturnTask,
    getMasteryReturnUrl,
    getImproveBlocker,
    loadMasteryState,
    saveMasteryState,
    canImproveCard,
    readMasteryCards,
    createMasteryController,
};
