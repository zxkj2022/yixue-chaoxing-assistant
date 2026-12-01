'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { matchAnswer, normalizeType, splitFillAnswer } = require('../src/questions/matcher');
const { createAnswerCache } = require('../src/core/answer-cache');
const { createStudyTimeTracker, isCourseEnded } = require('../src/core/keep-alive');

test('single-blank fill answers preserve # characters like #include and C#', () => {
    assert.deepEqual(splitFillAnswer('#include <stdio.h>', 1), ['#include <stdio.h>']);
    assert.deepEqual(splitFillAnswer('C#语言', 1), ['C#语言']);
    const q1 = { type: 'fill', fields: [{}] };
    assert.deepEqual(matchAnswer(q1, '#include <stdio.h>'), { matched: true, indices: [], values: ['#include <stdio.h>'] });
    assert.deepEqual(matchAnswer(q1, 'C#语言'), { matched: true, indices: [], values: ['C#语言'] });
    const q2 = { type: 'fill', fields: [{}, {}] };
    assert.deepEqual(matchAnswer(q2, 'C####Java'), { matched: true, indices: [], values: ['C#', 'Java'] });
});

test('extended question types (4-7 subjective, 8-10 fill, 11 matching, 14 cloze, 15 reading) normalize and match cleanly', () => {
    for (const code of ['4', '5', '6', '7', '简答题', '名词解释', '论述题', '计算题']) {
        assert.equal(normalizeType(code), 'answer');
    }
    for (const code of ['8', '9', '10']) assert.equal(normalizeType(code), 'fill');
    assert.equal(normalizeType('11'), 'matching');
    assert.equal(normalizeType('14'), 'cloze');
    assert.equal(normalizeType('15'), 'reading');

    const subj = { type: 'answer', fields: [{}] };
    assert.deepEqual(matchAnswer(subj, '这是简答题标准参考答案'), { matched: true, indices: [], values: ['这是简答题标准参考答案'] });

    const matchQ = { type: 'matching', matchingBoxes: [{}, {}, {}] };
    assert.deepEqual(matchAnswer(matchQ, 'A###C###B'), { matched: true, indices: [], values: ['A', 'C', 'B'] });

    const clozeQ = { type: 'cloze', subQuestions: [{}, {}, {}] };
    assert.deepEqual(matchAnswer(clozeQ, 'ABD'), { matched: true, indices: [], values: ['A', 'B', 'D'] });
});

test('local 200-entry answer cache reuses text answers only and filters by time window', () => {
    const map = new Map();
    let clock = new Date(2026, 10, 10, 12, 0, 0).getTime();
    const store = { read: (k, f) => map.has(k) ? map.get(k) : f, write: (k, v) => map.set(k, v) };
    const cache = createAnswerCache({ store, now: () => clock });
    cache.save({ title: '水的化学式', options: ['H2O', 'CO2'], type: 'single', answer: 'H2O', answer_format: 'text', analysis: '基础化学' });
    cache.save({ title: '字母题', options: ['甲', '乙'], type: 'single', answer: 'A', answer_format: 'letters' });
    assert.equal(cache.lookup({ title: '水的化学式', options: ['CO2', 'H2O'], type: 'single' })?.answer, 'H2O');
    assert.equal(cache.lookup({ title: '字母题', options: ['甲', '乙'], type: 'single' }), null);
    assert.equal(cache.list({ filter: 'today' }).length, 2);
    clock += 24 * 60 * 60 * 1000;
    assert.equal(cache.list({ filter: 'today' }).length, 0);
    assert.equal(cache.list({ filter: 'yesterday' }).length, 2);
    cache.clear();
    assert.equal(cache.list().length, 0);
});

test('daily study time tracker, course-ended detector, and default settings behave accurately', () => {
    const map = new Map();
    const store = { read: (k, f) => map.has(k) ? map.get(k) : f, write: (k, v) => map.set(k, v) };
    const tracker = createStudyTimeTracker({ store, uid: '12345', courseId: '99' });
    tracker.record(1080);
    assert.equal(tracker.status(18).overLimit, true);
    assert.equal(isCourseEnded('提示：本课程已结课，无法继续学习'), true);
    assert.equal(isCourseEnded('正常进行中的课程'), false);
    const { defaults } = require('../src/core/settings');
    assert.equal(defaults.bgAudioKeepAlive, true);
    assert.equal('forcePlayrate' in defaults, false);
    assert.equal(defaults.localDaemonEnabled, false);

    const { createBackgroundKeepAlive } = require('../src/core/keep-alive');
    const listeners = new Map();
    const fakeDoc = {
        title: '\uFFFD\uFFFD\uFFFD\uFFFD',
        hidden: false,
        addEventListener: (e, fn) => listeners.set(e, fn),
        removeEventListener: e => listeners.delete(e),
    };
    const ka = createBackgroundKeepAlive({ document: fakeDoc, window: {} });
    ka.update({ enabled: true, running: true });
    assert.equal(fakeDoc.title, '易搜运行中');
    ka.update({ running: false });
    assert.equal(fakeDoc.title, '易搜运行中');
    ka.destroy();
});
