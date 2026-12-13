'use strict';
const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { launchBrowser } = require('./helpers/browser.cjs');
const { isSupportedSite } = require('../src/core/routes');
const { matchExternalPlatform, listExternalPlatforms } = require('../src/platform/registry');
const { stripCodeFence } = require('../src/platform/mooc163');
const { splitMergedOptionText } = require('../src/platform/universal-quiz');
const metadata = require('../src/metadata.json');
const { bundle } = require('../scripts/build.cjs');

let browser;
before(async () => { browser = await launchBrowser(chromium); });
after(async () => { await browser?.close(); });

test('registry and metadata match all four Wave 1 platforms while keeping strict whitelist boundaries', () => {
    const ids = listExternalPlatforms().map(p => p.id);
    for (const id of ['yuketang', 'mooc163', 'icve', 'xuetangx']) assert.ok(ids.includes(id), id);
    assert.equal(metadata.connect.includes('*'), false);

    const expected = [
        ['https://www.yuketang.cn/v2/web/studentLog/12345', 'yuketang', 'study'],
        ['https://changjiang.yuketang.cn/pro/lms/888/homework/999', 'yuketang', 'quiz'],
        ['https://www.icourse163.org/learn/PKU-100?tid=123#/learn/content?type=detail', 'mooc163', 'study'],
        ['https://www.icourse163.org/learn/PKU-100?tid=123#/learn/ojhw?id=456', 'mooc163', 'quiz'],
        ['https://ai.icve.com.cn/excellent-study?courseId=abc', 'icve', 'study'],
        ['https://ai.icve.com.cn/preview-exam/123', 'icve', 'quiz'],
        ['https://mooc.icve.com.cn/spocjobTest?id=9', 'icve', 'quiz'],
        ['https://www.xuetangx.com/learn/THU/CS101/video/1', 'xuetangx', 'study'],
        ['https://examination.xuetangx.com/exam/777', 'xuetangx', 'quiz'],
    ];
    for (const [url, id, mode] of expected) {
        assert.equal(isSupportedSite(url), true, url);
        const hit = matchExternalPlatform(url);
        assert.equal(hit?.id, id, url);
        assert.equal(hit?.mode, mode, url);
    }
    assert.equal(matchExternalPlatform('https://example.com/learn/video'), null);
    assert.equal(isSupportedSite('https://yuketang.cn.evil.example/v2/web/1'), false);
});

test('Yuketang adapter parses AI-workspace questions, skips unresolved encrypted fonts, and pauses on risk challenge', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><head>
            <style>@font-face { font-family: "exam_font_1"; src: url("https://www.yuketang.cn/exam_font_1.ttf"); }</style>
        </head><body>
            <section class="problem-common__main" id="ykt-q1">
                <div class="item-type">单选题</div>
                <div class="problem-common__body">TCP 协议工作在哪一层？</div>
                <ul class="problem-common__options">
                    <li><label><input type="radio" name="y1" value="A"><span class="option-item__text">传输层</span></label></li>
                    <li><label><input type="radio" name="y1" value="B"><span class="option-item__text">网络层</span></label></li>
                </ul>
            </section>
            <section class="problem-common__main" id="ykt-q2">
                <div class="item-type">单选题</div>
                <div class="problem-common__body"><span class="xuetangx-com-encrypted-font">加密乱码题干</span></div>
                <ul class="problem-common__options">
                    <li><label><input type="radio" name="y2" value="A"><span class="option-item__text">甲</span></label></li>
                    <li><label><input type="radio" name="y2" value="B"><span class="option-item__text">乙</span></label></li>
                </ul>
            </section>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        const { createYuketangAdapter } = window.testLoad('platform/yuketang.js');
        const queried = [];
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                queried.push(q.title);
                return { code: 1, data: '传输层', answer_format: 'text' };
            },
        };
        const adapter = createYuketangAdapter({ document, window, bank });
        const rules = adapter.decoder.extractYktFontRules(document);
        const summary = await adapter.createQuiz().run(document);
        // Risk challenge guard test
        const risk = document.createElement('div');
        risk.id = 'homework-automation-risk-challenge';
        risk.textContent = '请完成安全验证';
        document.body.append(risk);
        const blockedSummary = await adapter.createQuiz().run(document);
        return {
            rulesCount: rules.length,
            queried,
            total: summary.total,
            answered: summary.answered,
            q1Checked: document.querySelector('input[name="y1"][value="A"]').checked,
            q2Skipped: summary.results.find(r => r.id === 'ykt-q2')?.reason === 'encrypted-font',
            blockedStopped: blockedSummary.stopped,
        };
    });
    assert.equal(res.rulesCount, 1);
    assert.deepEqual(res.queried, ['TCP 协议工作在哪一层？']);
    assert.equal(res.total, 2);
    assert.equal(res.answered, 1);
    assert.equal(res.q1Checked, true);
    assert.equal(res.q2Skipped, true);
    assert.equal(res.blockedStopped, true);
});

