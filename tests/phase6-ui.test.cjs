'use strict';
const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { launchBrowser } = require('./helpers/browser.cjs');
const { bundle } = require('../scripts/build.cjs');

let browser;
before(async () => { browser = await launchBrowser(chromium); });
after(async () => { await browser?.close(); });

test('Shadow DOM resists hostile page CSS and mini-dock collapses, toggles assist switches, and expands back', async t => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><head><title>Hostile CSS Test</title>
        <style>
            * { color: rgb(255, 0, 0) !important; font-size: 48px !important; }
            button { all: unset !important; border: 12px solid lime !important; }
        </style>
        </head><body><button id="host-btn">页面按钮</button></body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        const { createUi } = window.testLoad('ui/index.js');
        const { createSettings } = window.testLoad('core/settings.js');
        const mem = new Map();
        const store = {
            read: (k, fb = null) => (mem.has(k) ? mem.get(k) : fb),
            write: (k, v) => mem.set(k, v),
            remove: k => mem.delete(k),
        };
        const settings = createSettings(store);
        const assistChanges = [];
        const ui = createUi({
            document,
            window,
            settings,
            store,
            bank: {
                getToken: () => '',
                hasToken: () => false,
                balanceState: () => ({ status: 'idle', text: '未连接' }),
                refreshBalance: async () => ({ status: 'idle' }),
                onBalanceChange: () => () => {},
                website: () => 'https://tk.sanzwk.com',
            },
        });
        ui.showQuestionPanel({
            title: '测试浮窗',
            onAssistChange: (kind, enabled) => assistChanges.push([kind, enabled]),
        });

        const host = document.getElementById('yixue-ui-root');
        const shadow = host.shadowRoot;
        const panel = shadow.getElementById('yixue-question-panel');
        const panelFontSize = getComputedStyle(panel).fontSize;
        const hostBtnFontSize = getComputedStyle(document.getElementById('host-btn')).fontSize;

        // Click collapse-to-mini-dock button
        const dockHeaderBtn = [...shadow.querySelectorAll('.yixue-question-header button')].find(b => b.getAttribute('aria-label') === '收起到悬浮球');
        dockHeaderBtn.click();
        const miniBtn = shadow.getElementById('yixue-mini-dock');
        const collapsedState = { panelHidden: panel.hidden, miniHidden: miniBtn.hidden };

        // Trigger hover to open quick-control popover
        miniBtn.dispatchEvent(new PointerEvent('pointerenter', { bubbles: false }));
        await new Promise(r => setTimeout(r, 240));
        const popover = shadow.getElementById('yixue-mini-popover');
        const popoverOpened = !popover.hidden;

        // Toggle 刷课助手 & 答题助手
        const videoSwitch = popover.querySelector('[data-assist-kind="video"]');
        const answerSwitch = popover.querySelector('[data-assist-kind="answer"]');
        videoSwitch.click();
        answerSwitch.click();
        const afterToggle = {
            videoChecked: videoSwitch.getAttribute('aria-checked'),
            answerChecked: answerSwitch.getAttribute('aria-checked'),
            dockStatus: miniBtn.dataset.status,
            assistVideo: settings.get('assistVideo'),
            assistAnswer: settings.get('assistAnswer'),
        };

        // Expand back to full panel
        popover.querySelector('.yixue-mini-expand').click();
        const expandedState = { panelHidden: panel.hidden, miniHidden: miniBtn.hidden, popoverHidden: popover.hidden };
        ui.destroy();
        return { panelFontSize, hostBtnFontSize, collapsedState, popoverOpened, afterToggle, assistChanges, expandedState };
    });

    assert.equal(res.hostBtnFontSize, '48px');
    assert.notEqual(res.panelFontSize, '48px');
    assert.deepEqual(res.collapsedState, { panelHidden: true, miniHidden: false });
    assert.equal(res.popoverOpened, true);
    assert.deepEqual(res.afterToggle, {
        videoChecked: 'false',
        answerChecked: 'false',
        dockStatus: 'paused',
        assistVideo: false,
        assistAnswer: false,
    });
    assert.deepEqual(res.assistChanges, [['video', false], ['answer', false]]);
    assert.deepEqual(res.expandedState, { panelHidden: false, miniHidden: true, popoverHidden: true });
});

