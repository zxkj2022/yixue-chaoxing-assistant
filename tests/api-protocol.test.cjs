'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const createBank = require('../src/core/question-bank');
const token = 'ys_' + 'a'.repeat(43), nextToken = 'ys_' + 'b'.repeat(43);
const balance = { points: 100, member: true, member_until: 1900000000, daily_limit: 200, daily_remaining: 90 };
const ai = { enabled: true, allowed: true, ready: true, effective_model: 'glm-5.2', price_points: 5, disabled_reason: 'none' };
const query = { title: '测试问题', options: ['甲', '乙'], type: 'single' };
const answer = { code: 'OK', protocol_version: '1', data: [{ answer: '甲', analysis: '说明', answer_format: 'text' }], cost: 1, bucket: 'points', record_id: 123, source: 'upstream', is_ai: false, saved: true, ai_requested: false, ai_attempted: false, ai_skip_reason: 'not_requested', failure_reason: 'none' };
const bareToken = 'Aa0_-'.repeat(8) + 'Zx9';
function fixture(responses = []) {
    let time = 10000;
    const values = new Map([['shenchanranToken', token]]), requests = [];
    const bank = createBank({ getValue: (k, f) => values.has(k) ? values.get(k) : f, setValue: (k, v) => values.set(k, v), now: () => time, request: details => {
        requests.push(details);
        const response = responses.shift();
        if (response?.throw) throw new Error('transport unavailable');
        if (response?.event) queueMicrotask(() => details[response.event]());
        else if (response !== null) queueMicrotask(() => details.onload({ status: response?.status ?? 200, responseText: response?.raw ?? JSON.stringify(response?.body ?? answer), finalUrl: response?.finalUrl ?? details.url, responseHeaders: response?.headers || '' }));
        return { abort() { details.onabort(); } };
    } });
    return { bank, values, requests, responses, advance(ms) { time += ms; } };
}

test('prefix-free API tokens round-trip without changing existing credentials or accepting collection keys', async () => {
    const f = fixture();
    assert.equal(bareToken.length, 43);
    for (const credential of [bareToken, token, 'tk_' + 'b'.repeat(43)]) {
        assert.equal(f.bank.isValidToken(credential), true);
        f.bank.setToken(credential); assert.equal(f.bank.getToken(), credential);
        assert.equal((await f.bank.search(query)).code, 1);
        assert.equal(f.requests.at(-1).headers.Authorization, 'Bearer ' + credential);
    }
    for (const credential of ['a'.repeat(31), 'sub_' + 'a'.repeat(43), 'Bearer ' + bareToken, bareToken + '\n', ' ' + bareToken, '<'.repeat(43)]) assert.equal(f.bank.isValidToken(credential), false);
});

test('official authenticated requests declare the script and release version while keeping API v1 routes', async () => {
    const f = fixture([{ body: { code: 'OK', cost: 0, data: balance } }, { body: { code: 'OK', cost: 0, protocol_version: '1', data: { ai } } }, { body: answer }]);
    f.bank.setToken(bareToken);
    await f.bank.refreshBalance(); await f.bank.refreshCapabilities(); await f.bank.search(query);
    assert.deepEqual(f.requests.map(request => new URL(request.url).pathname), ['/api/v1/balance', '/api/v1/capabilities', '/api/v1/search']);
    for (const request of f.requests) {
        assert.equal(request.headers['X-Yisou-Client'], 'yisou-script');
        assert.equal(request.headers['X-Yisou-Client-Version'], require('../src/metadata.json').version);
        assert.equal(request.headers.Authorization, 'Bearer ' + bareToken);
        assert.equal(Object.keys(request.headers).some(name => /device|fingerprint|install/i.test(name)), false);
    }
    assert.deepEqual(JSON.parse(f.requests.at(-1).data), { ...query, use_ai: false });
});

