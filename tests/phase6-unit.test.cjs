'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');

const { normalizeSignedText, narrowCandidates, matchAnswer } = require('../src/questions/matcher');
const { clampMiniPosition, dockMiniPosition, computePopoverPosition } = require('../src/ui/mini-dock');
const {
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
    canImproveCard,
    createMasteryController,
} = require('../src/platform/zhihuishu-mastery');
const { classifyZhihuishu } = require('../src/platform/zhihuishu');
const { classifyYuketang, isYktExamOrigin, isYktParentOrigin } = require('../src/platform/yuketang');
const {
    readIcveCookie,
    resolveIcveCellKind,
    isIcveNodeLocked,
    flattenIcveCells,
    pickNextIcveCell,
    createIcveApiNavigator,
} = require('../src/platform/icve');
const { createSettings } = require('../src/core/settings');

function createMemoryStore(initial = {}) {
    const map = new Map(Object.entries(initial));
    return {
        read(key, fallback = null) { return map.has(key) ? map.get(key) : fallback; },
        write(key, value) { map.set(key, value); },
        remove(key) { map.delete(key); },
    };
}

test('normalizeSignedText and narrowCandidates distinguish +/- signs, Unicode minus, and case', () => {
    assert.equal(normalizeSignedText(' −0.5 '), '-0.5');
    assert.equal(normalizeSignedText('＋5'), '+5');
    assert.equal(normalizeSignedText('—12.3'), '-12.3');

    const signedOpts = ['+5', '-5', '0'];
    const matchMinus = matchAnswer({ type: 'single', options: signedOpts }, '−5');
    assert.equal(matchMinus.matched, true);
    assert.deepEqual(matchMinus.indices, [1]);

    const matchPlus = matchAnswer({ type: 'single', options: signedOpts }, '＋5');
    assert.equal(matchPlus.matched, true);
    assert.deepEqual(matchPlus.indices, [0]);

    const chemOpts = ['CO', 'Co'];
    assert.deepEqual(narrowCandidates('Co', [0, 1], chemOpts), [1]);
    assert.deepEqual(narrowCandidates('CO', [0, 1], chemOpts), [0]);
    const matchChem = matchAnswer({ type: 'single', options: chemOpts }, 'Co');
    assert.equal(matchChem.matched, true);
    assert.deepEqual(matchChem.indices, [1]);
});

test('mini-dock geometry clamps, snaps to nearest edge, and keeps popover inside viewport', () => {
    const vp = { width: 1280, height: 800 };
    assert.deepEqual(clampMiniPosition({ x: -100, y: 9999 }, vp), { x: 10, y: 734 });
    assert.equal(dockMiniPosition({ x: 30, y: 400 }, vp).edge, 'left');
    assert.equal(dockMiniPosition({ x: 1200, y: 400 }, vp).edge, 'right');
    assert.equal(dockMiniPosition({ x: 600, y: 20 }, vp).edge, 'top');
    assert.equal(dockMiniPosition({ x: 600, y: 760 }, vp).edge, 'bottom');
    assert.equal(dockMiniPosition({ x: 600, y: 400 }, vp, 'left').x, 10);

    for (const pos of [
        dockMiniPosition({ x: 10, y: 10 }, vp, 'left'),
        dockMiniPosition({ x: 1214, y: 734 }, vp, 'right'),
        dockMiniPosition({ x: 600, y: 10 }, vp, 'top'),
        dockMiniPosition({ x: 600, y: 734 }, vp, 'bottom'),
    ]) {
        const pop = computePopoverPosition(pos, vp);
        assert.ok(pop.left >= 8 && pop.left + 244 <= vp.width - 8);
        assert.ok(pop.top >= 8 && pop.top + 178 <= vp.height - 8);
    }
});

