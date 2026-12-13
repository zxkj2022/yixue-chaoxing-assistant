'use strict';
const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { launchBrowser } = require('./helpers/browser.cjs');
const { isSupportedSite } = require('../src/core/routes');
const { matchExternalPlatform, listExternalPlatforms } = require('../src/platform/registry');
const { parseReviseMistakeAnswer } = require('../src/platform/unipus');
const { parseWordLimit } = require('../src/platform/welearn');
const metadata = require('../src/metadata.json');
const { bundle } = require('../scripts/build.cjs');

let browser;
before(async () => { browser = await launchBrowser(chromium); });
after(async () => { await browser?.close(); });

test('Wave 2 platforms (Unipus and WeLearn) register and obey strict host whitelist', () => {
    const ids = listExternalPlatforms().map(p => p.id);
    assert.ok(ids.includes('unipus'));
    assert.ok(ids.includes('welearn'));
    assert.equal(metadata.connect.includes('*'), false);

    const cases = [
        ['https://ucontent.unipus.cn/courseware/pc/index.html#/unit1/task2', 'unipus', 'study'],
        ['https://welearn.sflep.com/student/StudyCourse.aspx?cid=1024', 'welearn', 'study'],
        ['https://welearn.sflep.com/student/TryCourse.aspx?cid=1024', 'welearn', 'study'],
        ['https://centercourseware.sflep.com/course/index.html#/u1/p2', 'welearn', 'frame'],
    ];
    for (const [url, id, mode] of cases) {
        assert.equal(isSupportedSite(url), true, url);
        const hit = matchExternalPlatform(url);
        assert.equal(hit?.id, id, url);
        assert.equal(hit?.mode, mode, url);
    }
    assert.equal(isSupportedSite('https://unipus.cn.evil.example/courseware/'), false);
    assert.equal(isSupportedSite('https://sflep.com.evil.example/student/StudyCourse.aspx'), false);
});