test('Zhihuishu lobby parser reads Vue VM and DOM fallback cards and mastery heatmap skips exempt cards', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div id="lobby">
                <a class="course-card" href="https://studyvideoh5.zhihuishu.com/zhihuishu/videoStudy.html?recruitAndCourseId=rc100">
                    <span class="courseName">高等数学 A</span>
                </a>
                <a class="course-card" href="https://studywisdomh5.zhihuishu.com/study/mastery?recruitAndCourseId=rc200">
                    <span class="course-name">大学物理</span>
                </a>
            </div>
            <ul id="heatmap">
                <li class="item-box blue">免考知识点</li>
                <li class="item-box">微积分基础</li>
                <li class="item-box">线性代数</li>
            </ul>
            <div class="mastery-box-custom-popover"><span class="name">免考知识点</span><div class="text"><span>20%</span></div><button id="b0">去提升</button></div>
            <div class="mastery-box-custom-popover"><span class="name">微积分基础</span><div class="text"><span>55%</span></div><button id="b1">去提升</button></div>
            <div class="mastery-box-custom-popover"><span class="name">线性代数</span><div class="text"><span>90%</span></div><button id="b2">去提升</button></div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(() => {
        const { parseZhihuishuLobbyCourses } = window.testLoad('platform/zhihuishu.js');
        const { readMasteryCards, createMasteryController } = window.testLoad('platform/zhihuishu-mastery.js');
        const { createSettings } = window.testLoad('core/settings.js');

        const domCourses = parseZhihuishuLobbyCourses({ document, window });
        // Attach a mock Vue VM course list to verify VM path too
        const vmHost = document.getElementById('lobby');
        vmHost.__vue__ = {
            courseList: [
                { courseName: '人工智能导论', recruitAndCourseId: 'rc300', secret: 'sec300' },
            ],
        };
        const mergedCourses = parseZhihuishuLobbyCourses({ document, window });

        const cards = readMasteryCards(document, 'zhs:rc200');
        const clicked = [];
        document.getElementById('b0').addEventListener('click', () => clicked.push('b0'));
        document.getElementById('b1').addEventListener('click', () => clicked.push('b1'));
        document.getElementById('b2').addEventListener('click', () => clicked.push('b2'));

        const mem = new Map();
        const store = { read: (k, fb = null) => (mem.has(k) ? mem.get(k) : fb), write: (k, v) => mem.set(k, v) };
        const settings = createSettings(store);
        settings.set('autoMastery', true);
        settings.set('autoSubmit', true);
        const ctrl = createMasteryController({ document, window, store, settings });
        const picked = ctrl.pickAndEnterNextCard('zhs:rc200');
        return {
            domCount: domCourses.length,
            mergedTitles: mergedCourses.map(c => c.name),
            cardSummary: cards.map(c => ({ name: c.name, mastery: c.mastery, exempt: c.exempt })),
            picked: { entered: picked.entered, name: picked.target?.name },
            clicked,
        };
    });

    assert.equal(res.domCount, 2);
    assert.ok(res.mergedTitles.includes('人工智能导论'));
    assert.ok(res.mergedTitles.includes('高等数学 A'));
    assert.deepEqual(res.cardSummary, [
        { name: '免考知识点', mastery: 20, exempt: true },
        { name: '微积分基础', mastery: 55, exempt: false },
        { name: '线性代数', mastery: 90, exempt: false },
    ]);
    assert.deepEqual(res.picked, { entered: true, name: '微积分基础' });
    assert.deepEqual(res.clicked, ['b1']);
});