test('API base is fixed to official https://api.sanzwk.com and attaches official-source attribution headers', async () => {
    const f = fixture();
    assert.equal(f.bank.base(), 'https://api.sanzwk.com');
    assert.equal(f.bank.setBase, undefined);
    f.values.set('yixueQuestionBankBase', 'https://custom.example');
    assert.equal(f.bank.base(), 'https://api.sanzwk.com');
    await f.bank.search(query);
    assert.equal(f.requests[0].headers['X-Yisou-Client'], 'yisou-script');
});

test('prefix-free credentials echoed in request diagnostics never enter logs or metadata', async () => {
    const f = fixture([{ body: { ...answer, idempotency_key: bareToken }, headers: 'X-Request-ID: debug-' + bareToken }]);
    f.bank.setToken(bareToken);
    const result = await f.bank.search(query);
    assert.equal(result.code, 1);
    assert.equal(JSON.stringify(result.metadata).includes(bareToken), false);
    assert.equal(result.metadata.idempotency_key, undefined);
});
test('same-account balance refresh is shared, throttled and free', async () => {
    const f = fixture([{ body: { code: 'OK', cost: 0, data: { ...balance, vip_level: 2, plan_name: 'SVIP' } } }]);
    let updates = 0; const unsubscribe = f.bank.onBalanceChange(() => updates++);
    f.bank.onBalanceChange(() => { throw new Error('observer'); });
    const [one, two] = await Promise.all([f.bank.refreshBalance(), f.bank.refreshBalance()]);
    assert.deepEqual(one, two); assert.equal(one.data.vip_level, 2);
    await f.bank.refreshBalance({ force: true }); assert.equal(f.requests.length, 1);
    assert.match(f.bank.balanceLabel(), /100.*90\/200.*北京时间/);
    assert.ok(updates > 1); unsubscribe();
});
for (const patch of [{}, { vip_level: 0 }, { vip_level: 99 }, { vip_level: '3' }, { member: false, vip_level: 3 }]) test(`optional membership tier is trusted only when valid: ${JSON.stringify(patch)}`, async () => {
    const f = fixture([{ body: { code: 'OK', cost: 0, data: { ...balance, ...patch } } }]);
    assert.equal((await f.bank.refreshBalance()).data.vip_level, undefined);
});
for (const status of [401, 403, 404, 429, 526]) test(`balance failure ${status} leaves a usable retry state`, async () => {
    const f = fixture([{ status }]); const state = await f.bank.refreshBalance();
    assert.ok(state.error); assert.equal(state.loading, false); assert.equal(state.data, null);
    assert.match(f.bank.balanceLabel(), /查询失败/);
    if ([404, 429].includes(status)) { await f.bank.refreshBalance({ force: true }); assert.equal(f.requests.length, 1); }
});
test('malformed balances and stale account replies cannot overwrite the new account', async () => {
    const f = fixture([{ body: { code: 'OK', cost: 0, data: { ...balance, daily_remaining: 900 } } }, null]);
    assert.match((await f.bank.refreshBalance()).error, /格式/);
    f.advance(2000); const pending = f.bank.refreshBalance({ force: true }); const old = f.requests.at(-1);
    f.bank.setToken(nextToken); old.onload({ status: 200, responseText: JSON.stringify({ code: 'OK', cost: 0, data: balance }) });
    await pending; assert.equal(f.bank.balanceState().data, null);
    f.values.set('shenchanranToken', 'invalid'); assert.match((await f.bank.refreshBalance()).error, /Token/);
});
test('AI capability refresh validates its zero-cost protocol without showing model or point cost', async () => {
    const f = fixture([{ body: { code: 'OK', cost: 0, protocol_version: '1', data: { ai } } }]);
    await Promise.all([f.bank.refreshCapabilities(), f.bank.refreshCapabilities()]);
    assert.equal(f.bank.capabilitiesLabel(), 'AI 可用');
    assert.doesNotMatch(f.bank.capabilitiesLabel(), /默认模型|积分/);
    await f.bank.refreshCapabilities({ force: true }); assert.equal(f.requests.length, 1);
});
for (const status of [401, 403, 404, 429, 526]) test(`AI capability failure ${status} is recoverable`, async () => {
    const f = fixture([{ status }]); const state = await f.bank.refreshCapabilities();
    assert.ok(state.error); assert.equal(state.loading, false); assert.match(f.bank.capabilitiesLabel(), /失败|暂未|频繁|无法|未获授权/);
});
test('invalid AI capability combinations do not advertise unavailable service', async () => {
    const f = fixture([{ body: { code: 'OK', cost: 0, protocol_version: '1', data: { ai: { ...ai, ready: false } } } }]);
    assert.equal((await f.bank.refreshCapabilities()).data, null);
    f.values.set('shenchanranToken', ''); await f.bank.refreshCapabilities(); assert.match(f.bank.capabilitiesLabel(), /连接/);
});
test('search success normalizes answer, usage, metadata and safe request IDs', async () => {
    const f = fixture([{ body: answer, headers: 'X-Request-ID: support-123' }]);
    const result = await f.bank.search(query);
    assert.equal(result.code, 1); assert.equal(result.data, '甲'); assert.equal(result.metadata.request_id, 'support-123');
    assert.equal(result.metadata.record_id, 123); assert.equal(result.analysis, '说明'); assert.match(f.bank.usageLabel(), /1\s*积分/);
    assert.equal(Object.keys(f.values.get('yixuePendingSearches')).length, 0);
    assert.equal(f.requests[0].redirect, 'error'); assert.equal(f.requests[0].anonymous, true);
});
test('ys_ credentials echoed as diagnostic IDs are suppressed', async () => {
    const f = fixture([{ body: { ...answer, idempotency_key: token }, headers: 'X-Request-ID: ' + token }]);
    const result = await f.bank.search(query);
    assert.notEqual(result.metadata.request_id, token); assert.equal(result.metadata.idempotency_key, undefined);
});
for (const status of [401, 402, 403]) test(`search ${status} stops repeated requests until resumed`, async () => {
    const f = fixture([{ status }]); const result = await f.bank.search(query);
    assert.equal(result.fatal, true); assert.equal(await f.bank.search(query), result); assert.equal(f.requests.length, 1);
    f.bank.resume(); assert.equal((await f.bank.search(query)).code, 1);
});
test('search 429 backs off with same idempotency key up to 2 retries before blocking until resumed', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const f = fixture([{ status: 429 }, { status: 429 }, { status: 429 }, { body: answer }]);
    const pending = f.bank.search(query);
    await new Promise(setImmediate);
    t.mock.timers.tick(3000);
    await new Promise(setImmediate);
    t.mock.timers.tick(5000);
    const result = await pending;
    assert.equal(result.fatal, true);
    assert.equal(f.requests.length, 3);
    assert.equal(new Set(f.requests.map(r => r.headers['Idempotency-Key'])).size, 1);
    assert.equal(await f.bank.search(query), result);
    f.bank.resume();
    assert.equal((await f.bank.search(query)).code, 1);
});
for (const code of ['NOT_FOUND', 'UPSTREAM_ERROR', 'ALREADY_DELIVERED', 'INTERRUPTED']) test(`search business outcome ${code} preserves billing semantics`, async () => {
    const f = fixture([{ body: { code, cost: 0, ai_attempted: true, failure_reason: 'no_authorized_source' } }]);
    const result = await f.bank.search({ ...query, use_ai: true });
    assert.equal(result.code, 0); assert.equal(result.fatal, false);
    assert.equal(Object.keys(f.values.get('yixuePendingSearches')).length, 0);
});
for (const response of [{ status: 526 }, { raw: '{broken' }, { finalUrl: 'https://untrusted.example/' }, { event: 'onerror' }, { event: 'onabort' }, { throw: true }]) test(`uncertain transport result retains the request key: ${JSON.stringify(response)}`, async () => {
    const f = fixture([response, {}]);
    assert.equal((await f.bank.search(query)).code, 0);
    assert.equal((await f.bank.search(query)).code, 1);
    const searches = f.requests.filter(request => request.method === 'POST');
    assert.equal(searches[0].headers['Idempotency-Key'], searches[1].headers['Idempotency-Key']);
});
test('an AI search gets a longer response window and retries a timeout once with the same request', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const f = fixture([null, { body: answer }]);
    const waits = [];
    const pending = f.bank.search({ ...query, use_ai: true }, { onTimeoutRetry: ms => waits.push(ms) });
    assert.equal(f.requests[0].timeout, 180000);
    t.mock.timers.tick(180000);
    await new Promise(setImmediate);
    assert.deepEqual(waits, [5000]);
    t.mock.timers.tick(4999);
    assert.equal(f.requests.length, 1);
    t.mock.timers.tick(1);
    assert.equal((await pending).data, '甲');
    assert.equal(f.requests.length, 2);
    const [first, retry] = f.requests;
    assert.equal(retry.timeout, 30000);
    assert.equal(first.url, retry.url);
    assert.deepEqual(first.headers, retry.headers);
    assert.equal(first.data, retry.data);
});