test('Unipus adapter fills choice, blank, dropdown, mistake-revision, drag-sort, and installs/uninstalls oral bridge cleanly', async t => {
    assert.deepEqual(parseReviseMistakeAnswer('修改 go 为 went'), { source: 'go', target: 'went' });
    assert.deepEqual(parseReviseMistakeAnswer('把 is -> are'), { source: 'is', target: 'are' });

    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div class="question-material-banked-cloze"><span class="word-item">apple</span><span class="word-item">banana</span></div>
            <div class="question-common-abs-choice" id="uc1">
                <div class="question-common-abs-stem">Choose the fruit</div>
                <div class="option" id="uopt-a"><span class="caption">A</span><span class="content">apple</span></div>
                <div class="option" id="uopt-b"><span class="caption">B</span><span class="content">stone</span></div>
            </div>
            <div class="fill-blank-reply"><div class="fe-scoop" id="ub1"><span class="input-user-answer"><input type="text"></span> Fill the blank</div></div>
            <div class="comp-scoop-reply-dropdown-selection-overflow">
                <div class="fe-scoop" data-scoop-index="1">
                    Pick one <button class="ant-dropdown-trigger user-answer">Select</button>
                </div>
            </div>
            <div class="scoop-select-dropdown"><div class="select-option" id="drop-opt-1">however</div><div class="select-option" id="drop-opt-2">therefore</div></div>
            <div class="revise-mistake-reply-content">
                <div class="mistake-marker">He <span class="word mistake-atom" id="atom-go"><span class="mistake-atom-text">go</span></span> home.</div>
            </div>
            <div class="popover-mistake-atom"><button class="mistake-item-action">change</button><input id="edit-form_text"><button class="button-mistake-submit">ok</button></div>
            <div id="sortableListWrapper" class="sortable-list-wrapper">
                <div class="sequence-reply-view-item" id="s-b" style="height:24px">B. Second</div>
                <div class="sequence-reply-view-item" id="s-a" style="height:24px">A. First</div>
            </div>
            <div class="oral-study-sentence">
                <div class="question-audio audio-origin"><audio src="https://ucontent.unipus.cn/ref.mp3"></audio></div>
                <button class="record-icon">Rec</button>
            </div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        let choiceClicked = false, dropClicked = false, reviseSubmitted = false, dragSeen = 0, recClicked = false;
        document.getElementById('uopt-a').addEventListener('click', () => { choiceClicked = true; });
        document.getElementById('drop-opt-2').addEventListener('click', () => { dropClicked = true; });
        document.querySelector('.button-mistake-submit').addEventListener('click', () => { reviseSubmitted = true; });
        document.addEventListener('mousemove', () => { dragSeen++; });
        document.querySelector('.record-icon').addEventListener('click', () => { recClicked = true; });

        // Stub navigator.mediaDevices.getUserMedia so bridge arm/uninstall is testable headlessly
        const fakeOrig = async () => 'native-stream';
        Object.defineProperty(navigator, 'mediaDevices', {
            configurable: true,
            value: { getUserMedia: fakeOrig },
        });

        const { createUnipusAdapter, installUnipusOralBridge } = window.testLoad('platform/unipus.js');
        const prompts = [];
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                prompts.push(q.title);
                if (q.title.includes('Choose the fruit')) return { code: 1, data: 'A', answer_format: 'text' };
                if (q.title.includes('Fill the blank')) return { code: 1, data: 'banana', answer_format: 'text' };
                if (q.title.includes('Pick one')) return { code: 1, data: 'therefore', answer_format: 'text' };
                if (q.title.includes('短文错误')) return { code: 1, data: '修改 go 为 went', answer_format: 'text' };
                if (q.title.includes('正确顺序')) return { code: 1, data: 'A,B', answer_format: 'text' };
                return { code: 1, data: 'ok', answer_format: 'text' };
            },
        };
        const adapter = createUnipusAdapter({ document, window, unsafeWindow: window, bank });
        const summary = await adapter.createQuiz().run(document);
        const bridge = installUnipusOralBridge(window);
        const armedBeforeUninstall = bridge.isArmed();
        bridge.uninstall();
        const nativeRestored = navigator.mediaDevices.getUserMedia === fakeOrig;
        return {
            answered: summary.answered,
            hasWordBankCtx: prompts.some(p => p.includes('备选词库：apple / banana')),
            choiceClicked,
            blankVal: document.querySelector('#ub1 input').value,
            dropClicked,
            reviseVal: document.getElementById('edit-form_text').value,
            reviseSubmitted,
            dragSeen,
            recClicked,
            armedBeforeUninstall,
            nativeRestored,
        };
    });
    assert.equal(res.answered, 6);
    assert.equal(res.hasWordBankCtx, true);
    assert.equal(res.choiceClicked, true);
    assert.equal(res.blankVal, 'banana');
    assert.equal(res.dropClicked, true);
    assert.equal(res.reviseVal, 'went');
    assert.equal(res.reviseSubmitted, true);
    assert.ok(res.dragSeen >= 8);
    assert.equal(res.recClicked, true);
    assert.equal(res.armedBeforeUninstall, true);
    assert.equal(res.nativeRestored, true);
});

