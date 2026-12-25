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

test('extended question types (4-7 subjective, 8-10 fill, 11 matching, 14 cloze, 15 reading, 2026-12-22 aliases) normalize and match cleanly', () => {
    const { cleanScrapedOptions, dedupeDirtyJudgeOptions, extractSubTypeLabel, formatQueryTitle } = require('../src/questions/matcher');
    for (const code of ['4', '5', '6', '7', '简答题', '简答', '问答题', '问答', '名词解释', '论述题', '计算题', '作文题', '分录题', '资料题', '其他题', '其它题', 'short_answer', 'essay', 'subjective', 'qa']) {
        assert.equal(normalizeType(code), 'answer');
    }
    for (const code of ['8', '9', '10', 'blank', 'completion', '填空客观题']) assert.equal(normalizeType(code), 'fill');
    for (const code of ['multi', '不定项', '不定项选择', '不定项选择题']) assert.equal(normalizeType(code), 'multiple');
    for (const code of ['choice', '单选']) assert.equal(normalizeType(code), 'single');
    for (const code of ['truefalse', 'tf', '判断']) assert.equal(normalizeType(code), 'judge');
    // Stems mentioning 资料/其他/作文 without a type marker must not be misclassified as subjective.
    assert.equal(normalizeType('关于资料管理的说法正确的是'), 'unknown');
    assert.equal(normalizeType('以下其他选项中正确的是'), 'unknown');
    assert.equal(normalizeType('11'), 'matching');
    assert.equal(normalizeType('14'), 'cloze');
    assert.equal(normalizeType('15'), 'reading');

    assert.deepEqual(cleanScrapedOptions(['填写答案 段落arial16px点击上传x [媒体]', '上传附件'], 'answer'), []);
    assert.deepEqual(cleanScrapedOptions(['\u200b甲', '填写答案', '段落 arial 16px', '点击上传 x [媒体]', '乙'], 'single'), ['甲', '乙']);
    assert.deepEqual(dedupeDirtyJudgeOptions(['A 对', 'A', 'B 错', 'B'], 'judge'), ['A 对', 'B 错']);
    assert.equal(extractSubTypeLabel('名词解释', '边际效用'), '名词解释');
    assert.equal(extractSubTypeLabel('', '1. (论述题, 10分) 试论...'), '论述题');
    assert.equal(extractSubTypeLabel('不定项选择题', '以下正确的是'), '不定项');
    assert.equal(formatQueryTitle('边际效用递减规律', '名词解释'), '【名词解释】边际效用递减规律');
    assert.equal(formatQueryTitle('【名词解释】边际效用递减规律', '名词解释'), '【名词解释】边际效用递减规律');

    const subj = { type: 'answer', fields: [{}] };
    assert.deepEqual(matchAnswer(subj, '### 第一点\n这是简答题标准参考答案'), { matched: true, indices: [], values: ['### 第一点\n这是简答题标准参考答案'] });

    const matchQ = { type: 'matching', matchingBoxes: [{}, {}, {}] };
    assert.deepEqual(matchAnswer(matchQ, 'A###C###B'), { matched: true, indices: [], values: ['A', 'C', 'B'] });

    const clozeQ = { type: 'cloze', subQuestions: [{}, {}, {}] };
    assert.deepEqual(matchAnswer(clozeQ, 'ABD'), { matched: true, indices: [], values: ['A', 'B', 'D'] });
});

test('local 200-entry answer cache reuses saved text answers only and filters by time window', () => {
    const map = new Map();
    let clock = new Date(2026, 10, 10, 12, 0, 0).getTime();
    const store = { read: (k, f) => map.has(k) ? map.get(k) : f, write: (k, v) => map.set(k, v) };
    const cache = createAnswerCache({ store, now: () => clock });
    cache.save({ title: '水的化学式', options: ['H2O', 'CO2'], type: 'single', answer: 'H2O', answer_format: 'text', analysis: '基础化学', saved: true });
    cache.save({ title: '未保存答案', options: ['甲', '乙'], type: 'single', answer: '甲', answer_format: 'text', saved: false });
    cache.save({ title: '字母题', options: ['甲', '乙'], type: 'single', answer: 'A', answer_format: 'letters' });
    assert.equal(cache.lookup({ title: '水的化学式', options: ['CO2', 'H2O'], type: 'single' })?.answer, 'H2O');
    assert.equal(cache.lookup({ title: '未保存答案', options: ['甲', '乙'], type: 'single' }), null);
    assert.equal(cache.lookup({ title: '字母题', options: ['甲', '乙'], type: 'single' }), null);
    assert.equal(cache.list({ filter: 'today' }).length, 3);
    clock += 24 * 60 * 60 * 1000;
    assert.equal(cache.list({ filter: 'today' }).length, 0);
    assert.equal(cache.list({ filter: 'yesterday' }).length, 3);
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
    assert.equal(fakeDoc.title, '简易学习中');
    ka.update({ running: false });
    assert.equal(fakeDoc.title, '简易学习中');
    ka.destroy();
});

test('local completed-task cache skips already-confirmed tasks on restart except in challenge mode', async () => {
    const { createTaskCache } = require('../src/core/task-cache');
    const { createCourseRunner } = require('../src/platform/course-engine');
    const storeMap = new Map();
    const store = { read: (k, f) => storeMap.has(k) ? storeMap.get(k) : f, write: (k, v) => storeMap.set(k, v) };
    const taskCache = createTaskCache({ store });
    const meta = { uid: '404', courseId: '101', classId: '202', chapterId: '1', taskId: 'video:job-1', type: 'video', name: '演示视频' };
    assert.equal(taskCache.has(meta), false);
    taskCache.mark(meta);
    assert.equal(taskCache.has(meta), true);

    const events = [];
    let videoCalls = 0;
    const runner = createCourseRunner({
        context: { origin: 'https://mooc1.chaoxing.com', courseId: '101', classId: '202', uid: '404' },
        settings: { get: (k, f) => k === 'doVideo' ? true : f },
        emit: event => events.push(event),
        wait: async () => {},
        taskCache,
        transport: {
            request: async details => {
                const url = new URL(details.url);
                if (url.pathname === '/mycourse/studentstudycourselist') {
                    return { status: 200, responseText: '<div id="cur1"><span class="posCatalog_name">第一章</span><span class="jobUnfinishCount">1</span></div>' };
                }
                if (url.pathname === '/knowledge/cards') {
                    return {
                        status: 200,
                        responseText: url.searchParams.get('num') === '0'
                            ? '<script>mArg=' + JSON.stringify({ defaults: {}, attachments: [{ type: 'video', job: true, jobid: 'job-1', property: { name: '演示视频', objectid: 'obj-1' } }] }) + ';</script>'
                            : '<script>mArg=$mArg;</script>',
                    };
                }
                videoCalls++;
                return { status: 200, responseText: '{}' };
            },
        },
    });
    const summary = await runner.run();
    assert.equal(summary.confirmed, 1);
    assert.equal(videoCalls, 0);
    assert.ok(events.some(e => e.type === 'log' && /命中本地已完成缓存，自动跳过/.test(e.message)));
    assert.equal(taskCache.clearCourse({ uid: '404', courseId: '101', classId: '202' }), 1);
    assert.equal(taskCache.has(meta), false);
});
