'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { launchBrowser } = require('./helpers/browser.cjs');
const { bundle } = require('../scripts/build.cjs');
const { isSupportedSite } = require('../src/core/routes');
const { matchExternalPlatform, listExternalPlatforms } = require('../src/platform/registry');
const { classifyMooc163 } = require('../src/platform/mooc163');
const { classifyUnipus } = require('../src/platform/unipus');
const { classifyYuketang } = require('../src/platform/yuketang');
const { classifyZhihuishu } = require('../src/platform/zhihuishu');
const { createCourseRunner } = require('../src/platform/course-engine');
const { createSettings } = require('../src/core/settings');

test('Wave 5 adds 13 continuing education platform specs with strict whitelist and route classification', () => {
    const cases = [
        ['https://www.zjooc.cn/ucenter/student/course/study/123', 'zjooc', 'study'],
        ['https://www.zjooc.cn/ucenter/student/exam/123', 'zjooc', 'quiz'],
        ['https://hlbe.chinahrt.cn/onlineVideo.asp?id=1', 'chinahrt', 'study'],
        ['https://hlbe.chinahrt.cn/exam.asp?id=1', 'chinahrt', 'quiz'],
        ['https://web.scgb.gov.cn/#/course?id=10', 'scgb', 'study'],
        ['https://web.scgb.gov.cn/h5/evaluation?id=10', 'scgb', 'quiz'],
        ['https://hubeizj.chinamde.cn/play?id=1', 'hubeizj', 'study'],
        ['https://hbzjcs.chinamde.net.cn/me/exams', 'hubeizj', 'quiz'],
        ['https://px.smjyxy.cn/course/101', 'smjyxy', 'study'],
        ['https://px.smjyxy.cn/exam/101', 'smjyxy', 'quiz'],
        ['https://cjyw.hdu.edu.cn/course/1', 'hdu', 'study'],
        ['https://lmshzdz.sccchina.net/venus/activity/1', 'hdu', 'study'],
        ['https://cjm.ludong.tv/student/videolearning.html', 'ludong', 'study'],
        ['https://cjlzu.sccchina.net/course/play/1', 'sccchina', 'study'],
        ['https://examtx.chinaedu.net/oxer/exam/1', 'sccchina', 'quiz'],
        ['https://cjmanagerjxjy.sdfmu.edu.cn/study/1', 'sccchina', 'study'],
        ['https://www.zhichenghz.com/exam/1', 'sccchina', 'quiz'],
        ['https://www.xiaoxiangedu.com/course/123', 'xiaoxiang', 'study'],
        ['https://www.xiaoxiangedu.com/exam/answer/123', 'xiaoxiang', 'quiz'],
        ['https://www.learnin.com.cn/#/user/student/course/1/learn/2', 'learnin', 'study'],
        ['https://www.icce.shu.edu.cn/study/index', 'learnin', 'study'],
        ['https://www.smartirsecurity.com/study/index', 'smartir', 'study'],
        ['https://www.smartirsecurity.com/practice/1', 'smartir', 'quiz'],
        ['https://yxb4student.yxbyun.com/#/course/1', 'yxb', 'study'],
        ['https://yxb4student.yxbyun.com/#/exam/1', 'yxb', 'quiz'],
        ['https://rsyp.12333k.cn/#/train-detail-course?id=1', 'rsyp', 'study'],
        ['https://rsyp.12333k.cn/#/train-exam?id=1', 'rsyp', 'quiz'],
    ];
    for (const [url, expectedId, expectedMode] of cases) {
        assert.equal(isSupportedSite(url), true, 'isSupportedSite: ' + url);
        const matched = matchExternalPlatform(url);
        assert.ok(matched, 'matchExternalPlatform: ' + url);
        assert.equal(matched.id, expectedId, url);
        assert.equal(matched.mode, expectedMode, url);
    }
    assert.ok(listExternalPlatforms().length >= 35);
});

test('Mainstream platform route upgrades cover MOOC /mooc/learn, Unipus 5.0/AI, Yuketang PPT/exam, and Zhihuishu new domains', () => {
    assert.equal(classifyMooc163('https://www.icourse163.org/mooc/learn/HDU-123/content/456?tid=1'), 'study');
    assert.equal(classifyUnipus('https://uai.unipus.cn/app/cmgt/resource-detail/123'), 'study');
    assert.equal(classifyUnipus('https://ucloud.unipus.cn/reader/unit1'), 'study');
    assert.equal(classifyUnipus('https://ipub.unipus.cn/courseware/101'), 'study');
    assert.equal(classifyYuketang('https://pro.yuketang.cn/v2/web/ppt/123'), 'study');
    assert.equal(classifyYuketang('https://changjiang.yuketang.cn/pro/lms/123/exam/456'), 'quiz');
    assert.equal(classifyZhihuishu('https://courseresource.zhihuishu.com/courseVideo/index?id=1'), 'study');
    assert.equal(classifyZhihuishu('https://lc.zhihuishu.com/live/vod_room.html?id=1'), 'study');
    assert.equal(classifyZhihuishu('https://studentexambaseh5.zhihuishu.com/ReviewTestOrExam?id=1'), 'exam');
});