test('MOOC163 adapter handles video popups, Quill short answers, and OJ programming code filling', async t => {
    assert.equal(stripCodeFence('```c\n#include <stdio.h>\nint main(){return 0;}\n```'), '#include <stdio.h>\nint main(){return 0;}');

    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div class="m-ojhomework">
                <div class="u-ojQuestion" id="oj1">
                    <div class="j-title">输出 Hello World</div>
                    <div class="u-edu-codeEditor">
                        <div class="j-lang"><span class="j-up">选择语言</span><ul class="list"><li>Python3</li></ul></div>
                        <textarea class="j-textarea"></textarea>
                    </div>
                </div>
            </div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const ojRes = await page.evaluate(async () => {
        const { createMooc163Adapter } = window.testLoad('platform/mooc163.js');
        let promptSeen = '';
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                promptSeen = q.title;
                return { code: 1, data: '```python\nprint("Hello World")\n```', answer_format: 'text' };
            },
        };
        const adapter = createMooc163Adapter({ document, window, bank });
        const summary = await adapter.createQuiz().run(document);
        return { promptSeen, answered: summary.answered, value: document.querySelector('textarea.j-textarea').value };
    });
    assert.match(ojRes.promptSeen, /Python3/);
    assert.equal(ojRes.answered, 1);
    assert.equal(ojRes.value, 'print("Hello World")');

    // Legacy quiz + Quill editor + video popup
    await page.setContent(`
        <!doctype html><html><body>
            <div class="u-questionItem" id="mq1">
                <span class="j-qacate">简答(5分)</span>
                <div class="j-title"><div class="j-richTxt">简述 HTTP 无状态特性</div></div>
                <div class="quill"><div class="ql-editor" contenteditable="true"></div></div>
            </div>
            <div class="m-videoQuiz" style="width:200px;height:120px">
                <ul class="choices"><li><input type="radio" name="vq" value="A"><span>选项A</span></li></ul>
                <button class="j-submit">提交</button>
            </div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const qRes = await page.evaluate(async () => {
        const { createMooc163Adapter } = window.testLoad('platform/mooc163.js');
        let submitted = false;
        document.querySelector('.j-submit').addEventListener('click', () => { submitted = true; });
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search() { return { code: 1, data: '服务器不保存客户端会话状态', answer_format: 'text' }; },
        };
        const adapter = createMooc163Adapter({ document, window, bank });
        const summary = await adapter.createQuiz().run(document);
        const study = adapter.createStudy();
        study.start();
        await new Promise(r => setTimeout(r, 50));
        study.stop();
        return {
            answered: summary.answered,
            quillText: document.querySelector('.ql-editor').textContent,
            popupChecked: document.querySelector('input[name="vq"]').checked,
            submitted,
        };
    });
    assert.equal(qRes.answered, 1);
    assert.equal(qRes.quillText, '服务器不保存客户端会话状态');
    assert.equal(qRes.popupChecked, true);
    assert.equal(qRes.submitted, true);
});

test('ICVE adapter fills AI/MOOC iView radios and TinyMCE editors without auto-submitting', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div class="examination-paper">
                <div class="content-item" id="ic1">
                    <div class="single">
                        <div class="single-title-content">HTML 中定义段落的标签是？</div>
                        <div class="single-item">
                            <label class="ivu-radio-wrapper"><input type="radio" name="ir1" value="A"><span class="single-item-xxnr">A. p</span></label>
                            <label class="ivu-radio-wrapper"><input type="radio" name="ir1" value="B"><span class="single-item-xxnr">B. div</span></label>
                        </div>
                    </div>
                </div>
                <div class="content-item" id="ic2">
                    <div class="single-title-content">简述 CSS 盒模型</div>
                    <div class="tinymce-editor"><textarea id="tiny1"></textarea></div>
                </div>
            </div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        let tinySaved = '';
        window.tinymce = {
            get(id) {
                return id === 'tiny1' ? { setContent(html) { tinySaved = html; }, fire() {}, save() {} } : null;
            },
        };
        const { createIcveAdapter } = window.testLoad('platform/icve.js');
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                if (q.title.includes('段落')) return { code: 1, data: 'p', answer_format: 'text' };
                return { code: 1, data: '包含内容、内边距、边框和外边距', answer_format: 'text' };
            },
        };
        const adapter = createIcveAdapter({ document, window, unsafeWindow: window, bank });
        const summary = await adapter.createQuiz().run(document);
        return {
            answered: summary.answered,
            radioChecked: document.querySelector('input[name="ir1"][value="A"]').checked,
            tinySaved,
        };
    });
    assert.equal(res.answered, 2);
    assert.equal(res.radioChecked, true);
    assert.match(res.tinySaved, /包含内容、内边距、边框和外边距/);
});

test('XuetangX adapter splits merged options, skips finished catalog nodes, and marks graphic docs read', async t => {
    const split = splitMergedOptionText('A. 队列先进先出 B. 栈后进先出');
    assert.deepEqual(split, [
        { letter: 'A', text: '队列先进先出' },
        { letter: 'B', text: '栈后进先出' },
    ]);

    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <ul class="chapter-list">
                <li class="leaf-detail active">第 1 节</li>
                <li class="leaf-detail"><i class="iconfont is-finish"></i>第 2 节（已完成）</li>
                <li class="leaf-detail" id="next-leaf">第 3 节（未完成）</li>
            </ul>
            <div class="article-wrap"><button id="mark-btn">标记看完</button></div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        let marked = false;
        let nextClicked = false;
        document.getElementById('mark-btn').addEventListener('click', () => { marked = true; });
        document.getElementById('next-leaf').addEventListener('click', () => { nextClicked = true; });
        const { createXuetangxAdapter } = window.testLoad('platform/xuetangx.js');
        const adapter = createXuetangxAdapter({ document, window });
        const study = adapter.createStudy();
        study.start();
        await new Promise(r => setTimeout(r, 60));
        study.stop();
        return { marked, nextClicked };
    });
    assert.equal(res.marked, true);
    assert.equal(res.nextClicked, true);
});