test('zhihuishu mastery URL guards separate mastery practice from regular exams and enforce loop termination', () => {
    assert.equal(getZhsUserId('foo=1; CASLOGC=' + encodeURIComponent(JSON.stringify({ userId: 4201 }))), '4201');
    assert.equal(parsePercent('当前掌握度 72.5%'), 72.5);
    assert.equal(parsePercent('暂无数据'), null);

    assert.equal(isMasteryCenterUrl('https://studywisdomh5.zhihuishu.com/study/mastery?recruitAndCourseId=abc'), true);
    assert.equal(isMasteryCenterUrl('https://ai-smart-course-student-pro.zhihuishu.com/masteryHistory/123'), true);
    assert.equal(isMasteryResultUrl('https://studywisdomh5.zhihuishu.com/pointOfMastery/c/r/k1/id9/0'), true);
    assert.equal(classifyZhihuishu('https://studywisdomh5.zhihuishu.com/pointOfMastery/c/r/k1/id9/0'), 'study');
    assert.equal(classifyZhihuishu('https://wenda.zhihuishu.com/stu/courseInfo/studyResource'), 'entry');

    const masteryExamUrl = 'https://studywisdomh5.zhihuishu.com/exam?recruitAndCourseId=rc1&knowledgeId=k1&idStr=id9';
    const regularExamUrl = 'https://studywisdomh5.zhihuishu.com/exam?examId=999';
    const task = createMasteryReturnTask(masteryExamUrl, '4201', 1000);
    assert.ok(task && task.knowledgeId === 'k1' && task.idStr === 'id9');
    assert.equal(createMasteryReturnTask(regularExamUrl, '4201', 1000), null);
    assert.equal(isMasteryPracticeUrl(masteryExamUrl, null, 1000), true);
    assert.equal(isMasteryPracticeUrl(regularExamUrl, null, 1000), false);

    assert.equal(
        getMasteryReturnUrl('https://studywisdomh5.zhihuishu.com/pointOfMastery/a/b/k1/id9/1', task, '4201', 2000),
        'https://studywisdomh5.zhihuishu.com/study/mastery?recruitAndCourseId=rc1',
    );
    // Wrong userId or wrong knowledgeId must be rejected
    assert.equal(getMasteryReturnUrl('https://studywisdomh5.zhihuishu.com/pointOfMastery/a/b/k1/id9/1', task, '9999', 2000), null);
    assert.equal(getMasteryReturnUrl('https://studywisdomh5.zhihuishu.com/pointOfMastery/a/b/OTHER/id9/1', task, '4201', 2000), null);

    // Loop termination: exempt / >=80% / no gain / max attempts
    assert.equal(canImproveCard({}, { key: 'c:1', mastery: 60, exempt: true }), false);
    assert.equal(canImproveCard({}, { key: 'c:1', mastery: MASTERY_THRESHOLD, exempt: false }), false);
    assert.equal(canImproveCard({}, { key: 'c:1', mastery: 60, exempt: false }), true);
    assert.equal(canImproveCard({ 'c:1': { count: 1, before: 60, at: 1000 } }, { key: 'c:1', mastery: 60, exempt: false }), false);
    assert.equal(canImproveCard({ 'c:1': { count: 1, before: 60, at: 1000 } }, { key: 'c:1', mastery: 72, exempt: false }), true);
    assert.equal(canImproveCard({ 'c:1': { count: MAX_ATTEMPTS, before: 60, at: 1000 } }, { key: 'c:1', mastery: 75, exempt: false }), false);
});

