'use strict';
const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { launchBrowser } = require('./helpers/browser.cjs');
const { isSupportedSite } = require('../src/core/routes');
const { matchExternalPlatform, listExternalPlatforms } = require('../src/platform/registry');
const { parseQingshuContext, buildMultipart, createQingshuAdapter } = require('../src/platform/qingshu');
const { extractLeafChapters, isChapterDone, createChutouAdapter } = require('../src/platform/chutou');
const { DONE_EXAMS_KEY } = require('../src/platform/ouchn');
const metadata = require('../src/metadata.json');
const { bundle } = require('../scripts/build.cjs');

let browser;
before(async () => { browser = await launchBrowser(chromium); });
after(async () => { await browser?.close(); });

test('Wave 3 platforms (Qingshu, Chutou, OUCH) register and obey strict host whitelist', () => {
    const ids = listExternalPlatforms().map(p => p.id);
    assert.ok(ids.includes('qingshu'));
    assert.ok(ids.includes('chutou'));
    assert.ok(ids.includes('ouchn'));
    assert.equal(metadata.connect.includes('*'), false);

    const cases = [
        ['https://degree.qingshuxuetang.com/hnsfdx/Student/Course/CourseStudy?courseId=101&teachPlanId=202&periodId=3', 'qingshu', 'study'],
        ['https://degree.qingshuxuetang.com/hnsfdx/Student/Course/CourseShow?courseId=101', 'qingshu', 'study'],
        ['https://degree.qingshuxuetang.com/hnsfdx/Student/ExercisePaper?quizId=9', 'qingshu', 'quiz'],
        ['https://web2.superchutou.com/#/onlineclass/course/301', 'chutou', 'study'],
        ['https://web2.superchutou.com/#/onlineclass/paper/55', 'chutou', 'quiz'],
        ['https://lms.ouchn.cn/course/88/learning-activity#/1024', 'ouchn', 'study'],
        ['https://lms.ouchn.edu.cn/course/88/exam/909/take-exam', 'ouchn', 'quiz'],
    ];
    for (const [url, id, mode] of cases) {
        assert.equal(isSupportedSite(url), true, url);
        const hit = matchExternalPlatform(url);
        assert.equal(hit?.id, id, url);
        assert.equal(hit?.mode, mode, url);
    }
    assert.equal(isSupportedSite('https://qingshuxuetang.com.evil.example/Student/Course/CourseStudy'), false);
    assert.equal(isSupportedSite('https://superchutou.com.evil.example/#/onlineclass/course/1'), false);
    assert.equal(isSupportedSite('https://ouchn.cn.evil.example/course/88'), false);
});

test('Qingshu adapter runs protocol begin/continue heartbeats and fills DOM quiz questions', async t => {
    const studyUrl = 'https://degree.qingshuxuetang.com/hnsfdx/Student/Course/CourseStudy?courseId=101&teachPlanId=202&periodId=3&nodeId=kcjs_2_1';
    const ctx = parseQingshuContext(studyUrl);
    assert.equal(ctx.apiBase, 'https://degree.qingshuxuetang.com/hnsfdx');
    assert.equal(ctx.courseId, '101');
    assert.equal(ctx.teachPlanId, '202');
    assert.equal(ctx.nodeId, 'kcjs_2_1');
    assert.equal(ctx.isProtocolPage, true);

    const packed = buildMultipart({ recordId: '777', end: 'false', position: '60' });
    assert.match(packed.contentType, /^multipart\/form-data; boundary=----YixueQs/);
    assert.ok(packed.body.includes('name="recordId"\r\n\r\n777'));

    const calls = [];
    const states = [];
    const adapter = createQingshuAdapter({
        window: { location: { href: studyUrl } },
        wait: async () => {},
        emit: ev => { if (ev.type === 'state') states.push(ev.status); },
        fetchApi: async (url, init) => {
            calls.push({ url, method: init.method, headers: init.headers, body: init.body });
            if (url.includes('UploadStudyRecordBegin')) {
                return { status: 200, text: JSON.stringify({ message: 'ok', data: { recordId: 'rec-99' } }) };
            }
            return { status: 200, text: JSON.stringify({ message: 'ok', data: true }) };
        },
    });
    const study = adapter.createStudy({ stepSeconds: 60, totalSeconds: 120, intervalMs: 1 });
    study.start();
    await new Promise(r => setTimeout(r, 30));
    assert.equal(calls.length, 3);
    assert.ok(calls[0].url.includes('/hnsfdx/Student/Course/UploadStudyRecordBegin'));
    assert.equal(JSON.parse(calls[0].body).contentId, 'kcjs_2_1');
    assert.ok(calls[1].url.includes('/hnsfdx/Student/Course/UploadStudyRecordContinue'));
    assert.ok(calls[1].body.includes('name="recordId"\r\n\r\nrec-99'));
    assert.ok(calls[1].body.includes('name="end"\r\n\r\nfalse'));
    assert.ok(calls[2].body.includes('name="end"\r\n\r\ntrue'));
    assert.ok(calls[2].body.includes('name="position"\r\n\r\n120'));
    assert.equal(states.at(-1), 'finished');

    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div class="question-detail-container" id="q1">
                <div class="question-detail-type">单选题</div>
                <div class="question-detail-description">马克思主义哲学的直接理论来源是</div>
                <div class="question-detail-options">
                    <label><input type="radio" name="q1">A.<span class="question-detail-option-desc">德国古典哲学</span></label>
                    <label><input type="radio" name="q1">B.<span class="question-detail-option-desc">古希腊哲学</span></label>
                </div>
            </div>
            <div class="question-detail-container" id="q2">
                <div class="question-detail-type">填空题</div>
                <div class="question-detail-description">实践是检验真理的唯一____</div>
                <input type="text" id="qs-blank">
            </div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const quizRes = await page.evaluate(async () => {
        const { createQingshuAdapter } = window.testLoad('platform/qingshu.js');
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                if (q.title.includes('理论来源')) return { code: 1, data: '德国古典哲学', answer_format: 'text' };
                return { code: 1, data: '标准', answer_format: 'text' };
            },
        };
        const a = createQingshuAdapter({ document, window, unsafeWindow: window, bank });
        const summary = await a.createQuiz().run(document);
        return {
            answered: summary.answered,
            q1Checked: document.querySelector('#q1 input[type="radio"]').checked,
            q2Value: document.getElementById('qs-blank').value,
        };
    });
    assert.equal(quizRes.answered, 2);
    assert.equal(quizRes.q1Checked, true);
    assert.equal(quizRes.q2Value, '标准');
});

