'use strict';
const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { launchBrowser } = require('./helpers/browser.cjs');
const { createClipboardUnlock } = require('../src/core/clipboard-unlock');
const { detectChaoxingFaceDialog, detectZhihuishuCaptcha, createAttentionGuard } = require('../src/core/attention-guard');
const { createCourseQueue, parseChaoxingCourseList, zhihuishuCourseKey } = require('../src/core/course-queue');
const { createCourseRunner } = require('../src/platform/course-engine');
const { createSettings } = require('../src/core/settings');
const { createQuestionWorkflow } = require('../src/questions/index');
const { bundle } = require('../scripts/build.cjs');

let browser;
before(async () => { browser = await launchBrowser(chromium); });
after(async () => { await browser?.close(); });

test('clipboard-unlock unblocks host listeners via capture without mutating prototypes and toggles cleanly', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><head><title>Clipboard Test</title></head>
        <body oncopy="return false" oncontextmenu="return false">
            <div id="stem" style="user-select: none">考试题干文本</div>
            <div id="yixue-ui-root"><button id="own-btn">脚本按钮</button></div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(() => {
        const origAdd = EventTarget.prototype.addEventListener;
        let hostCopyBlocked = 0;
        let ownCopySeen = 0;
        document.getElementById('stem').addEventListener('copy', e => { hostCopyBlocked++; e.preventDefault(); });
        document.getElementById('own-btn').addEventListener('copy', () => { ownCopySeen++; });
        window.UE = { instants: { ed1: { __listeners: { beforepaste: [() => false] } } } };

        const { createClipboardUnlock } = window.testLoad('core/clipboard-unlock.js');
        const unlock = createClipboardUnlock({ document, window, unsafeWindow: window, enabled: true });

        const protoUntouched = EventTarget.prototype.addEventListener === origAdd;
        const stylePresentWhenOn = Boolean(document.getElementById('yixue-clipboard-unlock-style'));
        const bodyOnCopyCleared = document.body.oncopy === null;
        const uePatched = window.UE.instants.ed1.__listeners.beforepaste.length === 0;

        const copyEv = new Event('copy', { bubbles: true, cancelable: true });
        document.getElementById('stem').dispatchEvent(copyEv);
        const defaultNotPrevented = !copyEv.defaultPrevented;

        const ownEv = new Event('copy', { bubbles: true, cancelable: true });
        document.getElementById('own-btn').dispatchEvent(ownEv);

        unlock.update(false);
        const styleRemovedWhenOff = !document.getElementById('yixue-clipboard-unlock-style');
        const copyEvOff = new Event('copy', { bubbles: true, cancelable: true });
        document.getElementById('stem').dispatchEvent(copyEvOff);
        const hostWorksWhenOff = copyEvOff.defaultPrevented && hostCopyBlocked === 1;
        unlock.destroy();
        return { protoUntouched, stylePresentWhenOn, bodyOnCopyCleared, uePatched, hostCopyBlocked, defaultNotPrevented, ownCopySeen, styleRemovedWhenOff, hostWorksWhenOff };
    });
    assert.equal(res.protoUntouched, true);
    assert.equal(res.stylePresentWhenOn, true);
    assert.equal(res.bodyOnCopyCleared, true);
    assert.equal(res.uePatched, true);
    assert.equal(res.defaultNotPrevented, true);
    assert.equal(res.ownCopySeen, 1);
    assert.equal(res.styleRemovedWhenOff, true);
    assert.equal(res.hostWorksWhenOff, true);
});

test('attention-guard detects Chaoxing face masks and Zhihuishu captchas while rejecting course-title false positives', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><head><title>手机里的人工智能</title></head>
        <body>
            <div class="chapter_item">第 3 章：人脸识别与活体检测技术原理 - 继续学习</div>
            <div id="playTopic-dialog" class="el-dialog" style="width:200px;height:100px">随堂练习：请选择正确项</div>
            <div id="face-mask" class="chapterVideoFaceMaskDiv" style="display:none;width:240px;height:180px">请使用手机APP采集人脸信息</div>
            <div id="yidun" class="yidun_popup" style="display:none;width:240px;height:180px">安全验证</div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        const { detectChaoxingFaceDialog, detectZhihuishuCaptcha, createAttentionGuard } = window.testLoad('core/attention-guard.js');
        const falsePositiveFace = detectChaoxingFaceDialog(document, window);
        const falsePositiveCaptcha = detectZhihuishuCaptcha(document, window);

        const mask = document.getElementById('face-mask');
        mask.style.display = 'block';
        const detectedFace = detectChaoxingFaceDialog(document, window);
        mask.style.display = 'none';

        const yidun = document.getElementById('yidun');
        yidun.style.display = 'block';
        const detectedCaptcha = detectZhihuishuCaptcha(document, window);

        let toned = 0;
        let detected = 0;
        let resolved = 0;
        const guard = createAttentionGuard({
            document, window, platform: 'zhihuishu', pollMs: 25,
            playTone: () => { toned++; return true; },
            onDetect: () => { detected++; },
            onResolve: () => { resolved++; },
        });
        setTimeout(() => { yidun.style.display = 'none'; }, 40);
        const waitRes = await guard.waitUntilClear();
        const titleRestored = document.title;
        guard.destroy();
        return { falsePositiveFace, falsePositiveCaptcha, detectedFace, detectedCaptcha, toned, detected, resolved, waitRes, titleRestored };
    });
    assert.equal(res.falsePositiveFace, null);
    assert.equal(res.falsePositiveCaptcha, null);
    assert.equal(res.detectedFace?.kind, 'face');
    assert.equal(res.detectedCaptcha?.kind, 'captcha');
    assert.equal(res.toned, 1);
    assert.equal(res.detected, 1);
    assert.equal(res.resolved, 1);
    assert.equal(res.waitRes.resolved, true);
    assert.equal(res.titleRestored, '手机里的人工智能');
});