test('trySubmitMastery enforces all 4 safety gates and triggers last-question save before submitting', async () => {
    const store = createMemoryStore();
    const settings = createSettings(store);
    settings.set('autoMastery', true);
    settings.set('autoSubmit', true);
    settings.set('vgqtlv', 85);

    assert.equal(getImproveBlocker(settings), '');
    settings.set('assistAnswer', false);
    assert.match(getImproveBlocker(settings), /答题助手已关闭/);
    settings.set('assistAnswer', true);

    const events = [];
    const createMockDoc = ({ unanswered = 0, navOnSubmit = true } = {}) => {
        const win = { location: { href: 'https://studywisdomh5.zhihuishu.com/exam?recruitAndCourseId=rc1&knowledgeId=k1&idStr=id9' } };
        const sheetNodes = [
            { className: 'el-tree-node__content is-done' },
            { className: unanswered > 0 ? 'el-tree-node__content' : 'el-tree-node__content is-done' },
        ];
        const prevBtn = { className: 'pre-topic', click() { events.push('prev'); } };
        const confirmBtn = { textContent: '确定', click() { events.push('confirm'); if (navOnSubmit) win.location.href = 'https://studywisdomh5.zhihuishu.com/pointOfMastery/a/b/k1/id9/0'; } };
        const submitBtn = { disabled: false, click() { events.push('submit'); } };
        const doc = {
            cookie: '',
            defaultView: win,
            querySelector(sel) {
                if (sel.includes('.pre-topic')) return prevBtn;
                if (sel.includes('.reviewDone')) return submitBtn;
                if (sel.includes('.letterSortNum')) return { textContent: '2' };
                return null;
            },
            querySelectorAll(sel) {
                if (sel.includes('.sheet-box')) return sheetNodes;
                if (sel.includes('.el-message-box__btns')) return [confirmBtn];
                return [];
            },
        };
        return { doc, win };
    };

    const { doc, win } = createMockDoc();
    const ctrl = createMasteryController({ document: doc, window: win, store, settings, wait: async () => {} });

    // Gate 1: regular exam (isMastery=false) MUST NEVER submit
    assert.deepEqual(await ctrl.trySubmitMastery({ isMastery: false, accuracy: 100 }), { submitted: false, reason: 'not-mastery' });
    // Gate 2: autoSubmit off
    settings.set('autoSubmit', false);
    assert.deepEqual(await ctrl.trySubmitMastery({ isMastery: true, accuracy: 100 }), { submitted: false, reason: 'auto-submit-off' });
    settings.set('autoSubmit', true);
    // Gate 3: accuracy below threshold
    assert.deepEqual(await ctrl.trySubmitMastery({ isMastery: true, accuracy: 70 }), { submitted: false, reason: 'low-accuracy' });
    // Gate 4: unanswered questions > 0
    const { doc: docUnans, win: winUnans } = createMockDoc({ unanswered: 1 });
    const ctrlUnans = createMasteryController({ document: docUnans, window: winUnans, store, settings, wait: async () => {} });
    assert.deepEqual(await ctrlUnans.trySubmitMastery({ isMastery: true, accuracy: 100 }), { submitted: false, reason: 'unanswered' });
    assert.deepEqual(events, []);

    // All 4 gates pass: prev (last-question save) -> submit -> confirm
    const res = await ctrl.trySubmitMastery({ isMastery: true, accuracy: 100 });
    assert.deepEqual(res, { submitted: true, reason: 'submitted' });
    assert.deepEqual(events, ['prev', 'submit', 'confirm']);
});

test('yuketang cross-origin exam classifier and origin allowlist work accurately', () => {
    assert.equal(isYktExamOrigin('https://examination.xuetangx.com/exam/123'), true);
    assert.equal(isYktExamOrigin('https://changjiang-exam.yuketang.cn/exam/456'), true);
    assert.equal(isYktExamOrigin('https://evil.example.com/exam/123'), false);
    assert.equal(isYktParentOrigin('https://changjiang.yuketang.cn'), true);
    assert.equal(isYktParentOrigin('https://www.yuketang.cn'), true);
    assert.equal(isYktParentOrigin('https://yuketang.cn.evil.com'), false);

    assert.equal(classifyYuketang('https://examination.xuetangx.com/exam/123'), '');
    assert.equal(classifyYuketang('https://changjiang-exam.yuketang.cn/exam/456'), 'quiz');
    assert.equal(classifyYuketang('https://examination.xuetangx.com/home'), '');
});

