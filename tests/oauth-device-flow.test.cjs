'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { launchBrowser } = require('./helpers/browser.cjs');
const { bundle } = require('../scripts/build.cjs');
const createQuestionBankClient = require('../src/core/question-bank');

function createBankFixture(handler) {
    const values = new Map();
    const requests = [];
    let clock = 100000;
    const bank = createQuestionBankClient({
        getValue: (k, f) => (values.has(k) ? values.get(k) : f),
        setValue: (k, v) => values.set(k, v),
        now: () => clock,
        request: details => {
            requests.push(details);
            queueMicrotask(() => {
                const res = handler(details, requests.length);
                if (res === 'error') { details.onerror?.('network'); return; }
                details.onload?.({
                    status: res.status ?? 200,
                    finalUrl: res.finalUrl || details.url,
                    responseHeaders: res.headers || '',
                    responseText: typeof res.body === 'string' ? res.body : JSON.stringify(res.body ?? {}),
                });
            });
            return { abort() { details.onabort?.(); } };
        },
    });
    const wait = async (ms, signal) => {
        if (signal?.aborted) throw Object.assign(new Error('aborted'), { name: 'AbortError' });
        clock += ms;
    };
    return { bank, values, requests, wait };
}

test('OAuth Device Flow sends client_id, backs off on 429, saves approved token, and keeps device_code in memory only', async () => {
    const issuedToken = 'ys_' + 'a'.repeat(40);
    let polls = 0;
    const f = createBankFixture(req => {
        if (req.url.endsWith('/api/v1/oauth/device-code')) {
            return {
                status: 200,
                body: {
                    device_code: 'ephemeral_poll_handle_001',
                    code: 'ABCD-2345',
                    authorize_url: 'https://tk.sanzwk.com/authorize?code=ABCD-2345',
                    expires_in: 300,
                    interval: 2,
                },
            };
        }
        if (req.url.includes('/api/v1/oauth/token?device_code=ephemeral_poll_handle_001')) {
            polls++;
            if (polls === 1) return { status: 200, body: { status: 'pending' } };
            if (polls === 2) return { status: 429, body: { detail: 'rate limited' } };
            return { status: 200, body: { status: 'approved', token: issuedToken } };
        }
        return { status: 404, body: {} };
    });

    const openedTabs = [];
    const openedEvents = [];
    const token = await f.bank.authorizeWithOAuth({
        openTab: url => openedTabs.push(url),
        onOpened: info => openedEvents.push(info),
        wait: f.wait,
    });

    assert.equal(token, issuedToken);
    assert.equal(f.bank.getToken(), issuedToken);
    assert.equal(f.values.get('shenchanranToken'), issuedToken);
    assert.deepEqual(openedTabs, ['https://tk.sanzwk.com/authorize?code=ABCD-2345']);
    assert.equal(openedEvents[0].code, 'ABCD-2345');

    const startReq = f.requests[0];
    assert.equal(startReq.method, 'POST');
    assert.deepEqual(JSON.parse(startReq.data), { client_id: 'app_ys_dcb264a867e45f67' });
    assert.equal(startReq.headers['X-Yisou-Client'], undefined);
    for (const val of f.values.values()) {
        assert.ok(!String(val || '').includes('ephemeral_poll_handle_001'));
    }
});

test('OAuth Device Flow rejects untrusted authorize_url hosts and handles expired status', async () => {
    const untrusted = createBankFixture(() => ({
        status: 200,
        body: {
            device_code: 'dc1',
            code: 'TEST-0001',
            authorize_url: 'https://other.example.org/authorize?code=TEST-0001',
            expires_in: 300,
            interval: 2,
        },
    }));
    await assert.rejects(() => untrusted.bank.authorizeWithOAuth({ wait: untrusted.wait }), /授权地址或授权码无效/);

    const expired = createBankFixture(req => {
        if (req.url.endsWith('/api/v1/oauth/device-code')) {
            return {
                status: 200,
                body: { device_code: 'dc2', code: 'EXP-1111', authorize_url: 'https://tk.sanzwk.com/authorize?code=EXP-1111', expires_in: 300, interval: 2 },
            };
        }
        return { status: 200, body: { status: 'expired' } };
    });
    await assert.rejects(() => expired.bank.authorizeWithOAuth({ wait: expired.wait }), /已过期或被取消/);
});

test('OAuth Device Flow falls back automatically from api.sanzwk.com 404 to tk.sanzwk.com and polls on the same origin', async () => {
    const issuedToken = 'ys_' + 'f'.repeat(40);
    const f = createBankFixture(req => {
        if (req.url === 'https://api.sanzwk.com/api/v1/oauth/device-code') {
            return { status: 404, body: '<html>404 Not Found</html>' };
        }
        if (req.url === 'https://tk.sanzwk.com/api/v1/oauth/device-code') {
            return {
                status: 200,
                body: {
                    device_code: 'dc-tk-fallback',
                    code: 'TK20-2601',
                    authorize_url: 'https://tk.sanzwk.com/authorize?code=TK20-2601',
                    expires_in: 300,
                    interval: 2,
                },
            };
        }
        if (req.url === 'https://tk.sanzwk.com/api/v1/oauth/token?device_code=dc-tk-fallback') {
            return { status: 200, body: { status: 'approved', token: issuedToken } };
        }
        return { status: 404, body: {} };
    });
    const token = await f.bank.authorizeWithOAuth({ wait: f.wait });
    assert.equal(token, issuedToken);
    assert.equal(f.requests.map(r => r.url).join('\n'), [
        'https://api.sanzwk.com/api/v1/oauth/device-code',
        'https://tk.sanzwk.com/api/v1/oauth/device-code',
        'https://tk.sanzwk.com/api/v1/oauth/token?device_code=dc-tk-fallback',
    ].join('\n'));
});