test('Chaoxing insertbbs discussion task respects discussTaskWait toggle (skip vs wait until confirmed)', async () => {
    const runScenario = async discussTaskWait => {
        const values = new Map([['discussTaskWait', discussTaskWait]]);
        const settings = createSettings({ read: (k, f) => (values.has(k) ? values.get(k) : f), write: (k, v) => values.set(k, v) });
        const events = [];
        let cardReads = 0;
        const catalogHtml = '<div id="cur10" class="posCatalog_select"><span class="posCatalog_name">第一章</span><span class="jobUnfinishCount">1</span></div>';
        const runner = createCourseRunner({
            context: { origin: 'https://mooc1.chaoxing.com', courseId: '1', classId: '2', cpi: '3', uid: '4', courseName: '思政课' },
            settings,
            emit: ev => events.push(ev),
            wait: async () => {},
            transport: {
                request: async ({ url }) => {
                    if (url.includes('studentstudycourselist')) return { status: 200, responseText: catalogHtml };
                    if (url.includes('/knowledge/cards')) {
                        const u = new URL(url);
                        if (u.searchParams.get('num') === '1') return { status: 200, responseText: 'var mArg = $mArg;' };
                        cardReads++;
                        const passed = discussTaskWait && cardReads >= 2;
                        const mArg = {
                            defaults: { userid: '4', clazzId: '2', courseid: '1' },
                            attachments: [{ type: 'bbs', job: true, jobid: 'bbs-1', isPassed: passed, property: { module: 'insertbbs', title: '章节讨论话题' } }],
                        };
                        return { status: 200, responseText: 'var mArg = ' + JSON.stringify(mArg) + ';' };
                    }
                    return { status: 200, responseText: '{}' };
                },
            },
        });
        const summary = await runner.run();
        return { summary, events };
    };

    const skippedRun = await runScenario(false);
    assert.equal(skippedRun.summary.skipped, 1);
    assert.equal(skippedRun.summary.confirmed, 0);
    assert.ok(skippedRun.events.some(e => e.type === 'log' && /讨论\/话题任务.*跳过继续/.test(e.message)));

    const waitedRun = await runScenario(true);
    assert.equal(waitedRun.summary.confirmed, 1);
    assert.ok(waitedRun.events.some(e => e.type === 'attention' && e.kind === 'discuss'));
});

let browser;
before(async () => { browser = await launchBrowser(chromium); });
after(async () => { await browser?.close(); });

test('Browser checks: MOOC /mooc/learn doc pagination, Unipus subtitle context, Yuketang PPT quiz, and navigation composite readiness', async t => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(6000);
    t.after(() => page.close());
    await page.route('**/*', route => route.fulfill({ contentType: 'text/html; charset=utf-8', body: '<!doctype html><html><body></body></html>' }));
    await page.goto('https://www.icourse163.org/mooc/learn/HDU-1/content/2');
    await page.addScriptTag({ content: bundle({ testing: true, compact: true }) });

    const checks = await page.evaluate(async () => {
        const { findMoocLearnNext, createMooc163Adapter } = testLoad('platform/mooc163');
        const { extractUnipusContext } = testLoad('platform/unipus');
        const { createYuketangAdapter } = testLoad('platform/yuketang');
        const { questionFingerprint } = testLoad('questions/navigation');

        // 1. MOOC /mooc/learn tab navigation + judge option completion
        document.body.innerHTML = `
            <div class="learn-unit-tabs-scroll">
                <button role="tab" aria-selected="true">视频</button>
                <button role="tab" id="tab2">课件</button>
            </div>
            <div class="u-questionItem">
                <div class="j-qacate">判断题</div>
                <div class="j-title">HTTP 是无状态协议吗？</div>
            </div>
        `;
        let tab2Clicked = false;
        document.getElementById('tab2').addEventListener('click', () => { tab2Clicked = true; });
        const nextFn = findMoocLearnNext(document);
        nextFn?.();

        const mooc = createMooc163Adapter({ document, window });
        const moocQs = mooc.createQuiz().read(document);

        // 2. Unipus subtitle & direction context
        document.body.innerHTML = `
            <div class="direction">Listen carefully and answer.</div>
            <div class="glossary-item">ubiquitous</div>
            <div class="vtt-cue">Welcome to campus English.</div>
        `;
        const unipusCtx = extractUnipusContext(document);

        // 3. Yuketang PPT quiz profile
        document.body.innerHTML = `
            <div class="ppt-problem">
                <span class="item-type">单选题</span>
                <div class="problem-body">以下哪项是雨课堂 PPT 习题？</div>
                <ul class="ppt-opts problem-options">
                    <li><span class="option-text">A. 选项一</span></li>
                    <li><span class="option-text">B. 选项二</span></li>
                </ul>
            </div>
        `;
        const ykt = createYuketangAdapter({ document, window });
        const yktQs = ykt.createQuiz().read(document);

        // 4. Navigation option-ID fingerprint distinction
        const fp1 = questionFingerprint([{ id: '1', title: '同题干', type: 'single', options: ['对', '错'], choices: [{ input: { id: 'opt-101' } }], fields: [], subQuestions: [] }]);
        const fp2 = questionFingerprint([{ id: '1', title: '同题干', type: 'single', options: ['对', '错'], choices: [{ input: { id: 'opt-202' } }], fields: [], subQuestions: [] }]);

        return {
            tab2Clicked,
            moocJudgeOptions: moocQs[0]?.options || [],
            unipusCtx,
            yktCount: yktQs.length,
            yktTitle: yktQs[0]?.title || '',
            fpDistinct: fp1 !== fp2,
        };
    });

    assert.equal(checks.tab2Clicked, true);
    assert.deepEqual(checks.moocJudgeOptions, ['正确', '错误']);
    assert.match(checks.unipusCtx, /题目要求：Listen carefully/);
    assert.match(checks.unipusCtx, /ubiquitous/);
    assert.match(checks.unipusCtx, /Welcome to campus English/);
    assert.equal(checks.yktCount, 1);
    assert.match(checks.yktTitle, /雨课堂 PPT 习题/);
    assert.equal(checks.fpDistinct, true);
});
