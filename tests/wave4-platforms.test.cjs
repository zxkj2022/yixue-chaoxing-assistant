'use strict';
const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { launchBrowser } = require('./helpers/browser.cjs');
const { isSupportedSite } = require('../src/core/routes');
const { matchExternalPlatform, listExternalPlatforms } = require('../src/platform/registry');
const metadata = require('../src/metadata.json');
const { bundle } = require('../scripts/build.cjs');

let browser;
before(async () => { browser = await launchBrowser(chromium); });
after(async () => { await browser?.close(); });

test('All 13 Wave 4 long-tail platforms register and enforce strict domain whitelist', () => {
    const ids = listExternalPlatforms().map(p => p.id);
    const expectedIds = [
        'weiban', 'ulearning', 'coolcollege', 'webtrn', 'mosoteach',
        'olearn', 'ytccr', 'treewises', 'swufe', 'wlxy',
        'huayi', 'juming', 'henanyixue',
    ];
    for (const id of expectedIds) assert.ok(ids.includes(id), `missing platform ${id}`);
    assert.equal(ids.length, 22);
    assert.equal(metadata.connect.includes('*'), false);
    assert.equal(metadata.match.some(m => m === '*://*/*' || m === '<all_urls>'), false);

    const cases = [
        ['https://weiban.mycourse.cn/#/course/detail?id=1', 'weiban', 'study'],
        ['https://mcwk.mycourse.cn/course/abc/index.html', 'weiban', 'study'],
        ['https://ua.ulearning.cn/learnCourse/learnCourse.html?courseId=99', 'ulearning', 'study'],
        ['https://ua.ulearning.cn/exam/examPage.html?id=1', 'ulearning', 'quiz'],
        ['https://pro.coolcollege.cn/#/training/learning/task/learningProject?courseId=1', 'coolcollege', 'study'],
        ['https://pro.coolcollege.cn/#/exam/paper/123', 'coolcollege', 'quiz'],
        ['https://study.webtrn.cn/learnspace/learn/learn/templateeight/index.action', 'webtrn', 'study'],
        ['https://www.mosoteach.cn/web/index.php?c=interaction_quiz&m=index', 'mosoteach', 'quiz'],
        ['https://www.o-learn.cn/course/101/study', 'olearn', 'study'],
        ['https://www.ytccr.com/course/play/5', 'ytccr', 'study'],
        ['https://sdzj.treewises.com/course/video/88', 'treewises', 'study'],
        ['https://www.swufe-online.com/exam/paper/12', 'swufe', 'quiz'],
        ['https://www.wlxy.org.cn/course/learn/7', 'wlxy', 'study'],
        ['https://www.91huayi.com/course_ware/course_ware_polyv.aspx?cwid=1', 'huayi', 'study'],
        ['https://www.91huayi.com/pages/exam.aspx?cwid=1', 'huayi', 'quiz'],
        ['https://www.jumingedu.com/MedicalIndex/videoPlay?id=3', 'juming', 'study'],
        ['https://www.jumingedu.com/MedicalIndex/medicalAssess?id=3', 'juming', 'quiz'],
        ['https://yuancheng.henanyixue.com/#/remoteProject/studyInterface/1/2', 'henanyixue', 'study'],
        ['https://yuancheng.henanyixue.com/#/remoteProject/examine/1/2', 'henanyixue', 'quiz'],
    ];
    for (const [url, id, mode] of cases) {
        assert.equal(isSupportedSite(url), true, url);
        const hit = matchExternalPlatform(url);
        assert.equal(hit?.id, id, url);
        assert.equal(hit?.mode, mode, url);
    }

    const spoofed = [
        'https://mycourse.cn.evil.example/course/1',
        'https://ulearning.cn.evil.example/learnCourse/learnCourse.html',
        'https://91huayi.com.evil.example/pages/exam.aspx',
        'https://henanyixue.com.evil.example/#/remoteProject/examine/1',
    ];
    for (const url of spoofed) assert.equal(isSupportedSite(url), false, url);
});