test('syncExternalToken picks up token written by another tab and triggers balance refresh', async () => {
    const externalToken = 'ys_' + 'b'.repeat(40);
    const f = createBankFixture(req => {
        if (req.url.endsWith('/api/v1/balance')) {
            return { status: 200, body: { code: 'OK', cost: 0, data: { points: 88, member: false, vip_level: 0, daily_limit: 0, daily_remaining: 0 } } };
        }
        return { status: 200, body: { code: 'OK', protocol_version: '1', cost: 0, data: { ai: { enabled: true, allowed: true, ready: true, effective_model: 'm', price_points: 1, disabled_reason: 'none' } } } };
    });
    assert.equal(f.bank.getToken(), '');
    f.values.set('shenchanranToken', externalToken);
    assert.equal(f.bank.syncExternalToken(), true);
    await new Promise(r => setTimeout(r, 20));
    assert.equal(f.bank.balanceState().data?.points, 88);
});

let browser;
before(async () => { browser = await launchBrowser(chromium); });
after(async () => { await browser?.close(); });

test('Token dialog displays OAuth one-click button and manual input simultaneously and auto-saves on approval', async t => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(6000);
    t.after(() => page.close());
    await page.route('**/*', route => route.fulfill({ contentType: 'text/html; charset=utf-8', body: '<!doctype html><html><body></body></html>' }));
    await page.goto('https://mooc1.chaoxing.com/mooc-ans/course/yixue-console.html?courseid=1&classid=2&uid=3');
    await page.addScriptTag({ content: bundle({ testing: true, compact: true }) });

    const result = await page.evaluate(async () => {
        const createBank = testLoad('core/question-bank');
        const createAccess = testLoad('core/access');
        const { createSettings } = testLoad('core/settings');
        const { createUi } = testLoad('ui/index');
        const values = new Map();
        const openedUrls = [];
        const issued = 'ys_' + 'c'.repeat(40);

        const bank = createBank({
            getValue: (k, f) => (values.has(k) ? values.get(k) : f),
            setValue: (k, v) => values.set(k, v),
            request: details => {
                setTimeout(() => {
                    if (details.url.endsWith('/api/v1/oauth/device-code')) {
                        details.onload({
                            status: 200,
                            finalUrl: details.url,
                            responseText: JSON.stringify({
                                device_code: 'dc-ui-test',
                                code: 'UI99-8877',
                                authorize_url: 'https://tk.sanzwk.com/authorize?code=UI99-8877',
                                expires_in: 300,
                                interval: 2,
                            }),
                        });
                    } else if (details.url.includes('/api/v1/oauth/token')) {
                        details.onload({
                            status: 200,
                            finalUrl: details.url,
                            responseText: JSON.stringify({ status: 'approved', token: issued }),
                        });
                    } else if (details.url.endsWith('/api/v1/balance')) {
                        details.onload({
                            status: 200,
                            finalUrl: details.url,
                            responseText: JSON.stringify({ code: 'OK', cost: 0, data: { points: 520, member: true, vip_level: 1, plan_name: '月卡会员', daily_limit: 200, daily_remaining: 199 } }),
                        });
                    } else {
                        details.onload({
                            status: 200,
                            finalUrl: details.url,
                            responseText: JSON.stringify({ code: 'OK', protocol_version: '1', cost: 0, data: { ai: { enabled: true, allowed: true, ready: true, effective_model: 'gpt', price_points: 1, disabled_reason: 'none' } } }),
                        });
                    }
                }, 10);
                return { abort() {} };
            },
        });
        const store = { read: (k, f) => (values.has(k) ? values.get(k) : f), write: (k, v) => values.set(k, v) };
        const settings = createSettings(store);
        const access = createAccess({ questionBank: bank, getValue: store.read, setValue: store.write });
        const ui = createUi({
            document, window, bank, access, settings,
            updates: { check: async () => {}, onChange: () => () => {}, state: () => ({ status: 'idle' }) },
            openTab: url => openedUrls.push(url),
        });

        const flight = ui.requestApiToken();
        await new Promise(r => setTimeout(r, 30));
        const shadow = ui.shadowRoot;
        const oauthBtn = shadow.querySelector('#yixue-oauth-start');
        const manualInput = shadow.querySelector('#yixue-api-token');
        const bothVisible = Boolean(oauthBtn && manualInput);

        oauthBtn.click();
        await new Promise(r => setTimeout(r, 120));
        const codeText = shadow.querySelector('.yx-oauth-code')?.textContent || '';
        const token = await flight;
        const dialogClosed = !shadow.querySelector('#yixue-token-dialog');
        ui.destroy();
        return { bothVisible, codeText, token, issued, openedUrls, dialogClosed, points: bank.balanceState().data?.points };
    });

    assert.equal(result.bothVisible, true);
    assert.equal(result.codeText, 'UI99-8877');
    assert.equal(result.token, result.issued);
    assert.deepEqual(result.openedUrls, ['https://tk.sanzwk.com/authorize?code=UI99-8877']);
    assert.equal(result.dialogClosed, true);
    assert.equal(result.points, 520);
});