test('a second search timeout returns the error and keeps the key for manual retry', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const f = fixture([{ event: 'ontimeout' }, { event: 'ontimeout' }, { body: answer }]);
    const pending = f.bank.search(query);
    assert.equal(f.requests[0].timeout, 150000);
    await new Promise(setImmediate);
    t.mock.timers.tick(5000);
    assert.match((await pending).msg, /超时/);
    assert.equal(f.requests.length, 2);
    assert.equal(Object.keys(f.values.get('yixuePendingSearches')).length, 1);
    assert.equal((await f.bank.search(query)).data, '甲');
    assert.equal(new Set(f.requests.map(request => request.headers['Idempotency-Key'])).size, 1);
});

test('stopping during a search timeout wait cancels the retry and keeps the pending key', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const f = fixture([{ event: 'ontimeout' }]);
    const controller = new AbortController();
    const pending = f.bank.search(query, { signal: controller.signal });
    const stopped = assert.rejects(pending, { name: 'AbortError' });
    await new Promise(setImmediate);
    controller.abort();
    await stopped;
    t.mock.timers.tick(5000);
    assert.equal(f.requests.length, 1);
    assert.equal(Object.keys(f.values.get('yixuePendingSearches')).length, 1);
});

test('a search timeout does not retry with credentials from a replaced account', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const f = fixture([{ event: 'ontimeout' }]);
    const pending = f.bank.search(query);
    await new Promise(setImmediate);
    f.bank.setToken(nextToken);
    t.mock.timers.tick(5000);
    assert.equal((await pending).fatal, true);
    assert.equal(f.requests.length, 1);
});