test('Yuketang cross-origin exam bridge verifies origins, exchanges epoch sync/summary, and ICVE handles resume dialog & Vue doc preview', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <div class="el-message-box__wrapper" style="display:block;width:200px;height:100px">
                <div>检测到上次学习记录，是否继续观看？</div>
                <button id="resume-ok" class="el-button--primary">确定</button>
            </div>
            <div class="FilePreview" id="doc-preview"></div>
        </body></html>
    `);
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        const { acceptIcveResumeDialog, advanceIcveDocPreview } = window.testLoad('platform/icve.js');
        const { YKT_EXAM_CHANNEL, createYktExamHostBridge } = window.testLoad('platform/yuketang.js');
        const { createSettings } = window.testLoad('core/settings.js');

        let resumed = false;
        document.getElementById('resume-ok').addEventListener('click', () => { resumed = true; });
        const resumeAccepted = acceptIcveResumeDialog(document);

        let pageIdx = 0;
        document.getElementById('doc-preview').__vue__ = {
            photoList: ['p1.jpg', 'p2.jpg'],
            get pageIndex() { return pageIdx; },
            nextPage() { pageIdx += 1; },
        };
        const step1 = advanceIcveDocPreview(document);
        const step2 = advanceIcveDocPreview(document);

        // Host bridge verification with a lightweight mock window message bus + real DOM iframe detection
        const posted = [];
        const listeners = new Set();
        const mockHostWin = {
            location: { href: 'https://changjiang.yuketang.cn/v2/web/studentLog/123' },
            addEventListener: (type, fn) => { if (type === 'message') listeners.add(fn); },
            removeEventListener: (type, fn) => { if (type === 'message') listeners.delete(fn); },
            setInterval: (fn, ms) => window.setInterval(fn, ms),
            clearInterval: id => window.clearInterval(id),
        };
        const fakeFrameWin = { postMessage: (msg, origin) => posted.push({ msg, origin }) };
        const fakeFrame = document.createElement('iframe');
        fakeFrame.id = 'iframeQuizId';
        fakeFrame.style.cssText = 'display:block;width:400px;height:300px';
        fakeFrame.setAttribute('src', 'https://examination.xuetangx.com/exam/777');
        Object.defineProperty(fakeFrame, 'contentWindow', { value: fakeFrameWin });
        document.body.appendChild(fakeFrame);

        const summaries = [];
        const settings = createSettings({ read: () => null, write: () => {} });
        const bridge = createYktExamHostBridge({
            document,
            window: mockHostWin,
            settings,
            bank: { getToken: () => 'tok-ok' },
            onSummary: s => summaries.push(s),
        });

        // Dispatch untrusted origin summary (must be ignored)
        for (const fn of listeners) {
            fn({
                origin: 'https://evil.example.com',
                source: fakeFrameWin,
                data: { channel: YKT_EXAM_CHANNEL, type: 'summary', epoch: 1, total: 9, answered: 9 },
            });
            // Dispatch stale epoch summary (must be ignored)
            fn({
                origin: 'https://examination.xuetangx.com',
                source: fakeFrameWin,
                data: { channel: YKT_EXAM_CHANNEL, type: 'summary', epoch: 99, total: 9, answered: 9 },
            });
            // Dispatch valid origin & matching epoch summary
            fn({
                origin: 'https://examination.xuetangx.com',
                source: fakeFrameWin,
                data: { channel: YKT_EXAM_CHANNEL, type: 'summary', epoch: 1, total: 10, answered: 9 },
            });
        }
        bridge.stop();
        return { resumed, resumeAccepted, step1, step2, pageIdx, posted, summaries };
    });

    assert.equal(res.resumeAccepted, true);
    assert.equal(res.resumed, true);
    assert.equal(res.step1, 'progress');
    assert.equal(res.step2, 'done');
    assert.equal(res.pageIdx, 1);
    assert.equal(res.posted[0].origin, 'https://examination.xuetangx.com');
    assert.equal(res.posted[0].msg.enabled, true);
    assert.equal(res.posted[res.posted.length - 1].msg.enabled, false);
    assert.deepEqual(res.summaries, [{ total: 10, answered: 9 }]);
});