test('Chutou adapter flattens chapter tree, skips completed leaves, reports pending leaves, and fills paper quiz', async t => {
    const tree = [
        {
            ID: 1,
            Title: '第一章',
            Children: [
                { ID: 11, Title: '已看-IsLook', CourseWareType_ID: 1, IsLook: 11, Duration: 180 },
                { ID: 12, Title: '已看-进度100', CourseWareType_ID: 1, Progress: 100, Duration: 180 },
                { ID: 13, Title: '待看视频', CourseWareType_ID: 1, Duration: 240, TotalSecond: 30 },
                { ID: 14, Title: '不支持类型', CourseWareType_ID: 99, Duration: 120 },
            ],
        },
    ];
    const leaves = extractLeafChapters(tree);
    assert.deepEqual(leaves.map(l => l.ID), [11, 12, 13]);
    assert.equal(isChapterDone(leaves[0]), true);
    assert.equal(isChapterDone(leaves[1]), true);
    assert.equal(isChapterDone(leaves[2]), false);

    const saved = [];
    const states = [];
    const fakeWin = {
        location: { origin: 'https://web2.superchutou.com', href: 'https://web2.superchutou.com/#/onlineclass/course/301' },
        localStorage: { getItem: key => key === 'user' ? JSON.stringify({ StuID: 88, StuDetail_ID: 99 }) : null },
    };
    const adapter = createChutouAdapter({
        window: fakeWin,
        wait: async () => {},
        emit: ev => { if (ev.type === 'state') states.push(ev.status); },
        fetchApi: async (url, init) => {
            if (url.includes('GetStuSpecialtyCurriculumList')) {
                return { status: 200, text: JSON.stringify({ SuccessResponse: true, Data: { list: [{ Course_ID: 301, Curriculum_ID: 7, CourseChapters: 3, CourseName: '高等数学' }] } }) };
            }
            if (url.includes('GetCourse_ChaptersNodeList')) {
                return { status: 200, text: JSON.stringify({ SuccessResponse: true, Data: tree }) };
            }
            if (url.includes('SaveCourse_Look')) {
                saved.push(JSON.parse(init.body));
                return { status: 200, text: JSON.stringify({ SuccessResponse: true, Data: true }) };
            }
            return { status: 404, text: '{}' };
        },
    });
    const study = adapter.createStudy({ reportGapMs: 0 });
    study.start();
    await new Promise(r => setTimeout(r, 30));
    assert.equal(saved.length, 1);
    assert.equal(saved[0].CourseChapters_ID, 13);
    assert.equal(saved[0].LookTime, 240);
    assert.equal(saved[0].LastWatchPos, 240);
    assert.equal(states.at(-1), 'finished');

    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div class="paper-question" id="ct1">
                <span class="question-type">单选题</span>
                <div class="question-title">极限 lim(x->0) sin(x)/x 等于</div>
                <label class="el-radio"><input type="radio" name="ct1"><span class="el-radio__label">A. 0</span></label>
                <label class="el-radio"><input type="radio" name="ct1"><span class="el-radio__label">B. 1</span></label>
            </div>
            <div class="paper-question" id="ct2">
                <span class="question-type">填空题</span>
                <div class="question-title">导数表示函数的变化____</div>
                <input type="text" id="ct-blank">
            </div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const quizRes = await page.evaluate(async () => {
        const { createChutouAdapter } = window.testLoad('platform/chutou.js');
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                if (q.title.includes('sin(x)/x')) return { code: 1, data: 'B', answer_format: 'text' };
                return { code: 1, data: '率', answer_format: 'text' };
            },
        };
        const a = createChutouAdapter({ document, window, unsafeWindow: window, bank });
        const summary = await a.createQuiz().run(document);
        return {
            answered: summary.answered,
            bChecked: document.querySelectorAll('#ct1 input[type="radio"]')[1].checked,
            blankVal: document.getElementById('ct-blank').value,
        };
    });
    assert.equal(quizRes.answered, 2);
    assert.equal(quizRes.bChecked, true);
    assert.equal(quizRes.blankVal, '率');
});