test('a search timeout does not retry a request already resolved by another lookup', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const f = fixture([{ event: 'ontimeout' }, { body: answer }]);
    const pending = f.bank.search(query);
    await new Promise(setImmediate);
    assert.equal((await f.bank.search(query)).data, '甲');
    t.mock.timers.tick(5000);
    assert.match((await pending).msg, /查询结果/);
    assert.equal(f.requests.length, 2);
});

test('validation errors, protocol mismatches and account replacement cannot deliver stale answers', async () => {
    const f = fixture([{ status: 422 }, { body: { ...answer, protocol_version: '2' } }, null]);
    assert.match((await f.bank.search(query)).msg, /校验/);
    assert.equal((await f.bank.search(query)).reason, 'protocol-mismatch');
    f.bank.resume(); const pending = f.bank.search(query); const old = f.requests.at(-1);
    f.bank.setToken(nextToken); old.onload({ status: 200, responseText: JSON.stringify(answer) });
    assert.equal((await pending).fatal, true);
});
test('empty questions, malformed answers, oversize queues and disconnected accounts fail clearly', async () => {
    const f = fixture([{ body: { code: 'OK', data: [] } }, { body: { code: 'NEW_STATUS' } }]);
    assert.equal((await f.bank.search({ ...query, title: '' })).code, 0);
    assert.match((await f.bank.search(query)).msg, /缺少答案/);
    assert.equal((await f.bank.search(query)).reason, 'unknown-response');
    f.values.set('yixuePendingSearches', Object.fromEntries(Array.from({ length: 100 }, (_, i) => [i, { key: 'existing-' + i, at: i + 1 }])));
    const overflow = await f.bank.search({ ...query, title: 'another' });
    assert.notEqual(overflow.fatal, true);
    assert.ok(Object.keys(f.values.get('yixuePendingSearches')).length <= 100);
    f.values.set('shenchanranToken', ''); assert.equal((await f.bank.search(query)).fatal, true);
});
test('health and answer contribution endpoints use the new API origin', async () => {
    const f = fixture([{ body: { status: 'ok' } }, { body: { token: 'sub_' + 'x'.repeat(40) } }, { body: { ok: true } }]);
    assert.equal(await f.bank.health(), true);
    await f.bank.provisionSubmission(); await f.bank.submitQuestions('sub_' + 'x'.repeat(40), { items: [] }, 'submission-123456789');
    assert.ok(f.requests.every(r => r.url.startsWith('https://api.sanzwk.com/')));
    assert.equal(f.bank.website(), 'https://tk.sanzwk.com');
});
test('the API hostname migration reuses an unresolved request key from the old official host', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const f = fixture([{ status: 409 }, { status: 409 }, { status: 409 }]);
    const revision = 'existing-revision';
    f.values.set('yixueTokenRevision', revision);
    const oldIdentity = JSON.stringify(['https://tk.sanzwk.com', revision, { ...query, use_ai: false }]);
    f.values.set('yixuePendingSearches', { [oldIdentity]: 'previous-query-123456789' });
    const pending = f.bank.search(query);
    await new Promise(setImmediate);
    t.mock.timers.tick(1500);
    await new Promise(setImmediate);
    t.mock.timers.tick(1500);
    const result = await pending;
    assert.equal(result.code, 0);
    assert.equal(f.requests.length, 3);
    assert.equal(new Set(f.requests.map(r => r.headers['Idempotency-Key'])).size, 1);
    assert.equal(f.requests[0].headers['Idempotency-Key'], 'previous-query-123456789');
    assert.equal(Object.keys(f.values.get('yixuePendingSearches')).length, 1);
});
test('capabilities accepts future AI model names and forced balance refresh clears 402/429 block', async () => {
    const f = fixture([
        { body: { code: 'OK', cost: 0, protocol_version: '1', data: { ai: { enabled: true, allowed: true, ready: true, effective_model: 'deepseek-v5-pro', price_points: 2, disabled_reason: 'none' } } } },
        { status: 402, body: { detail: 'insufficient' } },
        { body: { code: 'OK', cost: 0, data: { points: 50, member: false, member_until: 0, daily_limit: 0, daily_remaining: 0 } } },
        { body: answer },
    ]);
    const cap = await f.bank.refreshCapabilities({ force: true });
    assert.equal(cap.data.effective_model, 'deepseek-v5-pro');
    const blocked = await f.bank.search(query);
    assert.equal(blocked.fatal, true);
    await f.bank.refreshBalance({ force: true });
    const recovered = await f.bank.search(query);
    assert.equal(recovered.code, 1);
});