test('course-engine detects Chaoxing face recognition HTML responses and emits face attention event', async () => {
    const events = [];
    const memory = new Map();
    const settings = createSettings({ read: (k, f) => memory.has(k) ? memory.get(k) : f, write: (k, v) => memory.set(k, v) });
    const runner = createCourseRunner({
        context: { origin: 'https://mooc1.chaoxing.com', courseId: '1', classId: '2', cpi: '3', uid: '4' },
        settings,
        emit: ev => events.push(ev),
        wait: async () => {},
        transport: {
            async request() {
                return { status: 200, responseText: '<html><body>请使用手机APP采集人脸信息后继续学习</body></html>' };
            },
        },
    });
    await assert.rejects(() => runner.run(), /人脸识别验证/);
    assert.ok(events.some(ev => ev.type === 'attention' && ev.kind === 'face'));
});

test('reader splits Chaoxing shared-option questions (data=20), decodes LaTeX data, and fixes duplicated image hosts', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><head><title>Shared Option Test</title></head>
        <body>
            <div class="questionLi" data="20" id="q20">
                <div class="newZy_TItle">【共用选项题】请为下列中文概念选择对应的英文术语</div>
                <ul class="mark_letter">
                    <li>A. Algorithm</li>
                    <li>B. Compiler</li>
                    <li>C. Operating System</li>
                </ul>
                <div class="B-answer-ct">
                    <div class="B-tit">(1) 算法</div>
                    <div class="B-answerCon">
                        <label><input type="radio" name="sub1" value="A"><span class="num_option" data="A">A</span></label>
                        <label><input type="radio" name="sub1" value="B"><span class="num_option" data="B">B</span></label>
                        <label><input type="radio" name="sub1" value="C"><span class="num_option" data="C">C</span></label>
                    </div>
                </div>
                <div class="B-answer-ct">
                    <div class="B-tit">(2) 编译器</div>
                    <div class="B-answerCon">
                        <label><input type="radio" name="sub2" value="A"><span class="num_option" data="A">A</span></label>
                        <label><input type="radio" name="sub2" value="B"><span class="num_option" data="B">B</span></label>
                        <label><input type="radio" name="sub2" value="C"><span class="num_option" data="C">C</span></label>
                    </div>
                </div>
            </div>
            <div class="questionLi" data="99" id="q99">
                <input type="hidden" name="answertype99" value="0">
                <div class="Zy_TItle">计算 <img class="ans-latex-moudle" data="%22%5C%5C%5B%7B%5C%5Cfrac%7B1%7D%7B2%7D%7D%5C%5C%5D%22" src="https://p.ananas.chaoxing.com/https://p.ananas.chaoxing.com/star3/origin/formula.png"> 的值 <img width="12" height="12" src="https://p.ananas.chaoxing.com/icon.png"> <img width="120" height="80" src="https://p.ananas.chaoxing.com/https://p.ananas.chaoxing.com/star3/origin/diagram.png"></div>
                <div class="answerBg"><input type="radio" name="ans99" value="A"><span>0.5</span></div>
                <div class="answerBg"><input type="radio" name="ans99" value="B"><span>1.0</span></div>
            </div>
        </body></html>
    `, { waitUntil: 'domcontentloaded' });
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        const { readQuestions } = window.testLoad('questions/reader.js');
        const { applyAnswerAsync } = window.testLoad('questions/writer.js');
        const qs = readQuestions(document);
        const sub1 = qs.find(q => q.id === '20-sub-1');
        const sub2 = qs.find(q => q.id === '20-sub-2');
        const q99 = qs.find(q => q.id === '99');
        const r1 = await applyAnswerAsync(sub1, 'Algorithm');
        const r2 = await applyAnswerAsync(sub2, 'B');
        return {
            count: qs.length,
            sub1: { title: sub1?.title, type: sub1?.type, options: sub1?.options, applied: r1.applied, checked: document.querySelector('input[name="sub1"][value="A"]').checked },
            sub2: { title: sub2?.title, type: sub2?.type, applied: r2.applied, checked: document.querySelector('input[name="sub2"][value="B"]').checked },
            q99: { title: q99?.title, assets: q99?.assets },
        };
    });
    assert.equal(res.count, 3);
    assert.equal(res.sub1.type, 'single');
    assert.deepEqual(res.sub1.options, ['Algorithm', 'Compiler', 'Operating System']);
    assert.equal(res.sub1.applied, true);
    assert.equal(res.sub1.checked, true);
    assert.equal(res.sub2.applied, true);
    assert.equal(res.sub2.checked, true);
    assert.match(res.q99.title, /\\frac\{1\}\{2\}/);
    assert.ok(res.q99.assets.some(a => a.kind === 'formula' && a.formula.includes('\\frac{1}{2}')));
    assert.ok(res.q99.assets.some(a => a.kind === 'image' && a.url === 'https://p.ananas.chaoxing.com/star3/origin/diagram.png'));
    assert.equal(res.q99.assets.some(a => a.url?.includes('icon.png')), false);
});

test('course-queue parses Chaoxing course lists, extracts ZHS keys, and enforces cross-tab ownership lock and stale takeover', () => {
    const html = `
        <ul class="course-list">
            <li class="course"><a href="https://mooc2-ans.chaoxing.com/mooc2-ans/mycourse/stu?courseid=101&clazzid=201&cpi=301" title="数据结构">数据结构</a></li>
            <li class="course"><a href="/mycourse/stu?courseid=102&clazzid=202&cpi=302" title="操作系统">操作系统</a></li>
            <li class="course"><a href="/mycourse/stu?courseid=101&clazzid=201&cpi=301" title="数据结构重复">数据结构重复</a></li>
        </ul>
    `;
    const parsed = parseChaoxingCourseList(html, { baseOrigin: 'https://mooc2-ans.chaoxing.com' });
    assert.equal(parsed.length, 2);
    assert.equal(parsed[0].key, '101:201');
    assert.equal(parsed[0].origin, 'https://mooc1.chaoxing.com');
    assert.equal(parsed[1].key, '102:202');

    assert.equal(zhihuishuCourseKey('https://studyvideoh5.zhihuishu.com/stuStudy?recruitAndCourseId=abc123'), 'zhs:abc123');
    assert.equal(zhihuishuCourseKey('https://onlineweb.zhihuishu.com/onlinestuh5#/study?courseId=9988'), 'zhs:9988');

    const bag = new Map();
    const watchers = [];
    const store = {
        read: (k, f) => bag.has(k) ? bag.get(k) : f,
        write: (k, v) => {
            const old = bag.get(k);
            bag.set(k, v);
            for (const fn of watchers) fn(k, old, v, true);
        },
    };
    let clock = 1000;
    const q1 = createCourseQueue({
        platform: 'chaoxing', store, now: () => clock, heartbeatMs: 5000, staleLockMs: 30000,
        addValueChangeListener: (_k, fn) => { watchers.push(fn); return watchers.length; },
        removeValueChangeListener: () => {},
    });
    const q2 = createCourseQueue({
        platform: 'chaoxing', store, now: () => clock, heartbeatMs: 5000, staleLockMs: 30000,
        addValueChangeListener: (_k, fn) => { watchers.push(fn); return watchers.length; },
        removeValueChangeListener: () => {},
    });

    assert.equal(q1.addMany(parsed), 2);
    assert.equal(q1.move('102:202', -1), true);
    assert.equal(q1.snapshot().items[0].key, '102:202');

    const started = q1.start();
    assert.equal(started.ok, true);
    assert.equal(started.item.key, '102:202');
    assert.equal(q2.isOwnedByOther(), true);
    assert.deepEqual(q2.start(), { ok: false, reason: 'owned-by-other' });

    const next = q1.advance('done', 'ok');
    assert.equal(next.key, '101:201');
    assert.equal(q1.snapshot().items[0].status, 'done');

    // Simulate stale lock expiry (> 30s) so q2 can safely take over
    clock += 35000;
    assert.equal(q2.isOwnedByOther(), false);
    assert.equal(q2.claimOwnership(), true);
    assert.equal(q2.advance('done'), null);
    assert.equal(q2.snapshot().status, 'done');

    q1.destroy();
    q2.destroy();
});

test('question workflow retries reading late-rendered objective options once before querying', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div class="questionLi" data="501">
                <input type="hidden" name="answertype501" value="0">
                <div class="Zy_TItle">迟到渲染的单选题</div>
                <div class="opt-host"></div>
            </div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const result = await page.evaluate(async () => {
        const { createQuestionWorkflow } = window.testLoad('questions/index.js');
        let calls = 0;
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                calls++;
                return { code: 1, data: q.options[0] || '', answer_format: 'text' };
            },
        };
        setTimeout(() => {
            document.querySelector('.opt-host').innerHTML = '<div class="answerBg"><input type="radio" name="a501" value="A"><span>延迟选项A</span></div>';
        }, 120);
        const workflow = createQuestionWorkflow({ bank, wait: ms => new Promise(r => setTimeout(r, Math.min(ms, 200))) });
        const summary = await workflow.run(document);
        return { calls, answered: summary.answered, checked: document.querySelector('input[name="a501"]')?.checked };
    });
    assert.equal(result.calls, 1);
    assert.equal(result.answered, 1);
    assert.equal(result.checked, true);
});