test('Medical CE platforms clamp rate to 1x, navigate catalogs, and Wave 4 watch handles mid-video popups and Knockout next', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <video id="v1" width="320" height="180"></video>
            <div class="directoryList">
                <div class="item active" id="jm-1">第一节</div>
                <div class="item done" id="jm-2">第二节 已完成</div>
                <div class="item" id="jm-3">第三节 未学</div>
            </div>
            <div class="el-dialog" id="pop">
                <div>随堂弹题：请选择答案后继续学习</div>
                <label><input type="radio" name="p1" id="p-opt">A. 正确</label>
                <button id="p-ok">继续学习</button>
            </div>
        </body></html>
    `, { waitUntil: 'domcontentloaded' });
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        const { matchExternalPlatform } = window.testLoad('platform/registry.js');
        const settings = { get: (k, f) => (k === 'beisu' ? 2 : f) };
        const video = document.getElementById('v1');
        video.play = () => Promise.resolve();

        // 1. Huayi strictly clamps rate to 1x even when beisu=2
        const huayi = matchExternalPlatform('https://www.91huayi.com/course_ware/course_ware.aspx').create({ document, window, settings });
        const huayiStudy = huayi.createStudy();
        huayiStudy.start();
        const huayiRate = video.playbackRate;
        huayiStudy.stop();

        // 2. Juming catalog next skips completed item and clicks jm-3
        let jm3Clicked = false;
        document.getElementById('jm-3').addEventListener('click', () => { jm3Clicked = true; });
        const juming = matchExternalPlatform('https://www.jumingedu.com/MedicalIndex/videoPlay').create({ document, window, settings });
        const jmStudy = juming.createStudy();
        jmStudy.next();

        // 3. Treewises auto-handles mid-video popup
        let popupConfirmed = false;
        document.getElementById('p-ok').addEventListener('click', () => {
            popupConfirmed = true;
            document.getElementById('pop').style.display = 'none';
        });
        const tw = matchExternalPlatform('https://sdzj.treewises.com/course/video/1').create({ document, window, settings });
        const twStudy = tw.createStudy();
        twStudy.start();
        twStudy.stop();

        // 4. Ulearning invokes Knockout nextPage
        let koNextCalls = 0;
        window.koLearnCourseViewModel = { nextPage: () => { koNextCalls++; } };
        const ul = matchExternalPlatform('https://ua.ulearning.cn/learnCourse/learnCourse.html').create({ document, window, settings });
        ul.createStudy().next();

        return {
            huayiRate,
            jm3Clicked,
            popupOptionChecked: document.getElementById('p-opt').checked,
            popupConfirmed,
            koNextCalls,
        };
    });

    assert.equal(res.huayiRate, 1);
    assert.equal(res.jm3Clicked, true);
    assert.equal(res.popupOptionChecked, true);
    assert.equal(res.popupConfirmed, true);
    assert.equal(res.koNextCalls, 1);
});

test('Wave 4 quiz profiles accurately fill CoolCollege, Mosoteach, Huayi, Juming, YTCCR, and SWUFE DOM structures', async t => {
    const page = await browser.newPage();
    t.after(() => page.close());
    await page.setContent(`
        <!doctype html><html><body>
            <section id="sec-cool">
                <div id="question-list">
                    <div id="question1">
                        <p class="subject___a1">1. 【单选题】安全生产的方针是</p>
                        <div class="option___b1"><label><input type="radio" name="cc1">A：安全第一</label></div>
                        <div class="option___b2"><label><input type="radio" name="cc1">B：效率第一</label></div>
                    </div>
                    <div id="question2">
                        <p class="subject___a2">2. 【简答题】简述三不伤害</p>
                        <div class="blank-option___c1"><textarea id="cc-ta"></textarea></div>
                    </div>
                </div>
            </section>
            <section id="sec-moso">
                <div class="pt-10 d-flex list-item">
                    <div class="v-chip__content">单选题</div>
                    <div class="topic-subject">云班课移动端特点</div>
                    <label class="topic-answer-align"><input type="radio" name="ms1"><span class="opt-content">即时互动</span></label>
                    <label class="topic-answer-align"><input type="radio" name="ms1"><span class="opt-content">纯离线</span></label>
                </div>
            </section>
            <section id="sec-huayi">
                <table class="tablestyle">
                    <tr><td class="q_name">1、手卫生能有效降低院感率（判断）</td></tr>
                    <tr><td><label><input type="radio" name="hy1" id="hy-ok">A、对</label><label><input type="radio" name="hy1">B、错</label></td></tr>
                </table>
            </section>
            <section id="sec-juming">
                <div class="itemTopic">
                    <div class="title">（单选题）无菌操作基本原则</div>
                    <label class="el-radio"><input type="radio" name="jm1" id="jm-b"><span class="el-radio__label">A. 随意触碰</span></label>
                    <label class="el-radio"><input type="radio" name="jm1" id="jm-ok"><span class="el-radio__label">B. 保持无菌区域清洁</span></label>
                </div>
            </section>
            <section id="sec-ytccr">
                <div class="border-item">
                    <div class="qtype">单选题</div>
                    <div class="title qa-title">HTTP默认端口是</div>
                    <ul class="opts-list">
                        <li><input type="radio" name="yt1" id="yt-ok"><span class="opt-title-cnt">80</span></li>
                        <li><input type="radio" name="yt1"><span class="opt-title-cnt">21</span></li>
                    </ul>
                </div>
            </section>
            <section id="sec-swufe">
                <div class="test_item_theme">
                    <div class="timu_title">货币最基本职能之一</div>
                    <ul>
                        <li><input type="radio" name="sw1" id="sw-ok">价值尺度</li>
                        <li><input type="radio" name="sw1">投机套利</li>
                    </ul>
                </div>
            </section>
        </body></html>
    `, { waitUntil: 'domcontentloaded' });
    await page.addScriptTag({ content: bundle({ testing: true }) });
    const res = await page.evaluate(async () => {
        const { matchExternalPlatform } = window.testLoad('platform/registry.js');
        const bank = {
            getToken: () => 'ys_testtoken1234567890',
            async search(q) {
                if (q.title.includes('安全生产')) return { code: 1, data: '安全第一', answer_format: 'text' };
                if (q.title.includes('三不伤害')) return { code: 1, data: '不伤害自己、不伤害他人、不被他人伤害', answer_format: 'text' };
                if (q.title.includes('云班课')) return { code: 1, data: '即时互动', answer_format: 'text' };
                if (q.title.includes('手卫生')) return { code: 1, data: '正确', answer_format: 'text' };
                if (q.title.includes('无菌操作')) return { code: 1, data: 'B', answer_format: 'text' };
                if (q.title.includes('HTTP')) return { code: 1, data: '80', answer_format: 'text' };
                if (q.title.includes('货币')) return { code: 1, data: '价值尺度', answer_format: 'text' };
                return { code: 0, msg: 'not-found' };
            },
        };
        const runFor = async (url, sectionId) => {
            const scope = document.getElementById(sectionId);
            const adapter = matchExternalPlatform(url).create({ document, window, unsafeWindow: window, bank });
            return adapter.createQuiz().run(scope);
        };
        const cool = await runFor('https://pro.coolcollege.cn/#/exam/paper/1', 'sec-cool');
        const moso = await runFor('https://www.mosoteach.cn/web/index.php?c=interaction_quiz', 'sec-moso');
        const huayi = await runFor('https://www.91huayi.com/pages/exam.aspx', 'sec-huayi');
        const juming = await runFor('https://www.jumingedu.com/MedicalIndex/medicalAssess', 'sec-juming');
        const ytccr = await runFor('https://www.ytccr.com/exam/1', 'sec-ytccr');
        const swufe = await runFor('https://www.swufe-online.com/exam/1', 'sec-swufe');
        return {
            coolAnswered: cool.answered,
            coolRadio: document.querySelector('#question1 input[type="radio"]').checked,
            coolTa: document.getElementById('cc-ta').value,
            mosoAnswered: moso.answered,
            mosoRadio: document.querySelector('#sec-moso input[type="radio"]').checked,
            huayiAnswered: huayi.answered,
            huayiRadio: document.getElementById('hy-ok').checked,
            jumingAnswered: juming.answered,
            jumingRadio: document.getElementById('jm-ok').checked,
            ytccrAnswered: ytccr.answered,
            ytccrRadio: document.getElementById('yt-ok').checked,
            swufeAnswered: swufe.answered,
            swufeRadio: document.getElementById('sw-ok').checked,
        };
    });

    assert.equal(res.coolAnswered, 2);
    assert.equal(res.coolRadio, true);
    assert.ok(res.coolTa.includes('不伤害自己'));
    assert.equal(res.mosoAnswered, 1);
    assert.equal(res.mosoRadio, true);
    assert.equal(res.huayiAnswered, 1);
    assert.equal(res.huayiRadio, true);
    assert.equal(res.jumingAnswered, 1);
    assert.equal(res.jumingRadio, true);
    assert.equal(res.ytccrAnswered, 1);
    assert.equal(res.ytccrRadio, true);
    assert.equal(res.swufeAnswered, 1);
    assert.equal(res.swufeRadio, true);
});