for (const [options, delivered, expectedIndex] of [[['对', '错'], '对', 0], [['对', '错'], '错', 1], [['错误', '正确'], '正确', 1]]) {
    test('current question-bank judgment delivery matches the current option body: ' + options.join('/') + ' => ' + delivered, async () => {
        const f = fixture([{ body: { ...answer, data: [{ answer: delivered, answer_format: 'text' }] } }]);
        const question = { title: '判断题交付兼容', options, type: 'judge' };
        const result = await f.bank.search(question);
        assert.equal(result.code, 1);
        assert.equal(result.data, delivered);
        const matched = require('../src/questions/matcher').matchAnswer(question, result.data, { answerFormat: result.answer_format });
        assert.deepEqual(matched.indices, [expectedIndex]);
        assert.equal(f.requests.length, 1);
        assert.deepEqual(JSON.parse(f.requests[0].data).options, options);
    });
}

test('2026-12-22 protocol: full type aliases, empty options for fill/answer, noise cleaning, ai_model, and short-answer ### preservation', async () => {
    const shortBody = { ...answer, data: [{ answer: '### 一、原因\n第一点\n第二点', answer_format: 'text', analysis: '分点作答' }] };
    const multiBody = { ...answer, data: [{ answer: '甲###乙', answer_format: 'text' }] };
    const f = fixture([
        { body: shortBody },
        { body: multiBody },
        { body: answer },
        { body: { code: 'OK', cost: 0, data: { points: 20, member: false, daily_limit: 0, daily_remaining: 0 } } },
    ]);
    const shortRes = await f.bank.search({
        title: '【名词解释】简述原理',
        type: 'Short_Answer',
        options: ['填写答案 段落arial16px点击上传x [媒体]', '不应出现的选项'],
        use_ai: true,
        ai_model: 'glm-5.2',
    });
    assert.equal(shortRes.code, 1);
    assert.equal(shortRes.data, '### 一、原因\n第一点\n第二点');
    const shortSent = JSON.parse(f.requests[0].data);
    assert.deepEqual(shortSent, { title: '【名词解释】简述原理', options: [], type: 'answer', use_ai: true, ai_model: 'glm-5.2' });

    const multiRes = await f.bank.search({
        title: '【不定项】选择正确项',
        type: '不定项选择题',
        options: ['\u200b甲', '填写答案', '段落 arial 16px', '点击上传 x [媒体]', '乙'],
        use_ai: false,
        ai_model: 'ignored-when-ai-off',
    });
    assert.equal(multiRes.code, 1);
    assert.equal(multiRes.data, '甲#!#乙');
    assert.deepEqual(JSON.parse(f.requests[1].data), { title: '【不定项】选择正确项', options: ['甲', '乙'], type: 'multiple', use_ai: false });

    await f.bank.search({ title: '填空测试', type: 'BLANK', options: ['上传附件', '噪声'] });
    assert.deepEqual(JSON.parse(f.requests[2].data).options, []);
    assert.equal(JSON.parse(f.requests[2].data).type, 'fill');

    const bal = await f.bank.refreshBalance({ force: true });
    assert.equal(bal.data.points, 20);
    assert.equal(bal.data.member_until, 0);
});