test('OUCH adapter checks exam notice, fills ouchn-lms quiz, records submitted exams to block repeats, and advances PDF study', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div class="exam-notice"><input type="checkbox" id="notice-chk"></div>
            <ul>
                <li class="subject" id="ou1">
                    <div class="summary-sub-title">单选题</div>
                    <div class="summary-title"><div class="subject-description">中国首都是</div></div>
                    <ul class="subject-options">
                        <li class="option"><input type="radio" name="ou1"><span class="option-content">北京</span></li>
                        <li class="option"><input type="radio" name="ou1"><span class="option-content">上海</span></li>
                    </ul>
                </li>
                <li class="subject" id="ou2">
                    <div class="summary-sub-title">填空题</div>
                    <div class="summary-title"><div class="subject-description">国开形考平台简称</div></div>
                    <div class="subject-body"><textarea id="ou-blank"></textarea></div>
                </li>
            </ul>
            <div class="pdf-viewer" style="height:50px;overflow:auto"><div style="height:200px">PDF content</div></div>
            <button class="pdf-next" id="pdf-next-btn">下一页</button>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async doneKey => {
        const mem = new Map();
        const store = { read: (k, f) => (mem.has(k) ? mem.get(k) : f), write: (k, v) => mem.set(k, v) };
        let pdfClicks = 0;
        document.getElementById('pdf-next-btn').addEventListener('click', () => { pdfClicks++; });
        const { createOuchnAdapter } = window.testLoad('platform/ouchn.js');
        const fakeWin = new Proxy(window, {
            get(target, prop) {
                if (prop === 'location') return { href: 'https://lms.ouchn.cn/course/88/exam/909/take-exam' };
                const val = target[prop];
                return typeof val === 'function' ? val.bind(target) : val;
            },
        });
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                if (q.title.includes('中国首都')) return { code: 1, data: '北京', answer_format: 'text' };
                return { code: 1, data: 'LMS', answer_format: 'text' };
            },
        };
        const adapter = createOuchnAdapter({ document, window: fakeWin, store, unsafeWindow: window, bank });
        const firstRun = await adapter.createQuiz().run(document);

        // Now simulate already-submitted result page on same exam ID
        const subDoc = document.implementation.createHTMLDocument('submitted');
        subDoc.body.innerHTML = '<div class="result">已提交本次测验，本次测验得分：100</div>';
        const submittedRun = await adapter.createQuiz().run(subDoc);
        const repeatRun = await adapter.createQuiz().run(document);

        // Verify PDF doc study clicks next page
        const study = adapter.createStudy();
        study.start();
        await new Promise(r => setTimeout(r, 150));
        study.stop();

        return {
            noticeChecked: document.getElementById('notice-chk').checked,
            answered: firstRun.answered,
            beijingChecked: document.querySelector('#ou1 input[type="radio"]').checked,
            blankVal: document.getElementById('ou-blank').value,
            submittedFlag: submittedRun.alreadySubmitted,
            repeatFlag: repeatRun.alreadySubmitted,
            storedDone: store.read(doneKey, []),
            pdfClicks,
        };
    }, DONE_EXAMS_KEY);

    assert.equal(res.noticeChecked, true);
    assert.equal(res.answered, 2);
    assert.equal(res.beijingChecked, true);
    assert.equal(res.blankVal, 'LMS');
    assert.equal(res.submittedFlag, true);
    assert.equal(res.repeatFlag, true);
    assert.deepEqual(res.storedDone, ['909']);
    assert.ok(res.pdfClicks >= 1);
});