test('icve helpers and API navigator flatten trees, skip locked/exam cells, and resolve AI & SPOC directories', async () => {
    assert.equal(readIcveCookie('a=1; admin-token=tok%20123; b=2', 'admin-token'), 'tok 123');
    assert.equal(resolveIcveCellKind('视频'), 'media');
    assert.equal(resolveIcveCellKind('ppt'), 'doc');
    assert.equal(resolveIcveCellKind('测验'), 'exam');
    assert.equal(resolveIcveCellKind('父节点'), 'folder');

    const now = Date.parse('2027-01-02T00:00:00Z');
    assert.equal(isIcveNodeLocked({ controlType: 2, fixedPublishTime: '2027-02-01T00:00:00Z' }, now), true);
    assert.equal(isIcveNodeLocked({ controlType: 2, fixedPublishTime: '2026-12-01T00:00:00Z' }, now), false);

    const flat = flattenIcveCells([
        { id: 'c2', name: '第二讲', fileType: '视频', sort: 2 },
        { id: 'c1', name: '第一讲', fileType: 'ppt', sort: 1 },
        { id: 'c3', name: '章节测验', fileType: '测验', sort: 3 },
        { id: 'c4', name: '未来解锁', fileType: '视频', sort: 4, controlType: 2, fixedPublishTime: '2099-01-01T00:00:00Z' },
    ], { chapterId: 'ch1', sorted: true, isDone: n => n.id === 'c1' });
    assert.deepEqual(flat.map(c => ({ id: c.id, kind: c.kind, done: c.done })), [
        { id: 'c1', kind: 'doc', done: true },
        { id: 'c2', kind: 'media', done: false },
    ]);
    assert.equal(pickNextIcveCell(flat, 'c1')?.id, 'c2');
    assert.equal(pickNextIcveCell(flat, 'c2', { visited: new Set(['c2']) }), null);

    // AI ICVE API navigator
    const assigned = [];
    const aiNav = createIcveApiNavigator({
        document: { cookie: 'admin-token=ai-tok', querySelector: () => null, getElementById: () => null },
        window: {
            location: {
                hostname: 'ai.icve.com.cn',
                pathname: '/excellent-study/courseA/infoB',
                search: '?reid=cell1',
                assign: url => assigned.push(url),
            },
        },
        fetchJson: async (url, token) => {
            assert.equal(token, 'ai-tok');
            if (url.includes('getStudentDesignList')) return [{ id: 'ch1' }];
            if (url.includes('completed/courseware')) return ['cell1'];
            if (url.includes('getCellList')) return [
                { id: 'cell1', name: '已学视频', fileType: '视频', sort: 1 },
                { id: 'cell2', name: '未学文档', fileType: 'pdf', sort: 2 },
            ];
            return [];
        },
    });
    const aiCells = await aiNav.ensureCells();
    assert.equal(aiCells.length, 2);
    const nextAction = aiNav.findNextAction();
    assert.equal(typeof nextAction, 'function');
    nextAction();
    assert.ok(assigned[0].includes('reid=cell2'));

    // SPOC ICVE API navigator
    const preNextCalls = [];
    const spocNav = createIcveApiNavigator({
        document: {
            cookie: 'Token=spoc-tok',
            querySelectorAll: () => [{ __vue__: { preNext: raw => preNextCalls.push(raw), nextCourseWare: () => {} } }],
        },
        window: {
            location: {
                hostname: 'zjy2.icve.com.cn',
                pathname: '/study/v2/coursePreview/spoccourseIndex/courseware',
                search: '?id=s1&classId=cls1&courseId=cid1&courseInfoId=ciid1',
                assign: () => {},
            },
            sessionStorage: { getItem: () => null },
            localStorage: { setItem: () => {} },
        },
        fetchJson: async (url, token) => {
            assert.equal(token, 'spoc-tok');
            if (url.includes('level=1')) return [{ id: 'p1', fileType: '父节点' }];
            if (url.includes('level=2')) return [
                { id: 's1', name: '已完成', fileType: '视频', speed: 100 },
                { id: 's2', name: '待学', fileType: '文档', speed: 20 },
            ];
            return [];
        },
    });
    const spocCells = await spocNav.ensureCells();
    assert.deepEqual(spocCells.map(c => c.id), ['s1', 's2']);
    const spocNext = spocNav.findNextAction();
    assert.equal(typeof spocNext, 'function');
    spocNext();
    assert.equal(preNextCalls.length, 1);
    assert.equal(preNextCalls[0].id, 's2');
});