test('WeLearn adapter patches autoplay, solves Angular local answers with zero API calls, and sends open essays to AI', async t => {
    assert.equal(parseWordLimit('Write an essay of at least 120 words about AI.'), 120);

    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body ng-app="app">
            <iframe id="contentFrame" src="https://centercourseware.sflep.com/x/index.html"></iframe>
            <et-item uuid="item1">
                <et-choice><div class="wrapper"><ol><li id="c-a">Opt A</li><li id="c-b">Opt B</li></ol></div></et-choice>
                <et-blank><textarea class="blank"></textarea></et-blank>
                <et-matching><svg><g class="circles"><circle data-circle="A" data-index="0"></circle><circle data-circle="B" data-index="1"></circle></g></svg></et-matching>
                <et-blank block="true">Write a summary of at least 150 words.<textarea class="blank" id="essay-ta"></textarea></et-blank>
            </et-item>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        window.location.hash = '#/u1/p1';
        let choiceBClicked = false;
        let svgClicks = 0;
        document.getElementById('c-b').addEventListener('click', () => { choiceBClicked = true; });
        document.querySelectorAll('circle').forEach(c => c.addEventListener('click', () => { svgClicks++; }));

        const { createWelearnAdapter, patchWelearnIframeAutoplay } = window.testLoad('platform/welearn.js');
        const patchedCount = patchWelearnIframeAutoplay(document);
        const allowAttr = document.getElementById('contentFrame').getAttribute('allow');

        const apiCalls = [];
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                apiCalls.push(q.title);
                return { code: 1, data: 'Original English essay response.', answer_format: 'text' };
            },
        };
        const fakeDataHtml = `
            <et-item uuid="item1">
                <et-choice key="B"></et-choice>
                <et-blank><div class="wrapper"><div class="key">innovation</div></div></et-blank>
                <et-matching key="0-1"></et-matching>
                <et-blank block="true"><div class="wrapper"><div class="key">Answers will vary.</div></div></et-blank>
            </et-item>
        `;
        const adapter = createWelearnAdapter({ document, window, bank, fetchText: async () => fakeDataHtml });
        const summary = await adapter.solveFrame(document);
        return {
            patchedCount,
            allowAttr,
            localAnswered: summary.localAnswered,
            totalAnswered: summary.answered,
            apiCalls,
            choiceBClicked,
            blankVal: document.querySelector('et-blank:not([block]) textarea').value,
            svgClicks,
            essayVal: document.getElementById('essay-ta').value,
        };
    });
    assert.equal(res.patchedCount, 1);
    assert.match(res.allowAttr, /autoplay https:\/\/centercourseware\.sflep\.com/);
    assert.equal(res.localAnswered, 3);
    assert.equal(res.totalAnswered, 4);
    assert.equal(res.apiCalls.length, 1);
    assert.match(res.apiCalls[0], /150/);
    assert.equal(res.choiceBClicked, true);
    assert.equal(res.blankVal, 'innovation');
    assert.equal(res.svgClicks, 2);
    assert.equal(res.essayVal, 'Original English essay response.');
});

test('WeLearn legacy engine extracts local solutions and sends writing tasks to AI', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div data-controltype="page" data-scoid="s1">
                <div data-controltype="choice">
                    <ul data-itemtype="options"><li>Opt A</li><li id="leg-b" data-solution="true">Opt B</li></ul>
                </div>
                <div data-controltype="filling">
                    <input data-itemtype="input" type="text" data-solution="efficiency" id="leg-inp">
                </div>
                <div data-controltype="writing">
                    Write at least 100 words about teamwork.
                    <textarea data-itemtype="textarea" id="leg-write"></textarea>
                </div>
            </div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        let legBClicked = false;
        document.getElementById('leg-b').addEventListener('click', () => { legBClicked = true; });
        const { createWelearnAdapter } = window.testLoad('platform/welearn.js');
        const aiCalls = [];
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) { aiCalls.push(q.title); return { code: 1, data: 'Teamwork brings shared success.', answer_format: 'text' }; },
        };
        const adapter = createWelearnAdapter({ document, window, bank });
        const summary = await adapter.solveFrame(document);
        return {
            localAnswered: summary.localAnswered,
            totalAnswered: summary.answered,
            aiCalls,
            legBClicked,
            inpVal: document.getElementById('leg-inp').value,
            writeVal: document.getElementById('leg-write').value,
        };
    });
    assert.equal(res.localAnswered, 2);
    assert.equal(res.totalAnswered, 3);
    assert.equal(res.aiCalls.length, 1);
    assert.match(res.aiCalls[0], /100/);
    assert.equal(res.legBClicked, true);
    assert.equal(res.inpVal, 'efficiency');
    assert.equal(res.writeVal, 'Teamwork brings shared success.');
});