test('409 conflict and 429 rate-limit recover cleanly on retry with the same idempotency key', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const f = fixture([{ status: 409 }, { body: answer }, { status: 429 }, { body: answer }]);
    const first = f.bank.search(query);
    await new Promise(setImmediate);
    t.mock.timers.tick(1500);
    assert.equal((await first).code, 1);
    assert.equal(f.requests[0].headers['Idempotency-Key'], f.requests[1].headers['Idempotency-Key']);

    const second = f.bank.search({ ...query, title: '限流恢复测试' });
    await new Promise(setImmediate);
    t.mock.timers.tick(3000);
    assert.equal((await second).code, 1);
    assert.equal(f.requests[2].headers['Idempotency-Key'], f.requests[3].headers['Idempotency-Key']);
});

test('ALREADY_DELIVERED replays locally cached first result for the same idempotency key without re-charging', async () => {
    const f = fixture([
        { body: { ...answer, saved: false, data: [{ answer: '甲', answer_format: 'text' }] } },
        { body: { code: 'ALREADY_DELIVERED', cost: 0 } },
    ]);
    const revision = 'fixed-rev';
    f.values.set('yixueTokenRevision', revision);
    const identity = JSON.stringify(['https://api.sanzwk.com', revision, { ...query, use_ai: false }]);
    f.values.set('yixuePendingSearches', { [identity]: { key: 'same-idem-key-123456', at: 10000 } });
    const first = await f.bank.search(query);
    assert.equal(first.code, 1);
    assert.equal(first.data, '甲');
    f.values.set('yixuePendingSearches', { [identity]: { key: 'same-idem-key-123456', at: 10000 } });
    const replayed = await f.bank.search(query);
    assert.equal(replayed.code, 1);
    assert.equal(replayed.data, '甲');
    assert.equal(f.requests.length, 2);
    assert.equal(f.requests[0].headers['Idempotency-Key'], f.requests[1].headers['Idempotency-Key']);
});
