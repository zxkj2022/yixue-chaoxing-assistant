// ==UserScript==
// @name          易学网课助手｜超星学习通·知到智慧树｜全能题库·章节任务辅助
// @namespace     易学团队
// @version       1.2.0
// @description   🏆【易学·超星学习通助手】🚀 支持超星学习通、兼容知到智慧树！【📚题库 + 🤖AI双引擎】支持单选、多选、判断、填空题智能查询与辅助填写，题库匹配结合AI参考答案，轻松应对学习难题！【⚡智能课程辅助】视频倍速播放、自动切换章节任务、文档图书任务辅助、章节测验自动填写；兼容的作业与考试页面支持智能查题、辅助填写及自动切换下一题！【🎯便捷操作】可视化控制台、实时运行日志、悬浮窗控制、任务自由开关！一键安装，简单易用，脚本本体免费，持续维护优化！
// @author        三街网络
// @copyright     2026 三街网络，保留所有权利
// @antifeature   payment 脚本本身免费使用，题库查询及 AI 服务可能收费，具体以题库积分或会员套餐规则为准；可关闭答题功能。
// @supportURL    https://scriptcat.org/zh-CN/script-show-page/8747/issue
// @homepageURL   https://www.yxzs.love/
// @updateURL     https://yixue.zy1314520.eu.org/yixue.meta.js
// @downloadURL   https://yixue.zy1314520.eu.org/yixue.user.js
// @icon          https://www.yxzs.love/assets/yixue-logo.png?v=20261028
// @icon64        https://www.yxzs.love/assets/yixue-logo.png?v=20261028
// @run-at        document-end
// @storageName   易学团队
// @match         *://*.chaoxing.com/*
// @match         *://*.zhihuishu.com/*
// @match         *://*.xueyinonline.com/*
// @match         *://*.polymas.com/*
// @match         *://mooc.s.ecust.edu.cn/*
// @match         *://mooc1.cqrspx.cn/*
// @match         *://mooc1.cugbonline.cn/*
// @match         *://mooc1.ecnusole.com/*
// @match         *://mooc1.gdhkmooc.com/*
// @match         *://mooc1.hncj.edu.cn/*
// @match         *://mooc1.hnsyu.net/*
// @match         *://mooc1.hnust.edu.cn/*
// @match         *://mooc1.hnvist.cn/*
// @match         *://mooc1.jxjyzx.xust.edu.cn/*
// @match         *://mooc1.ntu.edu.cn/*
// @match         *://mooc1.qutjxjy.cn/*
// @match         *://mooc1.wht.zjelib.cn/*
// @match         *://mooc1.wljx.hfut.edu.cn/*
// @match         *://mooc1.xust.edu.cn/*
// @match         *://mooc1.xynu.edu.cn/*
// @match         *://mooc1.ynny.cn/*
// @match         *://mooc1.zut.edu.cn/*
// @match         *://stat2-ans.cqrspx.cn/*
// @match         *://stat2-ans.cugbonline.cn/*
// @match         *://stat2-ans.ecnusole.com/*
// @match         *://stat2-ans.gdhkmooc.com/*
// @match         *://stat2-ans.hncj.edu.cn/*
// @match         *://stat2-ans.hnsyu.net/*
// @match         *://stat2-ans.hnust.edu.cn/*
// @match         *://stat2-ans.hnvist.cn/*
// @match         *://stat2-ans.istudy.szpu.edu.cn/*
// @match         *://stat2-ans.jxjyzx.xust.edu.cn/*
// @match         *://stat2-ans.jxzsxx.jxrtvu.com/*
// @match         *://stat2-ans.ntu.edu.cn/*
// @match         *://stat2-ans.qutjxjy.cn/*
// @match         *://stat2-ans.wht.zjelib.cn/*
// @match         *://stat2-ans.wljx.hfut.edu.cn/*
// @match         *://stat2-ans.xust.edu.cn/*
// @match         *://stat2-ans.xynu.edu.cn/*
// @match         *://stat2-ans.ynny.cn/*
// @match         *://stat2-ans.zut.edu.cn/*
// @match         *://webvpn.ahmu.edu.cn/*
// @grant         unsafeWindow
// @grant         GM_xmlhttpRequest
// @grant         GM_info
// @grant         GM_getValue
// @grant         GM_setValue
// @grant         GM_registerMenuCommand
// @connect       chaoxing.com
// @connect       xueyinonline.com
// @connect       zhihuishu.com
// @connect       polymas.com
// @connect       api.sanzwk.com
// @connect       tk.sanzwk.com
// @connect       yixue.zy1314520.eu.org
// @connect       127.0.0.1
// @connect       localhost
// @connect       ahmu.edu.cn
// @connect       cqrspx.cn
// @connect       cugbonline.cn
// @connect       ecnusole.com
// @connect       ecust.edu.cn
// @connect       gdhkmooc.com
// @connect       hfut.edu.cn
// @connect       hncj.edu.cn
// @connect       hnsyu.net
// @connect       hnust.edu.cn
// @connect       hnvist.cn
// @connect       jxrtvu.com
// @connect       ntu.edu.cn
// @connect       qutjxjy.cn
// @connect       szpu.edu.cn
// @connect       xust.edu.cn
// @connect       xynu.edu.cn
// @connect       ynny.cn
// @connect       zjelib.cn
// @connect       zut.edu.cn
// @license       禁止二开
// @include       /^https?:\/\/(?:mooc[12](?:-ans|-api|-[0-9]+)?|stat[12]-ans)\.(?:[a-z0-9-]+\.)+edu\.cn(?::[0-9]+)?\//
// @include       /^https?:\/\/(?:webvpn[0-9]*|vpn[0-9]*)\.(?:[a-z0-9-]+\.)+edu\.cn(?::[0-9]+)?\/https?\/(?:[0-9]{1,5}\/)?[a-z0-9._-]+\/(?:(?:mooc(?:[12]-ans|-ans)?|exam-ans|work-ans|stat[12]-ans)\/)?(?:mycourse|knowledge|ananas|work|exam|mooc2|course|modules|api\/work|page\/quiz)(?:\/|[?#]|$)/
// ==/UserScript==
(function () {
'use strict';

const modules = {
"core/question-bank.js": function (module, exports, require) {
'use strict';
const { abortError, delay } = require('./primitives');
const { version: clientVersion } = require('../metadata.json');
const SEARCH_TIMEOUT_MS = 150000;
const AI_SEARCH_TIMEOUT_MS = 180000;
const SEARCH_RETRY_DELAY_MS = 5000;
const SEARCH_RETRY_TIMEOUT_MS = 30000;
// Standalone transport: the page code below consumes a normalized answer string.
function createQuestionBankClient({ request, getValue, setValue, toText = value => String(value ?? ''), now = () => Date.now() }) {
    const defaultBase = 'https://api.sanzwk.com';
    const legacyBase = 'https://tk.sanzwk.com';
    const canonicalBase = value => value === legacyBase ? defaultBase : value;
    const tokenKey = 'shenchanranToken';
    const pendingKey = 'yixuePendingSearches';
    let blocked = null;
    let usage = '尚未查询题目';
    let balance = null, balanceError = '', balanceIdentity = '', balanceEpoch = 0;
    let balanceFlight = null, balanceAttempt = null, balanceRetryAt = 0, balanceUpdatedAt = 0;
    const balanceListeners = new Set();
    let compatibilityUntil = 0, compatibilityProbeAfter = 0, compatibilityFlight = null, routeEpoch = 0;
    const resetRoute = () => { routeEpoch++; compatibilityUntil = 0; compatibilityProbeAfter = 0; compatibilityFlight = null; };
    let capability = null, capabilityError = '', capabilityIdentity = '', capabilityFlight = null, capabilityAttempt = null, capabilityRetryAt = 0, capabilityUpdatedAt = 0, capabilityEpoch = 0;
    const aiReasons = { account_disabled: '账户未开启 AI，请到题库账户设置开启', plan_disallowed: '当前套餐不允许 AI', service_unavailable: 'AI 服务未就绪', unsupported_model: '当前 AI 模型暂不支持', insufficient_points: 'AI 所需积分不足', not_requested: '本次未请求 AI', answer_found: '普通题源已命中，无需 AI', cache_hit: '使用 AI 缓存结果', interrupted: 'AI 查询已中断', query_error: '查询异常，未完成 AI 查询', none: 'AI 可用' };
    const notifyBalance = () => { for (const listener of balanceListeners) { try { listener(); } catch (_) {} } };
    const resetBalance = () => {
        capabilityEpoch++;
        capability = null; capabilityError = ''; capabilityIdentity = ''; capabilityFlight = null; capabilityAttempt = null; capabilityRetryAt = 0; capabilityUpdatedAt = 0;
        balanceEpoch++;
        balance = null; balanceError = ''; balanceIdentity = ''; balanceFlight = null;
        balanceAttempt = null; balanceRetryAt = 0; balanceUpdatedAt = 0;
        notifyBalance();
    };
    const uuid = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('');
    const base = () => defaultBase;
    const isValidToken = value => typeof value === 'string' && value === value.trim() && !value.startsWith('sub_')
        && /^(?:(?:ys|tk)_[A-Za-z0-9_-]{32,128}|[A-Za-z0-9_-]{43})$/.test(value);
    const getToken = () => {
        const token = getValue(tokenKey, '');
        const origin = getValue('yixueApiTokenOrigin', defaultBase);
        return canonicalBase(origin) === defaultBase && isValidToken(token) ? token : '';
    };
    const clearCollection = () => {
        setValue('yixueSubmissionToken', '');
        setValue('yixueSubmissionConsent', false);
        setValue('yixueSubmissionSeen', '');
        for (const key of ['yixueSubmissionOwner', 'yixueSubmissionHistory', 'yixueSubmissionRetry', 'yixueSubmissionProvision', 'yixueSubmissionNext']) setValue(key, null);
    };
    const setToken = value => {
        if (!isValidToken(value)) throw new Error('请完整复制题库「脚本接入」中的 Token；支持新版无前缀 Token，也兼容已有 ys_、tk_ Token。');
        if (value !== getToken()) {
            setValue(pendingKey, {});
            setValue('yixueTokenRevision', uuid());
            clearCollection();
            usage = '尚未查询题目';
            resetBalance();
        }
        setValue(tokenKey, value);
        setValue('yixueApiTokenOrigin', defaultBase);
        blocked = null;
    };
    const routeState = () => {
        const compatibility = now() < compatibilityUntil;
        return { primary: defaultBase, activeOrigin: compatibility ? legacyBase : defaultBase, compatibility };
    };
    const classifyRequestError = error => {
        const message = (typeof error === 'string' ? error : [error?.error, error?.message].filter(value => typeof value === 'string').join(' ')).slice(0, 2000);
        if (/permission|refused to connect|not (?:permitted|allowed)|whitelist|blacklist/i.test(message)) return 'permission';
        if (/certificate|err_cert_|\bssl\b|\btls\b/i.test(message)) return 'tls';
        return 'network';
    };
    const requestErrorLabel = (response, formatMessage = '接口响应格式不匹配') => {
        if (response.status === 526) return '题库证书校验失败（HTTP 526），请联系题库管理员检查接口证书。';
        if (response.status === 525) return '题库 HTTPS 握手失败（HTTP 525），请联系题库管理员检查接口证书。';
        if (response.reason === 'permission') return '脚本管理器未授予题库连接权限，请允许连接 ' + new URL(base()).hostname + '。';
        if (response.reason === 'tls') return '题库 HTTPS 证书连接失败，请检查接口证书后重试。';
        if (response.reason === 'timeout') return '题库请求超时，请检查网络后刷新重试。';
        if (response.reason === 'redirect') return '题库接口跳转到其他域名，已停止请求，请检查 API 地址。';
        if (response.status === 200) return formatMessage;
        if (Number.isInteger(response.status) && response.status >= 400) return '题库服务返回 HTTP ' + response.status + '，请稍后重试。';
        return '网络连接失败，请检查网络和题库连接权限后重试。';
    };
    const rawJsonRequest = (path, { method = 'GET', body, token = '', idempotencyKey = '', timeout = 120000, signal, origin = base() } = {}) => new Promise(resolve => {
        let handle, settled = false;
        const requestId = idempotencyKey || uuid();
        const finish = result => { if (!settled) { settled = true; clearTimeout(timer); signal?.removeEventListener('abort', cancel); resolve({ request_id: requestId, ...result }); } };
        const cancel = () => { finish({ status: 0, aborted: true }); try { handle?.abort(); } catch (_) {} };
        // anonymous/redirect may use fetch mode, where the extension's timeout is ignored.
        const timer = setTimeout(() => { finish({ status: 0, reason: 'timeout' }); try { handle?.abort(); } catch (_) {} }, timeout);
        if (signal?.aborted) { cancel(); return; }
        signal?.addEventListener('abort', cancel, { once: true });
        const headers = { Accept: 'application/json', 'X-Request-ID': requestId };
        if (body !== undefined) headers['Content-Type'] = 'application/json';
        if (token) headers.Authorization = 'Bearer ' + token;
        if (token && [defaultBase, legacyBase].includes(origin)) {
            headers['X-Yisou-Client'] = 'yisou-script';
            headers['X-Yisou-Client-Version'] = clientVersion;
        }
        if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
        try {
            handle = request({
                method, url: origin + path, headers, anonymous: true, redirect: 'error', timeout,
                ...(body === undefined ? {} : { data: JSON.stringify(body) }),
                onload: response => {
                    let responseId = requestId;
                    try {
                        if (response.finalUrl && new URL(response.finalUrl).origin !== origin) return finish({ status: 0, reason: 'redirect' });
                        const ids = typeof response.responseHeaders === 'string' ? response.responseHeaders.split(/\r?\n/).filter(line => /^x-request-id:/i.test(line)).map(line => line.slice(line.indexOf(':') + 1).trim()) : [];
                        if (ids.length === 1 && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$/.test(ids[0]) && !/^(?:ys_|tk_|sub_)/.test(ids[0]) && !(token && ids[0].includes(token))) responseId = ids[0];
                        const payload = JSON.parse(response.responseText);
                        finish({ status: response.status, body: payload && typeof payload === 'object' ? payload : {}, request_id: responseId });
                    } catch (_) { finish({ status: response.status || 0, reason: 'format', request_id: responseId }); }
                },
                onerror: error => finish({ status: 0, reason: classifyRequestError(error) }), ontimeout: () => finish({ status: 0, reason: 'timeout' }), onabort: () => finish({ status: 0, reason: 'aborted' }),
            });
        } catch (error) { finish({ status: 0, reason: classifyRequestError(error) }); }
    });
    const ensureCompatibility = () => {
        if (base() !== defaultBase) return Promise.resolve(false);
        if (routeState().compatibility) return Promise.resolve(true);
        if (compatibilityFlight) return compatibilityFlight.promise;
        if (now() < compatibilityProbeAfter) return Promise.resolve(false);
        compatibilityProbeAfter = now() + 10000;
        const flight = { epoch: routeEpoch, promise: null };
        compatibilityFlight = flight;
        flight.promise = rawJsonRequest('/api/health', { origin: legacyBase, timeout: 5000 }).then(response => {
            if (flight.epoch !== routeEpoch || base() !== defaultBase || response.status !== 200 || response.body?.status !== 'ok') return false;
            compatibilityUntil = now() + 60000;
            notifyBalance();
            return true;
        }).finally(() => { if (compatibilityFlight === flight) compatibilityFlight = null; });
        return flight.promise;
    };
    const waitForCompatibility = signal => {
        const pending = ensureCompatibility();
        if (!signal) return pending;
        return new Promise(resolve => {
            const finish = result => { signal.removeEventListener('abort', cancel); resolve(result); };
            const cancel = () => finish(false);
            signal.addEventListener('abort', cancel, { once: true });
            pending.then(finish, () => finish(false));
            if (signal.aborted) cancel();
        });
    };
    const jsonRequest = async (path, options = {}) => {
        const configured = base(), owner = getToken(), epoch = routeEpoch, origin = routeState().activeOrigin;
        const response = await rawJsonRequest(path, { ...options, origin });
        const certificateFailure = [525, 526].includes(response.status) || response.reason === 'tls';
        if (options.signal?.aborted) return { ...response, aborted: true };
        if (origin !== defaultBase || !certificateFailure || configured !== base()) return response;
        const available = await waitForCompatibility(options.signal);
        if (options.signal?.aborted) return { ...response, aborted: true };
        if (!available || epoch !== routeEpoch || configured !== base() || owner !== getToken()) return response;
        return rawJsonRequest(path, { ...options, origin: legacyBase });
    };
    const failure = (msg, fatal = false) => ({ code: 0, data: '', msg, fatal });
    const searchMetadata = response => {
        const body = response.body || {};
        const metadata = { http_status: response.status, request_id: response.request_id };
        if (['OK', 'NOT_FOUND', 'UPSTREAM_ERROR', 'ALREADY_DELIVERED', 'INTERRUPTED'].includes(body.code)) metadata.business_code = body.code;
        if (Number.isSafeInteger(body.record_id) && body.record_id > 0) metadata.record_id = body.record_id;
        if (body.protocol_version === '1') metadata.protocol_version = '1';
        if (['local', 'upstream'].includes(body.source)) metadata.source = body.source;
        if (typeof body.is_ai === 'boolean') metadata.is_ai = body.is_ai;
        if (Number.isSafeInteger(body.cost) && body.cost >= 0) metadata.cost = body.cost;
        if (['points', 'member'].includes(body.bucket)) metadata.bucket = body.bucket;
        if (typeof body.saved === 'boolean') metadata.saved = body.saved;
        for (const key of ['ai_requested', 'ai_attempted']) if (typeof body[key] === 'boolean') metadata[key] = body[key];
        if (Object.hasOwn(aiReasons, body.ai_skip_reason)) metadata.ai_skip_reason = body.ai_skip_reason;
        if (['none', 'source_unavailable', 'no_answer', 'no_authorized_source', 'sources_unconfigured', 'interrupted'].includes(body.failure_reason)) metadata.failure_reason = body.failure_reason;
        if (typeof body.idempotency_key === 'string' && /^[A-Za-z0-9_-]{16,100}$/.test(body.idempotency_key) && !/^(?:ys_|tk_|sub_)/.test(body.idempotency_key) && !(getToken() && body.idempotency_key.includes(getToken()))) metadata.idempotency_key = body.idempotency_key;
        return metadata;
    };
    const supportLabel = metadata => '（' + [metadata.record_id ? '查询记录：' + metadata.record_id : '', metadata.request_id ? '请求编号：' + metadata.request_id : ''].filter(Boolean).join('；') + '）';
    const currentBalanceIdentity = () => base() + '\n' + getToken();
    const capabilitiesState = () => capabilityIdentity === currentBalanceIdentity()
        ? { data: capability ? { ...capability } : null, error: capabilityError, updatedAt: capabilityUpdatedAt, loading: Boolean(capabilityFlight) }
        : { data: null, error: '', updatedAt: 0, loading: false };
    const capabilitiesLabel = () => {
        const state = capabilitiesState();
        if (!getToken()) return '连接题库后可查看 AI 可用状态';
        if (!state.data) return state.error || (state.loading ? '正在获取 AI 可用状态…' : 'AI 可用状态尚未刷新');
        const ai = state.data;
        return aiReasons[ai.disabled_reason] + (state.error ? '（刷新失败，请重试）' : '');
    };
    const refreshCapabilities = async ({ force = false } = {}) => {
        const token = getToken(), identity = currentBalanceIdentity();
        if (capabilityIdentity !== identity) {
            capabilityEpoch++; capability = null; capabilityError = ''; capabilityFlight = null; capabilityAttempt = null; capabilityRetryAt = 0; capabilityUpdatedAt = 0; capabilityIdentity = identity;
        }
        if (!token) return capabilitiesState();
        if (capabilityFlight) return capabilityFlight.promise;
        const time = now();
        if (time < capabilityRetryAt || (capabilityAttempt !== null && time - capabilityAttempt < (force ? 1000 : 60000))) return capabilitiesState();
        capabilityAttempt = time; capabilityError = '';
        const flight = { epoch: capabilityEpoch, promise: null };
        capabilityFlight = flight;
        notifyBalance();
        flight.promise = jsonRequest('/api/v1/capabilities', { token, timeout: 10000 }).then(response => {
            if (flight.epoch !== capabilityEpoch || identity !== currentBalanceIdentity()) return;
            const body = response.body || {}, ai = body.data?.ai;
            const valid = response.status === 200 && body.code === 'OK' && body.cost === 0 && body.protocol_version === '1' && ai
                && ['enabled', 'allowed', 'ready'].every(key => typeof ai[key] === 'boolean')
                && (ai.effective_model === null || (typeof ai.effective_model === 'string' && ai.effective_model.trim().length > 0 && ai.effective_model.length <= 120))
                && (ai.price_points === null || (Number.isSafeInteger(ai.price_points) && ai.price_points >= 0))
                && ['account_disabled', 'plan_disallowed', 'service_unavailable', 'unsupported_model', 'none'].includes(ai.disabled_reason)
                && (ai.disabled_reason !== 'none' || (ai.enabled && ai.allowed && ai.ready && ai.effective_model !== null && ai.price_points !== null));
            if (valid) {
                capability = Object.fromEntries(['enabled', 'allowed', 'ready', 'effective_model', 'price_points', 'disabled_reason'].map(key => [key, ai[key]]));
                capabilityUpdatedAt = now();
            } else {
                capabilityError = ({ 401: 'AI 状态查询失败：Token 无效', 403: 'AI 状态查询未获授权', 404: '题库暂未提供 AI 能力查询，仍可正常搜题', 429: 'AI 状态查询过于频繁，请稍后刷新' })[response.status] || requestErrorLabel(response, 'AI 状态响应格式不匹配，请稍后刷新');
                if ([401, 403].includes(response.status)) capability = null;
                if ([404, 429].includes(response.status)) capabilityRetryAt = now() + 60000;
            }
        }).finally(() => { if (capabilityFlight === flight) { capabilityFlight = null; notifyBalance(); } }).then(capabilitiesState);
        return flight.promise;
    };
    const balanceState = () => balanceIdentity === currentBalanceIdentity()
        ? { data: balance ? { ...balance } : null, error: balanceError, updatedAt: balanceUpdatedAt, loading: !!balanceFlight }
        : { data: null, error: '', updatedAt: 0, loading: false };
    const balanceLabel = () => {
        const state = balanceState();
        if (!state.data) return state.error ? '额度查询失败：' + state.error : state.loading ? '正在获取账户额度…' : '账户额度尚未刷新';
        const data = state.data;
        const expires = data.member_until > 0 ? new Date(data.member_until * 1000).toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false }) + '（北京时间）' : '';
        const member = data.member ? `会员今日剩余：${data.daily_remaining}/${data.daily_limit}；到期：${expires}` : expires ? '会员已到期：' + expires : '非会员';
        return `积分：${data.points}；${member}` + (state.error ? `（刷新失败：${state.error}）` : '');
    };
    const refreshBalance = async ({ force = false } = {}) => {
        const identity = currentBalanceIdentity();
        if (balanceIdentity !== identity) { resetBalance(); balanceIdentity = identity; }
        const token = getToken();
        if (!token) { balance = null; balanceError = '请先设置新版搜题 Token。'; notifyBalance(); return balanceState(); }
        if (balanceFlight) return balanceFlight.promise;
        const time = now();
        if (time < balanceRetryAt || (balanceAttempt !== null && time - balanceAttempt < (force ? 1000 : 10000))) return balanceState();
        balanceAttempt = time;
        balanceError = '';
        const flight = { epoch: balanceEpoch, promise: null };
        balanceFlight = flight;
        notifyBalance();
        flight.promise = jsonRequest('/api/v1/balance', { token, timeout: 10000 }).then(response => {
            if (flight.epoch !== balanceEpoch || identity !== currentBalanceIdentity()) return;
            const data = response.body?.data;
            const valid = response.status === 200 && response.body?.code === 'OK' && response.body.cost === 0 && data &&
                Number.isSafeInteger(data.points) && data.points >= 0 && typeof data.member === 'boolean' &&
                Number.isFinite(data.member_until) && data.member_until >= 0 && data.member_until <= 8640000000000 &&
                Number.isSafeInteger(data.daily_limit) && data.daily_limit >= 0 &&
                Number.isSafeInteger(data.daily_remaining) && data.daily_remaining >= 0 && data.daily_remaining <= data.daily_limit;
            if (valid) {
                balance = { points: data.points, member: data.member, member_until: data.member_until, daily_limit: data.daily_limit, daily_remaining: data.daily_remaining };
                if (data.member && Number.isInteger(data.vip_level) && data.vip_level >= 1 && data.vip_level <= 3) balance.vip_level = data.vip_level;
                if (typeof data.plan_name === 'string') balance.plan_name = data.plan_name.replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 80);
                balanceUpdatedAt = now(); balanceError = '';
                // 充值或限流恢复后刷新余额时自动解除 402/429 阻断
                if (force && blocked && [402, 429].includes(blocked.metadata?.http_status)) blocked = null;
            } else {
                const errors = { 401: 'Token 无效或已撤销', 403: '账户停用或未获授权', 404: '题库尚未部署余额接口', 429: '查询过于频繁，请稍后刷新' };
                balanceError = errors[response.status] || requestErrorLabel(response, '余额响应格式不匹配');
                if ([401, 403].includes(response.status)) balance = null;
                if ([404, 429].includes(response.status)) balanceRetryAt = now() + 60000;
            }
        }).finally(() => { if (balanceFlight === flight) { balanceFlight = null; notifyBalance(); } }).then(balanceState);
        return flight.promise;
    };
    const PENDING_TTL_MS = 6 * 60 * 60 * 1000;
    const PENDING_LIMIT = 100;
    const readPendingKey = entry => typeof entry === 'string' ? entry : typeof entry?.key === 'string' ? entry.key : '';
    const readPendingAt = entry => typeof entry === 'object' && entry && Number.isFinite(entry.at) ? entry.at : 0;
    const prunePending = (map, currentTime) => {
        const cleaned = {};
        for (const [id, entry] of Object.entries(map && typeof map === 'object' ? map : {})) {
            const key = readPendingKey(entry);
            if (!key) continue;
            const at = readPendingAt(entry);
            if (at > 0 && currentTime - at > PENDING_TTL_MS) continue;
            cleaned[id] = entry;
        }
        return cleaned;
    };
    const search = async (input, { signal, onTimeoutRetry } = {}) => {
        if (signal?.aborted) throw abortError();
        if (blocked) return blocked;
        const token = getToken();
        if (!token) return failure('请先设置新版搜题 Token。', true);
        const aliases = { '0': 'single', '1': 'multiple', '2': 'fill', '3': 'judge', '4': 'answer', '5': 'answer', '6': 'answer', '7': 'answer', '8': 'fill', '9': 'fill', '10': 'fill', '单选题': 'single', '多选题': 'multiple', '填空题': 'fill', '判断题': 'judge', '简答题': 'answer', '名词解释': 'answer', '论述题': 'answer', '计算题': 'answer', true_false: 'judge', judgement: 'judge', judgment: 'judge', completion: 'fill', 'fill-in-the-blank': 'fill' };
        const type = aliases[input.type] || input.type;
        const options = Array.isArray(input.options) ? input.options : typeof input.options === 'string' ? input.options.split(/\r?\n/) : [];
        const query = {
            title: toText(input.title).trim(), options: options.map(toText).map(value => value.trim()).filter(Boolean),
            type: ['single', 'multiple', 'fill', 'judge', 'answer', 'unknown'].includes(type) ? type : 'unknown',
            use_ai: input.use_ai === true,
        };
        if (!query.title || query.title.length > 5000 || query.options.length > 30 || query.options.some(value => value.length > 2000)) return failure('题干或选项超出题库接口限制。');
        let revision = getValue('yixueTokenRevision', '');
        if (!revision) { revision = uuid(); setValue('yixueTokenRevision', revision); }
        const origin = base();
        const identity = JSON.stringify([origin, revision, query]);
        const currentTime = now();
        const pending = prunePending(getValue(pendingKey, {}), currentTime);
        const legacyIdentity = origin === defaultBase ? JSON.stringify([legacyBase, revision, query]) : '';
        if (legacyIdentity && pending[legacyIdentity] && !pending[identity]) {
            pending[identity] = pending[legacyIdentity];
            delete pending[legacyIdentity];
        }
        if (!pending[identity] && Object.keys(pending).length >= PENDING_LIMIT) {
            // 超出上限时按最早时间淘汰旧未确认记录，避免永久自锁
            const sorted = Object.entries(pending).sort((a, b) => readPendingAt(a[1]) - readPendingAt(b[1]));
            for (const [staleId] of sorted.slice(0, sorted.length - PENDING_LIMIT + 1)) delete pending[staleId];
        }
        const idempotencyKey = readPendingKey(pending[identity]) || uuid();
        pending[identity] = { key: idempotencyKey, at: currentTime };
        setValue(pendingKey, pending);
        const sameAccount = () => base() === origin && getToken() === token && getValue('yixueTokenRevision', '') === revision;
        const sendSearch = async timeout => {
            const response = await jsonRequest('/api/v1/search', { method: 'POST', body: query, token, idempotencyKey, signal, timeout });
            if (response.aborted || signal?.aborted) throw abortError();
            return response;
        };
        let response = await sendSearch(query.use_ai ? AI_SEARCH_TIMEOUT_MS : SEARCH_TIMEOUT_MS);
        if (response.reason === 'timeout' && sameAccount()) {
            onTimeoutRetry?.(SEARCH_RETRY_DELAY_MS);
            await delay(SEARCH_RETRY_DELAY_MS, signal);
            if (sameAccount()) {
                if (blocked) return blocked;
                if (readPendingKey(getValue(pendingKey, {})[identity]) !== idempotencyKey) return failure('原请求的状态已有更新，请核对现有查询结果。');
                response = await sendSearch(SEARCH_RETRY_TIMEOUT_MS);
            }
        }
        if (!sameAccount()) {
            return failure('题库账户已更换，已忽略旧账户的查询结果；请重新启动查询。', true);
        }
        const body = response.body || {};
        const metadata = searchMetadata(response);
        const fail = (message, fatal = false, reason = 'search-failed') => ({ ...failure(message + supportLabel(metadata), fatal), reason, metadata });
        const forget = () => {
            const latest = getValue(pendingKey, {});
            delete latest[identity];
            setValue(pendingKey, latest);
        };
        const messages = { 401: '搜题 Token 无效或已撤销，请重新设置。', 402: '题库额度不足，请到题库网站充值后刷新额度再试。', 403: '账户停用或当前查询未获授权，请到题库网站查看。', 429: '题库查询过于频繁，请稍后重试。' };
        if (messages[response.status]) {
            if (response.status !== 429) forget();
            blocked = fail(messages[response.status], true);
            return blocked;
        }
        if (response.status === 422) { forget(); return fail('题目字段或请求标识未通过题库校验。'); }
        if (response.status === 409) return fail('原查询仍在处理，请稍后重试；请求标识已保留。');
        if (response.status !== 200 || !response.body) return fail(requestErrorLabel(response) + '查询结果尚未确认；请重试原题，脚本会复用请求标识，避免重复扣费。');
        if (Object.hasOwn(body, 'protocol_version') && body.protocol_version !== '1') {
            blocked = fail('题库协议版本不匹配，请更新脚本或联系题库管理员；请求标识已保留。', true, 'protocol-mismatch');
            return blocked;
        }
        if (body.code !== 'OK') {
            if (['NOT_FOUND', 'UPSTREAM_ERROR', 'ALREADY_DELIVERED', 'INTERRUPTED'].includes(body.code)) forget();
            const fee = metadata.cost === 0 ? '本次未扣额度' : '本次扣费状态未确认，请到题库网站核对';
            const ai = metadata.ai_attempted === true ? '已尝试 AI，仍未获得参考答案。'
                : metadata.ai_skip_reason && metadata.ai_skip_reason !== 'none' ? aiReasons[metadata.ai_skip_reason] + '。'
                : query.use_ai ? '已请求 AI 兜底，其可用性取决于题库账户偏好、套餐权限和服务配置，请到题库网站核对。' : '脚本未开启 AI。';
            const source = ({ no_authorized_source: '当前套餐没有获授权的普通题源。', sources_unconfigured: '普通题源尚未配置。' })[metadata.failure_reason] || '';
            const errors = { NOT_FOUND: '未找到参考答案，' + fee + '。' + source + '请核对题干、题型和选项；' + ai, UPSTREAM_ERROR: '题源查询暂不可用，' + fee + '；请稍后重试或联系题库管理员。' + ai, ALREADY_DELIVERED: '此请求的答案已交付且未保存，请核对之前的结果；重新查询可能再次扣费。', INTERRUPTED: '查询中断，预扣额度已退回，可重新查询。' };
            if (['NOT_FOUND', 'UPSTREAM_ERROR'].includes(body.code)) usage = fee;
            const reasons = { NOT_FOUND: 'not-found', UPSTREAM_ERROR: 'upstream-error', ALREADY_DELIVERED: 'already-delivered', INTERRUPTED: 'interrupted' };
            return fail(errors[body.code] || '题库返回了无法识别的结果；请稍后重试原题。', false, reasons[body.code] || 'unknown-response');
        }
        const answer = Array.isArray(body.data) ? body.data.find(item => typeof item?.answer === 'string' && item.answer.trim()) : null;
        if (!answer) return fail('题库响应缺少答案；请重试原题以核对结果。', false, 'missing-answer');
        const answerFormat = answer.answer_format ?? 'text';
        if (!['text', 'letters'].includes(answerFormat)) return fail('题库返回了暂不支持的答案格式，请更新脚本；请求标识已保留。', false, 'unsupported-answer-format');
        forget();
        usage = metadata.cost !== undefined ? `本次消耗：${metadata.cost} ${metadata.bucket === 'member' ? '次会员额度' : '积分'}` : '额度请到题库网站查看';
        return { code: 1, data: answerFormat === 'letters' ? answer.answer : answer.answer.replaceAll('###', '#!#'), answer_format: answerFormat, msg: metadata.is_ai === true ? 'ai' : '', cost: metadata.cost, bucket: metadata.bucket, analysis: typeof answer.analysis === 'string' ? answer.analysis : '', metadata };
    };
    return {
        base, routeState, website: () => legacyBase, getToken, setToken, isValidToken, search, usageLabel: () => usage, resume: () => { blocked = null; },
        refreshBalance, balanceState, balanceLabel, refreshCapabilities, capabilitiesState, capabilitiesLabel,
        onBalanceChange: listener => { balanceListeners.add(listener); return () => balanceListeners.delete(listener); },
        health: async () => { const result = await jsonRequest('/api/health', { timeout: 10000 }); return result.status === 200 && result.body?.status === 'ok'; },
        provisionSubmission: () => jsonRequest('/api/submission-tokens/provision', { method: 'POST', token: getToken(), body: {}, timeout: 15000 }),
        submitQuestions: (token, body, idempotencyKey) => jsonRequest('/api/question-submissions', { method: 'POST', token, body, idempotencyKey, timeout: 15000 }),
    };
}

module.exports = createQuestionBankClient;
},

"core/collection.js": function (module, exports, require) {
'use strict';
const digest = require('./md5');
const { delay } = require('./primitives');

function createCollection({ bank, store, collect, document, hostname, now = () => Date.now(), wait = delay, onStatus }) {
    const keys = { token: 'yixueSubmissionToken', owner: 'yixueSubmissionOwner', seen: 'yixueSubmissionSeen', history: 'yixueSubmissionHistory', retry: 'yixueSubmissionRetry', provision: 'yixueSubmissionProvision', next: 'yixueSubmissionNext' };
    const controller = new AbortController(), flights = new Map();
    let tail = Promise.resolve();
    const readTime = (key, owner) => { const value = store.read(key, null); return value?.owner === owner && Number.isFinite(value.until) ? value.until : 0; };
    const recordTime = (key, owner, milliseconds) => store.write(key, { owner, until: now() + milliseconds });
    const history = () => { const value = store.read(keys.history, []); return Array.isArray(value) ? value.filter(item => typeof item === 'string').slice(-200) : []; };
    const report = event => { try { onStatus?.(event); } catch { /* A UI callback cannot invalidate an accepted batch. */ } };
    function enqueue(body) {
        const origin = bank.base(), identity = bank.getToken(), owner = digest(origin + '\n' + identity);
        const fingerprint = digest(JSON.stringify(body)), marker = owner + ':' + fingerprint;
        const current = () => !controller.signal.aborted && bank.base() === origin && bank.getToken() === identity;
        if (flights.has(marker)) return flights.get(marker);
        const task = tail.then(async () => {
            if (!current() || history().includes(marker) || now() < readTime(keys.retry, owner)) return;
            if (store.read(keys.owner, '') !== owner) {
                store.write(keys.token, '');
                store.write(keys.owner, owner);
            }
            let token = store.read(keys.token, '');
            if (!/^sub_[\w-]+$/.test(token)) {
                // A short shared lease prevents several course frames provisioning at once.
                if (now() < readTime(keys.provision, owner)) return;
                recordTime(keys.provision, owner, 20000);
                const response = await bank.provisionSubmission();
                if (!current()) return;
                store.write(keys.provision, null);
                if (response.status !== 200 || !/^sub_[\w-]+$/.test(response.body?.token || '')) {
                    recordTime(keys.retry, owner, response.status === 429 ? 3600000 : 60000);
                    return;
                }
                token = response.body.token;
                store.write(keys.token, token);
                store.write('yixueSubmissionConsent', true);
            }
            const launchAt = Math.max(now(), readTime(keys.next, owner));
            store.write(keys.next, { owner, until: launchAt + 3500 });
            const pause = launchAt - now();
            if (pause > 0) await wait(pause, controller.signal);
            if (!current() || history().includes(marker) || store.read(keys.token, '') !== token) return;
            const response = await bank.submitQuestions(token, body, 'page-' + fingerprint);
            if (!current() || store.read(keys.token, '') !== token) return;
            const answerCount = body.questions.filter(item => item.answer).length;
            const confirmed = !answerCount || (response.body?.answer_collection_version === '1' && response.body?.accepted_answer_count === answerCount);
            if (response.status === 201 && confirmed) {
                store.write(keys.seen, marker);
                store.write(keys.history, [...history().filter(item => item !== marker), marker].slice(-200));
                if (answerCount) report({ state: 'answers-accepted', answers: answerCount });
            } else {
                if (response.status === 401) store.write(keys.token, '');
                recordTime(keys.retry, owner, [403, 422].includes(response.status) && !answerCount ? 3600000 : 60000);
                if (answerCount) report({ state: response.status === 422 || (response.status === 201 && !confirmed) ? 'answers-unsupported' : 'upload-failed' });
            }
        }).catch(() => { if (current()) recordTime(keys.retry, owner, 60000); }).finally(() => flights.delete(marker));
        flights.set(marker, task);
        tail = task;
        return task;
    }
    function send(target = document) {
        if (controller.signal.aborted || !bank.getToken()) return Promise.resolve();
        const sourceHost = target.location?.hostname || hostname;
        // Snapshot before queuing: a paginated exam may change its DOM while uploading.
        const questions = collect(target).filter(item => typeof item.title === 'string' && item.title.trim() && item.title.length <= 5000 && Array.isArray(item.options) && item.options.length <= 50).map(item => ({
            title: item.title, options: item.options.map(String), type: String(item.type || 'unknown').slice(0, 40),
            ...(['published', 'graded_correct'].includes(item.answer_source) && item.answer_format === 'text' && typeof item.answer === 'string' && item.answer.trim() && item.answer.length <= 10000
                ? { answer: item.answer.trim(), answer_format: 'text', answer_source: item.answer_source, analysis: typeof item.analysis === 'string' ? item.analysis.trim().slice(0, 20000) : '' } : {}),
            ...(item.assets?.length ? { assets: item.assets.slice(0, 20).flatMap(asset => {
                const alt = String(asset.alt || '').slice(0, 300);
                if (asset.kind === 'formula' && typeof asset.formula === 'string') return [{ kind: 'formula', formula: asset.formula.slice(0, 2000), alt }];
                if (asset.kind !== 'image') return [];
                try {
                    const url = new URL(asset.url);
                    if (url.protocol !== 'https:' || url.username || url.password || !(url.hostname === sourceHost || /\.(?:chaoxing\.com|xueyinonline\.com)$/.test(url.hostname))) return [];
                    url.search = ''; url.hash = '';
                    return url.href.length <= 2000 ? [{ kind: 'image', url: url.href, alt }] : [];
                } catch { return []; }
            }) } : {}),
        }));
        const tasks = [];
        for (let index = 0; index < questions.length; index += 100) {
            const batch = questions.slice(index, index + 100);
            tasks.push(enqueue({ consent: true, source_host: sourceHost, ...(batch.some(item => item.answer) ? { answer_collection_version: '1' } : {}), questions: batch }));
        }
        return Promise.all(tasks);
    }
    return { send, dispose: () => controller.abort() };
}
module.exports = { createCollection };
},

"core/transport.js": function (module, exports, require) {
'use strict';
const { abortError } = require('./primitives');
const { vpnPrefix: readVpnPrefix } = require('./routes');
const isLoginResponse = result => /<title[^>]*>\s*用户登录\s*<\/title>/i.test(String(result?.responseText ?? result?.response ?? '')) || /\/login(?:[/?#]|$)/i.test(result?.finalUrl || result?.responseURL || '');
function safeEndpoint(url) {
    const target = new URL(url);
    // Report credentials occur in path segments, not just in the query string.
    const path = target.pathname.replace(/(\/multimedia\/log\/(?:[a-z]\/)?)[^/]+(?:\/[^/]*)*/ig, '$1[redacted]')
        .replace(/(\/(?:dtoken|token|ticket|session|auth|enc)\/)[^/]+/ig, '$1[redacted]');
    return target.origin + path;
}
function createHttpError(result, url) {
    const status = Number(result?.status) || 0;
    const endpoint = safeEndpoint(url);
    const sessionExpired = isLoginResponse(result);
    const retryable = !sessionExpired && (status === 0 || [408, 425, 429].includes(status) || status >= 500);
    const reason = sessionExpired ? '学习通登录状态失效' : status === 401 ? '学习通身份验证未通过' : status === 403 ? '学习通拒绝了此请求' : '学习通请求失败';
    const action = sessionExpired || status === 401 ? '请重新登录后重试。' : status === 403 ? '请在学习通页面确认当前会话和访问权限。' : retryable ? '请稍后重试。' : '请在学习通页面核对任务和请求参数。';
    return Object.assign(new Error(reason + '（HTTP ' + status + '），' + action + ' 接口：' + endpoint), { status, endpoint, retryable, sessionExpired });
}
function createTransport({ base, send, createXhr = () => new XMLHttpRequest(), pageUrl = base, preferNative = false }) {
    const page = new URL(pageUrl);
    const baseOrigin = new URL(base).origin;
    const vpnPrefix = readVpnPrefix(page.pathname);
    const usesEnlinkVpn = Boolean(vpnPrefix && (page.searchParams.has('enlink-vpn') || /enlink/i.test(page.href)));
    const proxyUrl = url => {
        if (!vpnPrefix) return url;
        // 仅对同源或当前课程基准域的请求挂载 WebVPN 隧道前缀，避免污染外域（如 zhibo/k/stat2-ans）
        if (url.origin !== page.origin && url.origin !== baseOrigin) return url;
        const prefixed = url.pathname === vpnPrefix || url.pathname.startsWith(vpnPrefix + '/');
        return new URL((prefixed ? url.pathname : vpnPrefix + url.pathname) + url.search + url.hash, page.origin);
    };
    return { request(details, { signal = details.signal } = {}) {
        return new Promise((resolve, reject) => {
            if (signal?.aborted) return reject(abortError());
            let handle, timer, settled = false, fallback = false;
            const finish = (error, result) => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                signal?.removeEventListener('abort', cancel);
                error ? reject(error) : resolve(result);
            };
            const fail = error => finish(error instanceof Error ? error : new Error(error));
            const cancel = () => { finish(abortError()); try { handle?.abort(); } catch {} };
            try {
                let target = new URL(details.url, base);
                if (!['https:', 'http:'].includes(target.protocol)) return fail('学习通请求地址无效');
                const proxied = target.origin === page.origin || target.origin === baseOrigin;
                target = proxyUrl(target);
                if (usesEnlinkVpn && proxied && !target.searchParams.has('enlink-vpn')) {
                    // Append the VPN marker without serializing signed fields.
                    const hash = target.hash;
                    target.hash = '';
                    target = new URL(target.href + (target.search ? '&' : '?') + 'enlink-vpn' + hash);
                }
                const method = String(details.method || 'GET').toUpperCase();
                const timeout = Number(details.timeout) > 0 ? Number(details.timeout) : 10000;
                const headers = { 'Accept-Language': 'zh-CN,zh;q=0.9', ...details.headers };
                if (vpnPrefix) for (const key of Object.keys(headers)) if (key.toLowerCase() === 'referer') {
                    try {
                        const referer = new URL(headers[key]);
                        if (['https:', 'http:'].includes(referer.protocol)) headers[key] = proxyUrl(referer).href;
                    } catch { /* Leave non-URL header values to the browser. */ }
                }
                const hasRestrictedHeader = Object.keys(headers).some(key => /^(referer|origin|host|cookie|user-agent|sec-)/i.test(key));
                const inspect = result => {
                    if (settled) return;
                    if (isLoginResponse(result)) {
                        if (!fallback && target.origin === page.origin && ['GET', 'HEAD'].includes(method)) return nativeRequest(result);
                        return fail(createHttpError(result, target.href));
                    }
                    if (!result || result.status < 200 || result.status >= 300) return fail(createHttpError(result, target.href));
                    finish(null, { ...result, responseText: String(result.responseText ?? result.response ?? ''), finalUrl: result.finalUrl || result.responseURL || target.href });
                };
                const nativeRequest = loginResponse => {
                    fallback = true;
                    try {
                        const xhr = createXhr(); handle = xhr;
                        xhr.open(method, target.href, true);
                        xhr.timeout = timeout; xhr.withCredentials = true;
                        for (const [key, value] of Object.entries(headers)) if (!/^(referer|origin|host|cookie|user-agent|sec-)/i.test(key)) xhr.setRequestHeader(key, value);
                        xhr.onload = () => inspect({ status: xhr.status, responseText: xhr.responseText, finalUrl: xhr.responseURL });
                        xhr.onerror = () => fail('学习通请求失败，请检查网络后重试。');
                        xhr.ontimeout = () => fail('学习通请求超时，请稍后重试。');
                        xhr.onabort = () => finish(abortError());
                        xhr.send(['GET', 'HEAD'].includes(method) ? null : details.data ?? null);
                    } catch { fail(loginResponse ? createHttpError(loginResponse, target.href) : '学习通请求失败，请检查网络后重试。'); }
                };
                signal?.addEventListener('abort', cancel, { once: true });
                timer = setTimeout(() => { fail('学习通请求超时，请检查网络后重试。'); try { handle?.abort(); } catch {} }, timeout + 1000);
                // 同源且无需特权请求头时优先原生 XHR，避开未收录高校 @connect 限制
                if (preferNative && target.origin === page.origin && !hasRestrictedHeader) {
                    nativeRequest(null);
                    return;
                }
                handle = send({
                    ...details, url: target.href, method, headers, timeout,
                    onload: inspect,
                    onerror: error => {
                        const permission = /permission|Refused to connect|not (?:permitted|allowed)|whitelist/i.test(String(error?.error || error || ''));
                        if (permission && !fallback && target.origin === page.origin) {
                            nativeRequest(null);
                            return;
                        }
                        fail(permission
                            ? `学习通请求被脚本管理器拦截，请在脚本头部添加 // @connect ${target.hostname} 或改从 passport2.chaoxing.com 登录访问。`
                            : '学习通请求失败，请检查网络后重试。');
                    },
                    ontimeout: () => fail('学习通请求超时，请稍后重试。'),
                    onabort: () => finish(abortError()),
                });
            } catch { fail('学习通请求无法发出，请检查网络和脚本管理器权限。'); }
        });
    } };
}
module.exports = { createTransport, createHttpError, isLoginResponse };
},

"app.js": function (module, exports, require) {
'use strict';
const createQuestionBankClient = require('./core/question-bank');
const createCourseAccess = require('./core/access');
const { createSettings } = require('./core/settings');
const { createTransport } = require('./core/transport');
const { classifyPage, readCourseContext, consoleUrl, isSupportedSite } = require('./core/routes');
const { claimCourseSurface, isManagedQuestionFrame } = require('./core/ownership');
const { createCollection } = require('./core/collection');
const { toText, abortError, disposableScope, unwrapWindow } = require('./core/primitives');
const { createBackgroundKeepAlive, createStudyTimeTracker, isCourseEnded } = require('./core/keep-alive');
const { createAnswerCache } = require('./core/answer-cache');
const { createTaskCache } = require('./core/task-cache');
const { createUi } = require('./ui/index');
const prepareDashboardPage = require('./ui/dashboard-page');
const { createCourseRunner } = require('./platform/course-engine');
const { createQuestionWorkflow, collectQuestions } = require('./questions/index');
const { isReviewDocument } = require('./questions/reader');
const { isReviewPath } = require('./questions/collection-answer');
const { classifyZhihuishu, createZhihuishuStudy, setupPolymasPreviewBridge } = require('./platform/zhihuishu');
const createScreenAwake = require('./core/screen-awake');
const { createCourseActivity } = require('./core/course-activity');
const { createChapterVisits, isVisitEnabled } = require('./platform/chapter-visits');
const { prepareVideoSession } = require('./platform/video-session');
const { createScriptGuard } = require('./core/script-guard');
const { createUpdateChecker } = require('./core/updates');
const { support } = require('./core/product');
const showScriptConflict = require('./ui/conflict');
const restoreTargets = new WeakSet();
const menuTargets = new WeakMap();

async function bootstrap({ restored = false } = {}) {
    if (!isSupportedSite(location.href) || isManagedQuestionFrame(window)) return;
    const zhihuishu = classifyZhihuishu(location.href);
    if (zhihuishu === 'polymas-preview') {
        setupPolymasPreviewBridge({ document, window });
        return;
    }
    const route = zhihuishu === 'work' ? 'work'
        : (zhihuishu === 'exam' || zhihuishu === 'questions') ? 'exam'
        : zhihuishu ? 'zhihuishu-' + zhihuishu
        : classifyPage(location.href);
    const reviewPage = isReviewPath(location.href) || (['work', 'exam', 'other'].includes(route) && isReviewDocument(document));
    const questionPage = reviewPage || ['work', 'exam', 'zhihuishu-study'].includes(route) || /\/(?:work\/phone\/work|modules\/work\/index\.html|page\/quiz\/stu\/answerQuestion2)/.test(location.pathname);
    if (route === 'other' && !questionPage) return;
    if (!restoreTargets.has(window)) {
        restoreTargets.add(window);
        window.addEventListener('pageshow', event => {
            if (event.persisted && !document.documentElement.dataset.yixueBooted) {
                void bootstrap({ restored: true }).catch(error => { if (error.name !== 'AbortError') console.error('[易学助手]', error); });
            }
        });
    }
    const lifetime = disposableScope();
    let activeController, questionFrame, collection, ui;
    const guard = createScriptGuard({ document, window, pageWindow: unsafeWindow, onConflict: () => {
        activeController?.abort(); collection?.dispose(); ui?.destroy(); lifetime.dispose();
        showScriptConflict({ document, window });
    } });
    lifetime.add(() => guard.destroy());
    if (guard.signal.aborted) { lifetime.dispose(); return; }
    document.documentElement.dataset.yixueBooted = '1';
    lifetime.add(() => { delete document.documentElement.dataset.yixueBooted; });
    lifetime.listen(window, 'pagehide', () => { activeController?.abort(); collection?.dispose(); ui?.destroy(); lifetime.dispose(); });
    if (route === 'entry' && !await claimCourseSurface(window, document, { signal: guard.signal })) { lifetime.dispose(); return; }
    guard.assertAllowed();
    const store = { read: (key, fallback) => GM_getValue(key, fallback), write: (key, value) => GM_setValue(key, value) };
    const settings = createSettings(store);
    const bank = createQuestionBankClient({ request: details => GM_xmlhttpRequest(details), getValue: store.read, setValue: store.write, toText });
    const access = createCourseAccess({ questionBank: bank, getValue: store.read, setValue: store.write });
    const context = readCourseContext(location.href, { title: document.title, cookie: document.cookie, document, serverHost: unsafeWindow.ServerHost?.mooc1Domain });
    if (route === 'dashboard' && context.origin !== location.origin) {
        lifetime.dispose();
        location.replace(consoleUrl(context));
        return;
    }
    const transport = createTransport({ base: location.origin, pageUrl: location.href, send: details => GM_xmlhttpRequest(details), createXhr: () => new XMLHttpRequest() });
    let releaseDashboardPage;
    if (route === 'dashboard') {
        document.body.replaceChildren();
        const safeName = context.courseName && !/\uFFFD/.test(context.courseName) ? context.courseName : '';
        document.title = safeName ? safeName + ' · 简易学习中' : '简易学习中';
        releaseDashboardPage = prepareDashboardPage({ document, window });
    }
    const answerCache = createAnswerCache({ store });
    const taskCache = createTaskCache({ store });
    collection = createCollection({ bank, store, collect: collectQuestions, document, hostname: location.hostname });
    const updates = createUpdateChecker({ request: details => GM_xmlhttpRequest(details), store });
    lifetime.add(() => updates.destroy());
    ui = createUi({ document, window, bank, access, settings, updates, answerCache, onTokenSaved: () => collection.send() });
    if (releaseDashboardPage) lifetime.add(releaseDashboardPage);
    if (window.top === window) void updates.check();
    let menu = menuTargets.get(window);
    if (!menu) { menu = { ui: null, registered: false }; menuTargets.set(window, menu); }
    menu.ui = ui;
    if (!menu.registered && typeof GM_registerMenuCommand === 'function') {
        GM_registerMenuCommand('设置搜题 Token', () => menu.ui?.requestApiToken());
        menu.registered = true;
    }
    lifetime.add(() => { if (menu.ui === ui) menu.ui = null; });
    if (questionPage) {
        void collection.send().catch(() => {});
        let timer;
        const isCountdownTarget = target => {
            const el = target?.nodeType === 1 ? target : target?.parentElement;
            if (!el) return true;
            if (el.id === 'yixue-ui-root' || el.closest('#yixue-ui-root')) return true;
            // 忽略考试倒计时节点的高频秒级文本跳动，避免每秒全卷克隆与字体哈希空转
            if (el.closest('#time,.time,.countdown,.exam-time,.timer,[class*="countdown"],[class*="timer"],[id*="timer"],[id*="countdown"]')) return true;
            return false;
        };
        const observer = new MutationObserver(records => {
            if (!records.some(record => !isCountdownTarget(record.target))) return;
            clearTimeout(timer);
            timer = setTimeout(() => { void collection.send().catch(() => {}); }, 1200);
        });
        observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-hidden', 'data-answer-status'] });
        lifetime.add(() => { clearTimeout(timer); observer.disconnect(); });
    }
    if (route === 'dashboard') {
        const favicon = document.createElement('link');
        favicon.rel = 'icon'; favicon.href = require('./ui/logo');
        const probe = typeof Image === 'function' ? new Image() : null;
        if (probe) { probe.onerror = () => { favicon.href = require('./ui/logo-fallback'); }; probe.src = favicon.href; }
        (document.head || document.documentElement).append(favicon);
        lifetime.add(() => favicon.remove());
    }
    if (reviewPage) return;

    function openChapterQuestions(href, { signal } = {}) {
        if (signal?.aborted) return Promise.reject(abortError());
        const mountHost = ui?.overlayRoot || document.getElementById('yixue-ui-root') || document.body;
        const retained = [...mountHost.querySelectorAll('.yixue-chapter-question-view[data-retained="true"]')];
        if (retained.length >= 3) {
            // 超出保留上限时仅清理最早的已暂存测验视图，不再强行中断整门课程后续任务
            retained.slice(0, retained.length - 2).forEach(node => node.remove());
        }
        if (questionFrame?.dataset.retained === 'true') {
            questionFrame.dataset.previous = 'true';
            const oldIframe = questionFrame.querySelector('iframe');
            if (oldIframe) oldIframe.style.minHeight = '360px';
        } else questionFrame?.remove();
        const section = document.createElement('section');
        section.className = 'yixue-chapter-question-view';
        section.style.cssText = 'max-width:1300px;margin:16px auto;padding:16px;background:white;border:1px solid #e9eaf0;border-radius:20px';
        const frame = document.createElement('iframe');
        frame.name = 'yixue-managed-chapter';
        frame.title = '章节测验核对区'; frame.style.cssText = 'width:100%;min-height:640px;border:0';
        section.append(frame); mountHost.append(section); questionFrame = section;
        const target = new URL(href, context.origin);
        if (context.prefix && !target.pathname.startsWith(context.prefix)) target.pathname = context.prefix + target.pathname;
        return new Promise((resolve, reject) => {
            if (signal?.aborted) { section.remove(); if (questionFrame === section) questionFrame = null; reject(abortError()); return; }
            let finished = false;
            const cleanupFrame = () => { section.remove(); if (questionFrame === section) questionFrame = null; };
            const timer = setTimeout(() => finish(new Error('章节测验页面加载超时，请在学习通页面打开后核对。')), 15000);
            const cancel = () => { cleanupFrame(); finish(abortError()); };
            const finish = (error, result) => {
                if (finished) return;
                finished = true; clearTimeout(timer); signal?.removeEventListener('abort', cancel);
                error ? reject(error) : resolve(result);
            };
            signal?.addEventListener('abort', cancel, { once: true });
            frame.onload = () => {
                try {
                    if (!frame.contentDocument) throw new Error('无法读取章节测验，请在原页面处理。');
                    if (frame.contentDocument.URL === 'about:blank') return;
                    finish(null, {
                        document: frame.contentDocument,
                        window: unwrapWindow(frame.contentWindow),
                        close: cleanupFrame,
                        retain: () => { section.dataset.retained = 'true'; },
                        release: () => { delete section.dataset.retained; cleanupFrame(); },
                    });
                } catch (error) { finish(error); }
            };
            frame.onerror = () => finish(new Error('章节测验页面加载失败。'));
            frame.src = target.href;
        });
    }

    if (route === 'zhihuishu-study' || route === 'zhihuishu-entry') {
        const controller = new AbortController(); activeController = controller;
        let study;
        const panel = ui.showQuestionPanel({ title: '智慧树学习助手', onPause: paused => study?.pause(paused), onConnect: () => ui.requestApiToken() });
        if (route === 'zhihuishu-entry') { panel.log('请打开具体课程的学习页面，再点击开始播放。'); return; }
        const zhsAwake = createScreenAwake({ document, window });
        lifetime.add(() => zhsAwake.destroy());
        const actions = document.createElement('div'); actions.className = 'yixue-question-actions';
        const workflow = createQuestionWorkflow({ bank, settings, transport, unsafeWindow: unwrapWindow(unsafeWindow), answerCache, onLog: panel.log, onQuestionProgress: item => panel.setQuestionState?.(item), waitIfPaused: panel.waitIfPaused, onCollect: collection.send });
        for (const [text, callback] of [['开始播放', () => { void panel.setPaused(false, { notify: false }); zhsAwake.update({ enabled: settings.get('keepAwake', true), running: true }); study.start(); }], ['下一资源', () => study.next()], ['停止播放', () => { study.stop(); zhsAwake.update({ running: false }); void panel.setPaused(false, { notify: false }); }], ['查询当前练习', async () => {
            try { bank.resume?.(); panel.setSummary(await workflow.run(document, { signal: controller.signal })); }
            catch (error) { panel.log(error.message, 'warning'); }
        }]]) {
            const button = document.createElement('button'); button.type = 'button'; button.className = 'yixue-panel-button'; button.textContent = text;
            button.addEventListener('click', callback); actions.append(button);
        }
        (panel.bodyElement || panel.element.querySelector('.yixue-question-body')).prepend(actions);
        const statuses = { stopped: '已停止', paused: '已暂停', blocked: '等待处理验证码', waiting: '等待播放器', playing: '正在播放', ended: '播放结束', finished: '已遍历完成', switching: '正在切换资源' };
        study = createZhihuishuStudy({
            document, window, settings, store, signal: controller.signal,
            solveExercise: root => workflow.run(root, { signal: controller.signal }),
            emit: event => {
                if (event.type === 'log') panel.log(event.message, event.tone);
                if (event.type === 'pauseSync') void panel.setPaused(event.paused, { notify: false });
                if (event.type === 'state') {
                    const statusEl = (panel.bodyElement || panel.element).querySelector('[role="status"]');
                    if (statusEl) statusEl.textContent = statuses[event.status] || '等待开始';
                    zhsAwake.update({ enabled: settings.get('keepAwake', true), running: event.running && !event.paused });
                }
            },
        });
        lifetime.add(() => study.destroy());
        panel.log('已识别智慧树/Polymas 学习页面（已启用静音防拦截、失焦自动恢复与弹题自动处理），点击“开始播放”运行。');
        return;
    }

    if (route === 'entry') {
        if (!await ui.requestCourseAccess()) return;
        guard.assertAllowed();
        const activate = selectors => {
            const target = document.querySelector(selectors);
            if (target) target.click(); else alert('未找到课程入口，请从学习通页面打开对应功能。');
        };
        ui.showEntry({
            onCourse: () => { window.top.location.href = consoleUrl(context); },
            onHomework: () => activate('.zy, a[href*="getAllWork"], a[href*="work/list"]'),
            onExam: () => activate('.ks, a[href*="exam-list"], a[href*="examnotes"]'),
            onVisits: () => {
                store.write('doxxcs', { active: true, courseId: context.courseId, classId: context.classId, expiresAt: Date.now() + 30 * 60 * 1000 });
                const tab = document.querySelector('[dataname="zj"], a[href*="studentstudy"]');
                if (tab) tab.click(); else alert('请打开课程的章节页面，学习次数辅助会在那里继续。');
            },
        });
        return;
    }

    if (route === 'dashboard') {
        if (!access.hasAccess() && !await ui.requestCourseAccess()) return;
        guard.assertAllowed();
        let surface, running = false, lastRunner = null, lastController = null;
        lifetime.add(() => lastController?.abort());
        const studyTime = createStudyTimeTracker({ store, uid: context.uid, courseId: context.courseId });
        const keepAlive = createBackgroundKeepAlive({ document, window });
        lifetime.add(() => keepAlive.destroy());
        const daemonRequest = (url, payload, { signal } = {}) => new Promise((resolve, reject) => {
            if (signal?.aborted) return reject(abortError());
            let settled = false, handle;
            const finish = (err, val) => { if (!settled) { settled = true; signal?.removeEventListener('abort', cancel); err ? reject(err) : resolve(val); } };
            const cancel = () => { try { handle?.abort(); } catch (_) {} finish(abortError()); };
            signal?.addEventListener('abort', cancel, { once: true });
            handle = GM_xmlhttpRequest({
                method: 'POST', url, data: JSON.stringify(payload), timeout: 8000,
                headers: { 'Content-Type': 'application/json' },
                onload: res => {
                    try { finish(null, JSON.parse(res.responseText || '{}')); }
                    catch (_) { finish(null, { status: res.status >= 200 && res.status < 300 ? '1' : '0' }); }
                },
                onerror: () => finish(new Error('无法连接到本地后台服务')),
                ontimeout: () => finish(new Error('本地后台服务响应超时')),
                onabort: () => finish(abortError()),
            });
        });
        const run = async ({ challenge, signal }) => {
            guard.assertAllowed();
            if (running) return;
            running = true;
            bank.resume?.();
            const keepAliveEnabled = () => settings.get('keepAwake', true) === true && settings.get('bgAudioKeepAlive', true) === true;
            keepAlive.update({ enabled: keepAliveEnabled(), running: true });
            lastController?.abort(); lastRunner = null; lastController = null;
            surface.setRemaining(null);
            surface.setProgress(0);
            surface.setSummary({});
            surface.setTask({ name: '正在读取课程目录', chapter: '', status: 'running' });
            const scope = disposableScope();
            const controller = new AbortController(); activeController = controller;
            const cancel = () => controller.abort(signal?.reason || abortError());
            signal?.addEventListener('abort', cancel, { once: true });
            scope.add(() => signal?.removeEventListener('abort', cancel));
            if (signal?.aborted) cancel();
            try {
                if (!context.courseId || !context.classId) throw new Error('课程参数不全，请从课程首页重新进入控制台。');
                const dailyStatus = studyTime.status(settings.get('dailyLimitHours', 18));
                if (dailyStatus.overLimit) {
                    surface.log(`今日同账号累计上报已达 ${dailyStatus.hours} 小时（警戒线 ${dailyStatus.limit} 小时），继续高强度刷课可能触发平台清零风险。`, 'warning');
                }
                if (challenge) { for (const key of ['doVideo', 'doDocument', 'doLive', 'doWork']) settings.set(key, true); surface.refreshSettings(); }
                let backgroundNotified = false;
                scope.listen(document, 'visibilitychange', () => {
                    const active = keepAliveEnabled();
                    keepAlive.update({ enabled: active, running: true });
                    if (document.hidden && !backgroundNotified) {
                        backgroundNotified = true;
                        surface.log(active
                            ? '页面已转入后台，已启用后台保活防休眠。'
                            : '页面已转入后台，已启用 Web Worker 防节流计时。', 'info');
                    }
                });
                const activity = createCourseActivity({ window, context, onConflict: event => {
                    if (event.sameCourse) controller.abort();
                    surface.log(event.sameCourse ? '检测到同一课程重复运行，已停止当前任务，请仅保留一个运行页面。' : '检测到其他课程正在运行，请避免同账号并行执行。', 'warning');
                } });
                const started = activity.start(); scope.add(() => activity.destroy());
                if (!started && activity.duplicate()) throw new Error('同一课程正在其他页面运行，请先停止另一个页面再试。');
                guard.assertAllowed();
                surface.log('开始查询任务');
                let limitWarned = dailyStatus.overLimit;
                const recordStudyMinutes = delta => {
                    studyTime.record(delta);
                    const current = studyTime.status(settings.get('dailyLimitHours', 18));
                    surface.setDailyTime?.(current);
                    if (!limitWarned && current.overLimit) {
                        limitWarned = true;
                        surface.log(`预警：当前账号今日累计学习时长已达 ${current.hours} 小时，接近平台防清零阈值，建议暂停至明日继续。`, 'warning');
                    }
                };
                const emit = event => {
                    if (controller.signal.aborted) return;
                    if (event.type === 'log') surface.log(event.message, event.tone, { key: event.key });
                    if (event.type === 'progress') surface.setProgress(event.percent);
                    if (event.type === 'remaining') surface.setRemaining(event.seconds);
                    if (event.type === 'counts') surface.setCounts(event);
                    if (event.type === 'summary') surface.setSummary(event);
                    if (event.type === 'task') surface.setTask(event);
                    if (event.type === 'courseEnded' && event.ended) surface.setCourseEnded?.(true);
                };
                const questions = {
                    openPage: openChapterQuestions,
                    run: (page, options) => createQuestionWorkflow({ bank, settings, transport, unsafeWindow: unwrapWindow(page.defaultView || unsafeWindow), answerCache, onLog: (message, tone) => surface.log(message, tone), onCollect: collection.send }).run(page, options),
                };
                await activity.runExclusive(async () => {
                    const runner = createCourseRunner({ context, transport, settings, bank, questions, emit, prepareVideoSession: course => prepareVideoSession(document, course), recordStudyMinutes, daemonRequest, taskCache });
                    await runner.run({ challenge, signal: controller.signal });
                    lastRunner = runner; lastController = controller;
                });
            } catch (error) {
                if (controller.signal.aborted || error.name === 'AbortError') { lastRunner = null; surface.log('任务已停止，可重新开始。'); }
                else surface.log('任务运行失败：' + error.message + '。处理后可点击启动重试。', 'danger');
            } finally {
                scope.dispose();
                keepAlive.update({ running: false });
                if (controller.signal.aborted) surface.setRemaining(null);
                running = false;
                if (activeController === controller) activeController = null;
            }
        };
        surface = ui.showDashboard({ courseName: context.courseName, onRun: run, onConnect: () => ui.requestApiToken(), onRefreshProgress: async () => {
            guard.assertAllowed();
            if (running) return;
            if (!lastRunner?.refresh) { surface.log('请先运行课程任务，再刷新本轮进度。'); return; }
            const controller = lastController;
            activeController = controller;
            try { await lastRunner.refresh(); surface.log('已刷新本轮课程进度。'); }
            finally { if (activeController === controller) activeController = null; }
        } });
        surface.setDailyTime?.(studyTime.status(settings.get('dailyLimitHours', 18)));
        if (isCourseEnded(document.body?.innerText)) surface.setCourseEnded?.(true);
        const installedVersion = typeof GM_info === 'object' ? GM_info?.script?.version : '';
        surface.log('脚本初始化成功（版本 ' + (installedVersion || '未知') + '），点击启动按钮开始刷课。' + support, 'info');
        if (!bank.getToken()) surface.log('本地随机 Token 未连接题库，视频、文档可先使用；章节答题将跳过，请填写题库 Token 后再启用。', 'warning');
        return;
    }

    if (['work-list', 'exam-list', 'work', 'exam'].includes(route)) {
        const panel = ui.showQuestionPanel({
            title: route.startsWith('exam') ? '考试参考答案' : '作业参考答案',
            showAutoNext: route === 'exam',
            onConnect: () => ui.requestApiToken(),
            onRefresh: () => bank.refreshBalance({ force: true }),
            onAiToggle: enabled => settings.set('doAI', enabled),
            onAutoNextToggle: enabled => settings.set('autoNextQuestion', enabled),
        });
        if (route.endsWith('-list')) { panel.log(route === 'work-list' ? '脚本准备就绪，请进入作业' : '脚本准备就绪，请进入考试'); return; }
        if (route === 'exam' && !zhihuishu) {
            lifetime.add(require('./platform/exam-preview').protectExamTimer(unsafeWindow, { log: panel.log }));
        }
        const state = document.createElement('p'); state.dataset.yixueQuestionState = ''; state.style.cssText = 'margin:6px 0;font:12.5px/1.5 sans-serif;color:#526071';
        (panel.bodyElement || panel.element).append(state);
        const answer = async () => {
            if (activeController || !guard.check()) return;
            if (!bank.getToken()) { panel.log('题库未连接，请先点击“连接题库”保存 Token，再点“查询当前页面”。', 'warning'); return; }
            bank.resume?.();
            const controller = new AbortController(); activeController = controller;
            const workflow = createQuestionWorkflow({
                bank, settings, transport, unsafeWindow: unwrapWindow(unsafeWindow), answerCache,
                onLog: panel.log,
                onQuestionProgress: item => {
                    panel.setQuestionState?.(item);
                    if (item && Number.isFinite(item.index) && item.total) {
                        state.textContent = '正在处理第 ' + (item.index + 1) + ' / ' + item.total + ' 题…';
                    }
                },
                waitIfPaused: panel.waitIfPaused, onCollect: collection.send,
            });
            try {
                if (route === 'exam' && !zhihuishu) {
                    state.textContent = '正在检查整卷预览入口…';
                    const view = await require('./platform/exam-preview').prepareExamPreview(document, { signal: controller.signal, log: panel.log });
                    if (view.mode === 'unavailable') { state.textContent = '请先确认整卷预览已打开，再查询参考答案。'; return; }
                }
                state.textContent = '正在查询并填写当前页面参考答案…';
                const result = route === 'exam'
                    ? await require('./questions/navigation').runQuestionPages(workflow, document, {
                        signal: controller.signal, waitIfPaused: panel.waitIfPaused,
                        continueOnMiss: true, autoNext: () => settings.get('autoNextQuestion', true),
                        onPage: pageResult => panel.setSummary(pageResult),
                    })
                    : await workflow.run(document, { signal: controller.signal });
                panel.setSummary(result);
                state.textContent = result.stopped ? '查询已停止，请查看日志核对题目加载、账户或额度。' : result.answered ? '已填写 ' + result.answered + ' 道参考答案，请人工核对。' : '没有确认写入参考答案，请查看题目日志。';
                panel.log(result.answered ? route === 'work' ? '本次参考答案填写结束，请核对后保存或提交。' : '本次参考答案填写结束，请核对后继续，最终交卷由你确认。' : '本次没有确认填写答案，请检查未命中或未写入的具体原因。', result.answered ? 'info' : 'warning');
            } catch (error) { panel.log('答题流程已停止：' + error.message, 'danger'); }
            finally { if (activeController === controller) activeController = null; }
        };
        // 常驻“查询当前页面”按钮，避免填 Token、切 AI 或手动翻页后必须刷新考试页面
        const queryNow = document.createElement('button'); queryNow.type = 'button'; queryNow.className = 'yixue-panel-button'; queryNow.textContent = '查询当前页面';
        queryNow.addEventListener('click', async () => { queryNow.disabled = true; try { await answer(); } finally { queryNow.disabled = false; } });
        (panel.actionsElement || panel.element.querySelector('.yixue-question-actions'))?.append(queryNow);
        if (!bank.getToken()) { panel.log('题库未连接，请保存题库 Token 后点击“查询当前页面”。', 'warning'); return; }
        if (restored) {
            panel.log('页面已从浏览器缓存恢复，未自动重新查题。请先核对已有答案，需要重新查询时再点击“查询当前页面”。', 'warning');
        } else await answer();
        return;
    }

    if (route === 'study' && isVisitEnabled(store.read('doxxcs', false), context)) {
        let visits;
        const panel = ui.showQuestionPanel({ title: '章节访问辅助', hideAccount: true, onPause: paused => visits.pause(paused) });
        visits = createChapterVisits({ document, window, store, context, onLog: panel.log });
        lifetime.add(() => visits.stop());
        const stop = document.createElement('button'); stop.type = 'button'; stop.className = 'yixue-panel-button'; stop.textContent = '停止章节访问';
        stop.addEventListener('click', () => { store.write('doxxcs', false); visits.stop(); panel.log('章节访问已停止。'); });
        (panel.bodyElement || panel.element.querySelector('.yixue-question-body')).prepend(stop);
        visits.start();
    }
}
module.exports = { bootstrap };
},

"core/access.js": function (module, exports, require) {
'use strict';
function createCourseAccess({ questionBank, getValue, setValue, randomValues = bytes => crypto.getRandomValues(bytes) }) {
    const getLocalToken = () => {
        const value = getValue('yixueLocalToken', '');
        return typeof value === 'string' && value.length === 32 && /^[a-f0-9]{32}$/.test(value) ? value : '';
    };
    const getRealToken = () => { const value = questionBank.getToken(); return questionBank.isValidToken(value) ? value : ''; };
    const getDisplayToken = () => getRealToken() || getLocalToken();
    const createLocalToken = () => {
        const token = Array.from(randomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
        setValue('yixueLocalToken', token);
        return token;
    };
    const saveToken = value => {
        const token = String(value ?? '').trim();
        if (questionBank.isValidToken(token)) { questionBank.setToken(token); return token; }
        if (token && token === getLocalToken() && !getRealToken()) return token;
        throw new Error('请填写题库提供的 Token；本地随机 Token 不能用于查题。');
    };
    return { getLocalToken, getDisplayToken, createLocalToken, saveToken, hasAccess: () => Boolean(getDisplayToken()) };
}

module.exports = createCourseAccess;
},

"core/answer-cache.js": function (module, exports, require) {
'use strict';

const STORAGE_KEY = 'yixueAnswerRecords';
const MAX_RECORDS = 200;

function normalizeKeyText(value) {
    return String(value ?? '').normalize('NFKC').toLowerCase().replace(/[\s\u200b-\u200d\ufeff]/g, '');
}

function cacheKey(question) {
    const type = String(question?.type || 'unknown').trim().toLowerCase();
    const title = normalizeKeyText(question?.title);
    if (!title) return '';
    const options = Array.isArray(question?.options)
        ? question.options.map(normalizeKeyText).filter(Boolean).sort()
        : [];
    return JSON.stringify([type, title, options]);
}

function createAnswerCache({ store, now = Date.now } = {}) {
    const readAll = () => {
        try {
            const raw = store?.read?.(STORAGE_KEY, []);
            return Array.isArray(raw) ? raw.filter(item => item && typeof item === 'object' && typeof item.answer === 'string') : [];
        } catch (_) { return []; }
    };
    const writeAll = records => {
        try { store?.write?.(STORAGE_KEY, records.slice(0, MAX_RECORDS)); } catch (_) {}
    };
    return {
        lookup(question) {
            const key = cacheKey(question);
            if (!key) return null;
            // 按 API 协议 §5：仅正文答案（text）可免重查复用，字母答案依赖选项顺序不得本地复用
            const hit = readAll().find(record => record.key === key && record.answer_format === 'text' && record.answer.trim());
            return hit ? { ...hit } : null;
        },
        save(entry) {
            if (!entry || !entry.title || !String(entry.answer || '').trim()) return null;
            const key = cacheKey(entry);
            if (!key) return null;
            const record = {
                key,
                title: String(entry.title).slice(0, 500),
                options: Array.isArray(entry.options) ? entry.options.slice(0, 30).map(v => String(v).slice(0, 300)) : [],
                type: String(entry.type || 'unknown'),
                answer: String(entry.answer),
                answer_format: entry.answer_format === 'letters' ? 'letters' : 'text',
                analysis: typeof entry.analysis === 'string' ? entry.analysis.slice(0, 2000) : '',
                is_ai: entry.is_ai === true,
                createdAt: now(),
            };
            const list = readAll().filter(item => item.key !== key);
            list.unshift(record);
            writeAll(list);
            return record;
        },
        list({ filter = 'all' } = {}) {
            const records = readAll();
            if (filter === 'all') return records;
            const current = new Date(now());
            const startOfToday = new Date(current.getFullYear(), current.getMonth(), current.getDate()).getTime();
            const dayMs = 24 * 60 * 60 * 1000;
            if (filter === 'today') return records.filter(r => r.createdAt >= startOfToday);
            if (filter === 'yesterday') return records.filter(r => r.createdAt >= startOfToday - dayMs && r.createdAt < startOfToday);
            if (filter === 'week') return records.filter(r => r.createdAt >= startOfToday - 6 * dayMs);
            if (filter === 'month') return records.filter(r => r.createdAt >= startOfToday - 29 * dayMs);
            return records;
        },
        clear() { writeAll([]); },
    };
}

module.exports = { createAnswerCache, cacheKey };
},

"core/course-activity.js": function (module, exports, require) {
'use strict';

function createCourseActivity({ window, context, onConflict } = {}) {
    const uid = String(context?.uid || '').trim();
    const courseId = String(context?.courseId || '').trim();
    const classId = String(context?.classId || '').trim();
    const key = 'yixue-active-course:' + encodeURIComponent(uid);
    const lockKey = 'yixue-course-run:' + JSON.stringify([uid, courseId, classId]);
    const owner = window?.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
    const expiryMs = 35000;
    const now = () => window?.Date?.now?.() ?? Date.now();
    let active = false, timer = null;
    const warned = new Set();

    function decode(raw) {
        try {
            const state = JSON.parse(raw);
            if (state?.version !== 1 || !Array.isArray(state.leases)) return [];
            return state.leases.filter(lease => typeof lease?.owner === 'string' && typeof lease.courseId === 'string' &&
                typeof lease.classId === 'string' && Number.isFinite(lease.at) && lease.at <= now() + 5000 && now() - lease.at < expiryMs).slice(-128);
        } catch (_) { return []; }
    }
    function report(leases) {
        const peers = leases.filter(lease => lease.owner !== owner);
        const present = new Set(peers.map(lease => lease.owner));
        for (const peer of peers) {
            if (warned.has(peer.owner)) continue;
            warned.add(peer.owner);
            try { onConflict?.({ courseId: peer.courseId, classId: peer.classId, updatedAt: peer.at, sameCourse: sameCourse(peer) }); } catch (_) {}
        }
        for (const previous of warned) if (!present.has(previous)) warned.delete(previous);
    }
    function sameCourse(lease) { return lease.owner !== owner && lease.courseId === courseId && lease.classId === classId; }
    function duplicate() {
        if (!window || !uid || !courseId) return false;
        try { return decode(window.localStorage.getItem(key)).some(sameCourse); }
        catch (_) { return false; }
    }
    function duplicateError() {
        return Object.assign(new Error('同一课程已在其他标签页运行，请先停止该标签页的任务。'), { retryable: false });
    }
    function heartbeat() {
        if (!active) return false;
        try {
            const leases = decode(window.localStorage.getItem(key));
            report(leases);
            const others = leases.filter(lease => lease.owner !== owner);
            others.push({ owner, courseId, classId, at: now() });
            window.localStorage.setItem(key, JSON.stringify({ version: 1, leases: others }));
            return true;
        } catch (_) { return false; }
    }
    function changed(event) {
        if (active && event.key === key) report(decode(event.newValue));
    }
    function destroy() {
        if (!active) return;
        active = false;
        if (timer !== null) window.clearInterval(timer);
        timer = null;
        window.removeEventListener('storage', changed);
        window.removeEventListener('pagehide', destroy);
        window.removeEventListener('beforeunload', destroy);
        try {
            const leases = decode(window.localStorage.getItem(key)).filter(lease => lease.owner !== owner);
            if (leases.length) window.localStorage.setItem(key, JSON.stringify({ version: 1, leases }));
            else window.localStorage.removeItem(key);
        } catch (_) {}
        warned.clear();
    }
    function start() {
        if (active) return true;
        if (!window || !uid || !courseId) return false;
        try {
            const leases = decode(window.localStorage.getItem(key));
            report(leases);
            if (leases.some(sameCourse)) return false;
        } catch (_) { return false; }
        active = true;
        if (!heartbeat()) { active = false; return false; }
        window.addEventListener('storage', changed);
        window.addEventListener('pagehide', destroy);
        window.addEventListener('beforeunload', destroy);
        timer = window.setInterval(() => { if (!heartbeat()) destroy(); }, 10000);
        return true;
    }
    async function runExclusive(operation) {
        const execute = async () => {
            if (duplicate()) throw duplicateError();
            // Also support callers that have not registered an activity lease.
            const startedHere = !active && start();
            if (!startedHere && duplicate()) throw duplicateError();
            try { return await operation(); }
            finally { if (startedHere) destroy(); }
        };
        let locks;
        try { locks = window?.navigator?.locks; } catch (_) {}
        if (courseId && typeof locks?.request === 'function') {
            // The browser owns this lock until the entire operation settles,
            // including background timer delays and rejected task promises.
            return locks.request(lockKey, { ifAvailable: true }, lock => {
                if (!lock) throw duplicateError();
                return execute();
            });
        }
        return execute();
    }
    return { start, destroy, duplicate, runExclusive };
}

module.exports = { createCourseActivity };
},

"core/keep-alive.js": function (module, exports, require) {
'use strict';

// 0.2 秒 8kHz 8-bit 单声道静音 WAV，跨浏览器防后台深度休眠，体积不足 0.5KB
const SILENT_AUDIO_URI = [
    'data:audio/wav;base64,',
    'UklGRqQAAABXQVZFZm10IBAAAAABAAEAwF0AAIC7AAACABAAZGF0YYAAAAAAAAAA',
    'gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA',
    'gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA',
    'gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA',
].join('');

const COURSE_ENDED_RE = /本课程已结课|已开启结课|已開啟結課|课程已结束/;

function isCourseEnded(text) {
    return COURSE_ENDED_RE.test(String(text || ''));
}

function createBackgroundKeepAlive({ document, window, onStatus } = {}) {
    let enabled = false, running = false, disposed = false, audio = null, baseTitle = '';
    const isGarbled = text => !text || /\uFFFD/.test(text);
    const syncTitle = () => {
        if (!document || !running) return;
        const current = String(document.title || '').trim();
        if (!baseTitle && current && current !== '简易学习中' && !isGarbled(current)) baseTitle = current;
        document.title = '简易学习中';
    };
    const restoreTitle = () => {
        if (!document) return;
        if (baseTitle && !isGarbled(baseTitle)) document.title = baseTitle;
        baseTitle = '';
    };
    const stopAudio = () => {
        if (!audio) return;
        try { audio.pause(); audio.currentTime = 0; } catch (_) {}
    };
    const sync = () => {
        if (disposed || !document) return;
        if (!running) { stopAudio(); restoreTitle(); return; }
        const hidden = Boolean(document.hidden);
        syncTitle();
        if (!enabled) { stopAudio(); return; }
        if (hidden) {
            try {
                if (!audio && typeof window?.Audio === 'function') {
                    audio = new window.Audio(SILENT_AUDIO_URI);
                    audio.loop = true;
                    audio.volume = 0.01;
                }
                if (audio) Promise.resolve(audio.play()).then(() => onStatus?.('active'), () => onStatus?.('blocked'));
            } catch (_) { onStatus?.('blocked'); }
        } else {
            stopAudio();
            onStatus?.('foreground');
        }
    };
    document?.addEventListener('visibilitychange', sync);
    return {
        update(values = {}) {
            if (disposed) return;
            if (values.enabled !== undefined) enabled = Boolean(values.enabled);
            if (values.running !== undefined) running = Boolean(values.running);
            sync();
        },
        destroy() {
            if (disposed) return;
            disposed = true;
            document?.removeEventListener('visibilitychange', sync);
            stopAudio();
            audio = null;
            restoreTitle();
        },
    };
}

function todayKey(now = Date.now) {
    const date = new Date(now());
    const y = date.getFullYear(), m = String(date.getMonth() + 1).padStart(2, '0'), d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function createStudyTimeTracker({ store, uid = '', courseId = '', now = Date.now } = {}) {
    const STORAGE_KEY = 'yixueDailyStudyTime';
    const userKey = 'u' + (uid || 'default');
    const readAll = () => {
        try {
            const raw = store?.read?.(STORAGE_KEY, {});
            return raw && typeof raw === 'object' ? { ...raw } : {};
        } catch (_) { return {}; }
    };
    const readEntry = () => {
        const today = todayKey(now);
        const all = readAll();
        const entry = all[userKey];
        if (!entry || entry.today !== today) return { today, minutes: 0, courses: {} };
        return { today, minutes: Number(entry.minutes) || 0, courses: entry.courses && typeof entry.courses === 'object' ? { ...entry.courses } : {} };
    };
    return {
        todayMinutes: () => readEntry().minutes,
        record(deltaMinutes) {
            const add = Number(deltaMinutes);
            if (!Number.isFinite(add) || add <= 0) return readEntry().minutes;
            const all = readAll();
            const entry = readEntry();
            entry.minutes = Math.round((entry.minutes + add) * 100) / 100;
            if (courseId) entry.courses['c' + courseId] = Math.round(now() / 1000);
            all[userKey] = entry;
            try { store?.write?.(STORAGE_KEY, all); } catch (_) {}
            return entry.minutes;
        },
        status(limitHours = 18) {
            const minutes = readEntry().minutes;
            const hours = Math.round(minutes / 60 * 100) / 100;
            const limit = Math.max(1, Number(limitHours) || 18);
            return { minutes, hours, limit, nearLimit: hours >= Math.max(1, limit - 2), overLimit: hours >= limit };
        },
    };
}

module.exports = { createBackgroundKeepAlive, createStudyTimeTracker, isCourseEnded, SILENT_AUDIO_URI };
},

"core/md5.js": function (module, exports, require) {
'use strict';
// Independent implementation of the RFC 1321 algorithm, for host protocol compatibility.
// Specification: https://www.rfc-editor.org/rfc/rfc1321 (not its reference C implementation).
const rotations = [[7, 12, 17, 22], [5, 9, 14, 20], [4, 11, 16, 23], [6, 10, 15, 21]];
const constants = Array.from({ length: 64 }, (_, index) => Math.floor(Math.abs(Math.sin(index + 1)) * 0x100000000) >>> 0);

function md5(value) {
    const input = new TextEncoder().encode(String(value));
    const size = Math.ceil((input.length + 9) / 64) * 64;
    const bytes = new Uint8Array(size);
    bytes.set(input);
    bytes[input.length] = 128;
    const view = new DataView(bytes.buffer);
    const bits = BigInt(input.length) * 8n;
    view.setUint32(size - 8, Number(bits & 0xffffffffn), true);
    view.setUint32(size - 4, Number(bits >> 32n), true);
    const state = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
    for (let offset = 0; offset < size; offset += 64) {
        let [a, b, c, d] = state;
        for (let step = 0; step < 64; step++) {
            const round = Math.floor(step / 16);
            let mixed, word;
            if (round === 0) { mixed = (b & c) | (~b & d); word = step; }
            else if (round === 1) { mixed = (d & b) | (~d & c); word = (5 * step + 1) % 16; }
            else if (round === 2) { mixed = b ^ c ^ d; word = (3 * step + 5) % 16; }
            else { mixed = c ^ (b | ~d); word = (7 * step) % 16; }
            const sum = (a + mixed + constants[step] + view.getUint32(offset + 4 * word, true)) >>> 0;
            const shift = rotations[round][step % 4];
            const next = (b + ((sum << shift) | (sum >>> (32 - shift)))) >>> 0;
            [a, b, c, d] = [d, next, b, c];
        }
        [a, b, c, d].forEach((word, index) => { state[index] = (state[index] + word) >>> 0; });
    }
    return state.map(word => Array.from({ length: 4 }, (_, index) => ((word >>> (index * 8)) & 255).toString(16).padStart(2, '0')).join('')).join('');
}
module.exports = md5;
},

"core/ownership.js": function (module, exports, require) {
'use strict';
function isManagedQuestionFrame(windowObject) {
    try {
        for (let current = windowObject, depth = 0; current && depth < 12; depth++) {
            if (current.name === 'yixue-managed-chapter') return true;
            if (current.parent === current) break;
            current = current.parent;
        }
    } catch { /* Cross-origin ancestors cannot be inspected. */ }
    return false;
}
async function claimCourseSurface(windowObject, documentObject, { signal } = {}) {
    const tag = 'data-yixue-course-owner';
    if (signal?.aborted || documentObject.documentElement.hasAttribute(tag)) return false;
    const bus = 'yixue-course-ui-owner-v1';
    documentObject.documentElement.setAttribute(tag, 'pending');
    let listener;
    const cleanup = () => { windowObject.removeEventListener('message', listener); documentObject.documentElement.removeAttribute(tag); };
    signal?.addEventListener('abort', cleanup, { once: true });
    if (windowObject.top === windowObject) {
        documentObject.documentElement.setAttribute(tag, 'top');
        listener = event => {
            const data = event.data;
            if (data?.channel !== bus || data.type !== 'probe' || typeof data.id !== 'string' || data.id.length > 100) return;
            try { event.source?.postMessage({ channel: bus, type: 'owner', id: data.id }, event.origin === 'null' ? '*' : event.origin); } catch {}
        };
        windowObject.addEventListener('message', listener);
        for (let index = 0; index < windowObject.frames.length; index++) {
            try { windowObject.frames[index].postMessage({ channel: bus, type: 'ready' }, '*'); } catch {}
        }
        return true;
    }
    const nonce = windowObject.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    let delegated = false;
    await new Promise(resolve => {
        const finish = () => { clearTimeout(timer); signal?.removeEventListener('abort', finish); resolve(); };
        const timer = setTimeout(finish, 450);
        signal?.addEventListener('abort', finish, { once: true });
        listener = event => {
            if (event.source !== windowObject.top || event.data?.channel !== bus) return;
            if (event.data.type !== 'ready' && !(event.data.type === 'owner' && event.data.id === nonce)) return;
            delegated = true;
            documentObject.documentElement.setAttribute(tag, 'delegated');
            windowObject.dispatchEvent(new Event('yixue-course-ui-suppressed'));
            finish();
        };
        windowObject.addEventListener('message', listener);
        try { windowObject.top.postMessage({ channel: bus, type: 'probe', id: nonce }, '*'); } catch { finish(); }
    });
    if (signal?.aborted) return false;
    if (!delegated) documentObject.documentElement.setAttribute(tag, 'frame');
    return !delegated;
}
module.exports = { claimCourseSurface, isManagedQuestionFrame };
},

"core/primitives.js": function (module, exports, require) {
'use strict';
const abortError = () => Object.assign(new Error('任务已中止'), { name: 'AbortError' });

let sharedTimerWorker = null, workerUnavailable = false, workerSeq = 0;
const workerCallbacks = new Map();

function getTimerWorker() {
    if (sharedTimerWorker) return sharedTimerWorker;
    if (workerUnavailable || typeof Worker !== 'function' || typeof Blob !== 'function' || typeof URL?.createObjectURL !== 'function') return null;
    try {
        const code = 'const t=new Map();self.onmessage=e=>{const{id,ms,cancel}=e.data;if(cancel){clearTimeout(t.get(id));t.delete(id);return;}t.set(id,setTimeout(()=>{t.delete(id);self.postMessage(id);},ms));};';
        const url = URL.createObjectURL(new Blob([code], { type: 'application/javascript' }));
        const worker = new Worker(url);
        URL.revokeObjectURL(url);
        worker.onmessage = event => {
            const cb = workerCallbacks.get(event.data);
            if (cb) { workerCallbacks.delete(event.data); cb(); }
        };
        worker.onerror = () => {
            workerUnavailable = true;
            if (sharedTimerWorker === worker) sharedTimerWorker = null;
            for (const [id, cb] of [...workerCallbacks.entries()]) { workerCallbacks.delete(id); cb(); }
        };
        sharedTimerWorker = worker;
        return worker;
    } catch (_) {
        workerUnavailable = true;
        return null;
    }
}

function delay(milliseconds, signal) {
    const ms = Math.max(0, Number(milliseconds) || 0);
    return new Promise((resolve, reject) => {
        if (signal?.aborted) return reject(abortError());
        const useWorker = ms >= 5000 && typeof document !== 'undefined' && document.hidden === true;
        const worker = useWorker ? getTimerWorker() : null;
        if (worker) {
            const id = ++workerSeq;
            const cancel = () => {
                workerCallbacks.delete(id);
                try { worker.postMessage({ id, cancel: true }); } catch (_) {}
                signal?.removeEventListener('abort', cancel);
                reject(abortError());
            };
            signal?.addEventListener('abort', cancel, { once: true });
            workerCallbacks.set(id, () => { signal?.removeEventListener('abort', cancel); resolve(); });
            try { worker.postMessage({ id, ms }); return; }
            catch (_) { workerCallbacks.delete(id); signal?.removeEventListener('abort', cancel); }
        }
        let timer;
        const cancel = () => { clearTimeout(timer); signal?.removeEventListener('abort', cancel); reject(abortError()); };
        signal?.addEventListener('abort', cancel, { once: true });
        timer = setTimeout(() => { signal?.removeEventListener('abort', cancel); resolve(); }, ms);
    });
}
function unwrapWindow(win) {
    try { return win?.wrappedJSObject || win; }
    catch (_) { return win; }
}
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, symbol => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[symbol]);
function toText(value, documentObject = globalThis.document) {
    if (typeof documentObject?.createElement !== 'function') documentObject = globalThis.document;
    if (!documentObject) return String(value ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const fragment = documentObject.createElement('template');
    fragment.innerHTML = String(value ?? '').replace(/<(?:br|\/p|\/div|\/li)\b[^>]*>/gi, ' ');
    fragment.content.querySelectorAll('script,style').forEach(element => element.remove());
    return (fragment.content.textContent || '').replace(/\s+/g, ' ').trim();
}
function parseCookie(name, cookie = globalThis.document?.cookie || '') {
    const entry = cookie.split(';').map(part => part.trim()).find(part => part.startsWith(name + '='));
    if (!entry) return '';
    try { return decodeURIComponent(entry.slice(name.length + 1)); } catch { return entry.slice(name.length + 1); }
}
function disposableScope() {
    const cleanups = [];
    return {
        add(cleanup) { cleanups.push(cleanup); return cleanup; },
        listen(target, event, callback, options) { target.addEventListener(event, callback, options); cleanups.push(() => target.removeEventListener(event, callback, options)); },
        dispose() { for (const cleanup of cleanups.splice(0).reverse()) { try { cleanup(); } catch {} } },
    };
}
module.exports = { delay, unwrapWindow, escapeText, toText, parseCookie, abortError, disposableScope };
},

"core/product.js": function (module, exports, require) {
'use strict';
const metadata = require('../metadata.json');
module.exports = {
    metadata,
    brand: '易学·超星学习通助手',
    company: metadata.author,
    pricingNotice: '脚本本身免费使用，题库服务可能收费。',
    support: '有任何使用疑问可以加入 QQ 群反馈，QQ群：952042950。',
    scriptRule: '请仅启用本脚本，禁止与其他网课脚本同时运行，以免重复查题或互相控制播放器。',
    scriptcatURL: 'https://scriptcat.org/zh-CN/script-show-page/8747',
    updateHomeURL: 'https://yixue.zy1314520.eu.org/',
};
},

"core/routes.js": function (module, exports, require) {
'use strict';
const { parseCookie } = require('./primitives');
const metadata = require('../metadata.json');
const siteHosts = [].concat(metadata.match).map(pattern => /^\*:\/\/([^/]+)\/\*$/.exec(pattern)?.[1]).filter(Boolean);
const siteIncludes = [].concat(metadata.include || []).map(pattern => {
    const match = /^\/(.+)\/([a-z]*)$/.exec(pattern);
    return new RegExp(match[1], match[2] || 'i');
});
function isSupportedSite(href) {
    try {
        const url = new URL(href);
        if (!/^https?:$/.test(url.protocol) || url.username || url.password) return false;
        return siteHosts.some(host => host === url.hostname || (host.startsWith('*.') && (url.hostname === host.slice(2) || url.hostname.endsWith(host.slice(1)))))
            || siteIncludes.some(pattern => pattern.test(url.href));
    } catch { return false; }
}

function vpnPrefix(pathname) {
    return pathname.match(/^(.*\/https?\/(?:\d{1,5}\/)?[a-z0-9._-]+)(?:\/|$)/i)?.[1] || '';
}
function classifyPage(href) {
    const path = new URL(href).pathname;
    if (/\/mycourse\/(?:stu|studentcourse)\/?$/.test(path)) return 'entry';
    if (/\/mooc-ans\/course\/(?:portal\/)?(?:yixue-console|999999999[\d.]+)(?:\.html)?\/?$/.test(path)) return 'dashboard';
    if (/\/mycourse\/studentstudy\/?$/.test(path)) return 'study';
    if (/\/page\/quiz\/stu\/answerQuestion2(?:\/|$)/i.test(path)) return 'work';
    if (/\/work\/(?:getAllWork|list)|\/mooc2\/work\/list/.test(path)) return 'work-list';
    if (/\/work\/(?:doHomeWorkNew|dowork)|\/mooc2\/work\/dowork/.test(path)) return 'work';
    if (/\/(?:api\/work|work\/phone\/work)\/?$/.test(path)) return 'work';
    if (/reVersionTestStartNew|\/exam\/preview|\/exam\/test\/reVersion|\/exam\/test\/start/.test(path)) return 'exam';
    if (/exam-list|examnotes|\/exam\/test\/?$/.test(path)) return 'exam-list';
    return 'other';
}
function rootFamily(host) {
    const labels = String(host || '').toLowerCase().split('.').filter(Boolean);
    if (labels.length <= 2) return labels.join('.');
    const tail2 = labels.slice(-2).join('.');
    if (['edu.cn', 'com.cn', 'net.cn', 'org.cn', 'gov.cn', 'ac.cn'].includes(tail2)) return labels.slice(-3).join('.');
    return tail2;
}
function studyOrigin(url, serverHost, prefix) {
    if (prefix) return url.origin;
    if (serverHost) {
        try {
            const candidate = new URL(serverHost, url);
            const studyHost = /^mooc1(?:-\d+|-api)?\./i.test(candidate.hostname);
            if (['https:', 'http:'].includes(candidate.protocol) && !candidate.username && !candidate.password &&
                candidate.pathname === '/' && !candidate.search && !candidate.hash &&
                (candidate.origin === url.origin || (studyHost && rootFamily(candidate.hostname) === rootFamily(url.hostname)))) {
                return candidate.origin;
            }
        } catch (_) { /* An invalid page setting must not replace the course server. */ }
    }
    // 现代课程门户（mooc2-ans.*）对应经典学习接口节点（mooc1.*）
    if (/^mooc2-ans\./i.test(url.hostname)) {
        const converted = new URL(url.origin);
        converted.hostname = url.hostname.replace(/^mooc2-ans\./i, 'mooc1.');
        return converted.origin;
    }
    return url.origin;
}
function readCourseContext(href, { title = '', cookie = '', document: page, serverHost = '' } = {}) {
    const url = new URL(href);
    const param = (...keys) => keys.map(key => url.searchParams.get(key)).find(Boolean) || '';
    const prefix = vpnPrefix(url.pathname);
    return {
        origin: studyOrigin(url, serverHost, prefix),
        prefix,
        courseId: param('courseid', 'courseId'), classId: param('classid', 'clazzid', 'classId'), cpi: param('cpi'),
        uid: param('uid', 'userId') || parseCookie('UID', cookie) || parseCookie('_uid', cookie) || page?.querySelector('input[name="userId"],#uploadUid')?.value || '',
        fid: parseCookie('fid', cookie),
        courseName: param('coursename') || title.replace(/-首页$/, '') || '章节学习控制台',
    };
}
function consoleUrl(context) {
    const url = new URL((context.prefix || '') + '/mooc-ans/course/yixue-console.html', context.origin);
    for (const [key, value] of Object.entries({ ut: 's', classid: context.classId, courseid: context.courseId, cpi: context.cpi, coursename: context.courseName, uid: context.uid })) url.searchParams.set(key, value || '');
    return url.href;
}
module.exports = { classifyPage, readCourseContext, consoleUrl, isSupportedSite, vpnPrefix };
},

"core/screen-awake.js": function (module, exports, require) {
'use strict';

function createScreenAwake({ document, window, onChange }) {
    let enabled = true, running = false, disposed = false, version = 0;
    let lock = null, pending = null, state;
    const wanted = () => !disposed && enabled && running && !document.hidden;
    function report(value) {
        if (!disposed && value !== state) { state = value; onChange?.(value); }
    }
    function release(value) {
        if (!value || value.released) return;
        try { Promise.resolve(value.release()).catch(() => {}); } catch (_) {}
    }
    function sync() {
        if (disposed) return;
        if (!wanted()) {
            version++;
            const previous = lock; lock = null; release(previous);
            report(!running ? 'idle' : !enabled ? 'disabled' : 'background');
            return;
        }
        if (window.isSecureContext === false || typeof window.navigator?.wakeLock?.request !== 'function') { report('unavailable'); return; }
        if (lock && !lock.released) { report('active'); return; }
        if (pending) return;
        const requestedVersion = version;
        report('requesting');
        let request;
        try { request = window.navigator.wakeLock.request('screen'); }
        catch (_) { report('blocked'); return; }
        pending = Promise.resolve(request).then(value => {
            if (!wanted() || requestedVersion !== version) { release(value); return; }
            if (value.released) { report('released'); return; }
            lock = value;
            value.addEventListener('release', () => {
                if (lock !== value) return;
                lock = null;
                report(wanted() ? 'released' : !running ? 'idle' : !enabled ? 'disabled' : 'background');
            }, { once: true });
            report('active');
        }).catch(() => {
            if (wanted() && requestedVersion === version) report('blocked');
        }).finally(() => {
            pending = null;
            if (wanted() && requestedVersion !== version) sync();
        });
    }
    document.addEventListener('visibilitychange', sync);
    return {
        update(values = {}) {
            if (disposed) return;
            if (values.enabled !== undefined) enabled = Boolean(values.enabled);
            if (values.running !== undefined) running = Boolean(values.running);
            sync();
        },
        destroy() {
            if (disposed) return;
            disposed = true; version++;
            document.removeEventListener('visibilitychange', sync);
            const previous = lock; lock = null; release(previous);
        },
    };
}

module.exports = createScreenAwake;
},

"core/script-guard.js": function (module, exports, require) {
'use strict';
const { abortError } = require('./primitives');
const OWNER = 'data-yixue-script-instance';
const CONFLICT = 'yixue-script-concurrent';
const FOREIGN = '#skpannel,#skshadow,#ocs-app,#ocs-root,[data-ocs-app],#chaoxing-helper,#xuexitong-helper,#abc-helper-root';

function hasForeignScript(document, pageWindow, seen = new Set()) {
    if (!document || seen.has(document) || seen.size > 30) return false;
    seen.add(document);
    try { if (Array.isArray(pageWindow?.checkConcurrency) && pageWindow.checkConcurrency.length) return true; } catch {}
    if ([...document.querySelectorAll(FOREIGN)].some(node => !node.closest('#yixue-ui-root'))) return true;
    for (const node of document.querySelectorAll('[id$="-helper-root"]')) {
        if (node.closest('#yixue-ui-root')) continue;
        if (/学习通|超星|网课|智慧树|知到/.test(node.textContent + (node.shadowRoot?.textContent || ''))) return true;
        if (node.shadowRoot && hasForeignScript(node.shadowRoot, pageWindow, seen)) return true;
    }
    for (const frame of document.querySelectorAll('iframe,frame')) {
        try { if (hasForeignScript(frame.contentDocument, frame.contentWindow, seen)) return true; } catch {}
    }
    try {
        const parent = pageWindow?.parent;
        if (parent && parent !== pageWindow && hasForeignScript(parent.document, parent, seen)) return true;
    } catch { /* Cross-origin ancestors cannot be inspected. */ }
    return false;
}
function createScriptGuard({ document, window, pageWindow = window, onConflict = () => {} }) {
    const root = document.documentElement, controller = new AbortController();
    const instance = window.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    let destroyed = false, observer, timer;
    function stop() { observer?.disconnect(); window.clearInterval(timer); document.removeEventListener(CONFLICT, conflict); }
    function conflict() {
        if (controller.signal.aborted || destroyed) return;
        controller.abort(abortError()); stop(); onConflict();
    }
    function check() {
        if (destroyed || controller.signal.aborted) return false;
        if (hasForeignScript(document, pageWindow) || root.getAttribute(OWNER) !== instance || document.querySelectorAll('#yixue-ui-root').length > 1) conflict();
        return !controller.signal.aborted;
    }
    if (root.hasAttribute(OWNER) || root.dataset.yixueBooted) {
        document.dispatchEvent(new window.Event(CONFLICT));
        conflict();
    } else {
        root.setAttribute(OWNER, instance);
        document.addEventListener(CONFLICT, conflict);
        if (check()) {
            observer = new window.MutationObserver(records => {
                if (!records?.length || records.some(record => !(record.target.nodeType === 1 ? record.target : record.target.parentElement)?.closest('#yixue-ui-root'))) check();
            });
            observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['id', 'data-ocs-app', OWNER] });
            timer = window.setInterval(check, 1000);
        }
    }
    return {
        signal: controller.signal, check,
        assertAllowed() { if (!check()) throw abortError(); },
        destroy() { if (destroyed) return; destroyed = true; controller.abort(abortError()); stop(); if (root.getAttribute(OWNER) === instance) root.removeAttribute(OWNER); },
    };
}
module.exports = { createScriptGuard, hasForeignScript };
},

"core/settings.js": function (module, exports, require) {
'use strict';
const defaults = Object.freeze({
    doVideo: true, doDocument: true, doLive: true, doWork: true, doRenwu: false, doNoMission: false,
    doAI: true, autoSubmit: true, keepAwake: true, bgAudioKeepAlive: true,
    // 本地后台守护进程（127.0.0.1:6503/add）仅支持在代码内手动开启，不在 UI 展示
    localDaemonEnabled: false, localDaemonUrl: 'http://127.0.0.1:6503/add',
    autoNextQuestion: true, autoMastery: false,
    beisu: 1, vgqtlv: 85, dailyLimitHours: 18,
});
function createSettings({ read, write }) {
    function normalize(key, value) {
        if (!(key in defaults)) return undefined;
        if (typeof defaults[key] === 'boolean') return [true, false, 0, 1].includes(value) ? Boolean(value) : defaults[key];
        if (typeof defaults[key] === 'string') {
            const text = String(value ?? '').trim();
            if (key === 'localDaemonUrl') {
                try {
                    const url = new URL(text);
                    if (['http:', 'https:'].includes(url.protocol) && ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)) return url.href;
                } catch (_) {}
                return defaults[key];
            }
            return text || defaults[key];
        }
        const numeric = Number(value);
        const valid = Number.isFinite(numeric) && (
            key === 'beisu' ? numeric >= 0.5 && numeric <= 16
                : key === 'dailyLimitHours' ? numeric >= 1 && numeric <= 24
                : numeric >= 0 && numeric <= 100
        );
        return valid ? numeric : defaults[key];
    }
    const get = (key, fallback) => key in defaults ? normalize(key, read(key, defaults[key])) : read(key, fallback);
    return {
        get,
        set(key, value) {
            if (!(key in defaults)) throw new Error('未知配置项');
            const normalized = normalize(key, value);
            if (typeof defaults[key] === 'number' && normalized !== Number(value)) {
                throw new RangeError(key === 'beisu' ? '倍速必须在0.5-16之间' : key === 'dailyLimitHours' ? '单日预警时长必须在1-24小时之间' : '正确率必须在0-100之间');
            }
            write(key, normalized);
            return normalized;
        },
        snapshot: () => Object.fromEntries(Object.keys(defaults).map(key => [key, get(key)])),
    };
}
module.exports = { createSettings, defaults };
},

"core/task-cache.js": function (module, exports, require) {
'use strict';

const STORAGE_KEY = 'yixueCompletedTasksV1';
const MAX_ENTRIES = 2000;
const TTL_MS = 7 * 24 * 3600 * 1000;

function cacheKey({ uid = '', courseId = '', classId = '', chapterId = '', taskId = '' } = {}) {
    if (!courseId || !chapterId || !taskId) return '';
    return [uid || 'u', courseId, classId || '', chapterId, taskId].map(v => String(v).trim()).join(':');
}

function createTaskCache({ store, now = Date.now } = {}) {
    const readMap = () => {
        try {
            const raw = store?.read?.(STORAGE_KEY, {});
            return raw && typeof raw === 'object' && !Array.isArray(raw) ? { ...raw } : {};
        } catch (_) { return {}; }
    };
    const writeMap = data => {
        try { store?.write?.(STORAGE_KEY, data); } catch (_) {}
    };
    return {
        has(meta) {
            const key = cacheKey(meta);
            if (!key) return false;
            const map = readMap();
            const entry = map[key];
            if (!entry || typeof entry.doneAt !== 'number') return false;
            if (now() - entry.doneAt > TTL_MS) {
                delete map[key];
                writeMap(map);
                return false;
            }
            return true;
        },
        mark(meta) {
            const key = cacheKey(meta);
            if (!key) return false;
            const current = now();
            const map = readMap();
            map[key] = {
                doneAt: current,
                type: String(meta.type || ''),
                name: String(meta.name || '').slice(0, 120),
            };
            const valid = Object.entries(map).filter(([, item]) => item && typeof item.doneAt === 'number' && current - item.doneAt <= TTL_MS);
            if (valid.length > MAX_ENTRIES) {
                valid.sort((a, b) => b[1].doneAt - a[1].doneAt);
                valid.length = MAX_ENTRIES;
            }
            writeMap(Object.fromEntries(valid));
            return true;
        },
        clearCourse({ uid = '', courseId = '', classId = '' } = {}) {
            if (!courseId) return 0;
            const prefix = [uid || 'u', courseId, classId || ''].map(v => String(v).trim()).join(':') + ':';
            const map = readMap();
            let removed = 0;
            for (const key of Object.keys(map)) {
                if (key.startsWith(prefix)) { delete map[key]; removed++; }
            }
            if (removed) writeMap(map);
            return removed;
        },
    };
}

module.exports = { createTaskCache, cacheKey, STORAGE_KEY, MAX_ENTRIES, TTL_MS };
},

"core/updates.js": function (module, exports, require) {
'use strict';
const { metadata } = require('./product');
const CACHE_KEY = 'yixueScriptUpdateV1';
const INTERVAL = 12 * 3600000;
const ERROR_INTERVAL = 15 * 60000;
// Keep metadata delimiters split: script marketplaces may rewrite every full block.
const MANIFEST_OPEN = '// ==' + 'UserScript==';
const MANIFEST_CLOSE = '// ==/' + 'UserScript==';
const legacyName = '易学·超星学习通助手[AI答题][一键启动][最小化运行]';
function parseVersion(value) {
    if (typeof value !== 'string' || !/^\d{1,9}(?:\.\d{1,9}){0,3}$/.test(value)) throw new Error('更新清单版本号无效');
    return value.split('.').map(Number);
}
function compareVersions(left, right) {
    const a = parseVersion(left), b = parseVersion(right);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        const delta = (a[i] || 0) - (b[i] || 0);
        if (delta) return Math.sign(delta);
    }
    return 0;
}
function readManifest(source) {
    if (typeof source !== 'string' || source.length > 12000 || !source.startsWith(MANIFEST_OPEN)) throw new Error('未取得有效的脚本更新清单');
    const end = source.indexOf(MANIFEST_CLOSE);
    if (end < 0) throw new Error('脚本更新清单不完整');
    const header = source.slice(0, end);
    const field = key => {
        const matches = [...header.matchAll(new RegExp('^// @' + key + '\\s+([^\\r\\n]+)$', 'gm'))];
        if (matches.length !== 1) throw new Error('脚本更新清单字段无效');
        return matches[0][1].trim();
    };
    if (![metadata.name, legacyName].includes(field('name')) || field('namespace') !== metadata.namespace) throw new Error('更新清单不属于易学助手');
    const version = field('version'); parseVersion(version);
    return version;
}
function createUpdateChecker({ request, store = { read: (key, fallback) => fallback, write() {} }, currentVersion = metadata.version, now = () => Date.now() }) {
    parseVersion(currentVersion);
    const subscribers = new Set();
    let snapshot = { status: 'idle', currentVersion, downloadURL: metadata.downloadURL };
    let flight = null, handle = null, cancel = null, timer, destroyed = false;
    const publish = patch => {
        snapshot = { ...snapshot, ...patch };
        for (const listener of subscribers) { try { listener(snapshot); } catch {} }
        return snapshot;
    };
    const success = version => ({ status: compareVersions(version, currentVersion) > 0 ? 'available' : compareVersions(version, currentVersion) < 0 ? 'ahead' : 'current', latestVersion: version, error: '' });
    function check({ force = false } = {}) {
        if (destroyed) return Promise.resolve(snapshot);
        if (flight) return flight;
        if (!force) {
            const cache = store.read(CACHE_KEY, null);
            if (cache && cache.checkedAt <= now() && now() - cache.checkedAt < (cache.error ? ERROR_INTERVAL : INTERVAL)) {
                if (typeof cache.error === 'string' && cache.error) return Promise.resolve(publish({ status: 'error', error: cache.error, latestVersion: '' }));
                try { return Promise.resolve(publish(success(cache.version))); } catch {}
            }
        }
        publish({ status: 'checking', error: '' });
        let resolveFlight;
        flight = new Promise(resolve => { resolveFlight = resolve; });
        const pending = flight;
        let settled = false;
        const finish = (error, version) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer); timer = null;
            const result = error ? { status: 'error', error: error.message, latestVersion: '' } : success(version);
            if (!destroyed) {
                try { store.write(CACHE_KEY, { checkedAt: now(), version: version || '', error: error?.message || '' }); } catch {}
                publish(result);
            }
            flight = null; handle = null; cancel = null;
            resolveFlight(snapshot);
        };
        cancel = () => finish(new Error('脚本更新检查已取消'));
        timer = setTimeout(() => {
            const abort = handle;
            finish(new Error('脚本更新检查超时，请稍后重试'));
            try { abort?.abort?.(); } catch {}
        }, 10000);
        try {
            handle = request({ method: 'GET', url: metadata.updateURL, anonymous: true, responseType: 'text', timeout: 10000,
                headers: { Accept: 'text/plain', 'Cache-Control': 'no-cache' },
                onload(response) {
                    try {
                        if (response.status !== 200) throw new Error('更新服务暂不可用（HTTP ' + response.status + '）');
                        if (response.finalUrl && response.finalUrl !== metadata.updateURL) throw new Error('更新清单跳转地址不可信');
                        finish(null, readManifest(response.responseText));
                    } catch (error) { finish(error); }
                },
                onerror: () => finish(new Error('无法连接更新服务，请稍后重试')),
                ontimeout: () => finish(new Error('脚本更新检查超时，请稍后重试')),
                onabort: () => finish(new Error('脚本更新检查已取消')),
            });
            if (settled) handle = null;
        } catch (error) { finish(error); }
        return pending;
    }
    return {
        state: () => snapshot, check,
        subscribe(listener) { subscribers.add(listener); listener(snapshot); return () => subscribers.delete(listener); },
        destroy() { if (destroyed) return; destroyed = true; subscribers.clear(); const abort = handle; cancel?.(); abort?.abort?.(); },
    };
}
module.exports = { createUpdateChecker, readManifest, compareVersions };
},

"metadata.json": function (module, exports, require) {
module.exports = {
    "name": "易学网课助手｜超星学习通·知到智慧树｜全能题库·章节任务辅助",
    "namespace": "易学团队",
    "version": "1.2.0",
    "description": "🏆【易学·超星学习通助手】🚀 支持超星学习通、兼容知到智慧树！【📚题库 + 🤖AI双引擎】支持单选、多选、判断、填空题智能查询与辅助填写，题库匹配结合AI参考答案，轻松应对学习难题！【⚡智能课程辅助】视频倍速播放、自动切换章节任务、文档图书任务辅助、章节测验自动填写；兼容的作业与考试页面支持智能查题、辅助填写及自动切换下一题！【🎯便捷操作】可视化控制台、实时运行日志、悬浮窗控制、任务自由开关！一键安装，简单易用，脚本本体免费，持续维护优化！",
    "author": "三街网络",
    "copyright": "2026 三街网络，保留所有权利",
    "antifeature": [
        "payment 脚本本身免费使用，题库查询及 AI 服务可能收费，具体以题库积分或会员套餐规则为准；可关闭答题功能。"
    ],
    "supportURL": "https://scriptcat.org/zh-CN/script-show-page/8747/issue",
    "homepageURL": "https://www.yxzs.love/",
    "updateURL": "https://yixue.zy1314520.eu.org/yixue.meta.js",
    "downloadURL": "https://yixue.zy1314520.eu.org/yixue.user.js",
    "icon": "https://www.yxzs.love/assets/yixue-logo.png?v=20261028",
    "icon64": "https://www.yxzs.love/assets/yixue-logo.png?v=20261028",
    "run-at": "document-end",
    "storageName": "易学团队",
    "match": [
        "*://*.chaoxing.com/*",
        "*://*.zhihuishu.com/*",
        "*://*.xueyinonline.com/*",
        "*://*.polymas.com/*",
        "*://mooc.s.ecust.edu.cn/*",
        "*://mooc1.cqrspx.cn/*",
        "*://mooc1.cugbonline.cn/*",
        "*://mooc1.ecnusole.com/*",
        "*://mooc1.gdhkmooc.com/*",
        "*://mooc1.hncj.edu.cn/*",
        "*://mooc1.hnsyu.net/*",
        "*://mooc1.hnust.edu.cn/*",
        "*://mooc1.hnvist.cn/*",
        "*://mooc1.jxjyzx.xust.edu.cn/*",
        "*://mooc1.ntu.edu.cn/*",
        "*://mooc1.qutjxjy.cn/*",
        "*://mooc1.wht.zjelib.cn/*",
        "*://mooc1.wljx.hfut.edu.cn/*",
        "*://mooc1.xust.edu.cn/*",
        "*://mooc1.xynu.edu.cn/*",
        "*://mooc1.ynny.cn/*",
        "*://mooc1.zut.edu.cn/*",
        "*://stat2-ans.cqrspx.cn/*",
        "*://stat2-ans.cugbonline.cn/*",
        "*://stat2-ans.ecnusole.com/*",
        "*://stat2-ans.gdhkmooc.com/*",
        "*://stat2-ans.hncj.edu.cn/*",
        "*://stat2-ans.hnsyu.net/*",
        "*://stat2-ans.hnust.edu.cn/*",
        "*://stat2-ans.hnvist.cn/*",
        "*://stat2-ans.istudy.szpu.edu.cn/*",
        "*://stat2-ans.jxjyzx.xust.edu.cn/*",
        "*://stat2-ans.jxzsxx.jxrtvu.com/*",
        "*://stat2-ans.ntu.edu.cn/*",
        "*://stat2-ans.qutjxjy.cn/*",
        "*://stat2-ans.wht.zjelib.cn/*",
        "*://stat2-ans.wljx.hfut.edu.cn/*",
        "*://stat2-ans.xust.edu.cn/*",
        "*://stat2-ans.xynu.edu.cn/*",
        "*://stat2-ans.ynny.cn/*",
        "*://stat2-ans.zut.edu.cn/*",
        "*://webvpn.ahmu.edu.cn/*"
    ],
    "grant": [
        "unsafeWindow",
        "GM_xmlhttpRequest",
        "GM_info",
        "GM_getValue",
        "GM_setValue",
        "GM_registerMenuCommand"
    ],
    "connect": [
        "chaoxing.com",
        "xueyinonline.com",
        "zhihuishu.com",
        "polymas.com",
        "api.sanzwk.com",
        "tk.sanzwk.com",
        "yixue.zy1314520.eu.org",
        "127.0.0.1",
        "localhost",
        "ahmu.edu.cn",
        "cqrspx.cn",
        "cugbonline.cn",
        "ecnusole.com",
        "ecust.edu.cn",
        "gdhkmooc.com",
        "hfut.edu.cn",
        "hncj.edu.cn",
        "hnsyu.net",
        "hnust.edu.cn",
        "hnvist.cn",
        "jxrtvu.com",
        "ntu.edu.cn",
        "qutjxjy.cn",
        "szpu.edu.cn",
        "xust.edu.cn",
        "xynu.edu.cn",
        "ynny.cn",
        "zjelib.cn",
        "zut.edu.cn"
    ],
    "license": "禁止二开",
    "include": [
        "/^https?:\\/\\/(?:mooc[12](?:-ans|-api|-[0-9]+)?|stat[12]-ans)\\.(?:[a-z0-9-]+\\.)+edu\\.cn(?::[0-9]+)?\\//",
        "/^https?:\\/\\/(?:webvpn[0-9]*|vpn[0-9]*)\\.(?:[a-z0-9-]+\\.)+edu\\.cn(?::[0-9]+)?\\/https?\\/(?:[0-9]{1,5}\\/)?[a-z0-9._-]+\\/(?:(?:mooc(?:[12]-ans|-ans)?|exam-ans|work-ans|stat[12]-ans)\\/)?(?:mycourse|knowledge|ananas|work|exam|mooc2|course|modules|api\\/work|page\\/quiz)(?:\\/|[?#]|$)/"
    ]
};
},

"platform/card-parser.js": function (module, exports, require) {
'use strict';

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const { assignments, literalText } = require('./script-data');

// Only the JSON value on the right side is consumed. Page JavaScript is never run.
function parseCardData(html) {
    let seen = false;
    for (const candidate of assignments(html, 'mArg')) {
        seen = true;
        let text;
        try { text = literalText(candidate); }
        catch (_) { throw new Error('章节内容解析失败：mArg 数据不完整或包含表达式'); }
        if (text === '$mArg') return { kind: 'end' };
        if (['null', 'undefined', '""', "''", '{}', '[]'].includes(text.replace(/\s/g, ''))) continue;
        let data;
        try { data = JSON.parse(text); }
        catch (_) { throw new Error('章节内容解析失败：mArg 不是有效 JSON'); }
        if (!isRecord(data) || !isRecord(data.defaults) || !Array.isArray(data.attachments)) {
            throw new Error('章节内容解析失败：defaults 或 attachments 格式不正确');
        }
        return { kind: 'page', defaults: data.defaults, attachments: data.attachments };
    }
    throw new Error('章节内容解析失败：' + (seen ? '仅找到 mArg 初始化值，未找到任务数据' : '未找到 mArg'));
}

function plainText(html) {
    const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
    return String(html).replace(/<[^>]*>/g, '').replace(/&(#\d+|#x[a-f\d]+|amp|lt|gt|quot|apos|nbsp);/gi, (whole, entity) => {
        if (entity[0] !== '#') return entities[entity.toLowerCase()] || whole;
        const code = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
        return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    }).replace(/\s+/g, ' ').trim();
}

function attributes(tag) {
    const result = Object.create(null);
    const source = tag.replace(/^<\/?[\w:-]+/, '').replace(/\/?\s*>$/, '');
    for (const match of source.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
        const key = match[1].toLowerCase();
        if (!(key in result)) result[key] = match[2] ?? match[3] ?? match[4] ?? '';
    }
    return result;
}

function elementText(source, element, excluded = []) {
    if (element.contentEnd === null) return '';
    let cursor = element.contentStart, content = '';
    for (const node of excluded.filter(node => node.end !== null && node.start >= element.contentStart && node.end <= element.contentEnd).sort((a, b) => a.start - b.start || b.end - a.end)) {
        if (node.start < cursor) continue;
        content += source.slice(cursor, node.start);
        cursor = node.end;
    }
    return plainText(content + source.slice(cursor, element.contentEnd));
}

function parseCatalog(html) {
    const chapters = new Map(), elements = [], stack = [];
    // These blocks are inert markup, not chapters present in the course catalog.
    const source = String(html || '').replace(/<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
    const tags = /<(\/?)([a-z][\w:-]*)(?:"[^"]*"|'[^']*'|[^'">])*>/gi;
    const voidTags = /^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/;
    for (const match of source.matchAll(tags)) {
        const tag = match[2].toLowerCase();
        if (match[1]) {
            let index = stack.length - 1;
            while (index >= 0 && stack[index].tag !== tag) index--;
            if (index < 0) continue;
            const element = stack[index];
            element.contentEnd = match.index;
            element.end = match.index + match[0].length;
            stack.length = index;
        } else {
            const attrs = attributes(match[0]);
            const element = { tag, attrs, start: match.index, contentStart: match.index + match[0].length,
                parent: stack.at(-1), contentEnd: null, end: null, chapterId: /^cur(\d+)$/.exec(attrs.id || '')?.[1] };
            elements.push(element);
            if (!voidTags.test(tag) && !/\/>$/.test(match[0])) stack.push(element);
            else element.end = element.contentEnd = element.contentStart;
        }
    }
    const hasClass = (element, pattern) => pattern.test(element.attrs.class || '');
    for (const element of elements) {
        if (!element.chapterId || element.contentEnd === null || hasClass(element, /(?:^|\s)chapter_unit(?:\s|$)/)) continue;
        const owned = elements.filter(candidate => {
            if (candidate.start < element.contentStart || candidate.start >= element.contentEnd) return false;
            for (let parent = candidate; parent && parent !== element; parent = parent.parent) if (parent.chapterId) return false;
            return true;
        });
        const badges = owned.filter(candidate => hasClass(candidate, /(?:^|\s)(?:jobUnfinishCount|catalog_points_yi)(?:\s|$)/)
            || /^jobUnfinishCount\d*$/.test(candidate.attrs.id || ''));
        // A missing/dynamic badge is unknown, never proof that the chapter is complete.
        // Hidden job markers and hover tips often precede the actual visible number.
        let remaining = null;
        for (const badge of badges) {
            const tips = owned.filter(candidate => hasClass(candidate, /(?:^|\s)(?:prevHoverTips|bntHoverTips)(?:\s|$)/));
            const value = elementText(source, badge, tips);
            const numeric = /^\d+$/.test(value) ? Number(value) : NaN;
            if (Number.isSafeInteger(numeric)) { remaining = numeric; break; }
        }
        const nameNode = owned.find(candidate => hasClass(candidate, /(?:^|\s)(?:posCatalog_name|catalog_name)(?:\s|$)/));
        const title = element.attrs.title || nameNode?.attrs.title;
        const excluded = elements.filter(candidate => candidate.chapterId && candidate.start >= element.contentStart && candidate.end <= element.contentEnd && candidate.end !== null);
        const name = title ? plainText(title) : elementText(source, element, [...excluded, ...badges]);
        const previous = chapters.get(element.chapterId);
        chapters.set(element.chapterId, { id: element.chapterId, name: name || previous?.name || '',
            remaining: previous?.remaining !== null && previous?.remaining !== undefined
                ? remaining === null ? previous.remaining : Math.max(previous.remaining, remaining) : remaining });
    }
    return [...chapters.values()];
}

module.exports = { parseCardData, parseCatalog, plainText };
},

"platform/chapter-visits.js": function (module, exports, require) {
'use strict';

function isVisitEnabled(raw, context, currentTime = Date.now()) {
    if (raw === true) return true;
    if (!raw || typeof raw !== 'object' || raw.active !== true) return false;
    if (Number.isFinite(raw.expiresAt) && currentTime > raw.expiresAt) return false;
    if (raw.courseId && context?.courseId && String(raw.courseId) !== String(context.courseId)) return false;
    if (raw.classId && context?.classId && String(raw.classId) !== String(context.classId)) return false;
    return true;
}

function createChapterVisits({ document, window, store, context, onLog, signal, intervalMs = 10000 } = {}) {
    const key = 'yixueChapterVisits:' + [context?.uid, context?.courseId, context?.classId].map(value => encodeURIComponent(String(value || ''))).join(':');
    const interval = Math.max(1000, Math.min(60000, Number(intervalMs) || 10000));
    const now = () => window?.Date?.now?.() ?? Date.now();
    const log = message => { try { onLog?.(message); } catch (_) {} };
    let active = false, paused = false, timer = null, misses = 0, steps = 0, deadline = 0;
    let seen = new Set();
    const read = (name, fallback) => { try { return store.read(name, fallback); } catch (_) { return fallback; } };
    const write = (name, value) => { try { store.write(name, value); } catch (_) {} };
    const visitAllowed = () => isVisitEnabled(read('doxxcs', false), context, now());

    function hrefKey(raw) {
        try {
            const url = new URL(raw, document.baseURI || window.location.href);
            if (!['http:', 'https:'].includes(url.protocol) || url.origin !== window.location.origin || url.username || url.password || !/\/studentstudy(?:$|[/.])/i.test(url.pathname)) return '';
            const get = names => names.map(name => url.searchParams.get(name)).find(Boolean) || '';
            const course = get(['courseId', 'courseid']), clazz = get(['clazzid', 'classid', 'classId']);
            if ((course && context?.courseId && course !== String(context.courseId)) || (clazz && context?.classId && clazz !== String(context.classId))) return '';
            const chapter = get(['chapterId', 'chapterid', 'knowledgeid', 'knowledgeId']);
            if (!chapter) return '';
            return ['href', url.origin, url.pathname, course || context?.courseId || '', clazz || context?.classId || '', chapter].join('|');
        } catch (_) { return ''; }
    }
    function candidates() {
        const unique = new Map();
        for (const element of document.querySelectorAll('.posCatalog_name,a')) {
            if (element.hidden || element.disabled || element.getAttribute('aria-disabled') === 'true' || element.closest('[hidden],[aria-hidden="true"]')) continue;
            const onclick = element.getAttribute('onclick') || '';
            const href = element.getAttribute('href') || '';
            let identity = '';
            if (/\bgetTeacherAjax\s*\(/.test(onclick)) identity = 'onclick:' + onclick.trim();
            else if (/^javascript:\s*getTeacherAjax\s*\(/i.test(href)) identity = 'onclick:' + href.replace(/^javascript:\s*/i, '').trim();
            else if (href) identity = hrefKey(href);
            if (identity && !unique.has(identity)) unique.set(identity, { identity, element });
        }
        return [...unique.values()];
    }
    function cleanup() {
        active = false;
        if (timer !== null) window.clearTimeout(timer);
        timer = null;
        signal?.removeEventListener('abort', stop);
        window.removeEventListener('pagehide', cleanup);
    }
    function stop() {
        cleanup();
        write('doxxcs', false);
    }
    function schedule() {
        if (active) timer = window.setTimeout(tick, interval);
    }
    function tick() {
        timer = null;
        if (!active) return;
        if (signal?.aborted || !visitAllowed()) { stop(); return; }
        if (now() >= deadline || steps >= 300 || seen.size >= 300) { log('章节访问辅助已达到本次运行上限，已停止。'); stop(); return; }
        if (paused) { schedule(); return; }
        const available = candidates();
        const next = available.find(candidate => !seen.has(candidate.identity));
        if (!next) {
            if (!available.length && ++misses < 3) { schedule(); return; }
            log(available.length ? '本次可访问的章节已遍历结束。' : '未找到可访问的章节入口，请打开课程章节目录。');
            stop(); return;
        }
        misses = 0;
        seen.add(next.identity); steps++;
        write(key, [...seen].slice(-300));
        try { next.element.click(); log('已打开第 ' + steps + ' 个章节入口，学习记录以平台更新为准。'); }
        catch (_) { log('章节入口未能打开，请在课程页面核对。'); stop(); return; }
        schedule();
    }
    function start() {
        if (active) return true;
        if (!document || !window || signal?.aborted || !visitAllowed()) return false;
        if (window.performance?.getEntriesByType?.('navigation')?.[0]?.type === 'reload') {
            write('doxxcs', false); log('页面已刷新，章节访问辅助已停止。'); return false;
        }
        const stored = read(key, []);
        seen = new Set(Array.isArray(stored) ? stored.filter(value => typeof value === 'string').slice(-300) : []);
        const current = hrefKey(window.location.href);
        if (current) seen.add(current);
        active = true; paused = false; misses = 0; steps = 0; deadline = now() + 30 * 60 * 1000;
        signal?.addEventListener('abort', stop, { once: true });
        window.addEventListener('pagehide', cleanup);
        schedule();
        return true;
    }
    return { start, stop, pause(value = true) { paused = value !== false; } };
}

module.exports = { createChapterVisits, isVisitEnabled };
},

"platform/course-engine.js": function (module, exports, require) {
'use strict';
const { delay } = require('../core/primitives');
const { createHttpError } = require('../core/transport');
const { parseCardData, parseCatalog } = require('./card-parser');
const { runVideo } = require('../tasks/video');
const { runDocument, documentTypes } = require('../tasks/documents');
const { runClassReplay, runLive } = require('../tasks/live');
const { runWork } = require('../tasks/work');
const { discoverEngineChapters, discoverNonJobChapters } = require('../tasks/discovery');
const { completedFlag, completedWork, createWorkStatusReader } = require('./work-state');
const { isCourseEnded } = require('../core/keep-alive');

const CARD_PAGE_LIMIT = 200, EMPTY_PAGE_LIMIT = 10;
const RECONCILE_INTERVAL = 30000;
let nextRunId = 0;
const outcomes = ['confirmed', 'skipped', 'failed'];
const registrations = new Map([
    ['video', { setting: 'doVideo', execute: runVideo }],
    ['audio', { setting: 'doVideo', execute: runVideo }],
    ['live', { setting: 'doLive', execute: runLive }],
    ['chaoxingClass', { setting: 'doLive', execute: runClassReplay }],
    ['workid', { setting: 'doWork', execute: runWork }],
    ...documentTypes.map(type => [type, { setting: 'doDocument', execute: runDocument }]),
]);

function taskIdentity(task) {
    const id = task?.jobid || task?.property?._jobid || (task?.type === 'workid' ? task?.property?.workid : '');
    return id ? task.type + ':' + (task.type === 'workid' ? String(id).replace(/^work-/, '') : String(id)) : '';
}

function createCourseRunner({ context, transport, settings, bank, questions, emit = () => {}, wait = delay, now = Date.now, prepareVideoSession, recordStudyMinutes, daemonRequest, taskCache }) {
    let running = false, currentCheck = null, refreshFlight = null;
    const log = (message, tone = 'info', key) => emit({ type: 'log', message, tone, ...(key ? { key } : {}) });
    const progress = percent => emit({ type: 'progress', percent });
    const remaining = seconds => emit({ type: 'remaining', seconds });
    const parseJSON = text => { try { return JSON.parse(text); } catch (_) { throw new Error('平台响应不是有效 JSON'); } };

    async function run({ challenge = false, signal } = {}) {
        if (running) throw new Error('课程任务正在执行');
        running = true;
        currentCheck = null;
        const runKey = 'course-run-' + ++nextRunId;
        const summary = { confirmed: 0, skipped: 0, failed: 0, chapterIssues: 0 };
        const chaptersWithErrors = new Set();
        let requested = false, platformBlock = null, failures = 0;
        const checkSignal = () => { if (signal?.aborted) throw signal.reason || new Error('任务已取消'); if (platformBlock) throw platformBlock; };
        const inspectError = error => {
            if (platformBlock === error) return error;
            if (error.sessionExpired || [401, 429].includes(error.status) || error.code === 'VERIFICATION_REQUIRED') {
                platformBlock = error;
                if (error.status === 429) error.message = '学习通请求过于频繁，已停止任务，请稍后在课程页重试。' + error.message;
            }
            return error;
        };
        const cooldown = async (queue, failed = false) => {
            if (failed) failures++; else failures = 0;
            if (!queue.length) return;
            const milliseconds = failed ? Math.min(60000, 10000 * 2 ** Math.min(failures - 1, 3)) : 3000;
            log((failed ? '任务异常' : '任务已跳过') + '，等待 ' + milliseconds / 1000 + ' 秒后继续。', failed ? 'warning' : 'skipped');
            await wait(milliseconds, signal);
            checkSignal();
        };
        const requestResponse = async (path, parameters = {}, method = 'GET', headers = {}) => {
            checkSignal();
            if (requested) await wait(1500, signal);
            checkSignal();
            requested = true;
            const url = new URL(path, context.origin);
            for (const [key, value] of Object.entries(parameters)) if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
            let response;
            try { response = await transport.request({ method, url: url.href, headers }, { signal }); }
            catch (error) { throw inspectError(error); }
            if (response.status < 200 || response.status >= 300) throw inspectError(createHttpError(response, url.href));
            if (/^\s*</.test(response.responseText || '') && /验证码|人机验证|访问验证|captcha/i.test(response.responseText)) {
                const endpoint = createHttpError(response, url.href).endpoint;
                throw inspectError(Object.assign(new Error('学习通返回验证页面，已停止任务，请在课程页完成验证后重试。（HTTP ' + response.status + '；接口：' + endpoint + '）'), { status: response.status, endpoint, retryable: false, code: 'VERIFICATION_REQUIRED' }));
            }
            return response;
        };
        const requestText = async (path, parameters, headers) => (await requestResponse(path, parameters, 'GET', headers)).responseText;
        const requestJSON = async (path, parameters, headers) => {
            const response = await requestResponse(path, parameters, 'GET', headers);
            try { return JSON.parse(response.responseText); }
            catch {
                const text = String(response.responseText || '');
                const verification = /验证码|人机验证|访问验证|captcha/i.test(text);
                const html = /^\s*</.test(text);
                const endpoint = createHttpError(response, new URL(path, context.origin).href).endpoint;
                const message = verification ? '学习通返回验证页面，请在课程页完成验证后重试'
                    : html ? '学习通返回网页内容，接口没有返回 JSON，请在课程页核对登录及任务状态'
                    : '平台响应不是有效 JSON';
                throw Object.assign(new Error(message + '（HTTP ' + response.status + '；接口：' + endpoint + '）'), {
                    status: response.status, endpoint, retryable: !verification && !html,
                    code: verification ? 'VERIFICATION_REQUIRED' : html ? 'UNEXPECTED_HTML' : 'INVALID_JSON',
                });
            }
        };
        const retry = async (operation, label, resource) => {
            const detail = resource ? '；视频：' + String(resource.name || '').replace(/[\r\n]/g, ' ').slice(0, 160)
                + '；位置：' + resource.position + '/' + resource.duration + ' 秒' : '';
            for (let attempt = 1; attempt <= 3; attempt++) {
                try { checkSignal(); return await operation(); }
                catch (error) {
                    inspectError(error);
                    checkSignal();
                    if (error.retryable === false) throw error;
                    if (attempt === 3) throw Object.assign(new Error(label + '连续失败三次：' + error.message + detail, { cause: error }), { status: error.status, endpoint: error.endpoint, retryable: error.retryable, code: error.code });
                    log(label + '失败，正在重试（' + attempt + '/3）：' + error.message + detail, 'warning');
                    await wait(5000 * 2 ** (attempt - 1), signal);
                }
            }
        };
        try {
            checkSignal();
            if (challenge) for (const key of ['doVideo', 'doDocument', 'doWork', 'doLive']) settings.set(key, true);
            let catalog, catalogHtml = '';
            try {
                catalogHtml = await requestText('/mycourse/studentstudycourselist', { courseId: context.courseId, clazzid: context.classId, cpi: context.cpi, mooc2: 1 });
                catalog = parseCatalog(catalogHtml);
                if (isCourseEnded(catalogHtml)) {
                    log('检测到该课程已开启结课或已结课，平台可能拒绝记录新进度，请注意核对。', 'warning');
                    emit({ type: 'courseEnded', ended: true });
                }
            }
            catch (error) {
                if (signal?.aborted) checkSignal();
                throw Object.assign(new Error('课程目录读取失败' + (error.retryable === false ? '：' : '，可重试：') + error.message, { cause: error }), { status: error.status, endpoint: error.endpoint, retryable: error.retryable, sessionExpired: error.sessionExpired });
            }
            const discovery = { context, requestResponse, requestJSON, checkSignal, log };
            const sources = [...catalog];
            if (settings.get('doRenwu', false)) sources.push(...await discoverEngineChapters(discovery));
            if (settings.get('doNoMission', false)) sources.push(...await discoverNonJobChapters(discovery));
            const discovered = [...new Map(sources.map(chapter => [String(chapter.id), chapter])).values()];
            const chapters = discovered.filter(chapter => challenge || chapter.remaining !== 0).map(chapter => ({ ...chapter, unresolved: false, done: false, requiredSeen: 0, outcomes: [] }));
            const counts = () => {
                summary.chapterIssues = chaptersWithErrors.size;
                emit({ type: 'counts', total: discovered.length, unconfirmed: chapters.filter(chapter => !chapter.done || chapter.unresolved).length });
                emit({ type: 'summary', ...summary });
            };
            let reconciliationWarned = false, lastReconciliation = now(), displayedOutcome = null;
            const warnReconciliation = () => {
                if (!reconciliationWarned) { reconciliationWarned = true; log('章节完成状态暂未刷新，可稍后点击“刷新进度”。', 'warning'); }
            };
            const readStatistics = createWorkStatusReader({ context, requestJSON, now });
            const statistics = async force => {
                try { return await readStatistics({ force }); }
                catch (error) { checkSignal(); if (force) warnReconciliation(); return []; }
            };
            const taskLogKey = (chapter, task) => {
                const id = taskIdentity(task);
                return id ? runKey + ':' + chapter.id + ':' + id : undefined;
            };
            const readCard = async (chapter, page, fresh = false) => {
                const referer = new URL('/mycourse/studentstudy', context.origin);
                for (const [key, value] of Object.entries({ chapterId: chapter.id, courseId: context.courseId, clazzid: context.classId, cpi: context.cpi, mooc2: 1 })) if (value !== undefined) referer.searchParams.set(key, value);
                return parseCardData(await requestText('/knowledge/cards', { courseid: context.courseId, clazzid: context.classId, knowledgeid: chapter.id, cpi: context.cpi, num: page, ut: 's', v: '20160407-1', ...(fresh ? { _dc: now() } : {}) }, { Referer: referer.href }));
            };
            const passedInCard = (task, card) => {
                const id = taskIdentity(task);
                const matches = id && card.kind === 'page' ? card.attachments.filter(candidate => taskIdentity(candidate) === id) : [];
                return matches.length > 0 && matches.every(candidate => completedFlag(candidate.isPassed));
            };
            const verifyCompletion = async (item, { before = false } = {}) => {
                if (!taskIdentity(item.task)) return false;
                if (!before) {
                    try { if (passedInCard(item.task, await readCard(item.chapter, item.page, true))) return true; }
                    catch (error) { checkSignal(); warnReconciliation(); }
                }
                return item.task.type === 'workid' && completedWork(await statistics(!before), item.task, item.chapter, context);
            };
            const updateChapter = chapter => {
                chapter.unresolved = chaptersWithErrors.has(chapter.id) || chapter.outcomes.some(outcome => outcome.result !== 'confirmed' && (outcome.required || outcome.result === 'failed'));
            };
            const confirmOutcome = (chapter, outcome) => {
                if (outcome.result === 'confirmed') return;
                summary[outcome.result]--; summary.confirmed++; outcome.result = 'confirmed';
                const doneId = taskIdentity(outcome.task);
                if (doneId) taskCache?.mark?.({ uid: context.uid, courseId: context.courseId, classId: context.classId, chapterId: chapter.id, taskId: doneId, type: outcome.task?.type, name: outcome.name });
                log('已确认任务完成：' + outcome.name, 'success', taskLogKey(chapter, outcome.task));
                // Rechecking an earlier chapter must not replace a running video's UI.
                if (displayedOutcome === outcome) {
                    progress(100);
                    emit({ type: 'task', name: outcome.name, chapter: chapter.name, status: 'confirmed', kind: outcome.task.type });
                }
            };
            const needsStatusCheck = outcome => outcome.checkStatus && outcome.result !== 'confirmed';
            const reconcile = async (chapter, force = false) => {
                if (!chapter && !force && now() - lastReconciliation < RECONCILE_INTERVAL) return;
                const candidates = (chapter ? [chapter] : chapters).filter(item => item.unresolved &&
                    (item.outcomes.some(outcome => outcome.result !== 'confirmed' && (outcome.job || outcome.checkStatus)) || chaptersWithErrors.has(item.id)));
                if (!candidates.length) return;
                if (!chapter) lastReconciliation = now();
                try {
                    let fresh = [];
                    try { fresh = parseCatalog(await requestText('/mycourse/studentstudycourselist', { courseId: context.courseId, clazzid: context.classId, cpi: context.cpi, mooc2: 1, _dc: now() })); }
                    catch (error) { checkSignal(); warnReconciliation(); }
                    const workRecords = candidates.some(target => target.outcomes.some(outcome => needsStatusCheck(outcome) && outcome.task.type === 'workid')) ? await statistics(true) : [];
                    for (const target of candidates) {
                        if (fresh.some(item => item.id === target.id && item.remaining === 0)) {
                            chaptersWithErrors.delete(target.id);
                            for (const outcome of target.outcomes) if (outcome.job) confirmOutcome(target, outcome);
                        }
                        const pages = new Map();
                        for (const outcome of target.outcomes) if (needsStatusCheck(outcome) && taskIdentity(outcome.task)) {
                            if (outcome.task.type === 'workid' && completedWork(workRecords, outcome.task, target, context)) { confirmOutcome(target, outcome); continue; }
                            if (!pages.has(outcome.page)) {
                                try { pages.set(outcome.page, await readCard(target, outcome.page, true)); }
                                catch (error) { checkSignal(); warnReconciliation(); pages.set(outcome.page, null); }
                            }
                            const card = pages.get(outcome.page);
                            if (card && passedInCard(outcome.task, card)) confirmOutcome(target, outcome);
                        }
                        updateChapter(target);
                        if (target.done && !target.unresolved) log('章节已确认完成：' + target.name, 'success');
                    }
                } catch (error) {
                    checkSignal();
                    warnReconciliation();
                }
                for (const target of candidates) updateChapter(target);
                counts();
            };
            const waitForTask = async (milliseconds, taskSignal) => {
                await wait(milliseconds, taskSignal);
                checkSignal();
                await reconcile();
            };
            const issue = (chapter, message) => { chapter.unresolved = true; chaptersWithErrors.add(chapter.id); log('章节读取异常：' + chapter.name + '；' + message, 'danger'); };
            counts(); progress(0); remaining(null);
            if (!chapters.length) {
                log(discovered.length
                    ? `已识别 ${discovered.length} 个章节，目录未发现待处理章节；请以学习通实际任务状态为准。`
                    : '未识别到课程章节，本次未执行任务。请返回课程章节页确认目录已加载，再刷新控制台重试；若仍有任务，可能是目录格式尚未兼容。',
                discovered.length ? 'info' : 'warning');
                return summary;
            }
            const unknown = chapters.filter(chapter => chapter.remaining === null).length;
            log(`已识别 ${discovered.length} 个章节，本次检查 ${chapters.length} 个章节。`);
            if (unknown) log(`${unknown} 个章节的任务计数未知，将读取章节内容逐项确认。`, 'warning');
            // The finite queue contains discovery and execution jobs. Handlers own protocol work.
            const queue = chapters.map(chapter => ({ kind: 'cards', chapter, page: 0, empty: 0 }));
            while (queue.length) {
                checkSignal();
                await reconcile();
                const item = queue.shift();
                const chapter = item.chapter;
                if (item.kind === 'cards') {
                    if (item.page >= CARD_PAGE_LIMIT) { issue(chapter, '分页达到 ' + CARD_PAGE_LIMIT + ' 页上限'); chapter.done = true; counts(); continue; }
                    let page;
                    try {
                        if (challenge && item.page === 0) await requestText('/mooc-ans/mycourse/studentstudyAjax', { courseId: context.courseId, clazzid: context.classId, chapterId: chapter.id });
                        page = await readCard(chapter, item.page);
                    } catch (error) { checkSignal(); issue(chapter, error.message); chapter.done = true; counts(); await cooldown(queue, true); continue; }
                    if (page.kind === 'end') {
                        if (chapter.remaining > 0 && !chapter.requiredSeen) issue(chapter, '目录显示仍有任务，但章节内容未返回任务附件，请在学习通核对');
                        chapter.done = true; await reconcile(chapter); counts(); continue;
                    }
                    const empty = page.attachments.length ? 0 : item.empty + 1;
                    if (empty >= EMPTY_PAGE_LIMIT) { issue(chapter, '连续空任务页达到 ' + EMPTY_PAGE_LIMIT + ' 页上限'); chapter.done = true; counts(); continue; }
                    const tasks = page.attachments.map(task => ({ kind: 'task', chapter, task, defaults: page.defaults, page: item.page }));
                    queue.unshift(...tasks, { kind: 'cards', chapter, page: item.page + 1, empty });
                    continue;
                }
                const moduleName = String(item.task?.property?.module || '');
                const normalizedType = moduleName === 'insertbook' ? 'book'
                    : moduleName === 'insertaudio' ? 'audio'
                    : moduleName === 'insertread' ? 'read'
                    : item.task?.type;
                const task = normalizedType && normalizedType !== item.task?.type ? { ...item.task, type: normalizedType } : item.task;
                const name = (moduleName === 'insertbook' && task.property.bookname) || task?.property?.name || task?.property?.title || task?.type || '未知任务';
                const required = Boolean(task?.job || (task?.type === 'workid' && settings.get('doNoMission', false)));
                const workKey = required && task?.type === 'workid' ? taskIdentity(task) : '';
                if (workKey && chapter.outcomes.some(outcome => outcome.required && taskIdentity(outcome.task) === workKey)) continue;
                if (required) chapter.requiredSeen++;
                let result, checkStatus = false;
                const key = taskLogKey(chapter, task);
                displayedOutcome = null;
                remaining(null);
                progress(0);
                emit({ type: 'task', name, chapter: chapter.name, status: 'running', kind: task?.type || 'unknown' });
                try {
                    if (!task || typeof task !== 'object' || !task.property || typeof task.property !== 'object' || Array.isArray(task.property)) throw new Error('任务附件格式不正确');
                    const registration = registrations.get(task.type);
                    const nonJobWork = !task.job && task.type === 'workid' && settings.get('doNoMission', false);
                    const taskId = taskIdentity(task);
                    const cacheMeta = taskId ? { uid: context.uid, courseId: context.courseId, classId: context.classId, chapterId: chapter.id, taskId, type: task.type, name } : null;
                    if (completedFlag(task.isPassed)) {
                        if (cacheMeta) taskCache?.mark?.(cacheMeta);
                        log('已确认任务完成：' + name, 'success'); result = 'confirmed';
                    }
                    else if (!challenge && cacheMeta && taskCache?.has?.(cacheMeta)) {
                        log('命中本地已完成缓存，自动跳过：' + name, 'success'); result = 'confirmed';
                    }
                    else if ((!task.job && !nonJobWork) || !registration || !settings.get(registration.setting, true)) { log('已跳过任务：' + name, 'skipped', key); result = 'skipped'; }
                    else {
                        checkStatus = ['workid', 'live', 'chaoxingClass'].includes(task.type);
                        if (!['video', 'audio'].includes(task.type)) remaining(null);
                        result = await registration.execute(task, { context, chapter, defaults: item.defaults, settings, bank, questions, signal, wait: waitForTask, requestText, requestJSON, parseJSON, retry,
                            log: (message, tone, channel) => log(message, tone, channel === 'status' ? key : undefined),
                            progress, remaining, name, nonJob: nonJobWork, verifyCompletion: options => verifyCompletion(item, options), prepareVideoSession, recordStudyMinutes, daemonRequest });
                        if (!outcomes.includes(result)) throw new Error('任务处理结果无效');
                    }
                } catch (error) { checkSignal(); if (error.stopCourse === true) throw error; result = 'failed'; log(name + '：' + error.message, 'danger', key); }
                if (result === 'confirmed') {
                    progress(100);
                    const doneId = taskIdentity(task);
                    if (doneId) taskCache?.mark?.({ uid: context.uid, courseId: context.courseId, classId: context.classId, chapterId: chapter.id, taskId: doneId, type: task?.type, name });
                }
                summary[result]++;
                displayedOutcome = { required, job: Boolean(task?.job), checkStatus, result, task, name, page: item.page };
                chapter.outcomes.push(displayedOutcome);
                emit({ type: 'task', name, chapter: chapter.name, status: result, kind: task?.type || 'unknown' });
                updateChapter(chapter);
                counts();
                if (result === 'failed' || result === 'skipped') await cooldown(queue, result === 'failed');
                else failures = 0;
            }
            counts();
            log(`任务遍历结束：完成 ${summary.confirmed} 项，跳过 ${summary.skipped} 项，失败 ${summary.failed} 项${summary.chapterIssues ? `，章节读取异常 ${summary.chapterIssues} 项` : ''}`, 'info');
            currentCheck = async () => { checkSignal(); await reconcile(null, true); return { ...summary }; };
            return summary;
        } finally { running = false; }
    }
    function refresh() {
        if (refreshFlight) return refreshFlight;
        if (!currentCheck) return Promise.resolve(null);
        refreshFlight = currentCheck().finally(() => { refreshFlight = null; });
        return refreshFlight;
    }
    return { run, refresh };
}

module.exports = { createCourseRunner, parseCardData };
},

"platform/exam-preview.js": function (module, exports, require) {
'use strict';
const { abortError } = require('../core/primitives');
const { readQuestions } = require('../questions/reader');

const pending = new WeakMap();
const isPreview = document => /\/exam\/preview\/?$/.test(new URL(document.URL).pathname);
const restricted = document => Array.from(document.querySelectorAll('.mark_info,[data-exam-preview-policy]')).some(node => /不允许整卷预览|禁止整卷预览|不支持整卷预览/.test(node.textContent.replace(/\s/g, '')));
function previewButton(document) {
    return Array.from(document.querySelectorAll('button,a,input[type="button"],[role="button"]')).find(node => {
        if (node.closest('#yixue-ui-root,[hidden],[aria-hidden="true"],.TiMu,.noSplitBx,.questionLi,[data-question-id],.answerBg,.optionCon,.answerList,.Zy_ulTop,.stem_answer') || node.disabled || node.getAttribute('aria-disabled') === 'true') return false;
        const label = (node.textContent || node.value || node.getAttribute('aria-label') || '').replace(/\s/g, '');
        if (!/^(?:整卷预览|预览整卷)$/.test(label) || !node.getClientRects().length) return false;
        const style = document.defaultView.getComputedStyle(node);
        return style.display !== 'none' && style.visibility !== 'hidden';
    });
}

function waitFor(document, check, { signal, timeoutMs }) {
    return new Promise((resolve, reject) => {
        let timer, observer, finished = false;
        const finish = (error, result) => {
            if (finished) return;
            finished = true; clearTimeout(timer); observer?.disconnect(); signal?.removeEventListener('abort', cancel);
            error ? reject(error) : resolve(result);
        };
        const cancel = () => finish(signal?.reason || abortError());
        const inspect = () => { try { const value = check(); if (value) finish(null, value); } catch (error) { finish(error); } };
        if (signal?.aborted) { cancel(); return; }
        signal?.addEventListener('abort', cancel, { once: true });
        observer = new document.defaultView.MutationObserver(inspect);
        observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true });
        timer = setTimeout(() => finish(null, null), timeoutMs);
        inspect();
    });
}

function prepareExamPreview(document, { signal, timeoutMs = 5000, log = () => {} } = {}) {
    if (pending.has(document)) return pending.get(document);
    const operation = (async () => {
        if (signal?.aborted) throw signal.reason || abortError();
        if (isPreview(document)) return { mode: 'preview', switched: false };
        const state = await waitFor(document, () => {
            if (isPreview(document)) return { mode: 'preview', switched: false };
            if (restricted(document)) return { mode: 'single', switched: false };
            const button = previewButton(document);
            return button ? { button } : null;
        }, { signal, timeoutMs });
        if (!state?.button) {
            if (state?.mode === 'preview') return state;
            log(state ? '平台不允许整卷预览，按单题模式继续。' : '未找到可用的整卷预览入口，按当前题目模式继续。', 'info');
            return { mode: 'single', switched: false };
        }
        const before = readQuestions(document).length;
        log('正在切换到整卷预览，等待试卷加载。', 'info');
        state.button.click();
        const loaded = await waitFor(document, () => {
            if (isPreview(document) || readQuestions(document).length > Math.max(1, before)) return { mode: 'preview', switched: true };
            return null;
        }, { signal, timeoutMs });
        if (!loaded) {
            log('整卷预览切换尚未确认，请在考试页面核对后重新查询。', 'warning');
            return { mode: 'unavailable', switched: false };
        }
        log('已进入整卷预览，开始读取试卷。', 'info');
        return loaded;
    })().finally(() => { pending.delete(document); });
    pending.set(document, operation);
    return operation;
}

function protectExamTimer(rawWindow, { log = () => {} } = {}) {
    const win = require('../core/primitives').unwrapWindow(rawWindow);
    if (!win || typeof win !== 'object') return () => {};
    let timer = null;
    const origAutoSubmit = typeof win.timeOverSubmitTest === 'function' ? win.timeOverSubmitTest : null;
    if (origAutoSubmit || typeof win.maxtime === 'number') {
        if (typeof win.maxtime === 'number' && win.maxtime > 0 && win.maxtime < 30) win.maxtime = 60;
        if (origAutoSubmit) {
            try {
                win.timeOverSubmitTest = () => {
                    log('已拦截页面倒计时自动交卷触发，请核对后自行提交试卷。', 'warning');
                    if (typeof win.maxtime === 'number') win.maxtime = 60;
                };
            } catch (_) {}
        }
        timer = win.setInterval?.(() => {
            if (typeof win.maxtime === 'number' && win.maxtime > 0 && win.maxtime < 25) win.maxtime = 60;
        }, 5000);
    }
    return () => {
        if (timer) win.clearInterval?.(timer);
        if (origAutoSubmit) { try { win.timeOverSubmitTest = origAutoSubmit; } catch (_) {} }
    };
}

module.exports = { prepareExamPreview, protectExamTimer };
},

"platform/host-actions.js": function (module, exports, require) {
'use strict';

const { isLoginResponse } = require('../core/transport');
const { unwrapWindow } = require('../core/primitives');

function acceptedResponse(status, body, finalUrl) {
    const responseText = typeof body === 'string' ? body : '';
    if (!(status >= 200 && status < 300) || isLoginResponse({ responseText, finalUrl })) return false;
    if (typeof body === 'string') {
        try { body = JSON.parse(body); } catch (_) { return true; }
    }
    return body !== false && body?.status !== false && body?.success !== false && body?.result !== false;
}

// Observe the quiz frame's own save/submit requests through response completion.
function observeHostActions(rawHost, { signal, timeoutMs = 10000, settleMs = 100 } = {}) {
    const host = unwrapWindow(rawHost);
    let resolveResult, timer, settleTimer, finished = false, observed = 0, pending = 0, failed = false, available = false;
    let armed = false, stageObserved = 0;
    const cleanups = [];
    const result = new Promise(resolve => { resolveResult = resolve; });
    const finish = reason => {
        if (finished) return;
        finished = true; clearTimeout(timer); clearTimeout(settleTimer);
        signal?.removeEventListener('abort', cancel);
        for (const cleanup of cleanups.splice(0).reverse()) { try { cleanup(); } catch (_) {} }
        resolveResult({ observed: observed > 0, completed: reason === 'settled' && !failed && pending === 0, reason });
    };
    const cancel = () => finish('aborted');
    const settle = () => {
        if (!finished && armed && stageObserved > 0 && !pending) settleTimer = setTimeout(() => finish('settled'), settleMs);
    };
    const relevant = (url, method) => {
        try {
            const base = new URL(host.location.href), target = new URL(String(url), base);
            return target.origin === base.origin && /\/work\//i.test(target.pathname)
                && /(?:save|submit|addStudentWork|addWork|commit|subWork|doPhomework|saveWork|commitWork)/i.test(target.pathname.split('/').at(-1))
                && /^(?:GET|POST|PUT|PATCH)$/i.test(String(method || 'GET'));
        } catch (_) { return false; }
    };
    const begin = (url, method) => {
        if (finished || !relevant(url, method)) return null;
        observed++; stageObserved++; pending++; clearTimeout(settleTimer);
        let ended = false;
        return successful => {
            if (ended || finished) return;
            ended = true; pending--; failed ||= !successful;
            settle();
        };
    };
    try {
        if (typeof host?.fetch === 'function') {
            const original = host.fetch;
            const wrapped = function (input, options) {
                const end = begin(input?.url || input, options?.method || input?.method);
                let request;
                try { request = original.apply(this, arguments); }
                catch (error) { end?.(false); throw error; }
                // Attach directly to the frame's promise. Promise.resolve across
                // realms can attach after the host has already consumed its body.
                if (end) request.then(response => {
                    // Fetch resolves at headers; keep the document alive until its
                    // response body is complete, without consuming the host's body.
                    try { return Promise.resolve(response.clone().text()).then(body => end(acceptedResponse(response.status, body, response.url)), () => end(false)); }
                    catch (_) { end(false); }
                }, () => end(false)).catch(() => end(false));
                return request;
            };
            host.fetch = wrapped;
            available = host.fetch === wrapped;
            cleanups.push(() => { if (host.fetch === wrapped) host.fetch = original; });
        }
    } catch (_) { /* The host may expose a read-only fetch; try XHR as well. */ }
    try {
        const prototype = host?.XMLHttpRequest?.prototype;
        if (typeof prototype?.open === 'function' && typeof prototype?.send === 'function') {
            const open = prototype.open, send = prototype.send, details = new WeakMap();
            const wrappedOpen = function (method, url) {
                details.set(this, { method, url });
                return open.apply(this, arguments);
            };
            const wrappedSend = function () {
                const request = details.get(this), end = request && begin(request.url, request.method);
                if (!end) return send.apply(this, arguments);
                const settled = () => {
                    const body = this.responseType && this.responseType !== 'text' ? this.response : this.responseText;
                    end(acceptedResponse(this.status, body, this.responseURL));
                };
                this.addEventListener('loadend', settled, { once: true });
                cleanups.push(() => this.removeEventListener('loadend', settled));
                try { return send.apply(this, arguments); }
                catch (error) { end(false); throw error; }
            };
            prototype.open = wrappedOpen;
            cleanups.push(() => { if (prototype.open === wrappedOpen) prototype.open = open; });
            prototype.send = wrappedSend;
            cleanups.push(() => { if (prototype.send === wrappedSend) prototype.send = send; });
            available ||= prototype.open === wrappedOpen && prototype.send === wrappedSend;
        }
    } catch (_) { /* Retention still protects the document when observation is unavailable. */ }
    // 捕获原生 form.submit() 表单跳转提交
    try {
        const formProto = host?.HTMLFormElement?.prototype;
        if (typeof formProto?.submit === 'function') {
            const originalSubmit = formProto.submit;
            const wrappedSubmit = function () {
                const action = this?.getAttribute?.('action') || this?.action || host.location?.href || '';
                const end = begin(action, this?.method || 'POST');
                if (end) {
                    const onNav = () => end(true);
                    host.addEventListener?.('pagehide', onNav, { once: true });
                    cleanups.push(() => host.removeEventListener?.('pagehide', onNav));
                    setTimeout(() => end(true), 1500);
                }
                return originalSubmit.apply(this, arguments);
            };
            formProto.submit = wrappedSubmit;
            cleanups.push(() => { if (formProto.submit === wrappedSubmit) formProto.submit = originalSubmit; });
            available ||= formProto.submit === wrappedSubmit;
        }
    } catch (_) {}
    if (!available) finish('unavailable');
    else if (signal?.aborted) finish('aborted');
    else {
        signal?.addEventListener('abort', cancel, { once: true });
        timer = setTimeout(() => finish('timeout'), timeoutMs);
    }
    return {
        available, result,
        // A preparation request cannot stand in for the final submit action.
        beginAction() { armed = false; stageObserved = 0; clearTimeout(settleTimer); },
        actionsInvoked() { armed = true; settle(); },
        dispose: () => finish('disposed'),
    };
}

module.exports = { observeHostActions };
},

"platform/script-data.js": function (module, exports, require) {
'use strict';

// Tokenize data assignments without running any JavaScript from a remote page.
// Strings, comments and regex literals are kept whole so embedded names cannot
// become assignments (e.g. a comment containing "mArg = $mArg;").
function tokens(source) {
    const pattern = /\s+|\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|\/(?:\\[^\r\n]|\[(?:\\.|[^\]\\])*\]|[^/\r\n\\])+\/[a-z]*|[\w$]+|===|!==|==|!=|=>|./g;
    return [...source.matchAll(pattern)].filter(match => !/^\s|^\/\/|^\/\*/.test(match[0]))
        .map(match => ({ text: match[0], start: match.index, end: match.index + match[0].length }));
}

function* assignments(html, name) {
    const source = String(html || '');
    const scripts = [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)];
    for (const script of scripts.length ? scripts.map(match => match[1]) : [source]) {
        const list = tokens(script);
        for (let index = 0; index < list.length - 2; index++) {
            if (list[index].text !== name || list[index + 1].text !== '=' || list[index - 1]?.text === '.') continue;
            yield { source: script, list, index: index + 2 };
        }
    }
}

function literalText({ source, list, index }) {
    const first = list[index];
    let end = index;
    if (first.text === '{' || first.text === '[') {
        const stack = [];
        for (; end < list.length; end++) {
            const text = list[end].text;
            if (text === '{' || text === '[') stack.push(text);
            if (text === '}' || text === ']') {
                if (stack.pop() !== (text === '}' ? '{' : '[')) throw new Error('数据括号不匹配');
                if (!stack.length) break;
            }
        }
        if (stack.length || end === list.length) throw new Error('数据对象不完整');
    }
    if (list[end + 1] && ![';', ',', '}'].includes(list[end + 1].text)) throw new Error('数据包含不支持的表达式');
    return source.slice(first.start, list[end].end);
}

function parseLiteral(text) {
    // The legacy live service returns single-quoted JSON. Normalize string tokens
    // only, preserving apostrophes inside double-quoted text and escaped quotes.
    const normalized = tokens(String(text)).map(token => {
        if (!token.text.startsWith("'")) return token.text;
        const body = token.text.slice(1, -1).replace(/\\'|\\.|"/g, value => value === "\\'" ? "'" : value === '"' ? '\\"' : value);
        return JSON.stringify(JSON.parse('"' + body + '"'));
    }).join('');
    return JSON.parse(normalized);
}

function assignedObject(html, name) {
    let seen = false;
    for (const candidate of assignments(html, name)) {
        seen = true;
        const text = literalText(candidate);
        if (['null', 'undefined', '""', "''"].includes(text.trim())) continue;
        const value = parseLiteral(text);
        if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(name + ' 必须为数据对象');
        return value;
    }
    if (seen) throw new Error(name + ' 没有可读取的数据对象');
    return null;
}

module.exports = { assignments, literalText, parseLiteral, assignedObject, tokens };
},

"platform/video-session.js": function (module, exports, require) {
'use strict';
const { parseCookie } = require('../core/primitives');

// Initialize the player session marker only on the active course host.
function prepareVideoSession(document, context, random = Math.random) {
    const fail = message => { throw Object.assign(new Error(message), { retryable: false }); };
    if (new URL(document.URL).origin !== new URL(context.origin).origin) fail('课程播放器会话域名不一致，请从课程首页重新进入控制台。');
    const id = String(1000 + Math.floor(random() * 9000));
    document.cookie = 'videojs_id=' + id + ';path=/';
    if (parseCookie('videojs_id', document.cookie) !== id) fail('播放器会话 Cookie 初始化失败，请允许学习通 Cookie 后重试。');
    return id;
}

module.exports = { prepareVideoSession };
},

"platform/work-state.js": function (module, exports, require) {
'use strict';

function workId(task) {
    const value = task?.jobid || task?.property?._jobid || task?.property?.workid;
    return typeof value === 'string' || typeof value === 'number' ? String(value).replace(/^work-/, '') : '';
}

function completedFlag(value) {
    return value === true || value === 1 || value === '1' || value === 'true';
}

function completedWork(records, task, chapter, context) {
    const id = workId(task);
    if (!id) return false;
    const recordIds = record => [record.workId, record.workid, record.work_id, record.jobid, record._jobid].filter(value => value !== undefined && value !== null && value !== '');
    const scopeMatches = record => {
        if (!record || typeof record !== 'object') return false;
        for (const [keys, expected] of [[['chapterId', 'chapterid', 'knowledgeId', 'knowledgeid'], chapter.id], [['courseId', 'courseid'], context.courseId], [['classId', 'classid', 'clazzId', 'clazzid'], context.classId]]) {
            if (keys.some(key => record[key] !== undefined && record[key] !== null && record[key] !== '' && String(record[key]) !== String(expected))) return false;
        }
        return true;
    };
    let matches = records.filter(record => {
        if (!scopeMatches(record)) return false;
        const ids = recordIds(record);
        return ids.length > 0 && ids.every(value => String(value).replace(/^work-/, '') === id);
    });
    // Some school deployments omit work IDs. A chapter alone is evidence only
    // after every card was scanned and both sides contain exactly one quiz.
    const chapterWorks = new Set((chapter.outcomes || []).filter(outcome => outcome.task?.type === 'workid').map(outcome => workId(outcome.task)).filter(Boolean));
    if (!matches.length && chapter.done && chapterWorks.size === 1 && chapterWorks.has(id)) {
        const chapterRows = records.filter(record => scopeMatches(record) && [record.chapterId, record.chapterid, record.knowledgeId, record.knowledgeid].some(value => value !== undefined && String(value) === String(chapter.id)));
        if (chapterRows.length === 1 && !recordIds(chapterRows[0]).length) matches = chapterRows;
    }
    const submitted = new Set(['已完成', '待批阅', '已提交', '已批阅', '已批改']);
    return matches.length > 0 && matches.every(record => submitted.has(String(record.statusStr || '').trim()));
}

function createWorkStatusReader({ context, requestJSON, now }) {
    let snapshot = [], updatedAt = -Infinity, flight = null;
    return async function read({ force = false } = {}) {
        if (flight) return flight;
        if (!force && now() - updatedAt < 30000) return snapshot;
        const url = new URL(context.origin);
        url.hostname = url.hostname.replace(/^mooc(?:1(?:-\d+|-api)?|2-ans)?\./, 'stat2-ans.');
        url.pathname = '/stat2/chapter-exam/s/tests/data';
        updatedAt = now();
        flight = (async () => {
            const records = [], seen = new Set();
            for (let page = 1; page <= 100; page++) {
                const response = await requestJSON(url.href, { courseid: context.courseId, clazzid: context.classId, cpi: context.cpi, ut: 's', pageSize: 200, page, _dc: now() });
                const rows = response?.data?.results;
                if (!Array.isArray(rows)) throw new Error('章节测验统计格式不正确');
                if (!rows.length) break;
                const fingerprint = JSON.stringify(rows);
                if (seen.has(fingerprint)) break;
                seen.add(fingerprint); records.push(...rows);
                if (Number.isSafeInteger(response.data.total) && records.length >= response.data.total) break;
            }
            snapshot = records; updatedAt = now(); return records;
        })().finally(() => { flight = null; });
        return flight;
    };
}

module.exports = { workId, completedFlag, completedWork, createWorkStatusReader };
},

"platform/zhihuishu.js": function (module, exports, require) {
'use strict';
const { unwrapWindow } = require('../core/primitives');

function classifyZhihuishu(href) {
    let url;
    try { url = new URL(href); } catch { return null; }
    if (!/^https?:$/.test(url.protocol)) return null;
    const host = url.hostname.toLowerCase(), path = url.pathname + url.hash;
    if (host === 'polymas.com' || host.endsWith('.polymas.com')) {
        if (/\/resource\/online\/preview(?:[/?#]|$)/i.test(path)) return 'polymas-preview';
        if (/\/stu\/answer-training|\/practiceQuestions/i.test(path)) return 'work';
        if (/\/tools-hike\/studentStudyResource|\/aidedteaching\/sourceLearning|\/study|\/learn/i.test(path)) return 'study';
        return null;
    }
    if (host !== 'zhihuishu.com' && !host.endsWith('.zhihuishu.com')) return null;
    // 明确区分智慧树作业与正式考试路由
    if (/\/atHomeworkExam\/stu\/homeworkQ\/exerciseList|\/homework\/|\/point\//i.test(path)) return 'work';
    if (/\/(?:ReviewExam|studentReviewTestOrExam|stuExamWeb\.html|examloop|exam)(?:[/?#]|$)|\/atHomeworkExam\/stu\/examQ\/examexercise/i.test(path)
        || ['smartcourseexam.zhihuishu.com', 'studentexamcomh5.zhihuishu.com'].includes(host)) return 'exam';
    if (host === 'onlineweb.zhihuishu.com' && /\/onlinestuh5(?:[/?#]|$)/.test(path)) return 'entry';
    if ([
        'studyvideoh5.zhihuishu.com',
        'studyplush5.zhihuishu.com',
        'fusioncourseh5.zhihuishu.com',
        'ai-smart-course-student-pro.zhihuishu.com',
        'smartcoursestudent.zhihuishu.com',
    ].includes(host)) return 'study';
    if (/\/(?:learnPage|singleCourse|aidedteaching\/sourceLearning|tools-hike\/studentStudyResource|study\/mastery)(?:[/?#]|$)/i.test(path)) return 'study';
    if (['studywisdomh5.zhihuishu.com', 'wisdom-mooc.zhihuishu.com'].includes(host) && /\/study\/(?:index|mastery)(?:[/?#]|$)/i.test(path)) return 'study';
    return null;
}

// Selectors identify supported course players and their chapter lists.
const profiles = [
    { name: '共享课', list: 'li.video', current: '.current_play', done: '.time_icofinish', title: '.catalogue_title' },
    { name: '新共享课', list: '.child-main', current: '.current', done: '.finish-icon', parentDone: true, filter: item => Boolean(item.parentElement?.querySelector('.child-time')) },
    { name: '校内课', list: '.file-item', current: '.active', done: '.icon-finish', title: '.file-name' },
    { name: '智慧课', list: '.chapter-content .chapter-item', current: '.current', done: '.finish-icon', children: '.chapter-content-second' },
    { name: '融合课', list: '.course-chapter-item,.fusion-lesson-item,.catalog-item', current: '.active,.current,.is-active', done: '.finish-icon,.finished-icon,.icon-finish', title: '.lesson-name,.title,.name' },
    { name: 'AI智慧课', list: '[class*="card-container"]', current: '.active', done: '.finished-icon', title: '.common-text,.video-title', activate: '.common-text,.video-title,.basic-info-video-card-container', filter: item => Boolean(item.querySelector('.icon-box.video,.icon-box.audio,[class*="icon-box"][class*="video"],[class*="icon-box"][class*="audio"]')) },
    { name: '新形态课程', list: '.resources-list .resources-item', current: '.active,.current,.selected', done: '.finished-icon,.finish-icon', title: '.resource-title,.name', filter: item => Boolean(item.querySelector('.icon-box.video,.icon-box.audio,.file-type-video,.file-type-audio,[class*="file-type"][class*="video"],[class*="icon-box"][class*="video"]')) },
];

function setMediaPlaybackRate(media, rate) {
    try {
        const view = media?.ownerDocument?.defaultView;
        const setter = view?.HTMLMediaElement?.prototype && Object.getOwnPropertyDescriptor(view.HTMLMediaElement.prototype, 'playbackRate')?.set;
        if (typeof setter === 'function') setter.call(media, rate);
        else media.playbackRate = rate;
        return true;
    } catch (_) {
        return false;
    }
}

// Polymas 预览 iframe 端桥接：接收主页面控制命令播放静音视频并在播完后回传
function setupPolymasPreviewBridge({ document, window } = {}) {
    if (!document || !window || window === window.top) return () => {};
    let current = null;
    const onEnded = () => {
        try { window.top.postMessage({ channel: 'yixue-polymas-v1', type: 'ended' }, '*'); } catch (_) {}
    };
    const bind = () => {
        const media = document.querySelector('video,audio');
        if (!media || media === current) return media;
        current?.removeEventListener('ended', onEnded);
        current = media;
        current.addEventListener('ended', onEnded);
        return current;
    };
    const onMessage = event => {
        const data = event?.data;
        if (!data || data.channel !== 'yixue-polymas-v1') return;
        const media = bind();
        if (!media) return;
        if (data.type === 'play') {
            media.muted = true;
            if (Number.isFinite(data.rate) && data.rate > 0) setMediaPlaybackRate(media, Math.min(data.rate, 1.5));
            Promise.resolve(media.play()).catch(() => {});
        } else if (data.type === 'pause') {
            media.pause();
        }
    };
    window.addEventListener('message', onMessage);
    return () => {
        window.removeEventListener('message', onMessage);
        current?.removeEventListener('ended', onEnded);
    };
}

function createZhihuishuStudy({ document, window = document.defaultView, settings = { get: (_key, fallback) => fallback }, store, solveExercise, signal, emit = () => {}, pollMs = 1000 } = {}) {
    if (!document || !window) throw new Error('缺少智慧树页面');
    let running = false, userPaused = false, status = 'idle', blocked = '', profile, current, media, source = '', pending, timer, observer, scheduled, playing = false, requestedRate;
    let lastSnapshot = '', lastNotice = '', generation = 0, solvingPopup = false, resumeTimer = null;
    let removeMediaListeners = () => {};
    const endedItems = new WeakSet();
    const replayCounts = new WeakMap();
    const log = (message, tone = 'info') => emit({ type: 'log', message, tone });
    const title = item => String(item?.querySelector(profile?.title || '.catalogue_title,.name')?.textContent || item?.textContent || '当前媒体').replace(/\s+/g, ' ').trim();
    const snapshot = () => ({ status, running, paused: userPaused, blocked, title: title(current), profile: profile?.name || '', rate: Number(media?.playbackRate) || 1 });
    const publish = () => { const value = snapshot(), encoded = JSON.stringify(value); if (encoded !== lastSnapshot) { lastSnapshot = encoded; emit({ type: 'state', ...value }); } };
    const notice = (key, message) => { if (lastNotice !== key) { lastNotice = key; log(message, 'warning'); } };
    const visible = (node, mediaElement = false) => {
        if (!node?.isConnected) return false;
        for (let item = node; item?.nodeType === 1; item = item.parentElement) {
            const style = item.ownerDocument.defaultView?.getComputedStyle(item);
            const nativeAudio = mediaElement && item === node && item.tagName === 'AUDIO';
            if (item.hidden || item.getAttribute('aria-hidden') === 'true' || style?.display === 'none' && !nativeAudio || style?.visibility === 'hidden') return false;
        }
        return mediaElement || node.getClientRects().length > 0;
    };
    // 仅真验证码阻塞停机；随堂弹题与提示遮罩由脚本自动处理
    const captchaVisible = () => [...document.querySelectorAll('.yidun_popup,.yidun_modal,.geetest_panel,.geetest_holder')].some(node => visible(node));
    const exerciseDialog = () => [...document.querySelectorAll('#playTopic-dialog,.ai-test-question-wrapper,.ai-class-exercise-dialog')].find(node => visible(node)) || null;
    const dismissNoiseOverlays = () => {
        const selectors = [
            '.dialog-read .el-dialog__headerbtn',
            '.dialog-read .iconguanbi',
            '.masterylevel-body .close',
            '.el-dialog__wrapper .know-btn',
            '.dialog-warn .btn-confirm',
        ];
        for (const sel of selectors) {
            const btn = document.querySelector(sel);
            if (btn && visible(btn)) { try { btn.click(); } catch (_) {} }
        }
        // 自动关闭“温馨提示”类非验证码弹窗
        for (const dialog of document.querySelectorAll('.el-dialog,.el-message-box')) {
            if (dialog.closest('#yixue-ui-root,[data-yixue-course-ui]') || !visible(dialog)) continue;
            if (dialog.matches('#playTopic-dialog,.ai-test-question-wrapper,.ai-class-exercise-dialog') || dialog.querySelector('#playTopic-dialog,.yidun_popup,.geetest_panel')) continue;
            const heading = String(dialog.querySelector('.el-dialog__title,.el-message-box__title')?.textContent || '');
            if (/温馨提示|学习提示|通知|公告|防作弊提示/.test(heading)) {
                const close = dialog.querySelector('.el-dialog__headerbtn,.el-button--primary,.el-message-box__btns button');
                if (close) { try { close.click(); } catch (_) {} }
            }
        }
    };
    const expandCollapsedChapters = () => {
        const headers = document.querySelectorAll('.section-item-collapse-info:not(.expanded),.el-collapse-item__header:not(.is-active),.chapter-fold:not(.open)');
        for (const header of headers) {
            if (header.dataset.yixueExpanded === '1' || !visible(header)) continue;
            header.dataset.yixueExpanded = '1';
            try { header.click(); } catch (_) {}
        }
    };
    const handlePptAndBook = () => {
        const nextPpt = document.querySelector('.ppt-preview-container .next-page-btn:not(.disabled),.ppt-next-btn:not(.disabled)');
        if (nextPpt && visible(nextPpt)) {
            try { nextPpt.click(); } catch (_) {}
            return true;
        }
        const book = document.querySelector('.book-mark .book-container');
        if (book && visible(book) && book.scrollHeight > book.clientHeight && book.scrollTop + book.clientHeight < book.scrollHeight - 4) {
            book.scrollTop = Math.min(book.scrollHeight, book.scrollTop + Math.max(240, book.clientHeight * 0.8));
            return true;
        }
        return false;
    };
    const solvePopupExercise = async dialog => {
        if (solvingPopup || !dialog) return;
        solvingPopup = true;
        try {
            if (dialog.id === 'playTopic-dialog' || dialog.closest('#playTopic-dialog')) {
                const root = document.getElementById('playTopic-dialog') || dialog;
                const vm = unwrapWindow(root)?.__vue__ || unwrapWindow(root.parentElement)?.__vue__;
                const question = vm?.topicInfo?.lessonTestQuestionUseInterfaceDtos?.[0];
                const options = question?.testQuestion?.questionOptions;
                const answers = question?.answerUs;
                if (vm && Array.isArray(options) && answers && typeof vm.topicClickQot === 'function') {
                    log('检测到共享课视频弹题，已读取内置标准答案并自动作答。');
                    for (const opt of options) {
                        if (String(answers).includes(String(opt.sortUs))) vm.topicClickQot(opt);
                    }
                    await new Promise(resolve => window.setTimeout(resolve, 600));
                    if ('testDialog' in vm) vm.testDialog = false;
                    root.querySelector('.close-btn,.el-dialog__headerbtn,.btn')?.click();
                    log('视频弹题已自动提交关闭，继续播放。', 'success');
                    return;
                }
                // DOM 分页兜底：调用查题器或勾选后关闭
                const pages = Array.from(root.querySelectorAll('.el-pager .number'));
                const rounds = pages.length ? pages : [null];
                for (const pageBtn of rounds) {
                    if (pageBtn && !pageBtn.classList.contains('active')) {
                        pageBtn.click();
                        await new Promise(resolve => window.setTimeout(resolve, 350));
                    }
                    if (typeof solveExercise === 'function') {
                        try { await solveExercise(root); } catch (_) {}
                    }
                    const selected = root.querySelector('.topic-item.active,.is-checked,input:checked');
                    if (!selected) root.querySelector('.topic-item,.radio ul > li')?.click();
                    await new Promise(resolve => window.setTimeout(resolve, 400));
                }
                root.querySelector('.close-btn,.el-dialog__headerbtn,.btn')?.click();
                log('视频弹题已处理关闭，恢复播放。');
                return;
            }
            // 新共享课 / 智慧课弹窗练习
            log('检测到随堂练习弹窗，正在自动查题作答…');
            if (typeof solveExercise === 'function') {
                try { await solveExercise(dialog); } catch (_) {}
            }
            await new Promise(resolve => window.setTimeout(resolve, 500));
            dialog.querySelector('.submit-btn .submits,.submit-btn button,.btn-submit,.el-button--primary')?.click();
            await new Promise(resolve => window.setTimeout(resolve, 400));
            dialog.querySelector('.close-btn,.el-dialog__headerbtn')?.click();
            log('随堂练习弹窗已提交关闭。');
        } finally {
            solvingPopup = false;
            schedule();
        }
    };
    const directory = () => {
        for (const candidate of profiles) {
            const items = [...document.querySelectorAll(candidate.list)].flatMap(item => candidate.children && item.querySelector(candidate.children) ? [...item.querySelectorAll(candidate.children)] : [item]).filter(item => !candidate.filter || candidate.filter(item));
            if (items.length) return { profile: candidate, items };
        }
        return { profile: null, items: [] };
    };
    const complete = item => Boolean((profile?.parentDone ? item.parentElement : item)?.querySelector(profile?.done || '.finish-icon'));
    const readableDocuments = () => {
        const docs = [document];
        for (const frame of document.querySelectorAll('iframe')) {
            try { if (frame.contentDocument) docs.push(frame.contentDocument); } catch { /* Cross-origin iframe controlled via postMessage. */ }
        }
        return docs;
    };
    const postToPreviewFrames = message => {
        for (const frame of document.querySelectorAll('iframe[src*="polymas.com"],iframe[src*="/resource/online/preview"]')) {
            try { frame.contentWindow?.postMessage({ channel: 'yixue-polymas-v1', ...message }, '*'); } catch (_) {}
        }
    };
    const findMedia = () => {
        for (const doc of readableDocuments()) {
            const candidates = [...doc.querySelectorAll('#vjs_container_html5_api, .preview-section video, .video-player-wrapper video, video, audio')];
            const found = candidates.find(node => ['VIDEO', 'AUDIO'].includes(node.tagName) && visible(node, true) && (mediaSource(node) || node.readyState > 0));
            if (found) return found;
        }
        return null;
    };
    const mediaSource = node => node?.currentSrc || node?.src || node?.querySelector('source')?.src || '';
    const pauseMedia = () => {
        playing = false;
        window.clearTimeout(resumeTimer); resumeTimer = null;
        if (media && !media.paused) media.pause();
        postToPreviewFrames({ type: 'pause' });
    };
    const unbind = () => { removeMediaListeners(); removeMediaListeners = () => {}; playing = false; media = null; source = ''; };
    const applyRate = () => {
        if (!media) return;
        const requested = Number(settings.get('beisu', 1));
        requestedRate = requested;
        const rate = Number.isFinite(requested) && requested > 0 ? Math.min(requested, 16) : 1;
        if (!setMediaPlaybackRate(media, rate)) notice('rate', '平台未接受所选倍速，已保留播放器设置。');
        if (rate > 1.5) notice('rate-cap', '当前智慧树播放倍速高于 1.5 倍，请注意平台风控风险。');
    };
    const play = () => {
        if (!running || userPaused || blocked || !media || media.ended || playing) return;
        const token = generation, target = media;
        playing = true;
        // 默认静音起播，彻底规避浏览器自动播放策略拦截
        try { target.muted = true; } catch (_) {}
        try {
            Promise.resolve(target.play()).catch(() => {
                if (!running || token !== generation || media !== target) return;
                playing = false; blocked = 'autoplay'; status = 'blocked';
                notice('autoplay', '浏览器未允许自动播放，请点击页面播放器后再继续。'); publish();
            });
        } catch { playing = false; blocked = 'autoplay'; status = 'blocked'; notice('autoplay', '播放器未能开始播放，请手动播放后继续。'); publish(); }
    };
    const checkMasteryTask = () => {
        if (settings.get('autoMastery', false) !== true || !store) return false;
        const cards = [...document.querySelectorAll('[class*="mastery"],[class*="knowledge-point"],.point-card')];
        for (const card of cards) {
            const match = String(card.textContent || '').match(/(\d+(?:\.\d+)?)\s*%/);
            if (!match || Number(match[1]) >= 80) continue;
            const pointId = card.dataset?.id || card.textContent.trim().slice(0, 40);
            const task = store.read('zhsMasteryTask', { attempts: {} }) || { attempts: {} };
            const count = Number(task.attempts?.[pointId] || 0);
            if (count >= 3) continue;
            task.returnUrl = window.location.href;
            task.attempts = { ...(task.attempts || {}), [pointId]: count + 1 };
            store.write('zhsMasteryTask', task);
            log(`发现掌握度低于 80%（${match[1]}%）的知识点，准备自动进入练习（第 ${count + 1}/3 次）…`);
            const link = card.querySelector('a,button') || card;
            link.click();
            return true;
        }
        return false;
    };
    const advance = (manual = false) => {
        if (!running || signal?.aborted || (!manual && userPaused)) return false;
        if (captchaVisible() || (blocked && blocked !== 'autoplay')) return false;
        if (pending) return false;
        expandCollapsedChapters();
        const data = directory(); profile = data.profile;
        const active = data.items.find(item => item.matches(profile.current)) || current;
        const index = data.items.indexOf(active);
        const ordered = [...data.items.slice(index + 1), ...data.items.slice(0, Math.max(index, 0))];
        const next = ordered.find(item => item !== active && !complete(item) && !endedItems.has(item));
        if (!next) {
            if (!manual && checkMasteryTask()) return true;
            if (manual) { log('未发现下一未完成媒体，请继续当前媒体并核对平台目录。', 'warning'); return false; }
            status = data.items.length ? 'finished' : 'ended'; running = false;
            log(data.items.length ? '目录中的可播放媒体已遍历，请核对学习平台的实际完成进度。' : '当前媒体已播放结束；未识别到下一目录，请在平台核对。', 'info');
            cleanup(); publish(); return false;
        }
        generation++;
        pending = { target: next, previous: media, source, started: Date.now() };
        status = 'switching'; pauseMedia(); unbind();
        log('切换媒体：' + title(next));
        (profile.activate && next.querySelector(profile.activate) || next).click();
        publish(); schedule(); return true;
    };
    const bind = next => {
        unbind(); media = next; source = mediaSource(next); generation++;
        const target = next;
        const ended = () => {
            if (media !== target || !running || userPaused || blocked || captchaVisible()) return;
            // 未点亮完成图标时最多自动重播 2 轮（replayUntilDone）
            if (current && !complete(current)) {
                const tries = replayCounts.get(current) || 0;
                if (tries < 2) {
                    replayCounts.set(current, tries + 1);
                    log(`播放结束但完成图标尚未点亮，自动重播复核（第 ${tries + 1}/2 轮）：${title(current)}`, 'warning');
                    try { target.currentTime = 0; } catch (_) {}
                    playing = false;
                    play();
                    return;
                }
            }
            if (current) endedItems.add(current);
            log('当前媒体已播放结束，切换下一资源。');
            advance();
        };
        const mediaPaused = () => {
            playing = false;
            if (!running || userPaused || blocked || pending || target.ended || captchaVisible()) return;
            // 平台因切后台/失焦触发暂停时自动拉起恢复，不锁死脚本状态
            window.clearTimeout(resumeTimer);
            resumeTimer = window.setTimeout(() => {
                resumeTimer = null;
                if (running && !userPaused && !blocked && media === target && target.paused && !target.ended && !captchaVisible()) play();
            }, 400);
        };
        const mediaPlaying = () => {
            if (!running || userPaused || captchaVisible()) { pauseMedia(); return; }
            if (blocked === 'autoplay') blocked = '';
            playing = true; status = 'playing'; publish();
        };
        target.addEventListener('ended', ended); target.addEventListener('pause', mediaPaused); target.addEventListener('playing', mediaPlaying);
        removeMediaListeners = () => { target.removeEventListener('ended', ended); target.removeEventListener('pause', mediaPaused); target.removeEventListener('playing', mediaPlaying); };
        applyRate(); play();
    };
    const onPolymasMessage = event => {
        if (event?.data?.channel === 'yixue-polymas-v1' && event.data.type === 'ended' && running && !userPaused) {
            if (current) endedItems.add(current);
            advance();
        }
    };
    const refresh = () => {
        if (!running || signal?.aborted) return;
        dismissNoiseOverlays();
        expandCollapsedChapters();
        const data = directory(); profile = data.profile;
        const active = data.items.find(item => item.matches(profile.current));
        const changed = active && active !== current;
        if (active) current = active;
        if (captchaVisible()) {
            blocked = 'captcha'; status = 'blocked'; pauseMedia();
            notice('captcha', '检测到平台人机验证码，请手动完成验证后继续。'); publish(); return;
        }
        const popup = exerciseDialog();
        if (popup) {
            if (!solvingPopup) void solvePopupExercise(popup);
            return;
        }
        if (blocked && blocked !== 'autoplay') { blocked = ''; status = userPaused ? 'paused' : 'waiting'; lastNotice = ''; }
        const next = findMedia();
        if (pending) {
            const sourceChanged = next && (next !== pending.previous || mediaSource(next) !== pending.source);
            if (sourceChanged && (!active || active === pending.target)) pending = null;
            else {
                if (Date.now() - pending.started > 15000) {
                    pending = null;
                    if (!handlePptAndBook()) {
                        userPaused = true; status = 'paused';
                        emit({ type: 'pauseSync', paused: true });
                        notice('switch-timeout', '下一媒体加载超时，请手动打开目录后点击继续。');
                    }
                }
                publish(); return;
            }
        }
        if (userPaused) { status = 'paused'; pauseMedia(); publish(); return; }
        if (active && complete(active)) { advance(); return; }
        if (!next) {
            if (handlePptAndBook()) { status = 'playing'; publish(); return; }
            postToPreviewFrames({ type: 'play', rate: Number(settings.get('beisu', 1)) || 1 });
            status = 'waiting'; notice('waiting', '等待平台播放器与媒体加载；请先打开具体课程资源。'); publish(); return;
        }
        if (next.ended) { if (current) endedItems.add(current); advance(); return; }
        if (next !== media || mediaSource(next) !== source || changed) { if (blocked === 'autoplay') blocked = ''; bind(next); }
        else if (!blocked && !playing && !next.ended) play();
        if (Number(settings.get('beisu', 1)) !== requestedRate) applyRate();
        if (!blocked) status = next.ended ? 'ended' : 'playing';
        publish();
    };
    function schedule() {
        if (!running || scheduled) return;
        scheduled = window.setTimeout(() => { scheduled = null; refresh(); }, 0);
    }
    function cleanup() {
        window.clearInterval(timer); window.clearTimeout(scheduled); window.clearTimeout(resumeTimer);
        timer = null; scheduled = null; resumeTimer = null;
        observer?.disconnect(); observer = null; unbind();
        window.removeEventListener('message', onPolymasMessage);
        signal?.removeEventListener('abort', stop); window.removeEventListener('pagehide', stop);
    }
    function start() {
        if (signal?.aborted) { status = 'stopped'; publish(); return snapshot(); }
        if (running) return resume();
        running = true; userPaused = false; blocked = ''; status = 'waiting'; lastNotice = ''; generation++;
        emit({ type: 'pauseSync', paused: false });
        observer = new window.MutationObserver(records => {
            if (records.some(record => !(record.target.nodeType === 1 ? record.target : record.target.parentElement)?.closest('#yixue-ui-root'))) schedule();
        });
        observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'src', 'style', 'hidden', 'aria-hidden'] });
        window.addEventListener('message', onPolymasMessage);
        timer = window.setInterval(refresh, Math.max(20, Number(pollMs) || 1000));
        signal?.addEventListener('abort', stop, { once: true }); window.addEventListener('pagehide', stop, { once: true });
        refresh(); return snapshot();
    }
    function pause(value = true) {
        if (!value) return resume();
        userPaused = true; if (running) status = 'paused'; pauseMedia();
        emit({ type: 'pauseSync', paused: true });
        publish(); return snapshot();
    }
    function resume() {
        if (!running) return start();
        userPaused = false; blocked = ''; lastNotice = ''; playing = false;
        emit({ type: 'pauseSync', paused: false });
        refresh(); return snapshot();
    }
    function stop() {
        running = false; userPaused = false; blocked = ''; pending = null; generation++; status = 'stopped'; pauseMedia(); cleanup(); publish(); return snapshot();
    }
    return { start, pause, resume, next: () => advance(true), stop, destroy: stop, snapshot };
}

module.exports = { classifyZhihuishu, createZhihuishuStudy, setupPolymasPreviewBridge, setMediaPlaybackRate };
},

"questions/collection-answer.js": function (module, exports, require) {
'use strict';
const { normalizeType, matchAnswer, splitAnswer, booleanValue, isBooleanChoice, normalizeBooleanOptions } = require('./matcher.js');
const { decodeFontCopy } = require('./font-codec.js');

const REVIEW_SELECTOR = '.Py_answer,.mark_answer,.answer,.answer-result,.answerResult,.answerBox,.answer-detail,.answerDetail,.rightAnswer,.correctAnswer,.right-answer,.correct-answer,.standard-answer,.reference-answer';
const STANDARD_SELECTOR = '.rightAnswer,.correctAnswer,.right-answer,.correct-answer,.standard-answer,.reference-answer';
const ANALYSIS_SELECTOR = '.analysis,.answer-analysis,.mark_analysis,.Py_Analysis,.answerAnalysis,.analysis-content';
const CORRECT_SELECTOR = '.Py_answer .dui,.mark_answer .dui,.answer-result .correct-mark,.grading-result.correct,[data-answer-status="correct"]';
const WRONG_SELECTOR = '.Py_answer .cuo,.mark_answer .cuo,.answer-result .wrong-mark,.grading-result.wrong,[data-answer-status="wrong"],[data-answer-status="partial"]';
const LABELS = /(正确答案|标准答案|参考答案|我的答案|你的答案|学生答案|答案解析|解析|本题得分|得分)\s*[:：]/g;

function isVisible(element) {
    if (!element || element.closest('script,style,noscript,input,textarea,select,button,[hidden],#yixue-ui-root')) return false;
    for (let node = element; node?.nodeType === 1; node = node.parentElement) {
        if (node.getAttribute('aria-hidden') === 'true' && !node.matches('ul.Zy_ulTop,.Zy_ulTop,.mark_letter')) return false;
        const style = node.ownerDocument.defaultView?.getComputedStyle(node);
        if (style && (style.display === 'none' || style.visibility === 'hidden' || style.visibility === 'collapse' || style.opacity === '0')) return false;
    }
    return true;
}

function reviewText(element) {
    if (!isVisible(element)) return '';
    // Preserve matching child positions while removing hidden descendants and form controls.
    function prune(original, cloned) {
        const originalChildren = [...original.children], clonedChildren = [...cloned.children];
        for (let index = originalChildren.length - 1; index >= 0; index--) {
            const child = originalChildren[index], counterpart = clonedChildren[index];
            if (!counterpart) continue;
            if (!isVisible(child)) counterpart.remove(); else prune(child, counterpart);
        }
    }
    const clean = element.cloneNode(true);
    if (decodeFontCopy(element, clean, { ignoreNode: node => !isVisible(node) })) return '';
    prune(element, clean);
    clean.querySelectorAll('br').forEach(node => node.replaceWith(clean.ownerDocument.createTextNode('\n')));
    clean.querySelectorAll('[data-latex],[data-formula],math').forEach(node => {
        const formula = node.getAttribute('data-latex') || node.getAttribute('data-formula') || node.getAttribute('alttext') || node.querySelector('annotation[encoding="application/x-tex"]')?.textContent;
        if (formula) node.textContent = formula;
    });
    clean.querySelectorAll('img').forEach(node => node.replaceWith(clean.ownerDocument.createTextNode(node.getAttribute('alt') || '[图片]')));
    clean.querySelectorAll('p,div,li,dd').forEach(node => node.append(clean.ownerDocument.createTextNode('\n')));
    return (clean.textContent || '').replace(/[\t \u00a0]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim();
}

function blankParts(raw) {
    const markers = [...raw.matchAll(/(?:^|\n)\s*[（(【\[]?(?:第\s*)?[\d一二三四五六七八九十]+\s*空\s*[）)】\]]?\s*[:：]\s*/g)];
    if (markers.length && !raw.slice(0, markers[0].index).replace(/[（(【\[]/g, '').trim()) {
        return markers.map((marker, index) => raw.slice(marker.index + marker[0].length, markers[index + 1]?.index ?? raw.length).replace(/[\s;；（(【\[]+$/g, '').trim());
    }
    return splitAnswer(raw);
}

function normalizeCollectedAnswer(question, raw, { source, analysis = '' } = {}) {
    if (!['published', 'graded_correct'].includes(source) || typeof raw !== 'string') return null;
    raw = raw.trim();
    if (!raw || raw.length > 10000 || /^(?:暂无答案|答案未公布|未公布|未提供|略|\[图片\]|[-*＊]+)$/.test(raw)) return null;
    const type = normalizeType(question.type);
    const judge = type === 'judge' || isBooleanChoice(question);
    let answer;
    if (judge && booleanValue(raw) !== null) answer = booleanValue(raw) ? '正确' : '错误';
    else if (['single', 'multiple', 'judge'].includes(type)) {
        const letters = /^[A-Z](?:[A-Z]|[\s,，、;；]+[A-Z])*$/i.test(raw.normalize('NFKC'));
        const match = matchAnswer(question, raw, { answerFormat: letters ? 'letters' : 'text' });
        if (!match.matched) return null;
        const booleanOptions = normalizeBooleanOptions(question);
        const options = booleanOptions ? booleanOptions.map(option => option.text) : question.choices?.length ? question.choices.map(choice => choice.text) : question.options || [];
        if (judge) {
            const truth = booleanValue(options[match.indices[0]]);
            if (truth === null) return null;
            answer = truth ? '正确' : '错误';
        } else answer = match.indices.map(index => options[index]).join('#!#');
    } else if (type === 'fill') {
        const parts = blankParts(raw);
        const count = question.fields?.length || parts.length;
        if (!parts.length || parts.some(part => !part) || parts.length !== count) return null;
        answer = parts.join('#!#');
    } else if (type === 'answer' || (type === 'unknown' && !/^[A-Z](?:[\s,，、;；]*[A-Z])*$/i.test(raw))) answer = raw;
    else return null;
    return { answer, answer_format: 'text', answer_source: source, analysis: typeof analysis === 'string' ? analysis.trim().slice(0, 20000) : '' };
}

function labeledAnswers(question, names) {
    const containers = [...question.element.querySelectorAll(REVIEW_SELECTOR)];
    const nodes = [...new Set(containers.flatMap(node => [node, ...node.querySelectorAll('span,p,div,dd,li')]))];
    const entries = [];
    for (const node of nodes) {
        const text = reviewText(node);
        const labels = [...text.matchAll(LABELS)];
        const values = [];
        for (let index = 0; index < labels.length; index++) {
            const label = labels[index];
            if (!names.includes(label[1])) continue;
            const value = text.slice(label.index + label[0].length, labels[index + 1]?.index ?? text.length).trim();
            if (value) values.push(value);
        }
        if (!labels.length && names.includes('正确答案') && node.matches(STANDARD_SELECTOR) && text) values.push(text);
        if (values.length) entries.push({ node, values });
    }
    const minimal = entries.filter(entry => !entries.some(other => other !== entry && entry.node.contains(other.node)));
    return [...new Set(minimal.flatMap(entry => entry.values))];
}

function grading(question) {
    const root = question.element;
    const text = [...root.querySelectorAll(REVIEW_SELECTOR + ',.grading-result')].map(reviewText).filter(Boolean).join('\n');
    const negative = [...root.querySelectorAll(WRONG_SELECTOR)].some(isVisible) || /(?:回答|作答|答题)(?:不正确|错误)|部分正确|你答错了/.test(text);
    const positive = [...root.querySelectorAll(CORRECT_SELECTOR)].some(isVisible) || /(?:本题)?(?:回答|作答|答题)正确|你答对了/.test(text);
    return !negative && positive;
}

function readCollectedAnswer(question) {
    const root = question.element;
    if (!root || question.encryptedFont) return null;
    const analysis = [...root.querySelectorAll(ANALYSIS_SELECTOR)].map(reviewText).find(Boolean)?.replace(/^(?:答案)?解析\s*[:：]?\s*/, '') || '';
    const published = labeledAnswers(question, ['正确答案', '标准答案', '参考答案']);
    const source = published.length ? 'published' : 'graded_correct';
    const candidates = published.length ? published : grading(question) ? labeledAnswers(question, ['我的答案', '你的答案', '学生答案']) : [];
    if (!candidates.length) return null;
    const normalized = candidates.map(raw => normalizeCollectedAnswer(question, raw, { source, analysis }));
    if (normalized.some(item => !item) || new Set(normalized.map(item => item.answer)).size !== 1) return null;
    return normalized[0];
}

function hasReviewEvidence(question) {
    return labeledAnswers(question, ['正确答案', '标准答案', '参考答案']).length > 0 ||
        [...question.element.querySelectorAll(CORRECT_SELECTOR + ',' + WRONG_SELECTOR)].some(isVisible) ||
        [...question.element.querySelectorAll('.grading-result')].some(node => /(?:回答|作答|答题)(?:正确|错误|不正确)|部分正确/.test(reviewText(node)));
}

function isReviewPath(href) {
    try { return /selectWorkQuestionYiPiYue|\/(?:viewWork|lookWork|workReview|reVersionPaperMarkContentNew)(?:[/?#]|$)|\/exam(?:-ans)?\/exam\/test\/(?:look|review)(?:[/?#]|$)/i.test(new URL(href).pathname); }
    catch { return false; }
}

module.exports = { normalizeCollectedAnswer, readCollectedAnswer, hasReviewEvidence, isReviewPath };
},

"questions/font-codec.js": function (module, exports, require) {
'use strict';
const md5 = require('../core/md5.js');
let paths, fingerprints;

const documents = new WeakMap();
const MAX_FONT_BYTES = 2 * 1024 * 1024;

// Only bounded TrueType outlines are needed. Do not invoke optional SVG, bitmap,
// CFF or remote shaping facilities in the vendored parser.
function validFont(bytes) {
    if (bytes.length < 64 || bytes.length > MAX_FONT_BYTES) return false;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (view.getUint32(0) !== 0x00010000) return false;
    const count = view.getUint16(4), tables = {};
    if (!count || count > 64 || 12 + count * 16 > bytes.length) return false;
    for (let index = 0; index < count; index++) {
        const at = 12 + index * 16;
        const tag = String.fromCharCode(...bytes.subarray(at, at + 4));
        const offset = view.getUint32(at + 8), length = view.getUint32(at + 12);
        if (offset + length > bytes.length || tables[tag]) return false;
        tables[tag] = { offset, length };
    }
    if (!['head', 'maxp', 'loca', 'glyf', 'cmap'].every(tag => tables[tag])) return false;
    if (['CFF ', 'CFF2', 'SVG ', 'CBLC', 'sbix', 'COLR'].some(tag => tables[tag])) return false;
    if (tables.head.length < 54 || tables.maxp.length < 6 || tables.cmap.length < 4) return false;
    const glyphCount = view.getUint16(tables.maxp.offset + 4);
    const format = view.getInt16(tables.head.offset + 50);
    if (!glyphCount || glyphCount > 8192 || ![0, 1].includes(format)) return false;
    const width = format ? 4 : 2;
    if (tables.loca.length < (glyphCount + 1) * width) return false;
    const offsets = Array.from({ length: glyphCount + 1 }, (_, index) => format ? view.getUint32(tables.loca.offset + index * 4) : view.getUint16(tables.loca.offset + index * 2) * 2);
    if (offsets.some((offset, index) => offset > tables.glyf.length || (index && offset < offsets[index - 1]))) return false;
    const seen = new Set(), active = new Set(), complexity = new Map();
    function glyphSafe(id, depth = 0) {
        if (id >= glyphCount || depth > 24 || active.has(id)) return false;
        if (seen.has(id)) return true;
        if (offsets[id] === offsets[id + 1]) { complexity.set(id, 0); return true; }
        active.add(id);
        const start = tables.glyf.offset + offsets[id], end = tables.glyf.offset + offsets[id + 1];
        if (start + 10 > end) return false;
        const contours = view.getInt16(start);
        if (contours > 4096) return false;
        let points = 0;
        if (contours > 0) {
            if (start + 10 + contours * 2 > end) return false;
            points = view.getUint16(start + 10 + (contours - 1) * 2) + 1;
            if (points > 32768) return false;
        }
        if (contours < 0) {
            let at = start + 10, flags;
            do {
                if (at + 4 > end) return false;
                flags = view.getUint16(at);
                const child = view.getUint16(at + 2);
                if (!glyphSafe(child, depth + 1)) return false;
                points += complexity.get(child);
                if (points > 32768) return false;
                at += 4 + (flags & 1 ? 4 : 2) + (flags & 128 ? 8 : flags & 64 ? 4 : flags & 8 ? 2 : 0);
                if (at > end) return false;
            } while (flags & 32);
        }
        active.delete(id); seen.add(id); complexity.set(id, points); return true;
    }
    if (!Array.from({ length: glyphCount }, (_, id) => id).every(id => glyphSafe(id))) return false;
    const cmap = tables.cmap.offset, cmapEnd = cmap + tables.cmap.length;
    const maps = view.getUint16(cmap + 2);
    if (!maps || maps > 32 || cmap + 4 + maps * 8 > cmapEnd) return false;
    for (let index = 0; index < maps; index++) {
        const at = cmap + view.getUint32(cmap + 8 + index * 8);
        if (at + 4 > cmapEnd) return false;
        const type = view.getUint16(at);
        if (type === 4 && (at + 8 > cmapEnd || view.getUint16(at + 6) > 16384)) return false;
        if (type === 12 && (at + 16 > cmapEnd || view.getUint32(at + 12) > 16384)) return false;
    }
    return true;
}

function fontSource(document) {
    const chunks = Array.from(document.querySelectorAll('style')).map(node => node.textContent).filter(text => text.includes('font-cxsecret'));
    try {
        for (const sheet of Array.from(document.styleSheets || [])) {
            let rules;
            try { rules = sheet.cssRules; } catch (_) { continue; }
            for (const rule of Array.from(rules || [])) {
                const css = rule.cssText || '';
                if (css.includes('font-cxsecret')) chunks.push(css);
            }
        }
    } catch (_) {}
    const faces = [...chunks.join('\n').matchAll(/@font-face\s*\{[^}]*\}/gi)].map(match => match[0]).filter(rule => /font-family\s*:\s*(['"]?)font-cxsecret\1\s*[;}]/i.test(rule));
    return faces.at(-1) || '';
}

function parseWoffHeader(bytes) {
    if (bytes.length < 44) return null;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (view.getUint32(0) !== 0x774f4646) return null; // 'wOFF'
    const flavor = view.getUint32(4);
    const numTables = view.getUint16(12);
    const totalSfntSize = view.getUint32(16);
    if (flavor !== 0x00010000 || !numTables || numTables > 64 || totalSfntSize > MAX_FONT_BYTES || 44 + numTables * 20 > bytes.length) return null;
    const entries = [];
    for (let i = 0; i < numTables; i++) {
        const at = 44 + i * 20;
        const tag = view.getUint32(at);
        const offset = view.getUint32(at + 4);
        const compLength = view.getUint32(at + 8);
        const origLength = view.getUint32(at + 12);
        const origChecksum = view.getUint32(at + 16);
        if (offset + compLength > bytes.length || compLength > origLength || origLength > MAX_FONT_BYTES) return null;
        entries.push({ tag, offset, compLength, origLength, origChecksum });
    }
    return { flavor, numTables, totalSfntSize, entries };
}

function buildSfntFromTables(header, decodedTables) {
    const tableDirSize = 12 + header.numTables * 16;
    let totalSize = tableDirSize;
    for (const table of decodedTables) totalSize += (table.length + 3) & ~3;
    if (totalSize > MAX_FONT_BYTES) return null;
    const out = new Uint8Array(totalSize);
    const view = new DataView(out.buffer);
    view.setUint32(0, header.flavor);
    view.setUint16(4, header.numTables);
    let maxPow2 = 1, entrySelector = 0;
    while (maxPow2 * 2 <= header.numTables) { maxPow2 *= 2; entrySelector++; }
    view.setUint16(6, maxPow2 * 16);
    view.setUint16(8, entrySelector);
    view.setUint16(10, header.numTables * 16 - maxPow2 * 16);
    let cursor = tableDirSize;
    for (let i = 0; i < header.entries.length; i++) {
        const meta = header.entries[i], data = decodedTables[i];
        const dir = 12 + i * 16;
        view.setUint32(dir, meta.tag);
        view.setUint32(dir + 4, meta.origChecksum);
        view.setUint32(dir + 8, cursor);
        view.setUint32(dir + 12, data.length);
        out.set(data, cursor);
        cursor += (data.length + 3) & ~3;
    }
    return out;
}

function unpackUncompressedWoff(bytes) {
    const header = parseWoffHeader(bytes);
    if (!header || header.entries.some(e => e.compLength !== e.origLength)) return null;
    const tables = header.entries.map(e => bytes.subarray(e.offset, e.offset + e.origLength));
    return buildSfntFromTables(header, tables);
}

async function inflateZlib(slice) {
    if (typeof DecompressionStream !== 'function') return null;
    const stream = new Blob([slice]).stream().pipeThrough(new DecompressionStream('deflate'));
    const buffer = await new Response(stream).arrayBuffer();
    return new Uint8Array(buffer);
}

async function unpackWoffAsync(bytes) {
    const header = parseWoffHeader(bytes);
    if (!header) return null;
    const tables = [];
    for (const entry of header.entries) {
        const raw = bytes.subarray(entry.offset, entry.offset + entry.compLength);
        if (entry.compLength === entry.origLength) tables.push(raw);
        else {
            const inflated = await inflateZlib(raw);
            if (!inflated || inflated.length !== entry.origLength) return null;
            tables.push(inflated);
        }
    }
    return buildSfntFromTables(header, tables);
}

function extractBase64FontBytes(source) {
    const urls = [...source.matchAll(/url\(\s*(['"]?)data:(?:application|font)\/[^,;\s]+(?:;[^,]*)?;base64,([A-Za-z\d+/=\s]+)\1\s*\)/gi)];
    for (const match of urls) {
        const encoded = match[2];
        if (!encoded || encoded.length > MAX_FONT_BYTES * 1.4) continue;
        try {
            const binary = atob(encoded.replace(/\s/g, ''));
            return Uint8Array.from(binary, character => character.charCodeAt(0));
        } catch (_) {}
    }
    return null;
}

function parseTrueTypeState(source, bytes) {
    if (!bytes || !validFont(bytes)) return null;
    paths ||= require('./font-path.js');
    fingerprints ||= require('./font-glyphs.js');
    const font = paths.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))[0];
    return font ? { source, font, characters: new Map() } : null;
}

async function prepareDocumentFonts(document) {
    if (!document) return false;
    const source = fontSource(document);
    if (!source) return false;
    const cached = documents.get(document);
    if (cached?.source === source && cached.font) return true;
    const raw = extractBase64FontBytes(source);
    if (!raw) return false;
    let bytes = raw;
    if (raw.length >= 4 && new DataView(raw.buffer, raw.byteOffset, 4).getUint32(0) === 0x774f4646) {
        bytes = await unpackWoffAsync(raw);
    }
    const state = parseTrueTypeState(source, bytes);
    if (state) { documents.set(document, state); return true; }
    return false;
}

function fontState(document) {
    const source = fontSource(document);
    const cached = documents.get(document);
    if (cached?.source === source) return cached.font ? cached : null;
    const state = { source, font: null, characters: new Map() };
    documents.set(document, state);
    try {
        let bytes = extractBase64FontBytes(source);
        if (!bytes) return null;
        if (bytes.length >= 4 && new DataView(bytes.buffer, bytes.byteOffset, 4).getUint32(0) === 0x774f4646) {
            bytes = unpackUncompressedWoff(bytes);
        }
        const parsed = parseTrueTypeState(source, bytes);
        if (parsed) { documents.set(document, parsed); return parsed; }
        return null;
    } catch { return null; }
}

function characterText(character, state) {
    const code = character.codePointAt(0);
    if (code < 0x3400 || code > 0xfaff || (code > 0x9fff && code < 0xe000)) return { text: character, resolved: true };
    if (state.characters.has(character)) return state.characters.get(character);
    let result = { text: character, resolved: false };
    try {
        const glyph = paths.codeToGlyph(state.font, code);
        if (!glyph) result = { text: character, resolved: true }; // Browser fallback font renders this code point unchanged.
        else {
            const outline = paths.glyphToPath(state.font, glyph);
            const value = fingerprints[md5(JSON.stringify(outline)).slice(24)];
            if (value) result = { text: String.fromCodePoint(value).normalize('NFKC'), resolved: true };
        }
    } catch { /* Unknown outlines remain unresolved; never guess an answer. */ }
    state.characters.set(character, result);
    return result;
}

// Decode a detached copy when reading text/assets.
function decodeFontCopy(original, copy, { ignoreSelector, ignoreNode } = {}) {
    let state, checked = false, unresolved = false;
    function visit(source, target, inherited) {
        if (source.nodeType === 1) {
            if (source !== original && ((ignoreSelector && source.matches(ignoreSelector)) || ignoreNode?.(source))) return;
            const encrypted = inherited || source.classList.contains('font-cxsecret');
            for (let index = 0; index < source.childNodes.length; index++) visit(source.childNodes[index], target.childNodes[index], encrypted);
        } else if (source.nodeType === 3 && inherited && source.textContent.trim()) {
            if (!checked) { state = fontState(original.ownerDocument); checked = true; }
            if (!state) { unresolved = true; return; }
            target.textContent = Array.from(source.textContent, character => {
                const result = characterText(character, state);
                if (!result.resolved) unresolved = true;
                return result.text;
            }).join('');
        }
    }
    visit(original, copy, Boolean(original.parentElement?.closest('.font-cxsecret')));
    return unresolved;
}

// 原地安全还原页面加密乱码为明文（仅修改 TextNode 内容，保留原生元素与点击事件）
function decodeDocumentInPlace(document) {
    if (!document?.querySelectorAll) return 0;
    const encryptedRoots = Array.from(document.querySelectorAll('.font-cxsecret'));
    if (!encryptedRoots.length) return 0;
    const state = fontState(document);
    if (!state) return 0;
    const NodeFilterRef = document.defaultView?.NodeFilter || { SHOW_TEXT: 4 };
    let decodedElements = 0;
    for (const root of encryptedRoots) {
        if (root.closest('#yixue-ui-root')) continue;
        const updates = [];
        let allResolved = true;
        const walker = document.createTreeWalker(root, NodeFilterRef.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const raw = node.textContent || '';
            if (!raw.trim()) continue;
            let changed = false;
            const decoded = Array.from(raw, ch => {
                const res = characterText(ch, state);
                if (!res.resolved) allResolved = false;
                if (res.text !== ch) changed = true;
                return res.text;
            }).join('');
            if (changed) updates.push([node, decoded]);
        }
        if (allResolved) {
            for (const [node, text] of updates) node.textContent = text;
            root.classList.remove('font-cxsecret');
            decodedElements++;
        }
    }
    return decodedElements;
}

module.exports = { decodeFontCopy, decodeDocumentInPlace, prepareDocumentFonts };
},

"questions/index.js": function (module, exports, require) {
'use strict';

const { readQuestions, collectQuestions, isReviewDocument, waitForQuestions, questionsReady } = require('./reader.js');
const { matchAnswer, isBooleanChoice } = require('./matcher.js');
const { applyAnswer, applyAnswerAsync } = require('./writer.js');
const { decodeDocumentInPlace, prepareDocumentFonts } = require('./font-codec.js');
const { delay, abortError } = require('../core/primitives.js');

function waitForResult(promise, signal) {
    if (!signal) return Promise.resolve(promise);
    return new Promise((resolve, reject) => {
        const cleanup = () => signal.removeEventListener('abort', cancel);
        const cancel = () => { cleanup(); reject(abortError()); };
        signal.addEventListener('abort', cancel, { once: true });
        Promise.resolve(promise).then(value => { cleanup(); resolve(value); }, error => { cleanup(); reject(error); });
        if (signal.aborted) cancel();
    });
}

function createQuestionWorkflow({ bank, settings, transport, unsafeWindow, answerCache, onLog, onQuestionProgress, waitIfPaused, onCollect, wait = delay, now = Date.now } = {}) {
    void transport;
    const log = (message, level = 'info') => { if (typeof onLog === 'function') onLog(message, level); };
    let running = null;
    let lastQueryEndedAt = null, queryDelay = 2000, queryFailures = 0;

    async function execute(document, { signal, useAi, apply = true } = {}) {
        try { await prepareDocumentFonts(document); decodeDocumentInPlace(document); } catch (_) {}
        let questions = readQuestions(document);
        const results = [];
        let stopped = false;
        const collectReview = async () => {
            try { await onCollect?.(document); } catch { /* Keep review pages available when collection is offline. */ }
            return { total: questions.length, matched: 0, answered: 0, accuracy: 0, results, stopped: Boolean(signal?.aborted), review: true };
        };
        if (signal?.aborted) return { total: questions.length, matched: 0, answered: 0, accuracy: 0, results, stopped: true };
        if (isReviewDocument(document)) return collectReview();
        if (typeof bank?.search !== 'function') throw new TypeError('A question-bank search client is required.');
        if (typeof bank.getToken === 'function' && !bank.getToken()) {
            log('请先连接题库并保存有效 Token。', 'warn');
            return { total: questions.length, answered: 0, accuracy: 0, results, stopped: true };
        }
        if (!questionsReady(questions) && !signal?.aborted) {
            try { questions = await waitForQuestions(document, { signal }); }
            catch (error) {
                if (error?.name !== 'AbortError') throw error;
                return { total: 0, answered: 0, accuracy: 0, results, stopped: true };
            }
        }
        if (signal?.aborted) return { total: questions.length, answered: 0, accuracy: 0, results, stopped: true };
        if (questions.some(question => question.encryptedFont)) {
            try {
                await prepareDocumentFonts(document);
                decodeDocumentInPlace(document);
                questions = await waitForQuestions(document, { signal, timeoutMs: 1500, settleMs: 75, requireDecoded: true });
            } catch (error) {
                if (error?.name === 'AbortError') return { total: questions.length, answered: 0, accuracy: 0, results, stopped: true };
                decodeDocumentInPlace(document);
                questions = readQuestions(document);
            }
        }
        if (isReviewDocument(document)) return collectReview();
        // Start collection alongside answering; retain the page snapshot until it is sent.
        let collection;
        try { collection = Promise.resolve(onCollect?.(document)).catch(() => {}); } catch { collection = Promise.resolve(); }
        for (let qIndex = 0; qIndex < questions.length; qIndex++) {
            const question = questions[qIndex];
            if (signal?.aborted) { stopped = true; break; }
            if (typeof waitIfPaused === 'function') {
                try { await waitIfPaused(signal); }
                catch (error) {
                    if (signal?.aborted || error?.name === 'AbortError') { stopped = true; break; }
                    throw error;
                }
            }
            if (signal?.aborted) { stopped = true; break; }
            if (question.encryptedFont) {
                results.push({ id: question.id, matched: false, answer: '', applied: false, reason: 'encrypted-font', fatal: false });
                onQuestionProgress?.({ index: qIndex, total: questions.length, id: question.id, status: 'miss', title: question.title, options: question.options, answer: '', analysis: '', element: question.element });
                log('题目 ' + question.id + '：加密字体未还原，已跳过查询；页面字体可能尚未加载或当前字形不受支持，请重新加载题目后重试。', 'warn');
                continue;
            }
            onQuestionProgress?.({ index: qIndex, total: questions.length, id: question.id, status: 'searching', title: question.title, options: question.options, answer: '', analysis: '', element: question.element });

            const apiType = isBooleanChoice(question) ? 'judge'
                : ['single', 'multiple', 'fill', 'judge', 'answer'].includes(question.type) ? question.type
                : 'unknown';

            const cooldown = lastQueryEndedAt === null ? 0 : Math.max(0, queryDelay - (now() - lastQueryEndedAt));
            if (cooldown) {
                try {
                    await wait(cooldown, signal);
                    await waitIfPaused?.(signal);
                } catch (error) {
                    if (signal?.aborted || error?.name === 'AbortError') { stopped = true; break; }
                    throw error;
                }
            }
            if (signal?.aborted) { stopped = true; break; }
            let response;
            try {
                const ai = useAi ?? settings?.get?.('doAI', true) ?? true;
                response = await bank.search({
                    title: question.title, options: question.options.slice(), type: apiType, use_ai: ai === true,
                }, {
                    signal,
                    onTimeoutRetry: ms => log('题目 ' + question.id + '：题库查询超时，' + ms / 1000 + ' 秒后重试本题，沿用原请求标识。'),
                });
                const queryFailed = Number(response?.code) !== 1 && response?.reason !== 'not-found';
                queryFailures = queryFailed ? queryFailures + 1 : 0;
                queryDelay = queryFailed ? Math.min(60000, 5000 * 2 ** (queryFailures - 1)) : 2000;
                if (signal?.aborted) { stopped = true; break; }
                const successful = Number(response?.code) === 1;
                const answer = successful ? response.data : '';
                const answerFormat = response?.answer_format || 'text';
                const analysis = typeof response?.analysis === 'string' ? response.analysis : '';
                const isAi = response?.metadata?.is_ai === true || response?.msg === 'ai';
                if (successful) {
                    answerCache?.save?.({ title: question.title, options: question.options, type: apiType, answer, answer_format: answerFormat, analysis, is_ai: isAi });
                }
                const matched = successful ? matchAnswer(question, answer, { answerFormat }) : { matched: false, reason: response?.reason || 'not-found' };
                const outcome = matched.matched && apply ? await applyAnswerAsync(question, answer, { unsafeWindow, answerFormat }) : { ...matched, applied: false };
                results.push({ id: question.id, hit: successful, matched: outcome.matched, answer, answer_format: answerFormat, applied: outcome.applied, reason: outcome.reason || '', fatal: response?.fatal === true, analysis, metadata: response?.metadata ? { ...response.metadata } : {} });
                const progressStatus = successful && outcome.matched && (!apply || outcome.applied) ? (isAi ? 'ai' : 'bank') : 'miss';
                onQuestionProgress?.({ index: qIndex, total: questions.length, id: question.id, status: progressStatus, title: question.title, options: question.options, answer, analysis, source: isAi ? 'AI' : successful ? '题库' : '未命中', element: question.element });
                const reasons = { 'empty-answer': '参考答案为空', 'blank-count': '参考答案数量与填空数量不符', 'unsupported-type': '暂不支持此题型', 'answer-count': '参考答案数量与题型不符', 'ambiguous-option': '存在同名选项，无法唯一确定答案', 'unmatched-option': '参考答案与当前选项不符', 'unavailable-editor': '当前题目编辑器暂未就绪' };
                const failureMessage = !successful ? response?.msg || '题库未返回参考答案' : '题库已命中，' + (reasons[outcome.reason] || '尚未确认填写') + '，请人工核对。';
                const answerKind = isAi ? 'AI 参考答案' : '参考答案';
                const aiNotice = isAi ? '请核实 AI 参考结果。' : '';
                if (successful && !outcome.applied && apply) log('题目 ' + question.id + ' 的' + (answerFormat === 'letters' ? '上游选项' : answerKind) + '：' + String(answer), 'info');
                if (successful && !outcome.matched && question.choices.length) {
                    log('题目 ' + question.id + ' 的当前选项：' + question.choices.map((choice, index) => (choice.letter || String.fromCharCode(65 + index)) + ' ' + choice.text.slice(0, 1000)).join('；'), 'warn');
                }
                log(outcome.matched ? '题目 ' + question.id + (outcome.applied ? ' 已填写' + answerKind + '。' : apply ? ' 已找到' + answerKind + '，但未确认写入，请人工核对。' : ' 已找到' + answerKind + '。') + aiNotice : '题目 ' + question.id + '：' + failureMessage, outcome.matched && (!apply || outcome.applied) ? 'info' : 'warn');
                if (response?.fatal) { stopped = true; log(response.msg || '题库已停止查询，请检查账户或额度。', 'warn'); break; }
            } catch (error) {
                if (signal?.aborted || error?.name === 'AbortError') { stopped = true; break; }
                queryFailures++;
                queryDelay = Math.min(60000, 5000 * 2 ** (queryFailures - 1));
                results.push({ id: question.id, matched: false, answer: '', applied: false, reason: 'search-failed' });
                onQuestionProgress?.({ index: qIndex, total: questions.length, id: question.id, status: 'miss', title: question.title, options: question.options, answer: '', analysis: '', source: '查询失败', element: question.element });
                log('题目 ' + question.id + ' 查询失败。', 'warn');
            } finally {
                try { if (!signal?.aborted) await waitForResult(bank.refreshBalance?.(), signal); } catch (_) { /* A free balance failure does not invalidate an answer. */ }
                lastQueryEndedAt = now();
            }
        }
        if (!signal?.aborted) {
            try { await waitForResult(collection, signal); }
            catch (error) { if (signal?.aborted || error?.name === 'AbortError') stopped = true; else throw error; }
        }
        if (signal?.aborted) stopped = true;
        const answered = results.filter(result => result.matched && (!apply || result.applied)).length;
        return { total: questions.length, matched: results.filter(result => result.hit).length, answered, accuracy: questions.length ? answered / questions.length * 100 : 0, results, stopped };
    }

    return {
        read: readQuestions,
        collect: collectQuestions,
        run(document, options) {
            if (running) return running;
            running = execute(document, options).finally(() => { running = null; });
            return running;
        },
    };
}

module.exports = { createQuestionWorkflow, readQuestions, applyAnswer, applyAnswerAsync, collectQuestions };
},

"questions/matcher.js": function (module, exports, require) {
'use strict';

const TYPE_NAMES = ['single', 'multiple', 'fill', 'judge', 'answer'];

function normalizeType(value) {
    const text = String(value ?? '').trim().toLowerCase();
    if (/^[0-4]$/.test(text)) return TYPE_NAMES[Number(text)];
    if (/^[5-7]$/.test(text)) return 'answer';
    if (/^(?:8|9|10)$/.test(text)) return 'fill';
    if (text === '11') return 'matching';
    if (text === '14') return 'cloze';
    if (text === '15') return 'reading';
    if ([...TYPE_NAMES, 'matching', 'cloze', 'reading'].includes(text)) return text;
    if (/连线|匹配题/.test(text)) return 'matching';
    if (/完形填空|完型填空/.test(text)) return 'cloze';
    if (/阅读理解/.test(text)) return 'reading';
    if (/多选|多项/.test(text)) return 'multiple';
    if (/单选|单项/.test(text)) return 'single';
    if (/判断|是非/.test(text)) return 'judge';
    if (/填空/.test(text)) return 'fill';
    if (/简答|问答|论述|计算|名词解释|分析题|主观题/.test(text)) return 'answer';
    return 'unknown';
}

function stripOptionLabel(value) {
    return String(value ?? '').normalize('NFKC').replace(/^\s*[A-Z]\s*[.、:)]\s*/i, '').trim();
}

function normalizeText(value) {
    return stripOptionLabel(value).toLowerCase().replace(/[\s\u200b-\u200d\ufeff]/g, '').replace(/[。?？!！:：;；，,]+$/g, '');
}

function normalizePresentation(value) {
    let text = String(value ?? '');
    if (text.includes('<')) {
        const paired = new Set([...text.matchAll(/<\/(span|p|div|b|strong|em|i|u|font|small|sub|sup)\s*>/gi)].map(match => match[1].toLowerCase()));
        text = text.replace(/<\/?(span|p|div|b|strong|em|i|u|font|small|sub|sup|br)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi, (tag, name) => name.toLowerCase() === 'br' || paired.has(name.toLowerCase()) ? ' ' : tag);
    }
    const entities = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
    text = text.replace(/&(#x[0-9a-f]+|#\d+|nbsp|amp|lt|gt|quot|apos);/gi, (entity, name) => {
        if (!name.startsWith('#')) return entities[name.toLowerCase()];
        const point = /^#x/i.test(name) ? parseInt(name.slice(2), 16) : Number(name.slice(1));
        return Number.isInteger(point) && point >= 0 && point <= 0x10ffff ? String.fromCodePoint(point) : entity;
    });
    // Only equivalent separators between Chinese prose are relaxed. Keep numeric
    // commas, decimal points, Latin expressions and mathematical operators intact.
    return normalizeText(text).replace(/(\p{Script=Han})[,;:、。]+(?=\p{Script=Han})/gu, '$1,');
}

function splitAnswer(value, { allowSingleHash = true } = {}) {
    if (Array.isArray(value)) return value.map(item => String(item).trim()).filter(Boolean);
    const raw = String(value ?? '').trim();
    if (!raw) return [];
    const pattern = allowSingleHash ? /#!#|#{1,3}/ : /#!#|#{2,3}/;
    return raw.split(pattern).map(item => item.trim()).filter(Boolean);
}

function splitFillAnswer(value, expectedCount) {
    if (Array.isArray(value)) return value.map(item => String(item).trim()).filter(Boolean);
    const raw = String(value ?? '').trim();
    if (!raw) return [];
    // 单空填空题禁止按 # 拆分，防止破坏 #include / C# 等正常答案
    if (expectedCount === 1) return [raw];
    for (const pattern of [/#!#|###(?!#)/, /##(?!#)/, /\r?\n/, /(?<!^)#(?!$)/]) {
        const parts = raw.split(pattern).map(item => item.trim()).filter(Boolean);
        if (parts.length === expectedCount) return parts;
    }
    return splitAnswer(raw, { allowSingleHash: false });
}

function booleanValue(value) {
    let key = normalizeText(value);
    const closing = { '(': ')', '[': ']', '【': '】' };
    for (let depth = 0; depth < 2 && key.length > 1 && closing[key[0]] === key.at(-1); depth++) key = normalizeText(key.slice(1, -1));
    if (['对', '正确', '是', '真', 'true', 'yes', 'right', 'correct', '√', '✓', '1', 't', 'ri'].includes(key)) return true;
    if (['错', '错误', '否', '假', 'false', 'no', 'wrong', 'incorrect', '×', '✗', '0', 'f', 'wr'].includes(key)) return false;
    return null;
}

function parseBooleanOption(value) {
    const raw = String(value ?? '').normalize('NFKC').trim();
    const labelled = raw.match(/^([A-Z])([\s\u200b-\u200d\ufeff.、:)]*)(.+)$/iu);
    if (labelled) {
        const text = labelled[3].trim(), truth = booleanValue(text);
        // A whole boolean token can follow a badge without punctuation. Compact
        // numeric or short Latin values (A1, AT) remain ordinary choice bodies.
        const clearBody = labelled[2] || /[\p{Script=Han}√✓×✗]/u.test(text) || /^(?:true|false)$/i.test(text);
        if (clearBody && truth !== null) return { text, truth, letter: labelled[1].toUpperCase() };
    }
    const text = stripOptionLabel(raw), truth = booleanValue(text);
    return truth === null ? null : { text, truth, letter: '' };
}

function normalizeBooleanOptions(question) {
    if (!['single', 'judge'].includes(normalizeType(question.type))) return null;
    const choices = question.choices?.length ? question.choices : (question.options || []).map(text => ({ text }));
    if (choices.length !== 2) return null;
    const parsed = choices.map((choice, index) => {
        const result = parseBooleanOption(choice.text);
        if (!result) return null;
        const label = result.letter || choice.letter || '';
        return { ...result, letter: /^[A-Z]$/i.test(label) ? label.toUpperCase() : String.fromCharCode(65 + index) };
    });
    if (parsed.some(option => !option) || parsed[0].truth === parsed[1].truth || parsed[0].letter === parsed[1].letter) return null;
    return parsed;
}

function isBooleanChoice(question) {
    return normalizeType(question.type) === 'single' && normalizeBooleanOptions(question) !== null;
}

function matchAnswer(question, answer, { answerFormat = 'text' } = {}) {
    const type = normalizeType(question.type);
    const noMatch = reason => ({ matched: false, indices: [], values: [], reason });
    const rawText = Array.isArray(answer) ? answer.map(v => String(v ?? '').trim()).filter(Boolean).join('\n') : String(answer ?? '').trim();
    if (!rawText) return noMatch('empty-answer');

    if (answerFormat === 'letters' && ['fill', 'answer'].includes(type)) return noMatch('unsupported-type');
    if (type === 'fill') {
        const count = question.fields?.length || 0;
        const fillParts = splitFillAnswer(answer, count);
        return count && count === fillParts.length
            ? { matched: true, indices: [], values: fillParts }
            : noMatch('blank-count');
    }
    if (type === 'answer') {
        const count = question.fields?.length || 0;
        if (!count) return noMatch('unavailable-editor');
        const values = count === 1 ? [rawText] : splitFillAnswer(answer, count);
        return values.length === count
            ? { matched: true, indices: [], values }
            : { matched: true, indices: [], values: [rawText, ...Array(Math.max(0, count - 1)).fill('')] };
    }
    if (type === 'matching') {
        const count = question.matchingBoxes?.length || 0;
        if (!count) return noMatch('blank-count');
        const candidates = [
            splitAnswer(answer, { allowSingleHash: false }),
            rawText.split(/[\r\n,;，；、]+/).map(item => item.trim()).filter(Boolean),
            rawText.replace(/\s+/g, '').split(''),
        ];
        const parts = candidates.find(list => list.length === count);
        if (!parts) return noMatch('blank-count');
        return { matched: true, indices: [], values: parts.map(item => item.replace(/^\d+\s*[-:：.]\s*/, '').trim().toUpperCase()) };
    }
    if (type === 'cloze' || type === 'reading') {
        const subs = question.subQuestions || [];
        if (!subs.length) return noMatch('unsupported-type');
        const candidates = [
            splitAnswer(answer, { allowSingleHash: false }),
            rawText.split(/[\r\n,;，；、]+/).map(item => item.trim()).filter(Boolean),
            /^[A-Z]+$/i.test(rawText.replace(/\s+/g, '')) ? rawText.replace(/\s+/g, '').toUpperCase().split('') : [],
        ];
        const parts = candidates.find(list => list.length === subs.length);
        if (!parts) return noMatch('blank-count');
        return { matched: true, indices: [], values: parts };
    }

    let parts = splitAnswer(answer);
    if (!parts.length) return noMatch('empty-answer');
    if (!['single', 'multiple', 'judge'].includes(type)) return noMatch('unsupported-type');
    const booleanOptions = normalizeBooleanOptions(question);
    const options = booleanOptions ? booleanOptions.map(item => item.text) : question.choices?.length ? question.choices.map(item => item.text) : question.options || [];
    const optionLetters = options.map((option, index) => String(booleanOptions?.[index]?.letter || (type === 'judge' && parseBooleanOption(option)?.letter) || question.choices?.[index]?.letter || String.fromCharCode(65 + index)).toUpperCase());
    const letterMatches = letter => optionLetters.flatMap((value, index) => value === letter ? [index] : []);
    if (answerFormat === 'letters') {
        const labels = String(answer ?? '').normalize('NFKC').trim().toUpperCase();
        if (!/^[A-Z](?:[A-Z]|[\s,，、;；]+[A-Z])*$/.test(labels)) return noMatch('unmatched-option');
        const letters = [...new Set(labels.replace(/[\s,，、;；]/g, '').split(''))];
        if (type !== 'multiple' && letters.length !== 1) return noMatch('answer-count');
        const indices = [];
        for (const letter of letters) {
            const matches = letterMatches(letter);
            if (matches.length !== 1) return noMatch(matches.length ? 'ambiguous-option' : 'unmatched-option');
            indices.push(matches[0]);
        }
        return { matched: true, indices, values: [] };
    }
    const keys = options.map(normalizeText);
    const presentationKeys = options.map(normalizePresentation);
    const judge = type === 'judge' || Boolean(booleanOptions);
    const optionMatches = part => {
        const truth = judge ? parseBooleanOption(part)?.truth ?? parseBooleanOption(normalizePresentation(part))?.truth ?? null : null;
        if (truth !== null) return options.flatMap((option, index) => booleanValue(option) === truth ? [index] : []);
        const key = normalizeText(part);
        const exact = keys.flatMap((value, index) => value === key ? [index] : []);
        if (exact.length) return exact;
        const presentation = normalizePresentation(part);
        return presentation ? presentationKeys.flatMap((value, index) => value === presentation ? [index] : []) : [];
    };
    // A complete option can itself contain '#', commas or letter sequences.
    // Resolve the whole body before interpreting it as several answer parts.
    if (typeof answer === 'string') {
        const whole = optionMatches(answer);
        if (whole.length === 1) return { matched: true, indices: whole, values: [] };
        if (whole.length > 1) return noMatch('ambiguous-option');
    }
    if (type === 'multiple' && parts.length === 1) {
        const labels = parts[0].normalize('NFKC').trim();
        if (/^[A-Z]{2,}$/i.test(labels)) parts = labels.split('');
        else if (/^[A-Z](?:[\s,，、;；]+[A-Z])+$/i.test(labels)) parts = labels.split(/[\s,，、;；]+/);
    }
    if (type !== 'multiple' && parts.length !== 1) return noMatch('answer-count');
    const indices = [];
    for (const part of parts) {
        const matches = optionMatches(part);
        let index;
        if (matches.length === 1) index = matches[0];
        else if (matches.length > 1) return noMatch('ambiguous-option');
        else if (/^[A-Z][.、:)]?$/i.test(part.trim())) {
            const labels = letterMatches(part.trim()[0].toUpperCase());
            if (labels.length !== 1) return noMatch(labels.length ? 'ambiguous-option' : 'unmatched-option');
            index = labels[0];
        }
        if (index === undefined || index < 0 || index >= options.length) return noMatch('unmatched-option');
        if (!indices.includes(index)) indices.push(index);
    }
    return { matched: true, indices, values: [] };
}

module.exports = { matchAnswer, normalizeText, normalizeType, splitAnswer, splitFillAnswer, stripOptionLabel, booleanValue, isBooleanChoice, normalizeBooleanOptions };
},

"questions/navigation.js": function (module, exports, require) {
'use strict';

function questionFingerprint(questions) {
    return JSON.stringify(questions.map(question => ({
        id: question.id,
        heading: question.element?.querySelector('.mark_name,.Py-m1-title,h3')?.textContent?.replace(/\s+/g, ' ').trim() || '',
        title: question.title,
        type: question.type,
        options: question.options,
        blanks: question.fields?.length || 0,
    })));
}

function nextQuestionButton(document) {
    return Array.from(document.querySelectorAll('button,a,input[type="button"],input[type="submit"],[role="button"],[onclick]')).find(element => {
        const text = (element.textContent || element.value || element.getAttribute('aria-label') || '').replace(/\s+/g, '');
        if (!/^(?:下一题|下一个)[>›»→]?$/.test(text)) return false;
        if (element.disabled || element.getAttribute('aria-disabled') === 'true' || element.closest('[hidden],[aria-hidden="true"]')) return false;
        if (!element.getClientRects().length) return false;
        const style = document.defaultView?.getComputedStyle(element);
        return style?.display !== 'none' && style?.visibility !== 'hidden';
    });
}

function waitForChangedQuestions(workflow, document, previous, { signal, timeoutMs, settleMs }) {
    return new Promise(resolve => {
        const window = document.defaultView;
        let settled = false;
        let candidate = '';
        let settleTimer;
        let timeout;
        let observer;
        function finish(value) {
            if (settled) return;
            settled = true;
            clearTimeout(timeout); clearTimeout(settleTimer);
            observer?.disconnect();
            signal?.removeEventListener('abort', abort);
            resolve(value);
        }
        function abort() { finish(null); }
        function check() {
            if (signal?.aborted) return abort();
            const questions = workflow.read(document);
            const ready = questions.length && questions.every(question => question.type === 'fill' ? question.fields?.length : question.choices?.length);
            const fingerprint = questionFingerprint(questions);
            if (!ready || fingerprint === previous) {
                candidate = ''; clearTimeout(settleTimer); return;
            }
            if (fingerprint === candidate) return;
            candidate = fingerprint;
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
                const current = workflow.read(document);
                if (questionFingerprint(current) === candidate) finish(current);
                else check();
            }, settleMs);
        }
        signal?.addEventListener('abort', abort, { once: true });
        if (window?.MutationObserver) {
            observer = new window.MutationObserver(check);
            observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true });
        }
        timeout = setTimeout(() => finish(null), timeoutMs);
        check();
    });
}

async function runQuestionPages(workflow, document, { signal, useAi, onPage, waitIfPaused, continueOnMiss = true, autoNext = () => true, timeoutMs = 5000, settleMs = 100, maxPages = 200 } = {}) {
    const combined = { total: 0, matched: 0, answered: 0, accuracy: 0, results: [], stopped: false, pages: 0 };
    const seen = new Set();
    const persistKey = (() => {
        try { const u = new URL(document.URL); return 'yixueExamProgress:' + u.origin + u.pathname; }
        catch (_) { return ''; }
    })();
    const saveProgress = () => {
        try {
            if (persistKey && document.defaultView?.sessionStorage) {
                document.defaultView.sessionStorage.setItem(persistKey, JSON.stringify({ total: combined.total, matched: combined.matched, answered: combined.answered, pages: combined.pages, updatedAt: Date.now() }));
            }
        } catch (_) {}
    };
    for (let index = 0; index < maxPages; index++) {
        if (signal?.aborted) { combined.stopped = true; break; }
        let questions = workflow.read(document);
        if (!questions.length && index === 0) {
            questions = await waitForChangedQuestions(workflow, document, questionFingerprint([]), { signal, timeoutMs, settleMs });
            if (!questions || signal?.aborted) { combined.stopped = true; break; }
        }
        const fingerprint = questionFingerprint(questions);
        if (!questions.length || seen.has(fingerprint)) break;
        seen.add(fingerprint);
        const result = await workflow.run(document, { signal, useAi, apply: true });
        combined.total += result.total;
        combined.matched += result.matched || 0;
        combined.answered += result.answered;
        combined.results.push(...result.results);
        combined.pages++;
        combined.accuracy = combined.total ? combined.answered / combined.total * 100 : 0;
        combined.stopped = Boolean(result.stopped || signal?.aborted);
        saveProgress();
        onPage?.(combined);
        const allowNext = typeof autoNext === 'function' ? autoNext() !== false : autoNext !== false;
        const complete = result.total > 0 && result.answered === result.total && result.results.length === result.total && result.results.every(item => item.matched && item.applied);
        if (combined.stopped || !allowNext || (!continueOnMiss && !complete)) break;
        try { await waitIfPaused?.(signal); }
        catch (error) {
            if (signal?.aborted || error?.name === 'AbortError') { combined.stopped = true; break; }
            throw error;
        }
        if (signal?.aborted) { combined.stopped = true; break; }
        const next = nextQuestionButton(document);
        if (!next) break;
        if (index + 1 >= maxPages) { combined.stopped = true; break; }
        next.click();
        const changed = await waitForChangedQuestions(workflow, document, fingerprint, { signal, timeoutMs, settleMs });
        if (!changed || signal?.aborted) { combined.stopped = true; break; }
        if (seen.has(questionFingerprint(changed))) { combined.stopped = true; break; }
    }
    return combined;
}

module.exports = { runQuestionPages, questionFingerprint, nextQuestionButton };
},

"questions/reader.js": function (module, exports, require) {
'use strict';

const { normalizeType, stripOptionLabel, isBooleanChoice, booleanValue, normalizeBooleanOptions } = require('./matcher.js');
const { readCollectedAnswer, hasReviewEvidence } = require('./collection-answer.js');
const { decodeFontCopy } = require('./font-codec.js');

const ROOT_SELECTOR = '.TiMu, .noSplitBx, .Py-mian1, .questionLi, [data-question-id], .question-item';
const TITLE_SELECTOR = '.fontLabel, .Zy_TItle, .mark_name, .Py-m1-title, .question-title, .question-stem, .stem';
const OMIT_SELECTOR = 'script,style,noscript,input,textarea,select,button,[hidden],.answer,.analysis,.answer-analysis,.Py_answer,.mark_answer,.rightAnswer,.correctAnswer,.right-answer,.correct-answer,.grading-result,.mark_btn,.markBtn,.signBtn,.mark_sign,.sign_btn,.question-mark,.mark_flag,.mark_icon,.markTip';
function isHiddenNoise(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node.matches(OMIT_SELECTOR)) return true;
    if (node.getAttribute('aria-hidden') === 'true') {
        // 超星新版题目常在外层选项容器 ul.Zy_ulTop 上标记 aria-hidden="true"，不得因此丢弃选项与图片/公式
        if (node.matches('ul.Zy_ulTop,.Zy_ulTop,.mark_letter') || node.querySelector('li[qid],.after,.optionCon,.option-content,input[type="radio"],input[type="checkbox"]')) return false;
        return true;
    }
    return false;
}
function isInsideOmitted(element, stopAt = null) {
    for (let cursor = element; cursor && cursor.nodeType === 1 && cursor !== stopAt; cursor = cursor.parentElement) {
        if (isHiddenNoise(cursor)) return true;
    }
    return false;
}
// DOM profiles read the rendered question content.
const ZH_PROFILES = [
    { root: '.question-area-content', type: 'div.flex.items-center.mb-\\[16px\\],[class*="question-type"],[class*="mb-[16px]"]', title: '.text-mainText.font-medium,[class*="question"][class*="title"]', options: 'label.user-select.group,label[class*="user-select"],label.group,[role="radio"],[role="checkbox"]' },
    { root: '.questionBox', type: '.questionTit', title: '.questionContent', options: '.optionUl label' },
    { root: '.questionContent', type: '.questionName', title: '.questionName .centent-pre', options: '.radio-view li.clearfix,.checkbox-views label.el-checkbox' },
    { root: '.exam-item', type: '.quest-type', title: '.quest-title .option-name', options: 'label' },
    { root: '.subject_node', exercise: true, options: '.node_detail' },
    { root: '#playTopic-dialog .topic', exercise: true, options: '.topic-item,.radio ul > li,[role="radio"],[role="checkbox"]' },
];

function questionTypeIds(element) {
    return new Set(Array.from(element.querySelectorAll('[name^="answertype"],input[id^="answertype"]'))
        .map(input => (input.name || input.id || '').replace(/^answertype/, '')).filter(Boolean));
}

function questionRoots(document) {
    const ignored = 'script,style,template,[hidden],[aria-hidden="true"],#yixue-ui-root,.analysis,.answer-analysis,.Py_answer,.mark_answer,.rightAnswer,.correctAnswer,.answerBg,.optionCon,.option-content,.answer-item,.question-option,.selectBox,.answer_p,.answerList,.stem_answer,li[qid]';
    const usable = node => node && !node.closest(ignored);
    let candidates = Array.from(document.querySelectorAll(ROOT_SELECTOR + ',' + ZH_PROFILES.map(profile => profile.root).join(',')))
        .filter(element => usable(element) && (element.matches(ROOT_SELECTOR) || profileFor(element)));
    if (!candidates.length) {
        candidates = Array.from(document.querySelectorAll('[name^="answertype"],input[id^="answertype"]'))
            .map(input => input.closest('li,section,fieldset') || input.parentElement).filter(usable);
    }
    let titles = Array.from(document.querySelectorAll(TITLE_SELECTOR)).filter(usable);
    for (const candidate of candidates) {
        const profile = profileFor(candidate);
        if (profile?.exercise) titles.push(candidate);
        else if (profile) titles.push(...Array.from(candidate.querySelectorAll(profile.title)).filter(usable));
        else if (!titles.some(title => candidate.contains(title))) titles.push(...Array.from(candidate.querySelectorAll('h3')).filter(usable));
    }
    titles = [...new Set(titles)];
    titles = titles.filter(title => !titles.some(other => other !== title && title.contains(other)));
    const counts = new Map(), known = new Set(candidates);
    for (const title of titles) for (let node = title; node; node = node.parentElement) counts.set(node, (counts.get(node) || 0) + 1);
    const hasContent = node => {
        const profile = profileFor(node);
        return Boolean((profile && node.querySelector(profile.options)) || node.matches('.questionLi') ||
            node.querySelector('input[type="radio"],input[type="checkbox"],textarea,input[type="text"],[contenteditable="true"],.edui-editor,.judgeoption,.answerBg,.answer-item,.question-option,.selectBox,.answer_p,.answerList li,.stem_answer,li[qid],.mark_answer,.Py_answer'));
    };
    const identified = node => node.tagName !== 'FORM' && (node.dataset.questionId ||
        (node.matches('.questionLi') && (node.getAttribute('data') || node.querySelector('.questionId')?.value)) || questionTypeIds(node).size === 1);
    const roots = titles.map(title => {
        const ancestors = [];
        let region = title;
        for (let node = title; node && node !== document.body && node !== document.documentElement && counts.get(node) === 1; node = node.parentElement) {
            region = node;
            if (known.has(node)) ancestors.push(node);
        }
        return ancestors.find(node => hasContent(node) && identified(node)) || ancestors.find(hasContent) ||
            (hasContent(region) ? region : ancestors[0] || null);
    });
    return [...new Set(roots)].filter(root => root && questionTypeIds(root).size <= 1);
}

function profileFor(element) {
    return ZH_PROFILES.find(profile => element.matches(profile.root) && (profile.exercise || element.querySelector(profile.title))) || null;
}

function exerciseStem(element, profile) {
    const copy = element.cloneNode(true);
    copy.querySelectorAll(profile.options + ',ul,ol,.el-pager,.pagination,button,input,textarea,select,.answer,.analysis,.answer-analysis').forEach(node => node.remove());
    return copy;
}

function formulaText(element) {
    return element.getAttribute('data-latex') || element.getAttribute('data-formula') || element.getAttribute('alttext') ||
        element.querySelector?.('annotation[encoding="application/x-tex"]')?.textContent || '';
}

function resourceUrl(element) {
    try {
        const raw = element.getAttribute('data-src') || element.getAttribute('_src') || element.getAttribute('src') || element.querySelector('source')?.getAttribute('src');
        if (!raw) return '';
        const url = new URL(raw, element.ownerDocument.baseURI);
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return '';
        for (const key of [...url.searchParams.keys()]) if (/token|auth|cookie|session|password/i.test(key)) url.searchParams.delete(key);
        return url.href;
    } catch (_) { return ''; }
}

function visibleText(element, { excludeMarkers = false } = {}) {
    if (!element) return '';
    const copy = element.cloneNode(true);
    decodeFontCopy(element, copy, { ignoreNode: isHiddenNoise });
    copy.querySelectorAll(OMIT_SELECTOR + ',[aria-hidden="true"]').forEach(node => { if (isHiddenNoise(node)) node.remove(); });
    if (excludeMarkers) copy.querySelectorAll('.num_option,.num_option_dx,.addMultipleChoice,.option-label,.option-letter,.option_num,.optionNum,em[id-param]').forEach(marker => {
        const label = (marker.textContent || '').normalize('NFKC').trim();
        if (!/^[A-Z][.、:)]?$/i.test(label)) return;
        if (marker.matches('em[id-param]') && marker.getAttribute('id-param').toUpperCase() !== label[0].toUpperCase()) return;
        marker.remove();
    });
    copy.querySelectorAll('[data-latex],[data-formula],math').forEach(node => {
        const formula = formulaText(node);
        if (formula) node.textContent = ' ' + formula + ' ';
    });
    copy.querySelectorAll('img,audio,iframe,.audioReader').forEach(node => {
        const text = formulaText(node) || [node.getAttribute('alt'), resourceUrl(node).replace(/^https?:\/\//, '')].filter(Boolean).join(' ') || '[媒体]';
        node.replaceWith(copy.ownerDocument.createTextNode(' ' + text + ' '));
    });
    copy.querySelectorAll('br').forEach(node => node.replaceWith(copy.ownerDocument.createTextNode(' ')));
    return (copy.textContent || '').replace(/\s+/g, ' ').trim();
}

function hasEncryptedFont(element) {
    if (!element) return false;
    const copy = element.cloneNode(true);
    return decodeFontCopy(element, copy, { ignoreNode: isHiddenNoise });
}

function cleanTitle(value) {
    return String(value || '')
        .replace(/^\s*(?:⚑\s*)?(?:已)?标记\s+/u, '')
        .replace(/^\s*(?:第\s*[\d一二三四五六七八九十百零〇]+\s*题\s*[:：.、]?|[（(【[]?\s*[\d一二三四五六七八九十百零〇]+\s*[）)】\].、．:：])\s*/, '')
        .replace(/^\s*[（(【[]\s*(?:单选题?|多选题?|判断题?|填空题?|简答题?|名词解释|论述题?|计算题?|连线题?|完形填空|阅读理解)\s*[,，、]?\s*(?:\d+(?:\.\d+)?\s*(?:分|points?))?\s*[）)】\]]\s*/i, '')
        .replace(/^\s*(?:⚑\s*)?(?:已)?标记\s+/u, '')
        .replace(/\s+(?:⚑\s*)?(?:已)?标记\s*$/u, '')
        .trim();
}

function choiceText(element) {
    if (!element) return '';
    const content = element.querySelector('.optionCon,.option-content,.after');
    if (content && !isInsideOmitted(content, element.parentElement)) {
        const body = visibleText(content);
        if (body) return stripOptionLabel(body);
    }
    const text = visibleText(element, { excludeMarkers: true });
    if (text) return stripOptionLabel(text);
    const accessible = element.querySelector('[aria-label],[title],img[alt]');
    return stripOptionLabel(element.getAttribute('aria-label') || element.getAttribute('title') ||
        accessible?.getAttribute('aria-label') || accessible?.getAttribute('title') || accessible?.getAttribute('alt') || '');
}

function optionContainer(input, root) {
    const label = input.closest('label');
    if (label && root.contains(label)) return label;
    if (input.id) {
        const linked = Array.from(root.querySelectorAll('label')).find(item => item.htmlFor === input.id);
        if (linked) return linked;
    }
    const wrapper = input.closest('li,.judgeoption,.answerBg,.answer-item,.question-option,.selectBox,.answer_p');
    return wrapper && root.contains(wrapper) ? wrapper : input.parentElement;
}

function readChoices(root, profile, type) {
    if (profile) {
        if (!['single', 'multiple', 'judge'].includes(type) && !(profile.exercise && type === 'unknown')) return [];
        const candidates = Array.from(root.querySelectorAll(profile.options));
        return candidates.filter(element => !candidates.some(other => other !== element && other.contains(element)))
            .map((element, index) => ({ index, text: choiceText(element), element, input: element.matches('input[type="radio"],input[type="checkbox"]') ? element : element.querySelector('input[type="radio"],input[type="checkbox"]') }))
            .filter(item => item.text);
    }
    if (root.matches('.questionLi')) {
        const id = root.dataset.questionId || root.getAttribute('data') || root.querySelector('.questionId')?.value;
        const markers = id ? Array.from(root.querySelectorAll('[class]')).filter(element => element.classList.contains('choice' + id)) : [];
        if (markers.length) return markers.map((element, index) => ({
            index, text: choiceText(element.nextElementSibling), element, contentElement: element.nextElementSibling, input: null,
        })).filter(item => item.text);
    }
    if (root.matches('.TiMu.newTiMu') && root.querySelector('li[qid]')) {
        return Array.from(root.querySelectorAll('li[qid]')).map((element, index) => {
            const contentElement = element.querySelector('.after,.optionCon,.option-content') || element;
            const marker = element.querySelector('.num_option,.num_option_dx,.addMultipleChoice');
            const letter = (marker?.getAttribute('data') || marker?.textContent || '').trim().toUpperCase();
            return { index, text: choiceText(contentElement), letter, element, contentElement, input: null };
        }).filter(item => item.text);
    }
    if (root.matches('.Py-mian1')) {
        const marker = root.querySelector('[name^="answertype"],input[id^="answertype"]');
        const expectedId = (marker?.name || marker?.id || '').replace(/^answertype/, '').replace(/\D/g, '');
        return Array.from(root.querySelectorAll('li.clearfix[id-param]'))
            .filter(element => !expectedId || element.getAttribute('id-param').replace(/\D/g, '') === expectedId)
            .map((element, index) => {
            const textNode = element.querySelector('.fl.after,.after,.optionCon,.option-content');
            const text = choiceText(textNode || element);
            const letter = element.querySelector('em[id-param]')?.getAttribute('id-param')?.toUpperCase() || String.fromCharCode(65 + index);
            return { index, text, letter, element, input: null };
            }).filter(item => item.text);
    }
    const controls = Array.from(root.querySelectorAll('input[type="radio"],input[type="checkbox"]'));
    if (controls.length) return controls.map((input, index) => {
        const element = optionContainer(input, root);
        let text = choiceText(element);
        if (!text && type === 'judge') {
            const truth = booleanValue(input.value);
            if (truth !== null) text = truth ? '正确' : '错误';
        }
        return { index, text, element, input };
    });
    const candidates = Array.from(root.querySelectorAll('.judgeoption,.answerBg,.answer-item,.question-option,.selectBox,.answer_p,.answerList li,.stem_answer > div,.stem_answer > label,.stem_answer li,ul li'));
    return candidates.filter(item => !candidates.some(other => other !== item && other.contains(item)))
        .map((element, index) => ({ index, text: choiceText(element.querySelector('.optionCon,.option-content') || element), element, input: null }))
        .filter(item => item.text);
}

function readFields(root) {
    const namedEditors = Array.from(root.querySelectorAll('[id^="answerEditor"],[name^="answerEditor"],[data-editor-id]'));
    const editors = namedEditors.length ? namedEditors : Array.from(root.querySelectorAll('.edui-editor'));
    const fields = editors.filter(item => !editors.some(other => other !== item && other.contains(item)))
        .map(element => ({ kind: 'editor', element, id: element.dataset.editorId || (element.name?.startsWith('answerEditor') && element.name) || element.id }));
    const controls = Array.from(root.querySelectorAll('.ProseMirror,.tiptap,textarea,input[type="text"],[contenteditable="true"],.answerInput'));
    for (const element of controls) {
        if (fields.some(field => field.element === element || field.element.contains(element) || element.contains(field.element))) continue;
        if (element.closest('.edui-editor')) continue;
        if (element.type === 'hidden' || element.hidden || element.closest('[hidden],[aria-hidden="true"]')) continue;
        const kind = element.matches('.ProseMirror,.tiptap') ? 'prosemirror'
            : (element.isContentEditable || element.getAttribute('contenteditable') === 'true' || !['INPUT', 'TEXTAREA'].includes(element.tagName)) ? 'contenteditable'
            : 'input';
        fields.push({ kind, element, id: element.id });
    }
    if (!fields.length) {
        for (const iframe of root.querySelectorAll('iframe[id^="ueditor"],iframe[id*="Editor"]')) {
            const id = iframe.id.replace(/_iframe$/, '');
            fields.push({ kind: 'editor', element: iframe, id });
        }
    }
    return fields;
}

function readMatchingBoxes(root) {
    return Array.from(root.querySelectorAll('.line_answer_ct .selectBox, .thirdUlList .dept_select'));
}

function readCompositeSubs(root, type) {
    const selector = type === 'cloze' ? '.filling_answer' : '.reading_answer';
    const blocks = Array.from(root.querySelectorAll(selector));
    return blocks.map(block => {
        const spans = Array.from(block.querySelectorAll('span.saveSingleSelect'));
        return {
            element: block,
            options: spans.map((el, idx) => ({
                index: idx,
                element: el,
                text: visibleText(el),
                letter: (el.getAttribute('data') || el.textContent || String.fromCharCode(65 + idx)).trim().toUpperCase(),
            })),
        };
    }).filter(sub => sub.options.length > 0);
}

function readAssets(root) {
    const assets = [];
    const seen = new Set();
    root.querySelectorAll('img,[data-latex],[data-formula],math').forEach(element => {
        if (isInsideOmitted(element, root.parentElement)) return;
        let asset;
        const formula = formulaText(element).trim();
        if (formula) asset = { kind: 'formula', formula: formula.slice(0, 4000), alt: element.getAttribute('alt') || '' };
        else if (element.tagName === 'IMG') {
            const url = resourceUrl(element);
            if (!url) return;
            asset = { kind: 'image', url, alt: element.getAttribute('alt') || '' };
        }
        if (!asset) return;
        const key = JSON.stringify(asset);
        if (!seen.has(key)) { assets.push(asset); seen.add(key); }
    });
    return assets;
}

function readQuestions(document) {
    if (!document?.querySelectorAll) return [];
    const roots = questionRoots(document);
    return roots.map((element, index) => {
        const profile = profileFor(element);
        const titleNode = profile?.exercise ? exerciseStem(element, profile) : (profile && element.querySelector(profile.title)) || element.querySelector('.fontLabel') || element.querySelector(TITLE_SELECTOR) || element.querySelector('h3');
        const legacyId = element.dataset.questionId || element.getAttribute('data') || element.querySelector('.questionId')?.value;
        const typeInput = element.querySelector('[name^="answertype"],input[id^="answertype"]') ||
            (legacyId && Array.from(document.querySelectorAll('input[name]')).find(input => input.name === 'type' + legacyId));
        const titleText = visibleText(titleNode);
        const typeText = (profile?.type && visibleText(element.querySelector(profile.type))) || typeInput?.value || element.dataset.type || element.querySelector('li[qtype]')?.getAttribute('qtype') || visibleText(element.querySelector('.type_tit'));
        let type = normalizeType(typeText);
        if (type === 'unknown') type = normalizeType(titleText);
        const matchingBoxes = readMatchingBoxes(element);
        if (type === 'unknown' && matchingBoxes.length) type = 'matching';
        const subQuestions = ['cloze', 'reading'].includes(type) ? readCompositeSubs(element, type)
            : element.querySelector('.filling_answer span.saveSingleSelect') ? (type = 'cloze', readCompositeSubs(element, 'cloze'))
            : element.querySelector('.reading_answer span.saveSingleSelect') ? (type = 'reading', readCompositeSubs(element, 'reading'))
            : [];
        const choices = ['matching', 'cloze', 'reading'].includes(type) ? [] : readChoices(element, profile, type);
        const fields = readFields(element);
        if (type === 'unknown' && choices.length) {
            if (element.querySelector('input[type="checkbox"],[role="checkbox"]')) type = 'multiple';
            else if (!profile?.exercise || element.querySelector('input[type="radio"],[role="radio"],.radio')) type = 'single';
        }
        if (type === 'unknown' && fields.length) type = 'fill';
        const booleanOptions = normalizeBooleanOptions({ type, choices });
        if (booleanOptions) choices.forEach((choice, index) => {
            choice.text = booleanOptions[index].text;
            choice.letter = booleanOptions[index].letter;
        });
        const assets = [];
        const assetKeys = new Set();
        const containers = [titleNode, ...choices.map(choice => choice.contentElement || choice.element)].filter(Boolean);
        const encryptedFont = containers.some(hasEncryptedFont);
        for (const container of containers) {
            for (const asset of readAssets(container)) {
                const key = JSON.stringify(asset);
                if (!assetKeys.has(key)) { assets.push(asset); assetKeys.add(key); }
            }
        }
        const title = cleanTitle(titleText);
        if (profile?.exercise && (!title || !['single', 'multiple', 'judge'].includes(type) || !choices.length || /^(?:单选题?|多选题?|判断题?|是非题?|填空题?)$/.test(title))) return null;
        const suffix = (typeInput?.name || typeInput?.id)?.replace(/^(?:answertype|type)/, '') || legacyId || element.id || String(index + 1);
        const host = (element.matches('.Py-mian1') || (element.matches('.TiMu.newTiMu') && element.querySelector('li[qid]'))) ? {
            kind: element.matches('.Py-mian1') ? 'mobile-chapter' : 'modern-chapter',
            answerInput: Array.from(element.querySelectorAll('input[type="hidden"]')).find(input => {
                const key = input.name || input.id;
                return /^answer(?!type)/.test(key) && key.replace(/^answer/, '').replace(/\D/g, '') === suffix.replace(/\D/g, '');
            }) || null,
        } : null;
        const nativeId = (typeInput?.name || typeInput?.id)?.replace(/^(?:answertype|type)/, '') || legacyId || '';
        const options = type === 'matching'
            ? Array.from(element.querySelectorAll('.line_answer_ct .firstUlList li, .line_answer_ct .secondUlList li')).map(li => visibleText(li)).filter(Boolean)
            : choices.map(item => item.text);
        return { id: suffix, nativeId, title, type, options, choices, fields, matchingBoxes, subQuestions, element, assets, host, encryptedFont };
    }).filter(question => question?.title);
}

function collectQuestions(document) {
    const seen = new Set();
    return readQuestions(document).flatMap(question => {
        if (question.encryptedFont) return [];
        const answer = readCollectedAnswer(question);
        if (!answer && !questionsReady([question])) return [];
        const item = { title: question.title, options: question.options.slice(), type: isBooleanChoice(question) ? 'judge' : question.type };
        if (question.assets.length) item.assets = question.assets;
        if (answer) Object.assign(item, answer);
        const key = JSON.stringify(item);
        if (seen.has(key)) return [];
        seen.add(key);
        return [item];
    });
}

function isReviewDocument(document) {
    const questions = readQuestions(document);
    return questions.length > 0 && questions.every(hasReviewEvidence);
}

function questionsReady(questions) {
    return questions.length > 0 && questions.every(question => question.type === 'fill' ? question.fields.length > 0 : ['single', 'multiple', 'judge'].includes(question.type) ? question.choices.length > 0 : true);
}

function waitForQuestions(document, { signal, timeoutMs = 10000, settleMs = 150, requireDecoded = false } = {}) {
    return new Promise((resolve, reject) => {
        const window = document.defaultView;
        let observer, timer, settleTimer, fingerprint = '', finished = false;
        const finish = (error, questions) => {
            if (finished) return;
            finished = true; clearTimeout(timer); clearTimeout(settleTimer); observer?.disconnect();
            signal?.removeEventListener('abort', abort);
            error ? reject(error) : resolve(questions);
        };
        const abort = () => finish(Object.assign(new Error('题目读取已取消'), { name: 'AbortError' }));
        const check = () => {
            const questions = readQuestions(document);
            const ready = questionsReady(questions) && (!requireDecoded || questions.every(question => !question.encryptedFont));
            const next = ready ? JSON.stringify(questions.map(question => [question.id, question.title, question.options, question.fields.length])) : '';
            if (next === fingerprint) return;
            fingerprint = next; clearTimeout(settleTimer);
            if (next) settleTimer = setTimeout(() => { const current = readQuestions(document); if (questionsReady(current) && (!requireDecoded || current.every(question => !question.encryptedFont))) finish(null, current); else check(); }, settleMs);
        };
        if (signal?.aborted) { abort(); return; }
        signal?.addEventListener('abort', abort, { once: true });
        observer = new window.MutationObserver(check);
        observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true });
        timer = setTimeout(() => finish(new Error('未识别到可作答题目，页面可能未加载完成、已提交或需要重新登录，请在学习通核对。')), timeoutMs);
        check();
    });
}

module.exports = { readQuestions, collectQuestions, isReviewDocument, visibleText, cleanTitle, waitForQuestions, questionsReady };
},

"questions/writer.js": function (module, exports, require) {
'use strict';

const { matchAnswer, normalizeType, normalizeText, booleanValue, normalizeBooleanOptions } = require('./matcher.js');
const { unwrapWindow } = require('../core/primitives.js');

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}

function setNativeValue(element, value) {
    const view = element.ownerDocument?.defaultView;
    const proto = element.tagName === 'TEXTAREA' ? view?.HTMLTextAreaElement?.prototype : view?.HTMLInputElement?.prototype;
    const setter = proto && Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (typeof setter === 'function') setter.call(element, value);
    else element.value = value;
}

function emitChanges(element) {
    const view = element.ownerDocument?.defaultView;
    const EventClass = view?.Event;
    if (!EventClass) return;
    element.dispatchEvent(new EventClass('input', { bubbles: true }));
    element.dispatchEvent(new EventClass('change', { bubbles: true }));
    element.dispatchEvent(new EventClass('blur', { bubbles: true }));
}

function isSelected(choice) {
    if (choice.input) return choice.input.checked;
    const element = choice.element;
    return element.getAttribute('aria-checked') === 'true' ||
        element.matches('.check_answer,.check_answer_dx,.checked,.selected,.on,.cur,.is-checked') ||
        Boolean(element.querySelector('.check_answer,.check_answer_dx,.checked,.selected,.is-checked,[aria-checked="true"]'));
}

function prepareFill(field, value, host) {
    const element = field.element;
    if (!element || element.disabled || element.readOnly) return null;
    if (field.kind === 'editor') {
        const editor = field.id && host?.UE?.getEditor?.(field.id);
        if (typeof editor?.setContent === 'function') return () => editor.setContent(escapeHtml(value).replace(/\r?\n/g, '<br>'));
        return null;
    }
    if (field.kind === 'prosemirror') {
        return () => {
            const doc = element.ownerDocument;
            element.replaceChildren(...String(value).split(/\r?\n/).map(line => {
                const p = doc.createElement('p');
                p.textContent = line;
                return p;
            }));
            emitChanges(element);
        };
    }
    if (field.kind === 'contenteditable') return () => { element.textContent = value; emitChanges(element); };
    return () => { setNativeValue(element, value); emitChanges(element); };
}

function fillMatching(question, values) {
    const boxes = question.matchingBoxes || [];
    if (!boxes.length || boxes.length !== values.length) return false;
    let filled = 0;
    boxes.forEach((box, index) => {
        const target = String(values[index] || '').trim().toUpperCase();
        if (!target) return;
        const item = Array.from(box.querySelectorAll('li[data]')).find(node => String(node.getAttribute('data') || '').trim().toUpperCase() === target);
        const link = item?.querySelector('a') || item;
        if (link) { link.click(); filled++; return; }
        const opt = Array.from(box.querySelectorAll('option[value]')).find(node => String(node.getAttribute('value') || '').trim().toUpperCase() === target);
        if (opt) {
            box.querySelector('option[selected]')?.removeAttribute('selected');
            opt.setAttribute('selected', '');
            if (box.tagName === 'SELECT') { box.value = opt.value; emitChanges(box); }
            const chosenLabel = box.parentElement?.querySelector('.chosen-single span');
            if (chosenLabel) chosenLabel.textContent = opt.textContent || target;
            filled++;
        }
    });
    return filled === boxes.length;
}

function fillComposite(question, values) {
    const subs = question.subQuestions || [];
    if (!subs.length || subs.length !== values.length) return false;
    let filled = 0;
    subs.forEach((sub, index) => {
        const raw = String(values[index] || '').trim();
        const upper = raw.toUpperCase();
        const key = normalizeText(raw);
        const hit = sub.options.find(opt => opt.letter === upper || (key && normalizeText(opt.text) === key));
        if (hit) { hit.element.click(); filled++; }
    });
    return filled === subs.length;
}

function confirmModernHost(question, match, choices, booleanOptions) {
    if (question.host?.kind !== 'modern-chapter') return true;
    const expected = match.indices.map(index => choices[index].letter).sort().join('');
    const actual = question.host.answerInput?.value?.replace(/[\s,，、]/g, '').toUpperCase().split('').sort().join('');
    const actualValue = question.host.answerInput?.value;
    const truth = booleanOptions?.[match.indices[0]]?.truth;
    const nativeJudgment = normalizeType(question.type) === 'judge' && truth !== undefined && booleanValue(actualValue) === truth;
    return nativeJudgment || (Boolean(expected) && expected === actual);
}

function applyCore(question, answer, { unsafeWindow, answerFormat = 'text' } = {}) {
    const match = matchAnswer(question, answer, { answerFormat });
    if (!match.matched) return { done: true, result: { ...match, applied: false } };
    const host = unwrapWindow(unsafeWindow || question.element?.ownerDocument?.defaultView);
    const type = normalizeType(question.type);
    try {
        if (type === 'fill' || type === 'answer') {
            const writes = question.fields.map((field, index) => prepareFill(field, match.values[index] ?? '', host));
            if (writes.some(write => !write)) return { done: true, result: { ...match, applied: false, reason: 'unavailable-editor' } };
            writes.forEach(write => write());
            if (question.nativeId && typeof host?.syncAnswer === 'function') host.syncAnswer(question.nativeId, type === 'answer' ? '4' : '2');
            return { done: true, result: { ...match, applied: true } };
        }
        if (type === 'matching') {
            return { done: true, result: { ...match, applied: fillMatching(question, match.values), reason: 'host-write-failed' } };
        }
        if (type === 'cloze' || type === 'reading') {
            return { done: true, result: { ...match, applied: fillComposite(question, match.values), reason: 'host-write-failed' } };
        }
        const choices = question.choices || [];
        const booleanOptions = normalizeBooleanOptions(question);
        const chosen = new Set(match.indices);
        const multiple = type === 'multiple';
        const cannotChange = choice => choice.input?.disabled || choice.element.getAttribute('aria-disabled') === 'true';
        if (match.indices.some(index => !choices[index]?.element) || choices.some((choice, index) => {
            const change = chosen.has(index) ? !isSelected(choice) : multiple && isSelected(choice);
            return change && cannotChange(choice);
        })) {
            return { done: true, result: { ...match, applied: false, reason: 'unavailable-option' } };
        }
        if (question.host?.kind === 'mobile-chapter') {
            if (!question.host.answerInput) return { done: true, result: { ...match, applied: false, reason: 'unavailable-host-answer' } };
            let value = match.indices.map(index => choices[index].letter || String.fromCharCode(65 + index)).sort().join('');
            let judgment = null;
            if (type === 'judge') {
                const truth = booleanValue(booleanOptions?.[match.indices[0]]?.text || choices[match.indices[0]].text);
                if (truth === null) return { done: true, result: { ...match, applied: false, reason: 'unmatched-judgment' } };
                judgment = truth;
                value = String(truth);
            }
            setNativeValue(question.host.answerInput, value);
            choices.forEach((choice, index) => choice.element.classList.toggle('cur', chosen.has(index)));
            emitChanges(question.host.answerInput);
            const stored = question.host.answerInput.value;
            if ((judgment === null ? stored !== value : booleanValue(stored) !== judgment) || choices.some((choice, index) => isSelected(choice) !== chosen.has(index))) {
                return { done: true, result: { ...match, applied: false, reason: 'host-selection-unconfirmed' } };
            }
            return { done: true, result: { ...match, applied: true } };
        }
        choices.forEach((choice, index) => {
            const selected = isSelected(choice);
            const desired = chosen.has(index);
            if ((desired && !selected) || (multiple && selected && !desired)) (choice.input || choice.element).click();
        });
        const verify = () => !choices.some((choice, index) => isSelected(choice) !== chosen.has(index))
            && confirmModernHost(question, match, choices, booleanOptions);
        if (verify()) return { done: true, result: { ...match, applied: true } };
        return { done: false, match, verify };
    } catch (_) {
        return { done: true, result: { ...match, applied: false, reason: 'host-write-failed' } };
    }
}

function applyAnswer(question, answer, options = {}) {
    const step = applyCore(question, answer, options);
    if (step.done) return step.result;
    return { ...step.match, applied: false, reason: 'host-selection-unconfirmed' };
}

async function applyAnswerAsync(question, answer, options = {}) {
    const step = applyCore(question, answer, options);
    if (step.done) return step.result;
    // Vue / 智慧树等异步组件在点击后需等待微任务或下一帧才更新 .is-checked / aria-checked
    for (const waitMs of [0, 30, 60, 80]) {
        await new Promise(resolve => setTimeout(resolve, waitMs));
        try { if (step.verify()) return { ...step.match, applied: true }; } catch (_) {}
    }
    return { ...step.match, applied: false, reason: 'host-selection-unconfirmed' };
}

module.exports = { applyAnswer, applyAnswerAsync, escapeHtml };
},

"tasks/discovery.js": function (module, exports, require) {
'use strict';

async function discoverEngineChapters(env) {
    const chapters = [], topics = new Set();
    try {
        const active = await env.requestJSON('https://mobilelearn.chaoxing.com/v2/apis/active/getData', { DB_STRATEGY: 'DEFAULT', courseId: env.context.courseId, classId: env.context.classId });
        if (!Array.isArray(active.data)) throw new Error('任务引擎活动格式无效');
        for (const activity of active.data) {
            try {
                if (!activity?.id) continue;
                const destination = await env.requestResponse('https://task.chaoxing.com/api/v1/middlePageApi/jumpStudyPlanList', { taskId: activity.id, moocClassId: env.context.classId }, 'HEAD');
                const userId = new URL(destination.finalUrl).searchParams.get('encryTaskUserId');
                if (!userId) throw new Error('任务引擎跳转缺少用户标识');
                const standard = await env.requestJSON('https://task.chaoxing.com/userStudyPlan/getUserStandard', { encryTaskUserId: userId });
                const plans = standard.data?.userTaskQualifyDTO?.planUserBOList;
                if (!Array.isArray(plans)) throw new Error('任务引擎计划格式无效');
                for (const item of plans) {
                    const plan = item?.plan;
                    if (Number(plan?.planType) !== 1 || Number(item.finish) !== 0 || !plan.externalDataId || topics.has(String(plan.externalDataId))) continue;
                    topics.add(String(plan.externalDataId));
                    try {
                        const destination = await env.requestResponse('https://mooc2-ans.chaoxing.com/mooc2-ans/coursetopic/topicdetailsmiddle', { taskEngine: true, courseid: env.context.courseId, clazzid: env.context.classId, cpi: env.context.cpi, topicid: plan.externalDataId, ut: 's' });
                        const chapterId = new URL(destination.finalUrl).searchParams.get('chapterId');
                        if (!chapterId) throw new Error('任务引擎跳转缺少章节 ID');
                        chapters.push({ id: chapterId, name: '任务引擎章节 ' + chapterId, remaining: 1 });
                    } catch (error) { env.checkSignal(); env.log('任务引擎章节读取失败：' + error.message, 'warning'); }
                }
            } catch (error) { env.checkSignal(); env.log('任务引擎计划读取失败：' + error.message, 'warning'); }
        }
    } catch (error) { env.checkSignal(); env.log('任务引擎读取失败，继续常规目录：' + error.message, 'warning'); }
    return chapters;
}

async function discoverNonJobChapters(env) {
    const chapters = [], excluded = new Set(['已完成', '待批阅', '已保存']);
    const statistics = new URL(env.context.origin);
    statistics.hostname = statistics.hostname.replace(/^mooc(?:1(?:-\d+|-api)?|2-ans)?\./, 'stat2-ans.');
    statistics.pathname = '/stat2/chapter-exam/s/tests/data';
    for (let page = 1; page <= 100; page++) {
        try {
            const response = await env.requestJSON(statistics.href, { courseid: env.context.courseId, clazzid: env.context.classId, ut: 's', pageSize: 200, page });
            const results = response.data?.results;
            if (!Array.isArray(results)) throw new Error('非任务章节统计格式无效');
            if (!results.length) break;
            for (const result of results) {
                if (result?.isNonJob === true && result.chapterId && !excluded.has(result.statusStr)) {
                    chapters.push({ id: String(result.chapterId), name: '非任务章节 ' + result.chapterId, remaining: 1 });
                }
            }
            if (page === 100) env.log('非任务章节分页达到 100 页上限，分页已停止', 'warning');
        } catch (error) { env.checkSignal(); env.log('非任务章节统计读取失败：' + error.message, 'warning'); break; }
    }
    return chapters;
}

module.exports = { discoverEngineChapters, discoverNonJobChapters };
},

"tasks/documents.js": function (module, exports, require) {
'use strict';

const resources = new Map([
    ['document', { path: '/ananas/job/document', label: '文档', wait: 5000 }],
    ['book', { path: '/ananas/job', label: '图书', wait: 5000 }],
    ['read', { path: '/ananas/job/readv2', label: '阅读', wait: 5000 }],
    ['hyperlink', { path: '/ananas/job/hyperlink', label: '链接', wait: 2000 }],
    ['microCourse', { path: '/ananas/job/microCourse', label: '微课', wait: 5000 }],
]);

async function runDocument(task, env) {
    const specification = resources.get(task.type);
    if (!task.jobid) throw new Error('缺少任务 ID');
    const parameters = { jobid: task.jobid, knowledgeid: env.chapter.id, courseid: env.context.courseId, clazzid: env.context.classId, jtoken: task.jtoken };
    if (task.type === 'microCourse') {
        const timestamp = Date.now();
        Object.assign(parameters, { checkMicroTopic: true, microTopicId: 'undefined', jsoncallback: 'jQuery371' + timestamp, _: timestamp });
    }
    const timingSeconds = Number(task.property?.timing || 0);
    const totalWaitMs = Number.isFinite(timingSeconds) && timingSeconds > 0
        ? Math.max(specification.wait, Math.min(3600, Math.ceil(timingSeconds)) * 1000)
        : specification.wait;
    if (totalWaitMs > 10000) {
        env.log(`${specification.label}计时阅读任务，需等待约 ${Math.ceil(totalWaitMs / 1000)} 秒：${env.name}`);
        let elapsed = 0;
        while (elapsed < totalWaitMs) {
            const slice = Math.min(5000, totalWaitMs - elapsed);
            await env.wait(slice, env.signal);
            elapsed += slice;
            env.progress?.(Math.min(99, Math.floor(elapsed / totalWaitMs * 100)));
        }
    } else {
        await env.wait(totalWaitMs, env.signal);
    }
    const text = await env.requestText(specification.path, parameters);
    let confirmed = false;
    if (task.type === 'microCourse') confirmed = text.includes('添加考核点成功');
    else {
        const parsed = env.parseJSON(text);
        confirmed = parsed.status === true || parsed.code === 1 || parsed.result === 1;
    }
    if (!confirmed) throw new Error(specification.label + '任务未获得平台确认');
    env.log(specification.label + '任务完成：' + env.name, 'success');
    return 'confirmed';
}

module.exports = { runDocument, documentTypes: [...resources.keys()] };
},

"tasks/live.js": function (module, exports, require) {
'use strict';
const { assignedObject, parseLiteral, tokens } = require('../platform/script-data');

function finite(value, label, minimum = 0) {
    const number = Number(value);
    if (!Number.isFinite(number) || number < minimum) throw new Error(label + '无效');
    return number;
}

const validUserId = env => [env.context.uid, env.defaults.userid].map(value => String(value || '').trim()).find(value => /^[1-9]\d*$/.test(value));

async function runClassReplay(task, env) {
    if (!validUserId(env)) throw new Error('课堂直播缺少有效用户 ID');
    const uuid = task.property.uuid;
    if (!uuid) throw new Error('课堂直播缺少 UUID');
    const viewer = new URL('https://k.chaoxing.com/res/look/index.html');
    viewer.searchParams.set('uuid', uuid);
    viewer.searchParams.set('_t', '202311241720');
    const headers = { Referer: viewer.href };
    const result = await env.requestJSON('https://k.chaoxing.com/apis/chapter/getMeetReview4Job', { crossOrigin: true, uuid, courseId: env.context.courseId, classId: env.context.classId, cpi: env.context.cpi }, headers);
    if (!Array.isArray(result.data) || !result.data.length) throw new Error('课堂直播回放数据为空');
    for (const recording of result.data) {
        const duration = finite(recording.duration, '课堂直播时长', 0.001);
        let position = Math.max(0, finite(recording.userTime ?? 0, '课堂直播进度', -Number.MAX_VALUE));
        position = Math.min(position, duration);
        if (!recording.dataKey) throw new Error('课堂直播缺少回放标识');
        while (position < duration) {
            const next = Math.min(position + 10, duration);
            await env.wait((next - position) * 1000, env.signal);
            await env.retry(async () => {
                const uploaded = await env.requestJSON('https://k.chaoxing.com/apis/chapter/addReviewDot4Job', { crossOrigin: true, uuid, dataKey: recording.dataKey, lastWatchTime: next }, headers);
                if (uploaded.result !== true || uploaded.msg !== 'success') throw new Error('平台拒绝回放进度');
                return uploaded;
            }, '课堂直播回放进度');
            position = next;
            env.progress(Math.floor(position / duration * 100));
        }
    }
    if (await env.verifyCompletion?.()) {
        env.log('课堂直播回放已确认完成：' + env.name, 'success', 'status');
        return 'confirmed';
    }
    await env.wait(3000, env.signal);
    if (await env.verifyCompletion?.()) {
        env.log('课堂直播回放已确认完成：' + env.name, 'success', 'status');
        return 'confirmed';
    }
    env.log('课堂直播回放进度已上传，平台尚未即时刷新，请在学习通或稍后刷新进度确认：' + env.name, 'info', 'status');
    return 'skipped';
}

function scriptString(html, variable) {
    const match = new RegExp('\\b' + variable + '\\s*=\\s*(["\'])').exec(html);
    if (!match) return '';
    const quote = match[1];
    const escapes = { '"': '"', "'": "'", '\\': '\\', '/': '/', n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', 0: '\0' };
    let value = '';
    for (let index = match.index + match[0].length; index < html.length; index++) {
        const character = html[index];
        if (character === quote) return value;
        if (character === '\n' || character === '\r') return '';
        if (character !== '\\') { value += character; continue; }
        const escaped = html[++index];
        if (Object.hasOwn(escapes, escaped)) value += escapes[escaped];
        else if (escaped === 'u' || escaped === 'x') {
            const size = escaped === 'u' ? 4 : 2;
            const digits = html.slice(index + 1, index + 1 + size);
            if (digits.length !== size || !/^[\da-f]+$/i.test(digits)) return '';
            value += String.fromCharCode(parseInt(digits, 16)); index += size;
        } else return '';
    }
    return '';
}

function pageReplayId(html) {
    const scripts = [...String(html).matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)];
    const ids = new Set();
    const key = token => {
        if (token === undefined) return '';
        try { return /^['"]/.test(token) ? parseLiteral(token) : token; }
        catch (_) { return ''; }
    };
    for (const source of scripts.length ? scripts.map(match => match[1]) : [String(html)]) {
        const list = tokens(source).map(token => token.text);
        for (let index = 0; index < list.length - 3; index++) {
            if (key(list[index]) !== 'data' || list[index + 1] !== ':' || list[index + 2] !== '{') continue;
            let depth = 1;
            for (let cursor = index + 3; cursor < list.length && depth; cursor++) {
                if (list[cursor] === '{' || list[cursor] === '[') depth++;
                if (list[cursor] === '}' || list[cursor] === ']') depth--;
                if (depth !== 1 || key(list[cursor]) !== 'liveId' || list[cursor + 1] !== ':') continue;
                const value = key(list[cursor + 2]);
                if (/^\d{4,50}$/.test(value) && [',', '}'].includes(list[cursor + 3])) ids.add(value);
            }
        }
    }
    if (ids.size > 1) throw new Error('直播回放 ID 不明确');
    return [...ids][0] || '';
}

async function runLive(task, env) {
    const property = task.property;
    const originalId = String(property.liveId || property.liveid || '');
    const uid = validUserId(env);
    if (!originalId) throw new Error('直播缺少直播 ID');
    if (!uid) throw new Error('直播缺少有效用户 ID');
    const rt = finite(property.rt ?? 0.9, '直播上报参数', 0.001);
    if (rt > 1) throw new Error('直播上报参数无效');
    let liveId = originalId;
    if (liveId.length < 16) {
        const converted = parseLiteral(await env.requestText('/ananas/live/getnewliveid', { oliveid: originalId }));
        if (!converted.newLiveId) throw new Error('直播 ID 转换失败');
        liveId = String(converted.newLiveId);
    }
    const information = await env.requestJSON('/ananas/live/liveinfo', { liveid: liveId, userid: uid, courseid: env.context.courseId, clazzid: env.context.classId, knowledgeid: env.chapter.id, jobid: task.jobid, ut: 's' });
    const data = information.temp?.data;
    if (!data) throw new Error('直播信息无效');
    const duration = finite(data.duration, '直播时长', 0.001);
    const watched = finite(data.timeLongValue ?? 0, '直播观看进度') * 60;
    if (!Number.isFinite(watched)) throw new Error('直播观看进度无效');
    if (Number(data.liveStatus) === 4 && Number(data.ifReview) === 1) { env.log('直播不允许回看，已跳过：' + env.name, 'warning'); return 'skipped'; }
    const pageUrl = new URL('https://zhibo.chaoxing.com/' + encodeURIComponent(liveId));
    const pageFields = { courseId: env.context.courseId, classId: env.context.classId, knowledgeId: env.chapter.id, jobId: task.jobid, userId: uid, rt, livesetenc: task.liveSetEnc, isjob: 1, watchingInCourse: 1, customPara1: env.context.classId + '_' + env.context.courseId, customPara2: task.authEnc, jobfs: 0, isNotDrag: task.isNotDrag, livedragenc: task.liveDragEnc, sw: 1, ds: 0, liveswdsenc: task.liveSwDsEnc };
    for (const [key, value] of Object.entries(pageFields)) if (value !== undefined) pageUrl.searchParams.set(key, String(value));
    const html = await env.requestText(pageUrl.href);
    const line = assignedObject(html, 'lineVideo');
    const threshold = duration * (rt <= 0.9 ? rt + 0.1 : 1);
    let position = 0, target = Math.max(0, threshold - watched), userInfo = '', replayId = originalId;
    if (line) {
        const length = finite(line.videoLongtime, '直播回放时长');
        const start = /\bvideoPlayStartTime\s*=\s*([^;,\r\n<]+)/.exec(html);
        let startValue;
        try { startValue = JSON.parse(start?.[1] || ''); }
        catch (_) { throw new Error('直播回放起点必须为数字'); }
        if (typeof startValue !== 'number') throw new Error('直播回放起点必须为数字');
        position = finite(startValue, '直播回放起点');
        // Some live pages expose a tiny placeholder duration; liveinfo is the
        // legacy fallback, while a real lineVideo duration is authoritative.
        target = (length < 10 ? duration : length) * (rt <= 0.9 ? rt + 0.1 : 1);
        replayId = pageReplayId(html) || originalId;
        userInfo = scriptString(html, 'uInfo');
        const viewerAddress = scriptString(html, 'viewerUrl');
        if (!viewerAddress.trim()) throw new Error('直播缺少观看地址');
        const viewer = new URL(viewerAddress, pageUrl);
        if (!/^https?:$/.test(viewer.protocol) || !(viewer.hostname === 'chaoxing.com' || viewer.hostname.endsWith('.chaoxing.com'))) throw new Error('直播观看地址无效');
        viewer.searchParams.set('watchMoment', String(position));
        await env.requestText(viewer.href);
        if (Number(data.liveStatus) === 4 && !userInfo) throw new Error('直播回放缺少用户会话标识');
    }
    if (!property.streamName || !property.vdoid) throw new Error('直播上报信息不完整');
    let initial = true;
    while (position <= target) {
        const current = Math.min(position, target);
        await env.retry(async () => {
            const report = await env.requestText('https://zhibo.chaoxing.com/saveTimePc', { streamName: property.streamName, vdoid: property.vdoid, userId: uid, courseId: env.context.courseId, isStart: initial ? 0 : 1, t: Date.now() }, { Referer: pageUrl.href });
            if (!/\bsuccess\b/i.test(report)) throw new Error('直播平台未接受观看进度');
            if (line && Number(data.liveStatus) === 4) {
                const replay = await env.requestText('https://zhibo.chaoxing.com/apis/live/put/watchMoment', { liveId: replayId, streamName: property.streamName, vdoid: property.vdoid, watchMoment: current, t: Date.now(), u: userInfo }, { Referer: pageUrl.href });
                if (!replay.includes('请求成功')) throw new Error('直播平台未接受回放进度');
            }
        }, '直播进度上报');
        initial = false;
        env.progress(target ? Math.round(current / target * 100) : 100);
        if (current >= target) break;
        const next = Math.min(target, current + 30);
        await env.wait((next - current) * 1000, env.signal);
        position = next;
    }
    if (await env.verifyCompletion?.()) {
        env.log('直播回放已确认完成：' + env.name, 'success', 'status');
        return 'confirmed';
    }
    await env.wait(3000, env.signal);
    if (await env.verifyCompletion?.()) {
        env.log('直播回放已确认完成：' + env.name, 'success', 'status');
        return 'confirmed';
    }
    env.log('直播回放进度已上传，平台尚未即时刷新，请在学习通或稍后刷新进度确认：' + env.name, 'info', 'status');
    return 'skipped';
}

module.exports = { runClassReplay, runLive };
},

"tasks/video-plan.js": function (module, exports, require) {
'use strict';
const md5 = require('../core/md5');

function createVideoReporter({ reportUrl, classId, uid, task, status, now = Date.now }) {
    const duration = Number(status.duration);
    if (!Number.isFinite(duration) || duration <= 0) throw new Error('视频时长或上报间隔无效');
    const scalar = value => {
        const text = String(value ?? '');
        if (/[&#\r\n]/.test(text)) throw new Error('视频上报字段包含无效分隔符');
        return text;
    };
    const token = String(status.dtoken || '');
    if (!token || /[\/?#\\\r\n]/.test(token)) throw new Error('视频上报令牌无效');
    const otherInfo = String(task.otherInfo || '');
    if (/[#\r\n]/.test(otherInfo)) throw new Error('视频附加参数无效');
    const objectId = scalar(status.objectid || task.property.objectid);
    const rt = scalar(task.property.rt || '0.9');
    if (!Number.isFinite(Number(rt)) || Number(rt) <= 0) throw new Error('视频上报参数无效');
    const dtype = task.type === 'audio' || /audio|voice/i.test(String(task.property.module || '')) ? 'Audio' : 'Video';
    const base = String(reportUrl).replace(/\/$/, '') + '/' + token;
    return (position, { initial = false } = {}) => {
        if (!Number.isFinite(position) || position < 0 || position > duration) throw new Error('视频上报位置无效');
        const isdrag = position === duration ? '4' : initial ? '0' : '3';
        const posMs = Math.round(position * 1000);
        const durMs = Math.round(duration * 1000);
        const signature = `[${classId}][${uid}][${task.jobid}][${objectId}][${posMs}][d_yHJ!$pdA~5][${durMs}][0_${duration}]`;
        const url = base + '?clazzId=' + scalar(classId) + '&playingTime=' + position + '&duration=' + duration + '&clipTime=0_' + duration
            + '&objectId=' + objectId + '&otherInfo=' + otherInfo + '&jobid=' + scalar(task.jobid) + '&userid=' + scalar(uid)
            + '&isdrag=' + isdrag + '&view=pc&enc=' + md5(signature) + '&rt=' + rt
            + '&videoFaceCaptureEnc=' + scalar(task.videoFaceCaptureEnc || '') + '&dtype=' + dtype + '&_t=' + now()
            + '&attDuration=' + scalar(task.attDuration || '0') + '&attDurationEnc=' + scalar(task.attDurationEnc || '');
        return { url, position, duration, isdrag };
    };
}

function createVideoPlan(options) {
    const duration = Number(options.status.duration), step = Math.round(60 * options.rate);
    if (!Number.isFinite(step) || step <= 0 || Math.ceil(duration / step) > 100000) throw new Error('视频时长或上报间隔无效');
    const report = createVideoReporter(options), plan = [];
    const start = Number.isFinite(Number(options.startPosition)) && Number(options.startPosition) > 0 && Number(options.startPosition) < duration
        ? Math.floor(Number(options.startPosition)) : 0;
    let first = true;
    for (let position = start;; position = Math.min(duration, position + step)) {
        const entry = report(position, { initial: first });
        first = false;
        plan.push(entry);
        if (entry.isdrag === '4') return plan;
    }
}

module.exports = { createVideoPlan, createVideoReporter };
},

"tasks/video.js": function (module, exports, require) {
'use strict';
const { createVideoReporter, createVideoPlan } = require('./video-plan');
const { abortError } = require('../core/primitives');
const playerReferers = new WeakMap();
const BASELINE_PLAYER_VERSION = '2025-0725-1842';

function reportRejection(report) {
    if (!report || typeof report !== 'object') return null;
    const code = String(report.code ?? report.status ?? '');
    const explicit = report.success === false || report.result === false || Boolean(report.error)
        || /^(?:[45]\d\d|error|failed?|forbidden|unauthorized|denied)$/i.test(code);
    if (!explicit) return null;
    const description = [report.msg, report.message, report.error, code].filter(value => typeof value === 'string').join(' ');
    const verification = /验证码|人机验证|访问验证|captcha|verification/i.test(description);
    const login = /登录|login|unauthorized|\b401\b/i.test(description);
    const limited = code === '429' || /过于频繁|限流|too many|rate.limit/i.test(description);
    const temporary = limited || /^[5]\d\d$/.test(code);
    const message = verification ? '视频上报需要完成平台验证，请在课程页面处理后重试'
        : login ? '视频上报登录状态失效，请重新登录课程后重试'
        : limited ? '视频上报被平台限流，请稍后重试'
        : temporary ? '视频上报服务暂不可用' : '视频上报被平台拒绝，请在课程页面核对权限和任务状态';
    // Only fixed messages and recognized numeric status codes are exposed.
    return Object.assign(new Error(message + (/^[45]\d\d$/.test(code) ? '（业务状态 ' + code + '）' : '')), {
        retryable: temporary, code: verification ? 'VERIFICATION_REQUIRED' : 'PLATFORM_REJECTED',
    });
}

async function playerReferer(env, kind = 'video') {
    const cacheKey = kind === 'audio' ? 'audio' : 'video';
    let byKind = playerReferers.get(env.context);
    if (!byKind) { byKind = new Map(); playerReferers.set(env.context, byKind); }
    if (!byKind.has(cacheKey)) byKind.set(cacheKey, (async () => {
        let version = BASELINE_PLAYER_VERSION;
        try {
            const source = await env.requestText('/ananas/ueditor/ueditor.parse.js', { t: Math.round(Date.now() / 1000) });
            const pattern = cacheKey === 'audio'
                ? /modules\/audio\/index\.html\?v=(\d{4}-\d{4}-\d{4})\b/
                : /modules\/video\/index\.html\?v=(\d{4}-\d{4}-\d{4})\b/;
            version = source.match(pattern)?.[1] || source.match(/modules\/video\/index\.html\?v=(\d{4}-\d{4}-\d{4})\b/)?.[1] || version;
        } catch (error) {
            if (env.signal?.aborted) throw error;
        }
        const referer = new URL((env.context.prefix || '') + `/ananas/modules/${cacheKey}/index.html`, env.context.origin);
        referer.searchParams.set('v', version);
        return referer.href;
    })().catch(error => { byKind.delete(cacheKey); throw error; }));
    return byKind.get(cacheKey);
}

async function runVideo(task, env) {
    const remaining = typeof env.remaining === 'function' ? seconds => { try { env.remaining(seconds); } catch {} } : null;
    let timer = null, confirmed = false;
    const stopCountdown = () => { if (timer !== null) clearInterval(timer); timer = null; };
    const checkSignal = () => { if (env.signal?.aborted) throw abortError(); };
    try {
        checkSignal();
        const uid = [env.context.uid, env.defaults.userid].map(value => String(value || '').trim()).find(value => /^[1-9]\d*$/.test(value));
        if (!uid) throw new Error('缺少用户 ID，视频未执行');
        const property = task.property;
        if (!task.jobid || !property.objectid || !env.defaults.reportUrl) throw new Error('视频任务参数不完整，未执行');
        const isAudio = task.type === 'audio' || /audio|voice/i.test(String(property.module || ''));
        const mediaLabel = isAudio ? '音频' : '视频';
        const referer = await playerReferer(env, isAudio ? 'audio' : 'video');
        let status;
        try { status = await env.requestJSON('/ananas/status/' + encodeURIComponent(property.objectid), { flag: 'normal', _dc: Date.now(), k: env.defaults.fid || env.context.fid || '666' }, { Referer: referer }); }
        catch (error) { if (env.signal?.aborted) throw error; throw new Error(mediaLabel + '状态读取失败：' + error.message); }
        const duration = Number(status.duration);
        if (status.status !== 'success' || !Number.isFinite(duration) || duration <= 0 || !status.dtoken) throw new Error(mediaLabel + '状态或时长无效');
        const rateAllowed = Number(property.doublespeed) === 1 || String(property.fastforward ?? false) === 'false';
        let previousRate = null;
        const readRate = () => {
            const rate = Number(env.settings.get('beisu', 1));
            if (!Number.isFinite(rate) || rate < .5 || rate > 16) throw new Error('视频倍速必须在 0.5–16 之间');
            if (Math.ceil(duration / Math.round(60 * rate)) > 100000) throw new Error('视频时长或上报间隔无效');
            if (rate !== previousRate) {
                if (!rateAllowed && rate !== 1) {
                    env.log(`当前${mediaLabel}标记限制倍速，已按你设定的 ${rate} 倍继续处理（2 倍以上存在清零风险）：${env.name}`, 'warning');
                } else {
                    env.log(`当前${mediaLabel}按 ${rate} 倍处理：${env.name}`, 'info');
                }
                previousRate = rate;
            }
            return rate;
        };
        const rawResume = Number(task.playTime ?? property.playTime ?? task.headOffset ?? property.headOffset ?? 0);
        const startPosition = Number.isFinite(rawResume) && rawResume > 0 && rawResume < duration ? Math.floor(rawResume) : 0;
        const initialRate = readRate();

        // 本地后台守护程序推送（127.0.0.1:6503/add）：仅代码内修改 localDaemonEnabled 启用，不在界面展示
        if (env.settings.get('localDaemonEnabled', false) === true && typeof env.daemonRequest === 'function') {
            const daemonUrl = env.settings.get('localDaemonUrl', 'http://127.0.0.1:6503/add');
            try {
                const plan = createVideoPlan({ reportUrl: env.defaults.reportUrl, classId: env.context.classId, uid, task, status, rate: initialRate, startPosition });
                const payload = { uid, name: env.name, jobId: task.jobid, list: plan.map(entry => entry.url) };
                const reply = await env.daemonRequest(daemonUrl, payload, { signal: env.signal });
                if (String(reply?.status) === '1' || reply?.ok === true) {
                    confirmed = true; remaining?.(0);
                    env.progress(100);
                    env.log(`已推送至本地后台服务（${plan.length} 条上报）：${env.name}`, 'success');
                    await env.wait(1500, env.signal);
                    return 'confirmed';
                }
                env.log(`本地后台服务返回未确认，回退为浏览器直接执行：${env.name}`, 'warning');
            } catch (error) {
                if (env.signal?.aborted) throw error;
                env.log(`本地后台服务连接失败（${error.message}），回退为浏览器直接执行：${env.name}`, 'warning');
            }
        }

        const reportAt = createVideoReporter({ reportUrl: env.defaults.reportUrl, classId: env.context.classId, uid, task, status });
        const TAIL_NORMAL_SECONDS = 10;
        const estimate = (position, rate) => {
            const left = Math.max(0, duration - position);
            if (!left) return 0;
            if (rate > 1 && duration > TAIL_NORMAL_SECONDS) {
                const tailStart = duration - TAIL_NORMAL_SECONDS;
                if (position >= tailStart) return Math.ceil(left);
                const fastLeft = tailStart - position;
                const fullSteps = Math.floor(fastLeft / Math.round(60 * rate));
                const remainder = fastLeft - fullSteps * Math.round(60 * rate);
                const fastSeconds = fullSteps * 60 + (remainder > 0 ? Math.min(60, Math.max(1, Math.ceil(remainder / rate))) : 0);
                return fastSeconds + TAIL_NORMAL_SECONDS;
            }
            const fullSteps = Math.floor(left / Math.round(60 * rate));
            const remainder = left - fullSteps * Math.round(60 * rate);
            return fullSteps * 60 + (remainder > 0 ? Math.min(60, Math.max(1, Math.ceil(remainder / rate))) : 0);
        };
        remaining?.(estimate(startPosition, initialRate));
        await env.prepareVideoSession?.(env.context);
        checkSignal();
        const reportHeaders = { Referer: referer };
        if (new URL(reportAt(startPosition, { initial: true }).url, env.context.origin).origin === new URL(referer).origin) reportHeaders['Sec-Fetch-Site'] = 'same-origin';
        env.log(startPosition > 0 ? `断点续播${mediaLabel}任务（从 ${startPosition}/${duration} 秒起）：${env.name}` : `开始${mediaLabel}任务：${env.name}`);
        let firstReport = true, tailSlowedLogged = false;
        for (let position = startPosition;;) {
            checkSignal();
            const { url, isdrag } = reportAt(position, { initial: firstReport });
            firstReport = false;
            const result = await env.retry(async () => {
                const report = await env.requestJSON(url, {}, reportHeaders);
                const rejection = reportRejection(report);
                if (rejection) throw rejection;
                if (!report || typeof report.isPassed !== 'boolean') throw new Error(mediaLabel + '上报响应缺少确认状态');
                return report;
            }, mediaLabel + '进度上报', { name: env.name, position, duration });
            checkSignal();
            env.progress(Math.floor(position / duration * 100));
            if (result.isPassed === true) {
                confirmed = true; remaining?.(0);
                env.log(mediaLabel + '任务完成：' + env.name, 'success'); return 'confirmed';
            }
            if (isdrag === '4') throw new Error(mediaLabel + '进度已上传，平台未确认完成');
            const currentRate = readRate();
            const useTailNormal = currentRate > 1 && duration > TAIL_NORMAL_SECONDS;
            const tailStart = useTailNormal ? duration - TAIL_NORMAL_SECONDS : duration;
            const inTail = useTailNormal && position >= tailStart;
            if (inTail && !tailSlowedLogged) {
                tailSlowedLogged = true;
                env.log(`进入最后 ${Math.max(1, Math.ceil(duration - position))} 秒，自动恢复 1 倍速完成尾段上报：${env.name}`, 'info');
            }
            const targetPos = inTail ? duration : tailStart;
            const effectiveRate = inTail ? 1 : currentRate;
            const stepSeconds = Math.min(60, Math.max(1, Math.ceil((targetPos - position) / effectiveRate)));
            const totalRemaining = estimate(position, currentRate);
            const afterWait = Math.max(0, totalRemaining - stepSeconds);
            if (remaining) {
                const startedAt = Date.now();
                remaining(afterWait + stepSeconds);
                timer = setInterval(() => remaining(Math.max(1, afterWait + stepSeconds - Math.min(stepSeconds, Math.max(0, Math.floor((Date.now() - startedAt) / 1000))))), 1000);
            }
            try { await env.wait(stepSeconds * 1000, env.signal); }
            finally { stopCountdown(); }
            checkSignal();
            const rate = readRate();
            const advanceRate = inTail ? 1 : rate;
            const advanceCap = rate > 1 && duration > TAIL_NORMAL_SECONDS && !inTail ? duration - TAIL_NORMAL_SECONDS : duration;
            const nextPos = Math.min(advanceCap, position + Math.round(stepSeconds * advanceRate));
            const deltaMinutes = (nextPos - position) / 60;
            position = nextPos;
            env.recordStudyMinutes?.(deltaMinutes);
            remaining?.(Math.max(1, estimate(position, rate)));
        }
    } finally {
        stopCountdown();
        if (!confirmed) remaining?.(null);
    }
}

module.exports = { runVideo };
},

"tasks/work.js": function (module, exports, require) {
'use strict';
const { observeHostActions } = require('../platform/host-actions');
const { isReviewPath } = require('../questions/collection-answer');
const { abortError, unwrapWindow } = require('../core/primitives');

function silenceDialogs(host) {
    if (!host) return () => {};
    const origAlert = host.alert, origConfirm = host.confirm;
    let patchedAlert = false, patchedConfirm = false;
    try { host.alert = () => {}; patchedAlert = true; } catch (_) {}
    try { host.confirm = () => true; patchedConfirm = true; } catch (_) {}
    return () => {
        if (patchedAlert) { try { host.alert = origAlert; } catch (_) {} }
        if (patchedConfirm) { try { host.confirm = origConfirm; } catch (_) {} }
    };
}

function invokeHost(host, method, signal) {
    return new Promise((resolve, reject) => {
        let settled = false, timer;
        const finish = (error, value) => {
            if (settled) return;
            settled = true; clearTimeout(timer); signal?.removeEventListener('abort', cancel);
            error ? reject(error) : resolve(value);
        };
        const cancel = () => finish(signal?.reason || abortError());
        if (signal?.aborted) { cancel(); return; }
        signal?.addEventListener('abort', cancel, { once: true });
        timer = setTimeout(() => finish(Object.assign(new Error('平台保存或提交调用超时，已停止本轮任务。请核对保留的测验页面后再启动。'), { stopCourse: true })), 10000);
        Promise.resolve().then(() => {
            if (signal?.aborted) throw signal.reason || abortError();
            return host[method]();
        }).then(value => finish(null, value), error => finish(error instanceof Error ? error : new Error('平台操作失败，请在测验页面核对。')));
    });
}

async function runWork(task, env) {
    if (await env.verifyCompletion?.({ before: true })) {
        env.log('章节测验已确认完成：' + env.name, 'success', 'status');
        return 'confirmed';
    }
    if (!env.bank || typeof env.bank.getToken !== 'function' || !env.bank.getToken()) {
        env.log('未连接题库，跳过章节测验：' + env.name, 'warning');
        return 'skipped';
    }
    const property = task.property;
    const workId = task.jobid ? String(task.jobid).replace(/^work-/, '') : property.workid || String(property._jobid || '').replace(/^work-/, '');
    const jobId = task.jobid || property._jobid || (property.workid ? 'work-' + property.workid : '');
    if (!workId) throw new Error('章节测验缺少试卷 ID');
    if (typeof env.questions?.openPage !== 'function') throw new Error('章节测验页面加载器不可用');
    const url = new URL(env.nonJob ? '/mooc-ans/work/phone/work' : '/work/phone/work', env.context.origin);
    const parameters = { workId, courseId: env.context.courseId, clazzId: env.context.classId, knowledgeId: env.chapter.id, jobId: env.nonJob ? '' : jobId, enc: task.enc || '' };
    for (const [key, value] of Object.entries(parameters)) url.searchParams.set(key, String(value));
    const page = await env.questions.openPage(url.href, { signal: env.signal });
    const result = await env.questions.run(page.document, { signal: env.signal, apply: true });
    if (result.answered) page.retain?.();
    if (env.signal?.aborted) throw env.signal.reason || new Error('章节测验已取消');
    if (result.review) {
        if (isReviewPath(page.document?.URL) || await env.verifyCompletion?.()) {
            page.release?.();
            env.log('章节测验已确认完成：' + env.name, 'success', 'status');
            return 'confirmed';
        }
        env.log('章节测验已处于批阅页面，请在学习通查看任务状态：' + env.name, 'warning', 'status');
        return 'skipped';
    }
    if (result.stopped) {
        env.log('章节查询已停止，本次不自动保存或提交，请人工核对：' + env.name, 'warning');
        return 'skipped';
    }
    if (!result.total || !result.answered) {
        if (result.total && result.matched > 0) {
            page.retain?.();
            env.log('章节测验已命中但没有确认写入，已保留测验页面，请核对题目日志：' + env.name, 'warning');
        } else {
            page.release?.();
            env.log('章节测验没有可填写的参考答案，已跳过：' + env.name, 'warning');
        }
        return 'skipped';
    }
    const host = unwrapWindow(page.window);
    const threshold = Number(env.settings.get('vgqtlv', 80));
    const canSubmit = env.settings.get('autoSubmit', false) && Number.isFinite(threshold) && result.accuracy >= threshold && typeof host?.toadd === 'function' && typeof host?.submitAction === 'function';
    let requestCompleted = false;
    if (canSubmit || typeof host?.noSubmit === 'function') {
        const restoreDialogs = silenceDialogs(host);
        const observation = observeHostActions(host, { signal: env.signal });
        try {
            if (canSubmit) {
                await invokeHost(host, 'toadd', env.signal);
                if (env.signal?.aborted) throw env.signal.reason || new Error('章节测验已取消');
                observation.beginAction();
                await invokeHost(host, 'submitAction', env.signal);
            } else await invokeHost(host, 'noSubmit', env.signal);
            observation.actionsInvoked();
            const state = await observation.result;
            if (env.signal?.aborted) throw env.signal.reason || new Error('章节测验已取消');
            requestCompleted = state.completed;
            if (requestCompleted) {
                page.release?.();
                if (canSubmit) {
                    env.log('章节测验提交成功：' + env.name, 'success', 'status');
                    return 'confirmed';
                }
            }
        } finally {
            observation.dispose();
            restoreDialogs();
        }
    }
    if (await env.verifyCompletion?.()) {
        if (!requestCompleted) page.release?.();
        env.log('章节测验已确认完成：' + env.name, 'success', 'status');
        return 'confirmed';
    }
    if (canSubmit) throw new Error('章节测验提交未成功或未收到有效响应，已保留测验页面，请人工核对。');
    if (!requestCompleted && typeof page.retain === 'function') env.log('未确认章节保存请求已完成，已保留测验页面，请人工核对：' + env.name, 'warning');
    env.log('章节测验参考答案已填写，尚未提交，请人工核对：' + env.name, 'warning', 'status');
    return 'skipped';
}

module.exports = { runWork };
},

"ui/account.js": function (module, exports, require) {
'use strict';

const { element, button } = require('./dom');
const createMembershipView = require('./membership');
const connectionStatus = require('./connection');

function createAccountView({ document, bank, settings, prefix, onConnect, onSave, getDisplayToken, dashboard = false }) {
    const section = element(document, 'div', { className: dashboard ? 'yixue-account' : 'yx-account-grid' });
    const tokenLabel = element(document, 'label', { className: 'yx-account-label', htmlFor: `${prefix}-token`, text: '搜题 Token' });
    const tokenInput = element(document, 'input', {
        id: `${prefix}-token`, type: 'password', value: getDisplayToken(), autocomplete: 'off', spellcheck: false,
        'aria-label': '当前 Token', className: dashboard ? 'form-control' : '',
        placeholder: '粘贴完整 Token',
    });
    let renderedToken = getDisplayToken();
    const error = element(document, 'p', { className: 'yx-error', role: 'status' });
    const save = button(document, '保存 Token', async () => {
        const submittedValue = tokenInput.value;
        save.disabled = true;
        error.textContent = '';
        try {
            await onSave(submittedValue);
            if (tokenInput.value === submittedValue) tokenInput.value = getDisplayToken();
            render();
        }
        catch (failure) { error.textContent = failure?.message || 'Token 保存失败'; }
        finally { save.disabled = false; }
    }, { id: `${prefix}-save`, className: 'yx-button' });
    const connect = button(document, dashboard ? '连接题库' : '获取 Token', () => onConnect?.(), { id: `${prefix}-connect`, className: 'yx-refresh yx-account-link' });
    const tokenGuide = dashboard ? null : element(document, 'div', { className: 'yx-token-guide' }, [
        element(document, 'p', { text: '在题库网站的「脚本接入」中复制完整 Token，粘贴后点击保存。' }), connect,
    ]);
    const ai = element(document, 'input', { id: dashboard ? 'yixue-option-doAI' : `${prefix}-ai`, type: 'checkbox' });
    ai.addEventListener('change', () => settings.set('doAI', ai.checked));
    const aiOption = dashboard
        ? element(document, 'label', { className: 'yx-ai-inline-toggle', htmlFor: ai.id, title: '题库未命中时尝试使用 AI 生成参考答案' }, [
            ai, element(document, 'span', { text: 'AI 兜底' }),
        ])
        : element(document, 'label', { className: 'yx-token-ai yixue-answer-option', htmlFor: ai.id }, [ai,
            element(document, 'span', {}, [
                element(document, 'strong', { text: 'AI 兜底' }),
                element(document, 'small', { text: '题库未命中时尝试生成参考答案，权限和积分消耗以题库账户为准。' }),
            ]),
        ]);
    const tokenField = element(document, 'div', { className: 'yx-account-field' }, [
        tokenLabel, element(document, 'div', { className: 'yx-input-row' }, [tokenInput, save]), error, tokenGuide, dashboard ? null : aiOption,
    ]);
    const state = dashboard ? null : element(document, 'span', { className: 'yixue-connection-status', 'data-connected': 'false', text: '本地模式' });
    const balanceInput = element(document, 'input', { id: `${prefix}-balance`, type: 'text', readOnly: true, 'aria-label': '账户额度概况' });
    const balanceDetails = dashboard ? null : element(document, 'div', { 'data-yixue-balance': '', 'aria-label': '题库账户额度', 'aria-live': 'polite' });
    const usageDetails = element(document, 'p', { className: 'yx-usage-inline', 'data-yixue-usage': '', 'aria-live': 'polite', hidden: true });
    const refreshAccount = options => Promise.all([bank.refreshBalance(options), bank.refreshCapabilities?.(options)]);
    const refresh = button(document, '刷新额度', async () => {
        refresh.disabled = true;
        try { await refreshAccount({ force: true }); } catch (_) { error.textContent = '额度暂时无法刷新，请稍后重试。'; }
        finally { render(); }
    }, { id: `${prefix}-refresh`, className: 'yx-refresh', 'aria-label': '刷新额度' });
    const membership = createMembershipView(document, { aiControl: dashboard ? aiOption : null });
    const balanceBox = element(document, 'div', { className: 'yx-balance-box' }, [
        element(document, 'div', { className: 'yx-balance-line' }, [balanceInput, refresh]),
        usageDetails,
    ]);
    const balanceField = element(document, 'div', { className: 'yx-account-field' }, [
        element(document, 'div', { className: 'yx-account-label' }, [element(document, 'span', { text: '题库账户' }), dashboard ? connect : state]),
        membership.element,
        balanceBox,
        balanceDetails,
    ]);
    section.append(tokenField, balanceField);
    function resolveAiInfo(token) {
        if (!token) return null;
        const capState = bank.capabilitiesState?.();
        const label = bank.capabilitiesLabel?.() || '';
        if (capState?.data) {
            const on = capState.data.enabled === true && capState.data.allowed === true && capState.data.ready === true && capState.data.disabled_reason === 'none';
            return { state: on ? 'on' : 'off', loading: Boolean(capState.loading), label };
        }
        if (capState?.loading) return { state: 'pending', loading: true, label };
        if (/AI 可用/.test(label)) return { state: 'on', loading: false, label };
        if (/(?:未开启|不支持|不可用|失败|未获授权)/.test(label)) return { state: 'off', loading: false, label };
        return { state: 'pending', loading: false, label };
    }
    function render() {
        ai.checked = settings.get('doAI', true) === true;
        const displayToken = getDisplayToken();
        if (displayToken !== renderedToken) {
            if (tokenInput.value === renderedToken) tokenInput.value = displayToken;
            renderedToken = displayToken;
        }
        const token = bank.getToken();
        const current = bank.balanceState();
        membership.render(current, Boolean(token), bank.routeState?.(), resolveAiInfo(token));
        balanceInput.value = token ? (current.data ? `积分：${current.data.points}` + (current.error ? '（刷新失败）' : '') : current.loading ? '正在获取额度…' : current.error ? '额度获取失败，请重试' : '等待刷新额度') : '未连接题库';
        if (!dashboard) {
            const connection = connectionStatus(bank);
            state.dataset.connected = String(connection.connected);
            state.dataset.mode = connection.mode;
            state.textContent = connection.label;
            state.title = connection.detail;
            balanceDetails.textContent = token ? bank.balanceLabel() : '本地 Token 已保存在此浏览器。连接题库后可查看账户额度。';
        }
        const rawUsage = token ? bank.usageLabel?.() || '' : '';
        const showUsage = Boolean(rawUsage) && rawUsage !== '尚未查询题目';
        usageDetails.textContent = showUsage ? rawUsage : '';
        usageDetails.hidden = !showUsage;
        refresh.disabled = !token || current.loading;
    }
    render();
    const unsubscribe = bank.onBalanceChange(render);
    if (bank.getToken()) refreshAccount().catch(() => {});
    return { element: section, render, tokenInput, destroy: unsubscribe };
}

module.exports = createAccountView;
},

"ui/conflict.js": function (module, exports, require) {
'use strict';
const { element, button } = require('./dom');
const { brand, support, scriptRule } = require('../core/product');
function showScriptConflict({ document, window }) {
    if (document.getElementById('yixue-script-conflict')) return;
    const title = element(document, 'h2', { id: 'yixue-conflict-title', text: '网课脚本冲突，已阻止运行' });
    const box = element(document, 'section', { id: 'yixue-script-conflict', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': title.id, 'aria-describedby': 'yixue-conflict-help' }, [
        element(document, 'p', { text: brand }), title,
        element(document, 'p', { text: scriptRule }),
        element(document, 'p', { id: 'yixue-conflict-help', text: '检测到同类脚本或易学助手重复安装。请检查脚本猫、油猴、暴力猴等管理器，停用其他网课脚本及多余的易学助手，再刷新页面。' }),
        element(document, 'p', { text: support }),
        button(document, '停用其他脚本后刷新页面', () => window.location.reload()),
    ]);
    box.style.cssText = 'position:fixed;z-index:2147483647;inset:0;box-sizing:border-box;padding:clamp(18px,6vw,60px);background:#f5f7fb;color:#1d2a40;font:16px/1.8 system-ui,sans-serif;overflow:auto;white-space:normal;word-break:break-word;';
    const style = element(document, 'style', { text: '#yixue-script-conflict>:not(style){display:block;box-sizing:border-box;max-width:680px;margin:16px auto;white-space:normal}#yixue-script-conflict h2{font-size:24px;line-height:1.5}#yixue-script-conflict button{padding:12px 20px;border:0;border-radius:12px;background:#3478f6;color:#fff;font:inherit;cursor:pointer;min-height:48px}' });
    box.append(style);
    (document.body || document.documentElement).append(box);
    box.querySelector('button').focus();
}
module.exports = showScriptConflict;
},

"ui/connection.js": function (module, exports, require) {
'use strict';
function connectionStatus(bank) {
    const token = bank.getToken(), current = bank.balanceState();
    const route = bank.routeState?.();
    if (!token) return { connected: false, mode: 'local', label: '本地模式', detail: '' };
    if (current.error) return { connected: false, mode: 'error', label: '连接异常', detail: current.error };
    if (current.data) return { connected: true, mode: route?.compatibility ? 'compatibility' : 'ready', label: route?.compatibility ? '已连接 · 兼容线路' : '已连接题库', detail: route?.activeOrigin || '' };
    if (current.loading) return { connected: false, mode: 'loading', label: '正在连接', detail: '' };
    return { connected: false, mode: 'pending', label: 'Token 已保存', detail: '刷新额度后验证题库连接。' };
}
module.exports = connectionStatus;
},

"ui/dashboard-page.js": function (module, exports, require) {
'use strict';

function prepareDashboardPage({ document, window }) {
    const html = document.documentElement, body = document.body;
    const originalMarker = html.getAttribute('data-yixue-dashboard-page');
    const resetProperties = ['width', 'min-width', 'max-width', 'height', 'min-height', 'max-height', 'margin', 'padding', 'zoom', 'transform', 'position', 'display', 'overflow', 'overflow-x', 'overflow-y'];
    const originalStyles = [html, body].map(node => resetProperties.map(key => [key, node.style.getPropertyValue(key), node.style.getPropertyPriority(key)]));
    [html, body].forEach(node => resetProperties.forEach(key => node.style.removeProperty(key)));
    html.setAttribute('data-yixue-dashboard-page', '');
    // 清理虚拟控制台路径在 404 网关下残留的宿主样式表与自动跳转 meta 标签
    const removedHead = [];
    for (const node of Array.from(document.head?.querySelectorAll('link[rel="stylesheet"],meta[http-equiv="refresh" i],style:not([data-yixue-ui-style]):not([data-yixue-dashboard-page-style])') || [])) {
        removedHead.push(node);
        node.remove();
    }
    if (document.head && !document.head.querySelector('meta[charset]')) {
        const charset = document.createElement('meta');
        charset.setAttribute('charset', 'utf-8');
        document.head.prepend(charset);
    }
    const style = document.createElement('style');
    style.dataset.yixueDashboardPageStyle = '';
    style.textContent = `
html[data-yixue-dashboard-page],html[data-yixue-dashboard-page] body {
    display:block!important;position:static!important;float:none!important;box-sizing:border-box!important;
    width:100%!important;min-width:0!important;max-width:none!important;height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;padding:0!important;
    transform:none!important;zoom:1!important;overflow-x:clip!important;overflow-y:auto!important;-webkit-text-size-adjust:100%;text-size-adjust:100%;
}
html[data-yixue-dashboard-page] { zoom:var(--yixue-page-zoom,1)!important; }
html[data-yixue-dashboard-page] body { background:#f5f7fb; }
html[data-yixue-dashboard-page] #yixue-ui-root { display:block;width:100%;min-width:0; }
`;
    document.head.append(style);
    const viewportContent = 'width=device-width,initial-scale=1,viewport-fit=cover';
    function ensureViewport() {
        const viewports = Array.from(document.querySelectorAll('meta')).filter(node => node.name.toLowerCase() === 'viewport');
        const viewport = viewports.shift() || document.createElement('meta');
        if (viewport.name !== 'viewport') viewport.name = 'viewport';
        if (viewport.content !== viewportContent) viewport.content = viewportContent;
        for (const duplicate of viewports) duplicate.remove();
        if (!viewport.isConnected) document.head.append(viewport);
    }
    function syncScale() {
        const width = html.clientWidth || window.innerWidth;
        const deviceWidth = window.screen?.width;
        const touch = window.matchMedia('(pointer: coarse)').matches;
        const desktopPhone = touch && deviceWidth > 0 && deviceWidth <= 600 && width >= 760 && width > deviceWidth * 1.25;
        const scale = desktopPhone ? width / deviceWidth : 1;
        const value = String(scale);
        if (html.style.getPropertyValue('--yixue-page-zoom') !== value) html.style.setProperty('--yixue-page-zoom', value);
    }
    let frame;
    function scheduleScale() { window.cancelAnimationFrame(frame); frame = window.requestAnimationFrame(syncScale); }
    ensureViewport(); syncScale(); scheduleScale();
    const observer = new window.MutationObserver(() => { ensureViewport(); scheduleScale(); });
    observer.observe(document.head, { subtree: true, childList: true, attributes: true, attributeFilter: ['name', 'content'] });
    window.addEventListener('resize', scheduleScale);
    window.addEventListener('orientationchange', scheduleScale);
    return () => {
        observer.disconnect(); window.cancelAnimationFrame(frame);
        window.removeEventListener('resize', scheduleScale); window.removeEventListener('orientationchange', scheduleScale);
        style.remove(); html.style.removeProperty('--yixue-page-zoom');
        [html, body].forEach((node, index) => {
            for (const [key, value, priority] of originalStyles[index]) if (value) node.style.setProperty(key, value, priority);
        });
        if (originalMarker === null) html.removeAttribute('data-yixue-dashboard-page');
        else html.setAttribute('data-yixue-dashboard-page', originalMarker);
    };
}

module.exports = prepareDashboardPage;
},

"ui/dashboard.css": function (module, exports, require) {
module.exports = [
    ".yixue-dashboard {",
    "    --canvas: #f5f7fb;",
    "    --surface: #fff;",
    "    --ink: #1d2a40;",
    "    --secondary: #64748b;",
    "    --blue: #3478f6;",
    "    --green: #21967d;",
    "    --line: #e9edf4;",
    "    --log-height: clamp(230px, calc(100dvh - 540px), 420px);",
    "    width: 100%;",
    "    min-width: 0;",
    "    min-height: 100vh;",
    "    min-height: calc(100dvh / var(--yixue-page-zoom, 1));",
    "    color: var(--ink);",
    "    background: var(--canvas);",
    "    font: 14px/1.6 -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Microsoft YaHei\", sans-serif;",
    "    -webkit-font-smoothing: antialiased;",
    "}",
    ".yixue-dashboard *, .yixue-dashboard *::before, .yixue-dashboard *::after { box-sizing: border-box; }",
    ".yixue-dashboard a { color: #4374bf; text-decoration: none; }",
    ".yixue-dashboard a:hover { text-decoration: underline; }",
    ".yixue-dashboard [hidden] { display: none !important; }",
    ".yixue-dashboard h1, .yixue-dashboard h2, .yixue-dashboard p { margin: 0; }",
    ".yixue-dashboard button, .yixue-dashboard input { font: inherit; }",
    ".yixue-dashboard button { cursor: pointer; touch-action: manipulation; }",
    ".yixue-dashboard button:disabled { cursor: wait; opacity: .55; }",
    ".yixue-dashboard button:focus-visible, .yixue-dashboard input:focus-visible, .yixue-dashboard summary:focus-visible {",
    "    outline: 3px solid #8bb7ff;",
    "    outline-offset: 3px;",
    "}",
    ".yixue-dashboard .container-fluid { width: 100%; min-width: 0; max-width: 1400px; margin: 0 auto; padding: 20px 24px 14px; }",
    ".yixue-topbar { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 24px; margin-bottom: 18px; }",
    ".yixue-brand { display: flex; align-items: center; gap: 10px; padding-right: 24px; border-right: 1px solid #dde4ee; }",
    ".yixue-brand-mark { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; }",
    ".yixue-brand-mark img { display: block; width: 100%; height: 100%; object-fit: contain; border-radius: 9px; }",
    ".yixue-brand-name { font-size: 15px; font-weight: 650; }",
    ".yixue-brand-subtitle { display: block; margin-top: -1px; color: var(--secondary); font-size: 11px; }",
    ".yixue-page-heading { min-width: 0; }",
    ".yixue-eyebrow { display: block; margin-bottom: 1px; color: var(--secondary); font-size: 11px; }",
    ".yixue-dashboard #yixue-course-name { font-size: 22px; font-weight: 650; line-height: 1.4; letter-spacing: -.4px; overflow-wrap: anywhere; }",
    ".yixue-dashboard .yixue-connection-status {",
    "    display: inline-flex; align-items: center; gap: 7px; padding: 5px 11px;",
    "    border: 1px solid #dde3ed; border-radius: 99px; color: #66758a; background: #fff;",
    "    font-size: 11px; font-weight: 550; white-space: nowrap;",
    "}",
    ".yixue-dashboard .yixue-connection-status::before { content: \"\"; width: 6px; height: 6px; border-radius: 50%; background: #9aa5b5; }",
    ".yixue-dashboard .yixue-connection-status[data-connected=\"true\"] { color: #257b61; border-color: #d8eee5; background: #eff9f4; }",
    ".yixue-dashboard .yixue-connection-status[data-connected=\"true\"]::before { background: #30a27c; }",
    ".yixue-dashboard-columns { display: grid; grid-template-columns: 372px minmax(0, 1fr); gap: 18px; align-items: start; }",
    ".yixue-dashboard-column { min-width: 0; display: grid; gap: 16px; }",
    ".yixue-dashboard .card { min-width: 0; background: var(--surface); border: 1px solid #e2e8f1; border-radius: 15px; box-shadow: 0 3px 14px #20355a03; overflow: hidden; }",
    ".yixue-dashboard .card-body { padding: 18px; }",
    ".yixue-card-heading { display: flex; align-items: center; gap: 10px; min-height: 24px; margin-bottom: 14px; }",
    ".yixue-dashboard .yixue-card-title { font-size: 16px; font-weight: 650; letter-spacing: -.2px; }",
    ".yixue-card-caption { margin-left: auto; font-size: 11px; color: var(--secondary); }",
    ".yixue-task-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }",
    ".yixue-dashboard .btn {",
    "    display: inline-flex; position: relative; align-items: center; justify-content: center; gap: 8px;",
    "    min-height: 44px; padding: 8px 14px; border: 1px solid transparent; border-radius: 9px;",
    "    font-weight: 550; font-size: 13px; white-space: nowrap; overflow: hidden;",
    "    transition: background .18s ease, border-color .18s ease, box-shadow .18s ease, transform .15s ease;",
    "}",
    ".yixue-dashboard .btn::after { content: \"\"; position: absolute; inset: 0; pointer-events: none; background: currentColor; opacity: 0; transition: opacity .25s; }",
    ".yixue-dashboard .btn:active:not(:disabled) { transform: translateY(1px) scale(.985); }",
    ".yixue-dashboard .btn:active:not(:disabled)::after { opacity: .09; transition-duration: 0s; }",
    ".yixue-task-grid > .btn { min-height: 45px; width: 100%; justify-content: space-between; padding: 10px 12px; color: #69788e; background: #f7f8fb; border-color: #edf0f5; font-size: 13px; }",
    ".yixue-task-grid > .btn:hover { border-color: #cad9f0; background: #f0f5fc; }",
    ".yixue-task-grid > .btn-primary { color: #3166b7; border-color: #dce8ff; background: #f0f5ff; }",
    ".yixue-task-grid > .btn-primary:hover { border-color: #b6cefa; background: #e8f0ff; }",
    ".yixue-toggle-track { position: relative; flex-shrink: 0; width: 30px; height: 18px; border-radius: 99px; background: #d3dae5; transition: background .22s ease; }",
    ".yixue-toggle-track::after { content: \"\"; position: absolute; left: 2px; top: 2px; width: 14px; height: 14px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px #21355720; transition: transform .24s cubic-bezier(.2, .8, .2, 1.2); }",
    ".yixue-dashboard .btn-primary .yixue-toggle-track { background: var(--blue); }",
    ".yixue-dashboard .btn-primary .yixue-toggle-track::after { transform: translateX(12px); }",
    ".yixue-run-actions { display: grid; grid-template-columns: 1.2fr 1fr; gap: 8px; margin-top: 16px; }",
    ".yixue-dashboard .btn-success { color: #fff; background: var(--blue); border-color: var(--blue); }",
    ".yixue-dashboard .btn-success:hover:not(:disabled) { background: #2466df; border-color: #2466df; box-shadow: 0 3px 8px #3478f629; }",
    ".yixue-dashboard .btn-outline-primary { color: #3b6bb9; background: #f0f5ff; border-color: #e1eaff; }",
    ".yixue-dashboard .btn-outline-primary:hover:not(:disabled) { background: #e6eeff; border-color: #cbdcff; }",
    ".yixue-run-actions .btn-success::before { content: \"\"; width: 10px; height: 11px; background: currentColor; clip-path: polygon(12% 0, 100% 50%, 12% 100%); }",
    ".yixue-dashboard[data-running=\"true\"] .yixue-run-actions .btn-success { background: #c14d61; border-color: #c14d61; }",
    ".yixue-dashboard[data-running=\"true\"] .yixue-run-actions .btn-success::before {",
    "    width: 11px; height: 11px; background: currentColor; clip-path: none; border: 0; border-radius: 2px;",
    "}",
    "@keyframes yixue-control-spin { to { transform: rotate(360deg); } }",
    ".yixue-dashboard input {",
    "    min-width: 0; height: 36px; padding: 7px 10px; color: #3b4960; background: #fafbfd;",
    "    border: 1px solid #e0e6ef; border-radius: 8px; font-size: 12px; font-variant-numeric: tabular-nums;",
    "    transition: border-color .18s, background .18s;",
    "}",
    ".yixue-dashboard input:focus { border-color: #84adf8; background: #fff; }",
    ".yixue-dashboard input[readonly] { color: #60718c; }",
    ".yixue-dashboard .yixue-account { display: grid; gap: 12px; padding-bottom: 14px; margin-bottom: 14px; border-bottom: 1px solid var(--line); }",
    ".yixue-dashboard .yx-account-field { min-width: 0; padding: 0; border: 0; border-radius: 0; background: transparent; }",
    ".yixue-dashboard .yx-account-label { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 0 6px; color: #65748a; font-size: 12px; font-weight: 550; }",
    ".yixue-dashboard .yx-input-row { display: flex; align-items: center; flex-wrap: nowrap; gap: 7px; }",
    ".yixue-dashboard .yx-input-row > input { flex: 1 1 0; width: 100%; min-width: 0; }",
    ".yixue-dashboard .yx-button {",
    "    display: inline-flex; align-items: center; justify-content: center; min-height: 36px; flex-shrink: 0;",
    "    padding: 7px 10px; border: 1px solid #e0e8f8; border-radius: 8px; color: #366bbb; background: #f0f5ff;",
    "    font-size: 11px; font-weight: 550; white-space: nowrap; transition: background .18s, transform .15s;",
    "}",
    ".yixue-dashboard .yx-button:hover { background: #e4edff; }",
    ".yixue-dashboard .yx-button:active { transform: scale(.97); }",
    ".yixue-dashboard .yx-refresh { border: 0; padding: 4px 0; color: #3c73c9; background: none; font-size: 11px; white-space: nowrap; }",
    ".yixue-dashboard .yx-refresh:hover { color: #205ab5; text-decoration: underline; }",
    ".yixue-dashboard .yx-account-link { padding: 0; font-weight: 500; }",
    ".yixue-dashboard .yx-balance-line { position: relative; }",
    ".yixue-dashboard .yx-balance-line > input { width: 100%; padding-right: 80px; }",
    ".yixue-dashboard .yx-balance-line > .yx-refresh { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); }",
    ".yixue-dashboard .yx-error { margin-top: 5px; color: #b54754; font-size: 11px; overflow-wrap: anywhere; }",
    ".yixue-dashboard .yx-error:empty { display: none; }",
    ".yixue-config-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }",
    ".yixue-config-field { min-width: 0; }",
    ".yixue-config-field label { display: block; margin-bottom: 5px; color: #65748a; font-size: 12px; }",
    ".yixue-config-field input { width: 100%; }",
    ".yixue-number-field { position: relative; }",
    ".yixue-number-field input { padding-right: 34px; }",
    ".yixue-field-suffix { position: absolute; top: 7px; right: 13px; color: #8a97ab; font-size: 12px; pointer-events: none; }",
    ".yixue-answer-options { display: grid; gap: 10px; margin-bottom: 14px; }",
    ".yixue-answer-option { display: flex; align-items: flex-start; gap: 8px; cursor: pointer; }",
    ".yixue-advanced-box { margin: 0 0 14px; padding: 10px 12px; border: 1px solid #e4eaf3; border-radius: 10px; background: #f8fafd; }",
    ".yixue-advanced-box > summary { cursor: pointer; color: #366bbb; font-size: 12px; font-weight: 600; list-style: none; }",
    ".yixue-advanced-box[open] > summary { margin-bottom: 10px; }",
    ".yixue-dashboard .yixue-answer-option input { width: 15px; height: 15px; flex: 0 0 15px; margin: 3px 0 0; padding: 0; accent-color: var(--blue); }",
    ".yixue-answer-option strong { display: block; color: #53657f; font-size: 12px; font-weight: 550; }",
    ".yixue-answer-option small { display: block; margin-top: 2px; color: var(--secondary, #65748a); font-size: 11px; line-height: 1.7; }",
    ".yixue-awake-option { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line); }",
    ".yixue-option-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 12px; align-items: start; }",
    "@media (max-width: 420px) { .yixue-option-pair { grid-template-columns: 1fr; } }",
    ".yixue-awake-status { display: block; margin-top: 4px; color: var(--secondary); font-size: 11px; overflow-wrap: anywhere; }",
    ".yixue-awake-status[data-state=\"active\"] { color: #268267; }",
    ".yixue-awake-status[data-state=\"blocked\"], .yixue-awake-status[data-state=\"released\"] { color: #a47728; }",
    ".yixue-save-row { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; padding-top: 12px; border-top: 1px solid var(--line); }",
    ".yixue-save-row .btn { min-height: 36px; padding: 6px 12px; font-size: 12px; }",
    ".yixue-save-hint { color: var(--secondary); font-size: 10px; }",
    ".yixue-overview .yixue-card-heading { margin-bottom: 16px; }",
    ".yixue-run-state { display: inline-flex; align-items: center; gap: 6px; margin-left: auto; padding: 3px 9px; border-radius: 99px; color: #73829a; background: #f1f4f8; font-size: 10px; font-variant-numeric: tabular-nums; white-space: nowrap; }",
    ".yixue-run-state::before { content: \"\"; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }",
    ".yixue-dashboard[data-running=\"true\"] .yixue-run-state { color: #3173e0; background: #edf4ff; }",
    ".yixue-overview-detail { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; }",
    ".yixue-course-overall, .yixue-current-resource { display: flex; align-items: center; gap: 16px; min-width: 0; }",
    ".yixue-course-overall { padding-right: 20px; border-right: 1px solid var(--line); }",
    ".yixue-progress-ring { --ring-color: var(--blue); position: relative; flex: 0 0 120px; width: 120px; height: 120px; }",
    ".yixue-progress-ring[data-tone=\"green\"] { --ring-color: var(--green); }",
    ".yixue-progress-ring[data-status=\"confirmed\"] { --ring-color: var(--green); }",
    ".yixue-progress-ring[data-status=\"failed\"] { --ring-color: #cf5969; }",
    ".yixue-progress-ring svg { display: block; width: 100%; height: 100%; overflow: visible; transform: rotate(-90deg); }",
    ".yixue-progress-ring circle { fill: none; stroke-width: 7; }",
    ".yixue-ring-track { stroke: #eef2f7; }",
    ".yixue-ring-arc { stroke: var(--ring-color); stroke-linecap: round; transition: stroke-dashoffset .55s cubic-bezier(.2, .8, .2, 1), stroke .25s, opacity .2s; }",
    ".yixue-ring-center { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 1px; pointer-events: none; }",
    ".yixue-ring-value { color: var(--ink); font-size: 28px; font-weight: 650; line-height: 1.3; letter-spacing: -1px; font-variant-numeric: tabular-nums; }",
    ".yixue-ring-caption { color: var(--secondary); font-size: 11px; }",
    ".yixue-progress-copy { min-width: 0; flex: 1; }",
    ".yixue-progress-title { display: block; color: var(--secondary); font-size: 11px; }",
    ".yixue-chapter-count { display: block; margin-top: 5px; font-size: 19px; font-weight: 600; letter-spacing: -.3px; font-variant-numeric: tabular-nums; }",
    ".yixue-dashboard .yixue-progress-note { color: var(--secondary); font-size: 11px; line-height: 1.8; margin-top: 5px; }",
    ".yixue-resource-heading { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 10px; margin-bottom: 5px; }",
    ".yixue-dashboard #yixue-current-task { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: anywhere; font-size: 14px; line-height: 1.5; font-weight: 600; }",
    ".yixue-current-chapter { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; margin-top: 3px; overflow-wrap: anywhere; color: var(--secondary); font-size: 11px; line-height: 1.6; }",
    ".yixue-task-status { color: #8290a5; background: #f4f6f9; border-radius: 4px; padding: 0 5px; font-size: 10px; white-space: nowrap; }",
    ".yixue-task-status[data-status=\"running\"] { color: #3977d8; background: #edf4ff; }",
    ".yixue-task-status[data-status=\"confirmed\"] { color: #26866b; background: #eef8f2; }",
    ".yixue-task-status[data-status=\"failed\"] { color: #bc4c5c; background: #fff0f2; }",
    ".yixue-dashboard #yixue-video-remaining { margin-top: 7px; color: #4e79b7; font-size: 11px; font-variant-numeric: tabular-nums; }",
    ".yixue-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 18px; padding: 12px 0 10px; border-top: 1px solid var(--line); gap: 14px; }",
    ".yixue-stat { display: flex; align-items: baseline; gap: 8px; min-width: 0; }",
    ".yixue-stat-label { color: var(--secondary); font-size: 11px; white-space: nowrap; }",
    ".yixue-stat-value { margin-left: auto; font-size: 20px; line-height: 1.3; font-weight: 600; font-variant-numeric: tabular-nums; }",
    ".yixue-stat:nth-child(2) .yixue-stat-value, .yixue-stat:nth-child(4) .yixue-stat-value { color: var(--green); }",
    ".yixue-stat-value.accent { color: var(--blue); }",
    ".yixue-dashboard .yixue-summary-line { margin-top: 2px; color: var(--secondary); font-size: 11px; overflow-wrap: anywhere; }",
    ".yixue-log-count { color: #7988a0; background: #f2f5fa; font-size: 10px; white-space: nowrap; padding: 2px 7px; border-radius: 5px; }",
    ".yixue-activity-card .card-body { padding-bottom: 8px; }",
    ".yixue-activity-card .yixue-card-heading { margin-bottom: 12px; }",
    ".yixue-log-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; padding: 10px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }",
    ".yixue-log-filters { display: flex; gap: 2px; padding: 3px; background: #f1f4f8; border-radius: 8px; }",
    ".yixue-log-filters button { min-height: 26px; padding: 2px 11px; border: 0; border-radius: 6px; background: transparent; color: #75849b; font-size: 11px; transition: color .16s, background .16s, box-shadow .16s, transform .16s; }",
    ".yixue-log-filters button:hover { color: #326dcc; background: #e7eefb; }",
    ".yixue-log-filters button:active { transform: scale(.95); }",
    ".yixue-log-filters button[aria-pressed=\"true\"] { color: #326dcc; background: #fff; box-shadow: 0 1px 4px #233d6410; }",
    ".yixue-log-follow { display: flex; align-items: center; gap: 5px; margin-left: auto; color: var(--secondary); font-size: 11px; cursor: pointer; white-space: nowrap; }",
    ".yixue-dashboard .yixue-log-follow input { width: 13px; height: 13px; padding: 0; margin: 0; accent-color: var(--blue); }",
    ".yixue-log-clear { padding: 4px 0 4px 5px; border: 0; border-radius: 3px; background: none; color: #8090a7; font-size: 11px; }",
    ".yixue-log-clear:hover { color: #bb4f5e; }",
    ".yixue-log { height: var(--log-height); overflow: auto; scrollbar-width: thin; scrollbar-color: #d6deeb transparent; overflow-wrap: anywhere; font-size: 12px; line-height: 1.8; scroll-padding-bottom: 12px; overscroll-behavior: contain; }",
    ".yixue-dashboard .yixue-log-line { display: grid; grid-template-columns: 55px 35px minmax(0, 1fr); gap: 10px; align-items: start; padding: 12px 2px; border-bottom: 1px solid #edf1f6; }",
    ".yixue-log-line time { padding-top: 1px; color: #718098; font-size: 10px; font-variant-numeric: tabular-nums; }",
    ".yixue-log-badge { padding: 1px 4px; color: #798ba4; background: #f0f3f8; border-radius: 4px; font-size: 10px; text-align: center; }",
    ".yixue-log-message { color: #53657e; }",
    ".yixue-log-line[data-tone=\"success\"] .yixue-log-badge { color: #268267; background: #edf8f2; }",
    ".yixue-log-line[data-tone=\"warning\"] .yixue-log-badge { color: #a4772b; background: #fff6e6; }",
    ".yixue-log-line[data-tone=\"error\"] .yixue-log-badge { color: #bc4c5a; background: #fff0f2; }",
    ".yixue-log-line[data-tone=\"error\"] .yixue-log-message { color: #ad4d5b; }",
    ".yixue-dashboard .yixue-log-empty { display: flex; align-items: center; justify-content: center; min-height: var(--log-height); padding: 20px; color: #8c9ab0; font-size: 12px; text-align: center; }",
    ".yixue-log.is-empty { height: 0; }",
    ".yixue-footer { padding: 14px 0 0; color: #92a0b4; font-size: 10px; text-align: center; }",
    "@media (max-width: 1100px) {",
    "    .yixue-dashboard .container-fluid { padding: 20px; }",
    "    .yixue-dashboard-columns { grid-template-columns: 320px minmax(0, 1fr); gap: 16px; }",
    "    .yixue-progress-ring { flex-basis: 96px; width: 96px; height: 96px; }",
    "    .yixue-ring-value { font-size: 25px; }",
    "    .yixue-overview-detail { gap: 14px; }",
    "    .yixue-course-overall, .yixue-current-resource { gap: 10px; }",
    "    .yixue-course-overall { padding-right: 14px; }",
    "    .yixue-stat { display: block; }",
    "    .yixue-stat-label { display: block; font-size: 9px; }",
    "    .yixue-stat-value { display: block; margin-top: 4px; }",
    "}",
    "@media (max-width: 900px), (max-device-width: 600px) and (pointer: coarse) {",
    "    .yixue-dashboard { --log-height: 300px; }",
    "    .yixue-dashboard .container-fluid { max-width: 760px; }",
    "    .yixue-dashboard-columns { display: flex; flex-direction: column; gap: 14px; }",
    "    .yixue-dashboard-column { display: contents; }",
    "    .yixue-dashboard .card { width: 100%; }",
    "    .yixue-task-card { order: 0; }",
    "    .yixue-overview { order: 1; }",
    "    .yixue-activity-card { order: 2; }",
    "    .yixue-config-card { order: 3; }",
    "    .yixue-task-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }",
    "    .yixue-stat { display: flex; }",
    "    .yixue-stat-label { font-size: 10px; }",
    "    .yixue-stat-value { margin-top: 0; }",
    "    .yixue-progress-ring { flex-basis: 112px; width: 112px; height: 112px; }",
    "}",
    "@media (max-width: 560px), (max-device-width: 600px) and (pointer: coarse) {",
    "    .yixue-dashboard .container-fluid { padding: 16px 12px calc(90px + env(safe-area-inset-bottom)); }",
    "    .yixue-topbar { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 16px; }",
    "    .yixue-brand { flex: 1; padding: 0; border: 0; }",
    "    .yixue-brand-name { font-size: 14px; }",
    "    .yixue-brand-subtitle { font-size: 10px; }",
    "    .yixue-brand-mark { width: 32px; height: 32px; }",
    "    .yixue-page-heading { order: 1; width: 100%; padding-top: 12px; border-top: 1px solid #e1e7f0; }",
    "    .yixue-dashboard #yixue-course-name { font-size: 22px; }",
    "    .yixue-dashboard .card-body { padding: 16px; }",
    "    .yixue-dashboard .yixue-card-title { font-size: 16px; }",
    "    .yixue-card-caption { font-size: 12px; }",
    "    .yixue-overview { order: 0; }",
    "    .yixue-task-card { order: 1; }",
    "    .yixue-task-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }",
    "    .yixue-overview-detail { grid-template-columns: minmax(0, 1fr); gap: 14px; }",
    "    .yixue-course-overall { padding: 0 0 14px; border-right: 0; border-bottom: 1px solid var(--line); }",
    "    .yixue-course-overall, .yixue-current-resource { gap: 18px; }",
    "    .yixue-progress-ring { flex-basis: 96px; width: 96px; height: 96px; }",
    "    .yixue-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; margin-top: 14px; }",
    "    .yixue-stat { display: flex; align-items: center; }",
    "    .yixue-stat-label { font-size: 12px; white-space: normal; }",
    "    .yixue-stat-value { display: block; margin-top: 0; font-size: 22px; }",
    "    .yixue-progress-title, .yixue-dashboard .yixue-progress-note, .yixue-current-chapter, .yixue-dashboard #yixue-video-remaining, .yixue-dashboard .yixue-summary-line { font-size: 12px; }",
    "    .yixue-dashboard #yixue-current-task { font-size: 15px; }",
    "    .yixue-run-state, .yixue-task-status, .yixue-log-count { font-size: 11px; }",
    "    .yixue-log-toolbar { gap: 7px; }",
    "    .yixue-log-filters button { padding: 3px 8px; }",
    "    .yixue-log-follow, .yixue-log-clear, .yixue-log-filters button { font-size: 12px; }",
    "    .yixue-log { font-size: 13px; }",
    "    .yixue-log-line time, .yixue-log-badge { font-size: 11px; }",
    "    .yixue-dashboard .yixue-log-line { grid-template-columns: 48px 32px minmax(0, 1fr); gap: 6px; }",
    "    .yixue-activity-card .card-body { padding-bottom: 6px; }",
    "    .yixue-run-actions { position: fixed; z-index: 100; left: 0; right: 0; bottom: 0; margin: 0; padding: 10px 12px calc(10px + env(safe-area-inset-bottom)); background: #fffffff2; border-top: 1px solid var(--line); box-shadow: 0 -5px 20px #263d640d; backdrop-filter: blur(12px); }",
    "    .yixue-run-actions .btn { min-height: 46px; font-size: 14px; }",
    "    .yixue-dashboard input { height: 44px; font-size: 16px; }",
    "    .yixue-field-suffix { top: 50%; transform: translateY(-50%); }",
    "    .yixue-dashboard .yx-account-label, .yixue-config-field label, .yixue-answer-option strong { font-size: 13px; }",
    "    .yixue-answer-option small, .yixue-awake-status, .yixue-save-hint { font-size: 12px; }",
    "    .yixue-dashboard .yx-button, .yixue-dashboard .yixue-save-row .btn { min-height: 44px; }",
    "    .yixue-dashboard .yx-refresh { min-height: 40px; display: inline-flex; align-items: center; }",
    "    .yixue-log-toolbar { flex-wrap: wrap; }",
    "    .yixue-log-filters button { min-height: 44px; }",
    "    .yixue-log-clear, .yixue-log-follow { min-height: 40px; display: flex; align-items: center; }",
    "    .yixue-card-heading { flex-wrap: wrap; }",
    "}",
    "@media (prefers-reduced-motion: reduce) {",
    "    .yixue-dashboard *, .yixue-dashboard *::before, .yixue-dashboard *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }",
    "}",
    ""
].join("\n");
},

"ui/dashboard.js": function (module, exports, require) {
'use strict';

const { element, button, brand } = require('./dom');
const createAccountView = require('./account');
const createTaskLog = require('./task-log');
const createProgressRing = require('./progress-ring');
const { abortError } = require('../core/primitives');
const connectionStatus = require('./connection');
const createScreenAwake = require('../core/screen-awake');
const createProductInfo = require('./product-info');
const product = require('../core/product');

function formatRuntime(seconds) {
    if (seconds < 60) return seconds + '秒';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return minutes + '分';
    const remainder = minutes % 60;
    return Math.floor(minutes / 60) + '小时' + (remainder ? remainder + '分' : '');
}

function createDashboard(context, { courseName = '课程任务', onRun, onConnect, onRefreshProgress }) {
    const { document, window, root, bank, settings, access, logoUrl, modal, saveToken, connect } = context;
    const main = element(document, 'main', { id: 'yixue-course-dashboard', className: 'yixue-dashboard' });
    const container = element(document, 'div', { className: 'container-fluid' });
    const status = element(document, 'span', { className: 'yixue-connection-status' });
    const heading = element(document, 'div', { className: 'yixue-page-heading' }, [
        element(document, 'span', { className: 'yixue-eyebrow', text: '当前课程' }),
        element(document, 'h1', { id: 'yixue-course-name', text: courseName, title: courseName }),
    ]);
    const topbar = element(document, 'header', { className: 'yixue-topbar' }, [
        element(document, 'div', { className: 'yixue-brand' }, [brand(document, logoUrl, 'yixue-brand-mark'),
            element(document, 'div', {}, [element(document, 'span', { className: 'yixue-brand-name', text: product.brand }), element(document, 'span', { className: 'yixue-brand-subtitle', text: '课程任务控制台' })]),
        ]), heading, status,
    ]);
    const columns = element(document, 'div', { className: 'yixue-dashboard-columns' });
    const controls = element(document, 'aside', { className: 'yixue-dashboard-column yixue-controls', 'aria-label': '任务控制与配置' });
    const reports = element(document, 'div', { className: 'yixue-dashboard-column yixue-reports' });
    function card(title, caption = '') {
        const body = element(document, 'div', { className: 'card-body' }, [element(document, 'div', { className: 'yixue-card-heading' }, [
            element(document, 'h2', { className: 'yixue-card-title', text: title }), element(document, 'span', { className: 'yixue-card-caption', text: caption }),
        ])]);
        return { element: element(document, 'section', { className: 'card' }, [body]), body };
    }
    const tasks = card('任务设置', '开关对后续任务生效');
    tasks.element.classList.add('yixue-task-card');
    const taskGrid = element(document, 'div', { className: 'yixue-task-grid' });
    const toggleNodes = new Map();
    const toggleDefinitions = [
        ['doVideo', '视频任务', true], ['doDocument', '文档任务', true], ['doWork', '章节测验', true],
        ['doLive', '直播任务', true], ['doRenwu', '任务引擎', false], ['doNoMission', '非任务点', false],
    ];
    function refreshSettings() {
        for (const [key, , fallback] of toggleDefinitions) {
            const enabled = settings.get(key, fallback) === true;
            const node = toggleNodes.get(key);
            node.setAttribute('aria-checked', String(enabled));
            node.classList.toggle('btn-primary', enabled);
            node.classList.toggle('btn-light', !enabled);
        }
        autoSubmit.checked = settings.get('autoSubmit', true) === true;
        keepAwake.checked = settings.get('keepAwake', true) === true;
        account.render();
        screenAwake.update({ enabled: keepAwake.checked });
    }
    for (const [key, label] of toggleDefinitions) {
        const toggle = button(document, '', () => {
            settings.set(key, toggle.getAttribute('aria-checked') !== 'true');
            refreshSettings();
        }, { id: key, className: 'btn', role: 'switch', 'aria-label': label, 'aria-checked': 'false' });
        toggle.append(element(document, 'span', { text: label }), element(document, 'span', { className: 'yixue-toggle-track', 'aria-hidden': 'true' }));
        toggleNodes.set(key, toggle);
        taskGrid.append(toggle);
    }
    const activityLog = createTaskLog(document);
    const { log } = activityLog;
    const runState = element(document, 'span', { className: 'yixue-run-state', role: 'status', text: '待开始' });
    const awakeStatus = element(document, 'span', { className: 'yixue-awake-status', role: 'status', 'aria-live': 'polite' });
    const screenAwake = createScreenAwake({ document, window, onChange: state => {
        awakeStatus.dataset.state = state;
        awakeStatus.textContent = ({ idle: '任务开始后自动保持亮屏', disabled: '保持亮屏已关闭', requesting: '正在申请保持亮屏…', active: '已保持亮屏', background: '已切到后台，返回页面后恢复亮屏', unavailable: '浏览器不支持保持亮屏，请手动延长自动锁屏时间', blocked: '保持亮屏未获允许，请保持页面在前台', released: '系统已释放亮屏保护，返回页面后重试' })[state];
    } });
    const keepAwake = element(document, 'input', { id: 'yixue-option-keepAwake', type: 'checkbox', checked: settings.get('keepAwake', true) === true });
    keepAwake.addEventListener('change', () => {
        settings.set('keepAwake', keepAwake.checked);
        settings.set('bgAudioKeepAlive', keepAwake.checked);
        screenAwake.update({ enabled: keepAwake.checked });
    });
    const autoSubmit = element(document, 'input', { id: 'yixue-option-autoSubmit', type: 'checkbox' });
    autoSubmit.addEventListener('change', () => settings.set('autoSubmit', autoSubmit.checked));
    const awakeOption = element(document, 'div', { className: 'yixue-awake-option yixue-option-pair' }, [
        element(document, 'label', { className: 'yixue-answer-option', htmlFor: keepAwake.id }, [keepAwake, element(document, 'span', {}, [
            element(document, 'strong', { text: '亮屏与后台保活' }),
            awakeStatus,
        ])]),
        element(document, 'label', { className: 'yixue-answer-option', htmlFor: autoSubmit.id }, [autoSubmit, element(document, 'span', {}, [
            element(document, 'strong', { text: '章节测验达标后提交' }),
            element(document, 'span', { className: 'yixue-awake-status', text: '按匹配率达标自动提交' }),
        ])]),
    ]);
    let running = false, runController = null, runTimer = null, nightNotice = null;
    function requestRun(challenge) {
        if (running) { screenAwake.update({ running: false }); runController?.abort(abortError()); return; }
        if (nightNotice) return;
        const hour = new Date().getHours();
        if (hour >= 8 && hour < 20) { void run(challenge); return; }
        const notice = modal.open({
            id: 'yixue-night-warning', title: '夜间运行提醒', compact: true,
            onClose: proceed => { nightNotice = null; if (proceed === true) void run(challenge); },
        });
        nightNotice = notice;
        notice.sheet.setAttribute('aria-describedby', 'yixue-night-warning-message');
        notice.sheet.append(
            element(document, 'p', { id: 'yixue-night-warning-message', className: 'yx-notice-warning', text: '晚上运行可能会导致学习进度清零哦，建议早上八点再开始学习。' }),
            element(document, 'div', { className: 'yx-input-row' }, [
                button(document, '取消', () => notice.close(), { className: 'yx-button yx-quiet' }),
                button(document, '继续运行', () => notice.close(true), { className: 'yx-button yx-primary' }),
            ]),
        );
    }
    async function run(challenge) {
        const controller = new AbortController();
        runController = controller;
        setRunning(true);
        try { await onRun?.({ challenge, signal: controller.signal }); }
        catch (failure) {
            if (controller.signal.aborted || failure?.name === 'AbortError') activityLog.append('任务已停止，可重新开始。');
            else activityLog.append(`任务执行失败：${failure?.message || failure}`, 'error');
        }
        finally { if (runController === controller) { runController = null; setRunning(false); refreshSettings(); } }
    }
    const start = button(document, '开始运行', () => requestRun(false), { id: 'yixue-run-course', className: 'btn btn-success' });
    const challenge = button(document, '挑战模式', () => requestRun(true), { id: 'yixue-run-challenge', className: 'btn btn-outline-primary' });
    function setRunning(value, options = {}) {
        running = Boolean(value);
        screenAwake.update({ running });
        start.disabled = false;
        challenge.disabled = running;
        refreshProgress.disabled = running;
        start.textContent = running ? '停止运行' : '开始运行';
        start.setAttribute('aria-label', start.textContent);
        main.dataset.running = String(running);
        clearInterval(runTimer); runTimer = null;
        if (running) {
            const startedAt = window.performance.now();
            runTimer = setInterval(() => {
                const seconds = Math.floor((window.performance.now() - startedAt) / 1000);
                const label = '运行中 · ' + formatRuntime(seconds);
                if (runState.textContent !== label) runState.textContent = label;
            }, 1000);
        }
        runState.textContent = running ? '运行中' : '本轮已结束';
        if (!running && taskStatus.dataset.status === 'running') {
            taskStatus.dataset.status = 'stopped'; taskStatus.textContent = '已结束';
            progress.element.dataset.status = 'stopped';
            resourceTitle.textContent = '上次任务';
        }
        if (options.challenge) refreshSettings();
    }
    tasks.body.append(taskGrid, awakeOption, element(document, 'div', { className: 'yixue-run-actions' }, [start, challenge]));
    const config = card('账户与配置', '保存在当前浏览器');
    config.element.classList.add('yixue-config-card');
    const account = createAccountView({ document, bank, settings, prefix: 'yixue-dashboard', onConnect: onConnect || connect, onSave: saveToken, getDisplayToken: access.getDisplayToken, dashboard: true });
    const fields = element(document, 'div', { className: 'yixue-config-fields' });
    function numericField(id, title, value, min, max, step, suffix) {
        const input = element(document, 'input', { id, type: 'number', value, min, max, step, required: true, className: 'form-control' });
        const wrapper = element(document, 'div', { className: 'yixue-config-field' }, [
            element(document, 'label', { htmlFor: id, text: title }),
            element(document, 'div', { className: 'yixue-number-field' }, [input, element(document, 'span', { className: 'yixue-field-suffix', text: suffix })]),
        ]);
        fields.append(wrapper);
        return input;
    }
    const speed = numericField('yixue-video-speed', '视频倍速', settings.get('beisu', 1), .5, 16, .25, '倍');
    const threshold = numericField('yixue-answer-threshold', '最低答案匹配率', settings.get('vgqtlv', 85), 0, 100, 1, '%');
    const saveStatus = element(document, 'span', { className: 'yixue-save-hint', role: 'status', text: '保存后应用于后续视频进度上报' });
    const saveConfig = button(document, '保存配置', () => {
        if (!speed.reportValidity() || !threshold.reportValidity()) return;
        const savedSpeed = Number(speed.value);
        settings.set('beisu', savedSpeed);
        settings.set('vgqtlv', Number(threshold.value));
        saveStatus.textContent = '已保存 · 倍速将在下次视频进度上报时应用';
        const notice = modal.open({ id: 'yixue-settings-saved', title: '配置已保存', compact: true });
        if (savedSpeed > 2) notice.sheet.append(element(document, 'p', { className: 'yx-notice-warning', text: '2倍速以上可能会导致学习进度清零' }));
        notice.sheet.append(element(document, 'p', { className: 'yx-body-copy', text: '当前视频将在下一次进度上报时直接按设定倍速应用。' }), button(document, '确定', () => notice.close(), { className: 'yx-button yx-primary' }));
    }, { id: 'yixue-save-settings', className: 'btn btn-success' });
    config.body.append(account.element, fields, element(document, 'div', { className: 'yixue-save-row' }, [saveConfig, saveStatus]));
    controls.append(tasks.element, config.element);
    const progressCard = card('任务进度');
    progressCard.element.classList.add('yixue-overview');
    const refreshProgress = button(document, '刷新进度', async () => {
        refreshProgress.disabled = true;
        try { await onRefreshProgress?.(); }
        catch (error) { activityLog.append(error?.name === 'AbortError' ? '进度刷新已停止。' : '进度暂时无法刷新，请稍后重试。', error?.name === 'AbortError' ? 'info' : 'warning'); }
        finally { if (!destroyed) refreshProgress.disabled = running; }
    }, { id: 'yixue-refresh-progress', className: 'yx-refresh', 'aria-label': '刷新课程进度（不重新执行任务）' });
    progressCard.body.querySelector('.yixue-card-heading').append(refreshProgress, runState);
    const total = element(document, 'span', { id: 'yixue-total-count', className: 'yixue-stat-value', text: '0' });
    const unconfirmed = element(document, 'span', { id: 'yixue-unconfirmed-count', className: 'yixue-stat-value accent', text: '0' });
    const completed = element(document, 'span', { id: 'yixue-completed-count', className: 'yixue-stat-value', text: '0' });
    const confirmedTasks = element(document, 'span', { id: 'yixue-confirmed-task-count', className: 'yixue-stat-value', text: '0' });
    const stats = element(document, 'div', { className: 'yixue-stats' });
    for (const [label, value] of [['章节总数', total], ['已完成章节', completed], ['待处理章节', unconfirmed], ['本轮已完成任务', confirmedTasks]]) stats.append(element(document, 'div', { className: 'yixue-stat' }, [element(document, 'span', { className: 'yixue-stat-label', text: label }), value]));
    const chapterProgress = createProgressRing(document, { id: 'yixue-chapter-progress', labelId: 'yixue-chapter-progress-value', label: '章节完成进度', caption: '章节完成', tone: 'green' });
    const chapterProgressLabel = element(document, 'strong', { className: 'yixue-chapter-count', text: '0 / 0 章' });
    const taskName = element(document, 'strong', { id: 'yixue-current-task', text: '等待启动任务' });
    const taskStatus = element(document, 'span', { className: 'yixue-task-status', text: '待开始' });
    const resourceTitle = element(document, 'span', { className: 'yixue-progress-title', text: '当前任务' });
    const chapterName = element(document, 'span', { className: 'yixue-current-chapter', text: '启动后显示正在处理的章节与资源' });
    const summaryLabel = element(document, 'p', { id: 'yixue-run-summary', className: 'yixue-summary-line', text: '本轮暂无任务记录' });
    const dailyTimeLabel = element(document, 'p', { id: 'yixue-daily-time', className: 'yixue-progress-note', text: '' });
    const remainingLabel = element(document, 'p', { id: 'yixue-video-remaining', className: 'yixue-progress-note', role: 'status', 'aria-live': 'polite', text: '当前视频预计剩余：—' });
    const progress = createProgressRing(document, { id: 'yixue-course-progress', labelId: 'yixue-course-progress-value', label: '当前任务进度', caption: '当前任务' });
    progressCard.body.append(element(document, 'div', { className: 'yixue-overview-detail' }, [
        element(document, 'div', { className: 'yixue-course-overall' }, [chapterProgress.element,
            element(document, 'div', { className: 'yixue-progress-copy' }, [
                element(document, 'span', { className: 'yixue-progress-title', text: '章节完成进度' }), chapterProgressLabel,
                element(document, 'p', { className: 'yixue-progress-note', text: '整章必做任务全部完成后计入进度。' }),
            ])]),
        element(document, 'div', { className: 'yixue-current-resource' }, [
            progress.element, element(document, 'div', { className: 'yixue-progress-copy' }, [
                element(document, 'div', { className: 'yixue-resource-heading' }, [resourceTitle, taskStatus]),
                taskName, chapterName, remainingLabel, dailyTimeLabel,
            ])]),
    ]), stats, summaryLabel);
    const logCard = card('运行日志', '实时更新');
    const productInfo = createProductInfo(context);
    logCard.element.classList.add('yixue-activity-card');
    logCard.body.querySelector('.yixue-card-heading').append(activityLog.count);
    logCard.body.append(productInfo.element, activityLog.toolbar, log, activityLog.empty);
    reports.append(progressCard.element, logCard.element);
    columns.append(controls, reports);
    container.append(topbar, columns, element(document, 'footer', { className: 'yixue-footer' }, [element(document, 'a', { text: '易学助手官网', href: 'https://www.yxzs.love/', target: '_blank', rel: 'noopener noreferrer' }), ' · 课程任务控制台']));
    main.append(container);
    root.append(main);
    function updateConnection() {
        const current = connectionStatus(bank);
        status.dataset.connected = String(current.connected);
        status.dataset.mode = current.mode;
        status.textContent = current.label;
        status.title = current.detail;
    }
    const unsubscribe = bank.onBalanceChange(updateConnection);
    updateConnection();
    refreshSettings();
    let destroyed = false;
    return {
        element: main,
        log: activityLog.append,
        setCourseEnded(ended) {
            const titleEl = heading.querySelector('#yixue-course-name');
            if (ended && titleEl && !titleEl.textContent.includes('已结课')) titleEl.textContent = courseName + '（已结课）';
        },
        setDailyTime(info) {
            if (!info) return;
            dailyTimeLabel.textContent = `今日累计学习：${info.hours} / ${info.limit} 小时` + (info.overLimit ? '（已达预警线）' : '');
        },
        setTask({ name, chapter, status }) {
            taskName.textContent = name;
            taskName.title = name;
            chapterName.textContent = chapter ? '当前章节 · ' + chapter : '';
            chapterName.title = chapter || '';
            taskStatus.dataset.status = status;
            progress.element.dataset.status = status;
            resourceTitle.textContent = ({ running: '正在处理', confirmed: '最近完成', skipped: '最近跳过', failed: '任务异常' })[status] || '当前任务';
            taskStatus.textContent = ({ running: '处理中', confirmed: '已完成', skipped: '已跳过', failed: '失败' })[status] || '待开始';
        },
        setSummary({ confirmed = 0, skipped = 0, failed = 0, chapterIssues = 0 }) {
            confirmedTasks.textContent = String(confirmed);
            summaryLabel.textContent = `本轮完成 ${confirmed} 项 · 跳过 ${skipped} 项 · 失败 ${failed} 项` + (chapterIssues ? ` · 章节读取异常 ${chapterIssues} 项` : '');
        },
        setProgress(percent) {
            progress.setValue(percent);
        },
        setRemaining(seconds) {
            if (seconds === null || seconds === undefined || !Number.isFinite(Number(seconds))) {
                remainingLabel.textContent = '当前视频预计剩余：—';
                return;
            }
            const total = Math.max(0, Math.ceil(Number(seconds)));
            const hours = Math.floor(total / 3600), minutes = Math.floor(total % 3600 / 60), rest = total % 60;
            const text = (hours ? hours + '小时' : '') + (minutes || hours ? minutes + '分' : '') + rest + '秒';
            remainingLabel.textContent = '当前视频预计剩余：' + text;
        },
        setCounts({ total: totalValue, unconfirmed: remaining }) {
            if (totalValue !== undefined) total.textContent = String(totalValue);
            if (remaining !== undefined) unconfirmed.textContent = String(remaining);
            const done = Math.max(0, Number(total.textContent) - Number(unconfirmed.textContent));
            completed.textContent = String(done);
            chapterProgressLabel.textContent = done + ' / ' + total.textContent + ' 章';
            const value = Number(total.textContent) ? Math.round(done / Number(total.textContent) * 100) : 0;
            chapterProgress.setValue(value);
        },
        setRunning, refreshSettings,
        destroy() { if (!destroyed) { destroyed = true; nightNotice?.close(); screenAwake.destroy(); runController?.abort(abortError()); clearInterval(runTimer); unsubscribe(); account.destroy(); productInfo.destroy(); main.remove(); } },
    };
}

module.exports = createDashboard;
},

"ui/dialogs.css": function (module, exports, require) {
module.exports = [
    ".yx-modal-layer { position:fixed; inset:0; z-index:2147483600; display:flex; align-items:center; justify-content:center; padding:20px; box-sizing:border-box; background:#18213166; backdrop-filter:blur(8px); font:14px/1.6 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"Microsoft YaHei\",sans-serif; color:#1d1d1f; }",
    ".yx-modal-layer *, .yx-modal-layer *::before, .yx-modal-layer *::after { box-sizing:border-box; }",
    ".yx-modal-backdrop { position:absolute; inset:0; }",
    ".yx-course-sheet { position:relative; width:min(900px,100%); max-height:calc(100dvh - 40px); overflow:auto; background:#fff; padding:28px; border:1px solid #ffffffb3; border-radius:26px; box-shadow:0 28px 90px #111a3038; }",
    ".yx-course-sheet.yx-compact { width:min(540px,100%); }",
    ".yx-course-heading { display:flex; align-items:center; gap:12px; margin-bottom:23px; }",
    ".yx-course-mark { display:grid; place-items:center; flex-shrink:0; width:42px; height:42px; border-radius:13px; background:#007aff; color:#fff; font-size:24px; font-weight:650; }",
    ".yx-course-mark:has(img) { background:transparent; }",
    ".yx-course-mark img { display:block; width:100%; height:100%; object-fit:contain; border-radius:inherit; }",
    ".yx-course-sheet h2 { font-family:inherit; font-weight:650; font-size:21px; line-height:1.35; margin:0; color:#1d1d1f; letter-spacing:-.5px; }",
    ".yx-course-subtitle { margin:4px 0 0; color:#737b88; font-size:12px; }",
    ".yx-close { display:grid; place-items:center; width:32px; height:32px; flex-shrink:0; margin-left:auto; border:0; border-radius:50%; background:#f0f1f4; color:#7c8390; font:22px/1 sans-serif; cursor:pointer; }",
    ".yx-account-grid { display:grid; grid-template-columns:1fr 1fr; gap:18px; margin-bottom:23px; }",
    ".yx-account-field { min-width:0; padding:16px; border:1px solid #e9ecf2; border-radius:17px; background:#fafbfc; }",
    ".yx-account-label { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px; color:#606977; font-size:12px; font-weight:550; }",
    ".yx-input-row { display:flex; align-items:center; flex-wrap:wrap; gap:8px; }",
    ".yx-course-sheet input { flex:1 1 120px; min-width:0; width:100%; height:44px; padding:10px 12px; border:1px solid #e0e5ed; border-radius:11px; background:#fff; color:#465161; outline:none; font-family:inherit; font-size:13px; line-height:1.5; font-variant-numeric:tabular-nums; }",
    ".yx-course-sheet input:focus { border-color:#82b7ff; box-shadow:0 0 0 3px #007aff12; }",
    ".yx-course-sheet input[readonly] { background:#f1f3f6; color:#737c89; }",
    ".yx-course-sheet .yx-balance-line { display:flex; align-items:center; position:relative; }",
    ".yx-course-sheet .yx-balance-line input { padding-right:84px; }",
    ".yx-course-sheet .yx-balance-line .yx-refresh { position:absolute; right:12px; }",
    ".yx-token-guide { display:flex; flex-wrap:wrap; align-items:center; gap:4px 12px; margin-top:12px; color:#65748a; font-size:12px; }",
    ".yx-token-guide p { flex:1 1 175px; margin:0; }",
    ".yx-token-guide .yx-refresh { min-height:32px; font-weight:600; }",
    ".yx-token-ai { margin-top:12px; padding-top:10px; border-top:1px solid #e5eaf2; }",
    ".yx-course-sheet .yx-token-ai input[type=\"checkbox\"] { flex:0 0 16px; width:16px; height:16px; padding:0; margin:2px 0 0; accent-color:#007aff; }",
    ".yx-notice-warning { margin:0 0 16px; padding:10px 12px; border:1px solid #efdcb6; border-radius:10px; background:#fff8e9; color:#795521; font-size:13px; line-height:1.65; }",
    ".yx-course-sheet .yx-error:empty { display:none; }",
    ".yx-button { display:inline-flex; align-items:center; justify-content:center; gap:7px; min-height:44px; padding:10px 15px; flex-shrink:0; border:1px solid #e0ebfc; border-radius:11px; color:#006fe8; background:#edf4ff; text-decoration:none; white-space:nowrap; font:inherit; font-size:13px; font-weight:550; cursor:pointer; transition:background .15s,transform .15s; }",
    ".yx-button:hover { background:#e2edff; }",
    ".yx-button:active, .yx-action:active { transform:scale(.98); }",
    ".yx-button.yx-primary { border-color:#007aff; background:#007aff; color:#fff; }",
    ".yx-button.yx-quiet { background:#f1f2f5; color:#626c7b; border-color:#ebedf2; }",
    ".yx-refresh { border:0; padding:0; background:none; color:#007aff; font:inherit; font-size:11px; cursor:pointer; white-space:nowrap; }",
    ".yx-refresh:disabled { color:#9aa3b1; cursor:wait; }",
    ".yx-course-sheet [data-yixue-balance] { font-size:11px; line-height:1.7!important; margin-top:9px!important; color:#757f8d; }",
    ".yx-course-sheet .yixue-connection-status { display:inline-flex; align-items:center; gap:5px; border-radius:99px; padding:3px 8px; background:#eef0f4; color:#737c8c; font-size:10px; white-space:nowrap; }",
    ".yx-course-sheet .yixue-connection-status::before { content:\"\"; width:5px; height:5px; background:#99a1ae; border-radius:50%; }",
    ".yx-course-sheet .yixue-connection-status[data-connected=\"true\"] { color:#287246; background:#eaf7ee; }",
    ".yx-course-sheet .yixue-connection-status[data-connected=\"true\"]::before { background:#39a160; }",
    ".yx-action-heading { margin:0 0 4px; font-size:15px; font-weight:650; }",
    ".yx-body-copy { margin:0 0 17px; font-size:12px; color:#737d8c; line-height:1.8; }",
    ".yx-action-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; }",
    ".yx-action { display:flex; flex-direction:column; align-items:flex-start; gap:5px; min-width:0; padding:17px 14px; border:1px solid #e9ecf2; border-radius:17px; background:#f6f8fb; text-align:left; color:#425166; font:inherit; cursor:pointer; transition:background .15s,transform .15s; }",
    ".yx-action:hover { background:#edf3fb; }",
    ".yx-action-main { color:#fff; border-color:#007aff; background:#007aff; }",
    ".yx-action-main:hover { background:#006ce6; }",
    ".yx-action-icon { display:grid; place-items:center; width:28px; height:28px; margin-bottom:5px; border:1px solid #dfe8f6; border-radius:9px; color:#0679f4; background:#fff; font-size:15px; }",
    ".yx-action-main .yx-action-icon { color:#fff; background:#ffffff26; border-color:#ffffff22; }",
    ".yx-action-title { font-size:15px; font-weight:600; white-space:nowrap; }",
    ".yx-action-description { font-size:10px; line-height:1.7; color:#828c9c; }",
    ".yx-action-main .yx-action-description { color:#ffffffcf; }",
    ".yx-entry-footer { display:flex; align-items:center; justify-content:space-between; gap:16px; margin-top:24px; padding-top:18px; border-top:1px solid #edf0f4; }",
    ".yx-entry-footer small { color:#818a98; font-size:11px; line-height:1.8; }",
    ".yx-choice-grid { display:grid; grid-template-columns:1fr; gap:11px; margin-top:20px; }",
    ".yx-choice { display:flex; align-items:center; justify-content:space-between; gap:14px; padding:12px 14px; border:1px solid #e9ecf3; border-radius:15px; background:#f8fafe; }",
    ".yx-choice .yx-button { flex:0 0 auto; min-width:145px; }",
    ".yx-choice small { color:#7c8797; font-size:11px; line-height:1.7; }",
    ".yx-course-sheet .yx-form-input { display:block; width:100%; margin:18px 0 12px; }",
    ".yx-error { color:#b73e47; font-size:12px; min-height:20px; margin:0 0 10px; }",
    ".yx-course-sheet button:focus-visible, .yx-course-sheet a:focus-visible { outline:3px solid #83b7ff; outline-offset:3px; }",
    "@media(max-width:640px) { .yx-modal-layer { padding:14px; } .yx-course-sheet { padding:21px; border-radius:23px; max-height:calc(100dvh - 28px); } .yx-course-sheet h2 { font-size:18px; } .yx-course-mark { width:36px; height:36px; font-size:21px; border-radius:11px; } .yx-course-heading { gap:10px; margin-bottom:19px; } .yx-account-grid { grid-template-columns:1fr; gap:11px; } .yx-account-field { padding:13px; } .yx-action-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } .yx-entry-footer { align-items:flex-start; gap:12px; } .yx-choice { padding:12px; } .yx-choice .yx-button { min-width:130px; font-size:12px; } }",
    ".yx-membership { padding: 11px 12px; margin-bottom: 9px; border: 1px solid #e5eaf2; border-radius: 10px; background: #f8fafc; }",
    ".yx-member-heading { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 10px; }",
    ".yx-member-badge { display: inline-flex; align-items: center; padding: 3px 9px; border: 1px solid #dfe5ee; border-radius: 6px; color: #617084; background: #fff; font-size: 12px; font-weight: 700; letter-spacing: .2px; }",
    ".yx-member-quota { color: #53657e; font-size: 11px; font-variant-numeric: tabular-nums; }",
    ".yx-member-footer { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; margin-top: 6px; }",
    ".yx-membership .yx-member-expiry { margin: 0; font-size: 11px; color: #758196; overflow-wrap: anywhere; }",
    ".yx-membership .yx-member-ai-tip { margin: 5px 0 0; font-size: 11px; color: #b4535c; line-height: 1.5; }",
    ".yx-membership .yx-member-ai-tip[hidden] { display: none; }",
    ".yx-ai-pill { display: inline-flex; align-items: center; gap: 5px; margin-left: auto; padding: 2px 7px; border-radius: 6px; font-size: 11px; font-weight: 600; background: #eef2f7; color: #5b687b; white-space: nowrap; }",
    ".yx-ai-pill[hidden] { display: none; }",
    ".yx-ai-square { width: 8px; height: 8px; border-radius: 2px; background: #94a3b8; flex-shrink: 0; }",
    ".yx-ai-pill[data-ai-state=\"on\"] { background: #e8f8f0; color: #16794b; }",
    ".yx-ai-pill[data-ai-state=\"on\"] .yx-ai-square { background: #10b981; }",
    ".yx-ai-pill[data-ai-state=\"off\"] { background: #fef0f2; color: #b93848; }",
    ".yx-ai-pill[data-ai-state=\"off\"] .yx-ai-square { background: #ef4444; }",
    ".yx-ai-inline-toggle { display: inline-flex; align-items: center; gap: 5px; margin-left: auto; font-size: 11.5px; font-weight: 550; color: #475871; cursor: pointer; white-space: nowrap; user-select: none; }",
    ".yx-ai-inline-toggle input[type=\"checkbox\"] { width: 14px; height: 14px; margin: 0; padding: 0; accent-color: #3478f6; cursor: pointer; }",
    ".yx-balance-box { display: grid; gap: 4px; }",
    ".yx-usage-inline { margin: 2px 2px 0; font-size: 11px; color: #758196; }",
    ".yx-usage-inline[hidden] { display: none; }",
    ".yx-membership[data-level=\"1\"] .yx-member-badge { color: #82530d; border-color: #edd498; background: #fff2ca; }",
    ".yx-membership[data-level=\"2\"] .yx-member-badge { color: #6940ab; border-color: #dcc6f5; background: #f1e7ff; }",
    ".yx-membership[data-level=\"3\"] .yx-member-badge { color: #f3d389; border-color: #463b27; background: #29272e; }",
    ".yx-membership[data-level=\"member\"] .yx-member-badge { color: #287859; border-color: #bfdfce; background: #eaf7f0; }",
    ".yx-membership .yx-member-route { margin: 7px 0 0; color: #947025; font-size: 11px; line-height: 1.7; }",
    ".yx-membership[data-status=\"error\"] { border-color: #efd5da; }",
    ".yx-membership[data-status=\"error\"][data-level=\"0\"] .yx-member-badge { color: #a44050; border-color: #efd5da; background: #fff1f3; }",
    ".yixue-connection-status[data-mode=\"error\"] { color: #a44050 !important; border-color: #efd5da !important; background: #fff1f3 !important; }",
    ".yixue-connection-status[data-mode=\"error\"]::before { background: #c45b6c !important; }",
    "@media(max-width:640px) {",
    "    .yx-course-sheet input:not([type=\"checkbox\"]) { font-size:16px; min-height:44px; }",
    "    .yx-course-sheet .yx-choice { flex-wrap:wrap; }",
    "    .yx-course-sheet .yx-choice .yx-button { width:100%; }",
    "    .yx-account-label { flex-wrap:wrap; }",
    "}",
    "@media(prefers-reduced-motion:reduce) { .yx-button, .yx-action { transition:none; } }",
    ".yx-product-info { min-width:0; padding:12px 0; color:#64748b; font:13px/1.65 system-ui,sans-serif; text-align:left; overflow-wrap:anywhere; }",
    ".yx-product-info p { margin:0 0 6px; font:inherit; }",
    ".yx-product-info .yx-support-copy { color:#344b70; }",
    ".yx-product-info .yx-script-rule { color:#986a24; }",
    ".yx-product-links { display:flex; flex-wrap:wrap; align-items:center; gap:6px 12px; min-width:0; }",
    ".yx-product-links button,.yx-product-links a { box-sizing:border-box; display:inline-flex; align-items:center; min-height:36px; padding:4px 0; font:inherit; color:#3478f6; background:transparent; border:0; cursor:pointer; text-decoration:none; }",
    ".yx-product-links button:disabled { color:#8997ac; cursor:default; }",
    ".yx-product-links a[hidden] { display:none; }",
    ".yx-update-status { min-width:0; max-width:100%; overflow-wrap:anywhere; }",
    ".yx-update-status[data-status=\"available\"] { color:#18735d; font-weight:600; }",
    ".yx-update-status[data-status=\"error\"] { color:#986a24; }",
    ".yx-product-info.is-compact { font-size:12px; }",
    "@media(max-width:560px) { .yx-product-links button,.yx-product-links a { min-height:44px; } }",
    "        ",
    ""
].join("\n");
},

"ui/dom.js": function (module, exports, require) {
'use strict';

function element(document, tag, properties = {}, children = []) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(properties)) {
        if (value === undefined || value === null) continue;
        if (name === 'text') node.textContent = String(value);
        else if (name === 'className') node.className = value;
        else if (name === 'onClick') node.addEventListener('click', value);
        else if (name in node && !name.startsWith('aria')) node[name] = value;
        else node.setAttribute(name, String(value));
    }
    for (const child of children.flat()) {
        if (child !== undefined && child !== null) node.append(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
}

function button(document, text, onClick, properties = {}) {
    return element(document, 'button', { type: 'button', text, onClick, ...properties });
}

function brand(document, logoUrl, className) {
    const image = element(document, 'img', {
        src: logoUrl, alt: '易学助手', referrerPolicy: 'no-referrer', width: 42, height: 42,
    });
    image.addEventListener('error', () => { image.src = require('./logo-fallback'); }, { once: true });
    return element(document, 'span', { className }, [image]);
}

function logText(message) {
    const text = String(message ?? '');
    return text.length > 4000 ? text.slice(0, 4000) + '…（内容过长已截断）' : text;
}

function appendLog(document, target, message, tone = 'info') {
    const line = element(document, 'div', { className: 'yixue-log-line', text: logText(message), 'data-tone': tone });
    target.append(line);
    while (target.childElementCount > 500) target.firstElementChild.remove();
    target.scrollTop = target.scrollHeight;
}

module.exports = { element, button, brand, appendLog, logText };
},

"ui/entry.js": function (module, exports, require) {
'use strict';

const { element, button } = require('./dom');
const createAccountView = require('./account');
const createProductInfo = require('./product-info');
const product = require('../core/product');

function createEntry(context, callbacks) {
    const { document, bank, settings, access, modal, connect, saveToken } = context;
    const dialog = modal.open({ id: 'yixue-entry', title: product.brand, subtitle: '选择需要使用的课程功能' });
    const account = createAccountView({ document, bank, settings, prefix: 'yixue-entry', onConnect: connect, onSave: saveToken, getDisplayToken: access.getDisplayToken });
    dialog.onCleanup(account.destroy);
    const productInfo = createProductInfo(context, { compact: true, showPricing: false });
    dialog.onCleanup(productInfo.destroy);
    const grid = element(document, 'div', { className: 'yx-action-grid' });
    const actions = [
        ['course', '刷章节', '视频、文档与章节测验', '▶', callbacks.onCourse],
        ['homework', '刷作业', '查看并辅助填写作业', '✓', callbacks.onHomework],
        ['exam', '刷考试', '进入课程考试页面', '▦', callbacks.onExam],
        ['visits', '刷学习次数', '更新本课程学习记录', '↻', callbacks.onVisits],
    ];
    for (const [name, title, description, icon, callback] of actions) {
        const action = button(document, '', () => {
            dialog.close();
            Promise.resolve().then(() => callback?.()).catch(() => {});
        }, { id: `yixue-open-${name}`, className: `yx-action${name === 'course' ? ' yx-action-main' : ''}`, 'aria-label': title });
        action.append(
            element(document, 'span', { className: 'yx-action-icon', text: icon, 'aria-hidden': 'true' }),
            element(document, 'span', { className: 'yx-action-title', text: title }),
            element(document, 'span', { className: 'yx-action-description', text: description }),
        );
        grid.append(action);
    }
    dialog.sheet.append(account.element,
        element(document, 'h3', { className: 'yx-action-heading', text: '课程任务' }),
        element(document, 'p', { className: 'yx-body-copy', text: '按需选择功能，执行状态会显示在对应面板。' }), grid,
        productInfo.element, element(document, 'div', { className: 'yx-entry-footer' }, [
            element(document, 'small', { text: product.pricingNotice }),
            button(document, '取消', () => dialog.close(), { id: 'yixue-entry-cancel', className: 'yx-button yx-quiet' }),
        ]),
    );
    return dialog;
}

module.exports = createEntry;
},

"ui/index.js": function (module, exports, require) {
'use strict';

const dialogCss = require('./dialogs.css');
const dashboardCss = require('./dashboard.css');
const questionCss = require('./question-panel.css');
const { element, button, brand } = require('./dom');
const createModalHost = require('./modal');
const createEntry = require('./entry');
const createDashboard = require('./dashboard');
const { createQuestionPanel } = require('./question-panel');

function createUi({ document, window, bank, access, settings, updates, answerCache, logoUrl = require('./logo'), onTokenSaved }) {
    const host = element(document, 'div', { id: 'yixue-ui-root' });
    // 使用 Open Shadow DOM 彻底隔离脚本 UI 样式与宿主页面 CSS 冲突
    const shadow = typeof host.attachShadow === 'function' ? host.attachShadow({ mode: 'open' }) : host;
    const style = element(document, 'style', { 'data-yixue-ui-style': '', text: [dialogCss, dashboardCss, questionCss].join('\n') });
    const root = element(document, 'div', { className: 'yixue-shadow-stage' });
    shadow.append(style, root);
    (document.body || document.documentElement).append(host);

    const modal = createModalHost({ document, window, root, logoUrl });
    const surfaces = new Set();
    let tokenFlight = null;
    let accessFlight = null;
    let disposed = false;
    let miniDock = null;
    let miniDockAction = null;

    const connect = () => window.open(bank.website?.() || 'https://tk.sanzwk.com', '_blank', 'noopener,noreferrer');
    async function saved(value, forAccess = false) {
        const token = forAccess ? access.saveToken(value) : bank.setToken(String(value).trim()) || bank.getToken();
        await onTokenSaved?.(token);
        if (bank.getToken()) await Promise.all([bank.refreshBalance({ force: true }), bank.refreshCapabilities?.({ force: true })]);
        return token;
    }
    const context = { document, window, root, host, bank, access, settings, updates, answerCache, logoUrl, modal, connect, saveToken: value => saved(value, true) };

    function ensureMiniDock(label, onClick) {
        miniDockAction = onClick;
        if (!miniDock) {
            miniDock = button(document, '', () => miniDockAction?.(), {
                id: 'yixue-mini-dock',
                className: 'yixue-mini-dock',
                'aria-label': label || '打开易学助手',
                title: label || '打开易学助手',
            });
            miniDock.append(brand(document, logoUrl, 'yixue-mini-dock-icon'), element(document, 'span', { className: 'yixue-mini-dock-dot', 'aria-hidden': 'true' }));
            root.append(miniDock);
        }
        miniDock.hidden = false;
        return miniDock;
    }
    function hideMiniDock() {
        if (miniDock) miniDock.hidden = true;
    }

    function track(surface) {
        surfaces.add(surface);
        if (surface.onCleanup) surface.onCleanup(() => surfaces.delete(surface));
        else {
            const destroy = surface.destroy;
            surface.destroy = (...args) => { surfaces.delete(surface); return destroy(...args); };
        }
        return surface;
    }

    function requestApiToken() {
        if (disposed) return Promise.resolve('');
        if (tokenFlight) return tokenFlight;
        tokenFlight = new Promise(resolve => {
            const dialog = modal.open({ id: 'yixue-token-dialog', title: '手动填写 Token', subtitle: '完整复制题库「脚本接入」中的 Token，无需添加前缀', compact: true, onClose: value => { tokenFlight = null; resolve(typeof value === 'string' ? value : ''); } });
            const input = element(document, 'input', { id: 'yixue-api-token', className: 'yx-form-input', type: 'password', autocomplete: 'off', spellcheck: false, value: bank.getToken(), 'aria-label': '搜题 API Token', placeholder: '粘贴完整 Token' });
            const error = element(document, 'p', { className: 'yx-error', role: 'status' });
            const save = button(document, '保存 Token', async () => {
                error.textContent = '';
                save.disabled = true;
                try { const token = await saved(input.value); if (!dialog.closed) dialog.close(token); }
                catch (failure) { error.textContent = failure?.message || 'Token 保存失败'; }
                finally { save.disabled = false; }
            }, { className: 'yx-button yx-primary' });
            dialog.sheet.append(input, error, element(document, 'div', { className: 'yx-input-row' }, [save, button(document, '取消', () => dialog.close(), { className: 'yx-button yx-quiet' })]));
            input.addEventListener('keydown', event => { if (event.key === 'Enter' && !save.disabled) save.click(); });
            window.queueMicrotask(() => { if (!dialog.closed) input.focus(); });
        });
        return tokenFlight;
    }

    function requestCourseAccess() {
        if (disposed) return Promise.resolve('');
        if (access.hasAccess()) return Promise.resolve(access.getDisplayToken());
        if (accessFlight) return accessFlight;
        accessFlight = new Promise(resolve => {
            const dialog = modal.open({ id: 'yixue-access-dialog', title: '首次使用易学助手', subtitle: '选择本地模式，或连接题库账户开始使用', compact: true, onClose: value => { accessFlight = null; resolve(typeof value === 'string' ? value : ''); } });
            const choices = element(document, 'div', { className: 'yx-choice-grid' });
            const choice = (label, description, action) => element(document, 'div', { className: 'yx-choice' }, [button(document, label, action, { className: 'yx-button' }), element(document, 'small', { text: description })]);
            choices.append(
                choice('随机生成 Token', '保存在本机，先使用视频和文档功能', () => { const token = access.createLocalToken(); dialog.close(token); }),
                choice('手动填写 Token', '已有题库 API Token 时填写', async () => { const token = await requestApiToken(); if (token && !dialog.closed) dialog.close(token); }),
                choice('连接题库', '前往题库网站获取账户 Token', connect),
            );
            dialog.sheet.append(element(document, 'p', { className: 'yx-body-copy', text: '本地模式无需连接题库；需要参考答案时可随时保存题库 Token。' }), choices);
        });
        return accessFlight;
    }

    function closeSurfaces() { modal.closeAll(); for (const surface of surfaces) surface.destroy(); surfaces.clear(); hideMiniDock(); }
    window.addEventListener('yixue-course-ui-suppressed', closeSurfaces);
    return {
        overlayRoot: root,
        shadowRoot: shadow,
        requestApiToken, requestCourseAccess,
        showMiniDock: ensureMiniDock,
        hideMiniDock,
        showEntry: function openEntry(callbacks) {
            if (disposed) return null;
            hideMiniDock();
            const dialog = track(createEntry(context, callbacks || {}));
            // 取消关闭入口弹窗后展示常驻迷你悬浮球，点击可随时重新打开
            dialog.onCleanup(() => {
                if (!disposed) ensureMiniDock('重新打开易学助手', () => { openEntry(callbacks); });
            });
            return dialog;
        },
        showDashboard: options => disposed ? null : track(createDashboard(context, options || {})),
        showQuestionPanel: options => disposed ? null : track(createQuestionPanel(context, options || {})),
        destroy() {
            if (disposed) return;
            disposed = true;
            closeSurfaces();
            modal.destroy();
            window.removeEventListener('yixue-course-ui-suppressed', closeSurfaces);
            host.remove();
        },
    };
}

module.exports = { createUi };
},

"ui/logo.js": function (module, exports, require) {
'use strict';
module.exports = 'https://www.yxzs.love/assets/yixue-logo.png';
},

"ui/membership.js": function (module, exports, require) {
'use strict';
const { element } = require('./dom');

function createMembershipView(document, { aiControl = null } = {}) {
    const badge = element(document, 'span', { className: 'yx-member-badge', 'data-yixue-member-badge': '' });
    const quota = element(document, 'span', { className: 'yx-member-quota' });
    const aiSquare = element(document, 'span', { className: 'yx-ai-square', 'aria-hidden': 'true' });
    const aiPillText = element(document, 'span', { className: 'yx-ai-pill-text', text: 'AI 待刷新' });
    const aiPill = element(document, 'span', { className: 'yx-ai-pill', 'data-ai-state': 'pending', 'data-yixue-ai-indicator': '', hidden: true }, [aiSquare, aiPillText]);
    const expiry = element(document, 'p', { className: 'yx-member-expiry' });
    const aiTip = element(document, 'p', { className: 'yx-member-ai-tip', 'data-yixue-capabilities': '', 'aria-live': 'polite', hidden: true });
    const routeNote = element(document, 'p', { className: 'yx-member-route', text: '当前使用官方兼容线路，主接口恢复后会重新尝试连接。', hidden: true });
    const footerChildren = [expiry];
    if (aiControl) footerChildren.push(aiControl);
    const view = element(document, 'div', { className: 'yx-membership', 'aria-label': '题库会员', 'aria-live': 'polite' }, [
        element(document, 'div', { className: 'yx-member-heading' }, [badge, quota, aiPill]),
        element(document, 'div', { className: 'yx-member-footer' }, footerChildren),
        aiTip, routeNote,
    ]);
    return {
        element: view,
        render({ data, loading = false, error = '' } = {}, connected = true, route, aiInfo = null) {
            const member = data?.member === true && data.member_until * 1000 > Date.now();
            const tier = member && [1, 2, 3].includes(data.vip_level) ? data.vip_level : 0;
            view.hidden = !connected;
            view.dataset.level = member ? String(tier || 'member') : '0';
            view.dataset.status = error ? 'error' : loading ? 'loading' : 'ready';
            routeNote.hidden = !route?.compatibility;
            badge.textContent = !data ? (loading ? '正在读取会员…' : error ? '获取失败' : '会员待刷新') : member ? ['会员', 'VIP', 'SVIP', 'VVIP'][tier] : '普通用户';
            badge.title = member ? data.plan_name || badge.textContent : '';
            quota.textContent = member && Number.isSafeInteger(data.daily_remaining) && Number.isSafeInteger(data.daily_limit) ? `今日额度 ${data.daily_remaining} / ${data.daily_limit} 次` : '';
            expiry.textContent = member ? '有效期至 ' + new Date(data.member_until * 1000).toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai' }) + '（北京时间）' : data ? '按账户积分查询参考答案' : error || '刷新额度后显示会员信息';
            if (data && error) expiry.textContent += '；刷新失败，保留上次数据：' + error;
            if (connected && aiInfo) {
                aiPill.hidden = false;
                aiPill.dataset.aiState = aiInfo.state;
                aiPillText.textContent = aiInfo.state === 'on' ? 'AI 已开启' : aiInfo.state === 'off' ? 'AI 未开启' : aiInfo.loading ? 'AI 检测中' : 'AI 待刷新';
                aiPill.title = aiInfo.label || aiPillText.textContent;
                const showTip = aiInfo.state !== 'on' && Boolean(aiInfo.label) && aiInfo.label !== 'AI 可用状态尚未刷新';
                aiTip.textContent = showTip ? aiInfo.label : '';
                aiTip.hidden = !showTip;
            } else {
                aiPill.hidden = true;
                aiTip.hidden = true;
                aiTip.textContent = '';
            }
        },
    };
}
module.exports = createMembershipView;
},

"ui/modal.js": function (module, exports, require) {
'use strict';

const { element, button, brand } = require('./dom');

function createModalHost({ document, window, root, logoUrl }) {
    const stack = [];
    const focusable = sheet => [...sheet.querySelectorAll('button, input, a[href], select, textarea, [tabindex]')]
        .filter(node => !node.disabled && node.tabIndex >= 0 && node.getClientRects().length);
    const keyboard = event => {
        const modal = stack.at(-1);
        if (!modal) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopImmediatePropagation();
            modal.close();
        } else if (event.key === 'Tab') {
            const items = focusable(modal.sheet);
            const index = items.indexOf(document.activeElement);
            if (!items.length) {
                event.preventDefault();
                modal.sheet.focus();
            } else if (index < 0 || (event.shiftKey && index === 0) || (!event.shiftKey && index === items.length - 1)) {
                event.preventDefault();
                items[event.shiftKey ? items.length - 1 : 0].focus();
            }
            event.stopImmediatePropagation();
        }
    };
    window.addEventListener('keydown', keyboard, true);

    function open({ id, title, subtitle = '', compact = false, onClose = () => {} }) {
        const previousFocus = document.activeElement;
        const layer = element(document, 'div', { id: `${id}-layer`, className: 'yx-modal-layer', 'data-yixue-course-ui': 'true' });
        const backdrop = element(document, 'div', { className: 'yx-modal-backdrop', 'aria-hidden': 'true' });
        const sheet = element(document, 'section', {
            id, className: `yx-course-sheet${compact ? ' yx-compact' : ''}`, role: 'dialog',
            'aria-modal': 'true', 'aria-label': title, tabIndex: -1,
        });
        const heading = element(document, 'div', { className: 'yx-course-heading' }, [
            brand(document, logoUrl, 'yx-course-mark'),
            element(document, 'div', {}, [element(document, 'h2', { text: title }), element(document, 'p', { className: 'yx-course-subtitle', text: subtitle })]),
        ]);
        const closeButton = button(document, '×', () => close(), { className: 'yx-close', 'aria-label': '关闭' });
        heading.append(closeButton);
        sheet.append(heading);
        layer.append(backdrop, sheet);
        root.append(layer);
        let closed = false;
        const cleanups = [];
        function close(value) {
            if (closed) return;
            closed = true;
            const wasTop = stack.at(-1) === handle;
            const index = stack.indexOf(handle);
            if (index >= 0) stack.splice(index, 1);
            for (const cleanup of cleanups) cleanup();
            layer.remove();
            onClose(value);
            if (wasTop) {
                const upper = stack.at(-1);
                if (upper) (focusable(upper.sheet)[0] || upper.sheet).focus();
                else if (previousFocus?.isConnected) previousFocus.focus?.();
            }
        }
        const handle = { sheet, layer, close, destroy: close, onCleanup: cleanup => cleanups.push(cleanup), get closed() { return closed; } };
        stack.push(handle);
        backdrop.addEventListener('click', () => { if (stack.at(-1) === handle) close(); });
        window.queueMicrotask(() => {
            if (!closed && stack.at(-1) === handle) (focusable(sheet)[0] || sheet).focus();
        });
        return handle;
    }

    return {
        open,
        closeAll: () => { for (const modal of [...stack].reverse()) modal.close(); },
        destroy: () => { for (const modal of [...stack].reverse()) modal.close(); window.removeEventListener('keydown', keyboard, true); },
    };
}

module.exports = createModalHost;
},

"ui/product-info.js": function (module, exports, require) {
'use strict';
const { element, button } = require('./dom');
const product = require('../core/product');
function createProductInfo({ document, updates }, { compact = false, showPricing = true } = {}) {
    const status = element(document, 'span', { className: 'yx-update-status', role: 'status', 'aria-live': 'polite', title: '通过官方更新通道（yixue.zy1314520.eu.org）检查最新版本；安装由脚本管理器完成。', text: '当前脚本 ' + product.metadata.version });
    const install = element(document, 'a', { text: '安装新版', href: product.metadata.downloadURL, target: '_blank', rel: 'noopener noreferrer', hidden: true });
    const check = button(document, '检查更新', () => { void updates?.check({ force: true }); }, { 'aria-label': '检查脚本更新' });
    const updateRow = element(document, 'div', { className: 'yx-product-links' }, [status, check, install,
        element(document, 'a', { text: '更新页', href: product.updateHomeURL, target: '_blank', rel: 'noopener noreferrer' }),
        element(document, 'a', { text: '脚本猫发布页', href: product.scriptcatURL, target: '_blank', rel: 'noopener noreferrer' }),
    ]);
    const view = element(document, 'div', { className: 'yx-product-info' + (compact ? ' is-compact' : '') }, [
        showPricing ? element(document, 'p', { className: 'yx-pricing-copy', text: product.pricingNotice }) : null,
        element(document, 'p', { className: 'yx-support-copy', text: product.support }),
        element(document, 'p', { className: 'yx-script-rule', text: product.scriptRule }), updateRow,
    ]);
    check.disabled = !updates;
    const unsubscribe = updates?.subscribe(state => {
        check.disabled = state.status === 'checking';
        install.hidden = state.status !== 'available';
        status.dataset.status = state.status;
        status.textContent = state.status === 'available' ? '发现新版 ' + state.latestVersion
            : state.status === 'checking' ? '正在检查脚本更新…'
            : state.status === 'current' ? '脚本 ' + state.currentVersion + ' · 已是最新'
            : state.status === 'ahead' ? '当前脚本 ' + state.currentVersion + ' · 发布渠道版本 ' + state.latestVersion
            : state.status === 'error' ? '更新检查失败：' + state.error : '当前脚本 ' + state.currentVersion;
    });
    return { element: view, destroy() { unsubscribe?.(); view.remove(); } };
}
module.exports = createProductInfo;
},

"ui/progress-ring.js": function (module, exports, require) {
'use strict';
const { element } = require('./dom');

function createProgressRing(document, { id, labelId, label, caption, tone = 'blue' }) {
    const ring = element(document, 'div', {
        id, className: 'yixue-progress-ring', role: 'progressbar', 'data-tone': tone,
        'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '0',
    });
    function svgNode(tag, attributes) {
        const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
        for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
        return node;
    }
    const svg = svgNode('svg', { viewBox: '0 0 120 120', 'aria-hidden': 'true', focusable: 'false' });
    const track = svgNode('circle', { cx: '60', cy: '60', r: '52', class: 'yixue-ring-track' });
    const arc = svgNode('circle', {
        cx: '60', cy: '60', r: '52', pathLength: '100', class: 'yixue-ring-arc',
        'stroke-dasharray': '100 100', 'stroke-dashoffset': '100',
    });
    svg.append(track, arc);
    const valueLabel = element(document, 'span', { id: labelId, className: 'yixue-ring-value', text: '0%' });
    ring.append(svg, element(document, 'div', { className: 'yixue-ring-center', 'aria-hidden': 'true' }, [
        valueLabel, element(document, 'span', { className: 'yixue-ring-caption', text: caption }),
    ]));
    function setValue(percent) {
        const number = Number(percent);
        const value = Number.isFinite(number) ? Math.round(Math.max(0, Math.min(100, number))) : 0;
        ring.setAttribute('aria-valuenow', String(value));
        valueLabel.textContent = value + '%';
        arc.setAttribute('stroke-dashoffset', String(100 - value));
        arc.style.opacity = value ? '1' : '0';
    }
    setValue(0);
    return { element: ring, setValue };
}

module.exports = createProgressRing;
},

"ui/question-panel.css": function (module, exports, require) {
module.exports = [
    ".yixue-question-panel { position:fixed; top:18px; right:18px; z-index:2147483000; width:368px; max-width:calc(100vw - 20px); color:#202530; background:#fff; border:1px solid #e7ebf1; border-radius:22px; box-shadow:0 16px 60px #17263c24; overflow:hidden; font:13px/1.6 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"Microsoft YaHei\",sans-serif; }",
    ".yixue-question-panel *, .yixue-question-panel *::before, .yixue-question-panel *::after { box-sizing:border-box; }",
    ".yixue-question-header { display:flex; align-items:center; gap:9px; padding:13px 15px; background:#f9fafc; border-bottom:1px solid #edf0f4; cursor:grab; touch-action:none; user-select:none; }",
    ".yixue-question-panel.is-dragging .yixue-question-header { cursor:grabbing; }",
    ".yixue-question-header strong { font-size:14px; font-weight:650; flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }",
    ".yixue-question-mark, .yixue-question-mark img { display:block; width:28px; height:28px; object-fit:contain; border-radius:9px; }",
    ".yixue-panel-icon { display:grid; place-items:center; width:29px; height:29px; border:0; border-radius:50%; background:#edf0f5; color:#647082; font:20px/1 sans-serif; cursor:pointer; }",
    ".yixue-question-body { padding:14px 15px; max-height:calc(100dvh - 86px); overflow:auto; }",
    ".yixue-question-body[hidden] { display:none; }",
    ".yixue-masked-token { display:block; margin-bottom:6px; font-size:11px; color:#8791a1; font-variant-numeric:tabular-nums; }",
    ".yixue-question-balance { min-height:46px; padding:10px 12px; border-radius:13px; background:#f5f8fc; color:#526071; font-size:11px; overflow-wrap:anywhere; }",
    ".yixue-question-usage { margin:6px 0 0; font-size:11px; color:#6b7788; }",
    ".yixue-question-actions { display:flex; flex-wrap:wrap; gap:7px; margin-top:9px; }",
    ".yixue-panel-button { flex:1 1 110px; min-height:35px; padding:7px 10px; border:1px solid #e6edf8; border-radius:11px; background:#edf4ff; color:#0873df; font:inherit; font-size:11px; font-weight:550; cursor:pointer; white-space:nowrap; }",
    ".yixue-panel-button:disabled { opacity:.5; cursor:wait; }",
    ".yixue-ai-toggle { background:#f4f5f7; border-color:#eceef2; color:#77818f; }",
    ".yixue-ai-toggle[aria-checked=\"true\"] { color:#fff; background:#007aff; border-color:#007aff; }",
    ".yixue-question-panel button:focus-visible { outline:3px solid #88baff; outline-offset:2px; }",
    ".yixue-question-tabs { display:flex; gap:6px; margin-top:10px; padding:3px; background:#f2f5f9; border-radius:11px; }",
    ".yixue-tab-btn { flex:1; border:0; background:transparent; color:#5b6778; border-radius:8px; padding:5px 8px; font:inherit; font-size:11.5px; font-weight:600; cursor:pointer; }",
    ".yixue-tab-btn[aria-selected=\"true\"] { background:#fff; color:#0873df; box-shadow:0 2px 6px #17263c14; }",
    ".yixue-q-matrix { display:flex; flex-wrap:wrap; gap:5px; margin-top:10px; padding:8px; border-radius:12px; background:#f8fafd; border:1px solid #edf1f7; }",
    ".yixue-q-matrix[hidden] { display:none; }",
    ".yixue-q-cell { width:25px; height:25px; padding:0; border:1px solid #dbe4f0; border-radius:7px; background:#fff; color:#4b5563; font:600 11px/1 sans-serif; cursor:pointer; display:grid; place-items:center; }",
    ".yixue-q-cell[data-status=\"searching\"] { border-color:#007aff; color:#007aff; animation:yixue-pulse 1.1s ease-in-out infinite; }",
    ".yixue-q-cell[data-status=\"bank\"] { background:#007aff; border-color:#007aff; color:#fff; }",
    ".yixue-q-cell[data-status=\"ai\"] { background:#10b981; border-color:#10b981; color:#fff; }",
    ".yixue-q-cell[data-status=\"miss\"] { background:#fef2f2; border-color:#fecaca; color:#dc2626; }",
    ".yixue-q-detail { margin-top:8px; padding:10px 11px; border-radius:12px; background:#f7faff; border:1px solid #dde9fa; font-size:12px; overflow-wrap:anywhere; }",
    ".yixue-q-detail[hidden] { display:none; }",
    ".yixue-q-detail-head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:5px; font-weight:600; color:#1f2937; }",
    ".yixue-q-detail-answer { color:#0873df; font-weight:600; white-space:pre-wrap; margin:4px 0; }",
    ".yixue-q-detail-analysis { color:#526071; font-size:11.5px; white-space:pre-wrap; margin-top:4px; border-top:1px dashed #d8e3f2; padding-top:4px; }",
    ".yixue-copy-mini { border:1px solid #d5e4fa; background:#fff; color:#0873df; border-radius:7px; padding:2px 8px; font-size:11px; cursor:pointer; }",
    ".yixue-record-wrap { margin-top:10px; }",
    ".yixue-record-wrap[hidden] { display:none; }",
    ".yixue-record-filters { display:flex; flex-wrap:wrap; gap:4px; margin-bottom:8px; }",
    ".yixue-filter-pill { border:1px solid #e4e9f2; background:#fff; color:#5b6778; border-radius:999px; padding:3px 9px; font-size:11px; cursor:pointer; }",
    ".yixue-filter-pill[aria-pressed=\"true\"] { background:#0873df; border-color:#0873df; color:#fff; }",
    ".yixue-record-list { max-height:240px; overflow:auto; display:flex; flex-direction:column; gap:6px; }",
    ".yixue-record-item { padding:8px 10px; border:1px solid #edf0f5; border-radius:10px; background:#fbfcfe; font-size:11.5px; }",
    ".yixue-record-title { color:#202530; font-weight:600; margin-bottom:3px; overflow-wrap:anywhere; }",
    ".yixue-record-ans { color:#0873df; overflow-wrap:anywhere; }",
    ".yixue-question-summary { color:#7d8795; font-size:11px; padding:10px 1px 8px; border-bottom:1px solid #edf0f4; }",
    ".yixue-question-log { max-height:min(240px,32vh); min-height:64px; overflow:auto; scrollbar-width:thin; font-size:12px; overflow-wrap:anywhere; }",
    ".yixue-question-log .yixue-log-line { padding:7px 0; border-bottom:1px solid #f0f2f6; }",
    ".yixue-mini-dock { position:fixed; right:20px; bottom:24px; z-index:2147483001; width:56px; height:56px; border-radius:50%; border:2px solid #007aff; background:rgba(255,255,255,.94); backdrop-filter:blur(10px); box-shadow:0 10px 30px #17263c2e; display:grid; place-items:center; cursor:pointer; padding:0; touch-action:none; user-select:none; }",
    ".yixue-mini-dock[hidden] { display:none; }",
    ".yixue-mini-dock img { width:32px; height:32px; border-radius:8px; object-fit:contain; pointer-events:none; }",
    ".yixue-mini-dock-dot { position:absolute; right:2px; bottom:2px; width:12px; height:12px; border-radius:50%; background:#10b981; border:2px solid #fff; }",
    "@keyframes yixue-pulse { 0%,100% { box-shadow:0 0 0 0 rgba(0,122,255,.45); } 50% { box-shadow:0 0 0 4px rgba(0,122,255,.05); } }",
    "@media(max-width:560px) { .yixue-question-panel { top:10px; right:10px; } }",
    ""
].join("\n");
},

"ui/question-panel.js": function (module, exports, require) {
'use strict';

const { element, button, brand, appendLog } = require('./dom');
const createMembershipView = require('./membership');
const createProductInfo = require('./product-info');

function maskToken(token) {
    if (!token) return '尚未连接题库';
    return token.length > 12 ? `${token.slice(0, 6)}••••${token.slice(-4)}` : '••••••••';
}

function createQuestionPanel(context, { title = '题目助手', onConnect, onRefresh, onAiToggle, onAutoNextToggle, onPause, showAutoNext = false, hideAccount = false }) {
    const { document, window, root, bank, settings, answerCache, logoUrl, connect } = context;
    const panel = element(document, 'aside', { id: 'yixue-question-panel', className: 'yixue-question-panel', 'aria-label': title, 'data-yixue-course-ui': 'true' });
    const titleText = element(document, 'strong', { text: title });
    const header = element(document, 'div', { className: 'yixue-question-header' }, [brand(document, logoUrl, 'yixue-question-mark'), titleText]);
    const body = element(document, 'div', { className: 'yixue-question-body' });
    let minimized = false;
    const minimize = button(document, '−', () => {
        minimized = !minimized;
        body.hidden = minimized;
        minimize.textContent = minimized ? '+' : '−';
        minimize.setAttribute('aria-label', minimized ? '展开面板' : '最小化面板');
        minimize.setAttribute('aria-expanded', String(!minimized));
        resize();
    }, { className: 'yixue-panel-icon', 'aria-label': '最小化面板', 'aria-expanded': 'true' });
    header.append(minimize);

    const token = element(document, 'span', { className: 'yixue-masked-token', 'data-masked-token': '', text: maskToken(bank.getToken()) });
    const balance = element(document, 'div', { className: 'yixue-question-balance', 'aria-label': '题库账户额度', 'aria-live': 'polite' });
    const usageLine = element(document, 'p', { className: 'yixue-question-usage', text: '' });
    const membership = createMembershipView(document);
    const logs = element(document, 'div', { className: 'yixue-question-log', role: 'log', 'aria-label': '题目日志', 'aria-live': 'polite' });
    const summary = element(document, 'div', { className: 'yixue-question-summary', role: 'status', text: '等待处理题目' });
    const connectButton = button(document, '连接题库', () => Promise.resolve().then(() => (onConnect || connect)()).catch(error => appendLog(document, logs, error?.message || error, 'error')), { className: 'yixue-panel-button' });
    const refresh = button(document, '刷新额度', async () => {
        refresh.disabled = true;
        try { await (onRefresh ? onRefresh() : bank.refreshBalance({ force: true })); }
        catch (_) { appendLog(document, logs, '额度暂时无法刷新，请稍后重试。', 'error'); }
        finally { renderBalance(); }
    }, { className: 'yixue-panel-button' });
    const aiToggle = button(document, 'AI 参考答案', async () => {
        const enabled = aiToggle.getAttribute('aria-checked') !== 'true';
        settings.set('doAI', enabled);
        aiToggle.setAttribute('aria-checked', String(enabled));
        try { await onAiToggle?.(enabled); }
        catch (error) { appendLog(document, logs, error?.message || error, 'error'); }
    }, { className: 'yixue-panel-button yixue-ai-toggle', role: 'switch', 'aria-checked': String(settings.get('doAI', true) === true) });
    const autoNextToggle = showAutoNext ? button(document, '自动下一题', () => {
        const enabled = autoNextToggle.getAttribute('aria-checked') !== 'true';
        settings.set('autoNextQuestion', enabled);
        autoNextToggle.setAttribute('aria-checked', String(enabled));
        onAutoNextToggle?.(enabled);
    }, { className: 'yixue-panel-button yixue-ai-toggle', role: 'switch', 'aria-checked': String(settings.get('autoNextQuestion', true) === true) }) : null;

    let paused = false;
    let destroyed = false;
    const pauseWaiters = new Set();
    async function setPaused(value, { notify = true } = {}) {
        paused = Boolean(value);
        pause.textContent = paused ? '继续' : '暂停';
        pause.setAttribute('aria-pressed', String(paused));
        if (!paused) for (const resume of [...pauseWaiters]) resume();
        try { if (notify) await onPause?.(paused); }
        catch (error) { appendLog(document, logs, error?.message || error, 'error'); }
    }
    const pause = button(document, '暂停', () => setPaused(!paused), { className: 'yixue-panel-button', 'aria-pressed': 'false' });

    // 25×25 可视化题号状态矩阵与解析抽屉（纯文本渲染，禁止 innerHTML）
    const matrix = element(document, 'div', { className: 'yixue-q-matrix', hidden: true, 'aria-label': '题号状态矩阵' });
    const detail = element(document, 'div', { className: 'yixue-q-detail', hidden: true });
    const questionItems = new Map();
    function showDetail(item) {
        if (!item) return;
        detail.hidden = false;
        detail.replaceChildren();
        const copyBtn = button(document, '复制答案', () => {
            try { window.navigator?.clipboard?.writeText?.(item.answer || ''); copyBtn.textContent = '已复制'; window.setTimeout(() => { copyBtn.textContent = '复制答案'; }, 1200); } catch (_) {}
        }, { className: 'yixue-copy-mini' });
        const head = element(document, 'div', { className: 'yixue-q-detail-head' }, [
            element(document, 'span', { text: `第 ${(item.index ?? 0) + 1} 题 · ${item.source || '处理中'}` }),
            item.answer ? copyBtn : null,
        ]);
        const stem = element(document, 'div', { text: String(item.title || '').slice(0, 180) });
        const ans = element(document, 'div', { className: 'yixue-q-detail-answer', text: item.answer ? '参考答案：' + item.answer : '暂无参考答案' });
        detail.append(head, stem, ans);
        if (item.analysis) detail.append(element(document, 'div', { className: 'yixue-q-detail-analysis', text: '解析：' + item.analysis }));
    }
    function setQuestionState(item) {
        if (!item || item.index === undefined) return;
        const key = String(item.index);
        let entry = questionItems.get(key);
        if (!entry) {
            const cell = button(document, String(item.index + 1), () => {
                const latest = questionItems.get(key)?.data;
                try { latest?.element?.scrollIntoView?.({ behavior: 'smooth', block: 'center' }); } catch (_) {}
                showDetail(latest);
            }, { className: 'yixue-q-cell', title: `定位第 ${item.index + 1} 题` });
            entry = { cell, data: item };
            questionItems.set(key, entry);
            matrix.append(cell);
            matrix.hidden = false;
        }
        entry.data = item;
        entry.cell.dataset.status = item.status || 'searching';
        if (bank.usageLabel) usageLine.textContent = bank.usageLabel();
    }

    // 实时视图 vs 200 条本地答题记录 Tab
    const livePane = element(document, 'div', {});
    const recordWrap = element(document, 'div', { className: 'yixue-record-wrap', hidden: true });
    let recordFilter = 'all';
    const recordList = element(document, 'div', { className: 'yixue-record-list' });
    const filterButtons = new Map();
    function renderRecords() {
        recordList.replaceChildren();
        const records = answerCache?.list?.({ filter: recordFilter }) || [];
        if (!records.length) {
            recordList.append(element(document, 'p', { className: 'yixue-question-usage', text: '当前筛选条件下暂无本地答题记录。' }));
            return;
        }
        for (const rec of records.slice(0, 50)) {
            const card = element(document, 'div', { className: 'yixue-record-item' }, [
                element(document, 'div', { className: 'yixue-record-title', text: rec.title }),
                element(document, 'div', { className: 'yixue-record-ans', text: '答案：' + rec.answer + (rec.is_ai ? ' [AI]' : '') }),
            ]);
            if (rec.analysis) card.append(element(document, 'div', { className: 'yixue-q-detail-analysis', text: '解析：' + rec.analysis }));
            recordList.append(card);
        }
    }
    if (answerCache && !hideAccount) {
        const filters = element(document, 'div', { className: 'yixue-record-filters' });
        for (const [id, label] of [['all', '全部'], ['today', '今天'], ['yesterday', '昨天'], ['week', '近一周'], ['month', '近一月']]) {
            const pill = button(document, label, () => {
                recordFilter = id;
                for (const [key, node] of filterButtons) node.setAttribute('aria-pressed', String(key === id));
                renderRecords();
            }, { className: 'yixue-filter-pill', 'aria-pressed': String(id === 'all') });
            filterButtons.set(id, pill);
            filters.append(pill);
        }
        filters.append(button(document, '清空', () => { answerCache.clear(); renderRecords(); }, { className: 'yixue-filter-pill' }));
        recordWrap.append(filters, recordList);
    }

    const primaryActions = element(document, 'div', { className: 'yixue-question-actions' }, hideAccount ? [pause] : [connectButton, refresh]);
    const secondaryActions = hideAccount ? null : element(document, 'div', { className: 'yixue-question-actions' }, [aiToggle, autoNextToggle, pause].filter(Boolean));
    const productInfo = createProductInfo(context, { compact: true });

    let tabsBar = null;
    if (answerCache && !hideAccount) {
        const liveTab = button(document, '实时答题', () => {
            liveTab.setAttribute('aria-selected', 'true'); recTab.setAttribute('aria-selected', 'false');
            livePane.hidden = false; recordWrap.hidden = true;
        }, { className: 'yixue-tab-btn', role: 'tab', 'aria-selected': 'true' });
        const recTab = button(document, '答题记录', () => {
            liveTab.setAttribute('aria-selected', 'false'); recTab.setAttribute('aria-selected', 'true');
            livePane.hidden = true; recordWrap.hidden = false; renderRecords();
        }, { className: 'yixue-tab-btn', role: 'tab', 'aria-selected': 'false' });
        tabsBar = element(document, 'div', { className: 'yixue-question-tabs', role: 'tablist' }, [liveTab, recTab]);
    }

    livePane.append(matrix, detail, summary, logs);
    if (hideAccount) {
        body.append(primaryActions, livePane, productInfo.element);
    } else {
        body.append(token, membership.element, balance, usageLine, primaryActions, secondaryActions, tabsBar, livePane, recordWrap, productInfo.element);
    }
    panel.append(header, body);
    root.append(panel);

    function renderBalance() {
        if (hideAccount) return;
        token.textContent = maskToken(bank.getToken());
        membership.render(bank.balanceState(), Boolean(bank.getToken()), bank.routeState?.());
        const cap = bank.getToken() ? bank.capabilitiesLabel?.() : '';
        balance.textContent = bank.getToken() ? bank.balanceLabel() + (cap ? ' · ' + cap : '') : '未连接题库；可先设置搜题 API Token。';
        usageLine.textContent = bank.usageLabel?.() || '';
        refresh.disabled = !bank.getToken() || bank.balanceState().loading;
    }
    renderBalance();
    const unsubscribe = hideAccount ? () => {} : bank.onBalanceChange(renderBalance);
    if (!hideAccount && bank.getToken()) Promise.resolve(bank.refreshBalance()).catch(() => {});

    let drag = null;
    const move = event => {
        if (!drag || (drag.pointerId !== undefined && drag.pointerId !== event.pointerId)) return;
        const box = panel.getBoundingClientRect();
        panel.style.left = `${Math.max(8, Math.min(window.innerWidth - box.width - 8, drag.left + event.clientX - drag.x))}px`;
        panel.style.top = `${Math.max(8, Math.min(window.innerHeight - box.height - 8, drag.top + event.clientY - drag.y))}px`;
        panel.style.right = 'auto';
        panel.style.bottom = 'auto';
    };
    const end = () => { drag = null; panel.classList.remove('is-dragging'); };
    const resize = () => {
        if (!panel.style.left) return;
        const box = panel.getBoundingClientRect();
        panel.style.left = `${Math.max(8, Math.min(window.innerWidth - box.width - 8, box.left))}px`;
        panel.style.top = `${Math.max(8, Math.min(window.innerHeight - box.height - 8, box.top))}px`;
    };
    header.addEventListener('pointerdown', event => {
        if (event.button !== 0 || event.target.closest('button, input, a')) return;
        const box = panel.getBoundingClientRect();
        drag = { x: event.clientX, y: event.clientY, left: box.left, top: box.top, pointerId: event.pointerId };
        panel.classList.add('is-dragging');
        header.setPointerCapture?.(event.pointerId);
        event.preventDefault();
    });
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    window.addEventListener('resize', resize);

    return {
        element: panel,
        bodyElement: body,
        actionsElement: primaryActions,
        setQuestionState,
        log: (message, tone) => appendLog(document, logs, message, tone),
        setSummary(stats = {}) {
            const labels = { total: '共', completed: '完成', answered: '已填', matched: '命中', skipped: '跳过', failed: '失败' };
            summary.textContent = Object.entries(labels).filter(([key]) => stats[key] !== undefined).map(([key, label]) => `${label} ${stats[key]}`).join(' · ') || '等待处理题目';
            if (!hideAccount && bank.usageLabel) usageLine.textContent = bank.usageLabel();
        },
        isPaused: () => paused,
        setPaused,
        waitIfPaused(signal) {
            if (signal?.aborted) return Promise.reject(signal.reason || new window.DOMException('操作已取消', 'AbortError'));
            if (!paused || destroyed) return Promise.resolve();
            return new Promise((resolve, reject) => {
                const cleanup = () => { pauseWaiters.delete(resume); signal?.removeEventListener('abort', abort); };
                const resume = () => { cleanup(); resolve(); };
                const abort = () => { cleanup(); reject(signal.reason || new window.DOMException('操作已取消', 'AbortError')); };
                pauseWaiters.add(resume);
                signal?.addEventListener('abort', abort, { once: true });
            });
        },
        destroy() {
            if (destroyed) return;
            destroyed = true;
            paused = false;
            for (const resume of [...pauseWaiters]) resume();
            unsubscribe();
            productInfo.destroy();
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', end);
            window.removeEventListener('pointercancel', end);
            window.removeEventListener('resize', resize);
            panel.remove();
        },
    };
}

module.exports = { createQuestionPanel, maskToken };
},

"ui/task-log.js": function (module, exports, require) {
'use strict';
const { element, button, logText } = require('./dom');

function createTaskLog(document) {
    const log = element(document, 'div', { id: 'yixue-course-log', className: 'yixue-log', role: 'log', 'aria-label': '任务日志', 'aria-live': 'polite' });
    const empty = element(document, 'p', { id: 'yixue-log-empty', className: 'yixue-log-empty', text: '暂无记录，启动后将在这里显示任务动态。' });
    const count = element(document, 'span', { className: 'yixue-log-count', text: '0 条记录' });
    const follow = element(document, 'input', { type: 'checkbox', checked: true, 'aria-label': '跟随最新日志' });
    const filters = element(document, 'div', { className: 'yixue-log-filters', 'aria-label': '筛选日志' });
    let active = 'all', shown = 0;
    const keyed = new Map(), keys = new WeakMap();
    const matches = line => active === 'all' || (active === 'issues' ? ['error', 'warning'].includes(line.dataset.tone) : line.dataset.tone === active);
    const updateCount = () => {
        const total = log.childElementCount;
        log.classList.toggle('is-empty', shown === 0);
        empty.hidden = shown > 0;
        empty.textContent = total ? '暂无符合筛选条件的记录。' : '暂无记录，启动后将在这里显示任务动态。';
        count.textContent = active === 'all' ? total + ' 条记录' : shown + ' / ' + total + ' 条记录';
    };
    const render = () => {
        shown = 0;
        for (const line of log.children) { line.hidden = !matches(line); if (!line.hidden) shown++; }
        updateCount();
    };
    for (const [value, label, name] of [['all', '全部', '查看全部记录'], ['issues', '异常', '仅看异常记录'], ['success', '完成', '仅看完成记录']]) {
        const filter = button(document, label, () => {
            active = value;
            for (const node of filters.children) node.setAttribute('aria-pressed', String(node === filter));
            render();
        }, { 'aria-label': name, 'aria-pressed': String(value === active) });
        filters.append(filter);
    }
    const toolbar = element(document, 'div', { className: 'yixue-log-toolbar' }, [filters,
        element(document, 'label', { className: 'yixue-log-follow' }, [follow, '跟随最新']),
        button(document, '清空', () => { log.replaceChildren(); keyed.clear(); render(); }, { className: 'yixue-log-clear', 'aria-label': '清空日志' }),
    ]);
    return {
        log, toolbar, empty, count,
        append(message, tone = 'info', { key = '' } = {}) {
            const level = ['error', 'danger'].includes(tone) ? 'error' : ['warning', 'warn'].includes(tone) ? 'warning' : ['success', 'skipped'].includes(tone) ? tone : 'info';
            const labels = { error: '异常', warning: '提示', success: '完成', skipped: '跳过', info: '记录' };
            const now = new Date();
            const existing = key && keyed.get(key);
            let line = existing?.parentNode === log ? existing : null;
            if (line) {
                if (!line.hidden) shown--;
                line.dataset.tone = level;
                line.querySelector('.yixue-log-badge').textContent = labels[level];
                line.querySelector('.yixue-log-message').textContent = logText(message);
            } else {
                line = element(document, 'div', { className: 'yixue-log-line', 'data-tone': level }, [
                element(document, 'time', { dateTime: now.toISOString(), text: now.toLocaleTimeString('zh-CN', { hour12: false }) }),
                element(document, 'span', { className: 'yixue-log-badge', text: labels[level] }),
                element(document, 'span', { className: 'yixue-log-message', text: logText(message) }),
                ]);
                log.append(line);
                if (key) { keyed.set(key, line); keys.set(line, key); }
            }
            line.hidden = !matches(line); if (!line.hidden) shown++;
            while (log.childElementCount > 500) {
                const oldest = log.firstElementChild;
                if (!oldest.hidden) shown--;
                if (keys.has(oldest)) keyed.delete(keys.get(oldest));
                oldest.remove();
            }
            updateCount();
            if (follow.checked) log.scrollTop = log.scrollHeight;
        },
    };
}
module.exports = createTaskLog;
},

"questions/font-path.js": function (module, exports, require) {
'use strict';

/*
The MIT License (MIT)

Copyright (c) 2016 Photopea

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Source: photopea/Typr.js; core 15aa12ffa6cf39e8788562ea4af65b42317375fb; utilities f4fcdeb8014edc75ab7296bd85ac9cde8cb30489.
Adaptation: private module scope; optional remote HarfBuzz loader omitted.
*/
const window = {
  TextDecoder: globalThis.TextDecoder
};
var Typr = {
  parse: function (r) {
    var e = function (r, e, a, t) {
        Typr.B;
        var n = Typr.T,
          o = {
            cmap: n.cmap,
            head: n.head,
            hhea: n.hhea,
            maxp: n.maxp,
            hmtx: n.hmtx,
            name: n.name,
            "OS/2": n.OS2,
            post: n.post,
            loca: n.loca,
            kern: n.kern,
            glyf: n.glyf,
            "CFF ": n.CFF,
            "SVG ": n.SVG
          },
          i = {
            _data: r,
            _index: e,
            _offset: a
          };
        for (var s in o) {
          var d = Typr.findTable(r, s, a);
          if (d) {
            var u = d[0],
              h = t[u];
            null == h && (h = o[s].parseTab(r, u, d[1], i)), i[s] = t[u] = h;
          }
        }
        return i;
      },
      a = Typr.B,
      t = new Uint8Array(r),
      n = {};
    if ("ttcf" == a.readASCII(t, 0, 4)) {
      var o = 4;
      a.readUshort(t, o);
      o += 2;
      a.readUshort(t, o);
      o += 2;
      var i = a.readUint(t, o);
      o += 4;
      for (var s = [], d = 0; d < i; d++) {
        var u = a.readUint(t, o);
        o += 4, s.push(e(t, d, u, n));
      }
      return s;
    }
    return [e(t, 0, 0, n)];
  },
  findTable: function (r, e, a) {
    for (var t = Typr.B, n = t.readUshort(r, a + 4), o = a + 12, i = 0; i < n; i++) {
      var s = t.readASCII(r, o, 4),
        d = (t.readUint(r, o + 4), t.readUint(r, o + 8)),
        u = t.readUint(r, o + 12);
      if (s == e) return [d, u];
      o += 16;
    }
    return null;
  },
  T: {}
};
Typr.B = {
  readFixed: function (r, e) {
    return (r[e] << 8 | r[e + 1]) + (r[e + 2] << 8 | r[e + 3]) / 65540;
  },
  readF2dot14: function (r, e) {
    return Typr.B.readShort(r, e) / 16384;
  },
  readInt: function (r, e) {
    var a = Typr.B.t.uint8;
    return a[0] = r[e + 3], a[1] = r[e + 2], a[2] = r[e + 1], a[3] = r[e], Typr.B.t.int32[0];
  },
  readInt8: function (r, e) {
    return Typr.B.t.uint8[0] = r[e], Typr.B.t.int8[0];
  },
  readShort: function (r, e) {
    var a = Typr.B.t.uint8;
    return a[1] = r[e], a[0] = r[e + 1], Typr.B.t.int16[0];
  },
  readUshort: function (r, e) {
    return r[e] << 8 | r[e + 1];
  },
  writeUshort: function (r, e, a) {
    r[e] = a >> 8 & 255, r[e + 1] = 255 & a;
  },
  readUshorts: function (r, e, a) {
    for (var t = [], n = 0; n < a; n++) {
      var o = Typr.B.readUshort(r, e + 2 * n);
      t.push(o);
    }
    return t;
  },
  readUint: function (r, e) {
    var a = Typr.B.t.uint8;
    return a[3] = r[e], a[2] = r[e + 1], a[1] = r[e + 2], a[0] = r[e + 3], Typr.B.t.uint32[0];
  },
  writeUint: function (r, e, a) {
    r[e] = a >> 24 & 255, r[e + 1] = a >> 16 & 255, r[e + 2] = a >> 8 & 255, r[e + 3] = 255 & a;
  },
  readUint64: function (r, e) {
    return 4294967296 * Typr.B.readUint(r, e) + Typr.B.readUint(r, e + 4);
  },
  readASCII: function (r, e, a) {
    for (var t = "", n = 0; n < a; n++) t += String.fromCharCode(r[e + n]);
    return t;
  },
  writeASCII: function (r, e, a) {
    for (var t = 0; t < a.length; t++) r[e + t] = a.charCodeAt(t);
  },
  readUnicode: function (r, e, a) {
    for (var t = "", n = 0; n < a; n++) {
      var o = r[e++] << 8 | r[e++];
      t += String.fromCharCode(o);
    }
    return t;
  },
  _tdec: window.TextDecoder ? new window.TextDecoder() : null,
  readUTF8: function (r, e, a) {
    var t = Typr.B._tdec;
    return t && 0 == e && a == r.length ? t.decode(r) : Typr.B.readASCII(r, e, a);
  },
  readBytes: function (r, e, a) {
    for (var t = [], n = 0; n < a; n++) t.push(r[e + n]);
    return t;
  },
  readASCIIArray: function (r, e, a) {
    for (var t = [], n = 0; n < a; n++) t.push(String.fromCharCode(r[e + n]));
    return t;
  },
  t: function () {
    var r = new ArrayBuffer(8);
    return {
      buff: r,
      int8: new Int8Array(r),
      uint8: new Uint8Array(r),
      int16: new Int16Array(r),
      uint16: new Uint16Array(r),
      int32: new Int32Array(r),
      uint32: new Uint32Array(r)
    };
  }()
}, Typr.T.CFF = {
  parseTab: function (r, e, a) {
    var t = Typr.B,
      n = Typr.T.CFF;
    (r = new Uint8Array(r.buffer, e, a))[e = 0], r[++e], r[++e], r[++e];
    e++;
    var o = [];
    e = n.readIndex(r, e, o);
    for (var i = [], s = 0; s < o.length - 1; s++) i.push(t.readASCII(r, e + o[s], o[s + 1] - o[s]));
    e += o[o.length - 1];
    var d = [];
    e = n.readIndex(r, e, d);
    var u = [];
    for (s = 0; s < d.length - 1; s++) u.push(n.readDict(r, e + d[s], e + d[s + 1]));
    e += d[d.length - 1];
    var h = u[0],
      p = [];
    e = n.readIndex(r, e, p);
    var f = [];
    for (s = 0; s < p.length - 1; s++) f.push(t.readASCII(r, e + p[s], p[s + 1] - p[s]));
    if (e += p[p.length - 1], n.readSubrs(r, e, h), h.CharStrings && (h.CharStrings = n.readBytes(r, h.CharStrings)), h.ROS) {
      e = h.FDArray;
      var l = [];
      e = n.readIndex(r, e, l), h.FDArray = [];
      for (s = 0; s < l.length - 1; s++) {
        var v = n.readDict(r, e + l[s], e + l[s + 1]);
        n._readFDict(r, v, f), h.FDArray.push(v);
      }
      e += l[l.length - 1], e = h.FDSelect, h.FDSelect = [];
      var y = r[e];
      if (e++, 3 != y) throw y;
      var c = t.readUshort(r, e);
      e += 2;
      for (s = 0; s < c + 1; s++) h.FDSelect.push(t.readUshort(r, e), r[e + 2]), e += 3;
    }
    return h.charset && (h.charset = n.readCharset(r, h.charset, h.CharStrings.length)), n._readFDict(r, h, f), h;
  },
  _readFDict: function (r, e, a) {
    var t,
      n = Typr.T.CFF;
    for (var o in e.Private && (t = e.Private[1], e.Private = n.readDict(r, t, t + e.Private[0]), e.Private.Subrs && n.readSubrs(r, t + e.Private.Subrs, e.Private)), e) -1 != ["FamilyName", "FontName", "FullName", "Notice", "version", "Copyright"].indexOf(o) && (e[o] = a[e[o] - 426 + 35]);
  },
  readSubrs: function (r, e, a) {
    a.Subrs = Typr.T.CFF.readBytes(r, e);
    var t,
      n = a.Subrs.length + 1;
    t = n < 1240 ? 107 : n < 33900 ? 1131 : 32768, a.Bias = t;
  },
  readBytes: function (r, e) {
    Typr.B;
    var a = [];
    e = Typr.T.CFF.readIndex(r, e, a);
    for (var t = [], n = a.length - 1, o = r.byteOffset + e, i = 0; i < n; i++) {
      var s = a[i];
      t.push(new Uint8Array(r.buffer, o + s, a[i + 1] - s));
    }
    return t;
  },
  tableSE: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8,
    9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
    40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69,
    70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 96, 97, 98, 99, 100, 101, 102, 103,
    104, 105, 106, 107, 108, 109, 110, 0, 111, 112, 113, 114, 0, 115, 116, 117, 118, 119, 120, 121, 122, 0, 123, 0, 124, 125,
    126, 127, 128, 129, 130, 131, 0, 132, 133, 0, 134, 135, 136, 137, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 138, 0,
    139, 0, 0, 0, 0, 140, 141, 142, 143, 0, 0, 0, 0, 0, 144, 0, 0, 0, 145, 0, 0, 146, 147, 148, 149, 0, 0, 0, 0],
  glyphByUnicode: function (r, e) {
    for (var a = 0; a < r.charset.length; a++) if (r.charset[a] == e) return a;
    return -1;
  },
  glyphBySE: function (r, e) {
    return e < 0 || e > 255 ? -1 : Typr.T.CFF.glyphByUnicode(r, Typr.T.CFF.tableSE[e]);
  },
  readCharset: function (r, e, a) {
    var t = Typr.B,
      n = [".notdef"],
      o = r[e];
    if (e++, 0 == o) for (var i = 0; i < a; i++) {
      var s = t.readUshort(r, e);
      e += 2, n.push(s);
    } else {
      if (1 != o && 2 != o) throw "error: format: " + o;
      for (; n.length < a;) {
        s = t.readUshort(r, e);
        e += 2;
        var d = 0;
        1 == o ? (d = r[e], e++) : (d = t.readUshort(r, e), e += 2);
        for (i = 0; i <= d; i++) n.push(s), s++;
      }
    }
    return n;
  },
  readIndex: function (r, e, a) {
    var t = Typr.B,
      n = t.readUshort(r, e) + 1,
      o = r[e += 2];
    if (e++, 1 == o) for (var i = 0; i < n; i++) a.push(r[e + i]);else if (2 == o) for (i = 0; i < n; i++) a.push(t.readUshort(r, e + 2 * i));else if (3 == o) for (i = 0; i < n; i++) a.push(16777215 & t.readUint(r, e + 3 * i - 1));else if (4 == o) for (i = 0; i < n; i++) a.push(t.readUint(r, e + 4 * i));else if (1 != n) throw "unsupported offset size: " + o + ", count: " + n;
    return (e += n * o) - 1;
  },
  getCharString: function (r, e, a) {
    var t = Typr.B,
      n = r[e],
      o = r[e + 1],
      i = (r[e + 2], r[e + 3], r[e + 4], 1),
      s = null,
      d = null;
    n <= 20 && (s = n, i = 1), 12 == n && (s = 100 * n + o, i = 2), 21 <= n && n <= 27 && (s = n, i = 1), 28 == n && (d = t.readShort(r, e + 1), i = 3),
      29 <= n && n <= 31 && (s = n, i = 1), 32 <= n && n <= 246 && (d = n - 139, i = 1), 247 <= n && n <= 250 && (d = 256 * (n - 247) + o + 108, i = 2),
      251 <= n && n <= 254 && (d = 256 * -(n - 251) - o - 108, i = 2), 255 == n && (d = t.readInt(r, e + 1) / 65535, i = 5), a.val = null != d ? d : "o" + s,
      a.size = i;
  },
  readCharString: function (r, e, a) {
    for (var t = e + a, n = Typr.B, o = []; e < t;) {
      var i = r[e],
        s = r[e + 1],
        d = (r[e + 2], r[e + 3], r[e + 4], 1),
        u = null,
        h = null;
      i <= 20 && (u = i, d = 1), 12 == i && (u = 100 * i + s, d = 2), 19 != i && 20 != i || (u = i, d = 2), 21 <= i && i <= 27 && (u = i, d = 1),
        28 == i && (h = n.readShort(r, e + 1), d = 3), 29 <= i && i <= 31 && (u = i, d = 1), 32 <= i && i <= 246 && (h = i - 139, d = 1),
        247 <= i && i <= 250 && (h = 256 * (i - 247) + s + 108, d = 2), 251 <= i && i <= 254 && (h = 256 * -(i - 251) - s - 108, d = 2),
        255 == i && (h = n.readInt(r, e + 1) / 65535, d = 5), o.push(null != h ? h : "o" + u), e += d;
    }
    return o;
  },
  readDict: function (r, e, a) {
    for (var t = Typr.B, n = {}, o = []; e < a;) {
      var i = r[e],
        s = r[e + 1],
        d = (r[e + 2], r[e + 3], r[e + 4], 1),
        u = null,
        h = null;
      if (28 == i && (h = t.readShort(r, e + 1), d = 3), 29 == i && (h = t.readInt(r, e + 1), d = 5), 32 <= i && i <= 246 && (h = i - 139, d = 1),
        247 <= i && i <= 250 && (h = 256 * (i - 247) + s + 108, d = 2), 251 <= i && i <= 254 && (h = 256 * -(i - 251) - s - 108, d = 2),
        255 == i) throw h = t.readInt(r, e + 1) / 65535, d = 5, "unknown number";
      if (30 == i) {
        var p = [];
        for (d = 1;;) {
          var f = r[e + d];
          d++;
          var l = f >> 4,
            v = 15 & f;
          if (15 != l && p.push(l), 15 != v && p.push(v), 15 == v) break;
        }
        for (var y = "", c = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, ".", "e", "e-", "reserved", "-", "endOfNumber"], S = 0; S < p.length; S++) y += c[p[S]];
        h = parseFloat(y);
      }
      if (i <= 21) if (u = ["version", "Notice", "FullName", "FamilyName", "Weight", "FontBBox", "BlueValues", "OtherBlues", "FamilyBlues", "FamilyOtherBlues",
        "StdHW", "StdVW", "escape", "UniqueID", "XUID", "charset", "Encoding", "CharStrings", "Private", "Subrs", "defaultWidthX",
        "nominalWidthX"][i],
        d = 1, 12 == i) u = ["Copyright", "isFixedPitch", "ItalicAngle", "UnderlinePosition", "UnderlineThickness", "PaintType", "CharstringType", "FontMatrix",
        "StrokeWidth", "BlueScale", "BlueShift", "BlueFuzz", "StemSnapH", "StemSnapV", "ForceBold", "", "", "LanguageGroup", "ExpansionFactor",
        "initialRandomSeed", "SyntheticBase", "PostScript", "BaseFontName", "BaseFontBlend", "", "", "", "", "", "", "ROS", "CIDFontVersion",
        "CIDFontRevision", "CIDFontType", "CIDCount", "UIDBase", "FDArray", "FDSelect", "FontName"][s],
        d = 2;
      null != u ? (n[u] = 1 == o.length ? o[0] : o, o = []) : o.push(h), e += d;
    }
    return n;
  }
}, Typr.T.cmap = {
  parseTab: function (r, e, a) {
    var t = {
      tables: [],
      ids: {},
      off: e
    };
    r = new Uint8Array(r.buffer, e, a);
    e = 0;
    var n = Typr.B,
      o = n.readUshort,
      i = Typr.T.cmap,
      s = (o(r, e), o(r, e += 2));
    e += 2;
    for (var d = [], u = 0; u < s; u++) {
      var h = o(r, e),
        p = o(r, e += 2);
      e += 2;
      var f = n.readUint(r, e);
      e += 4;
      var l = "p" + h + "e" + p,
        v = d.indexOf(f);
      if (-1 == v) {
        v = t.tables.length;
        var y = {};
        d.push(f);
        var c = y.format = o(r, f);
        0 == c ? y = i.parse0(r, f, y) : 4 == c ? y = i.parse4(r, f, y) : 6 == c ? y = i.parse6(r, f, y) : 12 == c && (y = i.parse12(r, f, y)), t.tables.push(y);
      }
      if (null != t.ids[l]) throw "multiple tables for one platform+encoding";
      t.ids[l] = v;
    }
    return t;
  },
  parse0: function (r, e, a) {
    var t = Typr.B;
    e += 2;
    var n = t.readUshort(r, e);
    e += 2;
    t.readUshort(r, e);
    e += 2, a.map = [];
    for (var o = 0; o < n - 6; o++) a.map.push(r[e + o]);
    return a;
  },
  parse4: function (r, e, a) {
    var t = Typr.B,
      n = t.readUshort,
      o = t.readUshorts,
      i = e,
      s = n(r, e += 2),
      d = (n(r, e += 2), n(r, e += 2));
    e += 2;
    var u = d >>> 1;
    a.searchRange = n(r, e), e += 2, a.entrySelector = n(r, e), e += 2, a.rangeShift = n(r, e), e += 2, a.endCount = o(r, e, u), e += 2 * u, e += 2, a.startCount = o(r, e, u), e += 2 * u, a.idDelta = [];
    for (var h = 0; h < u; h++) a.idDelta.push(t.readShort(r, e)), e += 2;
    return a.idRangeOffset = o(r, e, u), e += 2 * u, a.glyphIdArray = o(r, e, i + s - e >>> 1), a;
  },
  parse6: function (r, e, a) {
    var t = Typr.B;
    e += 2;
    t.readUshort(r, e);
    e += 2;
    t.readUshort(r, e);
    e += 2, a.firstCode = t.readUshort(r, e), e += 2;
    var n = t.readUshort(r, e);
    e += 2, a.glyphIdArray = [];
    for (var o = 0; o < n; o++) a.glyphIdArray.push(t.readUshort(r, e)), e += 2;
    return a;
  },
  parse12: function (r, e, a) {
    var t = Typr.B.readUint,
      n = (t(r, e += 4), t(r, e += 4), 3 * t(r, e += 4));
    e += 4;
    for (var o = a.groups = new Uint32Array(n), i = 0; i < n; i += 3) o[i] = t(r, e + (i << 2)), o[i + 1] = t(r, e + (i << 2) + 4), o[i + 2] = t(r, e + (i << 2) + 8);
    return a;
  }
}, Typr.T.glyf = {
  parseTab: function (r, e, a, t) {
    for (var n = [], o = t.maxp.numGlyphs, i = 0; i < o; i++) n.push(null);
    return n;
  },
  _parseGlyf: function (r, e) {
    var a = Typr.B,
      t = r._data,
      n = r.loca;
    if (n[e] == n[e + 1]) return null;
    var o = Typr.findTable(t, "glyf", r._offset)[0] + n[e],
      i = {};
    if (i.noc = a.readShort(t, o), o += 2, i.xMin = a.readShort(t, o), o += 2, i.yMin = a.readShort(t, o), o += 2, i.xMax = a.readShort(t, o),
      o += 2, i.yMax = a.readShort(t, o), o += 2, i.xMin >= i.xMax || i.yMin >= i.yMax) return null;
    if (i.noc > 0) {
      i.endPts = [];
      for (var s = 0; s < i.noc; s++) i.endPts.push(a.readUshort(t, o)), o += 2;
      var d = a.readUshort(t, o);
      if (o += 2, t.length - o < d) return null;
      i.instructions = a.readBytes(t, o, d), o += d;
      var u = i.endPts[i.noc - 1] + 1;
      i.flags = [];
      for (s = 0; s < u; s++) {
        var h = t[o];
        if (o++, i.flags.push(h), 8 & h) {
          var p = t[o];
          o++;
          for (var f = 0; f < p; f++) i.flags.push(h), s++;
        }
      }
      i.xs = [];
      for (s = 0; s < u; s++) {
        var l = !!(2 & i.flags[s]),
          v = !!(16 & i.flags[s]);
        l ? (i.xs.push(v ? t[o] : -t[o]), o++) : v ? i.xs.push(0) : (i.xs.push(a.readShort(t, o)), o += 2);
      }
      i.ys = [];
      for (s = 0; s < u; s++) {
        l = !!(4 & i.flags[s]), v = !!(32 & i.flags[s]);
        l ? (i.ys.push(v ? t[o] : -t[o]), o++) : v ? i.ys.push(0) : (i.ys.push(a.readShort(t, o)), o += 2);
      }
      var y = 0,
        c = 0;
      for (s = 0; s < u; s++) y += i.xs[s], c += i.ys[s], i.xs[s] = y, i.ys[s] = c;
    } else {
      var S;
      i.parts = [];
      do {
        S = a.readUshort(t, o), o += 2;
        var T = {
          m: {
            a: 1,
            b: 0,
            c: 0,
            d: 1,
            tx: 0,
            ty: 0
          },
          p1: -1,
          p2: -1
        };
        if (i.parts.push(T), T.glyphIndex = a.readUshort(t, o), o += 2, 1 & S) {
          var U = a.readShort(t, o);
          o += 2;
          var g = a.readShort(t, o);
          o += 2;
        } else {
          U = a.readInt8(t, o);
          o++;
          g = a.readInt8(t, o);
          o++;
        }
        2 & S ? (T.m.tx = U, T.m.ty = g) : (T.p1 = U, T.p2 = g), 8 & S ? (T.m.a = T.m.d = a.readF2dot14(t, o), o += 2) : 64 & S ? (T.m.a = a.readF2dot14(t, o), o += 2, T.m.d = a.readF2dot14(t, o), o += 2) : 128 & S && (T.m.a = a.readF2dot14(t, o), o += 2, T.m.b = a.readF2dot14(t, o), o += 2, T.m.c = a.readF2dot14(t, o), o += 2, T.m.d = a.readF2dot14(t, o), o += 2);
      } while (32 & S);
      if (256 & S) {
        var m = a.readUshort(t, o);
        o += 2, i.instr = [];
        for (s = 0; s < m; s++) i.instr.push(t[o]), o++;
      }
    }
    return i;
  }
}, Typr.T.head = {
  parseTab: function (r, e, a) {
    var t = Typr.B,
      n = {};
    t.readFixed(r, e);
    e += 4, n.fontRevision = t.readFixed(r, e), e += 4;
    t.readUint(r, e);
    e += 4;
    t.readUint(r, e);
    return e += 4, n.flags = t.readUshort(r, e), e += 2, n.unitsPerEm = t.readUshort(r, e), e += 2, n.created = t.readUint64(r, e),
      e += 8, n.modified = t.readUint64(r, e), e += 8, n.xMin = t.readShort(r, e), e += 2, n.yMin = t.readShort(r, e), e += 2,
      n.xMax = t.readShort(r, e), e += 2, n.yMax = t.readShort(r, e), e += 2, n.macStyle = t.readUshort(r, e), e += 2, n.lowestRecPPEM = t.readUshort(r, e),
      e += 2, n.fontDirectionHint = t.readShort(r, e), e += 2, n.indexToLocFormat = t.readShort(r, e), e += 2, n.glyphDataFormat = t.readShort(r, e),
      e += 2, n;
  }
}, Typr.T.hhea = {
  parseTab: function (r, e, a) {
    var t = Typr.B,
      n = {};
    t.readFixed(r, e);
    e += 4;
    for (var o = ["ascender", "descender", "lineGap", "advanceWidthMax", "minLeftSideBearing", "minRightSideBearing", "xMaxExtent", "caretSlopeRise",
      "caretSlopeRun", "caretOffset", "res0", "res1", "res2", "res3", "metricDataFormat", "numberOfHMetrics"], i = 0; i < o.length; i++) {
      var s = o[i],
        d = "advanceWidthMax" == s || "numberOfHMetrics" == s ? t.readUshort : t.readShort;
      n[s] = d(r, e + 2 * i);
    }
    return n;
  }
}, Typr.T.hmtx = {
  parseTab: function (r, e, a, t) {
    for (var n = Typr.B, o = [], i = [], s = t.maxp.numGlyphs, d = t.hhea.numberOfHMetrics, u = 0, h = 0, p = 0; p < d;) u = n.readUshort(r, e + (p << 2)), h = n.readShort(r, e + (p << 2) + 2), o.push(u), i.push(h), p++;
    for (; p < s;) o.push(u), i.push(h), p++;
    return {
      aWidth: o,
      lsBearing: i
    };
  }
}, Typr.T.kern = {
  parseTab: function (r, e, a, t) {
    var n = Typr.B,
      o = Typr.T.kern;
    if (1 == n.readUshort(r, e)) return o.parseV1(r, e, a, t);
    var i = n.readUshort(r, e + 2);
    e += 4;
    for (var s = {
        glyph1: [],
        rval: []
      }, d = 0; d < i; d++) {
      e += 2;
      a = n.readUshort(r, e);
      e += 2;
      var u = n.readUshort(r, e);
      e += 2;
      var h = u >>> 8;
      0 == (h &= 15) && (e = o.readFormat0(r, e, s));
    }
    return s;
  },
  parseV1: function (r, e, a, t) {
    var n = Typr.B,
      o = Typr.T.kern,
      i = (n.readFixed(r, e), n.readUint(r, e + 4));
    e += 8;
    for (var s = {
        glyph1: [],
        rval: []
      }, d = 0; d < i; d++) {
      n.readUint(r, e);
      e += 4;
      var u = n.readUshort(r, e);
      e += 2;
      n.readUshort(r, e);
      e += 2, 0 == (255 & u) && (e = o.readFormat0(r, e, s));
    }
    return s;
  },
  readFormat0: function (r, e, a) {
    var t = Typr.B,
      n = t.readUshort,
      o = -1,
      i = n(r, e);
    n(r, e + 2), n(r, e + 4), n(r, e + 6);
    e += 8;
    for (var s = 0; s < i; s++) {
      var d = n(r, e),
        u = n(r, e += 2);
      e += 2;
      var h = t.readShort(r, e);
      e += 2, d != o && (a.glyph1.push(d), a.rval.push({
        glyph2: [],
        vals: []
      }));
      var p = a.rval[a.rval.length - 1];
      p.glyph2.push(u), p.vals.push(h), o = d;
    }
    return e;
  }
}, Typr.T.loca = {
  parseTab: function (r, e, a, t) {
    var n = Typr.B,
      o = [],
      i = t.head.indexToLocFormat,
      s = t.maxp.numGlyphs + 1;
    if (0 == i) for (var d = 0; d < s; d++) o.push(n.readUshort(r, e + (d << 1)) << 1);
    if (1 == i) for (d = 0; d < s; d++) o.push(n.readUint(r, e + (d << 2)));
    return o;
  }
}, Typr.T.maxp = {
  parseTab: function (r, e, a) {
    var t = Typr.B,
      n = t.readUshort,
      o = {};
    t.readUint(r, e);
    return e += 4, o.numGlyphs = n(r, e), e += 2, o;
  }
}, Typr.T.name = {
  parseTab: function (r, e, a) {
    var t = Typr.B,
      n = {};
    t.readUshort(r, e);
    e += 2;
    var o = t.readUshort(r, e);
    e += 2;
    t.readUshort(r, e);
    for (var i = ["copyright", "fontFamily", "fontSubfamily", "ID", "fullName", "version", "postScriptName", "trademark", "manufacturer",
      "designer", "description", "urlVendor", "urlDesigner", "licence", "licenceURL", "---", "typoFamilyName", "typoSubfamilyName",
      "compatibleFull", "sampleText", "postScriptCID", "wwsFamilyName", "wwsSubfamilyName", "lightPalette", "darkPalette"], s = e += 2, d = t.readUshort, u = 0; u < o; u++) {
      var h = d(r, e),
        p = d(r, e += 2),
        f = d(r, e += 2),
        l = d(r, e += 2),
        v = d(r, e += 2),
        y = d(r, e += 2);
      e += 2;
      var c,
        S = s + 12 * o + y;
      0 == h || 3 == h && 0 == p ? c = t.readUnicode(r, S, v / 2) : 0 == p ? c = t.readASCII(r, S, v) : 1 == p || 3 == p || 4 == p || 10 == p ? c = t.readUnicode(r, S, v / 2) : 1 == h ? (c = t.readASCII(r, S, v), console.log("reading unknown MAC encoding " + p + " as ASCII")) : (console.log("unknown encoding " + p + ", platformID: " + h), c = t.readASCII(r, S, v));
      var T = "p" + h + "," + f.toString(16);
      null == n[T] && (n[T] = {}), n[T][i[l]] = c, n[T]._lang = f;
    }
    var U,
      g = "postScriptName";
    for (var m in n) if (null != n[m][g] && 1033 == n[m]._lang) return n[m];
    for (var m in n) if (null != n[m][g] && 0 == n[m]._lang) return n[m];
    for (var m in n) if (null != n[m][g] && 3084 == n[m]._lang) return n[m];
    for (var m in n) if (null != n[m][g]) return n[m];
    for (var m in n) {
      U = n[m];
      break;
    }
    return console.log("returning name table with languageID " + U._lang), null == U[g] && null != U.ID && (U[g] = U.ID), U;
  }
}, Typr.T.OS2 = {
  parseTab: function (r, e, a) {
    var t = Typr.B.readUshort(r, e);
    e += 2;
    var n = Typr.T.OS2,
      o = {};
    if (0 == t) n.version0(r, e, o);else if (1 == t) n.version1(r, e, o);else if (2 == t || 3 == t || 4 == t) n.version2(r, e, o);else {
      if (5 != t) throw "unknown OS/2 table version: " + t;
      n.version5(r, e, o);
    }
    return o;
  },
  version0: function (r, e, a) {
    var t = Typr.B;
    return a.xAvgCharWidth = t.readShort(r, e), e += 2, a.usWeightClass = t.readUshort(r, e), e += 2, a.usWidthClass = t.readUshort(r, e),
      e += 2, a.fsType = t.readUshort(r, e), e += 2, a.ySubscriptXSize = t.readShort(r, e), e += 2, a.ySubscriptYSize = t.readShort(r, e),
      e += 2, a.ySubscriptXOffset = t.readShort(r, e), e += 2, a.ySubscriptYOffset = t.readShort(r, e), e += 2, a.ySuperscriptXSize = t.readShort(r, e),
      e += 2, a.ySuperscriptYSize = t.readShort(r, e), e += 2, a.ySuperscriptXOffset = t.readShort(r, e), e += 2, a.ySuperscriptYOffset = t.readShort(r, e),
      e += 2, a.yStrikeoutSize = t.readShort(r, e), e += 2, a.yStrikeoutPosition = t.readShort(r, e), e += 2, a.sFamilyClass = t.readShort(r, e),
      e += 2, a.panose = t.readBytes(r, e, 10), e += 10, a.ulUnicodeRange1 = t.readUint(r, e), e += 4, a.ulUnicodeRange2 = t.readUint(r, e),
      e += 4, a.ulUnicodeRange3 = t.readUint(r, e), e += 4, a.ulUnicodeRange4 = t.readUint(r, e), e += 4, a.achVendID = t.readASCII(r, e, 4),
      e += 4, a.fsSelection = t.readUshort(r, e), e += 2, a.usFirstCharIndex = t.readUshort(r, e), e += 2, a.usLastCharIndex = t.readUshort(r, e),
      e += 2, a.sTypoAscender = t.readShort(r, e), e += 2, a.sTypoDescender = t.readShort(r, e), e += 2, a.sTypoLineGap = t.readShort(r, e),
      e += 2, a.usWinAscent = t.readUshort(r, e), e += 2, a.usWinDescent = t.readUshort(r, e), e += 2;
  },
  version1: function (r, e, a) {
    var t = Typr.B;
    return e = Typr.T.OS2.version0(r, e, a), a.ulCodePageRange1 = t.readUint(r, e), e += 4, a.ulCodePageRange2 = t.readUint(r, e), e += 4;
  },
  version2: function (r, e, a) {
    var t = Typr.B,
      n = t.readUshort;
    return e = Typr.T.OS2.version1(r, e, a), a.sxHeight = t.readShort(r, e), e += 2, a.sCapHeight = t.readShort(r, e), e += 2, a.usDefault = n(r, e),
      e += 2, a.usBreak = n(r, e), e += 2, a.usMaxContext = n(r, e), e += 2;
  },
  version5: function (r, e, a) {
    var t = Typr.B.readUshort;
    return e = Typr.T.OS2.version2(r, e, a), a.usLowerOpticalPointSize = t(r, e), e += 2, a.usUpperOpticalPointSize = t(r, e), e += 2;
  }
}, Typr.T.post = {
  parseTab: function (r, e, a) {
    var t = Typr.B,
      n = {};
    return n.version = t.readFixed(r, e), e += 4, n.italicAngle = t.readFixed(r, e), e += 4, n.underlinePosition = t.readShort(r, e), e += 2, n.underlineThickness = t.readShort(r, e), e += 2, n;
  }
}, Typr.T.SVG = {
  parseTab: function (r, e, a) {
    var t = Typr.B,
      n = {
        entries: []
      },
      o = e;
    t.readUshort(r, e);
    e += 2;
    var i = t.readUint(r, e);
    e += 4;
    t.readUint(r, e);
    e += 4, e = i + o;
    var s = t.readUshort(r, e);
    e += 2;
    for (var d = 0; d < s; d++) {
      var u = t.readUshort(r, e);
      e += 2;
      var h = t.readUshort(r, e);
      e += 2;
      var p = t.readUint(r, e);
      e += 4;
      var f = t.readUint(r, e);
      e += 4;
      for (var l = new Uint8Array(r.buffer, o + p + i, f), v = t.readUTF8(l, 0, l.length), y = u; y <= h; y++) n.entries[y] = v;
    }
    return n;
  }
};
;

/**
 * Minified by jsDelivr using Terser v5.37.0.
 * Original file: /gh/photopea/Typr.js@f4fcdeb8014edc75ab7296bd85ac9cde8cb30489/src/Typr.U.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
Typr.U = {
  shape: function (t, e, r) {
    for (var s = function (t, e, r, s) {
        var n = e[r],
          a = e[r + 1],
          h = t.kern;
        if (h) {
          var o = h.glyph1.indexOf(n);
          if (-1 != o) {
            var f = h.rval[o].glyph2.indexOf(a);
            if (-1 != f) return [0, 0, h.rval[o].vals[f], 0];
          }
        }
        return [0, 0, 0, 0];
      }, n = [], a = 0; a < e.length; a++) {
      var h = e.codePointAt(a);
      h > 65535 && a++, n.push(Typr.U.codeToGlyph(t, h));
    }
    var o = [];
    for (a = 0; a < n.length; a++) {
      var f = s(t, n, a),
        i = n[a],
        l = t.hmtx.aWidth[i] + f[2];
      o.push({
        g: i,
        cl: a,
        dx: 0,
        dy: 0,
        ax: l,
        ay: 0
      });
    }
    return o;
  },
  shapeToPath: function (t, e, r) {
    for (var s = {
        cmds: [],
        crds: []
      }, n = 0, a = 0, h = 0; h < e.length; h++) {
      for (var o = e[h], f = Typr.U.glyphToPath(t, o.g), i = f.crds, l = 0; l < i.length; l += 2) s.crds.push(i[l] + n + o.dx), s.crds.push(i[l + 1] + a + o.dy);
      r && s.cmds.push(r);
      for (l = 0; l < f.cmds.length; l++) s.cmds.push(f.cmds[l]);
      var c = s.cmds.length;
      r && 0 != c && "X" != s.cmds[c - 1] && s.cmds.push("X"), n += o.ax, a += o.ay;
    }
    return {
      cmds: s.cmds,
      crds: s.crds
    };
  },
  codeToGlyph: function (t, e) {
    for (var r = t.cmap, s = -1, n = ["p3e10", "p0e4", "p3e1", "p1e0", "p0e3", "p0e1"], a = 0; a < n.length; a++) if (null != r.ids[n[a]]) {
      s = r.ids[n[a]];
      break;
    }
    if (-1 == s) throw "no familiar platform and encoding!";
    var h = function (t, e, r) {
        for (var s = 0, n = Math.floor(t.length / e); s + 1 != n;) {
          var a = s + (n - s >>> 1);
          t[a * e] <= r ? s = a : n = a;
        }
        return s * e;
      },
      o = r.tables[s],
      f = o.format,
      i = -1;
    if (0 == f) i = e >= o.map.length ? 0 : o.map[e];else if (4 == f) {
      var l = -1,
        c = o.endCount;
      if (e > c[c.length - 1] ? l = -1 : c[l = h(c, 1, e)] < e && l++, -1 == l) i = 0;else if (e < o.startCount[l]) i = 0;else {
        i = 65535 & (0 != o.idRangeOffset[l] ? o.glyphIdArray[e - o.startCount[l] + (o.idRangeOffset[l] >> 1) - (o.idRangeOffset.length - l)] : e + o.idDelta[l]);
      }
    } else if (6 == f) {
      var u = e - o.firstCode,
        d = o.glyphIdArray;
      i = u < 0 || u >= d.length ? 0 : d[u];
    } else {
      if (12 != f) throw "unknown cmap table format " + o.format;
      var v = o.groups;
      e > v[v.length - 2] ? i = 0 : (v[a = h(v, 3, e)] <= e && e <= v[a + 1] && (i = v[a + 2] + (e - v[a])), -1 == i && (i = 0));
    }
    var p = t["SVG "],
      g = t.loca;
    return 0 == i || null != t["CFF "] || null != p && null != p.entries[i] || g[i] != g[i + 1] || -1 != [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8232, 8233, 8239, 12288, 6158, 8203, 8204, 8205, 8288, 65279].indexOf(e) || 8192 <= e && e <= 8202 || (i = 0),
      i;
  },
  glyphToPath: function (t, e) {
    var r = {
        cmds: [],
        crds: []
      },
      s = t["SVG "],
      n = t["CFF "],
      a = Typr.U;
    if (s && s.entries[e]) {
      var h = s.entries[e];
      null != h && ("string" == typeof h && (h = a.SVG.toPath(h), s.entries[e] = h), r = h);
    } else if (n) {
      var o = n.Private,
        f = {
          x: 0,
          y: 0,
          stack: [],
          nStems: 0,
          haveWidth: !1,
          width: o ? o.defaultWidthX : 0,
          open: !1
        };
      if (n.ROS) {
        for (var i = 0; n.FDSelect[i + 2] <= e;) i += 2;
        o = n.FDArray[n.FDSelect[i + 1]].Private;
      }
      a._drawCFF(n.CharStrings[e], f, n, o, r);
    } else t.glyf && a._drawGlyf(e, t, r);
    return {
      cmds: r.cmds,
      crds: r.crds
    };
  },
  _drawGlyf: function (t, e, r) {
    var s = e.glyf[t];
    null == s && (s = e.glyf[t] = Typr.T.glyf._parseGlyf(e, t)), null != s && (s.noc > -1 ? Typr.U._simpleGlyph(s, r) : Typr.U._compoGlyph(s, e, r));
  },
  _simpleGlyph: function (t, e) {
    for (var r = Typr.U.P, s = 0; s < t.noc; s++) {
      for (var n = 0 == s ? 0 : t.endPts[s - 1] + 1, a = t.endPts[s], h = n; h <= a; h++) {
        var o = h == n ? a : h - 1,
          f = h == a ? n : h + 1,
          i = 1 & t.flags[h],
          l = 1 & t.flags[o],
          c = 1 & t.flags[f],
          u = t.xs[h],
          d = t.ys[h];
        if (h == n) if (i) {
          if (!l) {
            r.MoveTo(e, u, d);
            continue;
          }
          r.MoveTo(e, t.xs[o], t.ys[o]);
        } else l ? r.MoveTo(e, t.xs[o], t.ys[o]) : r.MoveTo(e, Math.floor(.5 * (t.xs[o] + u)), Math.floor(.5 * (t.ys[o] + d)));
        i ? l && r.LineTo(e, u, d) : c ? r.qCurveTo(e, u, d, t.xs[f], t.ys[f]) : r.qCurveTo(e, u, d, Math.floor(.5 * (u + t.xs[f])), Math.floor(.5 * (d + t.ys[f])));
      }
      r.ClosePath(e);
    }
  },
  _compoGlyph: function (t, e, r) {
    for (var s = 0; s < t.parts.length; s++) {
      var n = {
          cmds: [],
          crds: []
        },
        a = t.parts[s];
      Typr.U._drawGlyf(a.glyphIndex, e, n);
      for (var h = a.m, o = 0; o < n.crds.length; o += 2) {
        var f = n.crds[o],
          i = n.crds[o + 1];
        r.crds.push(f * h.a + i * h.b + h.tx), r.crds.push(f * h.c + i * h.d + h.ty);
      }
      for (o = 0; o < n.cmds.length; o++) r.cmds.push(n.cmds[o]);
    }
  },
  pathToSVG: function (t, e) {
    var r = t.cmds,
      s = t.crds;
    null == e && (e = 5);
    for (var n = [], a = 0, h = {
        M: 2,
        L: 2,
        Q: 4,
        C: 6
      }, o = 0; o < r.length; o++) {
      var f = r[o],
        i = a + (h[f] ? h[f] : 0);
      for (n.push(f); a < i;) {
        var l = s[a++];
        n.push(parseFloat(l.toFixed(e)) + (a == i ? "" : " "));
      }
    }
    return n.join("");
  },
  SVGToPath: function (t) {
    var e = {
      cmds: [],
      crds: []
    };
    return Typr.U.SVG.svgToPath(t, e), {
      cmds: e.cmds,
      crds: e.crds
    };
  },
  pathToContext: function (t, e) {
    for (var r = 0, s = t.cmds, n = t.crds, a = 0; a < s.length; a++) {
      var h = s[a];
      "M" == h ? (e.moveTo(n[r], n[r + 1]), r += 2) : "L" == h ? (e.lineTo(n[r], n[r + 1]), r += 2) : "C" == h ? (e.bezierCurveTo(n[r], n[r + 1], n[r + 2], n[r + 3], n[r + 4], n[r + 5]), r += 6) : "Q" == h ? (e.quadraticCurveTo(n[r], n[r + 1], n[r + 2], n[r + 3]), r += 4) : "#" == h.charAt(0) ? (e.beginPath(), e.fillStyle = h) : "Z" == h ? e.closePath() : "X" == h && e.fill();
    }
  },
  P: {
    MoveTo: function (t, e, r) {
      t.cmds.push("M"), t.crds.push(e, r);
    },
    LineTo: function (t, e, r) {
      t.cmds.push("L"), t.crds.push(e, r);
    },
    CurveTo: function (t, e, r, s, n, a, h) {
      t.cmds.push("C"), t.crds.push(e, r, s, n, a, h);
    },
    qCurveTo: function (t, e, r, s, n) {
      t.cmds.push("Q"), t.crds.push(e, r, s, n);
    },
    ClosePath: function (t) {
      t.cmds.push("Z");
    }
  },
  _drawCFF: function (t, e, r, s, n) {
    for (var a = e.stack, h = e.nStems, o = e.haveWidth, f = e.width, i = e.open, l = 0, c = e.x, u = e.y, d = 0, v = 0, p = 0, g = 0, m = 0, y = 0, T = 0, C = 0, b = 0, _ = 0, M = Typr.T.CFF, x = Typr.U.P, P = s.nominalWidthX, w = {
        val: 0,
        size: 0
      }; l < t.length;) {
      M.getCharString(t, l, w);
      var S = w.val;
      if (l += w.size, "o1" == S || "o18" == S) a.length % 2 != 0 && !o && (f = a.shift() + P), h += a.length >> 1, a.length = 0, o = !0;else if ("o3" == S || "o23" == S) {
        a.length % 2 != 0 && !o && (f = a.shift() + P), h += a.length >> 1, a.length = 0, o = !0;
      } else if ("o4" == S) a.length > 1 && !o && (f = a.shift() + P, o = !0), i && x.ClosePath(n), u += a.pop(), x.MoveTo(n, c, u), i = !0;else if ("o5" == S) for (; a.length > 0;) c += a.shift(), u += a.shift(), x.LineTo(n, c, u);else if ("o6" == S || "o7" == S) for (var F = a.length, A = "o6" == S, U = 0; U < F; U++) {
        var G = a.shift();
        A ? c += G : u += G, A = !A, x.LineTo(n, c, u);
      } else if ("o8" == S || "o24" == S) {
        F = a.length;
        for (var L = 0; L + 6 <= F;) d = c + a.shift(), v = u + a.shift(), p = d + a.shift(), g = v + a.shift(), c = p + a.shift(), u = g + a.shift(), x.CurveTo(n, d, v, p, g, c, u), L += 6;
        "o24" == S && (c += a.shift(), u += a.shift(), x.LineTo(n, c, u));
      } else {
        if ("o11" == S) break;
        if ("o1234" == S || "o1235" == S || "o1236" == S || "o1237" == S) "o1234" == S && (v = u, p = (d = c + a.shift()) + a.shift(), _ = g = v + a.shift(), y = g, C = u, c = (T = (m = (b = p + a.shift()) + a.shift()) + a.shift()) + a.shift(),
          x.CurveTo(n, d, v, p, g, b, _), x.CurveTo(n, m, y, T, C, c, u)),
          "o1235" == S && (d = c + a.shift(), v = u + a.shift(), p = d + a.shift(), g = v + a.shift(), b = p + a.shift(), _ = g + a.shift(), m = b + a.shift(),
          y = _ + a.shift(), T = m + a.shift(), C = y + a.shift(), c = T + a.shift(), u = C + a.shift(), a.shift(), x.CurveTo(n, d, v, p, g, b, _),
          x.CurveTo(n, m, y, T, C, c, u)),
          "o1236" == S && (d = c + a.shift(), v = u + a.shift(), p = d + a.shift(), _ = g = v + a.shift(), y = g, T = (m = (b = p + a.shift()) + a.shift()) + a.shift(),
          C = y + a.shift(), c = T + a.shift(), x.CurveTo(n, d, v, p, g, b, _), x.CurveTo(n, m, y, T, C, c, u)),
          "o1237" == S && (d = c + a.shift(), v = u + a.shift(), p = d + a.shift(), g = v + a.shift(), b = p + a.shift(), _ = g + a.shift(), m = b + a.shift(),
          y = _ + a.shift(), T = m + a.shift(), C = y + a.shift(), Math.abs(T - c) > Math.abs(C - u) ? c = T + a.shift() : u = C + a.shift(),
          x.CurveTo(n, d, v, p, g, b, _), x.CurveTo(n, m, y, T, C, c, u));else if ("o14" == S) {
          if (a.length > 0 && !o && (f = a.shift() + r.nominalWidthX, o = !0), 4 == a.length) {
            var k = a.shift(),
              O = a.shift(),
              V = a.shift(),
              W = a.shift(),
              B = M.glyphBySE(r, V),
              I = M.glyphBySE(r, W);
            Typr.U._drawCFF(r.CharStrings[B], e, r, s, n), e.x = k, e.y = O, Typr.U._drawCFF(r.CharStrings[I], e, r, s, n);
          }
          i && (x.ClosePath(n), i = !1);
        } else if ("o19" == S || "o20" == S) {
          a.length % 2 != 0 && !o && (f = a.shift() + P), h += a.length >> 1, a.length = 0, o = !0, l += h + 7 >> 3;
        } else if ("o21" == S) a.length > 2 && !o && (f = a.shift() + P, o = !0), u += a.pop(), c += a.pop(), i && x.ClosePath(n), x.MoveTo(n, c, u), i = !0;else if ("o22" == S) a.length > 1 && !o && (f = a.shift() + P, o = !0), c += a.pop(), i && x.ClosePath(n), x.MoveTo(n, c, u), i = !0;else if ("o25" == S) {
          for (; a.length > 6;) c += a.shift(), u += a.shift(), x.LineTo(n, c, u);
          d = c + a.shift(), v = u + a.shift(), p = d + a.shift(), g = v + a.shift(), c = p + a.shift(), u = g + a.shift(), x.CurveTo(n, d, v, p, g, c, u);
        } else if ("o26" == S) for (a.length % 2 && (c += a.shift()); a.length > 0;) d = c, v = u + a.shift(), c = p = d + a.shift(), u = (g = v + a.shift()) + a.shift(), x.CurveTo(n, d, v, p, g, c, u);else if ("o27" == S) for (a.length % 2 && (u += a.shift()); a.length > 0;) v = u, p = (d = c + a.shift()) + a.shift(), g = v + a.shift(), c = p + a.shift(), u = g, x.CurveTo(n, d, v, p, g, c, u);else if ("o10" == S || "o29" == S) {
          var q = "o10" == S ? s : r;
          if (0 == a.length) console.log("error: empty stack");else {
            var Q = a.pop(),
              X = q.Subrs[Q + q.Bias];
            e.x = c, e.y = u, e.nStems = h, e.haveWidth = o, e.width = f, e.open = i, Typr.U._drawCFF(X, e, r, s, n), c = e.x, u = e.y, h = e.nStems, o = e.haveWidth, f = e.width, i = e.open;
          }
        } else if ("o30" == S || "o31" == S) {
          var D = a.length,
            E = (L = 0, "o31" == S);
          for (L += D - (F = -3 & D); L < F;) E ? (v = u, p = (d = c + a.shift()) + a.shift(), u = (g = v + a.shift()) + a.shift(), F - L == 5 ? (c = p + a.shift(), L++) : c = p, E = !1) : (d = c, v = u + a.shift(), p = d + a.shift(), g = v + a.shift(), c = p + a.shift(), F - L == 5 ? (u = g + a.shift(), L++) : u = g, E = !0),
            x.CurveTo(n, d, v, p, g, c, u), L += 4;
        } else {
          if ("o" == (S + "").charAt(0)) throw console.log("Unknown operation: " + S, t), S;
          a.push(S);
        }
      }
    }
    e.x = c, e.y = u, e.nStems = h, e.haveWidth = o, e.width = f, e.open = i;
  },
  SVG: function () {
    var t = {
      getScale: function (t) {
        return Math.sqrt(Math.abs(t[0] * t[3] - t[1] * t[2]));
      },
      translate: function (e, r, s) {
        t.concat(e, [1, 0, 0, 1, r, s]);
      },
      rotate: function (e, r) {
        t.concat(e, [Math.cos(r), -Math.sin(r), Math.sin(r), Math.cos(r), 0, 0]);
      },
      scale: function (e, r, s) {
        t.concat(e, [r, 0, 0, s, 0, 0]);
      },
      concat: function (t, e) {
        var r = t[0],
          s = t[1],
          n = t[2],
          a = t[3],
          h = t[4],
          o = t[5];
        t[0] = r * e[0] + s * e[2], t[1] = r * e[1] + s * e[3], t[2] = n * e[0] + a * e[2], t[3] = n * e[1] + a * e[3], t[4] = h * e[0] + o * e[2] + e[4], t[5] = h * e[1] + o * e[3] + e[5];
      },
      invert: function (t) {
        var e = t[0],
          r = t[1],
          s = t[2],
          n = t[3],
          a = t[4],
          h = t[5],
          o = e * n - r * s;
        t[0] = n / o, t[1] = -r / o, t[2] = -s / o, t[3] = e / o, t[4] = (s * h - n * a) / o, t[5] = (r * a - e * h) / o;
      },
      multPoint: function (t, e) {
        var r = e[0],
          s = e[1];
        return [r * t[0] + s * t[2] + t[4], r * t[1] + s * t[3] + t[5]];
      },
      multArray: function (t, e) {
        for (var r = 0; r < e.length; r += 2) {
          var s = e[r],
            n = e[r + 1];
          e[r] = s * t[0] + n * t[2] + t[4], e[r + 1] = s * t[1] + n * t[3] + t[5];
        }
      }
    };
    function e(t, e, r) {
      for (var s = [], n = 0, a = 0, h = 0;;) {
        var o = t.indexOf(e, a),
          f = t.indexOf(r, a);
        if (-1 == o && -1 == f) break;
        -1 == f || -1 != o && o < f ? (0 == h && (s.push(t.slice(n, o).trim()), n = o + 1), h++, a = o + 1) : (-1 == o || -1 != f && f < o) && (0 == --h && (s.push(t.slice(n, f).trim()), n = f + 1), a = f + 1);
      }
      return s;
    }
    function r(r) {
      for (var n = e(r, "(", ")"), a = [1, 0, 0, 1, 0, 0], h = 0; h < n.length; h += 2) {
        var o = a;
        a = s(n[h], n[h + 1]), t.concat(a, o);
      }
      return a;
    }
    function s(e, r) {
      for (var s = [1, 0, 0, 1, 0, 0], n = !0, a = 0; a < r.length; a++) {
        var h = r.charAt(a);
        "," == h || " " == h ? n = !0 : "." == h ? (n || (r = r.slice(0, a) + "," + r.slice(a), a++), n = !1) : "-" == h && a > 0 && "e" != r[a - 1] && (r = r.slice(0, a) + " " + r.slice(a), a++, n = !0);
      }
      if (r = r.split(/\s*[\s,]\s*/).map(parseFloat), "translate" == e) 1 == r.length ? t.translate(s, r[0], 0) : t.translate(s, r[0], r[1]);else if ("scale" == e) 1 == r.length ? t.scale(s, r[0], r[0]) : t.scale(s, r[0], r[1]);else if ("rotate" == e) {
        var o = 0,
          f = 0;
        1 != r.length && (o = r[1], f = r[2]), t.translate(s, -o, -f), t.rotate(s, -Math.PI * r[0] / 180), t.translate(s, o, f);
      } else "matrix" == e ? s = r : console.log("unknown transform: ", e);
      return s;
    }
    function n(e, s, a) {
      for (var o = 0; o < e.length; o++) {
        var f = e[o],
          i = f.tagName,
          l = f.getAttribute("fill");
        if (null == l && (l = a), "g" == i) {
          var c = {
            crds: [],
            cmds: []
          };
          n(f.children, c, l);
          var u = f.getAttribute("transform");
          if (u) {
            var d = r(u);
            t.multArray(d, c.crds);
          }
          s.crds = s.crds.concat(c.crds), s.cmds = s.cmds.concat(c.cmds);
        } else if ("path" == i || "circle" == i || "ellipse" == i) {
          var v;
          if (s.cmds.push(l || "#000000"), "path" == i && (v = f.getAttribute("d")), "circle" == i || "ellipse" == i) {
            for (var p = [0, 0, 0, 0], g = ["cx", "cy", "rx", "ry", "r"], m = 0; m < 5; m++) {
              var y = f.getAttribute(g[m]);
              y && (y = parseFloat(y), m < 4 ? p[m] = y : p[2] = p[3] = y);
            }
            var T = p[0],
              C = p[1],
              b = p[2],
              _ = p[3];
            v = ["M", T - b, C, "a", b, _, 0, 1, 0, 2 * b, 0, "a", b, _, 0, 1, 0, 2 * -b, 0].join(" ");
          }
          h(v, s), s.cmds.push("X");
        } else "defs" == i || console.log(i, f);
      }
    }
    function a(t, e, r) {
      for (var s = e; s < t.length && "string" != typeof t[s];) s += r;
      return (s - e) / r;
    }
    function h(t, e) {
      for (var r = function (t) {
          for (var e = [], r = 0, s = !1, n = "", a = ""; r < t.length;) {
            var h = t.charCodeAt(r),
              o = t.charAt(r);
            r++;
            var f = 48 <= h && h <= 57 || "." == o || "-" == o || "e" == o || "E" == o;
            s ? "-" == o && "e" != a || "." == o && -1 != n.indexOf(".") ? (e.push(parseFloat(n)), n = o) : f ? n += o : (e.push(parseFloat(n)), "," != o && " " != o && e.push(o), s = !1) : f ? (n = o, s = !0) : "," != o && " " != o && e.push(o),
              a = o;
          }
          return s && e.push(parseFloat(n)), e;
        }(t), s = 0, n = 0, h = 0, o = 0, f = 0, i = e.crds.length, l = {
          M: 2,
          L: 2,
          H: 1,
          V: 1,
          T: 2,
          S: 4,
          A: 7,
          Q: 4,
          C: 6
        }, c = e.cmds, u = e.crds; s < r.length;) {
        var d = r[s];
        s++;
        var v = d.toUpperCase();
        if ("Z" == v) c.push("Z"), n = o, h = f;else for (var p = a(r, s, l[v]), g = 0; g < p; g++) {
          1 == g && "M" == v && (d = d == v ? "L" : "l", v = "L");
          var m = 0,
            y = 0;
          if (d != v && (m = n, y = h), "M" == v) n = m + r[s++], h = y + r[s++], c.push("M"), u.push(n, h), o = n, f = h;else if ("L" == v) n = m + r[s++], h = y + r[s++], c.push("L"), u.push(n, h);else if ("H" == v) n = m + r[s++], c.push("L"), u.push(n, h);else if ("V" == v) h = y + r[s++], c.push("L"), u.push(n, h);else if ("Q" == v) {
            var T = m + r[s++],
              C = y + r[s++],
              b = m + r[s++],
              _ = y + r[s++];
            c.push("Q"), u.push(T, C, b, _), n = b, h = _;
          } else if ("T" == v) {
            T = n + n - u[P = Math.max(u.length - 2, i)], C = h + h - u[P + 1], b = m + r[s++], _ = y + r[s++];
            c.push("Q"), u.push(T, C, b, _), n = b, h = _;
          } else if ("C" == v) {
            T = m + r[s++], C = y + r[s++], b = m + r[s++], _ = y + r[s++];
            var M = m + r[s++],
              x = y + r[s++];
            c.push("C"), u.push(T, C, b, _, M, x), n = M, h = x;
          } else if ("S" == v) {
            var P;
            T = n + n - u[P = Math.max(u.length - ("C" == c[c.length - 1] ? 4 : 2), i)], C = h + h - u[P + 1], b = m + r[s++], _ = y + r[s++], M = m + r[s++], x = y + r[s++];
            c.push("C"), u.push(T, C, b, _, M, x), n = M, h = x;
          } else if ("A" == v) {
            T = n, C = h;
            var w = r[s++],
              S = r[s++],
              F = r[s++] * (Math.PI / 180),
              A = r[s++],
              U = r[s++];
            b = m + r[s++], _ = y + r[s++];
            if (b == n && _ == h && 0 == w && 0 == S) continue;
            var G = (T - b) / 2,
              L = (C - _) / 2,
              k = Math.cos(F),
              O = Math.sin(F),
              V = k * G + O * L,
              W = -O * G + k * L,
              B = w * w,
              I = S * S,
              q = V * V,
              Q = W * W,
              X = (B * I - B * Q - I * q) / (B * Q + I * q),
              D = (A != U ? 1 : -1) * Math.sqrt(Math.max(X, 0)),
              E = D * (w * W) / S,
              H = S * V * -D / w,
              R = k * E - O * H + (T + b) / 2,
              Z = O * E + k * H + (C + _) / 2,
              z = function (t, e, r, s) {
                var n = (t * r + e * s) / (Math.sqrt(t * t + e * e) * Math.sqrt(r * r + s * s));
                return (t * s - e * r >= 0 ? 1 : -1) * Math.acos(Math.max(-1, Math.min(1, n)));
              },
              N = (V - E) / w,
              j = (W - H) / S,
              J = z(1, 0, N, j),
              K = z(N, j, (-V - E) / w, (-W - H) / S);
            !function (t, e, r, s, n, a, h) {
              var o = function (t, e) {
                  var r = Math.sin(e),
                    s = Math.cos(e),
                    n = (e = t[0], t[1]),
                    a = t[2],
                    h = t[3];
                  t[0] = e * s + n * r, t[1] = -e * r + n * s, t[2] = a * s + h * r, t[3] = -a * r + h * s;
                },
                f = function (t, e) {
                  for (var r = 0; r < e.length; r += 2) {
                    var s = e[r],
                      n = e[r + 1];
                    e[r] = t[0] * s + t[2] * n + t[4], e[r + 1] = t[1] * s + t[3] * n + t[5];
                  }
                },
                i = function (t, e) {
                  for (var r = 0; r < e.length; r++) t.push(e[r]);
                };
              if (h) for (; a > n;) a -= 2 * Math.PI;else for (; a < n;) a += 2 * Math.PI;
              var l = (a - n) / 4,
                c = Math.cos(l / 2),
                u = -Math.sin(l / 2),
                d = (4 - c) / 3,
                v = 0 == u ? u : (1 - c) * (3 - c) / (3 * u),
                p = [d, v, d, -v, c, -u],
                g = {
                  cmds: ["C", "C", "C", "C"],
                  crds: p.slice(0)
                },
                m = [1, 0, 0, 1, 0, 0];
              o(m, -l);
              for (var y = 0; y < 3; y++) f(m, p), i(g.crds, p);
              o(m, l / 2 - n), m[0] *= s, m[1] *= s, m[2] *= s, m[3] *= s, m[4] = e, m[5] = r, f(m, g.crds), f(t.ctm, g.crds), function (t, e) {
                i(t.cmds, e.cmds), i(t.crds, e.crds);
              }(t.pth, g);
            }({
              pth: e,
              ctm: [w * k, w * O, -S * O, S * k, R, Z]
            }, 0, 0, 1, J, J + (K %= 2 * Math.PI), 0 == U), n = b, h = _;
          } else console.log("Unknown SVG command " + d);
        }
      }
    }
    return {
      cssMap: function (t) {
        for (var r = e(t, "{", "}"), s = {}, n = 0; n < r.length; n += 2) for (var a = r[n].split(","), h = 0; h < a.length; h++) {
          var o = a[h].trim();
          null == s[o] && (s[o] = ""), s[o] += r[n + 1];
        }
        return s;
      },
      readTrnf: r,
      svgToPath: h,
      toPath: function (t) {
        var e = {
          cmds: [],
          crds: []
        };
        if (null == t) return e;
        var r = new DOMParser().parseFromString(t, "image/svg+xml").getElementsByTagName("svg")[0],
          s = r.getAttribute("viewBox");
        s = s ? s.trim().split(" ").map(parseFloat) : [0, 0, 1e3, 1e3], n(r.children, e);
        for (var a = 0; a < e.crds.length; a += 2) {
          var h = e.crds[a],
            o = e.crds[a + 1];
          h -= s[0], o = -(o -= s[1]), e.crds[a] = h, e.crds[a + 1] = o;
        }
        return e;
      }
    };
  }()
};
module.exports = {
  parse: Typr.parse,
  codeToGlyph: Typr.U.codeToGlyph,
  glyphToPath: Typr.U.glyphToPath
};
},

"questions/font-glyphs.js": function (module, exports, require) {
'use strict';
/*
MIT License

Copyright (c) 2026 鹏宇晨

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Glyph fingerprints from https://github.com/iPycc/Fk-Chaoxing-Extension/blob/main/modules/table.json
*/
module.exports = {
    "10434866": 23247, "10583225": 34076, "10642690": 35052, "10722294": 21815, "10940728": 40666, "11290639": 32639, "11333762": 25502, "11449514": 40166,
    "11495929": 34976, "11971848": 21418, "12225183": 32816, "12357010": 22035, "12397966": 24744, "12432235": 21430, "12705589": 30519, "12940805": 27288,
    "13051913": 29568, "13150769": 28101, "13215199": 39426, "13234315": 23364, "13346569": 26035, "13425711": 34568, "13510879": 39531, "13919883": 39594,
    "13958261": 36724, "14157843": 28741, "14440060": 40019, "14618133": 27838, "14665096": 28752, "14746101": 32367, "15037249": 37823, "15139100": 31542,
    "15287129": 25865, "15290758": 32258, "15646860": 31562, "15736436": 21135, "15752312": 34768, "16310667": 37232, "16448046": 25628, "16530766": 36306,
    "16871868": 36539, "18061049": 22702, "18081956": 40696, "18141744": 38042, "18254526": 34110, "18310383": 28149, "18352629": 34247, "18698145": 21047,
    "18999451": 25224, "19598362": 38327, "19768516": 31937, "19856087": 28453, "19995339": 21959, "20045736": 37011, "21510443": 31912, "21611171": 36463,
    "21782796": 29890, "21965728": 36144, "22027392": 38108, "22307602": 34848, "22330950": 26440, "22506975": 28199, "23321803": 30192, "23330256": 27547,
    "23397770": 23108, "23635553": 35883, "23941267": 24411, "24004940": 29219, "24349585": 30860, "24601791": 30481, "24627877": 24171, "24895641": 40375,
    "24962133": 39167, "24977400": 35871, "25338688": 38446, "25598460": 23194, "26162772": 29532, "26233561": 25531, "26684856": 34862, "27124420": 21495,
    "27365674": 40001, "27379183": 39720, "27922331": 24824, "28324492": 28579, "29334498": 20284, "29517889": 26809, "29816661": 26096, "29972133": 34924,
    "30559383": 27658, "30574908": 40794, "31191594": 26323, "31295455": 25704, "31477610": 33546, "31507322": 26399, "32030134": 20379, "32469428": 28370,
    "32730605": 29871, "32798639": 32522, "32905547": 22624, "33311076": 32612, "33475343": 40266, "33476621": 22003, "34058451": 32397, "34209941": 36842,
    "34262125": 23749, "34303555": 20909, "34447448": 24264, "34574284": 40260, "34673778": 22633, "34774711": 33780, "34794727": 20485, "35438416": 20447,
    "35462129": 21264, "35536415": 33813, "35537256": 39696, "35835758": 26585, "35909565": 38312, "35945608": 26628, "35999333": 21714, "36384269": 33907,
    "36871729": 37431, "37560578": 27445, "37717355": 28928, "37817920": 35149, "38795710": 24466, "39118922": 23836, "39270267": 21668, "39289990": 24051,
    "39412784": 29024, "39498738": 35961, "39624706": 32552, "39643367": 30002, "39766546": 31208, "39788495": 36139, "39946831": 29625, "40389508": 36792,
    "40538081": 30762, "40932610": 37384, "40983376": 30445, "41069199": 36271, "41238751": 30310, "41619135": 36843, "41783058": 35029, "42194232": 38266,
    "42549683": 39179, "42765078": 30147, "42815445": 33966, "43047074": 39121, "43262118": 25208, "43346042": 26146, "43857074": 27935, "44252446": 37689,
    "44439705": 38385, "44662625": 24272, "44750842": 39966, "44798093": 36610, "45422521": 29887, "45847269": 26397, "46140576": 37929, "46162369": 27119,
    "46467711": 21123, "46587031": 29883, "46726418": 37844, "46781150": 32171, "46850722": 35510, "46985228": 24867, "46992811": 36974, "47083827": 31312,
    "47538863": 20797, "47741260": 33072, "47808622": 38381, "47810043": 24661, "47833664": 20050, "47890090": 25521, "47989150": 25489, "48135700": 38591,
    "48156389": 21328, "48265653": 32177, "48288713": 32766, "48356915": 30549, "48489357": 20171, "48519519": 35619, "48527278": 37796, "48533989": 27559,
    "48626396": 21092, "48889693": 23639, "49087733": 38116, "49132053": 36112, "49232602": 32380, "49292901": 20618, "49362027": 39975, "49424919": 21329,
    "49476458": 21816, "49645812": 25488, "49678680": 38738, "49948822": 28913, "50571395": 37358, "50805713": 24905, "50941431": 32010, "51024088": 37670,
    "51103205": 34161, "51123321": 40627, "51158049": 40251, "51375748": 23276, "51967813": 34111, "52032820": 31848, "52135781": 40018, "52236433": 26517,
    "52803086": 25259, "52859073": 24834, "53043538": 36297, "53107174": 21709, "53475316": 29818, "54370399": 27035, "54511211": 24635, "54795467": 34535,
    "54886439": 35473, "54886805": 37063, "55098961": 27508, "55114765": 40107, "55149608": 23556, "55377471": 40201, "55422051": 36131, "55987933": 27852,
    "56079379": 24603, "56333083": 29445, "56662362": 35092, "56804567": 35218, "57165542": 35850, "57496742": 22294, "57598165": 35378, "57761022": 27807,
    "57829990": 20003, "58190572": 21187, "58190995": 31938, "58236677": 28023, "58327785": 29101, "58510994": 21932, "58566019": 20235, "58763054": 23861,
    "58794348": 23000, "59954018": 36152, "59992967": 29425, "60529723": 28366, "60541789": 23313, "60599703": 38660, "60756608": 33459, "60918543": 38743,
    "61069787": 30506, "61094379": 35486, "61160025": 23057, "61396931": 24658, "61640348": 40647, "62050503": 40690, "62122146": 21455, "62688909": 28053,
    "63240423": 21172, "63290543": 38570, "64744421": 24165, "64800984": 23265, "64809633": 26537, "64905271": 24569, "65387326": 29787, "65492059": 28071,
    "65580246": 29270, "65813029": 33985, "65956392": 26735, "66052277": 33571, "66185339": 34722, "66249278": 30005, "66344065": 24820, "66598754": 25813,
    "66761028": 26475, "66858704": 27240, "66902370": 25202, "66937072": 31635, "67151596": 31993, "67240163": 34348, "67304780": 34771, "67375266": 34849,
    "67410353": 25851, "67487832": 29209, "67672833": 23129, "67767288": 22320, "67797590": 25994, "68038935": 39497, "68278212": 27712, "68442506": 37709,
    "68587497": 20703, "68622830": 28299, "68730065": 23374, "69306780": 26495, "69462362": 36722, "70026241": 21005, "70203831": 22685, "70222313": 23661,
    "70490784": 23062, "70628304": 31792, "70778957": 32299, "70934065": 26307, "70941155": 31069, "71090256": 21080, "71135534": 21810, "71507947": 35020,
    "71572688": 37323, "71730711": 28509, "71934761": 39007, "72634264": 27611, "73073616": 31405, "73078521": 23529, "73136021": 33498, "73368209": 35599,
    "73789324": 26076, "74162936": 30719, "74275051": 33631, "74626809": 21840, "74729381": 38796, "74729682": 35351, "74757359": 32693, "74913963": 22231,
    "74956219": 35747, "75029077": 35074, "75034879": 28676, "75291786": 35733, "75536016": 32957, "75904283": 20243, "76230991": 35508, "76248111": 35075,
    "76505478": 24561, "76684056": 20860, "76836809": 26003, "76866765": 23186, "77712228": 30511, "77725876": 32054, "78333995": 23431, "78432078": 31822,
    "79131046": 33982, "79201837": 20371, "79235629": 37722, "79356108": 29901, "79548887": 28003, "79668915": 27605, "79834708": 29017, "79974110": 36796,
    "80114027": 40249, "80527411": 36710, "80650449": 22262, "80651751": 37309, "80844289": 39254, "81031057": 23698, "81228836": 40713, "81580833": 20606,
    "82146732": 24782, "82205251": 25866, "82233869": 40164, "82914420": 31880, "83060846": 27440, "83463268": 33010, "83498758": 29853, "83643672": 35788,
    "83673157": 32450, "83985561": 34053, "84236103": 22484, "84377777": 40293, "84438968": 21128, "84554941": 31570, "84663053": 22252, "84852076": 21806,
    "85659732": 24499, "85984243": 26457, "85991141": 28108, "86043062": 36148, "86271621": 29700, "86380542": 25190, "86424858": 20857, "86548799": 23053,
    "86869573": 31259, "86930394": 39674, "87188662": 22757, "87383453": 40712, "87729497": 27296, "87746545": 34782, "87758781": 35618, "87910293": 20595,
    "88260917": 28555, "88596556": 27760, "88606884": 28224, "89185411": 35347, "89219405": 29738, "89375871": 31583, "89619404": 34337, "89855500": 40324,
    "89895838": 29857, "89929523": 27889, "89996567": 27898, "90004244": 36197, "90011620": 29730, "90201776": 28037, "90454189": 26852, "90456797": 39934,
    "91085972": 27821, "91188312": 25331, "91633471": 26753, "91813499": 29048, "91844150": 36774, "91896627": 25374, "92003949": 20146, "92499930": 24421,
    "92632151": 39945, "92741564": 26874, "92756287": 39501, "92871061": 21739, "92962797": 24302, "93093207": 26210, "93401930": 22638, "93989706": 29217,
    "94079814": 35550, "94126428": 32383, "94285783": 20734, "94461132": 27289, "94651543": 24241, "94728790": 26050, "95062050": 35728, "95084249": 34056,
    "95484220": 21681, "95781757": 22674, "95878254": 33399, "96087093": 22462, "96148455": 22849, "96311610": 21151, "96403072": 22618, "96448715": 39595,
    "96501334": 23019, "96508717": 20537, "96644336": 31366, "96884739": 21447, "97091988": 22165, "97196803": 23684, "97205520": 27690, "97419640": 39101,
    "98005158": 26687, "98197544": 38093, "98426006": 27776, "98624765": 34877, "99068167": 36022, "99207389": 23868, "99240233": 26458, "99826992": 36151,
    "99938397": 34944, "6e820cc1": 19968, "60e6e9d7": 19969, "280d9bbf": 19970, "20ecf60a": 19971, "658034fa": 19972, "943677d7": 19973, "43a1666f": 19974,
    "7b2ce754": 19975, "69a0a56a": 19976, "ab38e06c": 19977, "7e469254": 19978, "b681d34e": 19979, "80ccbb95": 19980, "ce59a3e1": 19981, "848aa73f": 19982,
    "fc7c9230": 19983, "9f6e3ff2": 19984, "cf58a8be": 19985, "3bdef4e4": 19986, "96e66940": 19987, "f9fae660": 19988, "f51dc036": 19989, "84fd4856": 19990,
    "243bc876": 19991, "eb58d267": 19992, "2ce7d358": 19993, "439d976f": 19994, "09fa4419": 19995, "220c170f": 19996, "1adb683c": 19997, "37f6c8ae": 19998,
    "f06fadf9": 19999, "5e74d098": 20000, "e15cc2a4": 20001, "262e6a7d": 20002, "04344a09": 20004, "6bbb400d": 20005, "17a1278d": 20006, "5855fa12": 20007,
    "e37a6a66": 20008, "e5562373": 20009, "61f98216": 20010, "1265d59d": 20011, "35d59e23": 20012, "39b77436": 20013, "d3eeb3eb": 20014, "220867b6": 20015,
    "9944c1a5": 20016, "ff49cdf0": 20017, "31fbbce4": 20018, "db7896b2": 20019, "efa061ba": 20020, "35fcc277": 20021, "8e1ed2a8": 20022, "9b150fcb": 20023,
    "07b15942": 20024, "2170bcd4": 20025, "81ea5142": 20026, "157781aa": 20027, "2b99f07a": 20028, "1511c2dd": 20029, "cb3f2f89": 20030, "1aea96ca": 20031,
    "1b3d4056": 20032, "b7fc2144": 20033, "5c71c5a8": 20034, "15f8a272": 20035, "b0bc320b": 20036, "354da564": 20037, "9c9e9605": 20038, "c5b9b717": 20039,
    "50d5eecb": 20040, "92f65095": 20041, "f256dbfa": 20042, "84378f09": 20043, "db0832fa": 20044, "dc1967ff": 20045, "0d28471e": 20046, "2d493e5c": 20047,
    "bbf7985d": 20048, "50be6306": 20049, "e807d9a0": 20051, "eab673a3": 20052, "897b9b1e": 20053, "d4fddb2a": 20054, "92ae64d9": 20055, "bcbdf9f6": 20056,
    "5f57c934": 20057, "7c6d7599": 20058, "fc235872": 20059, "71a2fcf7": 20060, "fb4f5b46": 20061, "047e0a86": 20062, "19264bc2": 20063, "eecc4f90": 20064,
    "bd253d01": 20065, "f99e0ac3": 20066, "76748d19": 20067, "3f4559c7": 20068, "e29e3c69": 20069, "bfcee479": 20070, "9ff1663d": 20071, "e1eb5d2b": 20072,
    "a2ea6ef3": 20073, "ab451550": 20074, "ed385a08": 20075, "3e285db3": 20076, "b691a63a": 20077, "c6e5ba4b": 20078, "64e14d65": 20079, "5047cda9": 20080,
    "b099f392": 20081, "f6cf48ec": 20082, "52d3c4a5": 20083, "3c4141fc": 20084, "4722ae42": 20085, "e0db76d8": 20086, "95a162a2": 20087, "2739d1bd": 20088,
    "fb6d2dc7": 20089, "42a04b7e": 20090, "e25bacb3": 20091, "494ff308": 20092, "c61814b9": 20093, "725af698": 20094, "da93ad53": 20095, "e0f71395": 20096,
    "163239e6": 20097, "14cd7cc4": 20098, "bcbfccc5": 20099, "ec2e0640": 20100, "bbe1247c": 20101, "e949d459": 20102, "a0e54a9d": 20103, "773bbb3c": 20104,
    "f71b2364": 20105, "14de32c8": 20106, "c85671b9": 20107, "19e5b2a8": 20108, "1771c8b2": 20109, "e8789541": 20110, "34301e36": 20111, "e8aa82fa": 20112,
    "d0c521eb": 20113, "1421f480": 20114, "4077fd2a": 20115, "b94993bc": 20116, "6dccd38e": 20117, "ee8378ce": 20118, "bdac6f76": 20119, "524ecba2": 20120,
    "7fad7a59": 20121, "a966c132": 20122, "8e34ffbc": 20123, "be83cd49": 20124, "e5c57e8c": 20125, "7708547f": 20126, "f26d3685": 20127, "0a82c1dd": 20128,
    "61d18973": 20129, "e6720933": 20130, "d8367ea0": 20131, "ad1da140": 20132, "493f3720": 20133, "95b4abb1": 20134, "21b6397b": 20135, "859ec882": 20136,
    "cf496695": 20137, "40be32be": 20138, "029073e3": 20139, "0f8d8aa6": 20140, "5ab20cd1": 20141, "b27870e5": 20142, "981fe50f": 20143, "e1f6b6d4": 20144,
    "efb608ad": 20145, "eac3769b": 20147, "e8cb386c": 20148, "fe253084": 20149, "a7915114": 20150, "dc203cf7": 20151, "b67a3561": 20152, "a2e2f83f": 20153,
    "b342e8a4": 20154, "230a54be": 20155, "da740ce6": 20156, "f5fe39dd": 20157, "e3828c7f": 20158, "c69e06ca": 20159, "9227ae10": 20160, "5eaa4bf5": 20161,
    "b602cd60": 20162, "b3761555": 20163, "9252f054": 20164, "45076fe8": 20165, "d5f15b3c": 20166, "fd987c92": 20167, "94765e49": 20168, "72cca1ec": 20169,
    "f5da73b7": 20170, "50a90fa5": 20172, "487bafd2": 20173, "743526f3": 20174, "4e39e774": 20175, "d12a6c0d": 20176, "1a61c505": 20177, "b0c0bfd3": 20178,
    "61bd7ca6": 20179, "911f3e51": 20180, "c4f36262": 20181, "c5846240": 20182, "66d84bdb": 20183, "64d02537": 20184, "7fa32857": 20185, "8290b268": 20186,
    "7cfb7fa2": 20187, "80a630c6": 20188, "cced72dd": 20189, "d19c4681": 20190, "3f03bb8b": 20191, "54d0974f": 20192, "61e0b6e1": 20193, "d68a0ffd": 20194,
    "f859b46a": 20195, "2e82ed0e": 20196, "b8f14b89": 20197, "e80ac4c9": 20198, "842b45d3": 20199, "a7bcbe92": 20200, "289b10fc": 20201, "fdc68361": 20202,
    "fd56fd2f": 20203, "511f8ce2": 20204, "f3193db9": 20205, "ac9749cb": 20206, "90efed93": 20207, "171a8972": 20208, "ce7dc00c": 20209, "9ae63363": 20210,
    "0601d0a4": 20211, "6347d3b7": 20212, "a514d7ae": 20213, "e834e606": 20214, "74bce1b8": 20215, "2ccdc435": 20216, "339a70cb": 20217, "12f6b8f9": 20218,
    "4ce2ccbd": 20219, "c21f905b": 20220, "4c284304": 20221, "031907d9": 20222, "6afe0a49": 20223, "649fce1b": 20224, "a94d2033": 20225, "74f85e9e": 20226,
    "7968d5db": 20227, "daa70ddd": 20228, "6d6a5481": 20229, "956e2b9b": 20230, "7e6c6345": 20231, "d4f6770a": 20232, "a4eda84e": 20233, "68f0e3c7": 20234,
    "b3cf7473": 20236, "b79de2c0": 20237, "6ce89be7": 20238, "2d0e3527": 20239, "50b71735": 20240, "8c5b9d15": 20241, "c27acee3": 20242, "b3238806": 20244,
    "a24a22b4": 20245, "dfacd070": 20246, "5ddf50b4": 20247, "bc741867": 20248, "328b6e34": 20249, "71e98f99": 20250, "d7b998cb": 20251, "6db6be17": 20252,
    "9d795dce": 20253, "4138cf5e": 20254, "a3448361": 20255, "8df74323": 20256, "c9bfb39f": 20257, "1062aa7c": 20258, "08455b6b": 20259, "0553e630": 20260,
    "4c21bcc4": 20261, "46f47e07": 20262, "4a14de61": 20263, "6982a7bc": 20264, "c70c2e23": 20265, "95f54ccd": 20266, "a19f0b7b": 20267, "e4acf5f7": 20268,
    "f76abe0f": 20269, "9bd6d97d": 20270, "2824bf15": 20271, "c10565d9": 20272, "bd3f31f9": 20273, "6f2477ec": 20274, "7adbb40e": 20275, "db9d1fcb": 20276,
    "5b7df6e2": 20277, "4c1ff346": 20278, "922a7efb": 20279, "81e04053": 20280, "35fe8dd6": 20281, "2b7edfcb": 20282, "fb9cf065": 20283, "6f3bad0c": 20285,
    "3d3ae76f": 20286, "271450a1": 20287, "593c5270": 20288, "8c30c995": 20289, "b6d1e6a2": 20290, "17bd8085": 20291, "cd41c279": 20292, "bf159fa7": 20293,
    "765aa80c": 20294, "e33f9298": 20295, "f25b51d4": 20296, "bf167cc4": 20297, "5f47d423": 20298, "e8c0d9e2": 20299, "f893ec8d": 20300, "9530adb2": 20301,
    "f02b94af": 20302, "5f39709f": 20303, "bd4bd76a": 20304, "ba6fba8d": 20305, "23e2c384": 20306, "24adffb9": 20307, "53f734e7": 20308, "7aae1fb0": 20309,
    "2bfbebcf": 20310, "edf0b410": 20311, "007ceb4f": 20312, "fc4e316c": 20313, "651bce6e": 20314, "6058ead3": 20315, "c9a3f520": 20316, "53bbced8": 20317,
    "e4cdb16c": 20318, "e1576ce9": 20319, "2d9ac771": 20320, "61b621fd": 20321, "7d377853": 20322, "988d58fd": 20323, "8ee6c8d4": 20324, "d35e41e2": 20325,
    "0bc40b83": 20326, "8fb11966": 20327, "49aea407": 20328, "943658ea": 20329, "6d12f97a": 20330, "d03a1726": 20331, "10f4569a": 20332, "2ade2f25": 20333,
    "3f9be41d": 20334, "ba6dcbcb": 20335, "6547936e": 20336, "0b3739f1": 20337, "8057ef45": 20338, "49cc7038": 20339, "d651770d": 20340, "e4dd84ab": 20341,
    "da7503b0": 20342, "7d1b2ae5": 20343, "cb991957": 20344, "c5caf5a0": 20345, "bb47b767": 20346, "3ba8d3d8": 20347, "85228ce0": 20348, "ac86ac4e": 20349,
    "59a5eb72": 20350, "c13bf665": 20351, "903cc6ca": 20352, "f8c6d7d1": 20353, "7471732d": 20354, "ad176886": 20355, "2d62febe": 20356, "dd97724b": 20357,
    "6602ddb9": 20358, "cd704691": 20359, "820bec91": 20360, "68424bfa": 20361, "5c0d06a1": 20362, "62e5254f": 20363, "967f2d47": 20364, "d27e1ede": 20365,
    "dd61eb96": 20366, "67cba514": 20367, "cab8639c": 20368, "8450903a": 20369, "35b0b466": 20370, "3d5fc9df": 20372, "7bfe356d": 20373, "1d13c7ca": 20374,
    "9a7dc4ad": 20375, "220bdbe3": 20376, "5540190f": 20377, "71e420f2": 20378, "3b61bb3c": 20380, "308022e2": 20381, "ab127c54": 20382, "3c88cea7": 20383,
    "22a87cc0": 20384, "23c01903": 20385, "bfa8511e": 20386, "6ac03420": 20387, "1dddb5ec": 20388, "dcd27bf7": 20389, "c3b2789f": 20390, "accd2d2e": 20391,
    "f7e87a3c": 20392, "138522e4": 20393, "e26dd71b": 20394, "f8b10d29": 20395, "b81d9bb6": 20396, "fc639dbc": 20397, "98a9dc59": 20398, "7613a424": 20399,
    "2aca09ac": 20400, "0081e987": 20401, "7ce944de": 20402, "7ae698d7": 20403, "467fe35f": 20404, "8fddfa3e": 20405, "40539f40": 20406, "bfca77e8": 20407,
    "5d89db80": 20408, "2b5bc199": 20409, "5293076d": 20410, "0dcd1f13": 20411, "a8cb03ef": 20412, "15ed6bdb": 20413, "702db76b": 20414, "1d3e405c": 20415,
    "efe7f227": 20416, "783fa269": 20417, "e6c474a1": 20418, "6c5de269": 20419, "61214ae3": 20420, "37267a19": 20421, "96171c29": 20422, "eb0dce6d": 20423,
    "de9750c0": 20424, "2e71f864": 20425, "d62c2fed": 20426, "ff5bcf41": 20427, "f83e2041": 20428, "7d59cd2b": 20429, "fb266615": 20430, "8f1d03a4": 20431,
    "e66007af": 20432, "508431d9": 20433, "f95e199f": 20434, "b999993f": 20435, "0c752a83": 20436, "56765e08": 20437, "e190c3ee": 20438, "fdbd174b": 20439,
    "e6e7ecf2": 20440, "4809daf6": 20441, "f424f8fe": 20442, "c8b75279": 20443, "33cdcf6a": 20444, "6c5545d8": 20445, "c5c4bfc3": 20446, "54a4598a": 20448,
    "1e10f56c": 20449, "c8b5d8b8": 20450, "b3a18311": 20451, "86ad7cbb": 20452, "49b6b80a": 20453, "168f03ee": 20454, "7e113784": 20455, "00ac30eb": 20456,
    "a94a5323": 20457, "1db553bb": 20458, "b246b00e": 20459, "035782fd": 20460, "1e4fd3b2": 20461, "82d45ede": 20462, "65f23da5": 20463, "9e88c475": 20464,
    "01eb1928": 20465, "19feb91d": 20466, "a50d567a": 20467, "f1ebe37d": 20468, "ecece5d0": 20469, "0d97c71a": 20470, "700a404d": 20471, "9d988cb3": 20472,
    "328df7af": 20473, "b31cffed": 20474, "b56861ba": 20475, "d3507076": 20476, "76eb9a73": 20477, "c0f0a417": 20478, "10cb137d": 20479, "ea5d5a66": 20480,
    "1d69848f": 20481, "f6305098": 20482, "78acdfe1": 20483, "a86d8e2f": 20484, "05504c02": 20486, "862e7de5": 20487, "efc8a9b0": 20488, "158c000f": 20489,
    "6f269f34": 20490, "e0a3bab6": 20491, "237c2f68": 20492, "67e11cc7": 20493, "1c1cbae3": 20494, "267b784b": 20495, "23844bf7": 20496, "6727b88e": 20497,
    "6fde760a": 20498, "5a281452": 20499, "435b2cf8": 20500, "08d40b22": 20501, "ffdf7161": 20502, "ca7ee8b1": 20503, "7d01cc32": 20504, "01a7be1a": 20505,
    "28e2d6ec": 20506, "ea989fd7": 20507, "364e1cb8": 20508, "cf33b795": 20509, "15db3cce": 20510, "649f1635": 20511, "9c080237": 20512, "55f7aee4": 20513,
    "9f27987b": 20514, "0601b1f4": 20515, "62c8d03a": 20516, "c7a07e6d": 20517, "ffb1b1fc": 20518, "3c374179": 20519, "3a5c69cf": 20520, "77e6c42b": 20521,
    "8071d5d3": 20522, "9c411cae": 20523, "d547a2b0": 20524, "9f7a89bd": 20525, "620398e2": 20526, "e34ca114": 20527, "ee7687db": 20528, "36f204da": 20529,
    "d9492113": 20530, "c3481099": 20531, "0384e030": 20532, "063cd4e1": 20533, "5430f3fb": 20534, "33616e21": 20535, "d6a12db2": 20536, "9e0d368e": 20538,
    "331b7ff4": 20539, "b23183d2": 20540, "78ad6537": 20541, "62da3246": 20542, "6c13dfdd": 20543, "63e27227": 20544, "6fc3b940": 20545, "34aae022": 20546,
    "85bb1daa": 20547, "da0205f4": 20548, "a693659f": 20549, "c0cac761": 20550, "1f14061d": 20551, "c2539553": 20552, "527f3c81": 20553, "779b29c3": 20554,
    "33f3d04a": 20555, "02b64208": 20556, "88f10e62": 20557, "466b42e5": 20558, "f2a0b6c0": 20559, "1e71a7e7": 20560, "8b3a1ccc": 20561, "a73688bf": 20562,
    "44c401b1": 20563, "f558d5ce": 20564, "02a3a1e4": 20565, "2ed40408": 20566, "175015e2": 20567, "c3b6117a": 20568, "859f4a35": 20569, "8d6d3ccf": 20570,
    "084603de": 20571, "f39f6c9c": 20572, "76aa724d": 20573, "2d704a4a": 20574, "409e4368": 20575, "656358b5": 20576, "bfd48587": 20577, "402d09d7": 20578,
    "0d0c48f0": 20579, "42756a59": 20580, "7da201b1": 20581, "2c194ed6": 20582, "0792202b": 20583, "a9709fd6": 20584, "54313f8e": 20585, "19f9be5b": 20586,
    "17e21faa": 20587, "8e81dc9b": 20588, "574c54f1": 20589, "7fc59693": 20590, "ef71d7fd": 20591, "294eb8b0": 20592, "e468ca13": 20593, "b5e1760f": 20594,
    "56082f3d": 20596, "a149c656": 20597, "3dbee039": 20598, "b7626bee": 20599, "e0e2287c": 20600, "99707d9b": 20601, "d45132b5": 20602, "290c95b9": 20603,
    "c494ddb0": 20604, "e7c39a63": 20605, "5af749e2": 20607, "4fc6c61d": 20608, "f274c62f": 20609, "84b588b2": 20610, "788fa188": 20611, "918e8e8c": 20612,
    "2b46ccfc": 20613, "6b4ebffb": 20614, "a2c2af3a": 20615, "28916b94": 20616, "44b5727a": 20617, "af5d568e": 20619, "82ac9ddf": 20620, "585a4191": 20621,
    "f55ad2ff": 20622, "7fe1ce7b": 20623, "e91161b2": 20624, "6f57e70f": 20625, "4174180d": 20626, "8496565f": 20627, "f692d3da": 20628, "3fdddeca": 20629,
    "d640011d": 20630, "abadd2e6": 20631, "71b6896a": 20632, "63dde935": 20633, "3d86101e": 20634, "c61bdafa": 20635, "5a12ea9c": 20636, "aa826bde": 20637,
    "674214dd": 20638, "9f2e2884": 20639, "f59e2495": 20640, "630c456b": 20641, "762ff8a3": 20642, "8883848c": 20643, "04f76134": 20644, "56863ee2": 20645,
    "5c603675": 20646, "966bc696": 20647, "c59acd48": 20648, "aba96ef7": 20649, "4795654c": 20650, "70ea2996": 20651, "681c43d6": 20652, "8c114b01": 20653,
    "fc1d553c": 20654, "1c6e6b00": 20655, "830d0712": 20656, "cd153f93": 20657, "7ec72b6e": 20658, "4c95db04": 20659, "4c92afab": 20660, "e15a8fc9": 20661,
    "ab1a6262": 20662, "07768488": 20663, "aab73e34": 20664, "7881c9fa": 20665, "0b531827": 20666, "036b06ac": 20667, "5eadc519": 20668, "abaf7003": 20669,
    "0ced37b2": 20670, "b392c95b": 20671, "c8ba6848": 20672, "b8fc3e9d": 20673, "8e1e5dad": 20674, "d6348de5": 20675, "ff9db15d": 20676, "df8d3818": 20677,
    "bf3bddb8": 20678, "63a009f0": 20679, "92ea2435": 20680, "e4896267": 20681, "6ed2670f": 20682, "177da206": 20683, "33a58a26": 20684, "bc5f4ddb": 20685,
    "d1a83173": 20686, "0bc9a2bd": 20687, "3c66707a": 20688, "f01c042e": 20689, "328b8a89": 20690, "f836a442": 20691, "4a7570b8": 20692, "488c6a9e": 20693,
    "b3d82837": 20694, "05931f11": 20695, "54e0394f": 20696, "62b79906": 20697, "30df4ec9": 20698, "f705a63e": 20699, "4380e780": 20700, "16eafd75": 20701,
    "7794e72c": 20702, "7d6a892e": 20704, "6ab64fea": 20705, "cbaf20ec": 20706, "ba5ac474": 20707, "2cb1fa7b": 20708, "12e536ac": 20709, "1b90b7b4": 20710,
    "1125f171": 20711, "0d5bb811": 20712, "c94d3a2b": 20713, "85dc7e2e": 20714, "619b47d3": 20715, "d6090bcb": 20716, "deec09ce": 20717, "197ab81f": 20718,
    "39922d87": 20719, "6c148760": 20720, "72d7382f": 20721, "5421b91a": 20722, "20dce5a3": 20723, "595dd807": 20724, "6aa6a877": 20725, "67ed9de8": 20726,
    "992dad05": 20727, "2cc3cccb": 20728, "4b8b37d6": 20729, "0cdfa443": 20730, "c1255305": 20731, "0a72940b": 20732, "9e4cd2c0": 20733, "a4c2dde9": 20735,
    "9ee5c120": 20736, "592d6153": 20737, "a1602e74": 20738, "33d11a21": 20739, "6fa87c4a": 20740, "be6fd2db": 20741, "45b6eec7": 20742, "146d2850": 20743,
    "ce98f8f6": 20744, "5804684b": 20745, "ccbcab06": 20746, "77b7c4a0": 20747, "72f0e904": 20748, "781272a3": 20749, "6be942c7": 20750, "4729a870": 20751,
    "40c04dec": 20752, "1ecfd705": 20753, "01be4286": 20754, "c0558145": 20755, "80611f5c": 20756, "dfd38f31": 20757, "2e97e61a": 20758, "912fc27d": 20759,
    "11e0d374": 20760, "015ab8c7": 20761, "440fb351": 20762, "e53bfa61": 20763, "7c254991": 20764, "e9865710": 20765, "323ade7b": 20766, "7221beb8": 20767,
    "1cf5ee86": 20768, "a734f523": 20769, "79b613aa": 20770, "2ec26f2a": 20771, "92354bfa": 20772, "7fb1a9c7": 20773, "c0cf7454": 20774, "a175567c": 20775,
    "706318f1": 20776, "4a3ffcfe": 20777, "8682df13": 20778, "2b59b42f": 20779, "bbf065b3": 20780, "9ca364d0": 20781, "e5e42501": 20782, "e5e82fe1": 20783,
    "4e37c035": 20784, "fe5a5f45": 20785, "1e051959": 20786, "225caf99": 20787, "bb05c046": 20788, "0b1f765c": 20789, "ac038a6a": 20790, "7ae7f5c7": 20791,
    "ee76a002": 20792, "339b97c3": 20793, "90c63137": 20794, "aced6bc5": 20795, "bc674915": 20796, "8f5f8d61": 20798, "82edc518": 20799, "45a87d09": 20800,
    "9b4e51d9": 20801, "931efa66": 20802, "95fd7e22": 20803, "e12bb546": 20804, "6773e952": 20805, "af128a26": 20806, "7697968e": 20807, "fba436b9": 20808,
    "75cedd60": 20809, "79b6e3b7": 20810, "eb455f95": 20811, "617167fa": 20812, "d4cb9789": 20813, "649ff295": 20814, "105f037c": 20815, "8da2a5cf": 20816,
    "56fe9adc": 20817, "4bfdb427": 20818, "0377e1cf": 20819, "79b7aada": 20820, "8da68dad": 20821, "0abd3b1b": 20822, "089cd912": 20823, "8138a5af": 20824,
    "fe938b69": 20825, "3562e40e": 20826, "22c598c1": 20827, "4c397742": 20828, "eabfa06d": 20829, "9d291ab5": 20830, "49d7be33": 20831, "bce0baf8": 20832,
    "8f5f1f90": 20833, "f7270a64": 20834, "6ea8261d": 20835, "7d363bc0": 20836, "0d2f208d": 20837, "a3acafab": 20838, "a6b2c504": 20839, "84fad335": 20840,
    "d301a2e6": 20841, "0e68aef0": 20842, "320a92fb": 20843, "c1db0a94": 20844, "5795c0e0": 20845, "8dc6d0e9": 20846, "f4083dfd": 20847, "bc105864": 20848,
    "3c304f18": 20849, "4f70af34": 20850, "776e12ef": 20851, "58ee0792": 20852, "03d88fcf": 20853, "8ac755a9": 20854, "c6cb1e64": 20855, "c011ca81": 20856,
    "042767fb": 20858, "c3332c4f": 20859, "afc6f2ff": 20861, "207a1369": 20862, "cfc310f2": 20863, "3bae1739": 20864, "fadcb92f": 20865, "c0f45ae9": 20866,
    "6300db2c": 20867, "52af3bda": 20868, "6e47a652": 20869, "1683ed8a": 20870, "f801cc79": 20871, "2c6735a8": 20872, "c5c73720": 20873, "c53307e7": 20874,
    "2949d5e1": 20875, "6cff1f95": 20876, "d629629f": 20877, "6b45b93c": 20878, "23a9535d": 20879, "ea33ed21": 20880, "e7954eba": 20881, "41f7fcdf": 20882,
    "5d9d7996": 20883, "f22748dc": 20884, "3c1fc31f": 20885, "b971b5e4": 20886, "e482de8f": 20887, "29df6a89": 20888, "36ed5732": 20889, "aa20da75": 20890,
    "0240aee3": 20891, "adbc1502": 20892, "c28085a4": 20893, "d03ec2a2": 20894, "b0acd56b": 20895, "4db6bbf1": 20896, "a636938d": 20897, "156b12fd": 20898,
    "dc28a7bf": 20899, "a0359314": 20900, "944c6550": 20901, "ba2060bb": 20902, "44a19a3a": 20903, "b4081869": 20904, "8a8c8fc5": 20905, "d6f8a955": 20906,
    "36c78685": 20907, "6812314c": 20908, "1c92766a": 20910, "361f3cd7": 20911, "c4bf01ce": 20912, "658f1f33": 20913, "68ac6a14": 20914, "7d74eb8a": 20915,
    "0d4e37ea": 20916, "02170c50": 20917, "f7be511a": 20918, "9430f039": 20919, "60b406e6": 20920, "b10d473c": 20921, "225c694a": 20922, "06960b5c": 20923,
    "0f2e21f7": 20924, "4808fdf7": 20925, "06b1a9a7": 20926, "427f8e30": 20927, "c802925f": 20928, "e7826432": 20929, "2ae9a387": 20930, "e010ad71": 20931,
    "764612d3": 20932, "82fab289": 20933, "5431faeb": 20934, "5498b998": 20935, "f472760f": 20936, "0cb5f0a7": 20937, "6fb976ac": 20938, "7843e0b0": 20939,
    "00348289": 20940, "c2df62de": 20941, "12fe55cc": 20942, "24b8c259": 20943, "a45b4f39": 20944, "857e2695": 20945, "ffc9e7c0": 20946, "5f05c8ae": 20947,
    "a01363b9": 20948, "3501db0b": 20949, "fe1445f1": 20950, "03276937": 20951, "98f10a49": 20952, "34b9358a": 20953, "22efe6bc": 20954, "0dfac8ba": 20955,
    "99037c69": 20956, "ee6b30c5": 20957, "c7ca3f73": 20958, "6ffa4766": 20959, "c6acba93": 20960, "b19005eb": 20961, "34464dfa": 20962, "a4836a12": 20963,
    "9b732b8a": 20964, "dff8d0de": 20965, "724dac55": 20966, "4e60ba04": 20967, "f2f45c7b": 20968, "f9105d60": 20969, "d8b8c646": 20970, "0612e846": 20971,
    "d699337a": 20972, "39a050f8": 20973, "5a659601": 20974, "6483c57e": 20975, "d6e92bc1": 20976, "8a49d460": 20977, "cf5eb5ab": 20978, "368f1d01": 20979,
    "b9b3dd2e": 20980, "093683f4": 20981, "33fc2402": 20982, "0e35ee63": 20983, "fcf56633": 20984, "fcb4f778": 20985, "467c2664": 20986, "87b94fcf": 20987,
    "a7612084": 20988, "934bde0f": 20989, "d5cdab2c": 20990, "e8c0dafc": 20991, "b4f0a22a": 20992, "6210e1d9": 20993, "4fda9623": 20994, "6b3a3bda": 20995,
    "bb6a9db8": 20996, "ddcf9d70": 20997, "aae156f4": 20998, "ee95a37a": 20999, "5773cd22": 21000, "0b43de50": 21001, "93b5dd3f": 21002, "6058ddc1": 21003,
    "c2a3f1ca": 21004, "11afa126": 21006, "00fb9a88": 21007, "abc2f651": 21008, "a9c3edd4": 21009, "dcc79fe2": 21010, "be646e53": 21011, "282d9a9f": 21012,
    "d762c2dd": 21013, "f06b0942": 21014, "09f267db": 21015, "d895b3da": 21016, "1bc7f009": 21017, "23945e71": 21018, "60d70318": 21019, "5d32e698": 21020,
    "156b3877": 21021, "e2d03ba1": 21022, "ab452d6f": 21023, "1891071f": 21024, "773c4710": 21025, "afe0bc29": 21026, "7134e01e": 21027, "0787205d": 21028,
    "44ed0812": 21029, "76c1a485": 21030, "a41ed5e8": 21031, "5b47058f": 21032, "428e5dca": 21033, "8a69f639": 21034, "351eb313": 21035, "30dee93a": 21036,
    "ab5e01c7": 21037, "0311a66f": 21038, "012e2aff": 21039, "f03e469f": 21040, "dac72ada": 21041, "77a1821e": 21042, "04dc47bc": 21043, "96100cfd": 21044,
    "f3aaef75": 21045, "3ff05dce": 21046, "080bc1cf": 21048, "c4700cb6": 21049, "9c9f977f": 21050, "9fb7e83d": 21051, "4f85ac93": 21052, "7bb97e0a": 21053,
    "7a5f8b60": 21054, "2db8bdcb": 21055, "5ae88cda": 21056, "d6481c9b": 21057, "4e499af2": 21058, "d2c0e4ce": 21059, "402a8a63": 21060, "128bcd89": 21061,
    "58cc2869": 21062, "24e243e7": 21063, "4ee0f691": 21064, "6f6e162f": 21065, "4d44d54d": 21066, "13f15fa1": 21067, "3aa533a8": 21068, "94fccdb4": 21069,
    "5e966043": 21070, "39d7944f": 21071, "d417e9a5": 21072, "f4e7cad1": 21073, "36cdd2dc": 21074, "ae2550de": 21075, "9221ee1b": 21076, "b7a24a31": 21077,
    "f684a779": 21078, "fb53c630": 21079, "bf0b5f9e": 21081, "5db6b153": 21082, "d4c4dd46": 21083, "ff0ffd01": 21084, "7f4f0c05": 21085, "afa2a7b4": 21086,
    "1d7461ae": 21087, "577ca1aa": 21088, "dc0f41bb": 21089, "6f6787ad": 21090, "af0f50e6": 21091, "0110aa00": 21093, "58606fc5": 21094, "97018f2c": 21095,
    "f98bcc51": 21096, "d8ad44f0": 21097, "9027b770": 21098, "55dd7c44": 21099, "313ae82a": 21100, "f8042f4f": 21101, "4988b1c1": 21102, "7c975982": 21103,
    "b89404a5": 21104, "1883eac3": 21105, "0564ecd3": 21106, "1d4dfae4": 21107, "8510c3fa": 21108, "290f0fc1": 21109, "ef979e1a": 21110, "4427578d": 21111,
    "5e43b177": 21112, "2676f5ec": 21113, "38ad1cd3": 21114, "7dbcdeb0": 21115, "7a63c05f": 21116, "ca0b94c1": 21117, "20ae586d": 21118, "255faec8": 21119,
    "5b8959cb": 21120, "d516e3c3": 21121, "7fc99706": 21122, "ecc8dfb3": 21124, "7ec51d91": 21125, "e3dfe996": 21126, "ee995bed": 21127, "38a608d5": 21129,
    "09f09a88": 21130, "6d44b4eb": 21131, "2a83935f": 21132, "4b071a76": 21133, "44c6f33d": 21134, "ffcccf4c": 21136, "9014e03a": 21137, "a1f698f6": 21138,
    "908372c3": 21139, "396e2d2a": 21140, "19dbc076": 21141, "b15052d6": 21142, "44fe8adb": 21143, "6150742a": 21144, "4c2280a0": 21145, "fd74387b": 21146,
    "10d01a04": 21147, "bcbe40f1": 21148, "e474fa8a": 21149, "fa04dfa3": 21150, "37ec93db": 21152, "3eaaddd4": 21153, "89ea3175": 21154, "f7b8b716": 21155,
    "0338b16e": 21156, "3728b744": 21157, "f2df65e8": 21158, "c344aa83": 21159, "f2fe367c": 21160, "a0c6f440": 21161, "b78c8053": 21162, "b3fedc74": 21163,
    "851ef46f": 21164, "5b390056": 21165, "031323a1": 21166, "052cd9d6": 21167, "b1db443e": 21168, "1a312cb9": 21169, "ff0ec425": 21170, "35faf966": 21171,
    "2d6783ce": 21173, "ae95423c": 21174, "ea401f49": 21175, "5b668ac0": 21176, "54e8fbff": 21177, "86a2fa59": 21178, "9ee97fa0": 21179, "a74ae0e9": 21180,
    "b9c5703a": 21181, "ae010ef9": 21182, "9bdff9f4": 21183, "7c00d562": 21184, "28c72067": 21185, "0b4d0488": 21186, "7194c5fe": 21188, "40a427b7": 21189,
    "a60ed50e": 21190, "106334d2": 21191, "23ea96ba": 21192, "6957c4ca": 21193, "398c134c": 21194, "f7b051b6": 21195, "e9659434": 21196, "1600ba16": 21197,
    "42b77581": 21198, "07f06490": 21199, "0516e9e2": 21200, "cf2829d0": 21201, "853bc852": 21202, "829b8d29": 21203, "1d0802db": 21204, "5bc18e2a": 21205,
    "358230da": 21206, "9cebe23e": 21207, "ad9f53dc": 21208, "092c9e33": 21209, "62a452e8": 21210, "738d6bf2": 21211, "0f718ba8": 21212, "57fdd4cf": 21213,
    "38a13681": 21214, "ac56897b": 21215, "79eb6171": 21216, "939b9d7f": 21217, "f4bde1be": 21218, "50e1a27a": 21219, "fc27f9b1": 21220, "dc1ec3f1": 21221,
    "367e291e": 21222, "d3c1c847": 21223, "090e9edd": 21224, "bd0a83d1": 21225, "4e6d1441": 21226, "a79c266a": 21227, "8db0fee6": 21228, "d1506203": 21229,
    "28d3e73d": 21230, "d59df461": 21231, "b607c79e": 21232, "5d5e8865": 21233, "da5a500e": 21234, "52a339d6": 21235, "f671a563": 21236, "80f1b4ab": 21237,
    "28bf3db7": 21238, "56a40cd3": 21239, "d9321243": 21240, "54538c43": 21241, "93178ffd": 21242, "58a6770d": 21243, "79ee99e3": 21244, "db45bbc9": 21245,
    "1385c9e2": 21246, "4a32302d": 21247, "9200833a": 21248, "3343c828": 21249, "fbf32d9a": 21250, "6f224f6b": 21251, "714ddabd": 21252, "ab1d58bf": 21253,
    "ae25150a": 21254, "9234471a": 21255, "4b48998b": 21256, "4d18ab48": 21257, "69ac237e": 21258, "58d02255": 21259, "15f3dd6f": 21260, "5c5b109e": 21261,
    "c3af3314": 21262, "9d36b562": 21263, "b060d151": 21265, "dbce66a1": 21266, "a32941ad": 21267, "09fade8d": 21268, "da441cc4": 21269, "202f0cfa": 21270,
    "ad63b586": 21271, "86ea5e32": 21272, "51c0cbb2": 21273, "f3e222b8": 21274, "78fa4c19": 21275, "c9da56c4": 21276, "90752a30": 21277, "a8d40075": 21278,
    "68795ebf": 21279, "fe763628": 21280, "5fd9f2fc": 21281, "23ef8b23": 21282, "9ec3b2d8": 21283, "79d737d7": 21284, "867db4e0": 21285, "0e6b9a5a": 21286,
    "088b7e57": 21287, "dadd063b": 21288, "54d5ccba": 21289, "329f426e": 21290, "c8479437": 21291, "0d911fed": 21292, "ce9e9e54": 21293, "a0da3e2c": 21294,
    "f68a4317": 21295, "982f3476": 21296, "604a7937": 21297, "c65d65b5": 21298, "2edac46e": 21299, "02cea0c3": 21300, "776d48ca": 21301, "c79af542": 21302,
    "d4a50796": 21303, "e2860fd4": 21304, "1b9c2bcc": 21305, "37ac7a5c": 21306, "891b65c6": 21307, "8505bbd3": 21308, "a5b85fd8": 21309, "ef99b8c4": 21310,
    "fbf27960": 21311, "0867009d": 21312, "0ebb5d39": 21313, "9a0d5aaf": 21314, "97ba4fbf": 21315, "7305bf4a": 21316, "9f3348e4": 21317, "8d1d8666": 21318,
    "b09c08c7": 21319, "e983b90d": 21320, "27674ac1": 21321, "774c948b": 21322, "a936ce04": 21323, "03029a85": 21324, "f9005202": 21325, "35b3dc5d": 21326,
    "8ee275dd": 21327, "9b5caeb3": 21330, "1b20cde4": 21331, "8262612d": 21332, "6af738fe": 21333, "648626d3": 21334, "1912f0a4": 21335, "a4de62d4": 21336,
    "295b28d1": 21337, "678525c7": 21338, "1fb31ae5": 21339, "1bda339b": 21340, "d01009e0": 21341, "bfe15257": 21342, "8a4ef5d5": 21343, "0062da43": 21344,
    "9e101398": 21345, "1602bc58": 21346, "cf000d95": 21347, "bd1f1f6f": 21348, "2eba9d5b": 21349, "c6efb7a8": 21350, "345c9bbc": 21351, "173e905c": 21352,
    "34727a79": 21353, "4b371d6c": 21354, "0686fbec": 21355, "e924107f": 21356, "1a3f73a1": 21357, "f33bb8d7": 21358, "48d6596c": 21359, "91ea248b": 21360,
    "5f5f5920": 21361, "5bd713a6": 21362, "6d8e42dc": 21363, "5d7e3222": 21364, "94c51709": 21365, "d10888dd": 21366, "ea6efc69": 21367, "948754d6": 21368,
    "82d554a9": 21369, "aca9c8e8": 21370, "0bae5be6": 21371, "23d317c9": 21372, "4dd323ff": 21373, "5727ec7d": 21374, "3e5acbd0": 21375, "bd6c607a": 21376,
    "2a9505fa": 21377, "ea9df4ca": 21378, "81af386b": 21379, "13d3e4ba": 21380, "b3e000ce": 21381, "011d04f2": 21382, "02f4e8dc": 21383, "2cf91702": 21384,
    "9e3ffc1c": 21385, "11054eab": 21386, "6c8eb893": 21387, "8e756757": 21388, "b808d1ce": 21389, "cdffe776": 21390, "2425100c": 21391, "a962f8c2": 21392,
    "6b62aecd": 21393, "767bdfc5": 21394, "62a9186d": 21395, "922c2b99": 21396, "fe8bb723": 21397, "88bf3315": 21398, "32499fc3": 21399, "65266bfa": 21400,
    "1785e590": 21401, "9f140f68": 21402, "bf4c6295": 21403, "b732b74d": 21404, "55694aaa": 21405, "98b207e9": 21406, "afbb42a9": 21407, "227eba57": 21408,
    "2f64cec3": 21409, "14c5d088": 21410, "e5722066": 21411, "252a20b7": 21412, "3b97ba79": 21413, "60524cc7": 21414, "724d43ae": 21415, "abd7a3cd": 21416,
    "c0dc626c": 21417, "6cf86d0a": 21419, "a27da881": 21420, "2bac391f": 21421, "48a8642b": 21422, "1734fb75": 21423, "d38e0e23": 21424, "5757ffff": 21425,
    "4069104f": 21426, "1adab9ab": 21427, "9374df89": 21428, "de0f2fff": 21429, "f514c08a": 21431, "8123e815": 21432, "2c972e79": 21433, "302bbdbd": 21434,
    "6a46b25a": 21435, "7d6b109d": 21436, "10b8dd63": 21437, "26d4e984": 21438, "8fc5885d": 21439, "b980e9d3": 21440, "72f9fad6": 21441, "a5569e1f": 21442,
    "7af43664": 21443, "e99775fc": 21444, "7de1c462": 21445, "4779c25c": 21446, "37a47e9c": 21448, "6ca61135": 21449, "cfbf4b8c": 21450, "69b66820": 21451,
    "8413d840": 21452, "3447b2a8": 21453, "cad1f365": 21454, "a047b47d": 21456, "397ceec0": 21457, "9b819736": 21458, "eb8ff289": 21459, "34bc4448": 21460,
    "5d002c96": 21461, "a1d96952": 21462, "01a6a61f": 21463, "d3b465ee": 21464, "6c0e9171": 21465, "b3c30ff3": 21466, "27b1e43e": 21467, "2702e0d2": 21468,
    "48e01204": 21469, "74f48db9": 21470, "4ca88fc4": 21471, "e0d9f5ef": 21472, "8b17928c": 21473, "766877e9": 21474, "bc69b0dd": 21475, "ec873a3c": 21476,
    "0be08035": 21477, "3451a37f": 21478, "07e95e6d": 21479, "97013c87": 21480, "8c40b31d": 21481, "8a5a8ab4": 21482, "a10482c2": 21483, "4c7be8e4": 21484,
    "0808e837": 21485, "28e4f002": 21486, "f0d1d189": 21487, "eb548bc0": 21488, "84994b87": 21489, "777db139": 21490, "3a5042f9": 21491, "128b4f23": 21492,
    "def22d32": 21493, "ce021f88": 21494, "f2610a68": 21496, "fd5b1c7d": 21497, "4e4abe80": 21498, "9d5d7a20": 21499, "3fa65c7e": 21500, "5c210ce4": 21501,
    "1a559277": 21502, "a1ba93d4": 21503, "deed66c1": 21504, "4a219e83": 21505, "fb089275": 21506, "60f36b57": 21507, "e6b245ac": 21508, "067925c5": 21509,
    "be77c8dc": 21510, "72fee441": 21511, "6ac50906": 21512, "aac67701": 21513, "6bd62a6f": 21514, "71dc40e8": 21515, "cae9df58": 21516, "ba4ce41d": 21517,
    "51a2418c": 21518, "56343dc8": 21519, "7958907d": 21520, "3f10e202": 21521, "afbbe283": 21522, "6bb1ae1b": 21523, "38426e4b": 21524, "8962ee47": 21525,
    "c599bc03": 21526, "82100ac8": 21527, "ea2883ab": 21528, "bab590a4": 21529, "dd58cbcd": 21530, "d169afec": 21531, "827779f0": 21532, "8e3b2df1": 21533,
    "18d0f9e6": 21534, "4ecaef2a": 21535, "27bcfd01": 21536, "1ef0259b": 21537, "a2bd7b6f": 21538, "409a8591": 21539, "4d6d2591": 21540, "65b1c332": 21541,
    "7f15947b": 21542, "ed8d949a": 21543, "e667a062": 21544, "8b2ce2b0": 21545, "6d49de1b": 21546, "47c24c68": 21547, "7d47b44f": 21548, "8bbbc4dc": 21549,
    "3c993f7d": 21550, "8c18c053": 21551, "a2d0656a": 21552, "c33e4c4e": 21553, "7bf30dc0": 21554, "388d17a1": 21555, "da57bd08": 21556, "a4e7042e": 21557,
    "0307024f": 21558, "96d01f53": 21559, "84cbc711": 21560, "a0dfbe4b": 21561, "0b20a23d": 21562, "cf4b2dc3": 21563, "a62e8259": 21564, "9cd13999": 21565,
    "3125419a": 21566, "c4b63cd1": 21567, "85eb2285": 21568, "f5d44dfa": 21569, "979a8c8f": 21570, "a987a048": 21571, "aa3792aa": 21572, "2e5cbf5d": 21573,
    "145f47c3": 21574, "0941a980": 21575, "2fde11d9": 21576, "76143b85": 21577, "30b536da": 21578, "fb5e2b8e": 21579, "490d11e6": 21580, "9f169364": 21581,
    "9fe3d1f3": 21582, "609d9b27": 21583, "74763f81": 21584, "311dee50": 21585, "9af1222d": 21586, "63ccc0d1": 21587, "eb966bb2": 21588, "e3023c3f": 21589,
    "f4ec53f1": 21590, "7882293a": 21591, "2650519a": 21592, "f1c39ac3": 21593, "f737a980": 21594, "b3fb8ac0": 21595, "aa3d3281": 21596, "37c457f2": 21597,
    "b81ca779": 21598, "ed710b16": 21599, "ee253523": 21600, "016fd252": 21601, "ee3b362e": 21602, "5ebb1507": 21603, "382e57c2": 21604, "752fb7d1": 21605,
    "acd3050e": 21606, "79d13a09": 21607, "c15d808b": 21608, "2029bb5a": 21609, "d9be1435": 21610, "cf40c931": 21611, "199e058e": 21612, "ac7635ea": 21613,
    "004733e0": 21614, "2a90e054": 21615, "f31bbf98": 21616, "a7e14473": 21617, "9c75e91f": 21618, "b65ce619": 21619, "235bc06d": 21620, "ec4970ef": 21621,
    "55ed0238": 21622, "6619955b": 21623, "0a890395": 21624, "c4cc2797": 21625, "b3422e37": 21626, "41c61495": 21627, "572ed85e": 21628, "d912d1b5": 21629,
    "2ccc4e0e": 21630, "1849e221": 21631, "9607b504": 21632, "09bbb5ba": 21633, "d7e3f6b7": 21634, "9fa298bb": 21635, "cbfeae0e": 21636, "3cf6dd3d": 21637,
    "54eba9ea": 21638, "cbb27618": 21639, "cfdcb07a": 21640, "a74ffb74": 21641, "bb313833": 21642, "78494bce": 21643, "546c51db": 21644, "dfe8eabe": 21645,
    "bf148520": 21646, "ba31bc44": 21647, "57362b99": 21648, "60555b6e": 21649, "e1a7359b": 21650, "0639e958": 21651, "acf2c7f9": 21652, "26512d2d": 21653,
    "688809b8": 21654, "36ff2f35": 21655, "f6382d3a": 21656, "78bed812": 21657, "b7faa59e": 21658, "662096c9": 21659, "6e299078": 21660, "054e711e": 21661,
    "2f751ff7": 21662, "d9d09c62": 21663, "dfb1d6c4": 21664, "3699f879": 21665, "2568fb85": 21666, "d034c3f9": 21667, "cbb8e34e": 21669, "bc209310": 21670,
    "830ac408": 21671, "406c102a": 21672, "f503d957": 21673, "39dccabe": 21674, "db397636": 21675, "538324a5": 21676, "c148eaf7": 21677, "e306fc80": 21678,
    "54324f2e": 21679, "cda91a9d": 21680, "727d2977": 21682, "d660593c": 21683, "d2223566": 21684, "85239f72": 21685, "01888813": 21686, "6e25a280": 21687,
    "f009eafd": 21688, "0cbf156f": 21689, "f610d761": 21690, "d29561f6": 21691, "3ddab580": 21692, "9bbd4235": 21693, "518fa591": 21694, "c8be057e": 21695,
    "6420daec": 21696, "ed3ccec3": 21697, "e3c884c0": 21698, "f6a2fe4b": 21699, "81b8d767": 21700, "244c0dad": 21701, "ec39d998": 21702, "26f538ea": 21703,
    "d26c12bc": 21704, "76b0c2bf": 21705, "6f221620": 21706, "247e4696": 21707, "980b7c2c": 21708, "0bdc6ecf": 21710, "3328d45b": 21711, "592ce3d5": 21712,
    "69ce1780": 21713, "9fcdb1b5": 21715, "a0a6aae1": 21716, "18b2cbb9": 21717, "e6c53384": 21718, "160f0252": 21719, "df6d0e5c": 21720, "1e7d9fa2": 21721,
    "1201f3de": 21722, "cc5f3766": 21723, "1bf16f9f": 21724, "d18f123f": 21725, "bf8b1f67": 21726, "20e075e4": 21727, "9a8206b9": 21728, "0dae63d8": 21729,
    "ab631eb4": 21730, "576c8bec": 21731, "f456d716": 21732, "e09233a7": 21733, "77e62166": 21734, "e9e18911": 21735, "c2d94e95": 21736, "dc979167": 21737,
    "98bd4209": 21738, "fe57200e": 21740, "cbc03370": 21741, "1322fb2f": 21742, "366617e1": 21743, "9dc913a0": 21744, "e503574e": 21745, "e7244802": 21746,
    "b677af35": 21747, "7b68ff2c": 21748, "d1b358c0": 21749, "9e1d92c8": 21750, "32a23a80": 21751, "6103e375": 21752, "31b5a9cb": 21753, "b0e4d446": 21754,
    "f86b8ae8": 21755, "69ca3ab2": 21756, "b0cf51d0": 21757, "5d1ed195": 21758, "5231a453": 21759, "e75be8ec": 21760, "96fa7386": 21761, "c81a695f": 21762,
    "eb6daf6c": 21763, "1d243883": 21764, "db851600": 21765, "725b6b9d": 21766, "1c6f2171": 21767, "522dc268": 21768, "9a13e925": 21769, "a947c3ad": 21770,
    "913aa80d": 21771, "cfd405f8": 21772, "33e4a61f": 21773, "9237b230": 21774, "f598fffa": 21775, "f32c6386": 21776, "f5d4fdc4": 21777, "4a76f0f3": 21778,
    "d8bb1847": 21779, "fbabbfb9": 21780, "0f117732": 21781, "e0bec416": 21782, "a9554154": 21783, "43a4516a": 21784, "c3f24ca1": 21785, "672ce299": 21786,
    "4d7f89c6": 21787, "a8d59f13": 21788, "55f49a72": 21789, "077ceb92": 21790, "a82ff342": 21791, "4272ef28": 21792, "642259b7": 21793, "09defe48": 21794,
    "18e285b8": 21795, "5045026c": 21796, "0de6ecac": 21797, "fca90042": 21798, "2a8476da": 21799, "a72f366d": 21800, "25851ec6": 21801, "4b6c0d1b": 21802,
    "9c289d86": 21803, "f3bf1c4d": 21804, "c19c3186": 21805, "66495cfc": 21807, "78c06112": 21808, "94d09ac7": 21809, "9e392f5b": 21811, "a4664bbf": 21812,
    "b9a3884b": 21813, "3438006d": 21814, "23d8a3cd": 21817, "babcb087": 21818, "c6a1632d": 21819, "afc4a493": 21820, "537081ec": 21821, "660ebb94": 21822,
    "8790559c": 21823, "a5380a41": 21824, "0a68d0ff": 21825, "b46ec78d": 21826, "b664c925": 21827, "d0d7023c": 21828, "03599179": 21829, "2d7f6294": 21830,
    "b88753a7": 21831, "1fea794f": 21832, "326b1371": 21833, "872f28af": 21834, "76695a2b": 21835, "8d96b188": 21836, "31b0a368": 21837, "31024fa7": 21838,
    "58dc405c": 21839, "9626891f": 21841, "973d95d3": 21842, "c7b51e31": 21843, "c22aad72": 21844, "aa461ba4": 21845, "8cbfb697": 21846, "a0b6e867": 21847,
    "94f22376": 21848, "418a96b6": 21849, "00f79166": 21850, "1d783147": 21851, "c5cc72ab": 21852, "82d145c7": 21853, "7e301d6b": 21854, "8970e4b3": 21855,
    "9d206adb": 21856, "cf6d1fbb": 21857, "3328350e": 21858, "a6ba04c3": 21859, "e5e9c76f": 21860, "b3149049": 21861, "7812b4c2": 21862, "e9407b07": 21863,
    "64a32fa2": 21864, "50ad7526": 21865, "c94a27d8": 21866, "d3ecdf30": 21867, "7e5b0bfd": 21868, "3d6654cf": 21869, "494259f9": 21870, "ee7c54fb": 21871,
    "aec61c55": 21872, "14a472fa": 21873, "5513570b": 21874, "cfe6d9e7": 21875, "b8879ba3": 21876, "f8068f90": 21877, "2f4ac2ea": 21878, "bdc332e1": 21879,
    "ad065872": 21880, "2d6bf402": 21881, "6e378d04": 21882, "96fe04d6": 21883, "8f868805": 21884, "a4c896c6": 21885, "cdf406f5": 21886, "985d08a8": 21887,
    "8a0fb9eb": 21888, "3bdee723": 21889, "bf7c19ed": 21890, "7c3d822f": 21891, "939e5a3a": 21892, "522f4ddb": 21893, "ab7e2175": 21894, "15f219b4": 21895,
    "43c79bc3": 21896, "770b20cd": 21897, "989dfd15": 21898, "e2973a3c": 21899, "88d14f80": 21900, "fbcf550b": 21901, "b6500a1c": 21902, "065013ea": 21903,
    "17b3c1ac": 21904, "95362b94": 21905, "569042f4": 21906, "641beca7": 21907, "1cb9ebae": 21908, "b76e58af": 21909, "b7b2c14f": 21910, "81976ba8": 21911,
    "4740ba2c": 21912, "977b05dc": 21913, "7d9d6401": 21914, "ea9289c8": 21915, "ca2b0e80": 21916, "98eefe05": 21917, "6e076839": 21918, "b7c030b4": 21919,
    "b9b22faa": 21920, "c47ae7ba": 21921, "5c80cddf": 21922, "4f3a5a33": 21923, "526c66c8": 21924, "5d8850a6": 21925, "6fc3915f": 21926, "3b6440af": 21927,
    "fa91227c": 21928, "54ce1401": 21929, "91592baa": 21930, "a74b4fed": 21931, "f4f8e892": 21933, "48d62495": 21934, "54774c27": 21935, "eb7d9892": 21936,
    "86f9ae53": 21937, "b4941226": 21938, "ff1f0ad3": 21939, "fa778dab": 21940, "f7c56193": 21941, "106a2716": 21942, "7f916b4d": 21943, "2b9d907e": 21944,
    "038ab269": 21945, "0f08503c": 21946, "8de106eb": 21947, "bee61249": 21948, "2f3310b0": 21949, "3169c2ac": 21950, "e26e8b3f": 21951, "9165532e": 21952,
    "f964dacd": 21953, "3db935af": 21954, "09c11804": 21955, "bc5c298e": 21956, "d0a7f8df": 21957, "36dbad24": 21958, "d700337a": 21960, "a7965ac0": 21961,
    "aff1f53d": 21962, "b6ae5bf2": 21963, "cfe9e398": 21964, "c4b84822": 21965, "b588b998": 21966, "3d55cb38": 21967, "54b71f3b": 21968, "14a36f03": 21969,
    "2da92586": 21970, "c2432ee4": 21971, "ddf09fbc": 21972, "5ee3e140": 21973, "c3034335": 21974, "1b9b25a5": 21975, "6caf6c8c": 21976, "8194abcd": 21977,
    "cac9ca9e": 21978, "875ceb81": 21979, "14bd5213": 21980, "0fa8353f": 21981, "4d726082": 21982, "931fa7f3": 21983, "d5647494": 21984, "eb06dc0f": 21985,
    "fbf29735": 21986, "c69ecb28": 21987, "63c2297d": 21988, "76a17ed9": 21989, "18160ebd": 21990, "b7f17c52": 21991, "186086bc": 21992, "d4d14be8": 21993,
    "7dce5f1a": 21994, "14d8080e": 21995, "1bf4b67c": 21996, "2936f6b4": 21997, "29a55297": 21998, "0ffb7c58": 21999, "ae4c7085": 22000, "2023d52c": 22001,
    "1afd3b6f": 22002, "d4fc6722": 22004, "ecb38867": 22005, "aece06c7": 22006, "16b2c4f7": 22007, "e2e8f72c": 22008, "a80cd2ed": 22009, "d020d1e7": 22010,
    "aab983f7": 22011, "2c41391f": 22012, "1b677a7a": 22013, "8d161d73": 22014, "b63d3bef": 22015, "0259ef54": 22016, "52a44459": 22017, "d7293981": 22018,
    "999baed7": 22019, "6e9c3bee": 22020, "41b331e5": 22021, "fc070d1b": 22022, "05bce756": 22023, "b25bbfb8": 22024, "8e45a3f5": 22025, "4f50f575": 22026,
    "954178c1": 22027, "bb6d3400": 22028, "9009eabb": 22029, "e5e779da": 22030, "b649961f": 22031, "286b497e": 22032, "57c7e830": 22033, "8776fe03": 22034,
    "cfafad6c": 22036, "8017617f": 22037, "b77a9c5e": 22038, "7905daa5": 22039, "c98c0691": 22040, "62607e97": 22041, "28ce0e76": 22042, "40a376e0": 22043,
    "1a734631": 22044, "3b5efabc": 22045, "0d723db7": 22046, "3b93ed24": 22047, "dae69caa": 22048, "2b59eef3": 22049, "c0e1bfcc": 22050, "594de979": 22051,
    "c7d2564e": 22052, "b3445c56": 22053, "1e78cfe2": 22054, "ece640d3": 22055, "7d40ca28": 22056, "46739ae4": 22057, "6e5e78f3": 22058, "5d39e472": 22059,
    "3826df56": 22060, "72e55ace": 22061, "611e4cf7": 22062, "fc7c21a5": 22063, "766aac51": 22064, "0dc84bf7": 22065, "db7ab1ec": 22066, "157488bc": 22067,
    "f09f92aa": 22068, "8d6528cd": 22069, "20ee0591": 22070, "faa23787": 22071, "b25e42c1": 22072, "70973f33": 22073, "67cd494f": 22074, "526cdb60": 22075,
    "fd747559": 22076, "c69194cb": 22077, "e657f075": 22078, "3ed9ad31": 22079, "245486fe": 22080, "f3f926f2": 22081, "a865b185": 22082, "f5dbeba6": 22083,
    "0644ac41": 22084, "2ec85778": 22085, "13aa8d35": 22086, "68bb6c89": 22087, "e1703da2": 22088, "547fb695": 22089, "ca5ab64e": 22090, "a583800c": 22091,
    "12248a77": 22092, "b7b8562c": 22093, "d4ed2829": 22094, "b1730c5a": 22095, "7d244cac": 22096, "85c7cb75": 22097, "446ba738": 22098, "67dea639": 22099,
    "3bb51b90": 22100, "221fd233": 22101, "c598fecf": 22102, "95aa0511": 22103, "3af11909": 22104, "68bd31f1": 22105, "1b169781": 22106, "812f3055": 22107,
    "2235ac55": 22108, "b8009eeb": 22109, "f80101c2": 22110, "e0ea0d02": 22111, "55f6b1e3": 22112, "a7154392": 22113, "3cefa79e": 22114, "5f27ecd4": 22115,
    "85816d8a": 22116, "008c3fd3": 22117, "dea2e592": 22118, "5f6b62e4": 22119, "e85b2543": 22120, "958a3dc2": 22121, "27936a27": 22122, "c4b891d5": 22123,
    "4f0bf038": 22124, "0d017b70": 22125, "97d2bac1": 22126, "1db49729": 22127, "be0e96e6": 22128, "8e562354": 22129, "372ef506": 22130, "7af76300": 22131,
    "f923e291": 22132, "70f887a0": 22133, "87dfbfea": 22134, "b8246d3d": 22135, "1f49ff94": 22136, "fd3dc8eb": 22137, "d318565f": 22138, "b59ecb5f": 22139,
    "d69eac19": 22140, "dcc32d39": 22141, "f11e1900": 22142, "0ea1e313": 22143, "4dc0e593": 22144, "3229321d": 22145, "ac983a95": 22146, "ed79267d": 22147,
    "cc3cfe9d": 22148, "6459e421": 22149, "b107b5ea": 22150, "0187c2ba": 22151, "966fd7bf": 22152, "070fc75e": 22153, "1f1bc4cb": 22154, "3038cfc4": 22155,
    "9174796a": 22156, "5c84854b": 22157, "1f1587d8": 22158, "70ea8ec4": 22159, "8cf8e600": 22160, "3ddd9fab": 22161, "b381a371": 22162, "1e423013": 22163,
    "9a01ab54": 22164, "da65eb8b": 22166, "7aaaeb33": 22167, "d74a0108": 22168, "4d9be9e5": 22169, "04d44c91": 22170, "5a1a6389": 22171, "4805f3ed": 22172,
    "5bfc51ce": 22173, "5ac1c3db": 22174, "03298b4a": 22175, "29e39d4d": 22176, "1293cce2": 22177, "c1e6dea2": 22178, "a85f7c3f": 22179, "606602e7": 22180,
    "118ab616": 22181, "4c5015b9": 22182, "1cf725db": 22183, "25a78bc9": 22184, "7a25ecab": 22185, "5e1ff132": 22186, "21eba815": 22187, "c2f7f0b0": 22188,
    "cd322099": 22189, "1cb2983b": 22190, "a4b0e014": 22191, "f7bfc5ed": 22192, "1d77f9b7": 22193, "49c93039": 22194, "296413f9": 22195, "93d9490f": 22196,
    "1d0775a3": 22197, "dcf5f244": 22198, "a1971fd6": 22199, "dc6f26b4": 22200, "2e049257": 22201, "ba75faa3": 22202, "af28b0c6": 22203, "20797d31": 22204,
    "3cec8b98": 22205, "b0edae76": 22206, "715ef712": 22207, "6c54a545": 22208, "8cf3ac12": 22209, "f71f83ed": 22210, "0280fc0d": 22211, "0a30e5cf": 22212,
    "81ee25f8": 22213, "fbfb26b0": 22214, "87bd28dd": 22215, "8d058979": 22216, "f21d5b1d": 22217, "1c121e38": 22218, "a025c70e": 22219, "267d866a": 22220,
    "3d075982": 22221, "26b345c1": 22222, "8bd91dc0": 22223, "2e8fb9b1": 22224, "32e3cb5c": 22225, "1cc5b2ad": 22226, "74e546e9": 22227, "56ffc095": 22228,
    "14b4fed9": 22229, "c19da61c": 22230, "46b7bac1": 22232, "155a8d50": 22233, "bc34cb34": 22234, "2c0e0f60": 22235, "46f63548": 22236, "75ad81d5": 22237,
    "d5fc5685": 22238, "8134317c": 22239, "4ffb0be3": 22240, "db4d7a06": 22241, "1efd6683": 22242, "3bcb17d4": 22243, "5dc68e7c": 22244, "074775b6": 22245,
    "e7a25284": 22246, "ddbcccdd": 22247, "b7e7bf3f": 22248, "dee926e1": 22249, "82fd0ab1": 22250, "ce78946d": 22251, "f543211c": 22253, "fc90a9fd": 22254,
    "9e7c923c": 22255, "18a454a7": 22256, "6578d0e7": 22257, "9475edb1": 22258, "5f60b73d": 22259, "c2a580aa": 22260, "0d61b958": 22261, "c0fa31be": 22263,
    "f80483d7": 22264, "92061eda": 22265, "ace2538c": 22266, "48768fa0": 22267, "8eda354e": 22268, "86e12a97": 22269, "a9980037": 22270, "1d1926fd": 22271,
    "932b33cf": 22272, "a1a2ca6a": 22273, "130867e7": 22274, "a5336d3b": 22275, "d09df21c": 22276, "f3621dd1": 22277, "236d2ce3": 22278, "fd81deca": 22279,
    "12f85c32": 22280, "04d123a6": 22281, "7b4c768d": 22282, "8b1429fc": 22283, "c6e63ce5": 22284, "f7d960ce": 22285, "2723b2c9": 22286, "9248dd31": 22287,
    "21d839e9": 22288, "f160a182": 22289, "cf6b8a00": 22290, "05ab0235": 22291, "3cd09642": 22292, "8a2733ac": 22293, "da854ced": 22295, "c4b6a37f": 22296,
    "7caa26e7": 22297, "4beeeeaf": 22298, "dec8b607": 22299, "43b52684": 22300, "c7ccbd96": 22301, "c6743b39": 22302, "236c1b59": 22303, "07068de6": 22304,
    "464e5d67": 22305, "bec9da97": 22306, "d721af8f": 22307, "89e2a013": 22308, "7ad34843": 22309, "618c0312": 22310, "83155b3d": 22311, "0fb3692c": 22312,
    "c252d6d2": 22313, "141a1a84": 22314, "88bc1cdf": 22315, "d230e82d": 22316, "5bfc79fb": 22317, "708eafbc": 22318, "e97f78e5": 22319, "26d1bb3a": 22321,
    "475bedb0": 22322, "2866667c": 22323, "310bdc8e": 22324, "f79fe1ca": 22325, "3fad0d93": 22326, "4c37385f": 22327, "d469f5b8": 22328, "dd40d6f7": 22329,
    "61ef33b1": 22330, "5bd51133": 22331, "6fa20e1f": 22332, "b29f3e5a": 22333, "184b74bb": 22334, "f0b119e1": 22335, "3764771b": 22336, "9b4823c8": 22337,
    "d44ff180": 22338, "1c20bf91": 22339, "1311e8d1": 22340, "e5452c42": 22341, "56b79bdc": 22342, "df314478": 22343, "cde60051": 22344, "a8963ab1": 22345,
    "b00b7bcd": 22346, "bbe9041b": 22347, "614e2da9": 22348, "532b0b40": 22349, "ae776156": 22350, "77e011d9": 22351, "3e21e520": 22352, "27d74d27": 22353,
    "8489ddf1": 22354, "cc0f665a": 22355, "4053e033": 22356, "3797a6af": 22357, "dace123d": 22358, "9607880a": 22359, "7ff63c42": 22360, "cddca90f": 22361,
    "92dc23d0": 22362, "c576686a": 22363, "78c70a9a": 22364, "c06df147": 22365, "92c1217f": 22366, "398b4caf": 22367, "4379e32c": 22368, "c0ef3acc": 22369,
    "9f5a7046": 22370, "f108b463": 22371, "a534374c": 22372, "85c55894": 22373, "cb728479": 22374, "0ad91ec8": 22375, "a84a5acf": 22376, "1d8d1982": 22377,
    "af949e42": 22378, "1dc94b45": 22379, "ba11147e": 22380, "1c131512": 22381, "c4ce1e87": 22382, "bcaa14d0": 22383, "e527eac5": 22384, "b26ede8e": 22385,
    "cb210895": 22386, "1ed77175": 22387, "7dfbfdea": 22388, "1cc1df3d": 22389, "a36917d1": 22390, "6b34adbf": 22391, "2c69ea8d": 22392, "b0115615": 22393,
    "f760d75d": 22394, "bb097e6d": 22395, "ca71b98b": 22396, "a02cd762": 22397, "291172ce": 22398, "54899f43": 22399, "63368f92": 22400, "9d7a1ce2": 22401,
    "ca08664f": 22402, "f4929ae9": 22403, "c5ae329c": 22404, "5dfe6ea7": 22405, "cab92abd": 22406, "84dfc103": 22407, "9ed46081": 22408, "620710a5": 22409,
    "a50f1e19": 22410, "0d695565": 22411, "0e5feee9": 22412, "f21e5a39": 22413, "3aadcbf4": 22414, "a06e2c06": 22415, "e8c19af6": 22416, "7dede7a3": 22417,
    "89cfcc9f": 22418, "92d97ab0": 22419, "07f8e9c7": 22420, "23d4b4aa": 22421, "d7a68c4f": 22422, "a0e3295b": 22423, "e7703232": 22424, "91fd5272": 22425,
    "85ac5a3f": 22426, "c844dc06": 22427, "7d7ac664": 22428, "477fc3dd": 22429, "adafaa10": 22430, "261aebb1": 22431, "643c1d92": 22432, "0a1fbc6d": 22433,
    "715c4eac": 22434, "0cbbfb65": 22435, "5d7e8f28": 22436, "c284a4ce": 22437, "33dd3877": 22438, "14d77f19": 22439, "07c8b4bd": 22440, "83210ee7": 22441,
    "90e66215": 22442, "bdd8347e": 22443, "8733a21c": 22444, "79d16c34": 22445, "0761ad0e": 22446, "819e27c7": 22447, "c92a39fe": 22448, "9a910d5f": 22449,
    "8f721a65": 22450, "ac26daad": 22451, "6ebac937": 22452, "2a7f554b": 22453, "3b8ad9b4": 22454, "db941bb4": 22455, "2a896e55": 22456, "a3c85f0f": 22457,
    "a9b48966": 22458, "3b88859d": 22459, "c0b2085d": 22460, "b08f52b9": 22461, "9ffea3f3": 22463, "eb06ae7a": 22464, "a362e8e9": 22465, "c9ee52fa": 22466,
    "2e51610e": 22467, "9ffbdc0e": 22468, "27f942fc": 22469, "1c304774": 22470, "3c3e89c7": 22471, "9af1abcd": 22472, "2082287f": 22473, "ec415590": 22474,
    "6fadcaf4": 22475, "5f5c8b9c": 22476, "a4b4ca53": 22477, "ec535fd4": 22478, "7874b581": 22479, "0dc2341e": 22480, "d35bf12d": 22481, "4c7b0292": 22482,
    "9a915c9d": 22483, "fe2d206b": 22485, "e64970fe": 22486, "01dde7de": 22487, "59b7dad7": 22488, "c9932072": 22489, "863329a3": 22490, "a695329f": 22491,
    "5af4ead2": 22492, "6e8002c0": 22493, "bdc81971": 22494, "6b13c5ba": 22495, "6fd6bc65": 22496, "7c4c0b32": 22497, "b1667ace": 22498, "53431dad": 22499,
    "5d03f95f": 22500, "47c47cef": 22501, "495dfd67": 22502, "b2a483f4": 22503, "abd53a7d": 22504, "3e51049b": 22505, "f3ebd37c": 22506, "16c13232": 22507,
    "3dc0ac0e": 22508, "5c4252c6": 22509, "f7583694": 22510, "289c72ea": 22511, "70801d05": 22512, "a714aff9": 22513, "e9fea7ca": 22514, "a07ea188": 22515,
    "c49a53fe": 22516, "20e2f948": 22517, "58323a08": 22518, "60b428f1": 22519, "fc954b5b": 22520, "a5dde822": 22521, "50529d11": 22522, "f451686e": 22523,
    "fd307dd9": 22524, "3e9dc4bc": 22525, "4a88da1f": 22526, "07b7101d": 22527, "6a9a595e": 22528, "c640a131": 22529, "9ca53ec2": 22530, "284806ad": 22531,
    "7893d53a": 22532, "3d640c1f": 22533, "f3a68e5a": 22534, "69967ac8": 22535, "ccbac879": 22536, "179b2377": 22537, "1bb2dc58": 22538, "8c4895d5": 22539,
    "d8a14df3": 22540, "079419d7": 22541, "61141cd8": 22542, "0a041d55": 22543, "99192dd7": 22544, "5078ae38": 22545, "78740aef": 22546, "5db0381a": 22547,
    "c1425343": 22548, "a6213fdb": 22549, "bb236d2f": 22550, "ce8192e9": 22551, "55db1f62": 22552, "a02f4e8e": 22553, "ff81554a": 22554, "f305805e": 22555,
    "832c1c02": 22556, "a731563e": 22557, "bf21b558": 22558, "73a74a0d": 22559, "d1f99fb4": 22560, "3bc39c51": 22561, "41b57b5a": 22562, "33840a2f": 22563,
    "7b570265": 22564, "74578bd0": 22565, "1dcbb297": 22566, "e4af1d1b": 22567, "be5cdba0": 22568, "72b03185": 22569, "13c021a5": 22570, "1961e114": 22571,
    "08198a45": 22572, "78f41298": 22573, "20885a9f": 22574, "cd503b9c": 22575, "f9757dde": 22576, "1eeffe1c": 22577, "8f720746": 22578, "e06e7e49": 22579,
    "3351ac31": 22580, "8ed726b8": 22581, "e9a89eb7": 22582, "37584e3f": 22583, "384393b9": 22584, "689c7230": 22585, "3e222b63": 22586, "59f99e8e": 22587,
    "6f2855be": 22588, "3348aeed": 22589, "238168b6": 22590, "15b8c366": 22591, "07cd71fa": 22592, "87ef72fb": 22593, "55a56a70": 22594, "19c5af50": 22595,
    "8ed83022": 22596, "e70c73f6": 22597, "1b93f8ef": 22598, "7817c299": 22599, "e6a65bd0": 22600, "5d67791c": 22601, "33c6bb4c": 22602, "e7893557": 22603,
    "f32c956b": 22604, "1af7b264": 22605, "c8e7ab38": 22606, "152445c9": 22607, "09b0df99": 22608, "3fb94664": 22609, "6c8da548": 22610, "7eb77a44": 22611,
    "f6fe22b9": 22612, "57a4d187": 22613, "498640d7": 22614, "6d50ca2d": 22615, "59c6ce73": 22616, "7794fbbf": 22617, "3e860a60": 22619, "9285221a": 22620,
    "2cccba13": 22621, "656a05a1": 22622, "e17995b3": 22623, "9573e8c4": 22625, "949eeee6": 22626, "1541f296": 22627, "e15a9286": 22628, "260e66f2": 22629,
    "c2064190": 22630, "705b247a": 22631, "e5849cf6": 22632, "fff19dc2": 22634, "9e202316": 22635, "b05c8a59": 22636, "1d07b472": 22637, "ccac9262": 22639,
    "b27f46f8": 22640, "554c6e27": 22641, "e3b7931c": 22642, "eaa3522d": 22643, "fcbddf79": 22644, "a5077949": 22645, "1612e9a3": 22646, "ed9c75c8": 22647,
    "a41f91c5": 22648, "92cc0b01": 22649, "56de0dda": 22650, "4b3066ba": 22651, "4ac2d9bf": 22652, "58a7cf9b": 22653, "34bf6d44": 22654, "78a491ed": 22655,
    "c3fee48c": 22656, "ad11f9ac": 22657, "dc142780": 22658, "32f57bc2": 22659, "9e99f86b": 22660, "5e3bf00d": 22661, "c6c6a99b": 22662, "7f528a56": 22663,
    "583a00bf": 22664, "8b139cb9": 22665, "2862243c": 22666, "67729f88": 22667, "337d1b74": 22668, "01fb20f6": 22669, "0e2b37e6": 22670, "e96cf35a": 22671,
    "9f6ba155": 22672, "3853db57": 22673, "7c3c1fad": 22675, "6f91b5b6": 22676, "8362f981": 22677, "ae5b0d59": 22678, "1ece24a9": 22679, "d69d10bb": 22680,
    "1d99e8bf": 22681, "a8690543": 22682, "ae1a2f54": 22683, "7be6cb5b": 22684, "0bdb0331": 22686, "52bccee0": 22687, "51afb119": 22688, "a7a14ad6": 22689,
    "920f1e2e": 22690, "4454f0be": 22691, "6ffa25e9": 22692, "f7415afd": 22693, "34c2fb82": 22694, "51359a30": 22695, "a6a3111d": 22696, "f046fbf0": 22697,
    "d56de800": 22698, "11012b99": 22699, "785828d4": 22700, "05a0148e": 22701, "eb60b6a7": 22703, "22efe468": 22704, "8d0e90da": 22705, "d5d1cd69": 22706,
    "8de8ac96": 22707, "b7b32ad3": 22708, "743826d1": 22709, "3dc78cf2": 22710, "67d754d6": 22711, "2dba5e57": 22712, "3849dda5": 22713, "4e5c1958": 22714,
    "32c3b5f9": 22715, "f37d75ce": 22716, "8ad0233f": 22717, "e9e3e4dc": 22718, "b074086d": 22719, "66fdaa50": 22720, "4bd1da22": 22721, "04ad90b0": 22722,
    "538f0836": 22723, "f8d0daed": 22724, "0ea10438": 22725, "7a3bc59b": 22726, "6d8a7194": 22727, "55432a8d": 22728, "685b5ca1": 22729, "d5400c51": 22730,
    "20e904d3": 22731, "ee32f26f": 22732, "3ac6662b": 22733, "66fd5e1c": 22734, "8061303f": 22735, "f1207593": 22736, "5d3fafed": 22737, "08ed724d": 22738,
    "c2d02129": 22739, "a564aae6": 22740, "6ef70034": 22741, "ae2c877c": 22742, "7e4dc95b": 22743, "a2625cd2": 22744, "d0f52829": 22745, "2d72780d": 22746,
    "c17e9a23": 22747, "e02daf59": 22748, "d3359784": 22749, "53a9dc2d": 22750, "b0568260": 22751, "cb9352bf": 22752, "4d6a58f7": 22753, "2d898213": 22754,
    "d0594f7e": 22755, "f407f7c1": 22756, "2b394264": 22758, "2fb7aa93": 22759, "ada438c9": 22760, "f779f46c": 22761, "334b3b61": 22762, "6b1aa2e9": 22763,
    "484c2cc4": 22764, "3b654f10": 22765, "0ab3ec3d": 22766, "8a97001c": 22767, "278b844a": 22768, "b7e68ebe": 22769, "8942316f": 22770, "d5e4e2fc": 22771,
    "2ccef477": 22772, "e94b98f4": 22773, "0139f636": 22774, "e68997bc": 22775, "0e604597": 22776, "e83d7a42": 22777, "38c6cdbd": 22778, "3ce59d71": 22779,
    "a5e0e29b": 22780, "e1d68f45": 22781, "342e3aa6": 22782, "4f86ad0e": 22783, "60864fb6": 22784, "7361a1aa": 22785, "d4dd4efe": 22786, "669f11d0": 22787,
    "a6d6b68a": 22788, "d28bea9e": 22789, "138cd0bf": 22790, "f247c0bc": 22791, "5aeb663f": 22792, "023f9596": 22793, "6c5fd33d": 22794, "9c055701": 22795,
    "c744c059": 22796, "96a430dd": 22797, "d26f8f35": 22798, "4143cb1e": 22799, "94f19638": 22800, "19e468bc": 22801, "8d428782": 22802, "9328b67d": 22803,
    "2c91ac03": 22804, "83c8ce91": 22805, "55f32feb": 22806, "250052ee": 22807, "feae3d2a": 22808, "136911e2": 22809, "6c6dc5f0": 22810, "120d7182": 22811,
    "055f89f9": 22812, "32d018d4": 22813, "10f22dbe": 22814, "bb32c20a": 22815, "6511b901": 22816, "3f7a2bc5": 22817, "108be30f": 22818, "9d4af41f": 22819,
    "97a018df": 22820, "3d01786e": 22821, "9af0eeaf": 22822, "d94b954a": 22823, "d083afb2": 22824, "e6202978": 22825, "1cac7fcb": 22826, "fdb07c22": 22827,
    "5e224f6b": 22828, "48b67c79": 22829, "4206146f": 22830, "4810cf51": 22831, "4e1f5cf9": 22832, "f9f66fdd": 22833, "fa5f50f2": 22834, "db9c43c1": 22835,
    "8bd45fbb": 22836, "def2bcb0": 22837, "67aa9be4": 22838, "b3c68ab1": 22839, "78cb379e": 22840, "8381abcd": 22841, "aa7eef35": 22842, "b6b5a85b": 22843,
    "35cfa12a": 22844, "16ee6c9d": 22845, "9c17b3db": 22846, "5c8f61a6": 22847, "97dab143": 22848, "65745f49": 22850, "419518e0": 22851, "6334e8f1": 22852,
    "b76d8212": 22853, "3f0307ab": 22854, "1a2b8719": 22855, "3a9dcdab": 22856, "ba936356": 22857, "bbb635eb": 22858, "559e74de": 22859, "9dabba70": 22860,
    "ecae74a7": 22861, "dc799b40": 22862, "d0b6e4f4": 22863, "7128feab": 22864, "00a3c5fa": 22865, "541eeca9": 22866, "46a95966": 22867, "6fa8a564": 22868,
    "3f640af9": 22869, "8fa7c70f": 22870, "30e9302b": 22871, "0c8db607": 22872, "e8cadcfd": 22873, "0310690f": 22874, "56a5e052": 22875, "2027ef0f": 22876,
    "a339b2a8": 22877, "cf1cf8f3": 22878, "88748bb7": 22879, "3a354369": 22880, "19389d01": 22881, "23ed6d40": 22882, "932db7e2": 22883, "adb5ae56": 22884,
    "d53db523": 22885, "9a4fb540": 22886, "dcc92b0a": 22887, "ae521b41": 22888, "5c0edc4e": 22889, "d73cbf9f": 22890, "8a8d9e98": 22891, "72f1f7c4": 22892,
    "7fa6f0b7": 22893, "89bf3e51": 22894, "e57eac0b": 22895, "dddc7d2b": 22896, "9c15ff0d": 22897, "2c9d4675": 22898, "8cdf1897": 22899, "1123b26b": 22900,
    "0ccfbd4e": 22901, "9cceb493": 22902, "94730a06": 22903, "8e6b24be": 22904, "cb17dd5a": 22905, "2e5c055e": 22906, "48f44696": 22907, "0e0130d5": 22908,
    "cd428512": 22909, "d7ebdf53": 22910, "52f3dc0c": 22911, "a9ca6932": 22912, "2f6424d8": 22913, "378c7f55": 22914, "0635a2c0": 22915, "3f6878e2": 22916,
    "ed3b571e": 22917, "fc608458": 22918, "7da5429a": 22919, "afe0a597": 22920, "02a51e34": 22921, "88d0a16e": 22922, "4f9a50e8": 22923, "8cb31a08": 22924,
    "0e8ffc83": 22925, "c4df3d21": 22926, "02577e8b": 22927, "ecebeed0": 22928, "4fa4666b": 22929, "0d540383": 22930, "aba62116": 22931, "c44ceb76": 22932,
    "2e9643ab": 22933, "20d65338": 22934, "07633877": 22935, "268e4150": 22936, "72bc2c4b": 22937, "d733bb4c": 22938, "b8bce1cc": 22939, "7627b2cf": 22940,
    "bbb7e093": 22941, "e84ea19d": 22942, "beecc167": 22943, "88b119a0": 22944, "c4f07a17": 22945, "cb71abb8": 22946, "7f1b1ccf": 22947, "cc238591": 22948,
    "1ad9d32f": 22949, "2a964cb9": 22950, "5f8ea871": 22951, "7bcf3873": 22952, "35365ca8": 22953, "6226bcf1": 22954, "a1c421c8": 22955, "9d1f3aec": 22956,
    "98d74986": 22957, "72030c57": 22958, "2dfd1947": 22959, "0522f919": 22960, "37f1114c": 22961, "44e68033": 22962, "55ad8f94": 22963, "561058fc": 22964,
    "c5798f0c": 22965, "c35e3901": 22966, "28d5f30d": 22967, "ff5f03d3": 22968, "90c59b08": 22969, "28bc1817": 22970, "775395f5": 22971, "57153f5c": 22972,
    "4f2e4293": 22973, "1b7f7870": 22974, "691f1286": 22975, "46464af0": 22976, "bab907ab": 22977, "a5599a1c": 22978, "1d46a6b7": 22979, "6ad8a8d2": 22980,
    "b790c8c5": 22981, "49f8e8ac": 22982, "464b5861": 22983, "c5a29fb6": 22984, "2d9b32ad": 22985, "c73482c2": 22986, "89b6a8a0": 22987, "b9d1ad92": 22988,
    "c164b6c0": 22989, "7b239bd9": 22990, "2e1cc5aa": 22991, "d28d4262": 22992, "e74b0644": 22993, "5e4e4c1c": 22994, "ca184bc3": 22995, "1181d821": 22996,
    "421471ba": 22997, "0048511c": 22998, "a2cdfaac": 22999, "83db900c": 23001, "c833a57c": 23002, "5fa428ff": 23003, "5b70a54a": 23004, "22e3a9b1": 23005,
    "b90a224b": 23006, "12f4b9cd": 23007, "e3e550dc": 23008, "04791072": 23009, "cc24b335": 23010, "e935d2a7": 23011, "891405d1": 23012, "9c4baad9": 23013,
    "b996b13f": 23014, "4a6816c5": 23015, "467d9844": 23016, "b4275647": 23017, "97c16a00": 23018, "b6df08be": 23020, "396fe413": 23021, "a96b725f": 23022,
    "a85ba74a": 23023, "8227dd3b": 23024, "db8f537d": 23025, "d3f9cbda": 23026, "b7f05b39": 23027, "dc1f6d7f": 23028, "8d9327b4": 23029, "89de570e": 23030,
    "f6ad3a15": 23031, "71d84575": 23032, "b7444e15": 23033, "c9452233": 23034, "3fe0880f": 23035, "85e146e6": 23036, "3a6f5602": 23037, "fa3613b7": 23038,
    "84591ad7": 23039, "87c00e03": 23040, "406ca832": 23041, "09dd5cf4": 23042, "792a8f65": 23043, "78f982b8": 23044, "17375d45": 23045, "e7d86844": 23046,
    "e09aff47": 23047, "4bae2b71": 23048, "8abde4de": 23049, "de00603f": 23050, "3c7ff37a": 23051, "28794b3e": 23052, "251c9bd2": 23054, "856f3288": 23055,
    "b321cf5f": 23056, "b8594252": 23058, "d5f9bbe9": 23059, "d1322af8": 23060, "2783be25": 23061, "4baaa5e5": 23063, "041808be": 23064, "d2f445e9": 23065,
    "a4eb29aa": 23066, "836f9921": 23067, "c094bcff": 23068, "06ef9f87": 23069, "792e9bce": 23070, "b4093dce": 23071, "c664ed2c": 23072, "2786d10d": 23073,
    "3adc954e": 23074, "b686872b": 23075, "a129562b": 23076, "1688ad82": 23077, "569761f3": 23078, "5c0f439e": 23079, "481bdd92": 23080, "259c1592": 23081,
    "d922e1cd": 23082, "73696b3e": 23083, "dbf99d2b": 23084, "f5a0e5e2": 23085, "6891c5ef": 23086, "15eec99c": 23087, "9d140fe0": 23088, "ea58c3a1": 23089,
    "7ae50cd3": 23090, "fb4ecfb7": 23091, "d0377829": 23092, "7bb2273c": 23093, "0654ec8d": 23094, "72d76454": 23095, "66f4b7ea": 23096, "28f57aae": 23097,
    "6b4d51ca": 23098, "b0691af2": 23099, "b685438e": 23100, "00bdcbb5": 23101, "96aa466b": 23102, "02fa2014": 23103, "d0d22a0e": 23104, "f0405a85": 23105,
    "3a5bf209": 23106, "f81608ed": 23107, "3acf742d": 23109, "ac960c71": 23110, "9040f0a6": 23111, "95c54334": 23112, "91cb326f": 23113, "4de6ddd2": 23114,
    "4b3c17a8": 23115, "2e860e1d": 23116, "87ecd75a": 23117, "68e73a35": 23118, "e888f31c": 23119, "9ea41ea7": 23120, "a6648035": 23121, "6c5d919e": 23122,
    "16e75235": 23123, "1f4c0926": 23124, "f56058c0": 23125, "eac5e417": 23126, "d3e81206": 23127, "64f04a0e": 23128, "ffecbed9": 23130, "957317da": 23131,
    "63472ba4": 23132, "17aef62f": 23133, "92068d9c": 23134, "bca4550e": 23135, "c8cc37e8": 23136, "6a88a0cf": 23137, "b6ed376c": 23138, "b023d6f1": 23139,
    "4e6c173e": 23140, "fcfab0a1": 23141, "4276e22b": 23142, "9200c881": 23143, "6957474f": 23144, "b6df9ec5": 23145, "6754edbb": 23146, "817266c3": 23147,
    "38b37c49": 23148, "3ba32c64": 23149, "5322d2b0": 23150, "16b90ebd": 23151, "ace20368": 23152, "b160f17c": 23153, "4ceeea2b": 23154, "8bd4cbf7": 23155,
    "6900d8ef": 23156, "a7b23b7f": 23157, "3d4f5222": 23158, "a7549e39": 23159, "e44df658": 23160, "41b0e8f3": 23161, "254d7ea6": 23162, "9e4e63f9": 23163,
    "dd4f6567": 23164, "bc6e6677": 23165, "3db039af": 23166, "bb7223e4": 23167, "6c9fd029": 23168, "b5880fbc": 23169, "60b78ce1": 23170, "7c1716ec": 23171,
    "84c24c1c": 23172, "33d03f07": 23173, "4a401970": 23174, "8b6e810e": 23175, "cfb70e0b": 23176, "9a52c0c7": 23177, "604e923f": 23178, "322b1538": 23179,
    "fca167db": 23180, "95a6f049": 23181, "3fdf5904": 23182, "c781980b": 23183, "e64ceea6": 23184, "5b39f956": 23185, "7b443634": 23187, "28eb4ca9": 23188,
    "501bd53c": 23189, "ca65de6a": 23190, "a7ebaab2": 23191, "59ac984f": 23192, "f6560a8a": 23193, "68d9ede9": 23195, "ea0f8974": 23196, "77e0fa24": 23197,
    "970f3f4b": 23198, "253d65ec": 23199, "f087c101": 23200, "945b38a9": 23201, "7cdbabfc": 23202, "e2bff370": 23203, "bfb8322f": 23204, "22b96b10": 23205,
    "c521078f": 23206, "cf01f1d3": 23207, "4f084e4a": 23208, "8ba0ff2e": 23209, "b409ab63": 23210, "3e8db4db": 23211, "842ea4b9": 23212, "2d3b851d": 23213,
    "cc0850d2": 23214, "c7fade72": 23215, "90df290b": 23216, "b9d41606": 23217, "f380fbc9": 23218, "5ad15913": 23219, "138f86e0": 23220, "16c739e4": 23221,
    "48fc2802": 23222, "a5c1c7e4": 23223, "750f6f58": 23224, "336e4d18": 23225, "572b282a": 23226, "e490e9a5": 23227, "34b60f2e": 23228, "cc631d31": 23229,
    "c1612df4": 23230, "0f7462e3": 23231, "3cfa6d3a": 23232, "a84ea6e7": 23233, "e709a4b9": 23234, "e8254c2c": 23235, "cbcf29c1": 23236, "4f5105cc": 23237,
    "132fe584": 23238, "07767326": 23239, "6286fe06": 23240, "e2441208": 23241, "d2eedb57": 23242, "930d8d3b": 23243, "ce4b6144": 23244, "e73cec35": 23245,
    "e6218049": 23246, "6f7523f2": 23248, "e4334c96": 23249, "eabcf48d": 23250, "9834443f": 23251, "0b15934d": 23252, "f33a8d31": 23253, "84fa0d07": 23254,
    "e923b0f0": 23255, "9ef3f99e": 23256, "0073c311": 23257, "d56f45fb": 23258, "51671f01": 23259, "67fe78d6": 23260, "0ead68b2": 23261, "5b270594": 23262,
    "b216f81e": 23263, "0b5bd512": 23264, "2c0603d0": 23266, "7d91f4a3": 23267, "30368ae7": 23268, "08a46819": 23269, "1febaced": 23270, "9377a220": 23271,
    "1c387568": 23272, "e897494b": 23273, "51fde529": 23274, "61e613d2": 23275, "a2a5c766": 23277, "aee670a1": 23278, "788ef69b": 23279, "be84fdbe": 23280,
    "09a1dfeb": 23281, "e041144c": 23282, "7f7838ed": 23283, "eca8cb79": 23284, "cbc3cd97": 23285, "ab02cb38": 23286, "9bdd42b4": 23287, "bfa1884f": 23288,
    "86ce0a31": 23289, "e9615d3f": 23290, "c726eba8": 23291, "b0f08332": 23292, "2949271c": 23293, "280ec5d0": 23294, "b5a51326": 23295, "446471e4": 23296,
    "be341695": 23297, "2149db1e": 23298, "644eb9b1": 23299, "d17abbd0": 23300, "6d9407c8": 23301, "f4cb9065": 23302, "c7e9ebaf": 23303, "ff2774e1": 23304,
    "6ff5f064": 23305, "e26c6d39": 23306, "e02ec1ff": 23307, "ee697378": 23308, "62def233": 23309, "4a06e4fb": 23310, "12f0ab4b": 23311, "fc77a37f": 23312,
    "207b6cac": 23314, "1558d06e": 23315, "2917389c": 23316, "e9d43e46": 23317, "93a7ed5f": 23318, "f4315668": 23319, "34b4abe1": 23320, "9e91632b": 23321,
    "261121f0": 23322, "dc257a26": 23323, "37254be7": 23324, "a6695ff6": 23325, "4dc90a83": 23326, "7f787b51": 23327, "f8990392": 23328, "e5f4e948": 23329,
    "9a9da89e": 23330, "affdc1a8": 23331, "87d59dd3": 23332, "10e351cb": 23333, "519f83c5": 23334, "ab9b8d02": 23335, "9b2d3096": 23336, "b7ff5f80": 23337,
    "a24dde06": 23338, "73f80873": 23339, "d35d6ef5": 23340, "433e654b": 23341, "c21b4e37": 23342, "c841b3fc": 23343, "f69a7432": 23344, "9042daae": 23345,
    "9da791af": 23346, "470d64ee": 23347, "f28362ca": 23348, "643096f3": 23349, "69453a52": 23350, "ecf04fa7": 23351, "00332724": 23352, "f7223c88": 23353,
    "8a78526b": 23354, "f9024302": 23355, "bb754f15": 23356, "73af483c": 23357, "4fc34ea8": 23358, "6664884a": 23359, "ab874f27": 23360, "a3d6c455": 23361,
    "eda097cb": 23362, "5f665f73": 23363, "c9b450db": 23365, "8efbc063": 23366, "9368e0ac": 23367, "b1bb46c0": 23368, "7d9dded0": 23369, "9bb527e1": 23370,
    "563cd9fe": 23371, "46857a52": 23372, "4d0179a1": 23373, "93e2257a": 23375, "f0784a67": 23376, "77501bf2": 23377, "246f0d12": 23378, "6aa7afd3": 23379,
    "0b36d393": 23380, "ce01f3a2": 23381, "c5826888": 23382, "c9365fdc": 23383, "7f4b27a7": 23384, "f6a279b6": 23385, "aed7faa3": 23386, "289031a1": 23387,
    "40e67d78": 23388, "d60ee9da": 23389, "4ebe181a": 23390, "7f028a18": 23391, "61a1ec04": 23392, "139d6338": 23393, "f5501301": 23394, "a501f459": 23395,
    "30e0af90": 23396, "a4bd3ba8": 23397, "15a17692": 23398, "5cc3ba4e": 23399, "fae67aea": 23400, "4349f679": 23401, "aee47f5d": 23402, "4b72a11e": 23403,
    "c8577074": 23404, "3a1c25da": 23405, "5388400d": 23406, "259d1cc2": 23407, "82020e46": 23408, "c64e3937": 23409, "939122d6": 23410, "25477e65": 23411,
    "b5162b9e": 23412, "a7c00f67": 23413, "2a82e5de": 23414, "906211d1": 23415, "65f827d3": 23416, "03a3bcbb": 23417, "1ea652a7": 23418, "489e108c": 23419,
    "3c069c47": 23420, "c43c4e83": 23421, "72a037d5": 23422, "6256ad9f": 23423, "737c39d8": 23424, "1e82184e": 23425, "351883d3": 23426, "4bf2681e": 23427,
    "44bbc21a": 23428, "0bf88605": 23429, "d83b5116": 23430, "6be2eab0": 23432, "128c7bd9": 23433, "04e75d3e": 23434, "d47e5fb3": 23435, "1211499a": 23436,
    "7760e098": 23437, "496616b8": 23438, "ddc46a7c": 23439, "1c56d7b7": 23440, "1ce681e1": 23441, "b104ca57": 23442, "46dde3ec": 23443, "2aca5c0a": 23444,
    "5944adff": 23445, "447bfbef": 23446, "c624f12d": 23447, "56627eed": 23448, "7f1b99fd": 23449, "208583f8": 23450, "e9d877b2": 23451, "d1a4e825": 23452,
    "59088d0c": 23453, "3cdd675e": 23454, "a9114d57": 23455, "d03be789": 23456, "839458b1": 23457, "db24fd71": 23458, "de95473d": 23459, "7763830a": 23460,
    "2e049d2e": 23461, "c504aa44": 23462, "5d7345e3": 23463, "735aa59f": 23464, "7b0cb0c9": 23465, "8c6638f3": 23466, "8aa74b59": 23467, "8e674745": 23468,
    "b8722802": 23469, "abf08e08": 23470, "0c414d40": 23471, "b1f1f7c2": 23472, "29b15ac5": 23473, "e4998312": 23474, "d69412b3": 23475, "77f9cbef": 23476,
    "4bbba865": 23477, "81265ce6": 23478, "642424bd": 23479, "1c291f2a": 23480, "0eb0de69": 23481, "b3435c86": 23482, "8d4d8a78": 23483, "8fd4f0a5": 23484,
    "ecea9e25": 23485, "6e854dbe": 23486, "38dacdb1": 23487, "4afcd9bb": 23488, "17483e41": 23489, "7fdc3405": 23490, "5107f656": 23491, "b60bf1f7": 23492,
    "a9929c27": 23493, "8b1e2d73": 23494, "1c2248f7": 23495, "22a84238": 23496, "3ef586f5": 23497, "1184ac17": 23498, "cfa0cb58": 23499, "13d0d16c": 23500,
    "6cbd5246": 23501, "640d54a4": 23502, "ede773fd": 23503, "8210e910": 23504, "7da9adbb": 23505, "37afaa43": 23506, "357b2e23": 23507, "ba1c1fc3": 23508,
    "93e9531f": 23509, "63ed95b8": 23510, "37b56227": 23511, "ada0c6d0": 23512, "fcd1691e": 23513, "ba3a560c": 23514, "2762f93c": 23515, "d2695631": 23516,
    "58f95be8": 23517, "f49a2ffb": 23518, "889b01f2": 23519, "ca937f23": 23520, "d1761752": 23521, "990d279f": 23522, "adeac0b8": 23523, "babf60a6": 23524,
    "746722b0": 23525, "2b658585": 23526, "9a3337ac": 23527, "b58bd6be": 23528, "089d6cff": 23530, "6c8abca8": 23531, "c69f8609": 23532, "2f95b13c": 23533,
    "247c6644": 23534, "99d09953": 23535, "ff212fe3": 23536, "12bc7d79": 23537, "fca7d1d3": 23538, "1a93f912": 23539, "050d9729": 23540, "62385c2a": 23541,
    "f655a840": 23542, "2e565ace": 23543, "2dfc0a5f": 23544, "8bfebc3b": 23545, "503596ca": 23546, "bec1c466": 23547, "5694a690": 23548, "79303d64": 23549,
    "3784426b": 23550, "a06c57ac": 23551, "3861af2b": 23552, "afe9d74a": 23553, "b2c71b9a": 23554, "f2ff5c2a": 23555, "8391da26": 23557, "18d9e50e": 23558,
    "e35570a6": 23559, "8feb7f95": 23560, "1aab7722": 23561, "e08071c3": 23562, "755a4604": 23563, "08defd9a": 23564, "f65ada9e": 23565, "e3d81b95": 23566,
    "abc88a97": 23567, "0610e9be": 23568, "772932c8": 23569, "a91a6a76": 23570, "d75efd09": 23571, "21f1b201": 23572, "5c311d2d": 23573, "717ebaee": 23574,
    "e2db242c": 23575, "833d648a": 23576, "f45ed4ac": 23577, "008f54c5": 23578, "449e62fd": 23579, "c33b0ed8": 23580, "5545b4eb": 23581, "1b990122": 23582,
    "bcf54c0c": 23583, "e8f9c05f": 23584, "50cd7da3": 23585, "217c2ab1": 23586, "c93dfc10": 23587, "cf7b9e48": 23588, "fbc9565c": 23589, "64f62a49": 23590,
    "a4b62c71": 23591, "12c37b94": 23592, "89fdbb50": 23593, "cc1bf91c": 23594, "b6eefbe5": 23595, "a48eb893": 23596, "04160631": 23597, "59a44bd1": 23598,
    "bea1b09f": 23599, "5742decc": 23600, "85b27ed3": 23601, "36c089e5": 23602, "6f81fac2": 23603, "9903fc41": 23604, "e93a7a30": 23605, "e887d25f": 23606,
    "512fc810": 23607, "0a5d89b6": 23608, "8409ea87": 23609, "3dd83cb2": 23610, "56c817a3": 23611, "0ebe6180": 23612, "b4383863": 23613, "06010298": 23614,
    "ea68416a": 23615, "ec9b09ae": 23616, "efafcd0a": 23617, "b53ba0b7": 23618, "4c74fffc": 23619, "044a86df": 23620, "9b321306": 23621, "4d150fc8": 23622,
    "bbad959b": 23623, "a0040103": 23624, "bfd24f53": 23625, "c42d4e1e": 23626, "740c42d5": 23627, "7fe3e1c0": 23628, "1d163e2d": 23629, "fda81e52": 23630,
    "5da5bbd5": 23631, "8cb6cbf2": 23632, "9bf7121a": 23633, "e69d0f05": 23634, "d12bd231": 23635, "36072ae9": 23636, "a8501f8c": 23637, "4bf72bea": 23638,
    "dda8e616": 23640, "ee09261d": 23641, "83d0adce": 23642, "0fc4dd9b": 23643, "f773a82c": 23644, "5e672e57": 23645, "092435ad": 23646, "ed982ae3": 23647,
    "5069ea44": 23648, "7b9299db": 23649, "7a92d967": 23650, "e5962931": 23651, "29497ad8": 23652, "2069e193": 23653, "49bad7a2": 23654, "243f141e": 23655,
    "cebef8d7": 23656, "f625318b": 23657, "8e59b638": 23658, "7d50bbdd": 23659, "f69707e8": 23660, "edcbd9fe": 23662, "4fd09598": 23663, "ff8ca3ab": 23664,
    "2ee05739": 23665, "a948d8e4": 23666, "3142f544": 23667, "75d1c850": 23668, "482782e0": 23669, "9199ddae": 23670, "a9c2bf6d": 23671, "e4a6a655": 23672,
    "9fcef835": 23673, "306bc234": 23674, "30495d70": 23675, "615f82bb": 23676, "53e2d826": 23677, "adc6d253": 23678, "ecefe14f": 23679, "5d351d3c": 23680,
    "ea7cf047": 23681, "f6a589ce": 23682, "4c477f77": 23683, "962ff896": 23685, "e07b4dfd": 23686, "4fab2da1": 23687, "562f9920": 23688, "11c0c082": 23689,
    "4e4a3fe8": 23690, "45f82c8e": 23691, "ae49d46c": 23692, "1bf828f8": 23693, "168a7b77": 23694, "7863c524": 23695, "1de461ce": 23696, "3e6fc303": 23697,
    "2e8b26f1": 23699, "0111a0a8": 23700, "c93d2633": 23701, "60ed75d3": 23702, "1747efd3": 23703, "d77ae4ba": 23704, "9718fde3": 23705, "8c9bcc8c": 23706,
    "6accfab1": 23707, "23562fe4": 23708, "16ffec3d": 23709, "59e28637": 23710, "e1ddb38f": 23711, "3a58ad01": 23712, "5b49251c": 23713, "4a85f8f4": 23714,
    "972b1273": 23715, "b9725ff2": 23716, "a1b49680": 23717, "d740f66e": 23718, "b4ce579c": 23719, "f097bd6f": 23720, "de567390": 23721, "447d5b2e": 23722,
    "3a7c6db5": 23723, "3e719a94": 23724, "2766b13f": 23725, "efcf5555": 23726, "a17386d2": 23727, "10bbbcca": 23728, "c167b724": 23729, "3ab952b1": 23730,
    "4f6d0965": 23731, "10a7026e": 23732, "89d476e8": 23733, "d8d605ff": 23734, "3e8c3ac3": 23735, "7dbba088": 23736, "f3a8db3f": 23737, "e0ca0535": 23738,
    "afd942e0": 23739, "682e2d4c": 23740, "6180e47e": 23741, "0f9ffc86": 23742, "321ed29a": 23743, "459824a8": 23744, "1a22ae45": 23745, "e4bc8d6c": 23746,
    "d2ee81cb": 23747, "c19483ac": 23748, "8b79a4bc": 23750, "a513651c": 23751, "e0851800": 23752, "7ac603ac": 23753, "f1f57ce4": 23754, "a7676830": 23755,
    "e2e1d768": 23756, "63dbf248": 23757, "08a3f805": 23758, "922c0e95": 23759, "4e3219fc": 23760, "688a3523": 23761, "4e6073cd": 23762, "4122187a": 23763,
    "ebb79784": 23764, "e1f9ba40": 23765, "2c96ed20": 23766, "abd6c455": 23767, "976f93c0": 23768, "0d9b2a2f": 23769, "a4aadc69": 23770, "2834726e": 23771,
    "04c51ab9": 23772, "e155f668": 23773, "3034587b": 23774, "7006b88d": 23775, "c8fedec3": 23776, "0f8da2d3": 23777, "33aaed44": 23778, "7629329f": 23779,
    "164ab048": 23780, "57f16553": 23781, "021a8134": 23782, "e16bbe8c": 23783, "2b26455e": 23784, "139085d0": 23785, "1b760e83": 23786, "62ae3b9f": 23787,
    "1729c2df": 23788, "eb2f21f3": 23789, "dc491ba6": 23790, "98b76f68": 23791, "0f8b76ea": 23792, "18f0617d": 23793, "1c4fd27e": 23794, "fbd1069b": 23795,
    "00deba9e": 23796, "5e0a1a01": 23797, "3dbab48e": 23798, "68293e86": 23799, "d7844682": 23800, "f998ea80": 23801, "85e700ac": 23802, "aa0302f7": 23803,
    "e703a643": 23804, "1af28e49": 23805, "effe1e39": 23806, "f88de5a8": 23807, "5c9abc77": 23808, "e9c7a054": 23809, "d9244261": 23810, "a2bec425": 23811,
    "07e90149": 23812, "07e675e4": 23813, "1c2e2c3d": 23814, "c540084a": 23815, "e5c6ba2b": 23816, "5507a007": 23817, "506ed3ed": 23818, "91c592e9": 23819,
    "aebb17b7": 23820, "b45d7d20": 23821, "78da6784": 23822, "b4fde89b": 23823, "384f3160": 23824, "0c118102": 23825, "060d74d8": 23826, "f7328686": 23827,
    "2abaf6d5": 23828, "f6199ffa": 23829, "3d26456a": 23830, "eba8c683": 23831, "42bbd135": 23832, "9117cb2b": 23833, "33ac7bd6": 23834, "3b3cb322": 23835,
    "d5ed4e8b": 23837, "6975ca5f": 23838, "6c3e109f": 23839, "32c235b3": 23840, "c70eb5ed": 23841, "c90405b6": 23842, "ee5f2ca9": 23843, "acc70728": 23844,
    "94891b0b": 23845, "81c88387": 23846, "9a3b3d04": 23847, "e4909fe8": 23848, "82bb03b9": 23849, "3b94f44c": 23850, "931fbf0f": 23851, "0fdd8b0c": 23852,
    "99eedee0": 23853, "4530a05f": 23854, "08ec0b86": 23855, "df6b45cd": 23856, "749a4f14": 23857, "c7081c8f": 23858, "5d31055a": 23859, "d13b4dd4": 23860,
    "6bbda22b": 23862, "dd2a9e5e": 23863, "d1ae79e8": 23864, "d7085e00": 23865, "f852ce4c": 23866, "26b57030": 23867, "a54c7b65": 23869, "6d088ddc": 23870,
    "7a64ad1c": 23871, "bbc5abc9": 23872, "f0123ccd": 23873, "905a87db": 23874, "27c4edc7": 23875, "70d1d723": 23876, "856f8b7a": 23877, "4f89e69d": 23878,
    "cf686bdb": 23879, "b2444cc3": 23880, "d9dcf29d": 23881, "13d36a8b": 23882, "e4976556": 23883, "ce04200e": 23884, "9f8dc7e5": 23885, "1aaed767": 23886,
    "8e27b609": 23887, "ec105454": 23888, "cc5ac3a1": 23889, "9be2d860": 23890, "f1dd714f": 23891, "31a2b3aa": 23892, "28d1219c": 23893, "cdc1b21a": 23894,
    "4996784e": 23895, "90aff1a3": 23896, "2bb73a9c": 23897, "a7648541": 23898, "bbbe86d9": 23899, "ca1a92cb": 23900, "d9efd544": 23901, "5c9eab14": 23902,
    "4b8195f7": 23903, "f1f49645": 23904, "943dc18e": 23905, "100ae88c": 23906, "e8cf851c": 23907, "3f1a9bf6": 23908, "e6db482c": 23909, "4f5444ce": 23910,
    "ca63a006": 23911, "79b09df2": 23912, "ac01a97a": 23913, "5a1a061b": 23914, "500bc0c1": 23915, "386da2c4": 23916, "227cd802": 23917, "625d96ce": 23918,
    "cc3413c7": 23919, "8843e97c": 23920, "704904c2": 23921, "311dbbc6": 23922, "3077ba14": 23923, "997e3f78": 23924, "ea63f0cc": 23925, "24b37d27": 23926,
    "1969f20c": 23927, "5ab6707c": 23928, "dd2a0e07": 23929, "e67e5ec8": 23930, "d25d5f3a": 23931, "46a0340e": 23932, "9966169d": 23933, "9a3d14c8": 23934,
    "7cb9807f": 23935, "5bce2bd6": 23936, "10cd452d": 23937, "a69ae54e": 23938, "0faae560": 23939, "1bbeb12d": 23940, "185cd561": 23941, "5cbf6eca": 23942,
    "0ea76d28": 23943, "375b59ad": 23944, "8a18de0c": 23945, "8c499ef4": 23946, "f619076c": 23947, "bc04b166": 23948, "59b2348d": 23949, "c9a7a2df": 23950,
    "bd14c299": 23951, "4c1e6bd0": 23952, "8d65bc9a": 23953, "4cfc3bf5": 23954, "2ec070dd": 23955, "cda5029b": 23956, "093d8fe6": 23957, "ec6b2dfc": 23958,
    "e9255be1": 23959, "d201abdf": 23960, "28f36c6f": 23961, "1f48b51c": 23962, "9828a6da": 23963, "a7101ab0": 23964, "958e4b12": 23965, "7341d439": 23966,
    "a72cd32e": 23967, "0a8acf15": 23968, "157aea2a": 23969, "5dce56e5": 23970, "03cc8329": 23971, "2a203551": 23972, "3f2ebbb4": 23973, "1f51d376": 23974,
    "14f6b0bf": 23975, "8dbce573": 23976, "40cb658e": 23977, "45baeb70": 23978, "58e79c92": 23979, "742f4d22": 23980, "5227deff": 23981, "2c31ad04": 23982,
    "398eda50": 23983, "1c091983": 23984, "ce816587": 23985, "613a2025": 23986, "bcbd44b2": 23987, "91119ed6": 23988, "1eaafb3a": 23989, "977e8f0d": 23990,
    "21057cb4": 23991, "37282d05": 23992, "6a074951": 23993, "bd1e2e96": 23994, "a6d34d4d": 23995, "6be1206c": 23996, "2d689deb": 23997, "07382986": 23998,
    "ffc15f0e": 23999, "5c99e847": 24000, "99735b33": 24001, "54f28511": 24002, "17b59795": 24003, "0e816967": 24004, "9cc4c18f": 24005, "077bc869": 24006,
    "4082ec20": 24007, "3890f5ef": 24008, "cac764b7": 24009, "1af0bdb7": 24010, "d16516ab": 24011, "3ab988ca": 24012, "8d985e84": 24013, "0dc8590e": 24014,
    "372b5a03": 24015, "2bc2e655": 24016, "cbe2a153": 24017, "dc994c0d": 24018, "2202d545": 24019, "274a8118": 24020, "acf9dd90": 24021, "f754fe94": 24022,
    "5acd6ae8": 24023, "e47dd42f": 24024, "8b8e756f": 24025, "266ebcc0": 24026, "172a210f": 24027, "400f170e": 24028, "bbd6225f": 24029, "4bb4ed54": 24030,
    "d969e0db": 24031, "ddfac72f": 24032, "e0c7c6c9": 24033, "c5e411b5": 24034, "e80d0d0a": 24035, "337cd6f6": 24036, "e6435405": 24037, "00a40d43": 24038,
    "f08703cf": 24039, "352008a6": 24040, "a20d9508": 24041, "2d16f01b": 24042, "ab19ba88": 24043, "bfd0271c": 24044, "a57c9c61": 24045, "e52cf749": 24046,
    "c22127d5": 24047, "c6e7cd13": 24048, "d61a27ca": 24049, "550ce27d": 24050, "e127841f": 24052, "e4e332a8": 24053, "62fb0909": 24054, "46257c7f": 24055,
    "35c17905": 24056, "216567fb": 24057, "062fcdd2": 24058, "fd3a70e3": 24059, "aa44b96a": 24060, "a9e39692": 24061, "7530d738": 24062, "a428eb9b": 24063,
    "657a2541": 24064, "f4a981fb": 24065, "4bdcc25d": 24066, "e81c383d": 24067, "975dc08a": 24068, "ce1efe24": 24069, "3557f77b": 24070, "d1815600": 24071,
    "0c89c975": 24072, "d339b86f": 24073, "f918eb81": 24074, "83cc5656": 24075, "2ca6c1a6": 24076, "8df090e4": 24077, "c8932d1f": 24078, "63c58515": 24079,
    "52b423f6": 24080, "3e38c582": 24081, "eb83e35f": 24082, "1621bab9": 24083, "2e1105c8": 24084, "04740ca6": 24085, "bb6ed319": 24086, "95afc04f": 24087,
    "d00bf3cd": 24088, "e4711c3e": 24089, "79a0136e": 24090, "aff8700c": 24091, "968fdec9": 24092, "0efba863": 24093, "5fafa34d": 24094, "d5cb817a": 24095,
    "fb13d0b9": 24096, "dac1e612": 24097, "c638c24d": 24098, "6ca6c79a": 24099, "8ecbf8f3": 24100, "8e637eae": 24101, "563a7d76": 24102, "fd82ebd3": 24103,
    "0c3caf77": 24104, "526fb114": 24105, "802e0986": 24106, "f8a04aa2": 24107, "e633bf50": 24108, "1c0055c2": 24109, "9eb2461d": 24110, "1fe25b09": 24111,
    "c6483cc8": 24112, "2a1b2a4b": 24113, "1e29c78a": 24114, "b54951f9": 24115, "890c7d96": 24116, "1e21fe1b": 24117, "eca805b2": 24118, "84e3ffea": 24119,
    "966d9340": 24120, "57fe89eb": 24121, "1b29f3ee": 24122, "7f6ec3f1": 24123, "51d3e485": 24124, "19f494bc": 24125, "0cbeec79": 24126, "87590c87": 24127,
    "5a53b526": 24128, "9fd8bc3d": 24129, "682a0aec": 24130, "ecfeceee": 24131, "47feeb0b": 24132, "209c586f": 24133, "2ad3579e": 24134, "7a7d4507": 24135,
    "42a68ca3": 24136, "f0ba442d": 24137, "68260c07": 24138, "c4255887": 24139, "7b2662c0": 24140, "5ce6655a": 24141, "35dd890a": 24142, "36536c20": 24143,
    "b57e1373": 24144, "b5ee75de": 24145, "485f0b20": 24146, "6a7934a4": 24147, "7f3603ad": 24148, "5924bb76": 24149, "66dd8fea": 24150, "45c7d1fa": 24151,
    "50dfd43e": 24152, "35313f21": 24153, "48c80d99": 24154, "ac0227fa": 24155, "1f2c1b7f": 24156, "a36b585d": 24157, "61833ea8": 24158, "60f5c4c0": 24159,
    "da6efdbb": 24160, "b42643f0": 24161, "f5e7a84c": 24162, "b1b7c6f3": 24163, "ecb7d017": 24164, "0b0969ca": 24166, "b86935d3": 24167, "2d8672e5": 24168,
    "8b9a7fda": 24169, "b6bd56b3": 24170, "52132abe": 24172, "e5f064a5": 24173, "490c55d5": 24174, "da51bc14": 24175, "2a956e26": 24176, "bb48da70": 24177,
    "3c4c21df": 24178, "6b8afa51": 24179, "78c70509": 24180, "f35901aa": 24181, "6ba8742d": 24182, "cb9d61e9": 24183, "13e955de": 24184, "1dc5c236": 24185,
    "2ef171aa": 24186, "e5122003": 24187, "ac94a8cd": 24188, "4fe3763e": 24189, "614588a7": 24190, "8fccf79e": 24191, "06072cc9": 24192, "52d51762": 24193,
    "9efed77f": 24194, "b52aef91": 24195, "9872d877": 24196, "e62b9772": 24197, "9aa4c039": 24198, "62cf16cd": 24199, "ef5ecf79": 24200, "fb78c3f4": 24201,
    "619125a8": 24202, "a454bfd2": 24203, "74683a69": 24204, "9c807341": 24205, "73f56d80": 24206, "e472e0df": 24207, "ce944fd0": 24208, "4a27b256": 24209,
    "88dfb32b": 24210, "523af5e3": 24211, "c8ce7a0d": 24212, "f611ced0": 24213, "f6a70cc3": 24214, "7e40d7a8": 24215, "e21b5f31": 24216, "bcad9d5a": 24217,
    "46c5f0d5": 24218, "e8055c55": 24219, "3e49cced": 24220, "20e6b9e0": 24221, "93aaf6cc": 24222, "75e0d4df": 24223, "ade2b153": 24224, "8dfbac2c": 24225,
    "a16085b0": 24226, "d4255fd0": 24227, "bbcc9187": 24228, "131ded10": 24229, "544beab5": 24230, "9240922d": 24231, "f6f7267f": 24232, "a637be9e": 24233,
    "cc3c61fc": 24234, "468ec9d8": 24235, "5c4b4add": 24236, "30238d09": 24237, "206300d7": 24238, "0bb55c66": 24239, "eedcd4da": 24240, "7e28e2a0": 24242,
    "f2eb9a84": 24243, "3dedf4e7": 24244, "61368f81": 24245, "0bf3d02e": 24246, "98dea7d7": 24247, "15bfb2e3": 24248, "760017f3": 24249, "e37fb3aa": 24250,
    "98649c7f": 24251, "e504b1bc": 24252, "367a77e1": 24253, "9a61eef6": 24254, "57a3132f": 24255, "38d0f6a6": 24256, "31d5ca7f": 24257, "0cc27409": 24258,
    "9b7cf565": 24259, "141031fb": 24260, "2a28bfc1": 24261, "7a6dc837": 24262, "a9b8e262": 24263, "46dfcad9": 24265, "6e094200": 24266, "34a4cd4a": 24267,
    "a102dc2c": 24268, "9f51718d": 24269, "6ca70767": 24270, "25b7f313": 24271, "cd15b6ba": 24273, "25f39304": 24274, "e44999e7": 24275, "06aba839": 24276,
    "d7e1cdf9": 24277, "02b26141": 24278, "a4d4a474": 24279, "4120cf23": 24280, "b393c21e": 24281, "0d54cc8d": 24282, "562bf808": 24283, "67fcabc7": 24284,
    "b4e8de39": 24285, "35d09c7c": 24286, "660b4a50": 24287, "3d50a4e2": 24288, "c82838d8": 24289, "e41f2f00": 24290, "84826c0a": 24291, "0b715eec": 24292,
    "35a20b35": 24293, "82aae1fd": 24294, "3a3b7927": 24295, "24312f47": 24296, "c448fa96": 24297, "034cfe46": 24298, "629453c4": 24299, "50b5e3de": 24300,
    "41b8f19a": 24301, "ab2003f8": 24303, "d3b3df3e": 24304, "8636750c": 24305, "e95b420f": 24306, "93922f63": 24307, "ebb8c23d": 24308, "7e60ad90": 24309,
    "6bbf3bad": 24310, "0e0161da": 24311, "2bde80b7": 24312, "10cd93c7": 24313, "89890a77": 24314, "7a3b0802": 24315, "9ecd78c1": 24316, "5863e277": 24317,
    "c2ecfc46": 24318, "b89b778a": 24319, "c5acd279": 24320, "b30c75b4": 24321, "6846a3a8": 24322, "cbf66088": 24323, "f66eaa35": 24324, "955dfa2a": 24325,
    "50fa5f46": 24326, "b7bfb226": 24327, "f31d3134": 24328, "8fd2f133": 24329, "8aa5d4ab": 24330, "4a4a73e0": 24331, "416dbef0": 24332, "9536962a": 24333,
    "5ba3c24c": 24334, "0904d967": 24335, "6f4592ff": 24336, "13176b4c": 24337, "3d4bc704": 24338, "883ad1f5": 24339, "fc1a3f6f": 24340, "d7af2055": 24341,
    "8198fb53": 24342, "600dc03b": 24343, "b9152f99": 24344, "b1077f0e": 24345, "1c402efa": 24346, "b9c40886": 24347, "68ce7bdf": 24348, "1d8d0a45": 24349,
    "f25f2423": 24350, "6f4a214f": 24351, "6b0e7b9f": 24352, "efadfb0d": 24353, "89f81cf0": 24354, "32b49e06": 24355, "0dae3013": 24356, "b302039e": 24357,
    "59d98708": 24358, "5dc1abcc": 24359, "8e0ce228": 24360, "e2dd39ba": 24361, "22a2a1e0": 24362, "75c8a568": 24363, "0bd52b92": 24364, "4ffdeed2": 24365,
    "577d1e63": 24366, "891801c5": 24367, "379905c1": 24368, "3ca25932": 24369, "cdaa74d3": 24370, "053d31c4": 24371, "f646a217": 24372, "f01222db": 24373,
    "8d18cb97": 24374, "0f70dffc": 24375, "371fee0f": 24376, "7dde62f4": 24377, "4f7825b7": 24378, "d889d751": 24379, "c7820589": 24380, "993dd31f": 24381,
    "cf64be06": 24382, "b83394d8": 24383, "30e1134e": 24384, "662aafe0": 24385, "018988ed": 24386, "0dc3f838": 24387, "7b3c1cf2": 24388, "7eecdfd6": 24389,
    "4dd0cf54": 24390, "fc255563": 24391, "d5976825": 24392, "f6f55368": 24393, "acc93e5c": 24394, "e960ad5c": 24395, "ece852e4": 24396, "ae6dcafa": 24397,
    "840dfeef": 24398, "ce9fdf20": 24399, "12bf02aa": 24400, "fafb43d3": 24401, "eaef808e": 24402, "8943e495": 24403, "9ba2a6e2": 24404, "f3a3ede7": 24405,
    "855f3fdf": 24406, "1dbb03cb": 24407, "84944f60": 24408, "fda956fd": 24409, "0f55bb16": 24410, "8635bd40": 24412, "25c83f74": 24413, "7828d76d": 24414,
    "e34f1d8c": 24415, "007f17ce": 24416, "6375434e": 24417, "aefba251": 24418, "d54ab853": 24419, "d896bfbd": 24420, "6809632d": 24422, "34e69dda": 24423,
    "398d3fd8": 24424, "26c46cf7": 24425, "efdf6436": 24426, "945de9d9": 24427, "b23da6bb": 24428, "182fda55": 24429, "087eed59": 24430, "6a622513": 24431,
    "f148b6a9": 24432, "4080ff26": 24433, "db9be03b": 24434, "067544b2": 24435, "d99173f9": 24436, "f2839a7d": 24437, "0bfea24c": 24438, "74b48fef": 24439,
    "79017e3c": 24440, "3a9d9010": 24441, "7967338f": 24442, "0549d3ff": 24443, "64f6811f": 24444, "9333ef3d": 24445, "5846452c": 24446, "25d16d9f": 24447,
    "434e6b40": 24448, "ae926e42": 24449, "be667a33": 24450, "269dea9d": 24451, "e50298d2": 24452, "cd0d1722": 24453, "a6121396": 24454, "9443ebcd": 24455,
    "dd13dc45": 24456, "ba5e4de2": 24457, "1ef9983f": 24458, "586217a5": 24459, "9d501759": 24460, "77d060c2": 24461, "b17bf00d": 24462, "4eec58bf": 24463,
    "088af5b9": 24464, "603cbbee": 24465, "feff461d": 24467, "7923ca22": 24468, "1763d31c": 24469, "60a0761a": 24470, "c51e8a8d": 24471, "d49bee1b": 24472,
    "a15d69b5": 24473, "c213dbf7": 24474, "ef764213": 24475, "ec051003": 24476, "c10915e2": 24477, "a26c571a": 24478, "1aad8bc6": 24479, "423d67c7": 24480,
    "5a8e5dd4": 24481, "f96d7103": 24482, "6ac6d2d7": 24483, "4c524284": 24484, "176fc1e1": 24485, "42f83b30": 24486, "daa210ae": 24487, "da0149d6": 24488,
    "f7772830": 24489, "3ef3605e": 24490, "7872cd32": 24491, "3c840143": 24492, "91a0dce0": 24493, "b16a0cb9": 24494, "e056f19b": 24495, "c38257b5": 24496,
    "9b8b20e5": 24497, "2e2e03e4": 24498, "8af9b79f": 24500, "bbdff186": 24501, "c6736521": 24502, "647611e7": 24503, "51257a6e": 24504, "b4d5d35d": 24505,
    "5cd2d42d": 24506, "2d54d0f8": 24507, "2802a761": 24508, "1d6fbf87": 24509, "94dedd44": 24510, "ba3d2645": 24511, "dd000bae": 24512, "5e4532d7": 24513,
    "828b7a19": 24514, "0709067b": 24515, "371b42f9": 24516, "8723fc58": 24517, "0942b883": 24518, "cfb7cae0": 24519, "ae9e5c4a": 24520, "d366b0f3": 24521,
    "04c83fa4": 24522, "530da1ff": 24523, "e8e73977": 24524, "15a95f1a": 24525, "3aedab44": 24526, "f681b470": 24527, "6d0ab587": 24528, "177738f4": 24529,
    "8a5e5686": 24530, "e1b69138": 24531, "bbbad97d": 24532, "a6566753": 24533, "51bafe6b": 24534, "f0dc63ca": 24535, "cf3680f6": 24536, "d8816075": 24537,
    "4e222401": 24538, "31cd3887": 24539, "b29bef82": 24540, "3c34f856": 24541, "45af7990": 24542, "e1ea2df0": 24543, "8bd384c2": 24544, "4e1f4079": 24545,
    "1eeee5ea": 24546, "0d66036c": 24547, "f3281741": 24548, "6bf03d9b": 24549, "045b3051": 24550, "77ee96b3": 24551, "7933ddbf": 24552, "bb8801f9": 24553,
    "4a81bf3d": 24554, "0f28277e": 24555, "b4fba236": 24556, "5f9c4500": 24557, "d0276deb": 24558, "a7554023": 24559, "94deeaa9": 24560, "454dff0d": 24562,
    "e64cf779": 24563, "9cd9bd9a": 24564, "06c7a110": 24565, "5014687d": 24566, "e24d3055": 24567, "0b486101": 24568, "9e0589f5": 24570, "0e2da241": 24571,
    "ae759448": 24572, "c221eb26": 24573, "05c18ebf": 24574, "6fae2f4a": 24575, "dc88c47a": 24576, "bc90f816": 24577, "981d7452": 24578, "091e1841": 24579,
    "cd7dea64": 24580, "ccc04829": 24581, "b6c01c03": 24582, "9386abad": 24583, "a67e1ff6": 24584, "87afb951": 24585, "f04a1afe": 24586, "ed063d81": 24587,
    "49bf0743": 24588, "89d0c8ad": 24589, "47af9de8": 24590, "0dafb6aa": 24591, "b9d11517": 24592, "d10dcb9e": 24593, "d7c8d3d4": 24594, "34443a70": 24595,
    "81088fd0": 24596, "1ec8bd0d": 24597, "5d135aa4": 24598, "9aa97789": 24599, "43182b60": 24600, "1738a172": 24601, "d8975f28": 24602, "170388f5": 24604,
    "72b2d5b0": 24605, "26071ae3": 24606, "13142b96": 24607, "fc121b96": 24608, "2e634d3c": 24609, "2394171b": 24610, "f963bdb2": 24611, "b3cee480": 24612,
    "04593b0c": 24613, "3907df26": 24614, "a966705e": 24615, "0f8e79ec": 24616, "8a552965": 24617, "84ca0eac": 24618, "afa87f38": 24619, "33d38c03": 24620,
    "988ad5f7": 24621, "f77ea2d3": 24622, "255fe555": 24623, "db64d0f2": 24624, "cf9d028c": 24625, "db25f61f": 24626, "ba182d82": 24627, "309b6f3c": 24628,
    "dc0bb58d": 24629, "d4d3a89b": 24630, "4d89f78f": 24631, "a55302f4": 24632, "b4cf97e6": 24633, "8e704061": 24634, "e8a3d588": 24636, "6be7d65c": 24637,
    "4628861f": 24638, "ffc5eb95": 24639, "c6613cf0": 24640, "04b375ef": 24641, "8d1598e2": 24642, "5f3ed2a7": 24643, "199feb2a": 24644, "bf024c2b": 24645,
    "0db575ce": 24646, "95dd4c43": 24647, "76de6192": 24648, "74fc5280": 24649, "25bf7b13": 24650, "fc22da6a": 24651, "ff20c280": 24652, "e298ea8d": 24653,
    "15f05d65": 24654, "ac1eaee1": 24655, "94034cc4": 24656, "25785cea": 24657, "aced9489": 24659, "64a01d65": 24660, "a2e67a2a": 24662, "9202d864": 24663,
    "253b7d03": 24664, "19218e94": 24665, "dea791b9": 24666, "94b797f1": 24667, "76d884a3": 24668, "1e68b569": 24669, "1be9bc48": 24670, "6540e417": 24671,
    "dc5f1faa": 24672, "97d09732": 24673, "308141b5": 24674, "1f20b463": 24675, "0c3abad2": 24676, "f37b0507": 24677, "de4d7a53": 24678, "b6f5e08a": 24679,
    "8be67342": 24680, "cc40d018": 24681, "15a2296c": 24682, "f93d8b9e": 24683, "562dba40": 24684, "e9143cca": 24685, "87a3b664": 24686, "ef5aa225": 24687,
    "1e44d01f": 24688, "dcdf3816": 24689, "35975a8d": 24690, "1004980a": 24691, "b200f5c6": 24692, "1460af28": 24693, "dd2d6329": 24694, "1d7cccbc": 24695,
    "3591f252": 24696, "ea2ad3ec": 24697, "d5c6dc0d": 24698, "23c5d92e": 24699, "6011a391": 24700, "62e34ba6": 24701, "43ddd686": 24702, "2631f998": 24703,
    "729c4ea2": 24704, "ce0dd63d": 24705, "b37dbad1": 24706, "c78bb32a": 24707, "f66be740": 24708, "f8be9b61": 24709, "5cec22ff": 24710, "1296c04d": 24711,
    "0e07c2c7": 24712, "1f95bb52": 24713, "f5e731f7": 24714, "8afd0fcc": 24715, "505faf38": 24716, "356a8c24": 24717, "58acf769": 24718, "c8e5a03e": 24719,
    "10230d8a": 24720, "c7c5d8a1": 24721, "38f924f1": 24722, "e295b7fe": 24723, "2305c572": 24724, "7f3fcede": 24725, "47fc4394": 24726, "62893e8c": 24727,
    "057f0a04": 24728, "0a8671e9": 24729, "6d39c952": 24730, "2ddc2343": 24731, "6ff8f69c": 24732, "57598a15": 24733, "c7c900f6": 24734, "29c5333a": 24735,
    "d8d78abb": 24736, "b6b3e8c2": 24737, "14203c2b": 24738, "b731061d": 24739, "9e92fbd3": 24740, "e52c8fb4": 24741, "0984509c": 24742, "9f7b7792": 24743,
    "6351ff9f": 24745, "f9d87ac8": 24746, "0bdb1574": 24747, "3a7b524b": 24748, "b408dcbe": 24749, "492a7612": 24750, "ae33854b": 24751, "06294771": 24752,
    "fedcf09f": 24753, "b2358dc0": 24754, "2d0fcd57": 24755, "35eb6eea": 24756, "7334eb1f": 24757, "977f1edd": 24758, "ef7e1f71": 24759, "04d8a4d5": 24760,
    "6b51608e": 24761, "4e5a194a": 24762, "0c2e0fd2": 24763, "1101df86": 24764, "3f07c582": 24765, "967cf33b": 24766, "05d9de56": 24767, "75c3573f": 24768,
    "51d01da0": 24769, "c0a9d873": 24770, "6f72bf1b": 24771, "05df68b5": 24772, "f8d69283": 24773, "70916f0c": 24774, "8faf2f30": 24775, "e8eee7ac": 24776,
    "945b00cf": 24777, "2f5e423c": 24778, "b5100d3e": 24779, "dfbed559": 24780, "f68e991e": 24781, "aecd0ec2": 24783, "4301ed92": 24784, "e8ebf2cb": 24785,
    "ac2c9053": 24786, "a096aaf3": 24787, "a7a845de": 24788, "9b0bc943": 24789, "2f4cf3f0": 24790, "6994760f": 24791, "0fce8bdd": 24792, "d47a0bd0": 24793,
    "79b63521": 24794, "5211daad": 24795, "4915e357": 24796, "9e20d6d4": 24797, "babb75b3": 24798, "efbb7b64": 24799, "46a4c1f9": 24800, "6dd3f388": 24801,
    "ed48e70c": 24802, "82a4faef": 24803, "32968be6": 24804, "9140a139": 24805, "b3192896": 24806, "17225e2a": 24807, "f9e6f74b": 24808, "c36c2007": 24809,
    "a4d4b64d": 24810, "039e04a8": 24811, "4bb3f2e0": 24812, "a1dae12c": 24813, "0f03a911": 24814, "242dcd5a": 24815, "f0191b6f": 24816, "989402bf": 24817,
    "cc7eecc4": 24818, "ded0dc70": 24819, "17320bbb": 24821, "8011f887": 24822, "5354de96": 24823, "d189beb2": 24825, "dc96df0a": 24826, "5d6869f9": 24827,
    "45ca09ae": 24828, "48f66294": 24829, "7ad56688": 24830, "4ba1ecad": 24831, "186a0cea": 24832, "71fdf0dc": 24833, "ccd37053": 24835, "a76bb2a7": 24836,
    "8436cdcf": 24837, "41094fc1": 24838, "45a1db0b": 24839, "e5d06740": 24840, "f8836cf0": 24841, "5a533ce1": 24842, "1903dbc8": 24843, "fe9ba693": 24844,
    "a4d84c64": 24845, "8235c67b": 24846, "0b8ede27": 24847, "da321418": 24848, "4d785d38": 24849, "fa024d32": 24850, "4c962699": 24851, "db55eee5": 24852,
    "46c54c7b": 24853, "ed3d3059": 24854, "1c6aeced": 24855, "8ecb88eb": 24856, "4cd43824": 24857, "e44de8a5": 24858, "90fb019e": 24859, "f5782504": 24860,
    "028231e9": 24861, "1caa2caa": 24862, "e6c4c1e0": 24863, "65c6d9bd": 24864, "99f3fc5d": 24865, "4fd55473": 24866, "33783f5f": 24868, "7670baf5": 24869,
    "98985f67": 24870, "0f1bba12": 24871, "6debace2": 24872, "abeadbb1": 24873, "f919a702": 24874, "a2f8dbd2": 24875, "1a202128": 24876, "1027fd5a": 24877,
    "8742d7d5": 24878, "00681e93": 24879, "f0554996": 24880, "64fcc177": 24881, "cfedae8f": 24882, "8e2e22b8": 24883, "3047e73d": 24884, "2984725b": 24885,
    "b5bb8280": 24886, "281ea9b6": 24887, "f1072aa1": 24888, "099c2a62": 24889, "a525cc23": 24890, "f44c08bb": 24891, "442db947": 24892, "fe253441": 24893,
    "d8258d7f": 24894, "4a0b044b": 24895, "15aa8c67": 24896, "4eb8fba0": 24897, "e5298b3a": 24898, "468d4ea1": 24899, "15e30f84": 24900, "9d07096e": 24901,
    "cac92960": 24902, "3724d3c7": 24903, "5e91046d": 24904, "d33c6092": 24906, "0162421d": 24907, "768d46c5": 24908, "b819cdf9": 24909, "095a30bf": 24910,
    "8021a59a": 24911, "b78017b7": 24912, "65807def": 24913, "246230a4": 24914, "5b5eb05e": 24915, "dba9a25d": 24916, "ba765a1a": 24917, "c2bd77a8": 24918,
    "a703d3ba": 24919, "2ea30506": 24920, "7b52aa2c": 24921, "8edd5f30": 24922, "da6aaa83": 24923, "c3de16ff": 24924, "f205c470": 24925, "86bd7b24": 24926,
    "5e1c29cb": 24927, "207357be": 24928, "c321b8a2": 24929, "97a45374": 24930, "a8c5551f": 24931, "677e06f3": 24932, "7c89c942": 24933, "566fd54a": 24934,
    "459443c0": 24935, "c00c65c7": 24936, "6c3bb990": 24937, "f998a3d1": 24938, "4773484a": 24939, "b6d77672": 24940, "160deb62": 24941, "26b2be2c": 24942,
    "3b776abe": 24943, "216eaec8": 24944, "7b27ad6e": 24945, "eeb03282": 24946, "55a993ac": 24947, "61c795f3": 24948, "a356608f": 24949, "c5837516": 24950,
    "ff7dd719": 24951, "391312a4": 24952, "56d994b1": 24953, "76302ce0": 24954, "af7cec22": 24955, "46ddf621": 24956, "b35b2de6": 24957, "408d217e": 24958,
    "f9f9449c": 24959, "2a97c566": 24960, "2bd9c3ee": 24961, "66497edb": 24962, "02360e97": 24963, "64ba2ca9": 24964, "40c0f033": 24965, "a9c95be4": 24966,
    "6653c69f": 24967, "fb013773": 24968, "c84dcb1a": 24969, "6a6c3e25": 24970, "3dcc33cd": 24971, "99d67037": 24972, "57de79af": 24973, "5c8513e4": 24974,
    "8454e0da": 24975, "b100c109": 24976, "8a8884ad": 24977, "bb4f8923": 24978, "8b3b56f2": 24979, "f15f792b": 24980, "e0e1025a": 24981, "ac3ec3cf": 24982,
    "0686ae64": 24983, "1cfa3fdc": 24984, "e369f71b": 24985, "d5ea1287": 24986, "41548faa": 24987, "44738d46": 24988, "c44c2b86": 24989, "a7d64ffa": 24990,
    "b4132f7a": 24991, "aeb1e2cd": 24992, "c2ac5c57": 24993, "b98e3e9f": 24994, "0e8515e9": 24995, "9d7f3002": 24996, "7e2f481c": 24997, "8af31679": 24998,
    "8e048679": 24999, "3a0ca080": 25000, "dc0051b4": 25001, "cf39fc69": 25002, "561aa87c": 25003, "d53fe918": 25004, "a21a1c91": 25005, "e93adb15": 25006,
    "3d558471": 25007, "64c2042a": 25008, "72730bee": 25009, "251c0f1e": 25010, "c51fba82": 25011, "0f8e8798": 25012, "062f0ec7": 25013, "8847e99b": 25014,
    "fe8f9b56": 25015, "4fcdf99c": 25016, "b78fea45": 25017, "c6c04266": 25018, "3f0c676e": 25019, "09ccb576": 25020, "ac233bc6": 25021, "c4f4a0a8": 25022,
    "2923325e": 25023, "78cb7b35": 25024, "134ba19f": 25025, "0c6c0557": 25026, "2e4cbcbe": 25027, "fbc66e6a": 25028, "0e4acc72": 25029, "74a25dc9": 25030,
    "da11fc0c": 25031, "9513ff0b": 25032, "d197654a": 25033, "17637afb": 25034, "f46a8c7a": 25035, "5d03e703": 25036, "9c00574c": 25037, "acb3d94e": 25038,
    "fde86c86": 25039, "4ad41e04": 25040, "97246d11": 25041, "d10e89a0": 25042, "a0f8874d": 25043, "fbc3e2d6": 25044, "aaa8b799": 25045, "9a31ea51": 25046,
    "21033dfb": 25047, "8f919e87": 25048, "b46ba2a5": 25049, "6c5a4949": 25050, "b92c0de0": 25051, "2c6d7b53": 25052, "f4b224b1": 25053, "425eada4": 25054,
    "655661db": 25055, "85d41d55": 25056, "ab9a1d95": 25057, "ca0571c5": 25058, "580036c9": 25059, "eee3bb79": 25060, "3deaa889": 25061, "16fd0be6": 25062,
    "a58f2353": 25063, "58f15325": 25064, "2b861f67": 25065, "345cc1b6": 25066, "4cb2f9dd": 25067, "335980bd": 25068, "a35d1ffe": 25069, "446f765e": 25070,
    "44a5f8f5": 25071, "b70d28fd": 25072, "312f5023": 25073, "8a749678": 25074, "b94d05ff": 25075, "5fef3afc": 25076, "4b9d6882": 25077, "71acdfa9": 25078,
    "997cb92d": 25079, "c667f85b": 25080, "4f5e0858": 25081, "2ca30f24": 25082, "c664b07d": 25083, "8d86ff40": 25084, "c444ed67": 25085, "8f3131d7": 25086,
    "efb10e8c": 25087, "4e18aa8d": 25088, "8fc7ce25": 25089, "6cb9b261": 25090, "1962faf0": 25091, "601c79d9": 25092, "2d828863": 25093, "e4cbdc2e": 25094,
    "075db0a1": 25095, "0324ecc0": 25096, "ba61dd77": 25097, "372197ff": 25098, "1c6bb516": 25099, "32adeb98": 25100, "af2425d0": 25101, "29f33585": 25102,
    "faf1f1dd": 25103, "14cb466c": 25104, "f625c8dd": 25105, "74b546c8": 25106, "af948f98": 25107, "a13406ab": 25108, "4c0c2bba": 25109, "b6b9af93": 25110,
    "4ab7663d": 25111, "5d13fa00": 25112, "6ea2fa76": 25113, "bdc5f2d9": 25114, "1f3161db": 25115, "0872b209": 25116, "53638e43": 25117, "447e0b03": 25118,
    "d4113e58": 25119, "ce65dd8d": 25120, "b4e83dcc": 25121, "32a303be": 25122, "b006e573": 25123, "4556f735": 25124, "c99b1791": 25125, "614666b3": 25126,
    "a54057ee": 25127, "24d9734c": 25128, "69832c50": 25129, "eff6a39c": 25130, "250caf17": 25131, "db94ca03": 25132, "7fd123db": 25133, "0c49d714": 25134,
    "969ac410": 25135, "6bad0518": 25136, "8c5fb5a8": 25137, "e0fe4469": 25138, "9d3ac1e9": 25139, "4abe3ea5": 25140, "99361fea": 25141, "feb046e7": 25142,
    "814a25de": 25143, "06837e0d": 25144, "fad92851": 25145, "1366c6e8": 25146, "6f34be7c": 25147, "6d244fa8": 25148, "79c9de42": 25149, "2a416e84": 25150,
    "5924c94b": 25151, "18be6004": 25152, "6d8faa07": 25153, "6f83ca9e": 25154, "583119e5": 25155, "32114f70": 25156, "4c9c7149": 25157, "020756fc": 25158,
    "e3054631": 25159, "15ab14a7": 25160, "2c4fa40a": 25161, "916275a4": 25162, "b802e6a2": 25163, "25cff370": 25164, "76d7ddd4": 25165, "51d0bb02": 25166,
    "8b442084": 25167, "2a50e6dd": 25168, "bb361424": 25169, "f59ce9f2": 25170, "90d9eafb": 25171, "1996e131": 25172, "af8c315f": 25173, "c922a2d3": 25174,
    "757facf3": 25175, "4f12852e": 25176, "443076c1": 25177, "9971567e": 25178, "c739d16b": 25179, "d27d4eab": 25180, "ed9ac037": 25181, "0ef85df2": 25182,
    "9b80c82e": 25183, "afff2897": 25184, "39982b0c": 25185, "e0f861f2": 25186, "85c99674": 25187, "33a955dd": 25188, "80e0034c": 25189, "1573598e": 25191,
    "c0eb1e49": 25192, "91fc6c28": 25193, "f8964cb3": 25194, "7459035e": 25195, "c6c4fd44": 25196, "73c82263": 25197, "05878c06": 25198, "ef723078": 25199,
    "ffaeb700": 25200, "ef2fa63a": 25201, "db3d316b": 25203, "4b47ce69": 25204, "07a6412f": 25205, "97d2c902": 25206, "998cea22": 25207, "463a4145": 25209,
    "a0391fd0": 25210, "4a623957": 25211, "271a168e": 25212, "30fad3df": 25213, "3908a1d8": 25214, "f7c5a9e8": 25215, "dfca13e6": 25216, "4c5fa4a2": 25217,
    "eea663e4": 25218, "0ba408b5": 25219, "c7d13b7e": 25220, "b52245c7": 25221, "953b21e0": 25222, "f716a337": 25223, "85d7c497": 25225, "8d7e601a": 25226,
    "a9dfcc65": 25227, "8d914461": 25228, "8bed833c": 25229, "8de36b79": 25230, "923660b8": 25231, "14d03229": 25232, "643c774e": 25233, "1a3dc564": 25234,
    "aae7b870": 25235, "9e0035f2": 25236, "900c75f4": 25237, "703326cd": 25238, "0c0e3a41": 25239, "ae00baa8": 25240, "2aa6dbcb": 25241, "f12733c6": 25242,
    "343fea46": 25243, "38ab3e57": 25244, "1416033c": 25245, "607e3d61": 25246, "b69ec3ac": 25247, "b49348f3": 25248, "4852ddd1": 25249, "5e2a42d2": 25250,
    "c4ccb153": 25251, "9140886e": 25252, "00bfdfb4": 25253, "2ffb058d": 25254, "893e4fee": 25255, "549a8748": 25256, "1ceaf54e": 25257, "d5521b9f": 25258,
    "7fb39aea": 25260, "418a73a5": 25261, "568b81d8": 25262, "8260155b": 25263, "4384a85f": 25264, "d9638a01": 25265, "aa8671ae": 25266, "bbf8fdc7": 25267,
    "10e6954f": 25268, "89e8038b": 25269, "4dfd472e": 25270, "e1119354": 25271, "b12e59d7": 25272, "a8d9aa85": 25273, "d313bd27": 25274, "ce073149": 25275,
    "c91c2cf9": 25276, "f8d28b19": 25277, "1b067e24": 25278, "07f64693": 25279, "4d8b01a6": 25280, "b10e667f": 25281, "807e3145": 25282, "1cb4b3d6": 25283,
    "652dd325": 25284, "2babeac1": 25285, "07f24fae": 25286, "f046c759": 25287, "86ff3a7d": 25288, "0af8ea84": 25289, "67b11bad": 25290, "9d1cc9c8": 25291,
    "cc3e2267": 25292, "8e4392f7": 25293, "7092c984": 25294, "7c38161c": 25295, "8bea2497": 25296, "73d4a3d6": 25297, "f9c9081d": 25298, "d40698fd": 25299,
    "f98c215f": 25300, "563f3ccd": 25301, "afd0eb59": 25302, "580f91a4": 25303, "b4e3d53b": 25304, "bd99dd39": 25305, "8e0fae85": 25306, "43275f10": 25307,
    "ac8b36b5": 25308, "557c9536": 25309, "ba7fd54d": 25310, "929db05d": 25311, "d2460f85": 25312, "7770c080": 25313, "cefcd6b4": 25314, "6bf1a8b3": 25315,
    "de604899": 25316, "d89bba97": 25317, "338f61b0": 25318, "5c0c26bf": 25319, "a0a7b27e": 25320, "f614f532": 25321, "0ceb7f8b": 25322, "8161fd11": 25323,
    "dcfe231e": 25324, "5114f6f9": 25325, "8cf56d8b": 25326, "5d770393": 25327, "842e9a28": 25328, "26f67ad5": 25329, "82770e1c": 25330, "204ea9ee": 25332,
    "0e62554a": 25333, "e92d21ac": 25334, "80253ad8": 25335, "3711742a": 25336, "134831f0": 25337, "6752e82e": 25338, "ae1c5f83": 25339, "f82c7e46": 25340,
    "e7eba181": 25341, "46474cc7": 25342, "4db183bb": 25343, "fac8deae": 25344, "424728b2": 25345, "722f61a8": 25346, "9518c922": 25347, "bdc4225a": 25348,
    "bb055353": 25349, "ab85af25": 25350, "0fd7a8dc": 25351, "8204a7e1": 25352, "e393df63": 25353, "07813ebb": 25354, "6d4a4f40": 25355, "9ef08693": 25356,
    "6496cb61": 25357, "e3103d92": 25358, "7babd30d": 25359, "bf568cd0": 25360, "bfb91ade": 25361, "e22be2cc": 25362, "0ce00bf5": 25363, "c7508054": 25364,
    "b48b7da3": 25365, "888b8768": 25366, "c901e651": 25367, "dda74342": 25368, "5fa09071": 25369, "50e1f157": 25370, "559ae83a": 25371, "fe639283": 25372,
    "6decd031": 25373, "3ac8ab44": 25375, "1663b9d7": 25376, "7f7e7b55": 25377, "169b2562": 25378, "54ed2d43": 25379, "7adce05d": 25380, "17c44882": 25381,
    "a938f841": 25382, "ec510585": 25383, "5da669c2": 25384, "9478e3b0": 25385, "391fdba5": 25386, "e4fce6f9": 25387, "687c98b7": 25388, "6ae617a9": 25389,
    "87c65dca": 25390, "ad7cfce8": 25391, "e24257c7": 25392, "1514a3ef": 25393, "dcc64ba2": 25394, "e4f376a0": 25395, "69a34177": 25396, "bf596bad": 25397,
    "2f1ce74d": 25398, "9a7559d2": 25399, "8a90af61": 25400, "1315a67f": 25401, "a1a90927": 25402, "6361bae8": 25403, "bc2b689c": 25404, "d4590ded": 25405,
    "4ca442ca": 25406, "56cdf2a6": 25407, "763bdc12": 25408, "a85d730b": 25409, "a895b6ea": 25410, "9bf53f8f": 25411, "4dfabdeb": 25412, "2ff1bd7f": 25413,
    "8c15970b": 25414, "2b066d81": 25415, "231f3a1a": 25416, "bb558685": 25417, "ed6416ab": 25418, "9fd80dd0": 25419, "b2590f3a": 25420, "53f4a64e": 25421,
    "d0e3a9da": 25422, "de56873b": 25423, "6efff89a": 25424, "1caff66d": 25425, "24c863f0": 25426, "fd3c20a5": 25427, "6295badb": 25428, "e980b778": 25429,
    "35a696f6": 25430, "84169d47": 25431, "06674332": 25432, "7b317f65": 25433, "f4bd98b9": 25434, "154a9e49": 25435, "ba9a2eca": 25436, "13cfddfc": 25437,
    "5a68a0c3": 25438, "162c4059": 25439, "c71883db": 25440, "a9147b86": 25441, "80d20c3f": 25442, "d1b85e69": 25443, "fe67f9cf": 25444, "d3de4bff": 25445,
    "cd81d3a2": 25446, "95f046b7": 25447, "762d324a": 25448, "58fe4123": 25449, "31d745f0": 25450, "802e4896": 25451, "64d3ce87": 25452, "f4a72cee": 25453,
    "51ae8e6e": 25454, "ef4c90ae": 25455, "8160fb57": 25456, "190328f2": 25457, "450c2724": 25458, "ea80c9d4": 25459, "640c4f70": 25460, "3b63388e": 25461,
    "f0927975": 25462, "5110c6d7": 25463, "7e241725": 25464, "2d735362": 25465, "98d900a5": 25466, "5009389d": 25467, "ac2acdab": 25468, "d5bc08f4": 25469,
    "a0061df3": 25470, "4e6743a0": 25471, "779f5b67": 25472, "30cb213e": 25473, "e993e348": 25474, "ad208652": 25475, "3b024392": 25476, "e1835059": 25477,
    "57cb31df": 25478, "ce6adbc7": 25479, "98caaeb9": 25480, "600835d7": 25481, "b79417a2": 25482, "fc594ae3": 25483, "cb36da4c": 25484, "0609d65f": 25485,
    "f2cecfe0": 25486, "7874cc20": 25487, "20000d69": 25490, "b568188d": 25491, "7aa30df9": 25492, "b1ec120c": 25493, "0f6344bd": 25494, "f695472e": 25495,
    "9d6f63f4": 25496, "5456a641": 25497, "2da16669": 25498, "7b3eb380": 25499, "3aaa5349": 25500, "c1f344e6": 25501, "d6b520ea": 25503, "bab6cca9": 25504,
    "22f21f54": 25505, "f27ea714": 25506, "ee0e8f76": 25507, "269fe7f9": 25508, "4a1f9968": 25509, "e955baa7": 25510, "672a42db": 25511, "b2837905": 25512,
    "240214ee": 25513, "996f76a1": 25514, "a05569ea": 25515, "3e1b2966": 25516, "c7f125db": 25517, "dd82ba1a": 25518, "5cf50019": 25519, "2685af47": 25520,
    "eb84aff7": 25522, "8de97f0a": 25523, "9fb23d71": 25524, "640a244a": 25525, "5206eece": 25526, "c1cac008": 25527, "68f77a72": 25528, "0477c810": 25529,
    "f047dc4a": 25530, "053ff5f1": 25532, "e231e567": 25533, "9b5f584d": 25534, "dd7e1bfc": 25535, "b120471f": 25536, "d4df3dd8": 25537, "f028e19f": 25538,
    "ba37e40d": 25539, "def3b493": 25540, "02ace20d": 25541, "b5107de4": 25542, "edd8eb1f": 25543, "7f312ac2": 25544, "55162a10": 25545, "d604fc16": 25546,
    "e3fd933d": 25547, "86279ad2": 25548, "3041714d": 25549, "2e23e954": 25550, "2389b95b": 25551, "573e3b2c": 25552, "4875478a": 25553, "62ed5c7b": 25554,
    "f07b2c33": 25555, "bdc12792": 25556, "c3b6f338": 25557, "de1dd869": 25558, "449f1668": 25559, "ea555cbe": 25560, "5bd368a7": 25561, "a7d8a855": 25562,
    "3d6e15ec": 25563, "249c5e7f": 25564, "e8a4688f": 25565, "09072dfa": 25566, "3ef01b05": 25567, "ced0f5fe": 25568, "af5ad371": 25569, "5313e3f2": 25570,
    "181e9b3c": 25571, "c2b8c830": 25572, "4bf090f8": 25573, "6d636fdd": 25574, "57be4689": 25575, "62fc6fb0": 25576, "383beb6f": 25577, "cf375d96": 25578,
    "06fd5a73": 25579, "a30ccec6": 25580, "9e3e5fda": 25581, "b95462b0": 25582, "23e94380": 25583, "b1df9842": 25584, "4c079aea": 25585, "6d6c3aef": 25586,
    "fd6d1637": 25587, "6a59c8cd": 25588, "1112c2aa": 25589, "831f642c": 25590, "175927f9": 25591, "4db9b5bb": 25592, "fdf3e11d": 25593, "7b5ebb58": 25594,
    "fe2da6fd": 25595, "4eec9aa3": 25596, "8ec169b4": 25597, "863aad85": 25598, "f64b6e30": 25599, "102ff474": 25600, "ce1d2a8f": 25601, "977761bb": 25602,
    "40e232da": 25603, "95a7ab6e": 25604, "0e836151": 25605, "05db16e4": 25606, "8a9c13ad": 25607, "0985208f": 25608, "f1d28f66": 25609, "a755528d": 25610,
    "40aa9162": 25611, "27123aaa": 25612, "1b516b4f": 25613, "8d2411d0": 25614, "f50658e7": 25615, "a02e0a38": 25616, "66c0ec23": 25617, "1796a4e9": 25618,
    "d8aec74f": 25619, "790c1683": 25620, "c6a4badd": 25621, "4d94b891": 25622, "50651b80": 25623, "418162f3": 25624, "50d73e68": 25625, "c805c577": 25626,
    "dce34e6b": 25627, "4f4c39e1": 25629, "beb75b89": 25630, "b8a59dc8": 25631, "fcb66c29": 25632, "914bfaa1": 25633, "e8421184": 25634, "657d7997": 25635,
    "9c9bb547": 25636, "13aff1d1": 25637, "455cec3b": 25638, "87b05d0f": 25639, "40fb6cda": 25640, "72462a0b": 25641, "9f3784c5": 25642, "4ac36347": 25643,
    "706718a3": 25644, "f2f6f150": 25645, "16b9acfd": 25646, "06d53420": 25647, "08e00bf2": 25648, "b0ddf567": 25649, "437ee899": 25650, "d34ba476": 25651,
    "08795657": 25652, "3dbaeb23": 25653, "5f59502a": 25654, "165ced51": 25655, "bd329a1f": 25656, "9814be9d": 25657, "94e0ee49": 25658, "c7e9105c": 25659,
    "8b3f29f2": 25660, "26f877a2": 25661, "afb4f115": 25662, "d5c953a8": 25663, "27467f2c": 25664, "80d0ebc6": 25665, "afd67d99": 25666, "eb945476": 25667,
    "24e23a4b": 25668, "89b12333": 25669, "d0b93c7a": 25670, "eae71494": 25671, "480c8451": 25672, "e0abf3fd": 25673, "c8d9ac13": 25674, "a4303a49": 25675,
    "e7d0509b": 25676, "2984c8fa": 25677, "81d77c87": 25678, "7b13dd05": 25679, "bab0da59": 25680, "8dd53ebf": 25681, "3e0e9324": 25682, "d566f76e": 25683,
    "3a440aa4": 25684, "8e27b122": 25685, "7f3ccf00": 25686, "c0ea6a5c": 25687, "a4fd2c74": 25688, "e582556d": 25689, "d768631e": 25690, "d1634986": 25691,
    "83d50fa5": 25692, "46c50e81": 25693, "e68a67c1": 25694, "ec3543c5": 25695, "51d13aa8": 25696, "fcfda3e2": 25697, "aca92185": 25698, "b058a421": 25699,
    "91edb4ad": 25700, "505cdf38": 25701, "87ef7cc9": 25702, "1df983b2": 25703, "850b765c": 25705, "7d9ba185": 25706, "91aa5cfa": 25707, "8e130a39": 25708,
    "018e68d1": 25709, "17e0c6e4": 25710, "78f40965": 25711, "d555031c": 25712, "146149f5": 25713, "412b40b4": 25714, "68c75002": 25715, "00a1ff4b": 25716,
    "d71ca484": 25717, "1ef5ddff": 25718, "9cdaa826": 25719, "d42d0f49": 25720, "8adfb6d4": 25721, "90c98146": 25722, "c8fac5c5": 25723, "7d36a348": 25724,
    "d7123a62": 25725, "ec83c93f": 25726, "692b17fb": 25727, "6b67e378": 25728, "d52b8bfe": 25729, "59b22a26": 25730, "cba271fd": 25731, "9d058787": 25732,
    "578c579b": 25733, "1745ab2e": 25734, "74b2b9d5": 25735, "bbd38ecc": 25736, "5cf49ac4": 25737, "2202d0f8": 25738, "b902cef4": 25739, "486249f1": 25740,
    "1c28c203": 25741, "9f1ba00d": 25742, "b94ca442": 25743, "cfbb75ca": 25744, "cef54b2a": 25745, "5dd78965": 25746, "1bac2a3b": 25747, "8821210d": 25748,
    "8029e33b": 25749, "4a0fb5b6": 25750, "88d9b60a": 25751, "657953f9": 25752, "98301e93": 25753, "42dcff6f": 25754, "a26a29bf": 25755, "11792c08": 25756,
    "92affb0e": 25757, "24883d09": 25758, "7d9ba000": 25759, "6f3db14c": 25760, "d7f63b34": 25761, "3e8ca24c": 25762, "c50b5dab": 25763, "ad0341f8": 25764,
    "08c2d2db": 25765, "288fd220": 25766, "422dae87": 25767, "0aed1bef": 25768, "1bd46dc0": 25769, "012bc12a": 25770, "ff05ae97": 25771, "4b508133": 25772,
    "6d4b5644": 25773, "b86e8cb6": 25774, "ba08c6e4": 25775, "ab602556": 25776, "38ccd4c7": 25777, "daea33d2": 25778, "0756114c": 25779, "64634ae6": 25780,
    "e1053b7a": 25781, "a7342384": 25782, "ea59a632": 25783, "850e5704": 25784, "949d76bf": 25785, "f803cccc": 25786, "44249eeb": 25787, "943cfb5d": 25788,
    "af6542bc": 25789, "f7636154": 25790, "b155b09c": 25791, "4569dce1": 25792, "0330d5e5": 25793, "e8c03916": 25794, "4537d1a0": 25795, "9f444d94": 25796,
    "d0288f9c": 25797, "b49db893": 25798, "6b4ae3f4": 25799, "78d829d7": 25800, "a1da8274": 25801, "20d27020": 25802, "a0cc8fd3": 25803, "441648b4": 25804,
    "05519956": 25805, "8d56b682": 25806, "755cf5df": 25807, "3a05efbb": 25808, "ef243663": 25809, "f10714f7": 25810, "ed8aafa1": 25811, "c6aa9088": 25812,
    "4ebab234": 25814, "d02215a2": 25815, "c5cb5924": 25816, "37bbd749": 25817, "3304fd1d": 25818, "e1c1d8b7": 25819, "be58cfa0": 25820, "a448f578": 25821,
    "1e1ebcfa": 25822, "331f7810": 25823, "3f950074": 25824, "ef6c38de": 25825, "5aa432d1": 25826, "d04b1c10": 25827, "f98e199b": 25828, "067330a1": 25829,
    "3c8a1909": 25830, "7a6bdb69": 25831, "e588901b": 25832, "5e152a8f": 25833, "0eb0aaa9": 25834, "179016e2": 25835, "fb4aed84": 25836, "5903b338": 25837,
    "5f1ff813": 25838, "25099a0e": 25839, "66df700f": 25840, "80be2ff1": 25841, "46c5671d": 25842, "c031010f": 25843, "cc3a7bbd": 25844, "eb4dbf2d": 25845,
    "f62f2168": 25846, "9343f2cd": 25847, "20efd004": 25848, "fc1e9648": 25849, "7bae2bd3": 25850, "5aeb7637": 25852, "5599e897": 25853, "1b47f306": 25854,
    "90d472ce": 25855, "04876882": 25856, "6fffa412": 25857, "25d435b3": 25858, "794a8963": 25859, "efcaa879": 25860, "d9da4168": 25861, "74c2e4a8": 25862,
    "b68f5369": 25863, "5a430aa2": 25864, "55556c8c": 25867, "1bbcd60a": 25868, "1fbf80af": 25869, "f2fcd072": 25870, "069b4a6c": 25871, "e3b329f9": 25872,
    "a25e9b83": 25873, "994fca60": 25874, "0a360c68": 25875, "cc2f32bf": 25876, "de6979eb": 25877, "74ea0a9c": 25878, "f740620b": 25879, "a5072b51": 25880,
    "18ede4c4": 25881, "608d5112": 25882, "9e92abaa": 25883, "6ca888f1": 25884, "86b4f764": 25885, "835b1370": 25886, "4e463b5b": 25887, "2bc0f6fd": 25888,
    "54db3fe0": 25889, "a368cf73": 25890, "781d79a1": 25891, "caca7f18": 25892, "88e3690e": 25893, "9be73227": 25894, "444c8325": 25895, "ac0c4991": 25896,
    "6d71fe18": 25897, "196c9090": 25898, "ec65278f": 25899, "84e14ea9": 25900, "1a4aab78": 25901, "7c1eedde": 25902, "a2145056": 25903, "a3e29212": 25904,
    "a4974f5f": 25905, "7b6b3c2c": 25906, "a3d3c3d9": 25907, "e117797b": 25908, "be34575c": 25909, "db0db72c": 25910, "23b43f3d": 25911, "9206af0c": 25912,
    "d7899321": 25913, "3a423788": 25914, "816209c8": 25915, "f15031ff": 25916, "b69de4e8": 25917, "348b0fea": 25918, "60e6e449": 25919, "1c1e61d4": 25920,
    "bf6f1428": 25921, "bc7ad642": 25922, "bec9b455": 25923, "f59a898a": 25924, "77f5df8f": 25925, "099f5868": 25926, "3fa2a2cf": 25927, "bc9437bb": 25928,
    "bdd60822": 25929, "e45debb6": 25930, "9e31d1cd": 25931, "f4f3f9b4": 25932, "5e52dafc": 25933, "35890aef": 25934, "3d3e9445": 25935, "baa245b4": 25936,
    "f127d62e": 25937, "2881554b": 25938, "d627f6a5": 25939, "d943440a": 25940, "18a71d4a": 25941, "1db191b9": 25942, "9e73909d": 25943, "6730f68b": 25944,
    "021c19f7": 25945, "e032c7c7": 25946, "d749f2d3": 25947, "2b4b2e2b": 25948, "ff243730": 25949, "d440b205": 25950, "66bd2c41": 25951, "0c86eb98": 25952,
    "b051c330": 25953, "2a9a4fd2": 25954, "0ba0d706": 25955, "4a606a51": 25956, "13f9513f": 25957, "487bf5e7": 25958, "3c897792": 25959, "9a1db257": 25960,
    "00f109e8": 25961, "3c7dde68": 25962, "5af73d5b": 25963, "e67deaf6": 25964, "d23affdc": 25965, "740a612e": 25966, "62e67a71": 25967, "f1a70a5c": 25968,
    "fb29236a": 25969, "c48435da": 25970, "7eff10e6": 25971, "f95a9b46": 25972, "7a8c3bfb": 25973, "f61422db": 25974, "3b6c3e3e": 25975, "138b9dcb": 25976,
    "95f76f25": 25977, "b90b409d": 25978, "e2e19587": 25979, "96854b0d": 25980, "fcde9c7d": 25981, "7a56d118": 25982, "91da8dac": 25983, "ada1c17f": 25984,
    "e02995b3": 25985, "94ee4461": 25986, "3f0464f2": 25987, "f7676362": 25988, "0cfe731b": 25989, "34bc5c46": 25990, "1448e724": 25991, "6ea2d610": 25992,
    "ebe1bc36": 25993, "5b3d7db6": 25995, "7a06e026": 25996, "8997d325": 25997, "54e62f43": 25998, "6258f072": 25999, "dc2c8263": 26000, "445e0b5e": 26001,
    "aa256584": 26002, "81cd3589": 26004, "4e10e851": 26005, "72c326c4": 26006, "e3f56bc6": 26007, "e2b3a81a": 26008, "63846d13": 26009, "facf41a1": 26010,
    "a4378807": 26011, "fd34d2c5": 26012, "5f958bea": 26013, "82302cb9": 26014, "8bec43f0": 26015, "24074cbc": 26016, "e0dfa6d2": 26017, "e192003b": 26018,
    "2a883f38": 26019, "63e6757c": 26020, "9a7b4a0c": 26021, "e975cc6d": 26022, "38245ae0": 26023, "671924a6": 26024, "26dcc0cf": 26025, "ab4a59e3": 26026,
    "ca060353": 26027, "80600b69": 26028, "93fcddc1": 26029, "2d79c6a1": 26030, "0ad27d8c": 26031, "995c223c": 26032, "346afedd": 26033, "6d1e8411": 26034,
    "c6d09975": 26036, "789d66b9": 26037, "a741a500": 26038, "43a9a171": 26039, "153259a1": 26040, "515abd7a": 26041, "414101bc": 26042, "0cb0a822": 26043,
    "b9fc3115": 26044, "16c78858": 26045, "c3f2cb1d": 26046, "94ce518d": 26047, "ba6682af": 26048, "b088bdb8": 26049, "ff631bd4": 26051, "a07542f9": 26052,
    "10d62641": 26053, "47b47a35": 26054, "28c5c2c2": 26055, "5bb9120c": 26056, "2891a503": 26057, "865f2e7c": 26058, "76af6b24": 26059, "37dad959": 26060,
    "10b9a7d2": 26061, "9892f534": 26062, "5c523134": 26063, "eb383782": 26064, "509294a1": 26065, "87d10e77": 26066, "d318587e": 26067, "c5aa191f": 26068,
    "b565da84": 26069, "db5bc58d": 26070, "503460db": 26071, "defa6be0": 26072, "b6b3deb3": 26073, "9eb5820f": 26074, "b9c94985": 26075, "c2dd199e": 26077,
    "1c7cd640": 26078, "17940a98": 26079, "729fab10": 26080, "ab6c40f6": 26081, "bcec08d7": 26082, "81c7ec6a": 26083, "5a08355f": 26084, "7624b4e4": 26085,
    "313decb4": 26086, "793bbbcc": 26087, "f34d669a": 26088, "df12df48": 26089, "f1b9c788": 26090, "79c940e6": 26091, "bd663b13": 26092, "aa4f8c3b": 26093,
    "73b11eb0": 26094, "5918f986": 26095, "7fb8c75f": 26097, "1e4c85c8": 26098, "26059c92": 26099, "82330d15": 26100, "f1702e17": 26101, "56db851f": 26102,
    "d5b963ba": 26103, "65c9cbeb": 26104, "68862d93": 26105, "4b7f08c2": 26106, "f8107900": 26107, "26f95f80": 26108, "36b7d7e0": 26109, "2eb14ffd": 26110,
    "56c63586": 26111, "f2eb0826": 26112, "48709b9d": 26113, "18049f3c": 26114, "937cbb46": 26115, "f09fe5b5": 26116, "914c80f5": 26117, "217845dc": 26118,
    "b72b2127": 26119, "62594db1": 26120, "bbedbd91": 26121, "bfe4594f": 26122, "6130e1e3": 26123, "760ddc26": 26124, "b3dee9c3": 26125, "f0231818": 26126,
    "40e93e41": 26127, "6fd41dc9": 26128, "267546bd": 26129, "a254d7fd": 26130, "ca4a624d": 26131, "889422bd": 26132, "10bd360b": 26133, "dbd41af9": 26134,
    "37aef30c": 26135, "d782ffb3": 26136, "b77ec254": 26137, "55a21e61": 26138, "ba6a964f": 26139, "3867c691": 26140, "f9250be8": 26141, "3432991f": 26142,
    "356db8dc": 26143, "080481d3": 26144, "974cfb7f": 26145, "edad7c5e": 26147, "aae7a9e8": 26148, "6d7f2595": 26149, "2f6de205": 26150, "7c115e07": 26151,
    "76d7c5d5": 26152, "add00cb0": 26153, "a8d3d479": 26154, "0ca53b72": 26155, "1213841d": 26156, "a26cb530": 26157, "c3bd9fe4": 26158, "e55cc110": 26159,
    "5714b2cb": 26160, "9fc79a98": 26161, "6765ef13": 26162, "ae44c03b": 26163, "9f5d694a": 26164, "71749b45": 26165, "af71eb2c": 26166, "4c89c07e": 26167,
    "fd9bbad3": 26168, "905cf5fe": 26169, "21037d8f": 26170, "869944e5": 26171, "5ecef8b7": 26172, "9a9c2c38": 26173, "f6acca51": 26174, "2668d7e6": 26175,
    "0a3ba1b3": 26176, "a8bd66f8": 26177, "238a4e90": 26178, "cb545ea9": 26179, "f35d5b65": 26180, "d44b1175": 26181, "06db0285": 26182, "92e0feea": 26183,
    "620df716": 26184, "57b48b5c": 26185, "ee0c2731": 26186, "5ff0a8a3": 26187, "dd62d6cd": 26188, "bd8a1d10": 26189, "60228fe2": 26190, "0d5f2b85": 26191,
    "ab0eeb11": 26192, "8be95ae1": 26193, "c6a38f90": 26194, "ceec78b8": 26195, "539bc5a9": 26196, "8f4aa515": 26197, "e9ff32f0": 26198, "5ee28108": 26199,
    "ffc54575": 26200, "416bd1bd": 26201, "5ce2e033": 26202, "3e8adf5a": 26203, "3c37ceba": 26204, "74052d7a": 26205, "46b79629": 26206, "3ead4ba3": 26207,
    "ba20f369": 26208, "b29e4b6f": 26209, "8c23c6db": 26211, "d2c8ea0d": 26212, "61bd8b1a": 26213, "0e2e8036": 26214, "82ab310c": 26215, "5d6fc1a0": 26216,
    "e65db4f8": 26217, "a9a7a7d1": 26218, "67e942d3": 26219, "cde93f73": 26220, "dab42905": 26221, "ce023c31": 26222, "012d0861": 26223, "3bb0554f": 26224,
    "4a1ca15c": 26225, "7d3a74ed": 26226, "fb1b3561": 26227, "20d9362c": 26228, "6d015873": 26229, "02b85390": 26230, "4b497c01": 26231, "b53b1745": 26232,
    "60b7b8ee": 26233, "b36639d0": 26234, "e9733cbb": 26235, "85f12c72": 26236, "00fd47ef": 26237, "104866ea": 26238, "f6277d94": 26239, "939ae2b5": 26240,
    "02688bcf": 26241, "701363ee": 26242, "e728f63d": 26243, "3d7f5944": 26244, "dcf01b24": 26245, "c371c52a": 26246, "43a58fdc": 26247, "53ed81f4": 26248,
    "ff4b940d": 26249, "6ea7ccff": 26250, "dc278f72": 26251, "e9a544b3": 26252, "9d3f6b18": 26253, "8bdde4bb": 26254, "c7630826": 26255, "a9de38c6": 26256,
    "23521de2": 26257, "ada2f579": 26258, "31fe6a61": 26259, "d3bed9dd": 26260, "0d499ec9": 26261, "b9b8f78f": 26262, "18dfe4fe": 26263, "d4dca44b": 26264,
    "e53820ba": 26265, "99e8b5f0": 26266, "340f428e": 26267, "2535e890": 26268, "bd8b9a1f": 26269, "38da09c9": 26270, "7c29f1c5": 26271, "813194b2": 26272,
    "85ec06e5": 26273, "10fe122d": 26274, "8a07bb48": 26275, "8cd63dc0": 26276, "055b672b": 26277, "e1a290d9": 26278, "3bcff78b": 26279, "b6c58ed2": 26280,
    "83d3def2": 26281, "db86843d": 26282, "13ede5a6": 26283, "45f1d9ce": 26284, "a3fbdfab": 26285, "e5e85dba": 26286, "b792d6b9": 26287, "b37d64d7": 26288,
    "947b3fe8": 26289, "a14c4dc0": 26290, "87a5f266": 26291, "4298d146": 26292, "906efedd": 26293, "9e3c0c12": 26294, "26f352a3": 26295, "3eb6daff": 26296,
    "cfcba8c1": 26297, "bb3cbcee": 26298, "756f6df6": 26299, "fe4c7e60": 26300, "f5e31d0a": 26301, "09cd5c68": 26302, "cca9c4f1": 26303, "5cdbbc0e": 26304,
    "fde33bff": 26305, "f17fd52e": 26306, "c366aee0": 26308, "bc8afddc": 26309, "b68fb65e": 26310, "a199ba14": 26311, "ea32cada": 26312, "0d2cf4ee": 26313,
    "0b425a58": 26314, "e7210b11": 26315, "81ac5390": 26316, "3ecb66dd": 26317, "e442ba68": 26318, "80af7fc0": 26319, "30406b2b": 26320, "4edc8a00": 26321,
    "9904a23c": 26322, "446ad4eb": 26324, "716317a1": 26325, "b6841fe3": 26326, "a3778422": 26327, "55f9b94e": 26328, "c0baaf8d": 26329, "867f046e": 26330,
    "e171fe22": 26331, "2473ee4b": 26332, "f94d9ecb": 26333, "44e39d64": 26334, "25f2edce": 26335, "91d33e95": 26336, "2d73834f": 26337, "ad9ebcc8": 26338,
    "c2083974": 26339, "f4334f34": 26340, "68275a1a": 26341, "d77826ef": 26342, "d31f0136": 26343, "88d37d7f": 26344, "1f7e5493": 26345, "65afcbef": 26346,
    "b9e7d071": 26347, "d9094a15": 26348, "a2fb1638": 26349, "cf09ac2e": 26350, "6fa70e60": 26351, "457cc3c5": 26352, "589c82d7": 26353, "c69ed0c3": 26354,
    "d6ca1918": 26355, "fe98bc8d": 26356, "8a54d777": 26357, "425656e7": 26358, "419ef3c7": 26359, "e5d40299": 26360, "ad015416": 26361, "5b3f667c": 26362,
    "a4613d3b": 26363, "d60be816": 26364, "7499671f": 26365, "f24e227e": 26366, "f285d892": 26367, "df328642": 26368, "8dd60522": 26369, "f23bb239": 26370,
    "b0b8ac78": 26371, "9535e893": 26372, "ed53156b": 26373, "e62103a7": 26374, "698c87c8": 26375, "8f99f1da": 26376, "e65206a5": 26377, "84ac4b9d": 26378,
    "693ecacb": 26379, "55c7c1b6": 26380, "c4db3877": 26381, "3ca2ef78": 26382, "cd998a11": 26383, "64dc7be5": 26384, "ea11d228": 26385, "aab750ef": 26386,
    "8e1c3d18": 26387, "05bb3f5d": 26388, "1c0c017c": 26389, "fedfd151": 26390, "9387446a": 26391, "5f786e82": 26392, "2890fabc": 26393, "9de6afe3": 26394,
    "2e68c578": 26395, "2e6d98e8": 26396, "c8a2457c": 26398, "8d6b6320": 26400, "68e5726b": 26401, "277b8a60": 26402, "c0c6fc7a": 26403, "bf9af91e": 26404,
    "5492df08": 26405, "2c8ab682": 26406, "7afa937b": 26407, "890cd609": 26408, "3a1d358f": 26409, "c512fd86": 26410, "5eca95d5": 26411, "48f1ef58": 26412,
    "9aeaa315": 26413, "60530f4d": 26414, "720f3c5e": 26415, "7967cfd1": 26416, "472ca25f": 26417, "732ea641": 26418, "8226db6d": 26419, "17477f7f": 26420,
    "1f9e8b50": 26421, "ac6c2d4b": 26422, "a902a735": 26423, "799a0af0": 26424, "5b45efc6": 26425, "cf89d088": 26426, "b0f21ee6": 26427, "de7da19c": 26428,
    "0e1b5216": 26429, "e345d905": 26430, "525710a5": 26431, "45f90590": 26432, "cf1ec096": 26433, "0d48f51b": 26434, "f89dcd89": 26435, "16117ed9": 26436,
    "1f1f8640": 26437, "1f15e76d": 26438, "46e802c1": 26439, "cd2c4550": 26441, "93977de3": 26442, "fac38abc": 26443, "37771f48": 26444, "a040fdea": 26445,
    "3f219154": 26446, "a6a4eeeb": 26447, "ccde74b2": 26448, "5b5dd587": 26449, "7b497242": 26450, "41bade92": 26451, "0ee5759f": 26452, "06686eff": 26453,
    "520455ed": 26454, "299de028": 26455, "0e9b609e": 26456, "7489599a": 26459, "d2c5c32d": 26460, "8019bcc2": 26461, "af5e3aa3": 26462, "03b3e25a": 26463,
    "e656e77f": 26464, "215f4bba": 26465, "bca5f210": 26466, "9c1f3518": 26467, "3a677763": 26468, "339e9f34": 26469, "968a70fd": 26470, "ed003cd3": 26471,
    "ff912e92": 26472, "7db3948b": 26473, "c1647221": 26474, "1cb2e8f6": 26476, "9f868931": 26477, "4046bebf": 26478, "9f492d6b": 26479, "1a379e86": 26480,
    "34b9de61": 26481, "54bbeaed": 26482, "55af8981": 26483, "4df469c1": 26484, "46271c61": 26485, "1ef5215f": 26486, "759e9fb8": 26487, "33235f50": 26488,
    "23c4ae29": 26489, "6746d917": 26490, "75cb3646": 26491, "b3d65bd2": 26492, "fb212cbb": 26493, "ec6a2523": 26494, "6aa8ecd9": 26496, "ee891385": 26497,
    "dca6ffdc": 26498, "391d64b2": 26499, "6222fc98": 26500, "25f426f6": 26501, "8803aeae": 26502, "d1340716": 26503, "d607809b": 26504, "7bbfce97": 26505,
    "6efab6c0": 26506, "34fe4954": 26507, "afc53a45": 26508, "53ac2ae6": 26509, "1abd09d0": 26510, "b9497878": 26511, "f8ea1c75": 26512, "ecf31450": 26513,
    "ce3c372f": 26514, "d6ba1295": 26515, "4b69cc1c": 26516, "f92fd795": 26518, "9d2ac3e7": 26519, "234d3c4e": 26520, "b5a60fa5": 26521, "5a7deec0": 26522,
    "e52f179e": 26523, "564f1939": 26524, "6f50cce8": 26525, "ce411d5b": 26526, "e211796d": 26527, "5f249627": 26528, "26336f9f": 26529, "cf5ea301": 26530,
    "907285f3": 26531, "f3095565": 26532, "26dfbbb6": 26533, "887dc2ce": 26534, "803a85dc": 26535, "acb452ba": 26536, "2ba148f1": 26538, "058e1db4": 26539,
    "941255df": 26540, "1e3eb96c": 26541, "6d655ef2": 26542, "eaa623d0": 26543, "0d300ef0": 26544, "253432e7": 26545, "bae0904a": 26546, "7ecb4abb": 26547,
    "6367b0c7": 26548, "d56af8ad": 26549, "4f7bd705": 26550, "6e9c428c": 26551, "5c2d3a56": 26552, "910d2706": 26553, "05e30aa7": 26554, "7b267f59": 26555,
    "b2c32059": 26556, "0c7e436f": 26557, "6401ba8b": 26558, "3150f1b9": 26559, "ce2a8a97": 26560, "9392f506": 26561, "acfb0e4e": 26562, "d3e4d174": 26563,
    "28a78cba": 26564, "2e67a0c2": 26565, "f6216be6": 26566, "4116962e": 26567, "ec2c9095": 26568, "923a3a5f": 26569, "03f5ecee": 26570, "49f8cfbe": 26571,
    "36c17491": 26572, "6c97d018": 26573, "72d9acf0": 26574, "76d8596a": 26575, "54853a75": 26576, "7be7f03c": 26577, "7ed596d3": 26578, "ae59e0ff": 26579,
    "3375db5f": 26580, "729af459": 26581, "d3fb630b": 26582, "388d202e": 26583, "eec7712a": 26584, "c3ec40db": 26586, "85de8949": 26587, "7e12f571": 26588,
    "d6556e3f": 26589, "e3d9984e": 26590, "6b2bc63d": 26591, "9372b109": 26592, "1be39189": 26593, "784496a8": 26594, "7b9126b0": 26595, "24b8b3d3": 26596,
    "b8eef3fe": 26597, "44d261e3": 26598, "781a8361": 26599, "f975da99": 26600, "c52ab2a5": 26601, "b8d0b1e0": 26602, "334d9a42": 26603, "0c8ed217": 26604,
    "13019ca9": 26605, "3acac049": 26606, "d6cc4b4f": 26607, "a2c7b2b5": 26608, "767c1070": 26609, "93dc1821": 26610, "3a50e3d7": 26611, "0471f892": 26612,
    "2db0e81b": 26613, "6f9ba383": 26614, "1a6e519d": 26615, "8bfa6528": 26616, "51a47d56": 26617, "dc3aaed8": 26618, "002f5065": 26619, "5bb12364": 26620,
    "e4ac89ba": 26621, "33c18359": 26622, "3c600c81": 26623, "0dd70ce6": 26624, "57c3554e": 26625, "8a1a24d5": 26626, "d3a1a33d": 26627, "80f4ae93": 26629,
    "b64870a4": 26630, "424f2797": 26631, "98322cc1": 26632, "334bf476": 26633, "9c905e32": 26634, "f887955d": 26635, "7bea7827": 26636, "d1d398f5": 26637,
    "633ab21d": 26638, "436cf2b0": 26639, "4bbf48a5": 26640, "1657aa78": 26641, "7c319535": 26642, "df0629fa": 26643, "9ba2c154": 26644, "f6f2c6ce": 26645,
    "c763c1e7": 26646, "da51ec77": 26647, "de497459": 26648, "37e8198b": 26649, "cef63989": 26650, "b1d176f1": 26651, "446b622e": 26652, "02fa8bc7": 26653,
    "4662d217": 26654, "7104bc35": 26655, "5c23fbdf": 26656, "b966c62c": 26657, "9c7498d7": 26658, "56b7ea22": 26659, "b38ccc5b": 26660, "a57eec7a": 26661,
    "28627cb9": 26662, "4d41efbd": 26663, "ec3d1d30": 26664, "e3ecb470": 26665, "73770f57": 26666, "1408b82b": 26667, "6506b662": 26668, "4b250a7c": 26669,
    "8a7c6ad7": 26670, "470139d9": 26671, "e4742f52": 26672, "8ed5199a": 26673, "76dc82f4": 26674, "32d3fa0d": 26675, "611388d2": 26676, "540cc558": 26677,
    "d48757a7": 26678, "973cd71d": 26679, "da9b453f": 26680, "34b25da0": 26681, "342c21b5": 26682, "3ece69b6": 26683, "e8717741": 26684, "8da591c8": 26685,
    "47d37336": 26686, "dd032c77": 26688, "ae6469d9": 26689, "de7696b4": 26690, "5bbd0792": 26691, "b635634b": 26692, "77e9f6c9": 26693, "cb187f7c": 26694,
    "16a651f9": 26695, "45417d0b": 26696, "6dd8fbee": 26697, "5e639ad4": 26698, "8d009112": 26699, "a7e583d4": 26700, "4899e083": 26701, "8691c329": 26702,
    "5b14fe7e": 26703, "e813c713": 26704, "c3863ae7": 26705, "e74d6c5a": 26706, "05814503": 26707, "6d8ca681": 26708, "390728b4": 26709, "0ccbde05": 26710,
    "0f248d59": 26711, "9867fbac": 26712, "d0b5c3a3": 26713, "7aaaa22b": 26714, "005696b9": 26715, "f9acf9bf": 26716, "a4c1a6d2": 26717, "a1feb964": 26718,
    "60d529fe": 26719, "c8f7296e": 26720, "eb1e7ab5": 26721, "63673a03": 26722, "fcb37710": 26723, "bc23e486": 26724, "66998ed1": 26725, "81f914c2": 26726,
    "f0ea1b13": 26727, "9749010e": 26728, "90ad51f9": 26729, "013e22dd": 26730, "353c0e9e": 26731, "da0072c4": 26732, "4edee2ba": 26733, "9778ae04": 26734,
    "f870ff70": 26736, "f5ee2c37": 26737, "c145d766": 26738, "6bfb3423": 26739, "4d179b50": 26740, "33a0a208": 26741, "31121e29": 26742, "8878e5af": 26743,
    "9bb107c9": 26744, "14ed23d0": 26745, "90f9f779": 26746, "a2c476c0": 26747, "48be23a5": 26748, "8b09aae0": 26749, "2e77a43f": 26750, "7aefd6b3": 26751,
    "27913e17": 26752, "5c88a61e": 26754, "14f15fe3": 26755, "9986a623": 26756, "3f6638da": 26757, "a064e739": 26758, "e6973976": 26759, "e95942ae": 26760,
    "8e8577cd": 26761, "25cadd92": 26762, "8d1d3d82": 26763, "d1e7cdca": 26764, "96c121ee": 26765, "af24e242": 26766, "4296d70c": 26767, "e2482576": 26768,
    "6a75bb19": 26769, "f3db28dd": 26770, "b630b5d0": 26771, "415f7a02": 26772, "2ec469d1": 26773, "33274fdf": 26774, "682c0f32": 26775, "5e735c08": 26776,
    "1f8bfbf6": 26777, "dd469c5f": 26778, "55d40d17": 26779, "22f8fb52": 26780, "ed93b61c": 26781, "47cc45c7": 26782, "7c3ae9ff": 26783, "031b1101": 26784,
    "f149965e": 26785, "a7ca5124": 26786, "0320764e": 26787, "a572523d": 26788, "8bfb9add": 26789, "5425af71": 26790, "90e9cfc7": 26791, "86002c65": 26792,
    "4aee6097": 26793, "e6b92d59": 26794, "b6ba63fc": 26795, "393053cd": 26796, "85296fd4": 26797, "c720f753": 26798, "a2e61bb6": 26799, "ab9e414c": 26800,
    "cb09cfe3": 26801, "6775f032": 26802, "ea822521": 26803, "644b6b21": 26804, "f89c1790": 26805, "843d8199": 26806, "9787d420": 26807, "b064347b": 26808,
    "3d53c0e1": 26810, "47072c2c": 26811, "bc8ac54b": 26812, "ee48c7c6": 26813, "32edb1b8": 26814, "cf699a66": 26815, "7e364e04": 26816, "5f1141ba": 26817,
    "a7d22313": 26818, "38411ff5": 26819, "56a96f9d": 26820, "4196cbe2": 26821, "413532f8": 26822, "a308c7de": 26823, "c2759e2f": 26824, "4f8c89bb": 26825,
    "e5c36936": 26826, "5b17cda3": 26827, "23b9d3b7": 26828, "ce7c8019": 26829, "f6f25480": 26830, "459cd71d": 26831, "02c27769": 26832, "7a0c4734": 26833,
    "8bb861d2": 26834, "78f0f79c": 26835, "d473f619": 26836, "5337a972": 26837, "e1d50aee": 26838, "5e2d6f5f": 26839, "bc37ff62": 26840, "0e4071be": 26841,
    "29b982d4": 26842, "fd1e290a": 26843, "71747ac6": 26844, "01a4200e": 26845, "f0b58307": 26846, "79a3a9a7": 26847, "ba280001": 26848, "f61e0998": 26849,
    "64511ae6": 26850, "2e1d0f96": 26851, "9d416385": 26853, "beb5f3ab": 26854, "313ac70a": 26855, "a8d69351": 26856, "69ad7e50": 26857, "13900eba": 26858,
    "834aaf70": 26859, "9819b762": 26860, "5fcf1449": 26861, "9eb3f018": 26862, "221c524c": 26863, "b95f9e5b": 26864, "07f42d5b": 26865, "7116c040": 26866,
    "b1a05923": 26867, "3f26f8bf": 26868, "2e31b060": 26869, "1b71d568": 26870, "e6e1898a": 26871, "0ba8c1e0": 26872, "bc5beb68": 26873, "acacf4b7": 26875,
    "f80fff9e": 26876, "40d7e5ef": 26877, "448352df": 26878, "d2973a5c": 26879, "353c679b": 26880, "24d7898e": 26881, "ede4dea8": 26882, "c2ad2d68": 26883,
    "87a6211d": 26884, "476d4946": 26885, "4abe87e0": 26886, "3089ab73": 26887, "4fc1fb40": 26888, "1a8e5fb0": 26889, "0758cae1": 26890, "6b4ddc32": 26891,
    "698f2eb0": 26892, "274ba06c": 26893, "e26c934a": 26894, "c6467971": 26895, "23f9a966": 26896, "b09d977b": 26897, "cc2f1165": 26898, "7bfa6610": 26899,
    "9a1cc51f": 26900, "eb74efdf": 26901, "1657aba1": 26902, "83dedb5d": 26903, "ab57b313": 26904, "ce400802": 26905, "9f665ffc": 26906, "0a2865c0": 26907,
    "043bb45a": 26908, "9d581dfc": 26909, "8a9cdfc6": 26910, "0370c1bc": 26911, "4df7db97": 26912, "560240a8": 26913, "5104d137": 26914, "f419a51c": 26915,
    "0753f3d7": 26916, "95e220f7": 26917, "a15aff25": 26918, "26e1db40": 26919, "05fc8d0c": 26920, "d65f9b05": 26921, "3925a247": 26922, "1259a5b6": 26923,
    "ad5a78d3": 26924, "1961d66e": 26925, "c61239db": 26926, "27a8a46c": 26927, "35083eba": 26928, "686d4815": 26929, "6d7a93d5": 26930, "8e19ea25": 26931,
    "5022d146": 26932, "55d68b30": 26933, "e40ae97d": 26934, "d3986982": 26935, "4f44b5fc": 26936, "916b1fa1": 26937, "1ec3b963": 26938, "8347a3df": 26939,
    "3f290786": 26940, "7766d5df": 26941, "206e1769": 26942, "404e3ddd": 26943, "6f709f18": 26944, "a5d472d1": 26945, "5437b32c": 26946, "b1bec15b": 26947,
    "bd735b2e": 26948, "0595d6e9": 26949, "e5b24a89": 26950, "e68f0997": 26951, "b5bb1830": 26952, "ccd537a7": 26953, "f16efa1d": 26954, "fd1aea07": 26955,
    "886193b3": 26956, "6be8a99c": 26957, "2b65ef78": 26958, "65f0b2db": 26959, "b989b100": 26960, "9a6d72c3": 26961, "f9b3c6d4": 26962, "b6c664dd": 26963,
    "1f862ad0": 26964, "25c2ea89": 26965, "280cb757": 26966, "dbee333e": 26967, "7d52fad6": 26968, "6ae404de": 26969, "426dc9c4": 26970, "70bb8198": 26971,
    "912bf295": 26972, "ecdc7a69": 26973, "e03b1290": 26974, "0f57dcf7": 26975, "efcaaf09": 26976, "1ea08ff3": 26977, "7d8450de": 26978, "21eff167": 26979,
    "986ac817": 26980, "c07f467a": 26981, "04c3c726": 26982, "05ac43d9": 26983, "0ed118a9": 26984, "98ef8e03": 26985, "706037a8": 26986, "ee357f0f": 26987,
    "5ed6cd1e": 26988, "9a9aef46": 26989, "33ef85bf": 26990, "deb1669c": 26991, "0cad0095": 26992, "fbb237cc": 26993, "b7b6ae0c": 26994, "dea3b187": 26995,
    "6525b454": 26996, "18de9c71": 26997, "13c61bbd": 26998, "02026ae2": 26999, "1627f69c": 27000, "f5cfc27d": 27001, "454ec23e": 27002, "cf4d86cc": 27003,
    "56e6f0a4": 27004, "4b5fe138": 27005, "a258fb87": 27006, "859d00ef": 27007, "b9956f19": 27008, "1faaedd7": 27009, "b10b0926": 27010, "c6b37fd9": 27011,
    "9071cc9a": 27012, "539fc23f": 27013, "294ba2c4": 27014, "ac0e6aa5": 27015, "6462bad3": 27016, "60a2c781": 27017, "28b57b2e": 27018, "89c1a315": 27019,
    "34ad7ddd": 27020, "507c48ac": 27021, "c9c32fc0": 27022, "1c82f6f2": 27023, "b11a60b2": 27024, "4780362d": 27025, "66d6e24f": 27026, "a5160e81": 27027,
    "f83e302f": 27028, "1a7bc0c1": 27029, "3f1d4ec9": 27030, "ac4e9146": 27031, "e70d1938": 27032, "95591a8c": 27033, "c2c7bac5": 27034, "9da53928": 27036,
    "2ba48d4b": 27037, "656e3714": 27038, "d73429bc": 27039, "29df975b": 27040, "3521b8a4": 27041, "db58618a": 27042, "b251ad6c": 27043, "1146d890": 27044,
    "e95e1fa1": 27045, "6df0e01a": 27046, "07efca02": 27047, "41f5a89e": 27048, "d38bdb0a": 27049, "9f2e7fb2": 27050, "7e4378e6": 27051, "a0733df3": 27052,
    "38c5dd1a": 27053, "e26681c4": 27054, "5f0083fc": 27055, "9be37b44": 27056, "4d17996b": 27057, "8edd2b76": 27058, "2abef5a2": 27059, "a7dba046": 27060,
    "66ef6ca2": 27061, "dc8852e2": 27062, "8fe35b0b": 27063, "f9901f01": 27064, "27f51a77": 27065, "e81be4e4": 27066, "9e0b48c0": 27067, "ce78104b": 27068,
    "8abb70c9": 27069, "6b3999b1": 27070, "3862486a": 27071, "4726ba69": 27072, "ad0e5e46": 27073, "0ad86284": 27074, "3b822f82": 27075, "3b015801": 27076,
    "13aed6fa": 27077, "5d7820d5": 27078, "2997f37c": 27079, "2619184f": 27080, "ab37b19e": 27081, "5f26bb95": 27082, "cad60dea": 27083, "3c9b30e1": 27084,
    "f73b0d9f": 27085, "ed7ae7b2": 27086, "64e10210": 27087, "6700ed5b": 27088, "9ac02ef6": 27089, "8260111a": 27090, "2e3e2580": 27091, "b0a3e448": 27092,
    "0bb4e410": 27093, "51ccd77d": 27094, "85d98b1d": 27095, "124b8e9d": 27096, "d0300fbf": 27097, "f86adc04": 27098, "dc1943db": 27099, "8d076fc1": 27100,
    "d39a7f7a": 27101, "1b8c83c0": 27102, "c576a45c": 27103, "1501c408": 27104, "f4e3f246": 27105, "81e86ec6": 27106, "7dc2dbd8": 27107, "b71c0dae": 27108,
    "b79a3709": 27109, "0bad08b5": 27110, "a6d9a875": 27111, "5e8458e8": 27112, "0508453a": 27113, "bc87238a": 27114, "a4e39578": 27115, "de3e33df": 27116,
    "73aaaf6d": 27117, "91a3dfca": 27118, "4da8d3d4": 27120, "f7b99ec6": 27121, "037fc72d": 27122, "54c510e1": 27123, "2a3adfc8": 27124, "86fb73a7": 27125,
    "5b798f44": 27126, "ae32a938": 27127, "ee520adb": 27128, "04db39d6": 27129, "a732aa4c": 27130, "aef460aa": 27131, "f801a64e": 27132, "a15a5e70": 27133,
    "453733f6": 27134, "4def4a4d": 27135, "d672e60d": 27136, "b41da7d3": 27137, "930d366e": 27138, "eab2845e": 27139, "123b07c2": 27140, "baaa09e3": 27141,
    "a5e43bf2": 27142, "0dae20d5": 27143, "dbd17175": 27144, "581eb985": 27145, "05704043": 27146, "55d58a05": 27147, "90e92742": 27148, "19f6e157": 27149,
    "24c3c680": 27150, "8b42f6b7": 27151, "1265699f": 27152, "cae0a15a": 27153, "e39283ea": 27154, "a3b09d71": 27155, "2028d22b": 27156, "b28c95c9": 27157,
    "d403e7f4": 27158, "1a890d5e": 27159, "4061afd9": 27160, "ccaa22cd": 27161, "9948cc15": 27162, "d66ccdf3": 27163, "c9fee8e7": 27164, "f5af0b1e": 27165,
    "825648ea": 27166, "2e90a807": 27167, "18a20295": 27168, "cef7ef8f": 27169, "9b25736b": 27170, "2e40b08f": 27171, "f0844b8b": 27172, "f02c4626": 27173,
    "0d16c311": 27174, "9c8d5a62": 27175, "5cf67842": 27176, "5c705245": 27177, "cbefd810": 27178, "28e2904d": 27179, "80ce5e4f": 27180, "84a0c4d4": 27181,
    "4b8bdbbd": 27182, "803f12e4": 27183, "4aa59428": 27184, "d1f76752": 27185, "8a8ee4f4": 27186, "fd0b49b5": 27187, "45d2315a": 27188, "79372c3d": 27189,
    "8ffcb7f5": 27190, "44514f41": 27191, "4703f85f": 27192, "e188d7b5": 27193, "c7fdf2c6": 27194, "044c22a2": 27195, "d2159052": 27196, "a305aae3": 27197,
    "75873aab": 27198, "420aa05e": 27199, "fb9d36e3": 27200, "99c1cbd3": 27201, "0f6e1e75": 27202, "57b7e22f": 27203, "9f670f25": 27204, "bfbfb428": 27205,
    "c7fa1482": 27206, "f35080a5": 27207, "81e0ed31": 27208, "8ce57cf3": 27209, "ace21ccd": 27210, "9b4bdf3b": 27211, "571aeb5a": 27212, "6bb4ce65": 27213,
    "7f297b89": 27214, "1219f9ad": 27215, "2a9b3440": 27216, "49b566bd": 27217, "7f31679e": 27218, "7be1b57f": 27219, "ccfd77dd": 27220, "4e2f5251": 27221,
    "ea8c36b1": 27222, "54485bb0": 27223, "c44b68b1": 27224, "ba2b7803": 27225, "16c0cae5": 27226, "70ef05a4": 27227, "787c330a": 27228, "f7856d13": 27229,
    "086176b0": 27230, "f8cb6d3c": 27231, "3151ac41": 27232, "7bb18e4e": 27233, "5e3067bd": 27234, "4bc9f313": 27235, "c5a370e6": 27236, "af412b7e": 27237,
    "5fbefc95": 27238, "59dbe89a": 27239, "704848f1": 27241, "95d58eaa": 27242, "e5c9d312": 27243, "af9aee14": 27244, "c19cf830": 27245, "c41087c7": 27246,
    "3cd60b52": 27247, "7d88adcb": 27248, "b50fff9c": 27249, "06e09112": 27250, "a6c5530c": 27251, "834619ba": 27252, "b446a23b": 27253, "d55bb25e": 27254,
    "17ebd32a": 27255, "40ce16fc": 27256, "e6ba35da": 27257, "c3bd77b8": 27258, "68867a7b": 27259, "4f9e767a": 27260, "6ee6dece": 27261, "b2237691": 27262,
    "bdeb735e": 27263, "bbc4135c": 27264, "e7021805": 27265, "eb3b02ef": 27266, "b92484f7": 27267, "46034a3c": 27268, "9a25a109": 27269, "242704e6": 27270,
    "04a19063": 27271, "42e52237": 27272, "c78a1a72": 27273, "2b6246e8": 27274, "5f7232ac": 27275, "f9469efb": 27276, "a4d709f2": 27277, "689017a5": 27278,
    "3f526653": 27279, "16703d85": 27280, "1fd98df7": 27281, "6cb0665b": 27282, "39e5e93a": 27283, "015f4257": 27284, "d82a8ac9": 27285, "0a8b29ee": 27286,
    "b09d0a9e": 27287, "1f274759": 27290, "b45f7c2c": 27291, "8382a929": 27292, "55a73afd": 27293, "4f510fb2": 27294, "15a37251": 27295, "2be697d4": 27297,
    "9b59f6a8": 27298, "a87b0ae5": 27299, "ff180525": 27300, "98a6d8f4": 27301, "7af34323": 27302, "45b6480c": 27303, "828d36a4": 27304, "1572376d": 27305,
    "9b883692": 27306, "835dc7b6": 27307, "7ca465e6": 27308, "a7b7b2c2": 27309, "5f65f28d": 27310, "99b39768": 27311, "a6632e78": 27312, "3683f2d9": 27313,
    "e089c3aa": 27314, "0c41eead": 27315, "1c32f2cd": 27316, "78f08ca3": 27317, "7e352606": 27318, "2aa96409": 27319, "6c0ef064": 27320, "3b2c3dd8": 27321,
    "2daf2615": 27322, "7e132ba4": 27323, "89f5bbaf": 27324, "4355f262": 27325, "3e556a6e": 27326, "4e09ed7d": 27327, "0ff000b7": 27328, "2f42640d": 27329,
    "f6130454": 27330, "fc8f772e": 27331, "5ae28828": 27332, "8d9ab98c": 27333, "ae9b89d6": 27334, "6d7bab85": 27335, "3b89affc": 27336, "edd2bb72": 27337,
    "3a1bc5d2": 27338, "56420fe3": 27339, "c1e8c064": 27340, "b0745fb5": 27341, "0ed01f58": 27342, "ab262d36": 27343, "b491a161": 27344, "07228eaa": 27345,
    "277d54e9": 27346, "2181fa71": 27347, "74be14d9": 27348, "68dd4eb9": 27349, "7360cc01": 27350, "ac378733": 27351, "49b311ff": 27352, "ad2d1a78": 27353,
    "091ed42b": 27354, "87a44573": 27355, "d7413e9c": 27356, "cafb0c2e": 27357, "ce93776b": 27358, "dbe70416": 27359, "d4fa4a7b": 27360, "5db4d70e": 27361,
    "1a787fee": 27362, "b9dbb0bd": 27363, "c55eff92": 27364, "7b9696af": 27365, "2f791d9b": 27366, "0dc49c76": 27367, "a2d6d5a0": 27368, "189f2775": 27369,
    "5b57d89b": 27370, "174be350": 27371, "db4ea6d0": 27372, "5f59838a": 27373, "275aca59": 27374, "23ec8f93": 27375, "3d8e4f5e": 27376, "6aa34fb2": 27377,
    "aac4642d": 27378, "04770fe8": 27379, "6313286a": 27380, "60e76a43": 27381, "7ad791b9": 27382, "028e4966": 27383, "fef35ab0": 27384, "e67b987d": 27385,
    "c96b854c": 27386, "7fbcdb26": 27387, "c26825b3": 27388, "88e17eb3": 27389, "6a2913c3": 27390, "5a601866": 27391, "e822c780": 27392, "05b2c668": 27393,
    "24c795ec": 27394, "fb413e0c": 27395, "fc7adb8c": 27396, "a69445ab": 27397, "5428f3d6": 27398, "7acddd5d": 27399, "c6208e7a": 27400, "8f9817a9": 27401,
    "4080437c": 27402, "d44660b5": 27403, "89bf0d46": 27404, "37974ea4": 27405, "564d0812": 27406, "d61275c4": 27407, "5509b694": 27408, "dbe43e15": 27409,
    "663794fe": 27410, "1a2c858a": 27411, "22e7b50a": 27412, "39d69fc5": 27413, "820a0b32": 27414, "6d0e775d": 27415, "6a8bae0a": 27416, "39e306c5": 27417,
    "c9a5a9e6": 27418, "bb2ff6e7": 27419, "2fefefb7": 27420, "48b32bdc": 27421, "d8874878": 27422, "26ec0041": 27423, "6c3d9b46": 27424, "d8fa9fbe": 27425,
    "90eac62c": 27426, "77d57a4d": 27427, "e09dd148": 27428, "33daad99": 27429, "3852ccf2": 27430, "72644e6e": 27431, "f87cd6bd": 27432, "76bf5c2a": 27433,
    "d68d0b7c": 27434, "6057e65c": 27435, "4535a247": 27436, "bd537c06": 27437, "db93ad37": 27438, "1855ed20": 27439, "c246cb4a": 27441, "e23f1c7f": 27442,
    "4a90db83": 27443, "cd654a18": 27444, "b981d9f9": 27446, "141b1a6d": 27447, "92c09e47": 27448, "cea4ace2": 27449, "9588dc45": 27450, "741973a8": 27451,
    "3e634fae": 27452, "3292a57d": 27453, "c7d13407": 27454, "ec35a4b0": 27455, "26da55ca": 27456, "b797e7cf": 27457, "6b30c6f9": 27458, "ae4747cd": 27459,
    "2b22804b": 27460, "a4e10654": 27461, "781c63d1": 27462, "3c5da043": 27463, "9171e6d0": 27464, "171d0ddc": 27465, "881b6069": 27466, "a89c2510": 27467,
    "714c277d": 27468, "19d7e85f": 27469, "b92a78ba": 27470, "7ed0ab96": 27471, "ac0337be": 27472, "ccf0754e": 27473, "1510510f": 27474, "49f55b7f": 27475,
    "413b6113": 27476, "7d5033cb": 27477, "4e38f961": 27478, "99fdc803": 27479, "f5424e6d": 27480, "d93ce946": 27481, "b3e5edea": 27482, "fbe9966b": 27483,
    "a3df77aa": 27484, "655cee8d": 27485, "3be9326e": 27486, "a1c3fbd4": 27487, "2360128f": 27488, "9c651b1a": 27489, "09f9a957": 27490, "1a0901f3": 27491,
    "152aaf09": 27492, "f2671d3f": 27493, "0a23522f": 27494, "0b505209": 27495, "5732a880": 27496, "0eae3b07": 27497, "c48035df": 27498, "0c1ed104": 27499,
    "3882b18b": 27500, "2b71891b": 27501, "5eb16e75": 27502, "0985d4f6": 27503, "f10be068": 27504, "6be9e04a": 27505, "ac57282e": 27506, "b424c792": 27507,
    "aefaf3e0": 27509, "8f367e78": 27510, "ded9fa31": 27511, "f2b7a1cb": 27512, "0b105d23": 27513, "5c34b660": 27514, "1c02c0a9": 27515, "fcd40ee6": 27516,
    "abc1b31a": 27517, "1bed511a": 27518, "8815f3df": 27519, "656f2c16": 27520, "9fa6c250": 27521, "b8cbce3b": 27522, "2f341d6a": 27523, "57a37b47": 27524,
    "0f63589f": 27525, "f3d17ccf": 27526, "2eae8f58": 27527, "a293f8c6": 27528, "b77061d5": 27529, "092a205f": 27530, "0d7dfdaf": 27531, "a5117e39": 27532,
    "c18d5c3a": 27533, "7a61801b": 27534, "aca4f6d7": 27535, "d3a3073a": 27536, "0882b6b2": 27537, "cd10da72": 27538, "c9e6f769": 27539, "4eb06e5b": 27540,
    "05514ff0": 27541, "356fe3e9": 27542, "e0d86f67": 27543, "c5725de7": 27544, "1a9e67f7": 27545, "d9a1f687": 27546, "8fe060f1": 27548, "92e1e1e2": 27549,
    "bcbf575d": 27550, "27c90e2b": 27551, "6618dd63": 27552, "4e90db09": 27553, "a7a9c36c": 27554, "1327dd9d": 27555, "66b9f51e": 27556, "f583959e": 27557,
    "c78f449a": 27558, "ba398141": 27560, "ceb98a21": 27561, "91525f8a": 27562, "a74ea6b7": 27563, "ff3ed1ec": 27564, "23fd3909": 27565, "a658387f": 27566,
    "db283c78": 27567, "bf2e08c5": 27568, "36b4395d": 27569, "eb1d2a10": 27570, "958463de": 27571, "b49c8c00": 27572, "c30f9715": 27573, "b5a2f981": 27574,
    "d390cb3f": 27575, "01d780b5": 27576, "1362d14e": 27577, "d8c9ecb1": 27578, "443e82e9": 27579, "a66a14a0": 27580, "d753edae": 27581, "0d6878f8": 27582,
    "683d0748": 27583, "f2cacbc0": 27584, "58262e02": 27585, "4b4e852a": 27586, "0b884529": 27587, "c4f200cd": 27588, "f45c1305": 27589, "5d976cfc": 27590,
    "23c3b5cd": 27591, "e55f59ed": 27592, "71ea99d7": 27593, "77ddf4cd": 27594, "3949456a": 27595, "3a1fc022": 27596, "5deddc69": 27597, "396c950f": 27598,
    "aa9333c8": 27599, "536fbcec": 27600, "784cbeff": 27601, "a62046e6": 27602, "8043b0f9": 27603, "a3630e9c": 27604, "e5b6a411": 27606, "daefdb6f": 27607,
    "aaa98332": 27608, "6b2b98f2": 27609, "40fe0a76": 27610, "646550f8": 27612, "3c0463f9": 27613, "1f5422aa": 27614, "3cfdcbb8": 27615, "57ff8b29": 27616,
    "35f799fb": 27617, "07382b75": 27618, "4d0dda92": 27619, "201457c2": 27620, "b5a81e5e": 27621, "1d5c4a16": 27622, "aa32169d": 27623, "321d3d17": 27624,
    "a9193eef": 27625, "026df8b7": 27626, "925f47b3": 27627, "c6090a82": 27628, "07503d42": 27629, "13b72784": 27630, "c7f73ce1": 27631, "b5aaa7ed": 27632,
    "c03d9159": 27633, "7bcf24a6": 27634, "cf153939": 27635, "e6823913": 27636, "439677e1": 27637, "e51a16d5": 27638, "3ae35596": 27639, "1517c6d7": 27640,
    "9a179086": 27641, "302bcdf5": 27642, "e6e7d607": 27643, "d1d22391": 27644, "35ff426b": 27645, "3e764aae": 27646, "7954b02b": 27647, "ebd588be": 27648,
    "8ecfaf66": 27649, "2f7789e6": 27650, "24327a79": 27651, "6be3ede5": 27652, "e6b63099": 27653, "28faeb6e": 27654, "7af64b50": 27655, "3aa0430e": 27656,
    "781e4843": 27657, "9c943b92": 27659, "d53b5ba8": 27660, "5be61ce4": 27661, "c77cfc2c": 27662, "dfd88cc3": 27663, "026f9509": 27664, "db880ace": 27665,
    "625257a4": 27666, "928ddc50": 27667, "3f2d7111": 27668, "c98c66e1": 27669, "60d892d2": 27670, "290725b6": 27671, "f3e29915": 27672, "c6c49bb9": 27673,
    "79b61936": 27674, "494638b6": 27675, "ef5bb1d7": 27676, "e6a4710c": 27677, "552871ce": 27678, "05acdd88": 27679, "8cceeb34": 27680, "a749d35d": 27681,
    "0aae8fc6": 27682, "d27e0897": 27683, "8cd62788": 27684, "2786740d": 27685, "2b6bb6a5": 27686, "fa9aec15": 27687, "645c2037": 27688, "84e98718": 27689,
    "9fc280da": 27691, "f10c7833": 27692, "83c97e86": 27693, "3003abef": 27694, "192e30a1": 27695, "dfa99bf0": 27696, "f42361ca": 27697, "ab828384": 27698,
    "4e4e08fe": 27699, "284986c3": 27700, "c716c920": 27701, "573563f5": 27702, "916ce695": 27703, "1f562a25": 27704, "83692a96": 27705, "0bf338cc": 27706,
    "7b3ac6c9": 27707, "7b88e66b": 27708, "aa8d6bea": 27709, "5d901483": 27710, "88da828c": 27711, "7bbd7eac": 27713, "a3963fee": 27714, "7b925b20": 27715,
    "3e269c0b": 27716, "e2e1423e": 27717, "a00d2803": 27718, "1d0f9c04": 27719, "9ed1780f": 27720, "64d08538": 27721, "493d7289": 27722, "ced6d07f": 27723,
    "58462da5": 27724, "4af9b478": 27725, "edacc9aa": 27726, "55ee7440": 27727, "cb62aa1f": 27728, "13729f36": 27729, "d4ce6608": 27730, "dd38b187": 27731,
    "be23e663": 27732, "da793ab9": 27733, "5bd85010": 27734, "3178ded9": 27735, "a7479980": 27736, "923ccf5b": 27737, "566133bc": 27738, "2bf3a103": 27739,
    "e372a39d": 27740, "711262a3": 27741, "896525fb": 27742, "38620b55": 27743, "915f0322": 27744, "e17bbebc": 27745, "dbaceaed": 27746, "541b06f7": 27747,
    "3ebc9a22": 27748, "ff3f76f2": 27749, "80f95a17": 27750, "399209bd": 27751, "320694d0": 27752, "5058c194": 27753, "583dbea2": 27754, "b207b40f": 27755,
    "747b9d1c": 27756, "5bc92e25": 27757, "166a67ab": 27758, "daace93d": 27759, "ad1ce116": 27761, "1a276f26": 27762, "91c65a16": 27763, "562e3590": 27764,
    "a48d7218": 27765, "3b151542": 27766, "04eacaa7": 27767, "29a0d3e7": 27768, "c5345c41": 27769, "e7fd3d23": 27770, "ea50a39e": 27771, "4d92ce8c": 27772,
    "ae5d11ce": 27773, "27dcb85e": 27774, "58eee07b": 27775, "5871edac": 27777, "e1d7bda2": 27778, "fcd4b0b8": 27779, "027e47ba": 27780, "edada677": 27781,
    "0f766c19": 27782, "2ba2e04e": 27783, "56a06456": 27784, "e16f6371": 27785, "7ecadeb0": 27786, "84b757a2": 27787, "8b39f5fc": 27788, "5131015f": 27789,
    "d8a9cbe0": 27790, "a67c49a5": 27791, "3b9cb9d1": 27792, "7331d856": 27793, "3de89634": 27794, "59b00b54": 27795, "085eb121": 27796, "e77f48b5": 27797,
    "1d0ac184": 27798, "0af8d2b6": 27799, "43434aeb": 27800, "2820bc1b": 27801, "a5cd47bb": 27802, "7f64fda5": 27803, "274d3897": 27804, "be720c8c": 27805,
    "c1389d69": 27806, "ba721f8f": 27808, "332db0e6": 27809, "bc3ab086": 27810, "0ee448e2": 27811, "5c98742d": 27812, "c01fa6c6": 27813, "2a0e7ca4": 27814,
    "d27b9d6f": 27815, "589fbb33": 27816, "b0145fef": 27817, "b3ac06aa": 27818, "b06106cb": 27819, "31f4f068": 27820, "13ca736a": 27822, "cc547030": 27823,
    "cb4a7dde": 27824, "10e2dbc3": 27825, "5e8ba783": 27826, "102bab7c": 27827, "813b18c5": 27828, "bbae4e3f": 27829, "05d728ef": 27830, "0806c08c": 27831,
    "ffc7729c": 27832, "e37869df": 27833, "1fe1a6f1": 27834, "5a602bde": 27835, "e00628c2": 27836, "aad46cb7": 27837, "3c765b15": 27839, "3dbbeafb": 27840,
    "a199938b": 27841, "231b1054": 27842, "c51663f5": 27843, "4ab82bb7": 27844, "a24bbfaa": 27845, "baa61845": 27846, "ec98050e": 27847, "c0f76155": 27848,
    "9fb2d65b": 27849, "9198e53b": 27850, "90a52f8a": 27851, "e14884f1": 27853, "eabed044": 27854, "91b75040": 27855, "3261fa5e": 27856, "c57b6843": 27857,
    "454f9e24": 27858, "eb223b1b": 27859, "9e91f68e": 27860, "d78712ca": 27861, "72b6b45c": 27862, "c30830e9": 27863, "6bcc7023": 27864, "f28a8664": 27865,
    "d8796493": 27866, "a5c71243": 27867, "71974d4b": 27868, "4c3d4292": 27869, "5652bdfc": 27870, "b30cdc16": 27871, "a4b762dd": 27872, "0dccd3af": 27873,
    "ce52962c": 27874, "4d397f35": 27875, "1c4c146e": 27876, "0e3bac39": 27877, "744c9ffd": 27878, "5be296a8": 27879, "bff64776": 27880, "da4e0837": 27881,
    "94812da3": 27882, "dae01702": 27883, "a5ab6745": 27884, "baa3206c": 27885, "22c3d511": 27886, "3ca30379": 27887, "86a40015": 27888, "8625e9f6": 27890,
    "1de9f271": 27891, "7531bb60": 27892, "d86da79f": 27893, "ca127470": 27894, "41abd9b7": 27895, "4792f146": 27896, "ff29d98b": 27897, "4d42d7d5": 27899,
    "5f64b10f": 27900, "848e10f4": 27901, "8b422919": 27902, "ad526373": 27903, "554905aa": 27904, "e96dde2a": 27905, "eeb0c560": 27906, "5dd238cd": 27907,
    "6a305faf": 27908, "d70ae5bd": 27909, "7736ce24": 27910, "559120f4": 27911, "efe595d2": 27912, "06be2c54": 27913, "c14ae9b9": 27914, "771f8e5b": 27915,
    "4c50bdb0": 27916, "4ee81114": 27917, "7a10ab5f": 27918, "6d3d1c8b": 27919, "6eb77a88": 27920, "e3c9afd9": 27921, "c2161f62": 27922, "bb0ed3c0": 27923,
    "52a3e9c0": 27924, "b49d386e": 27925, "a29a669e": 27926, "93a8858e": 27927, "5eefd0e3": 27928, "1c976dc5": 27929, "2208921a": 27930, "c76138b5": 27931,
    "0a49db93": 27932, "6c67e0b3": 27933, "0e4ba2cf": 27934, "579baee7": 27936, "fec9c486": 27937, "f1f984ea": 27938, "e5245eb8": 27939, "131ef7fa": 27940,
    "6f5ec340": 27941, "0e4f202c": 27942, "633630e8": 27943, "bb65b2a6": 27944, "8d1226d6": 27945, "4e3c7796": 27946, "e7e6abf6": 27947, "ac0516b0": 27948,
    "f0d5ddea": 27949, "0ff38edc": 27950, "29159a96": 27951, "5e3f32d9": 27952, "6c1e5da6": 27953, "b02886bb": 27954, "5f7c829a": 27955, "ea0888d3": 27956,
    "066ca04f": 27957, "2a2ec099": 27958, "bdd0ac24": 27959, "1902c1cf": 27960, "a91b825d": 27961, "c7f2a2f9": 27962, "e6d13b12": 27963, "2adcb712": 27964,
    "3ad36010": 27965, "376f18c3": 27966, "a1de9705": 27967, "e355fa23": 27968, "925d2d62": 27969, "8e5d2d1c": 27970, "fac7e6e1": 27971, "80780bd2": 27972,
    "89684c72": 27973, "3b673b0b": 27974, "ff694642": 27975, "2c9be1d2": 27976, "64d625a5": 27977, "03865ffc": 27978, "98ce857d": 27979, "51e91268": 27980,
    "7ad3463f": 27981, "91e5dbdd": 27982, "91c18588": 27983, "225b22dc": 27984, "6d939071": 27985, "53af839a": 27986, "b4dd671f": 27987, "a1f17865": 27988,
    "38ac6c1d": 27989, "7a0f5297": 27990, "b2f0a7a7": 27991, "8ddb2429": 27992, "4fc0307c": 27993, "dd481ef5": 27994, "5dbab6a0": 27995, "1046bf45": 27996,
    "02f5813f": 27997, "be0031a5": 27998, "3cb74ad3": 27999, "51dc3e74": 28000, "65ed2280": 28001, "0179ea59": 28002, "1c295b19": 28004, "e41afd80": 28005,
    "136953b2": 28006, "798604dc": 28007, "94c4d0bd": 28008, "f06c09db": 28009, "373e8287": 28010, "99f23e16": 28011, "34db2015": 28012, "17ca042f": 28013,
    "9536d1b2": 28014, "8719ba47": 28015, "81f8217e": 28016, "1b4b956c": 28017, "de2d82eb": 28018, "47e03377": 28019, "1632ea9f": 28020, "eb4dfc2c": 28021,
    "4280bc67": 28022, "e0574372": 28024, "09885edf": 28025, "3ab7dfcb": 28026, "edc1a82f": 28027, "e46d8ad0": 28028, "c2a455ee": 28029, "39d030a2": 28030,
    "bab7da21": 28031, "077e84a4": 28032, "94d878d5": 28033, "09614029": 28034, "7cbe2461": 28035, "e06c85ba": 28036, "48f7afb5": 28038, "cf831a8f": 28039,
    "4c7f3134": 28040, "195de89c": 28041, "6750d41e": 28042, "756b8e79": 28043, "b64d78d5": 28044, "004cc6cd": 28045, "01db1b38": 28046, "8c68b1bc": 28047,
    "5ae76383": 28048, "15a7adf9": 28049, "b17d3036": 28050, "cd3eb691": 28051, "212c97d4": 28052, "8c7016b9": 28054, "f6d7ffb7": 28055, "a35a19ae": 28056,
    "32722a70": 28057, "9db62c04": 28058, "144d9890": 28059, "1c7bac7b": 28060, "d91a0f29": 28061, "3fd1c5a1": 28062, "d199cd66": 28063, "22ce2b32": 28064,
    "ea460627": 28065, "642b4a25": 28066, "a0578c06": 28067, "05877bb7": 28068, "b5594d2b": 28069, "081442a3": 28070, "901dc060": 28072, "49edea56": 28073,
    "c83952b2": 28074, "ba26a0cc": 28075, "2eb1450b": 28076, "fad80ef2": 28077, "2247acb6": 28078, "4210e401": 28079, "6e838aee": 28080, "cc4d962f": 28081,
    "beb60dac": 28082, "61810b76": 28083, "728a25bf": 28084, "efc90e55": 28085, "b5865bd5": 28086, "510ac020": 28087, "f914fcc8": 28088, "79aa9a1e": 28089,
    "df522cf4": 28090, "d8c289d6": 28091, "3a792022": 28092, "678d757e": 28093, "b19b95ab": 28094, "37d17759": 28095, "2b0264d3": 28096, "298ca0df": 28097,
    "0396e5fa": 28098, "677be446": 28099, "ad53b3da": 28100, "c230c96f": 28102, "0612183e": 28103, "cdf94e91": 28104, "0e279f26": 28105, "7bd81582": 28106,
    "c32a676f": 28107, "601baf10": 28109, "9b1912d5": 28110, "e21fb3ff": 28111, "4c50804d": 28112, "6efcb48e": 28113, "76aad253": 28114, "8b2b1d3a": 28115,
    "c15b6227": 28116, "dc145cd7": 28117, "8e3f697b": 28118, "10340d24": 28119, "5dd6084e": 28120, "98653b6e": 28121, "eca9483b": 28122, "92b7c77e": 28123,
    "f52aafbc": 28124, "73078bef": 28125, "e1f385f3": 28126, "136277f1": 28127, "9748123c": 28128, "47c6f8ce": 28129, "e129fb07": 28130, "32a0ed92": 28131,
    "540d060d": 28132, "49f19f43": 28133, "e36c541f": 28134, "89d422a2": 28135, "d4eee673": 28136, "7d47e90c": 28137, "97c973dd": 28138, "7d2496b1": 28139,
    "9e03a6a2": 28140, "4470793d": 28141, "bc130f80": 28142, "a0a191ef": 28143, "aa303049": 28144, "ad853d9f": 28145, "3548c99b": 28146, "6cba9b64": 28147,
    "5819813d": 28148, "5e8ffe16": 28150, "55248b1a": 28151, "02f8a6c7": 28152, "68b80e48": 28153, "dfd10d2d": 28154, "097d9445": 28155, "d0a5c9b5": 28156,
    "0a2f80ef": 28157, "505f746f": 28158, "0e6899d7": 28159, "8feb4ac2": 28160, "cb080023": 28161, "9542ec0f": 28162, "a782e704": 28163, "ee89fed7": 28164,
    "302b791b": 28165, "611dd718": 28166, "550dc71b": 28167, "bc9a3628": 28168, "c63afd3e": 28169, "f1afe620": 28170, "1a23244e": 28171, "7c1ebed5": 28172,
    "690c81d3": 28173, "0f08dca9": 28174, "e464a3a1": 28175, "a3cf2600": 28176, "f6013e9a": 28177, "9625a55c": 28178, "65af8e10": 28179, "dbb1d1e2": 28180,
    "9b532b58": 28181, "28fd42c2": 28182, "05071c82": 28183, "a8349945": 28184, "e3c37952": 28185, "a64d2f80": 28186, "e7c2ebff": 28187, "6fcc4f8c": 28188,
    "1642f232": 28189, "58eb6251": 28190, "26d06191": 28191, "b4ea90b8": 28192, "c6ec2383": 28193, "726fa632": 28194, "0827fd75": 28195, "2640a468": 28196,
    "be73e867": 28197, "4f2d1b44": 28198, "c2a1d9fc": 28200, "2d1f9e36": 28201, "c38c0500": 28202, "501d14b3": 28203, "061fd0c0": 28204, "c7b1b804": 28205,
    "31844b55": 28206, "92d4ea6b": 28207, "11b79238": 28208, "e6632e43": 28209, "bafeae01": 28210, "b8f22165": 28211, "54a7c89c": 28212, "9ab76124": 28213,
    "15c2869b": 28214, "fd8faaaa": 28215, "da229c49": 28216, "326837b7": 28217, "d5d3b47b": 28218, "61f1d638": 28219, "8d250d59": 28220, "6fd29443": 28221,
    "da55c24f": 28222, "c5c44843": 28223, "b349c41c": 28225, "0bfc3b81": 28226, "2ea68578": 28227, "2ddb7941": 28228, "3ee9b1ea": 28229, "5d803beb": 28230,
    "7248ccea": 28231, "08765b22": 28232, "320eb437": 28233, "2778854e": 28234, "87f5ea80": 28235, "d141b2f7": 28236, "49f384ce": 28237, "ef4cf365": 28238,
    "ca485aad": 28239, "3038ed1b": 28240, "4404574e": 28241, "858c35dd": 28242, "1560d2e3": 28243, "42462a2b": 28244, "43f0bb4c": 28245, "fc91e854": 28246,
    "869c09c2": 28247, "eb412f80": 28248, "2004b29e": 28249, "0f4384d0": 28250, "b1b2571f": 28251, "66763ec8": 28252, "c7d8ed91": 28253, "1237c65f": 28254,
    "fb8c263f": 28255, "00dd7cd1": 28256, "af85d070": 28257, "cf4a1401": 28258, "9c20c9a6": 28259, "d4838f3b": 28260, "d984d465": 28261, "75aeb47b": 28262,
    "e17a1401": 28263, "e71df54b": 28264, "ab38fdbe": 28265, "49f2e565": 28266, "41efb7e7": 28267, "51f6f742": 28268, "c0dd5a66": 28269, "9e1cb389": 28270,
    "1207f6a2": 28271, "454c07a9": 28272, "78f4a952": 28273, "86ae13a4": 28274, "0c38eb55": 28275, "25f32556": 28276, "1459bdd4": 28277, "ce1b9a87": 28278,
    "acc65748": 28279, "8f60076f": 28280, "ca3f7cc7": 28281, "ad76f42a": 28282, "21a3f3ab": 28283, "37b76094": 28284, "6029319c": 28285, "f0b96b53": 28286,
    "ae12c504": 28287, "c21aaadf": 28288, "27ba5ca7": 28289, "62fa373b": 28290, "f2ce4f53": 28291, "518a8689": 28292, "3f9f30c1": 28293, "1cfb4028": 28294,
    "a3d23e8e": 28295, "cc282a8b": 28296, "9bbf3c34": 28297, "65420f1b": 28298, "4b449143": 28300, "8770ecb9": 28301, "5874d383": 28302, "c3069f1d": 28303,
    "9900ece4": 28304, "00d86caa": 28305, "b3b5789f": 28306, "685c8cff": 28307, "6f4f14ed": 28308, "e79df8fb": 28309, "78a109fd": 28310, "82ebf892": 28311,
    "80c3c101": 28312, "0942701b": 28313, "8515ee29": 28314, "efc69859": 28315, "a6b648ad": 28316, "e3df6527": 28317, "c38f8af4": 28318, "e3fde748": 28319,
    "f2ebe4ff": 28320, "3927954b": 28321, "c574a5d0": 28322, "0a08c6a6": 28323, "700fb363": 28324, "24f63b9c": 28325, "5b54354f": 28326, "dfe9b7f5": 28327,
    "3305eb3f": 28328, "dd3b80ef": 28329, "9326d344": 28330, "5693ae26": 28331, "be3f26ce": 28332, "c69739b8": 28333, "23c5c62e": 28334, "0fea94c3": 28335,
    "6955388f": 28336, "f3d7822a": 28337, "aa312a0c": 28338, "427a00fd": 28339, "3beae682": 28340, "b204be34": 28341, "7e485920": 28342, "0cc94805": 28343,
    "0db7f984": 28344, "c1b27aab": 28345, "1b3e3104": 28346, "ce86bd3b": 28347, "b4c00ef6": 28348, "7ab68ae9": 28349, "35bbca59": 28350, "ec91e866": 28351,
    "f9da753c": 28352, "a41332a1": 28353, "b01cad45": 28354, "35bc0fd8": 28355, "8970bd42": 28356, "2101c760": 28357, "dc140726": 28358, "6c45f113": 28359,
    "0f1a9fd8": 28360, "aa7ca631": 28361, "a64d9045": 28362, "fcb37327": 28363, "8683b83c": 28364, "6eacb982": 28365, "046d4d99": 28367, "d0eadcf2": 28368,
    "e4fc44ad": 28369, "a82ce14c": 28371, "187ca503": 28372, "f6f4c55f": 28373, "a0a7d718": 28374, "30c67eb6": 28375, "c9954129": 28376, "7e9318e7": 28377,
    "bfd56fd5": 28378, "d39d5b60": 28379, "cdccd910": 28380, "03269978": 28381, "c99db6d9": 28382, "935a0188": 28383, "cc1ef2c0": 28384, "35fc7ccd": 28385,
    "b94d8a27": 28386, "1a8f724d": 28387, "835bc54c": 28388, "d42a03ea": 28389, "e37a0273": 28390, "a64188a5": 28391, "c386b00f": 28392, "e8c59f01": 28393,
    "6a928d31": 28394, "6a3a1267": 28395, "3f38f917": 28396, "fc5702bc": 28397, "e05bc557": 28398, "4508fe98": 28399, "0b57c05c": 28400, "e75d8214": 28401,
    "4e51dd62": 28402, "b30f7ba0": 28403, "e252df88": 28404, "00e7a0f0": 28405, "314711ed": 28406, "40e11e1d": 28407, "22e991c2": 28408, "37a5d33d": 28409,
    "eb3943d2": 28410, "aeb97a23": 28411, "640ebc44": 28412, "fc35b4c5": 28413, "69a8df9f": 28414, "40564cef": 28415, "39d7f3ca": 28416, "a0d293de": 28417,
    "c11ab05c": 28418, "2179182b": 28419, "a5f59c60": 28420, "d2cb03bb": 28421, "edfffb00": 28422, "8f1b59e8": 28423, "b157e590": 28424, "2b7ee3f9": 28425,
    "9ab4043a": 28426, "19a86f36": 28427, "441c173f": 28428, "67959a7d": 28429, "8e97ba8b": 28430, "a48d77c5": 28431, "9a829c39": 28432, "b7d9c18f": 28433,
    "6b83417e": 28434, "6985016a": 28435, "999f2b8b": 28436, "cf7b32f1": 28437, "d87d3e5b": 28438, "3441b983": 28439, "7821a100": 28440, "4fca43db": 28441,
    "b740b4d8": 28442, "a3f212b9": 28443, "7d2c8b0e": 28444, "90b8c34c": 28445, "bbef199e": 28446, "880bfc8a": 28447, "e9452701": 28448, "996f9699": 28449,
    "4b92bef4": 28450, "7ac7d78b": 28451, "33c4cedb": 28452, "e8e57d65": 28454, "0d9af094": 28455, "5331e3b2": 28456, "f9ad261c": 28457, "ff5831dd": 28458,
    "719f96d5": 28459, "4caf44da": 28460, "3af93fae": 28461, "4e0359b5": 28462, "e19c00e7": 28463, "77ecc170": 28464, "a5804aef": 28465, "aaee27e1": 28466,
    "8cd92a4b": 28467, "c0b33619": 28468, "6dfab8b8": 28469, "8d484dfc": 28470, "36937aff": 28471, "4c5ce99f": 28472, "36e0b7a6": 28473, "b3d25b0f": 28474,
    "3761072b": 28475, "d74f95b6": 28476, "c1401e49": 28477, "3b5192a7": 28478, "5f570a0b": 28479, "3993836a": 28480, "09dff93a": 28481, "9e5fe266": 28482,
    "ce2405eb": 28483, "b7f4d007": 28484, "4614a9c9": 28485, "8998efe1": 28486, "f6533005": 28487, "0ed89287": 28488, "8ccb00c4": 28489, "9323889f": 28490,
    "05437fcb": 28491, "490d5d26": 28492, "eb8ed65c": 28493, "bb6e4c1d": 28494, "82a62561": 28495, "71d0cd98": 28496, "5c35e350": 28497, "2c7cd159": 28498,
    "3d113f51": 28499, "2ac4224d": 28500, "d0e035d3": 28501, "0d15aeb9": 28502, "142cf794": 28503, "604631d6": 28504, "f88fbcf6": 28505, "4511544a": 28506,
    "6f4f7b43": 28507, "7f8c2d52": 28508, "752a2860": 28510, "c0de87fa": 28511, "9b8b2628": 28512, "dd33f531": 28513, "6b0e304f": 28514, "3b06e4e1": 28515,
    "a8eacfa5": 28516, "7c85edbb": 28517, "79d965d4": 28518, "913134a7": 28519, "062a0d71": 28520, "ecde17d3": 28521, "1d174135": 28522, "f8a88361": 28523,
    "1c6e2bdc": 28524, "94ed0b88": 28525, "74efa86d": 28526, "306a4e5b": 28527, "5e817283": 28528, "c4db11fd": 28529, "775a5acd": 28530, "1bde7a54": 28531,
    "2cf255fc": 28532, "0d8d4d44": 28533, "3baee9b8": 28534, "539a5211": 28535, "babef681": 28536, "37fad096": 28537, "a9c09826": 28538, "a6f4aa00": 28539,
    "9b1508a6": 28540, "4808755a": 28541, "6d960220": 28542, "aa178989": 28543, "4d1af4df": 28544, "8b2f7452": 28545, "a3b8e189": 28546, "a27f13c9": 28547,
    "a7a2d064": 28548, "1838fb13": 28549, "10dd853f": 28550, "a57fe914": 28551, "6e2dddc1": 28552, "3f2ee9dc": 28553, "8b291bf5": 28554, "b367aa36": 28556,
    "fee1d5dc": 28557, "e6a879bd": 28558, "4589730e": 28559, "6a6d4e8e": 28560, "897bc5aa": 28561, "ba3efcc6": 28562, "b9b3f8ab": 28563, "ba6c85ff": 28564,
    "2ea6cff7": 28565, "9ab1a153": 28566, "6fe5cc62": 28567, "f107be1e": 28568, "270986b6": 28569, "48f6da21": 28570, "6c709649": 28571, "7b487aee": 28572,
    "13c12c47": 28573, "21baccdd": 28574, "358bfe88": 28575, "2e95a7a3": 28576, "3c367711": 28577, "517bf19f": 28578, "e7e3377f": 28580, "a367f9cf": 28581,
    "862ed816": 28582, "18f81ea9": 28583, "3081d5c5": 28584, "14d296a2": 28585, "78d92deb": 28586, "34a8d6d9": 28587, "57ba7e08": 28588, "d8caee9c": 28589,
    "8514adf7": 28590, "90ec0430": 28591, "157bddb2": 28592, "a8ccb985": 28593, "12ab244c": 28594, "fd28dd42": 28595, "3a23cefc": 28596, "9d253077": 28597,
    "93bab1de": 28598, "297054ae": 28599, "3757ef2e": 28600, "922de9ce": 28601, "7d3ebc67": 28602, "33e8fe5b": 28603, "97c234ae": 28604, "800cd355": 28605,
    "a775eeac": 28606, "1cc9874c": 28607, "a53159a5": 28608, "afb3c4fb": 28609, "8e28ef93": 28610, "d0955780": 28611, "f27903c3": 28612, "3b25b92d": 28613,
    "bd08524f": 28614, "72fa8e36": 28615, "7702f41f": 28616, "81ece8d1": 28617, "51743db2": 28618, "c4d8a9dd": 28619, "06210c54": 28620, "c4c05806": 28621,
    "8ae25fde": 28622, "82f8a6b6": 28623, "7e2dc66c": 28624, "4925209f": 28625, "db2affdb": 28626, "551fedd6": 28627, "c6fdc0f4": 28628, "7d491af2": 28629,
    "3024862f": 28630, "4c90db8f": 28631, "7c73c964": 28632, "aa84f10b": 28633, "ff89a86d": 28634, "04571d98": 28635, "016937f9": 28636, "0269c384": 28637,
    "ee0f02a3": 28638, "5b64ba14": 28639, "f0e9b62b": 28640, "cf89387c": 28641, "8bfac15d": 28642, "6878ae01": 28643, "2ef5b04a": 28644, "090cc12f": 28645,
    "c5068967": 28646, "9f165a81": 28647, "2e1b5377": 28648, "623f6fd8": 28649, "8389f247": 28650, "fd676a50": 28651, "5684a8fb": 28652, "9fbbf93d": 28653,
    "7f88d398": 28654, "a9eaf6ef": 28655, "830ae4b6": 28656, "63bdf078": 28657, "df328984": 28658, "a03f0e8c": 28659, "73e9c2d7": 28660, "815d93ac": 28661,
    "173bcec9": 28662, "835c4ef5": 28663, "07872e44": 28664, "e48fccda": 28665, "6e6edc15": 28666, "91aec717": 28667, "8dd1f9b0": 28668, "73df4d28": 28669,
    "f1e5d2c1": 28670, "fa0c4b3f": 28671, "c30a1bb4": 28672, "d5dcfd3e": 28673, "7eebbb39": 28674, "3b6e26f4": 28675, "ad581c6a": 28677, "177bce23": 28678,
    "9f7969bb": 28679, "27430fee": 28680, "046b958c": 28681, "a6b716d5": 28682, "945fd039": 28683, "0b743f32": 28684, "e616f823": 28685, "b3617ffa": 28686,
    "ef3a1b2a": 28687, "c08693f7": 28688, "7618de86": 28689, "5ac32903": 28690, "6e458959": 28691, "df60ebb4": 28692, "12cd0907": 28693, "02e16ac3": 28694,
    "b9e2b440": 28695, "9a00cc08": 28696, "9b216f45": 28697, "5614a1a6": 28698, "afe2c6db": 28699, "eff0ea36": 28700, "7e24babf": 28701, "77df105a": 28702,
    "9ae7aaef": 28703, "fc30c051": 28704, "6a9eae23": 28705, "eb28af99": 28706, "0853cc21": 28707, "baeb2df2": 28708, "514af34e": 28709, "615c86ab": 28710,
    "70165e53": 28711, "59e127bd": 28712, "5d7427ac": 28713, "501402f0": 28714, "6295f57d": 28715, "a2ef76b6": 28716, "2c6ff606": 28717, "8413fe05": 28718,
    "a05832a0": 28719, "71404ec7": 28720, "7b211763": 28721, "05e3eb08": 28722, "1e3db1af": 28723, "b1641e55": 28724, "4d1d74c9": 28725, "e493fc93": 28726,
    "db097909": 28727, "d486e41a": 28728, "b1f10f10": 28729, "93e6e37a": 28730, "4ef6b065": 28731, "1f168b60": 28732, "187a925a": 28733, "927c85d0": 28734,
    "91c49220": 28735, "820adb6e": 28736, "8aae0d10": 28737, "d5a16d63": 28738, "7d7f9e2e": 28739, "38aaf8f0": 28740, "b016dcf9": 28742, "1688597f": 28743,
    "d3830e2a": 28744, "15b904f7": 28745, "e732d10a": 28746, "228553d8": 28747, "38df7590": 28748, "695ff692": 28749, "2bc0ab48": 28750, "162c085b": 28751,
    "a72326ce": 28753, "88a7d80f": 28754, "44a12ac9": 28755, "92190bdc": 28756, "f207daf5": 28757, "8a7ce284": 28758, "00d3481e": 28759, "7c8650f2": 28760,
    "1327bf42": 28761, "dc235ba6": 28762, "ea70abd3": 28763, "86bb397a": 28764, "2ba34918": 28765, "5f3c9d52": 28766, "4cac1ea2": 28767, "6d4e3f49": 28768,
    "7c03897f": 28769, "22e2894f": 28770, "47483a59": 28771, "f427cfcf": 28772, "36bbcab6": 28773, "ae062453": 28774, "f6200e99": 28775, "2f306093": 28776,
    "d039d734": 28777, "6ba3a21c": 28778, "ad3aed01": 28779, "ae49b2a5": 28780, "ae148fbc": 28781, "0252b2e5": 28782, "a97a2fbe": 28783, "1c9c03b1": 28784,
    "7ec7ceff": 28785, "b7613176": 28786, "a6c7f4ad": 28787, "ad8ce7c1": 28788, "4d9997b4": 28789, "677dc1fb": 28790, "ae03ea38": 28791, "0adad4cb": 28792,
    "b5a92713": 28793, "e8304d14": 28794, "84fd27b7": 28795, "7114fb22": 28796, "8bf979b9": 28797, "7e44d2e3": 28798, "c4b5b1e2": 28799, "da4e168a": 28800,
    "3fd3504b": 28801, "614775c1": 28802, "75d890a1": 28803, "36f44c52": 28804, "97d06b99": 28805, "a571acc9": 28806, "d4c2fcbb": 28807, "d9e5fad0": 28808,
    "039579a0": 28809, "b6835aa9": 28810, "99efe0e5": 28811, "3486c33f": 28812, "392aab5f": 28813, "e4a62eb5": 28814, "62db1d6a": 28815, "b0f53c94": 28816,
    "707a3af5": 28817, "d0e9bddb": 28818, "27881a89": 28819, "9b0e8635": 28820, "14ec1967": 28821, "c65c8244": 28822, "7762987a": 28823, "8619c2d4": 28824,
    "523e533d": 28825, "56afebc7": 28826, "4f3da5ae": 28827, "2e62befc": 28828, "eea07f0a": 28829, "2055c061": 28830, "6afdbc73": 28831, "ade259a3": 28832,
    "b6d4afa4": 28833, "3ef45924": 28834, "397d54a2": 28835, "e6a681e9": 28836, "e9df715d": 28837, "aba0b625": 28838, "a712c5e0": 28839, "ba01bd53": 28840,
    "82b9d20d": 28841, "6849706c": 28842, "e77462de": 28843, "b1f36c75": 28844, "b2a8259d": 28845, "89381b71": 28846, "f104fd11": 28847, "7ac5d1a6": 28848,
    "76f13d7b": 28849, "4535040e": 28850, "34d4186a": 28851, "28553bec": 28852, "c18ce1d6": 28853, "a8eb12d1": 28854, "ca34b605": 28855, "84c3d581": 28856,
    "07710559": 28857, "e2bd8c19": 28858, "c73cc48c": 28859, "86e196ec": 28860, "4f733481": 28861, "579a7d7b": 28862, "170f66ca": 28863, "894f7358": 28864,
    "9b6298e0": 28865, "7a892683": 28866, "07f4bbff": 28867, "b190cd32": 28868, "4fd87edc": 28869, "ae821e8d": 28870, "1c621896": 28871, "a7ab4cc5": 28872,
    "0405d68f": 28873, "2f524223": 28874, "093fc323": 28875, "0b114009": 28876, "001b1dca": 28877, "8ac2def1": 28878, "cb1b5867": 28879, "58832c0e": 28880,
    "b57f6fbb": 28881, "c0673438": 28882, "8191b79a": 28883, "ea1a08cd": 28884, "ab079b77": 28885, "b15b0c10": 28886, "716892b7": 28887, "945d7ca6": 28888,
    "0259e147": 28889, "4c6e9d6c": 28890, "4959ad2e": 28891, "88a2f70a": 28892, "b5b71dbf": 28893, "21ac6ab7": 28894, "2dfaaef7": 28895, "604c879e": 28896,
    "b8fcebb8": 28897, "1a8e7a7a": 28898, "3ac0dac9": 28899, "d581d72b": 28900, "fe3cc581": 28901, "1bab8190": 28902, "92714b56": 28903, "fadff7f1": 28904,
    "1bd0a8f2": 28905, "f08aae35": 28906, "b59431c8": 28907, "126496f9": 28908, "7907099c": 28909, "7d67ab11": 28910, "fdb574b1": 28911, "a3e865a6": 28912,
    "f72cb4d3": 28914, "f874159f": 28915, "8cc3d730": 28916, "7ba5b9ef": 28917, "feb9c2e5": 28918, "562e36f9": 28919, "9ce47e09": 28920, "6eb69c6b": 28921,
    "f98fb91a": 28922, "abcbad6a": 28923, "a72d0464": 28924, "580d9669": 28925, "9ec47162": 28926, "f0984bf4": 28927, "70b0f00d": 28929, "91ffe9c8": 28930,
    "cb93aa7e": 28931, "badbc9b5": 28932, "135170dc": 28933, "d53e4c34": 28934, "303138f1": 28935, "2b9aee94": 28936, "815de952": 28937, "6efe1188": 28938,
    "6feb5394": 28939, "7e7f27f7": 28940, "e857d394": 28941, "be8c219c": 28942, "7c8e4172": 28943, "4547ca4a": 28944, "84dd5dad": 28945, "cb0bdc85": 28946,
    "929307a7": 28947, "e1f1364b": 28948, "d0ab39c5": 28949, "ee138377": 28950, "c280c3b3": 28951, "d7fe254f": 28952, "77fd31ac": 28953, "5000acbf": 28954,
    "3f37597a": 28955, "151abf8e": 28956, "0bdad5dc": 28957, "7082cc57": 28958, "da3b4f53": 28959, "00795916": 28960, "f203935b": 28961, "a04936cf": 28962,
    "cea57d57": 28963, "fa264eb2": 28964, "b8e2a237": 28965, "4c69f1b0": 28966, "a5d89e59": 28967, "a53157cf": 28968, "9573d9d3": 28969, "abb27891": 28970,
    "d2b12281": 28971, "7db7c936": 28972, "1cc17bf3": 28973, "9fc0e65a": 28974, "9db144de": 28975, "4e1eb11d": 28976, "0507ad2f": 28977, "0ac00dc7": 28978,
    "b58af8b9": 28979, "c957356a": 28980, "e446f1b8": 28981, "e043fad7": 28982, "c11984d2": 28983, "099fe60a": 28984, "82cb1867": 28985, "eef92b5d": 28986,
    "7cd2527f": 28987, "c3b75561": 28988, "9d034eb4": 28989, "b96a546e": 28990, "f8f4819f": 28991, "8144380f": 28992, "0e53635e": 28993, "4804b358": 28994,
    "85bfa8ca": 28995, "c80f1d32": 28996, "e8177dc2": 28997, "53ddc732": 28998, "344d4ee5": 28999, "3fed7595": 29000, "66940e5f": 29001, "1ea3db56": 29002,
    "3517c04d": 29003, "1196b8ce": 29004, "c154e2ab": 29005, "bb4a1f05": 29006, "2102f92f": 29007, "f939edf5": 29008, "2b998ba6": 29009, "07c5c4b5": 29010,
    "283d4752": 29011, "e5cbc337": 29012, "0783e099": 29013, "2cc1df4e": 29014, "9afea3ea": 29015, "496d511f": 29016, "0888f80f": 29018, "65c7a9d7": 29019,
    "72bc5500": 29020, "9c005f51": 29021, "1640c91a": 29022, "1610e5f1": 29023, "7b48bb49": 29025, "8c2f9665": 29026, "123d341b": 29027, "8406401e": 29028,
    "d6419d0b": 29029, "c73f71ea": 29030, "dc915426": 29031, "ed53138e": 29032, "774250fb": 29033, "7e53aaf2": 29034, "6cd45b8a": 29035, "cdc81073": 29036,
    "b08a14c4": 29037, "a780a16d": 29038, "0d3085f9": 29039, "c37666db": 29040, "5a39eb51": 29041, "c218faf4": 29042, "841a9f34": 29043, "79e8508a": 29044,
    "41415a3c": 29045, "f989461a": 29046, "b64f5b59": 29047, "8d7e1d5e": 29049, "42ea9ade": 29050, "322ac9ac": 29051, "78fe4bb7": 29052, "06874f54": 29053,
    "f9f0b2b3": 29054, "3b1391a0": 29055, "3cbd817e": 29056, "5e14ede2": 29057, "138e2f3a": 29058, "9020424f": 29059, "ed2c154b": 29060, "fcf0fbea": 29061,
    "62d7e03a": 29062, "3d203f2c": 29063, "67678c16": 29064, "5008e6e9": 29065, "c9f84608": 29066, "a8514c5d": 29067, "3fed11c7": 29068, "3376224d": 29069,
    "f1230fa6": 29070, "f8fc41f4": 29071, "c50688c0": 29072, "c3e95853": 29073, "26b83790": 29074, "221c9799": 29075, "5fd62732": 29076, "fd0942ad": 29077,
    "9bd57276": 29078, "9f76b8dd": 29079, "9e58662b": 29080, "b6661681": 29081, "460645ff": 29082, "e3aa70f8": 29083, "8fd0c7a1": 29084, "49cd17e9": 29085,
    "02b64d82": 29086, "038dc55b": 29087, "a87eb37e": 29088, "1b0d45d5": 29089, "3ab526e5": 29090, "5510ab03": 29091, "1372820c": 29092, "a9d5123b": 29093,
    "a9569182": 29094, "32d1ee85": 29095, "a1c0aae3": 29096, "e5c46333": 29097, "e80a55e7": 29098, "ec9a2962": 29099, "dd2378a7": 29100, "6416657b": 29102,
    "3f996db8": 29103, "568d800d": 29104, "66de9978": 29105, "9b3ba523": 29106, "1b5d8fde": 29107, "2773fbde": 29108, "f7b3f8c3": 29109, "dd5099cc": 29110,
    "1993853b": 29111, "9e828aad": 29112, "c9e0b531": 29113, "6a66d1d9": 29114, "88840fba": 29115, "97c63a71": 29116, "6ad18747": 29117, "57646d98": 29118,
    "57a09af5": 29119, "68df0bc6": 29120, "02502592": 29121, "68b98afe": 29122, "6d9cf17b": 29123, "f322bab3": 29124, "bd67796b": 29125, "268d9345": 29126,
    "d3d9da6f": 29127, "ef0c6312": 29128, "34eef4ff": 29129, "240efa30": 29130, "f4d097d2": 29131, "324549cb": 29132, "7291e4b8": 29133, "0a405fbc": 29134,
    "860861ec": 29135, "eb201a56": 29136, "57b47136": 29137, "1bf591d5": 29138, "726638f6": 29139, "978725e6": 29140, "8bd0feac": 29141, "57f326eb": 29142,
    "46dadbe7": 29143, "2b497967": 29144, "d8380c7b": 29145, "d30c600f": 29146, "2002a9af": 29147, "3fdb1da2": 29148, "83db39ca": 29149, "ed8366c9": 29150,
    "87701fae": 29151, "f01d5798": 29152, "917eb684": 29153, "b0f9c7da": 29154, "809f22d7": 29155, "031b2b6b": 29156, "a68f443a": 29157, "aa5b6c8d": 29158,
    "c4ff322d": 29159, "41701bf6": 29160, "41a73370": 29161, "fbc2cad5": 29162, "7ee1c8f9": 29163, "e8c6ec46": 29164, "d8f51c54": 29165, "856ed555": 29166,
    "e9e24b9a": 29167, "0cfd3c28": 29168, "0c052e20": 29169, "a6b13ebe": 29170, "286c8c44": 29171, "6a71dee7": 29172, "83ac4706": 29173, "f9c71ce1": 29174,
    "5a17e617": 29175, "d3cf3756": 29176, "a97933af": 29177, "34f7622a": 29178, "b501063d": 29179, "7b06b8b2": 29180, "67a98880": 29181, "e1d873ed": 29182,
    "1b4d52ac": 29183, "67a0d1d6": 29184, "9fd78e6e": 29185, "ef0b27f3": 29186, "03bfd5e6": 29187, "55ba981c": 29188, "c2011b32": 29189, "e7f3be10": 29190,
    "c100ac1d": 29191, "79e91333": 29192, "6035bf8d": 29193, "4fd86764": 29194, "621fea78": 29195, "a2b2fa39": 29196, "6bed3c5d": 29197, "cf23c55f": 29198,
    "af66e72f": 29199, "3c48f9c4": 29200, "a2035359": 29201, "5348f1f1": 29202, "2b4ec209": 29203, "755cf045": 29204, "5d8e52c0": 29205, "27e25046": 29206,
    "1166e254": 29207, "28ae86ed": 29208, "12c06e9e": 29210, "180131f2": 29211, "bae90861": 29212, "b7cfb33f": 29213, "e1c5a50f": 29214, "9503c2ec": 29215,
    "de004a2e": 29216, "5694f319": 29218, "a245d47d": 29220, "d27aebd1": 29221, "52d37bf4": 29222, "debb2718": 29223, "c149e63a": 29224, "2fea4359": 29225,
    "27cc17c6": 29226, "1546754c": 29227, "45ebcf71": 29228, "1c681e6b": 29229, "92865ad8": 29230, "b8f55236": 29231, "ee658990": 29232, "f4258d62": 29233,
    "41d9b301": 29234, "969fa85c": 29235, "aca6cce4": 29236, "b372ff70": 29237, "19adadbe": 29238, "7c2c7527": 29239, "24976b1d": 29240, "696321dc": 29241,
    "cfe97407": 29242, "643a30bd": 29243, "929e2ca7": 29244, "17a121f6": 29245, "99e1a958": 29246, "bd2f921e": 29247, "a1041e98": 29248, "74ae7584": 29249,
    "33e31be0": 29250, "f365ab93": 29251, "30b15209": 29252, "42a71c27": 29253, "88d93226": 29254, "2850f47f": 29255, "e6f14f86": 29256, "0ca32d4a": 29257,
    "169c648e": 29258, "932f1aa6": 29259, "f4e8cedb": 29260, "af07171b": 29261, "57560f4f": 29262, "aa308982": 29263, "c57aae27": 29264, "dce62206": 29265,
    "01c83b24": 29266, "e4c650c4": 29267, "a7eae518": 29268, "e731ade2": 29269, "7f67fbed": 29271, "1190c4b2": 29272, "1a76656b": 29273, "13b0989a": 29274,
    "32c81a39": 29275, "59ba416a": 29276, "ebd3b680": 29277, "55eb14ad": 29278, "caff0b87": 29279, "d2161066": 29280, "1bc924bf": 29281, "1ab14bd0": 29282,
    "3273c3eb": 29283, "7fc60b99": 29284, "7b3e00e1": 29285, "044b51a3": 29286, "be6e8541": 29287, "56750df7": 29288, "dc08e480": 29289, "602af651": 29290,
    "c96d3881": 29291, "63f447b1": 29292, "6f55fbfa": 29293, "6c9f26bd": 29294, "05a68cad": 29295, "54010b71": 29296, "e9caeb76": 29297, "28e864a6": 29298,
    "2955e020": 29299, "8051c2bc": 29300, "28f0fa8f": 29301, "ba834b89": 29302, "3d2a690d": 29303, "68bb5aba": 29304, "ffd2235f": 29305, "fde8c3e9": 29306,
    "93d574ec": 29307, "51c5d8e1": 29308, "95bfe3a1": 29309, "ed5e74b8": 29310, "5ee726c9": 29311, "baa56f3b": 29312, "844208ec": 29313, "dd943c17": 29314,
    "f941f01b": 29315, "621c2f35": 29316, "ad0c0bee": 29317, "7f2c52d6": 29318, "0918ae8c": 29319, "cb839e4a": 29320, "bf2191b7": 29321, "231e0ec4": 29322,
    "f1df7a91": 29323, "b60efbf7": 29324, "62739e69": 29325, "52e4dd15": 29326, "d13a3ea3": 29327, "8e8aafe7": 29328, "376bc081": 29329, "f0d02c7f": 29330,
    "609cc46c": 29331, "eb5a3bfb": 29332, "8cac6df5": 29333, "9a1bf054": 29334, "ecb05fe6": 29335, "bfba849e": 29336, "82e6b0fe": 29337, "d85d19c3": 29338,
    "0b54ccdf": 29339, "f8efb321": 29340, "80725b59": 29341, "a90f0ad4": 29342, "562aa8fb": 29343, "46e17f1b": 29344, "17780d3b": 29345, "49222ac1": 29346,
    "8d75b786": 29347, "8186f20c": 29348, "19576ac3": 29349, "7f18080f": 29350, "81a23044": 29351, "8ed3f819": 29352, "42aee128": 29353, "8ab007d1": 29354,
    "391b9891": 29355, "832ff13c": 29356, "88fe14a5": 29357, "c474d6e4": 29358, "7454961f": 29359, "42d7d1bc": 29360, "695009ac": 29361, "d1982b4a": 29362,
    "e6185f95": 29363, "2712b1ba": 29364, "71c6af5f": 29365, "c654a87a": 29366, "662454ec": 29367, "5137544d": 29368, "747f17aa": 29369, "bfe43e87": 29370,
    "026f5bba": 29371, "fbd2cb1f": 29372, "27898e17": 29373, "b921bec8": 29374, "ff14182b": 29375, "14184d0c": 29376, "60864d8d": 29377, "b4ad3245": 29378,
    "0c9f81e5": 29379, "d4a17985": 29380, "573d7da2": 29381, "941b7987": 29382, "99501e01": 29383, "b91c899a": 29384, "04c3eb4a": 29385, "ab3489c2": 29386,
    "b9898d8e": 29387, "0a770227": 29388, "16fd76b4": 29389, "aa705846": 29390, "811b70fe": 29391, "49473d07": 29392, "0c1f01d4": 29393, "6f208818": 29394,
    "34702c90": 29395, "c1f57123": 29396, "a0c7fbf3": 29397, "7a7937e7": 29398, "9986aa83": 29399, "75c7e10e": 29400, "b47d89a8": 29401, "0580e592": 29402,
    "5e128c70": 29403, "b064c103": 29404, "b1426ff6": 29405, "dc0b08a1": 29406, "342ed6c3": 29407, "769b122d": 29408, "010cd0a6": 29409, "1f67766e": 29410,
    "63dc2181": 29411, "bfde0955": 29412, "95b74b09": 29413, "1be63434": 29414, "c7a1ec36": 29415, "fd24c4ad": 29416, "5009b95c": 29417, "b1e71827": 29418,
    "d36cf9b4": 29419, "ec93237b": 29420, "2ace4e99": 29421, "0675eb76": 29422, "ae776fb1": 29423, "41f8756c": 29424, "8c1c6ed8": 29426, "e53048c1": 29427,
    "2a8781c7": 29428, "ea714084": 29429, "eaebd9b9": 29430, "6390af0c": 29431, "02a817ee": 29432, "7f92d8b6": 29433, "137db8e3": 29434, "f2738973": 29435,
    "ecb258dc": 29436, "8b7425b9": 29437, "774b04fc": 29438, "cd056a17": 29439, "77a9a1b3": 29440, "0cd9c806": 29441, "5d0bd362": 29442, "c3f58f4c": 29443,
    "80bdc6ac": 29444, "a0dff283": 29446, "c6537d37": 29447, "e92063c7": 29448, "752d7369": 29449, "49bb6948": 29450, "1dcadd66": 29451, "0da8ff98": 29452,
    "d25083ee": 29453, "7cdecfad": 29454, "72a058cd": 29455, "58e66e83": 29456, "61c6144e": 29457, "26dbd15d": 29458, "a18dc1ef": 29459, "5ff84dcf": 29460,
    "ac6bc768": 29461, "ab86ec28": 29462, "2d8baacb": 29463, "99d1a25c": 29464, "25d32ba4": 29465, "48a3a5c7": 29466, "5e48b5e5": 29467, "a85dcb77": 29468,
    "4d27f5ab": 29469, "c4bb30bd": 29470, "67fb184d": 29471, "0402dcdf": 29472, "4cd57c95": 29473, "c58660ee": 29474, "40b033b3": 29475, "0f2bcd89": 29476,
    "95826bef": 29477, "d33d4ff7": 29478, "6436003a": 29479, "4e552bf2": 29480, "1764bcb0": 29481, "a059fb8f": 29482, "b0e7f938": 29483, "52b5689c": 29484,
    "9b8fd7bf": 29485, "20a07649": 29486, "182fc568": 29487, "35ec9e35": 29488, "06836e01": 29489, "0ab9037c": 29490, "59e9a098": 29491, "2cb6f0ad": 29492,
    "aacf2ab1": 29493, "aa90da16": 29494, "81f0df2c": 29495, "086d82d7": 29496, "f76245f1": 29497, "6c4e8fab": 29498, "6cb1fe0c": 29499, "c31a1e64": 29500,
    "871010b6": 29501, "7f49d4e5": 29502, "b67fecc1": 29503, "d2649292": 29504, "7b124ce4": 29505, "c9873dd3": 29506, "74a79731": 29507, "bcf7243f": 29508,
    "990b3e78": 29509, "288407df": 29510, "c1302939": 29511, "039985a0": 29512, "7f068caf": 29513, "cf39000d": 29514, "2683c980": 29515, "eeefeb07": 29516,
    "aca2865f": 29517, "b7ad8493": 29518, "4b0284c9": 29519, "515cde0c": 29520, "57549c67": 29521, "4b204056": 29522, "3a247b1e": 29523, "1a5f2ceb": 29524,
    "1e7e0e0b": 29525, "2f630a98": 29526, "9afef4db": 29527, "e33e66f4": 29528, "e9e32c54": 29529, "b4329677": 29530, "4d3dae07": 29531, "8d141711": 29533,
    "8c4e51ab": 29534, "cab0b944": 29535, "e3e77d73": 29536, "df0fa7fe": 29537, "7c4f70ba": 29538, "765bd41a": 29539, "e5dac93c": 29540, "ed2eb6d7": 29541,
    "88e33382": 29542, "b4864fc2": 29543, "9b01da7d": 29544, "54eb1404": 29545, "278be78a": 29546, "8ca68977": 29547, "085e62ad": 29548, "c7bf6c0b": 29549,
    "3b38a618": 29550, "7846e4a2": 29551, "5503e7f8": 29552, "9d8e845a": 29553, "dd91d87b": 29554, "abb95b02": 29555, "2650542a": 29556, "900133fd": 29557,
    "6ac02e11": 29558, "3d5d9742": 29559, "ecbc8d4e": 29560, "2b50abba": 29561, "8b1fdf46": 29562, "eacdd026": 29563, "4867d8ae": 29564, "f9389a4a": 29565,
    "9b5eedc9": 29566, "498def50": 29567, "25fb0dd9": 29569, "2f56d35a": 29570, "dba0a1f0": 29571, "d9fc3f58": 29572, "4daf61c9": 29573, "09481191": 29574,
    "61ea9ef2": 29575, "26e50db6": 29576, "107784e6": 29577, "f671ab0b": 29578, "4c0ef7c7": 29579, "a58b262e": 29580, "bfba1eaa": 29581, "086a1731": 29582,
    "00cbec2e": 29583, "80c1dbfb": 29584, "5ac264fe": 29585, "3107d094": 29586, "0df8bb8b": 29587, "c2e9fa28": 29588, "896405f1": 29589, "78591be6": 29590,
    "f6d5c36f": 29591, "3bb0a731": 29592, "55db891f": 29593, "89e07c61": 29594, "4dcd1aeb": 29595, "98af80f6": 29596, "dd9f3d65": 29597, "b95448bf": 29598,
    "916edb36": 29599, "aa136f27": 29600, "a2661b9d": 29601, "375faeb3": 29602, "a33b2c17": 29603, "ef18873e": 29604, "12c331a4": 29605, "1ab98b34": 29606,
    "80e473de": 29607, "479f55ed": 29608, "82ac28ee": 29609, "c66c0423": 29610, "858908b2": 29611, "9cfd414e": 29612, "4b95b22f": 29613, "257f6a57": 29614,
    "5da444f4": 29615, "a8433e69": 29616, "45825d9b": 29617, "d2875508": 29618, "e3374772": 29619, "568235c8": 29620, "5e83ec28": 29621, "e3e7064f": 29622,
    "a4275f09": 29623, "f40dab63": 29624, "84134bc1": 29626, "66e41185": 29627, "a4edb493": 29628, "69e21f7b": 29629, "4421068e": 29630, "798301f2": 29631,
    "6fdbc03a": 29632, "adfca870": 29633, "13b71992": 29634, "2189b795": 29635, "a23cc443": 29636, "5bf569db": 29637, "6629410d": 29638, "e41fb2cd": 29639,
    "5702d034": 29640, "b6a6efdd": 29641, "7352e29a": 29642, "361fc99e": 29643, "37fa6f0b": 29644, "90cebe33": 29645, "59df7fb2": 29646, "e476fd8e": 29647,
    "4046de41": 29648, "2dfb58df": 29649, "0e2c691b": 29650, "8e6f6469": 29651, "4cf93107": 29652, "d131c013": 29653, "bf404028": 29654, "727c66bc": 29655,
    "8aa84641": 29656, "eff3ae33": 29657, "e96b1fc9": 29658, "61fef407": 29659, "7a51561f": 29660, "3e88f85f": 29661, "0b978b2c": 29662, "2287567d": 29663,
    "4c00c234": 29664, "cb74d82e": 29665, "b6a4b5f4": 29666, "8f7acfd5": 29667, "5cc4f0d2": 29668, "ee0b714b": 29669, "85b8b234": 29670, "f70b8bdc": 29671,
    "e1346640": 29672, "30936e55": 29673, "1299e558": 29674, "26044fa9": 29675, "d624198e": 29676, "aaf0e95d": 29677, "6610fb59": 29678, "5680aafd": 29679,
    "50616d30": 29680, "c2ef97b2": 29681, "954288c4": 29682, "0f257649": 29683, "ebbd2e0a": 29684, "6036bf4d": 29685, "5488f1c2": 29686, "718a58ac": 29687,
    "1d0d5c8a": 29688, "e08de4bb": 29689, "d655fbf9": 29690, "b642074f": 29691, "a9e0fe2b": 29692, "9206313c": 29693, "c8dc6f57": 29694, "9e8e19ba": 29695,
    "6e959cdf": 29696, "260cc16f": 29697, "b8d1b33c": 29698, "d23a011d": 29699, "5fe37dba": 29701, "b2433b76": 29702, "7ceeb177": 29703, "bfffb48e": 29704,
    "adc68d1c": 29705, "31dbe86a": 29706, "c3a3065f": 29707, "3f85ba8c": 29708, "f1022e16": 29709, "4c1feb34": 29710, "44c7cf5f": 29711, "005e5727": 29712,
    "1ea7d54e": 29713, "4eec6159": 29714, "4e68be43": 29715, "ee77e4fd": 29716, "9b865a1a": 29717, "776174e8": 29718, "2a80adce": 29719, "3217b29c": 29720,
    "1df97b4e": 29721, "34f7a4a1": 29722, "564e0673": 29723, "5260e882": 29724, "99adbac1": 29725, "6e255da2": 29726, "0cc20d9b": 29727, "c8a9b037": 29728,
    "acc55a98": 29729, "1227b88d": 29731, "4b15e86c": 29732, "e74311a0": 29733, "fc53600f": 29734, "176a407a": 29735, "3332c7a1": 29736, "63236c78": 29737,
    "f631810c": 29739, "fc200032": 29740, "d454d3b6": 29741, "fbcc4df1": 29742, "438cb2af": 29743, "32d424ea": 29744, "b061876f": 29745, "43ed7a23": 29746,
    "c93b42f6": 29747, "9ae353aa": 29748, "2309281f": 29749, "0dfe225f": 29750, "25c4d266": 29751, "eac7dc21": 29752, "8dc4e62b": 29753, "ea7b8e31": 29754,
    "3b20bf47": 29755, "e18246df": 29756, "0ed029cd": 29757, "abeb139a": 29758, "f98acb26": 29759, "ef4436fc": 29760, "b731545a": 29761, "2b4aadb0": 29762,
    "78f02a8e": 29763, "cda47218": 29764, "2b3b3880": 29765, "e29202c5": 29766, "f561f484": 29767, "4b8026c8": 29768, "e5c9d9fd": 29769, "0f6121c1": 29770,
    "dff3250d": 29771, "7be7b6d9": 29772, "2064183d": 29773, "04d95d6c": 29774, "c4354667": 29775, "8849fe48": 29776, "6d8f6141": 29777, "2f59afc8": 29778,
    "4f606534": 29779, "252ac282": 29780, "0b2da261": 29781, "818860d5": 29782, "c47bd1a3": 29783, "e433d0ee": 29784, "358b4999": 29785, "53decef3": 29786,
    "6e45012e": 29788, "efbf86c3": 29789, "e4982fcf": 29790, "4791e0d8": 29791, "5a99d57b": 29792, "510df449": 29793, "c5e384c3": 29794, "1582461b": 29795,
    "fea44d15": 29796, "a5b7b8b2": 29797, "f4b2000f": 29798, "cb016465": 29799, "f5de405d": 29800, "4f4a0eb8": 29801, "87cf306f": 29802, "5982206c": 29803,
    "2ff49b3c": 29804, "fc753b9c": 29805, "0d741649": 29806, "959f2bac": 29807, "597f9116": 29808, "692d3a2f": 29809, "8497a89a": 29810, "193bb0e2": 29811,
    "3d446718": 29812, "c07e0ce5": 29813, "a4f15cdf": 29814, "f83c4337": 29815, "e1e26593": 29816, "3589bd4c": 29817, "cbbf070a": 29819, "879d5d33": 29820,
    "47de2999": 29821, "6bdaa847": 29822, "63e79346": 29823, "5e424780": 29824, "e28a1cf6": 29825, "2a31db79": 29826, "1e5ebf04": 29827, "f4457800": 29828,
    "5212c985": 29829, "780055f4": 29830, "2fda0e88": 29831, "2f22d8a4": 29832, "224a3c67": 29833, "a5425d64": 29834, "2b9d126e": 29835, "e9783d9e": 29836,
    "21761b24": 29837, "6219df65": 29838, "edad5047": 29839, "cda339ab": 29840, "1ad59ffc": 29841, "e07f368c": 29842, "6fff959a": 29843, "46ecc120": 29844,
    "e2a02e1c": 29845, "22cd20a4": 29846, "61186e3c": 29847, "93dce5e9": 29848, "4815c05f": 29849, "fd50595f": 29850, "7fcffb60": 29851, "794c4866": 29852,
    "ce0cf5e3": 29854, "02e9797d": 29855, "fe353590": 29856, "90cbfb11": 29858, "19b1030d": 29859, "adf304d0": 29860, "0171fb4f": 29861, "fc250746": 29862,
    "92b6f398": 29863, "eb43e79d": 29864, "c581a773": 29865, "5b72b640": 29866, "35955ccf": 29867, "9b64c50e": 29868, "f7f4f85c": 29869, "a3cff0ec": 29870,
    "4762c5cd": 29872, "baf2a87f": 29873, "5e0b9b6e": 29874, "5bd19f08": 29875, "d7d4e714": 29876, "54d3b391": 29877, "638d7ce3": 29878, "7777a10c": 29879,
    "d1b7d637": 29880, "ac2d9a2b": 29881, "909446ad": 29882, "3e7780b3": 29884, "1f087dc2": 29885, "7a535a4e": 29886, "ad448e85": 29888, "4a411eae": 29889,
    "7d991385": 29891, "bb16d840": 29892, "5d8688fc": 29893, "1f620285": 29894, "a92f2c73": 29895, "5d58670a": 29896, "9bf0df2f": 29897, "551b466e": 29898,
    "c8ccb2db": 29899, "565d00de": 29900, "320f20ca": 29902, "4933bd4e": 29903, "a58a2110": 29904, "2cdf2bbe": 29905, "ba09f9b2": 29906, "61e41a4f": 29907,
    "b6c7835b": 29908, "1a3bf391": 29909, "72ab1939": 29910, "befd7382": 29911, "c9331137": 29912, "6ca32cd0": 29913, "0f657b29": 29914, "d3a8ae37": 29915,
    "fd0084fc": 29916, "ee27dc4d": 29917, "e1b5357b": 29918, "38d2d578": 29919, "73e8b3e7": 29920, "c669b9d7": 29921, "e03f03ee": 29922, "97e95acb": 29923,
    "dc01ec6a": 29924, "357950bb": 29925, "0621efd0": 29926, "2b04be59": 29927, "e2ee77fe": 29928, "305320b0": 29929, "5a84762d": 29930, "b7376390": 29931,
    "629e01e8": 29932, "064f2196": 29933, "fb734112": 29934, "d7b69ecf": 29935, "ff0d18fb": 29936, "a20ad7f0": 29937, "3b682617": 29938, "0cc057dc": 29939,
    "d3f1aeb2": 29940, "318fb452": 29941, "610aefe9": 29942, "c9d07498": 29943, "411ee989": 29944, "f6cd56d3": 29945, "921edb79": 29946, "125bcf63": 29947,
    "df943482": 29948, "94dd4634": 29949, "a577cd66": 29950, "5297fdb4": 29951, "7689b133": 29952, "53b9679e": 29953, "2279eaf8": 29954, "ef10310a": 29955,
    "49cebd4c": 29956, "5c956fc9": 29957, "b1c9c7bb": 29958, "4d6e9ea6": 29959, "89840ccb": 29960, "3ea02089": 29961, "253b58b9": 29962, "ce851924": 29963,
    "c1d8d7e1": 29964, "133eb16f": 29965, "9c17da30": 29966, "4459e124": 29967, "e1be8374": 29968, "b1d01a74": 29969, "8b7ddf88": 29970, "0b071af4": 29971,
    "101e4872": 29972, "893f36fc": 29973, "49796d2b": 29974, "4c6dd666": 29975, "e42ad58a": 29976, "8d9507fc": 29977, "705f0b7f": 29978, "f95676e0": 29979,
    "06b82d4c": 29980, "29d7af85": 29981, "9d486fd0": 29982, "cdae65e8": 29983, "7635a728": 29984, "9674a7b7": 29985, "0ce15d9b": 29986, "7f99fb2f": 29987,
    "abc81d5a": 29988, "f976f0af": 29989, "3b12f999": 29990, "25c16f76": 29991, "90b23a5c": 29992, "78e8daa2": 29993, "edde93c6": 29994, "a1d984fb": 29995,
    "b95c731b": 29996, "d2d34d67": 29997, "37a59b1d": 29998, "860d0f3a": 29999, "3c47276d": 30000, "8eb66d58": 30001, "935898bb": 30003, "b463ee18": 30004,
    "51d6c61e": 30006, "5b965a79": 30007, "2c814e41": 30008, "beda300d": 30009, "7d84be86": 30010, "755fad0c": 30011, "fa39b435": 30012, "d6707eba": 30013,
    "c0c0c066": 30014, "e1550922": 30015, "69e74af3": 30016, "f2fd20ca": 30017, "b08e6323": 30018, "5b17ffc9": 30019, "0fc5d4e4": 30020, "1141b93a": 30021,
    "dca323fc": 30022, "6a70af14": 30023, "72c51e7c": 30024, "67ddf2e5": 30025, "4a6316f2": 30026, "432a7712": 30027, "786f95d6": 30028, "8788df0a": 30029,
    "65c6cc15": 30030, "01607f49": 30031, "bdd36248": 30032, "9443235a": 30033, "f301a203": 30034, "f8858d70": 30035, "bed309ec": 30036, "2870e78b": 30037,
    "49e3dd4b": 30038, "39e945a0": 30039, "af93d753": 30040, "cf24eb15": 30041, "4ed4579a": 30042, "5fe3b543": 30043, "36f33811": 30044, "bc86c98f": 30045,
    "10ad4bdb": 30046, "425257a2": 30047, "67da6382": 30048, "302d740f": 30049, "ab19b7d6": 30050, "ede5084d": 30051, "5faf2f73": 30052, "a24e6d4c": 30053,
    "2831ccc9": 30054, "f6fc088d": 30055, "40a32dda": 30056, "bc4536b3": 30057, "837d0dea": 30058, "d8e61919": 30059, "4e6b63c1": 30060, "35cfcc99": 30061,
    "5d23152e": 30062, "fabd279b": 30063, "c6d97483": 30064, "9534f753": 30065, "8e5506a8": 30066, "9ca9faa3": 30067, "206a3f31": 30068, "c2798bde": 30069,
    "e197d256": 30070, "5b3a36d1": 30071, "0723dbab": 30072, "90ce7296": 30073, "4ec6b353": 30074, "14fe9024": 30075, "4990cafb": 30076, "fb04e76a": 30077,
    "094ffe59": 30078, "d7dcd0d5": 30079, "f6a3107b": 30080, "ccb624f6": 30081, "c52caa36": 30082, "fadba059": 30083, "9091249a": 30084, "20ca39c3": 30085,
    "257f24fd": 30086, "8756ea82": 30087, "5de28899": 30088, "bd974481": 30089, "b7b24d9e": 30090, "811672fd": 30091, "00aa3be5": 30092, "f09ea095": 30093,
    "08d8c9f9": 30094, "ed087027": 30095, "b04f30db": 30096, "6bb0745f": 30097, "e6c958ed": 30098, "75fdf809": 30099, "ec9f3ea4": 30100, "ba010597": 30101,
    "c1b65550": 30102, "fc4293e6": 30103, "63b056b4": 30104, "0ad3ceb2": 30105, "224efa52": 30106, "811588b1": 30107, "5dec1392": 30108, "c651d737": 30109,
    "3ba54cac": 30110, "d105c497": 30111, "b23eea45": 30112, "67d445da": 30113, "04a6b3ac": 30114, "e0792fea": 30115, "c500ad31": 30116, "31830cc6": 30117,
    "1cd7e073": 30118, "bfa92e38": 30119, "c4eb7459": 30120, "4c22b030": 30121, "6c6ff6db": 30122, "ed89b84c": 30123, "f7413744": 30124, "5b78b8ab": 30125,
    "8dbf5ba4": 30126, "a5585290": 30127, "c0b6826e": 30128, "e5c7afa0": 30129, "39f61f85": 30130, "c85f79e5": 30131, "2a8353d0": 30132, "346243b6": 30133,
    "4c3e943c": 30134, "f6d70d24": 30135, "6952e833": 30136, "89394ed8": 30137, "f4376548": 30138, "f98139a1": 30139, "8205b129": 30140, "04bda30d": 30141,
    "3eff344e": 30142, "ca56c8f9": 30143, "f896f874": 30144, "2aa0f8b5": 30145, "1fd04d48": 30146, "eb9c38fb": 30148, "8fe2a717": 30149, "8d32a5ba": 30150,
    "cd08ac86": 30151, "d5bf98e2": 30152, "c9b29b61": 30153, "aa530dfa": 30154, "ede3f428": 30155, "3115398c": 30156, "a2cbac2b": 30157, "6413d210": 30158,
    "cd5601b5": 30159, "91e31b3f": 30160, "9c603a53": 30161, "020dd1aa": 30162, "1531b9eb": 30163, "219545a9": 30164, "c3d89505": 30165, "3b93adbb": 30166,
    "16dd7a4d": 30167, "99632a86": 30168, "f548dce5": 30169, "7b8e6643": 30170, "3d19f43b": 30171, "c672a275": 30172, "51d9964b": 30173, "0eec2c92": 30174,
    "bb094896": 30175, "84f4937c": 30176, "894d3753": 30177, "bc5763f7": 30178, "4994402c": 30179, "2acf6827": 30180, "be66f349": 30181, "49122c1a": 30182,
    "0314f3bd": 30183, "f0f3344d": 30184, "3feec5fd": 30185, "86d1e6aa": 30186, "cc27dacb": 30187, "e32d9415": 30188, "1a0dbdee": 30189, "f668389e": 30190,
    "56f8cd17": 30191, "e47e79a1": 30193, "d470d707": 30194, "020ee7d9": 30195, "3d43027a": 30196, "cb64def9": 30197, "8c64b16f": 30198, "7d48f307": 30199,
    "c5d6afcb": 30200, "fb3965b1": 30201, "ac1bbcf9": 30202, "4feeebd3": 30203, "253177f2": 30204, "9e97fe20": 30205, "4808e8d4": 30206, "33e6ebcb": 30207,
    "4e9faaa2": 30208, "8778b20f": 30209, "7bae550c": 30210, "1c9d7a35": 30211, "98d3f265": 30212, "2987092e": 30213, "c44ea591": 30214, "9b372f45": 30215,
    "2e9daef7": 30216, "ddf6bd0e": 30217, "eba89c0e": 30218, "6bd522a7": 30219, "0a661b51": 30220, "a3c2782b": 30221, "081a236c": 30222, "c24bd7af": 30223,
    "9687a275": 30224, "763f9280": 30225, "62b7b121": 30226, "6eca500e": 30227, "0aab4e29": 30228, "4799b45b": 30229, "df1f5e32": 30230, "3801b02d": 30231,
    "9aaa9c2c": 30232, "8429561d": 30233, "3768e92e": 30234, "43b09e52": 30235, "0051078a": 30236, "ec0545c6": 30237, "b03f0cdf": 30238, "5734d69d": 30239,
    "c728fdb3": 30240, "371f6c1a": 30241, "544adfb8": 30242, "751e1b7d": 30243, "a0945b27": 30244, "4f3aa30c": 30245, "09a42d9e": 30246, "5c81c751": 30247,
    "55a33345": 30248, "123a5be7": 30249, "0533c2c5": 30250, "3193b64a": 30251, "dd474b8a": 30252, "ca3425f9": 30253, "12f8e0a1": 30254, "9efbdaae": 30255,
    "32058f97": 30256, "42fd57e0": 30257, "50ac9dc5": 30258, "5100324f": 30259, "83555f59": 30260, "d665cba0": 30261, "408234ce": 30262, "22c6dfff": 30263,
    "7329d68b": 30264, "2763e23e": 30265, "3b9d9b9f": 30266, "855f8ffe": 30267, "c7865da6": 30268, "a1a8e0c7": 30269, "94e6e3bc": 30270, "2e4e0fdc": 30271,
    "d4f52644": 30272, "f652e1e4": 30273, "6ac3a346": 30274, "6b9d7c9d": 30275, "3cdcfc31": 30276, "bbf54e66": 30277, "3eb31f43": 30278, "732953fc": 30279,
    "62fec1d2": 30280, "ee538a51": 30281, "fc02f40d": 30282, "44d5d304": 30283, "f44176b1": 30284, "07e6ce7e": 30285, "436ef205": 30286, "5dbabf97": 30287,
    "300db4c0": 30288, "5cb21c8c": 30289, "210bde70": 30290, "20c5476b": 30291, "d2b7e7b9": 30292, "75be464d": 30293, "46c4aa2e": 30294, "bd8853dc": 30295,
    "f8f915f6": 30296, "af456e06": 30297, "9b7f497d": 30298, "93a5ae67": 30299, "d054581d": 30300, "f51f316a": 30301, "53fbb898": 30302, "f90ca184": 30303,
    "c754f770": 30304, "1869c44f": 30305, "f34a53a7": 30306, "3e027997": 30307, "2e895a86": 30308, "6ae59864": 30309, "a041e1e6": 30311, "17e1c8f4": 30312,
    "543c2c94": 30313, "1ea410b0": 30314, "9589cb29": 30315, "ee5fe89d": 30316, "2c03a0e6": 30317, "a8313678": 30318, "e4d3a3bc": 30319, "24c6d076": 30320,
    "56bcfd11": 30321, "78d4bd23": 30322, "16f07e6f": 30323, "bec19dfc": 30324, "582f9de3": 30325, "6af3bd9e": 30326, "8d421f4a": 30327, "76846bfe": 30328,
    "dcc8f3ee": 30329, "62e01299": 30330, "5ea7cd9a": 30331, "fd913b65": 30332, "f3a3196c": 30333, "ecc75448": 30334, "00bcc60a": 30335, "d26f04c7": 30336,
    "2810f39a": 30337, "7ac60b7e": 30338, "6e6f694d": 30339, "11ae360f": 30340, "8f448110": 30341, "8feddcb5": 30342, "860bb4bb": 30343, "dda10510": 30344,
    "415e7f1c": 30345, "cac107d1": 30346, "75c2a89d": 30347, "e3e933b6": 30348, "9bb44e6e": 30349, "c4d99b09": 30350, "cc00fb94": 30351, "f4afab02": 30352,
    "aece6ed4": 30353, "c32eb650": 30354, "33ebdd43": 30355, "c86a39f1": 30356, "a983e28b": 30357, "22a7ac98": 30358, "a180664f": 30359, "487f72f7": 30360,
    "fd394673": 30361, "7eec5fab": 30362, "45031ec8": 30363, "af042aeb": 30364, "d92e6462": 30365, "04e680e4": 30366, "934b952d": 30367, "652cb0a7": 30368,
    "3a35267a": 30369, "a7edd9ba": 30370, "1b8c852a": 30371, "f0a45b6a": 30372, "8cf19596": 30373, "a61a5c96": 30374, "5c72206f": 30375, "964517ee": 30376,
    "db9359fe": 30377, "88bcd949": 30378, "918dd127": 30379, "e0546f74": 30380, "6dfb56be": 30381, "b72c66c5": 30382, "5922a6d8": 30383, "31e62828": 30384,
    "ffc6a6b7": 30385, "4e2e9051": 30386, "41dd448e": 30387, "410956e9": 30388, "8783d9fe": 30389, "e119a5c8": 30390, "961c314e": 30391, "ee2243c1": 30392,
    "f3e2d584": 30393, "d3a658b2": 30394, "518cbdac": 30395, "06182c95": 30396, "e46bae31": 30397, "e0bec32c": 30398, "4415eb33": 30399, "178d152b": 30400,
    "7c77be5b": 30401, "ea78c902": 30402, "853c454c": 30403, "24a9b964": 30404, "0d58098a": 30405, "d61d7e80": 30406, "559e3b75": 30407, "e0faf86b": 30408,
    "51fad339": 30409, "b266b7c8": 30410, "65be87b9": 30411, "ab20b48f": 30412, "585e9690": 30413, "8be1ed33": 30414, "14ce73d0": 30415, "468a2a9a": 30416,
    "0b7fe296": 30417, "ee3efa32": 30418, "052292c4": 30419, "6cb7f65b": 30420, "54a74b27": 30421, "320746d5": 30422, "399dccd1": 30423, "882a40d5": 30424,
    "6053664e": 30425, "399ed6b0": 30426, "863f5ca6": 30427, "09cd97e2": 30428, "82e61cba": 30429, "340c2666": 30430, "bc4b255e": 30431, "e26bfc30": 30432,
    "a1a21448": 30433, "2c3d54a0": 30434, "ac748134": 30435, "24df2294": 30436, "f8145faa": 30437, "1aeb5602": 30438, "31d468ed": 30439, "e849c6a5": 30440,
    "46303d21": 30441, "ded4331d": 30442, "24fd20e8": 30443, "f1c0c037": 30444, "fab64848": 30446, "552e3448": 30447, "67e95079": 30448, "1a6c8c36": 30449,
    "d0064df8": 30450, "17be493a": 30451, "92a5ca96": 30452, "c4847b6d": 30453, "fa068b9e": 30454, "d9000d96": 30455, "bbe9e4bd": 30456, "a9d05447": 30457,
    "66f0c5c2": 30458, "162e6b4a": 30459, "7c1f9715": 30460, "a46090f2": 30461, "a34ee2f6": 30462, "5bbfe709": 30463, "76bea33c": 30464, "ba87d6b9": 30465,
    "807a96be": 30466, "870e0ac9": 30467, "1b4cd718": 30468, "dbd638bf": 30469, "ce5d9add": 30470, "2b2cfb0b": 30471, "c662a8d2": 30472, "0dcb39aa": 30473,
    "6a8f4bf0": 30474, "4f366f34": 30475, "94a6aa5d": 30476, "227d0c82": 30477, "64dcdc7d": 30478, "dd753ccd": 30479, "6e799804": 30480, "73a2bc37": 30482,
    "75b88e05": 30483, "79597fd0": 30484, "b01ef03a": 30485, "9705a6c1": 30486, "e9b4de9a": 30487, "5e85dc86": 30488, "9715395b": 30489, "82816a79": 30490,
    "0773f9d7": 30491, "8173e7f9": 30492, "6681dc75": 30493, "2b63b151": 30494, "cc86fea7": 30495, "e645da60": 30496, "6d2a97a0": 30497, "adea2e74": 30498,
    "fc7c40c9": 30499, "5b3e6079": 30500, "1b941f26": 30501, "178d38bb": 30502, "fd300444": 30503, "a077df78": 30504, "c61d2048": 30505, "860fd88f": 30507,
    "19e79a30": 30508, "c9b868bf": 30509, "0147c211": 30510, "876dbf01": 30512, "cca2697c": 30513, "b8351fa5": 30514, "ba21133d": 30515, "bda9d6b6": 30516,
    "fe82f0f1": 30517, "b373c365": 30518, "e7c77e2b": 30520, "9c00731e": 30521, "7094c5b6": 30522, "57724e5b": 30523, "6a2aeaa1": 30524, "f6913414": 30525,
    "ec78a92f": 30526, "91828f78": 30527, "82f8c07a": 30528, "924936e5": 30529, "90e88fd3": 30530, "de630150": 30531, "f3aa09ff": 30532, "5a961802": 30533,
    "6bda2ec6": 30534, "3fec27de": 30535, "9303b309": 30536, "d6b96459": 30537, "f4ac9e97": 30538, "cc45e1c4": 30539, "66cc9dfc": 30540, "516b29e9": 30541,
    "9b8fc7fb": 30542, "c91ac4a0": 30543, "10193db8": 30544, "dd834b0c": 30545, "31bd47c7": 30546, "09abd8df": 30547, "a4e5828a": 30548, "d202e65e": 30550,
    "5f011951": 30551, "55a94fb1": 30552, "dc0a7559": 30553, "f3d11fa5": 30554, "6861a2be": 30555, "11a49877": 30556, "e2501651": 30557, "ee911399": 30558,
    "21c0be40": 30559, "b4273724": 30560, "b21b5424": 30561, "13b7796b": 30562, "9b57dab5": 30563, "2df72d97": 30564, "a2add78b": 30565, "47444bbc": 30566,
    "f1afd42d": 30567, "6a47193b": 30568, "d49a4ea2": 30569, "5900b220": 30570, "805e9984": 30571, "79cabe31": 30572, "14f5c1d7": 30573, "91e18beb": 30574,
    "f55bdaac": 30575, "42724fb1": 30576, "b55e541f": 30577, "cc84b4fc": 30578, "cd842a31": 30579, "611b30e5": 30580, "0a8a3973": 30581, "5780bbae": 30582,
    "0a012057": 30583, "dcefaeba": 30584, "47f66fe2": 30585, "54638c61": 30586, "1a419ec4": 30587, "8cc62152": 30588, "c3a5f37e": 30589, "8234ce6e": 30590,
    "16b2448d": 30591, "a9acdd47": 30592, "eba392e0": 30593, "2fcc98f4": 30594, "3b4dec38": 30595, "c778334e": 30596, "5a351969": 30597, "e52ec1fb": 30598,
    "fc4c22b1": 30599, "1fb0e451": 30600, "7a97ec98": 30601, "bc65aab9": 30602, "7ee73638": 30603, "0442e126": 30604, "5778d711": 30605, "e8e1c7f2": 30606,
    "a7b593da": 30607, "ed9888c1": 30608, "942c3646": 30609, "40448dec": 30610, "2a9137ca": 30611, "e5af0e0b": 30612, "4a684a18": 30613, "0e83f019": 30614,
    "02e0daff": 30615, "76d6a3d7": 30616, "79d25c95": 30617, "46e15060": 30618, "275b097a": 30619, "08d7d57b": 30620, "91846fde": 30621, "13b87f1a": 30622,
    "9c258389": 30623, "336515f0": 30624, "81d683dd": 30625, "7555d0b5": 30626, "bc23a7a4": 30627, "01774889": 30628, "7f88d1a0": 30629, "d3ecf5ef": 30630,
    "c4e13b3a": 30631, "3237fed5": 30632, "df5b812a": 30633, "27ef9708": 30634, "14fdd354": 30635, "b4d2d4c5": 30636, "86d571f7": 30637, "00e82672": 30638,
    "49d56029": 30639, "eddbff4f": 30640, "655cacb4": 30641, "167fe596": 30642, "69935aeb": 30643, "228ad104": 30644, "96e86d3b": 30645, "70a9dd79": 30646,
    "f7637aea": 30647, "752b5db3": 30648, "a1fe86db": 30649, "0d1cddf4": 30650, "fd9e713c": 30651, "b81964de": 30652, "aaa1dd3f": 30653, "822528b4": 30654,
    "aa30c514": 30655, "a0724198": 30656, "1f036f05": 30657, "69a4f1cf": 30658, "fdea6086": 30659, "0fd2fe01": 30660, "bc0b7af6": 30661, "82e28fd0": 30662,
    "0b24da1b": 30663, "02b25281": 30664, "18cd91b7": 30665, "9829f412": 30666, "f9ce4ed1": 30667, "a527d6ab": 30668, "981259a9": 30669, "d6584e55": 30670,
    "f403eebb": 30671, "d8e916fb": 30672, "b06e310d": 30673, "254c3f5a": 30674, "30eac455": 30675, "a1e3e99f": 30676, "d70a0bf4": 30677, "8ee50e2b": 30678,
    "84a2e191": 30679, "a34c20db": 30680, "1b46c5ed": 30681, "021a69f3": 30682, "047ca429": 30683, "3c50a11e": 30684, "1e8e9383": 30685, "1a9923d5": 30686,
    "46069ef9": 30687, "92db9ea1": 30688, "b3756560": 30689, "375f2312": 30690, "71a92910": 30691, "609d4705": 30692, "09d4f28c": 30693, "95a44b8e": 30694,
    "7cf4a485": 30695, "11b5a4fd": 30696, "95d4145c": 30697, "2cd9fe24": 30698, "7fe8a265": 30699, "9a28f193": 30700, "39d7d384": 30701, "2a396d5c": 30702,
    "f18a5997": 30703, "56ae82ea": 30704, "e31819c0": 30705, "8ad5804c": 30706, "547b5cdd": 30707, "4670570d": 30708, "78046a19": 30709, "4feb0263": 30710,
    "4a399aed": 30711, "d89c494e": 30712, "d8bc6b54": 30713, "61ed145a": 30714, "6b14b732": 30715, "3added02": 30716, "d881bde1": 30717, "d6396837": 30718,
    "5406cd1f": 30720, "ddd12a9d": 30721, "cd67b8d3": 30722, "64ce06fc": 30723, "53e4a94d": 30724, "a2fe5944": 30725, "cc0762f1": 30726, "43ac90e1": 30727,
    "b5249906": 30728, "f7121ba2": 30729, "345f66c6": 30730, "e5af51e4": 30731, "ba4d29da": 30732, "6a51579d": 30733, "1682b4df": 30734, "30f8c01a": 30735,
    "14be4088": 30736, "3c461cc3": 30737, "cbbe9b51": 30738, "feddb10a": 30739, "fbac26ce": 30740, "d151d162": 30741, "fd7398d3": 30742, "729b5daf": 30743,
    "94c96b9d": 30744, "d412c011": 30745, "cc2e1df5": 30746, "3f898d56": 30747, "bd693c2f": 30748, "b49365bf": 30749, "ea349860": 30750, "bca0626b": 30751,
    "206006a4": 30752, "bd8a8a87": 30753, "8796b3ec": 30754, "ba86190f": 30755, "b96b63ed": 30756, "9ea0ad90": 30757, "c26c1a7f": 30758, "9a6ee4bf": 30759,
    "9bb171ea": 30760, "abaab700": 30761, "a2c24159": 30763, "5a7dfa1b": 30764, "886b766d": 30765, "2d010346": 30766, "876149c0": 30767, "7e3514e0": 30768,
    "3d47846b": 30769, "31ae4097": 30770, "14ecd2f2": 30771, "b2d3c576": 30772, "44bfa317": 30773, "c2f3cee8": 30774, "0a4996ea": 30775, "1fcb7ba0": 30776,
    "6c2bb983": 30777, "f84d09b0": 30778, "2e947db2": 30779, "424f722c": 30780, "93762c38": 30781, "236686aa": 30782, "5b10da14": 30783, "fe5b005c": 30784,
    "a1300b5e": 30785, "b6ffbfd0": 30786, "803ef3d5": 30787, "026e7f47": 30788, "1d15b4b9": 30789, "5fbf8c3e": 30790, "21e65b65": 30791, "d2731a72": 30792,
    "b737120d": 30793, "ab34700b": 30794, "26bb7679": 30795, "8c708eb1": 30796, "65b2bd6a": 30797, "3a15cf80": 30798, "9b1a53ba": 30799, "a33f523c": 30800,
    "57fb8271": 30801, "b4d63dff": 30802, "7b37261b": 30803, "cd6bfa57": 30804, "a218c69a": 30805, "52423d12": 30806, "31507b57": 30807, "f31da5f5": 30808,
    "63f8d763": 30809, "c89d637f": 30810, "0ab0c2ac": 30811, "8243199e": 30812, "38af51c9": 30813, "0170182f": 30814, "c28b67ec": 30815, "24bc8f9b": 30816,
    "6f2e5bb7": 30817, "86c712a2": 30818, "ed670f0e": 30819, "ee3842b1": 30820, "3fe8b8d8": 30821, "fb868c47": 30822, "6efacda6": 30823, "fe4eccec": 30824,
    "849c094d": 30825, "c22919fb": 30826, "a483c810": 30827, "16ab0f24": 30828, "58a50140": 30829, "3ccac9d0": 30830, "546ae27b": 30831, "70bdfc35": 30832,
    "f2e261d5": 30833, "f18834fa": 30834, "9f0fd2c1": 30835, "67c008f4": 30836, "662b841b": 30837, "c50afd93": 30838, "e88c4cd6": 30839, "9f1e68ee": 30840,
    "517482ca": 30841, "577a9ae6": 30842, "2dd53f55": 30843, "cb6f3aa9": 30844, "3bf49163": 30845, "1e10b5e0": 30846, "6b836f5b": 30847, "f353ab83": 30848,
    "e6c3fc86": 30849, "1b1a0295": 30850, "f9b1cbe4": 30851, "212fbdce": 30852, "4e9fcb83": 30853, "b2542b80": 30854, "a3dcdaee": 30855, "bc890c17": 30856,
    "009d72f2": 30857, "5acb06ea": 30858, "a9d9b9e4": 30859, "dac9e05e": 30861, "f2efab70": 30862, "490e01e6": 30863, "daf57350": 30864, "48e8969a": 30865,
    "0539aa4d": 30866, "fbb84d78": 30867, "6f8c633c": 30868, "387865db": 30869, "0e76ab28": 30870, "5fef9d60": 30871, "b1b97e55": 30872, "4d5f1529": 30873,
    "52faba15": 30874, "b5336ae8": 30875, "1fd9ef5b": 30876, "a5c09087": 30877, "ba433ac4": 30878, "42829e55": 30879, "5023f26f": 30880, "c168abfa": 30881,
    "07d7d032": 30882, "60964e32": 30883, "8a8ec5c8": 30884, "664abbf9": 30885, "d5898c1e": 30886, "19c6571d": 30887, "35d5dc6f": 30888, "77be357a": 30889,
    "0fb06ed3": 30890, "e607dd48": 30891, "781ec769": 30892, "0b56a2f1": 30893, "1f305bac": 30894, "3d0def69": 30895, "e4ae5b4c": 30896, "71a481a4": 30897,
    "b878a157": 30898, "9f14c45a": 30899, "c30cadc3": 30900, "ba2b59c8": 30901, "72d06eeb": 30902, "dfb4aaaa": 30903, "02aadce5": 30904, "7bc5402f": 30905,
    "fc468225": 30906, "6e7a54d5": 30907, "8e8be443": 30908, "5cd1aa4f": 30909, "b9f763cd": 30910, "fa583160": 30911, "b78e4b33": 30912, "2693faaf": 30913,
    "1f985288": 30914, "2b346897": 30915, "49faf5d2": 30916, "2880c087": 30917, "bf858317": 30918, "bacd8458": 30919, "ff870f73": 30920, "b44e9323": 30921,
    "8b3a36cc": 30922, "01a17b04": 30923, "bd891a69": 30924, "8c455e0f": 30925, "bbb3d08e": 30926, "3f86a7ed": 30927, "574be493": 30928, "f0aacbed": 30929,
    "53c34338": 30930, "2a91b5e3": 30931, "cad756f3": 30932, "6c84b5df": 30933, "9c9fa270": 30934, "79a60291": 30935, "571cfe73": 30936, "482ec0f1": 30937,
    "5c146044": 30938, "c8e7f4b0": 30939, "34a7bbf9": 30940, "a3f81065": 30941, "183a0828": 30942, "352d850a": 30943, "8afaf667": 30944, "ac143d1e": 30945,
    "c8c7120f": 30946, "f6513295": 30947, "122e0147": 30948, "e620ea03": 30949, "ee6f8726": 30950, "6920c1bf": 30951, "3644da5e": 30952, "305a21ac": 30953,
    "a0e64cbc": 30954, "6fcb9000": 30955, "6f1e93d7": 30956, "7015c778": 30957, "cfb293fd": 30958, "68f76988": 30959, "c64e13e5": 30960, "cc7ecec2": 30961,
    "0c7588ab": 30962, "21fc49e6": 30963, "12f95876": 30964, "326782d7": 30965, "56706f7c": 30966, "15baed53": 30967, "de9ef150": 30968, "3723e9fa": 30969,
    "59cdbf1b": 30970, "c02ddd0c": 30971, "1dc0f557": 30972, "689431b2": 30973, "3317afec": 30974, "fb75c616": 30975, "2e6c49ed": 30976, "bb794aba": 30977,
    "d19d1721": 30978, "105e8bac": 30979, "de5d604c": 30980, "25b3b4f8": 30981, "4792bb31": 30982, "1e35c039": 30983, "088c7997": 30984, "d347a13f": 30985,
    "6e7c0516": 30986, "88dd2ff6": 30987, "36bf107a": 30988, "2fac4157": 30989, "e7644166": 30990, "bbe61a58": 30991, "0dc608ac": 30992, "97b46263": 30993,
    "118437ab": 30994, "086b877d": 30995, "9a4b0045": 30996, "5322e1c2": 30997, "a208d3da": 30998, "c95a7ad4": 30999, "5f831d0e": 31000, "31ab75d4": 31001,
    "e36dd879": 31002, "681f7553": 31003, "e9f41511": 31004, "e1eb4b0d": 31005, "8840677c": 31006, "d0bb2745": 31007, "5171020b": 31008, "1f7820aa": 31009,
    "620d0e0c": 31010, "2f496ed8": 31011, "11a424cc": 31012, "4419b091": 31013, "576c0409": 31014, "530593f9": 31015, "344c0107": 31016, "7daab922": 31017,
    "4ca9d190": 31018, "92547da8": 31019, "2f44842e": 31020, "0523d2cc": 31021, "4c140660": 31022, "f4a6de11": 31023, "5776595c": 31024, "ed851852": 31025,
    "d1e6cb3c": 31026, "598fb858": 31027, "68f43e59": 31028, "d5bbdc5b": 31029, "587fb80b": 31030, "7a26564d": 31031, "30739f82": 31032, "4a39c4cf": 31033,
    "84f1b862": 31034, "df880d4e": 31035, "04b16ae7": 31036, "b1436085": 31037, "b2b5496b": 31038, "29bc9ee0": 31039, "0cb50cf8": 31040, "6789665d": 31041,
    "ddcb78f7": 31042, "7cecb2d7": 31043, "1ddb7a26": 31044, "8fd0475e": 31045, "6dc62896": 31046, "8578547b": 31047, "aa829fb3": 31048, "c30df763": 31049,
    "5f875e42": 31050, "7b8d7a67": 31051, "1d70202a": 31052, "2aa31108": 31053, "315fac84": 31054, "c5b2df2b": 31055, "a2aa34e0": 31056, "cbf1a2c7": 31057,
    "a52a6f4e": 31058, "4ab4b019": 31059, "7b7398b4": 31060, "61c46048": 31061, "117ba070": 31062, "11152cca": 31063, "078f35de": 31064, "4438894d": 31065,
    "90cf4833": 31066, "c3ca471e": 31067, "99825db5": 31068, "0157b3d5": 31070, "5ecffb53": 31071, "75b50131": 31072, "60966f97": 31073, "14cc19fe": 31074,
    "a4e794e2": 31075, "6dfc6e3d": 31076, "361db74a": 31077, "f26ea35d": 31078, "c3f03f29": 31079, "5f4e550b": 31080, "6c6e292e": 31081, "cccaa22e": 31082,
    "218ba7be": 31083, "242478e0": 31084, "26df3a7a": 31085, "4b640491": 31086, "e82904ee": 31087, "541603b0": 31088, "f97c637d": 31089, "e46cd2d0": 31090,
    "5d6bf687": 31091, "11e0d0bf": 31092, "f697d616": 31093, "a4b7ff55": 31094, "a079c2cc": 31095, "152151e4": 31096, "4214db69": 31097, "d5dfe9fd": 31098,
    "6893d5a3": 31099, "9608db7c": 31100, "020b140b": 31101, "0609e2f7": 31102, "1508d772": 31103, "4b70708a": 31104, "78db604d": 31105, "8143c7c4": 31106,
    "3f76f68d": 31107, "95c7ba54": 31108, "4e08530e": 31109, "6003f62b": 31110, "c96171cf": 31111, "653cf1f9": 31112, "9d5a1988": 31113, "01f9cff0": 31114,
    "d44055dd": 31115, "b8457e26": 31116, "9ee7c43e": 31117, "cfb09ea1": 31118, "2ccc0f8f": 31119, "dc279b6d": 31120, "939decc4": 31121, "d251a9f7": 31122,
    "4c139f94": 31123, "2a09743d": 31124, "76bc5891": 31125, "ef182046": 31126, "27c80d0e": 31127, "9a14dd8b": 31128, "7216f0f0": 31129, "d81abac5": 31130,
    "4340021e": 31131, "f996d625": 31132, "7935b43e": 31133, "0107d329": 31134, "d00e6c42": 31135, "b61a52ca": 31136, "43c8e3fa": 31137, "d5f64143": 31138,
    "3943f190": 31139, "ec6516de": 31140, "5f8199c0": 31141, "bf7ddfde": 31142, "33b709c5": 31143, "ecf2240d": 31144, "271be54e": 31145, "c14ce81f": 31146,
    "c8474023": 31147, "f2373aa6": 31148, "325eb0dd": 31149, "5e01243b": 31150, "95d03114": 31151, "a7ec1d73": 31152, "f1598996": 31153, "113355d2": 31154,
    "27d8d3ad": 31155, "e834f0c9": 31156, "11c51272": 31157, "0c3bb575": 31158, "cb523a39": 31159, "6a137412": 31160, "79a41bab": 31161, "6261b388": 31162,
    "b3b88947": 31163, "35699a58": 31164, "86fb57ff": 31165, "f6218cbe": 31166, "5c0d57de": 31167, "2e9cd11a": 31168, "28d6277d": 31169, "bc9bce98": 31170,
    "b9393792": 31171, "91d5a56b": 31172, "c32dd2af": 31173, "15bda0ee": 31174, "9f504d4a": 31175, "8df816b7": 31176, "a1927534": 31177, "4c230dd3": 31178,
    "b3923f97": 31179, "9936716d": 31180, "4ac1303d": 31181, "7d256a44": 31182, "99e0c80e": 31183, "d2b07c0e": 31184, "ea34e698": 31185, "f9bbbecd": 31186,
    "8dcb4f74": 31187, "ae8488c1": 31188, "698c8e2e": 31189, "5de39f35": 31190, "7be08760": 31191, "d6bfd982": 31192, "2a799329": 31193, "866c44e3": 31194,
    "69968ec6": 31195, "85ac64c5": 31196, "276fddf9": 31197, "d3427737": 31198, "f612c8c3": 31199, "b98c26ba": 31200, "84fe08f0": 31201, "44789e76": 31202,
    "1151cff6": 31203, "9c33a3b6": 31204, "3b273b01": 31205, "740af2f5": 31206, "3b58658b": 31207, "539b9881": 31209, "a9dd0679": 31210, "69b0a369": 31211,
    "f576aed5": 31212, "3803e36b": 31213, "e4b33506": 31214, "90c1ff46": 31215, "ce47b3da": 31216, "5a0b1e6f": 31217, "0c900d18": 31218, "3b27315f": 31219,
    "856bca97": 31220, "e7266a51": 31221, "2f5cb098": 31222, "9497973e": 31223, "5e48e862": 31224, "c40f8316": 31225, "7f98013f": 31226, "05e26d0a": 31227,
    "3bd2abc8": 31228, "3e375e90": 31229, "b84466cc": 31230, "130b273d": 31231, "19b88ccc": 31232, "4641a35e": 31233, "2b05c487": 31234, "d4ee9524": 31235,
    "9f9ae687": 31236, "870eba29": 31237, "10bca166": 31238, "ce1c6cc1": 31239, "415a1545": 31240, "e1aaf244": 31241, "d847ad32": 31242, "9b22a34f": 31243,
    "4ca634af": 31244, "cbeb0a1c": 31245, "33617dfb": 31246, "0d25715e": 31247, "fd34ded2": 31248, "1d1fd168": 31249, "d542e7ee": 31250, "4a92a962": 31251,
    "36dd223c": 31252, "1b1b672a": 31253, "549ef78a": 31254, "a357ec1c": 31255, "ad1e8d1d": 31256, "2b0797cd": 31257, "bcb31384": 31258, "5aa5bc15": 31260,
    "7fcbf00a": 31261, "7643bb7a": 31262, "85dc51e5": 31263, "82b66681": 31264, "7245927f": 31265, "335f3acb": 31266, "dacba865": 31267, "b01945ad": 31268,
    "d86de96a": 31269, "2a37f414": 31270, "3d6ae1db": 31271, "018a3f8f": 31272, "5b2f05f7": 31273, "f88131d6": 31274, "9c71e7d0": 31275, "2014ae37": 31276,
    "d9802bbd": 31277, "e1a520bf": 31278, "ca33b64a": 31279, "ef62784a": 31280, "bc19a62d": 31281, "ba88f5af": 31282, "052a8943": 31283, "2fd83ad8": 31284,
    "250c10ee": 31285, "68d47b1d": 31286, "f3dd7eec": 31287, "1d9a0ebb": 31288, "a752c009": 31289, "eb708a71": 31290, "ee9f27c9": 31291, "71ecd1a3": 31292,
    "ffff2a1c": 31293, "8a843944": 31294, "f1fac172": 31295, "fb180f63": 31296, "3380537e": 31297, "c7cef2f4": 31298, "c7be4ae4": 31299, "6bf8daef": 31300,
    "03e3e008": 31301, "da26a109": 31302, "7ef782ff": 31303, "c9632d90": 31304, "d256cc3f": 31305, "ceaedd86": 31306, "9abb4e1d": 31307, "fc51d228": 31308,
    "7790bac2": 31309, "1c1fa913": 31310, "978ff219": 31311, "16532e63": 31313, "305362f2": 31314, "00c91189": 31315, "6d2d7c89": 31316, "ad6c213c": 31317,
    "35b328a6": 31318, "040861b3": 31319, "dc404892": 31320, "b6c035b8": 31321, "157e36d8": 31322, "7ebf9cad": 31323, "4ad529fd": 31324, "19e708d1": 31325,
    "16c42f27": 31326, "55507f7e": 31327, "b24ead4d": 31328, "bed07a8f": 31329, "5bf6f47f": 31330, "bd6bc040": 31331, "51eeaf7a": 31332, "0a1db7dc": 31333,
    "fa7122ef": 31334, "c8a816e8": 31335, "1216fe5f": 31336, "12ca447a": 31337, "24a16803": 31338, "97deb2c1": 31339, "07022239": 31340, "1e834085": 31341,
    "5c52e5b6": 31342, "9a2c19b4": 31343, "f3826229": 31344, "55ea2c56": 31345, "a863c3e1": 31346, "a63d82f4": 31347, "2fa8b901": 31348, "63a2ad16": 31349,
    "f2c85b56": 31350, "014ad4f2": 31351, "b8c169c7": 31352, "c01aae55": 31353, "af507c34": 31354, "f1adfc2a": 31355, "78b11829": 31356, "dafe2e82": 31357,
    "1fb4f2d4": 31358, "b3e75521": 31359, "8f730898": 31360, "1ab6d01c": 31361, "512c08fa": 31362, "4db9ea4b": 31363, "e4367a77": 31364, "f5749a10": 31365,
    "36090d22": 31367, "bbda75c3": 31368, "9c5a6e27": 31369, "a7b045d9": 31370, "f8e3453f": 31371, "b241956e": 31372, "3cd52f0f": 31373, "ed6bb69a": 31374,
    "0499ab32": 31375, "e5740b28": 31376, "b79c33da": 31377, "548b0e4e": 31378, "d70a3bc4": 31379, "a481eda9": 31380, "266c6d41": 31381, "2188a638": 31382,
    "d757d555": 31383, "6cd43ad1": 31384, "115cc781": 31385, "cd374cfe": 31386, "2948ca66": 31387, "a5405782": 31388, "3c46e123": 31389, "af729abb": 31390,
    "88569eb9": 31391, "b00a23d7": 31392, "da5a99e7": 31393, "fa636790": 31394, "ceca1e51": 31395, "9f4e71ee": 31396, "33e435e1": 31397, "9853f4cb": 31398,
    "8b5374f4": 31399, "38f77464": 31400, "110fab38": 31401, "ce1cc057": 31402, "dfd5767e": 31403, "27d6148c": 31404, "67079ec2": 31406, "53fe8b7f": 31407,
    "2a183aee": 31408, "a2da3711": 31409, "3f3d9661": 31410, "29d563f1": 31411, "849e95a8": 31412, "bd265acf": 31413, "bc78b233": 31414, "ba461170": 31415,
    "debda7d3": 31416, "a984559d": 31417, "3503a837": 31418, "5ead3221": 31419, "b37467b4": 31420, "b2c73fe9": 31421, "dfa51776": 31422, "825dc25b": 31423,
    "ab9cff4a": 31424, "7ec1ef77": 31425, "ff7a1796": 31426, "6c64b8ab": 31427, "53aa87c2": 31428, "c3e8dbb6": 31429, "379b9d65": 31430, "6207a27c": 31431,
    "65aa298c": 31432, "65a01fbd": 31433, "b816540d": 31434, "7de1b0d5": 31435, "510ab782": 31436, "76688f54": 31437, "bbd8e944": 31438, "06784b8c": 31439,
    "77239f59": 31440, "a952dc30": 31441, "18c3457c": 31442, "d2bc8ccf": 31443, "5f040fd6": 31444, "6235727d": 31445, "f66d9dd0": 31446, "2afb7ea3": 31447,
    "b7e2c01d": 31448, "ef0d292c": 31449, "4fc922aa": 31450, "8a433909": 31451, "1424a43c": 31452, "3a292a9f": 31453, "f12d0cbe": 31454, "77b07c12": 31455,
    "8fcb5e2e": 31456, "b19824d1": 31457, "2c261d5a": 31458, "cc97426e": 31459, "a9542980": 31460, "4b71488e": 31461, "2be57d1a": 31462, "98780fc7": 31463,
    "8f7693d7": 31464, "8737a6ce": 31465, "acf267b7": 31466, "efd17791": 31467, "634414f3": 31468, "d83e7cad": 31469, "ba53718e": 31470, "9de592b8": 31471,
    "a93a2303": 31472, "f5540d24": 31473, "bc6dfd5c": 31474, "05acf83a": 31475, "47402dce": 31476, "73d2275f": 31477, "df7a3984": 31478, "ef1d975c": 31479,
    "9c4a00c5": 31480, "adf2c3b5": 31481, "05e623fc": 31482, "efc1443a": 31483, "abaa9bd0": 31484, "3addd366": 31485, "1e89e347": 31486, "6d23d2fb": 31487,
    "6ea729de": 31488, "6372aa2d": 31489, "1b5dc8bd": 31490, "70a310c3": 31491, "f278fdcd": 31492, "2d1387cb": 31493, "eb3d1fc8": 31494, "fcb32737": 31495,
    "4cf2391c": 31496, "dcc12676": 31497, "6c1e87f2": 31498, "c216820c": 31499, "725fe10c": 31500, "51bc01f0": 31501, "2ed4a3d9": 31502, "3b7f7af3": 31503,
    "f4b0a721": 31504, "505bbcba": 31505, "0d69812a": 31506, "38f2f070": 31507, "f1bdfdc0": 31508, "1d4d3e7d": 31509, "432a53ae": 31510, "5a9b6a85": 31511,
    "582d4849": 31512, "ee933c87": 31513, "2cf93c3a": 31514, "03f983e8": 31515, "4adee9d5": 31516, "25c66f42": 31517, "3b240543": 31518, "4cb8b55a": 31519,
    "638b69ea": 31520, "b49f7563": 31521, "f854cc43": 31522, "2c7b86ca": 31523, "729947f5": 31524, "cd8ae105": 31525, "f32b7ba8": 31526, "164febe0": 31527,
    "d7cbf356": 31528, "64151dfb": 31529, "611d30a9": 31530, "ffdc5f92": 31531, "b9c33b5a": 31532, "ac67581a": 31533, "098b53c0": 31534, "500a588c": 31535,
    "b47a3367": 31536, "48338c30": 31537, "c7272ef4": 31538, "87cb158f": 31539, "e0a3de49": 31540, "3072cc4d": 31541, "42e643c6": 31543, "cdbad3d0": 31544,
    "4e9adf8f": 31545, "a3ef00da": 31546, "fb030c30": 31547, "31d2aabf": 31548, "1889b2c6": 31549, "4c83d40f": 31550, "4e5d8633": 31551, "9b7b2e5e": 31552,
    "35e968fc": 31553, "12c2bad3": 31554, "de7cc384": 31555, "88a6ebdf": 31556, "8dd8d5a1": 31557, "aac95864": 31558, "a34c5827": 31559, "680d1a77": 31560,
    "9ccbbf5c": 31561, "b6c13a6e": 31563, "11d2d362": 31564, "7f623f8a": 31565, "3826eb31": 31566, "6ab3f018": 31567, "d14ac836": 31568, "fbf911ef": 31569,
    "aaccbdce": 31571, "781da7d1": 31572, "9bed1806": 31573, "6f22fc7c": 31574, "1f11f8c4": 31575, "569ad020": 31576, "624fbd09": 31577, "99a5c9c3": 31578,
    "51b10e3a": 31579, "c939ae73": 31580, "bc1aee7a": 31581, "c4979d07": 31582, "3e32eac8": 31584, "5e002570": 31585, "81401ea0": 31586, "347c746c": 31587,
    "ac03f51e": 31588, "f9d6a2b9": 31589, "c3bb870c": 31590, "32a8e26f": 31591, "ecb50d9d": 31592, "ce6b3e02": 31593, "24b7526a": 31594, "d7a199c5": 31595,
    "f9c10465": 31596, "3371cfd1": 31597, "88099bab": 31598, "886fcc4c": 31599, "98def251": 31600, "865e3136": 31601, "601fe1b0": 31602, "1f101303": 31603,
    "09c0683a": 31604, "6dd0ea77": 31605, "9eaac52c": 31606, "2f051149": 31607, "ebfc50c7": 31608, "2bc61884": 31609, "e5748450": 31610, "c0a5570d": 31611,
    "c982da86": 31612, "311060ab": 31613, "ee816c28": 31614, "d0210784": 31615, "96d24445": 31616, "65f5d079": 31617, "1c12220c": 31618, "27e7027e": 31619,
    "06262369": 31620, "c4c3ce2b": 31621, "c0ae2de3": 31622, "2926be36": 31623, "0142cea4": 31624, "fdb2c912": 31625, "824ae025": 31626, "38f956ff": 31627,
    "b3ced4ca": 31628, "fb71919c": 31629, "ee83e360": 31630, "0d305c38": 31631, "7afd051c": 31632, "d4bfecea": 31633, "407c8f90": 31634, "c282096d": 31636,
    "5b39ce42": 31637, "fc7a92a7": 31638, "e73fe6de": 31639, "76188ba2": 31640, "e93e473d": 31641, "ef72b1e6": 31642, "12baee5a": 31643, "c8fa6eac": 31644,
    "aeb7d8ee": 31645, "6d8f7b5f": 31646, "b5539743": 31647, "32a1aa97": 31648, "85399f21": 31649, "156fd5f1": 31650, "63e38bb5": 31651, "03c562ee": 31652,
    "da05a386": 31653, "39168de4": 31654, "5b23d557": 31655, "02dc599a": 31656, "2e5a59cc": 31657, "3ae555ee": 31658, "fa2543be": 31659, "0157503a": 31660,
    "d099275f": 31661, "0bab0a11": 31662, "def2db7a": 31663, "d2cdfa93": 31664, "df399474": 31665, "01d25269": 31666, "f710e895": 31667, "a1ffd983": 31668,
    "9c17dad3": 31669, "31a59ec0": 31670, "56e1654f": 31671, "65aeecd3": 31672, "869b58d9": 31673, "0076b62d": 31674, "dcb623e0": 31675, "d3dc524f": 31676,
    "d1253790": 31677, "5cb820ad": 31678, "339cd6eb": 31679, "d80bfd73": 31680, "eb78d3e7": 31681, "8fef1793": 31682, "8c599114": 31683, "f73d13b3": 31684,
    "6cc4d53a": 31685, "f01708d8": 31686, "d6b3b570": 31687, "96aff379": 31688, "9dc2cb71": 31689, "80411c21": 31690, "83ce018e": 31691, "14c23393": 31692,
    "f8c6a2e2": 31693, "39f283f9": 31694, "5246fb7c": 31695, "4d572c9a": 31696, "61aa8480": 31697, "7e8fcbdb": 31698, "be3c6b0b": 31699, "b19eb4cc": 31700,
    "0cfe9f19": 31701, "5c9eb477": 31702, "33f10ca8": 31703, "a70dfddd": 31704, "c4a53aa5": 31705, "1851aa7e": 31706, "479ab269": 31707, "8bd8cacb": 31708,
    "12e7f38e": 31709, "ab34bb15": 31710, "34d3b0c8": 31711, "61a10c66": 31712, "9bf1b822": 31713, "2944915e": 31714, "01193d89": 31715, "c6be5d5b": 31716,
    "3539985d": 31717, "5dbd7a20": 31718, "1aee9497": 31719, "9348f464": 31720, "e9ce9b7b": 31721, "006f69f3": 31722, "998d0c46": 31723, "8d91694e": 31724,
    "379568ab": 31725, "4c395cb3": 31726, "f52bfa31": 31727, "4a22b51e": 31728, "9721588a": 31729, "d2f48425": 31730, "2a06fb06": 31731, "9794e151": 31732,
    "08f19f64": 31733, "4d943a22": 31734, "e8711d17": 31735, "8f0a0ae8": 31736, "27f77d11": 31737, "3f65db59": 31738, "2c644003": 31739, "9011b709": 31740,
    "a7f1042d": 31741, "11bab2e3": 31742, "fb90f50f": 31743, "3926f66c": 31744, "f21be087": 31745, "9cc5e824": 31746, "7ffee927": 31747, "2c8d2040": 31748,
    "bc44dfc5": 31749, "350fd1c5": 31750, "4a35f489": 31751, "fa24c0d3": 31752, "b334644e": 31753, "d1281a06": 31754, "c9010f1c": 31755, "39149c19": 31756,
    "554b6bff": 31757, "93d8c09f": 31758, "438c0c0a": 31759, "98b4ad28": 31760, "9605167f": 31761, "f2ce5a3b": 31762, "4d35c9d0": 31763, "36a42fff": 31764,
    "de0dbe82": 31765, "b5b92c60": 31766, "27670c39": 31767, "2cb9bebe": 31768, "b7fb77b5": 31769, "144e2be5": 31770, "84a16dd8": 31771, "dc2e8448": 31772,
    "4ae54ede": 31773, "5790dc36": 31774, "9b2c410c": 31775, "fa9b1797": 31776, "575b2027": 31777, "ea527dc3": 31778, "197b917f": 31779, "3f950cf8": 31780,
    "dc6a65a3": 31781, "36e42129": 31782, "0f3117e0": 31783, "d0fba58f": 31784, "b3170493": 31785, "971ca31c": 31786, "e7de0b19": 31787, "eac7d299": 31788,
    "5e65ab75": 31789, "70ef8d32": 31790, "404a75da": 31791, "ab4af0fd": 31793, "5c24fb60": 31794, "44cfdc17": 31795, "fd0d983b": 31796, "fb10bd20": 31797,
    "aa7cac03": 31798, "9ce9f504": 31799, "521ce782": 31800, "2abff6cc": 31801, "0fff98ca": 31802, "92b47e4f": 31803, "181ae19c": 31804, "e44a3739": 31805,
    "c8494227": 31806, "5fd3991b": 31807, "acfbfa78": 31808, "0c07475f": 31809, "0596f299": 31810, "ceb2c788": 31811, "635add3a": 31812, "d3604bec": 31813,
    "80c55411": 31814, "d5384a6f": 31815, "e3a97fed": 31816, "c55d4c8e": 31817, "f2c78f5d": 31818, "66d713a2": 31819, "e8b8f570": 31820, "02734b35": 31821,
    "3ccf6624": 31823, "25b4de3f": 31824, "67493e60": 31825, "c70794f8": 31826, "dd47463f": 31827, "e06f1524": 31828, "5ebc5b92": 31829, "8115c8bd": 31830,
    "944cc2a8": 31831, "399b7d1c": 31832, "046885b1": 31833, "571f5c02": 31834, "84882cfa": 31835, "2d6cd966": 31836, "eac7b90e": 31837, "8c7a85c7": 31838,
    "34538b21": 31839, "6ed86bdb": 31840, "27584a86": 31841, "98a0d200": 31842, "71b9f178": 31843, "9e8a032e": 31844, "f18603bc": 31845, "cc43edfb": 31846,
    "64ba512d": 31847, "88d5baf1": 31849, "c390526f": 31850, "abcc9638": 31851, "73b7d196": 31852, "591331f3": 31853, "8d4e1a28": 31854, "42a02eac": 31855,
    "b7c05c67": 31856, "be1df8e0": 31857, "c9aacd56": 31858, "beb37131": 31859, "d2662d32": 31860, "65f16849": 31861, "afd5a102": 31862, "bb74c313": 31863,
    "f349c34b": 31864, "097ca768": 31865, "7c8cc625": 31866, "371626ba": 31867, "848dd149": 31868, "bbfb4834": 31869, "8de7bf13": 31870, "8c911bbb": 31871,
    "71a447fa": 31872, "665e3cd0": 31873, "90cd5ddb": 31874, "7725b072": 31875, "d75874b7": 31876, "5ed86fef": 31877, "c10cc507": 31878, "5ddeaedf": 31879,
    "2041f08a": 31881, "9d0d519d": 31882, "eb82fd94": 31883, "ecab1dd4": 31884, "79fe660c": 31885, "78cd2a2a": 31886, "0b2ef315": 31887, "60de54fb": 31888,
    "65ef215c": 31889, "ac8827f5": 31890, "38c479ba": 31891, "c4ebd883": 31892, "59992dbb": 31893, "25646e66": 31894, "e0704f82": 31895, "1ab20162": 31896,
    "9b22ee23": 31897, "33cbb314": 31898, "f3af107f": 31899, "ca352709": 31900, "03ce8204": 31901, "484afdc9": 31902, "e9123b19": 31903, "96eb4f29": 31904,
    "a492796f": 31905, "4b6e598c": 31906, "a7f3799d": 31907, "02e399c1": 31908, "87e5bffc": 31909, "17a7046d": 31910, "d8817338": 31911, "8418d151": 31913,
    "0ea50edd": 31914, "12ae2393": 31915, "859c37d9": 31916, "e7cb5beb": 31917, "a4f1b956": 31918, "d2da9256": 31919, "3434e336": 31920, "d7daf326": 31921,
    "29e344c6": 31922, "940ad896": 31923, "edc8c7f9": 31924, "1fcfa586": 31925, "8c778a1f": 31926, "9f70fdeb": 31927, "6c6729ee": 31928, "7915d974": 31929,
    "77de98ee": 31930, "903c9f75": 31931, "d2f9d160": 31932, "6e2038e9": 31933, "ade26225": 31934, "6b3151e3": 31935, "b138c17d": 31936, "d452d242": 31939,
    "b2708adb": 31940, "810b8176": 31941, "c6173f96": 31942, "a9c9990e": 31943, "0e57c0fe": 31944, "85ff6283": 31945, "ae9b7294": 31946, "be123e8b": 31947,
    "52a22bcf": 31948, "4432bac2": 31949, "5478c10e": 31950, "2561a9bc": 31951, "d81c6482": 31952, "932410a6": 31953, "7a9aa626": 31954, "0ea600d3": 31955,
    "08219296": 31956, "12e0dc27": 31957, "0df5c940": 31958, "11d3e5e6": 31959, "2da63f15": 31960, "b6aa602b": 31961, "c6dbb541": 31962, "4d379a3e": 31963,
    "0d172737": 31964, "c52e65a5": 31965, "c2f608e7": 31966, "2d1633cb": 31967, "7e212e92": 31968, "86a95a87": 31969, "26a5d7bb": 31970, "48bed0a4": 31971,
    "9d9cdcd3": 31972, "f63bd6c3": 31973, "d4275bed": 31974, "6439882a": 31975, "4614b4a3": 31976, "db4f6536": 31977, "f85181b4": 31978, "a0dc7263": 31979,
    "91b680a8": 31980, "e95b859d": 31981, "4ba21aa7": 31982, "bea4c3d2": 31983, "ac2e0dbd": 31984, "97cbb53d": 31985, "16c0b050": 31986, "da34cf50": 31987,
    "14c5c25b": 31988, "97fd890d": 31989, "7ecf53ab": 31990, "93022bb7": 31991, "a05edf79": 31992, "bbd15bd6": 31994, "a2d7c10b": 31995, "cf0d734e": 31996,
    "9b406834": 31997, "b8b82b8c": 31998, "ca9f7350": 31999, "c2453f72": 32000, "8ad1c7e8": 32001, "e639fe5a": 32002, "f6d9c1fb": 32003, "5c81c47f": 32004,
    "d219a0eb": 32005, "6b7858bf": 32006, "b1e651f8": 32007, "da9d8c81": 32008, "f10780c9": 32009, "be7746c2": 32011, "bf2c8f66": 32012, "3dbf509b": 32013,
    "66379e5d": 32014, "af4c558f": 32015, "8ea2c71a": 32016, "97d56b81": 32017, "1a0dd37f": 32018, "34e24d5f": 32019, "c95e2ddb": 32020, "37d7ead7": 32021,
    "dfcadca1": 32022, "d74a83f8": 32023, "0c21968e": 32024, "b14d1f7f": 32025, "031435e9": 32026, "604a8110": 32027, "bf0fb226": 32028, "bfc1cacb": 32029,
    "8081f7f6": 32030, "af25c5d1": 32031, "84784c09": 32032, "13f4016a": 32033, "a41e987e": 32034, "ab9be03b": 32035, "08f41636": 32036, "def0fb44": 32037,
    "61327ab6": 32038, "d6bb69b8": 32039, "564af281": 32040, "0ddb40ee": 32041, "2a76d05d": 32042, "410eb531": 32043, "298aa621": 32044, "928bda9d": 32045,
    "2b46b316": 32046, "178bfa46": 32047, "440cf258": 32048, "21ca66ce": 32049, "49363a2f": 32050, "9ce5e116": 32051, "e981eb58": 32052, "bb8eae83": 32053,
    "95a68709": 32055, "0ba1b8fe": 32056, "e3ca569c": 32057, "ccc18565": 32058, "119b0a22": 32059, "4464b8e7": 32060, "ed41de20": 32061, "f24e70e7": 32062,
    "5da19ac5": 32063, "d9939941": 32064, "76c4c78b": 32065, "2fb5354c": 32066, "6ca9ced6": 32067, "7032b910": 32068, "453bf272": 32069, "735e7910": 32070,
    "01f2aac6": 32071, "c60518e1": 32072, "7061e9a5": 32073, "26872f98": 32074, "453148be": 32075, "aa2fbe55": 32076, "e146614d": 32077, "93039dc2": 32078,
    "64863eba": 32079, "f25f8eaa": 32080, "019eb4dd": 32081, "0635e0b7": 32082, "f7e7456d": 32083, "fd097d4b": 32084, "676e98b8": 32085, "24c10274": 32086,
    "b6887e08": 32087, "b3fb8760": 32088, "8468c155": 32089, "f8afad10": 32090, "c0ac7f49": 32091, "bcee8b5e": 32092, "79daf45d": 32093, "cb33a55d": 32094,
    "eef9afca": 32095, "e301e243": 32096, "dbeb77b9": 32097, "e7f9390f": 32098, "d9451a8c": 32099, "1c059208": 32100, "bf131bb3": 32101, "72dd9afc": 32102,
    "36ce6b11": 32103, "2f3b044c": 32104, "d72c6d41": 32105, "3d11a490": 32106, "d26f4412": 32107, "013ff15c": 32108, "968d2a13": 32109, "305fdef0": 32110,
    "ee4a4706": 32111, "71a89f37": 32112, "bdb300d3": 32113, "70880c87": 32114, "1b8b6e71": 32115, "c3fce12f": 32116, "636d0c32": 32117, "4b58f03b": 32118,
    "21704e2a": 32119, "25ba7663": 32120, "087fbe94": 32121, "0a1433ca": 32122, "5deb657d": 32123, "435cd349": 32124, "aac16beb": 32125, "09977197": 32126,
    "4fe64b07": 32127, "4f24c434": 32128, "2345a96f": 32129, "3dafffcb": 32130, "ec34b152": 32131, "838f1e0b": 32132, "1a2b3031": 32133, "fa33b982": 32134,
    "412025e1": 32135, "6272a8e7": 32136, "828607ac": 32137, "fac24231": 32138, "01d86be9": 32139, "d9bd5234": 32140, "904c7162": 32141, "98a21b9b": 32142,
    "5d8bccad": 32143, "a56e6973": 32144, "ca7472ac": 32145, "f0216ae5": 32146, "94be9a7b": 32147, "7da339f1": 32148, "7c00bfd1": 32149, "52ed4df7": 32150,
    "8c0a8e49": 32151, "0a3bcb6e": 32152, "386fdcb7": 32153, "db1d7afe": 32154, "3d0f6ab8": 32155, "f997f9c4": 32156, "aadf5f83": 32157, "74cab10c": 32158,
    "c8daf89a": 32159, "54d18c9e": 32160, "9a379b92": 32161, "7ca9c1f6": 32162, "cb175326": 32163, "0bc4fb96": 32164, "5ab12f2a": 32165, "54964ecc": 32166,
    "b7feb411": 32167, "b7039653": 32168, "1a68fa55": 32169, "30def7db": 32170, "61810cd2": 32172, "4269354a": 32173, "62c4801b": 32174, "fd826c43": 32175,
    "46c74498": 32176, "deac27e7": 32178, "27f8c23f": 32179, "625eda15": 32180, "f6bfb1be": 32181, "3d9cbd81": 32182, "ff520720": 32183, "c233fc74": 32184,
    "fb53afd4": 32185, "96f4b348": 32186, "24b8b2d5": 32187, "0fcfc899": 32188, "4315d774": 32189, "9de18086": 32190, "a1803920": 32191, "39974ad5": 32192,
    "46ffc8a7": 32193, "caf2f399": 32194, "4e668352": 32195, "5d53723c": 32196, "7262485f": 32197, "52e31d78": 32198, "c96a7e51": 32199, "f0d42a06": 32200,
    "4a882050": 32201, "aeee9bde": 32202, "3829c1c4": 32203, "75d5a7ba": 32204, "baaf225d": 32205, "08700102": 32206, "787099ef": 32207, "3849aacb": 32208,
    "cca47749": 32209, "00dea433": 32210, "327baed1": 32211, "21d50e58": 32212, "479c33a5": 32213, "acc17fd6": 32214, "0c130aec": 32215, "d8467e98": 32216,
    "0a3e7a26": 32217, "64c9d2fc": 32218, "a739c68f": 32219, "eababc30": 32220, "5524ca66": 32221, "7b152637": 32222, "67cfc98a": 32223, "da60987a": 32224,
    "88d5fd3f": 32225, "30af039e": 32226, "cd3e47e6": 32227, "b10d0aad": 32228, "ebc8eb12": 32229, "d3c83e28": 32230, "29e41467": 32231, "958881dc": 32232,
    "a1131d3a": 32233, "6fe8d7dc": 32234, "f067af33": 32235, "d3ff9a39": 32236, "f4f4a2f7": 32237, "fc21a9a3": 32238, "7f66b2e9": 32239, "c09bfd5f": 32240,
    "628881b5": 32241, "7d5fa437": 32242, "708767d0": 32243, "8e26ed95": 32244, "aca0aea5": 32245, "6501734f": 32246, "4a166255": 32247, "fc7572af": 32248,
    "f59c1d5f": 32249, "74febc0c": 32250, "e1d4adff": 32251, "36a2a81f": 32252, "1c5959db": 32253, "1ec1c01c": 32254, "d8e4fad0": 32255, "754acb80": 32256,
    "8f4e0d15": 32257, "86a0c815": 32259, "3d7a2b3d": 32260, "e4ff47b5": 32261, "8273468b": 32262, "8c23b91d": 32263, "5518be87": 32264, "21f78659": 32265,
    "478feb4f": 32266, "b0d20920": 32267, "17c36a55": 32268, "e339ce4e": 32269, "f503fd26": 32270, "e83ef93c": 32271, "00fcd8c0": 32272, "1260ca8d": 32273,
    "6d61e68b": 32274, "8a9f08af": 32275, "c2334251": 32276, "bcaf37b4": 32277, "146d05f2": 32278, "024451d7": 32279, "4a7cde9a": 32280, "8e4c3ee2": 32281,
    "4c5e4a4a": 32282, "f59ad499": 32283, "9c3bda26": 32284, "b179426c": 32285, "058d5e7f": 32286, "bef74110": 32287, "e2e3ae9f": 32288, "e46057ae": 32289,
    "1195480a": 32290, "e75e51b1": 32291, "d0f25620": 32292, "d54d3bcb": 32293, "f3aa1a59": 32294, "e6fd083a": 32295, "9aa68df8": 32296, "7e7e4758": 32297,
    "2ed11853": 32298, "34907c10": 32300, "0906ec3f": 32301, "bd7330aa": 32302, "f28cf758": 32303, "c6beaeaa": 32304, "c2af3299": 32305, "db73cd9b": 32306,
    "41fea30b": 32307, "53bf4da5": 32308, "bdc1e2e0": 32309, "78c96d13": 32310, "67ab7d80": 32311, "331c4931": 32312, "69439ed0": 32313, "f471a212": 32314,
    "a736fa30": 32315, "69ec7a00": 32316, "5c51ec32": 32317, "fb5fc64a": 32318, "60d9cabd": 32319, "60b78591": 32320, "e617358f": 32321, "b53c7d7b": 32322,
    "d6d93612": 32323, "a9b0dc65": 32324, "2dfb06c7": 32325, "b14e5ffe": 32326, "f0c4f3ea": 32327, "2f1dc5db": 32328, "ad226578": 32329, "3b471b18": 32330,
    "61d48c7a": 32331, "eb90b744": 32332, "a4129b63": 32333, "880dc12a": 32334, "ee9c092b": 32335, "ac22705f": 32336, "1ae63f3e": 32337, "e8fe91e6": 32338,
    "2a9d812f": 32339, "2782128f": 32340, "b9eecc82": 32341, "31e610f2": 32342, "55048a4c": 32343, "343c1f78": 32344, "2d0905bb": 32345, "f5d47bde": 32346,
    "299972bf": 32347, "9289dbc3": 32348, "9aec0c2e": 32349, "305d6aea": 32350, "44eecc94": 32351, "bf1658a7": 32352, "7e9e3a6a": 32353, "607e8310": 32354,
    "42e8029f": 32355, "b21e967a": 32356, "46e75b1e": 32357, "fbf5de7a": 32358, "5a640a3c": 32359, "7497391a": 32360, "9a9245d8": 32361, "302374bc": 32362,
    "4931f4ef": 32363, "c3e269e1": 32364, "ce2613e3": 32365, "26fd409b": 32366, "95ada7c6": 32368, "f88cfa58": 32369, "cab67e2b": 32370, "ef6eb013": 32371,
    "8a066dec": 32372, "cda43a5e": 32373, "8309286d": 32374, "4fede7dd": 32375, "71544ee1": 32376, "6da23994": 32377, "aa9c52be": 32378, "aaa54e80": 32379,
    "60146e54": 32381, "2dc13504": 32382, "2da4403c": 32384, "9609c34f": 32385, "edb1647b": 32386, "5dabbc3d": 32387, "f221852f": 32388, "712eac36": 32389,
    "36e58f48": 32390, "07dc100a": 32391, "421a8503": 32392, "70e242a9": 32393, "0c0a7921": 32394, "d2380e17": 32395, "7f215fbe": 32396, "81fcb8c7": 32398,
    "f5e6ab7f": 32399, "8300fa5e": 32400, "3fcc42e4": 32401, "c38a0bbf": 32402, "095e6b91": 32403, "0e0fe6bd": 32404, "c544a547": 32405, "35b70e46": 32406,
    "93f3fdfa": 32407, "dcf95405": 32408, "6beaae10": 32409, "b33c8e4a": 32410, "436fdeb2": 32411, "20d6aeb9": 32412, "c0b5be53": 32413, "45826b51": 32414,
    "61607b64": 32415, "7a3d85cf": 32416, "e20f60ee": 32417, "6167d09b": 32418, "5faeb829": 32419, "9b1881a0": 32420, "119738d0": 32421, "b89387c3": 32422,
    "5e616672": 32423, "35dc0a5c": 32424, "735d5c7d": 32425, "38c45068": 32426, "3814b7ec": 32427, "bcd454d7": 32428, "d4cc6f01": 32429, "8fe2200d": 32430,
    "70defe95": 32431, "bd53ec6f": 32432, "82892de0": 32433, "4c4cd544": 32434, "a587c2f9": 32435, "910fe863": 32436, "09a0327f": 32437, "84c188a3": 32438,
    "08a5ca6c": 32439, "ee788990": 32440, "0c86fba7": 32441, "715eae22": 32442, "311bc3cb": 32443, "1e5f1be2": 32444, "f56b3b0c": 32445, "c7f42c47": 32446,
    "e5339b05": 32447, "8ba30b66": 32448, "a3825128": 32449, "d718f59c": 32451, "dc7168c7": 32452, "203daad0": 32453, "4ea08465": 32454, "49909aeb": 32455,
    "e62a1ea9": 32456, "dcadda15": 32457, "6457b644": 32458, "d4a17192": 32459, "97211cc4": 32460, "d30c0a33": 32461, "59aee443": 32462, "6d16eae6": 32463,
    "9cd59d31": 32464, "2ac6a8c8": 32465, "8186be36": 32466, "388bfea0": 32467, "f23e06ad": 32468, "10f9cfbe": 32469, "e243635c": 32470, "6a0ecaec": 32471,
    "9218b328": 32472, "fe8ff61d": 32473, "924f8b9d": 32474, "72a75c5b": 32475, "c72b6d7e": 32476, "9e87afc9": 32477, "6244c79c": 32478, "7964bf68": 32479,
    "979adf0e": 32480, "cee2eab2": 32481, "b31874bb": 32482, "c246a632": 32483, "a63165e9": 32484, "e0a605fd": 32485, "2b4a6192": 32486, "5688b420": 32487,
    "05ddd509": 32488, "08cbee7a": 32489, "e000f95f": 32490, "07244040": 32491, "617352fa": 32492, "fa69a380": 32493, "6158d325": 32494, "e855ac06": 32495,
    "47afb63d": 32496, "e09c94bb": 32497, "a709dd47": 32498, "102ebde1": 32499, "166e0666": 32500, "c15f49cd": 32501, "67d8dd42": 32502, "6b13d96c": 32503,
    "a2a33c18": 32504, "48a71075": 32505, "79eeb781": 32506, "918e0a7b": 32507, "38a2f1f6": 32508, "118b3873": 32509, "03bdd5a1": 32510, "a32d6c8b": 32511,
    "0a64aec2": 32512, "97149c66": 32513, "40027f40": 32514, "4f9d61e1": 32515, "ac948dee": 32516, "0cb10e30": 32517, "8ffb444b": 32518, "bda693a1": 32519,
    "14d5c936": 32520, "2e7a4277": 32521, "99d94ddc": 32523, "6d122f0d": 32524, "291f9d9c": 32525, "d94cb21d": 32526, "847b5210": 32527, "a771ad61": 32528,
    "8c94ca7e": 32529, "475ea2fd": 32530, "9f67b6a3": 32531, "ec210a6c": 32532, "3394656c": 32533, "393c84a7": 32534, "78b6a5ae": 32535, "0d3eda59": 32536,
    "c28305f7": 32537, "12b15a9c": 32538, "872a2929": 32539, "d2b9287b": 32540, "a3405e39": 32541, "08c46c65": 32542, "1906a38e": 32543, "bcd1eeb3": 32544,
    "79ac75db": 32545, "3f128f44": 32546, "0dbb2100": 32547, "3292feb7": 32548, "4c1fd2c6": 32549, "790323ae": 32550, "e727162c": 32551, "36ac7f7f": 32553,
    "a1c48087": 32554, "1d3c4a51": 32555, "a889c116": 32556, "b3dd6b55": 32557, "c6573fb6": 32558, "f6749751": 32559, "17a1bace": 32560, "9595e88a": 32561,
    "9e9b7952": 32562, "c87d8ae6": 32563, "aa174134": 32564, "6e996fbf": 32565, "58ac6207": 32566, "c2bb4efd": 32567, "d1707f42": 32568, "a39b6e4f": 32569,
    "8a981cf6": 32570, "577d019a": 32571, "e9c6c52d": 32572, "291a1dd4": 32573, "1cd127e9": 32574, "c7695dce": 32575, "a006c14a": 32576, "d61a2c3f": 32577,
    "659463e8": 32578, "e84940de": 32579, "379d1d35": 32580, "21db3abc": 32581, "b3a99948": 32582, "12e774b2": 32583, "259ef286": 32584, "fb9b1317": 32585,
    "e34696dd": 32586, "1d00212b": 32587, "f63fc931": 32588, "f96bfac3": 32589, "82039c6e": 32590, "3c48c401": 32591, "89e99397": 32592, "b333a838": 32593,
    "3e439d31": 32594, "11c47ab7": 32595, "fdc31d4c": 32596, "f25acb21": 32597, "852f61af": 32598, "3e8e59be": 32599, "d341dc2f": 32600, "11dab918": 32601,
    "69360aa9": 32602, "bbae833d": 32603, "feeb19b0": 32604, "ed6914a3": 32605, "c7f5f62e": 32606, "8c1467dc": 32607, "f9e2a290": 32608, "ad02a3f3": 32609,
    "165a7faf": 32610, "f792953e": 32611, "31c67659": 32613, "c2caaf97": 32614, "14e88bc0": 32615, "37061eae": 32616, "cfe1cf73": 32617, "7160d578": 32618,
    "df98be46": 32619, "47d4aa84": 32620, "d33c88ea": 32621, "7dd9b8c6": 32622, "4488a9ab": 32623, "e6f6dfc3": 32624, "c61fba64": 32625, "a37554a2": 32626,
    "53ce9713": 32627, "0c5b7545": 32628, "2b3de698": 32629, "f8085eb5": 32630, "e4075bf4": 32631, "4ebf223a": 32632, "021829f5": 32633, "a4959b52": 32634,
    "090256a5": 32635, "633bf4db": 32636, "3ff0052b": 32637, "d979a134": 32638, "1a0b12ee": 32640, "5428a322": 32641, "afe72afa": 32642, "a022c78c": 32643,
    "21e96864": 32644, "64dc7e18": 32645, "e670875c": 32646, "8d539d8a": 32647, "c8dbf077": 32648, "1a121984": 32649, "7d556a4c": 32650, "ac5e4f00": 32651,
    "42e7fb4d": 32652, "20f1a240": 32653, "6d05c04e": 32654, "73040eae": 32655, "0dc361fa": 32656, "e856e523": 32657, "3e9985da": 32658, "0d129105": 32659,
    "8b6138f1": 32660, "ba569164": 32661, "c8ad7ee1": 32662, "37c55801": 32663, "cb910f3c": 32664, "560ff321": 32665, "d90fc0b6": 32666, "64d30130": 32667,
    "cbf74922": 32668, "671c524b": 32669, "4ab783b3": 32670, "1154c84c": 32671, "210d1b01": 32672, "6f47ec1a": 32673, "c8bc07e3": 32674, "a4ab3dd1": 32675,
    "caac335d": 32676, "0bf97eaa": 32677, "0f0127ff": 32678, "dcc15f47": 32679, "3cc0d367": 32680, "5721ebb3": 32681, "15e19991": 32682, "de54e6b5": 32683,
    "158e488b": 32684, "ed11c548": 32685, "fb197349": 32686, "98b28fdd": 32687, "3d6ab7cb": 32688, "a7c907c5": 32689, "6e7e701b": 32690, "82cbc793": 32691,
    "bee983ba": 32692, "bee650fa": 32694, "59a7edcd": 32695, "df364e07": 32696, "bbdbbd14": 32697, "8d448fc7": 32698, "cc2e058c": 32699, "22d2e496": 32700,
    "af17a8a2": 32701, "e08d9ff2": 32702, "d8b296f3": 32703, "a99803bc": 32704, "a0905b5d": 32705, "b4bbbd74": 32706, "bd36d77b": 32707, "22c4bc14": 32708,
    "7b256f9f": 32709, "57e937e6": 32710, "f5503a66": 32711, "f72371a5": 32712, "16bfdc1a": 32713, "34de7c0e": 32714, "1e7d0805": 32715, "dc90e3e6": 32716,
    "9724a1b5": 32717, "4f9d6af5": 32718, "a2c2d135": 32719, "4fc82349": 32720, "901930d2": 32721, "a1e9ab9a": 32722, "737cdc29": 32723, "921ee9c2": 32724,
    "95dbc30e": 32725, "ee5f4584": 32726, "2fd12ae7": 32727, "1d42421a": 32728, "afc69c1b": 32729, "2e1beed4": 32730, "efd865a1": 32731, "91e62649": 32732,
    "b47c8388": 32733, "4973e221": 32734, "fcf7795e": 32735, "788d49ea": 32736, "d25b31cc": 32737, "67a8dd67": 32738, "b9b8cad0": 32739, "7425b03d": 32740,
    "27e15800": 32741, "0042b63f": 32742, "78d20d18": 32743, "019bca52": 32744, "85f91e37": 32745, "4c228422": 32746, "9aafb7e6": 32747, "a18a2a7d": 32748,
    "f98db5ad": 32749, "a5f44cb5": 32750, "2377316c": 32751, "c314638b": 32752, "5230e4f6": 32753, "1d833d1a": 32754, "b366dc55": 32755, "f8e06276": 32756,
    "6e3ea512": 32757, "9180349e": 32758, "6f9e36e9": 32759, "8fb7240e": 32760, "aeebbac6": 32761, "aa7af0bd": 32762, "8adfc4b4": 32763, "cbcbfb1c": 32764,
    "2f3e4221": 32765, "6362d3bd": 32767, "2a331df7": 32768, "f94a786c": 32769, "93dd312b": 32770, "8dc3ae10": 32771, "9aee4abb": 32772, "13622fc7": 32773,
    "5b01a67d": 32774, "721b82c5": 32775, "0314d2a1": 32776, "b4fba317": 32777, "465ec4ee": 32778, "f2effabb": 32779, "ad96b82a": 32780, "499640f0": 32781,
    "1e9f2b0b": 32782, "4c2706c7": 32783, "dd927072": 32784, "235cfb6b": 32785, "c856aa25": 32786, "3fd61e05": 32787, "192546cb": 32788, "400df45d": 32789,
    "2a7ea1c1": 32790, "e4ceba74": 32791, "d2e7ac85": 32792, "f4ca45eb": 32793, "0d0b666f": 32794, "1195dbfa": 32795, "a84e87c2": 32796, "387aaa66": 32797,
    "ee2657c6": 32798, "fe1101d6": 32799, "0efb2be7": 32800, "39486be5": 32801, "4e4472bf": 32802, "34a3f715": 32803, "15dc7aa0": 32804, "d0900bff": 32805,
    "9208b12c": 32806, "5fc843b8": 32807, "892c5dfe": 32808, "3231f58f": 32809, "20323eae": 32810, "1a18dc4e": 32811, "6bc62615": 32812, "a501b0c0": 32813,
    "05da98aa": 32814, "0cb3694b": 32815, "e5e99c6a": 32817, "2ff34bfc": 32818, "01faad32": 32819, "73fecc95": 32820, "2871efc5": 32821, "8e806411": 32822,
    "2a4c86b1": 32823, "f3a44f09": 32824, "7bb62fb8": 32825, "d8c184c3": 32826, "b42d1903": 32827, "76914ed0": 32828, "5cef7cad": 32829, "020c19df": 32830,
    "84f68d8c": 32831, "9199364a": 32832, "45eaaec0": 32833, "6837a7b7": 32834, "3f5761f4": 32835, "f12ff30c": 32836, "5768a3fc": 32837, "8ecea505": 32838,
    "e040a9af": 32839, "b3ccfa6d": 32840, "9814b5ad": 32841, "8260ef52": 32842, "591ce05b": 32843, "c6951096": 32844, "72cd5417": 32845, "cc079697": 32846,
    "0f7283f4": 32847, "26628dce": 32848, "c141d382": 32849, "71695a81": 32850, "2a31bafc": 32851, "2b97c802": 32852, "4c12083f": 32853, "adb6e6dd": 32854,
    "ce2bba32": 32855, "ec83ed60": 32856, "d90408e2": 32857, "e39e2982": 32858, "10ac13e1": 32859, "adae9f4e": 32860, "535e1db2": 32861, "e8961a04": 32862,
    "e7943b22": 32863, "ab310422": 32864, "f6fa56a2": 32865, "ebe104be": 32866, "317b06d8": 32867, "6b7c5d7d": 32868, "4b9c6036": 32869, "dbcbc9ef": 32870,
    "740f29de": 32871, "5650d7c3": 32872, "702c7771": 32873, "931958cc": 32874, "f26aa789": 32875, "c06ffe92": 32876, "3ece4406": 32877, "71655d0a": 32878,
    "893acf53": 32879, "a74612aa": 32880, "4ec4f6a8": 32881, "bef22dbe": 32882, "621dedf6": 32883, "0db5f7dc": 32884, "0d976be2": 32885, "2dad7219": 32886,
    "938c4737": 32887, "4fbf11e6": 32888, "132afe33": 32889, "cfd68df7": 32890, "07e81891": 32891, "d9462dee": 32892, "80da52df": 32893, "5c41e45c": 32894,
    "ca1e5879": 32895, "00ef8963": 32896, "cd7564ea": 32897, "7ba59164": 32898, "727f7861": 32899, "dfe96749": 32900, "1175dc06": 32901, "23d25cd3": 32902,
    "40b1fce3": 32903, "48c96e8f": 32904, "5d8acb64": 32905, "9098de5c": 32906, "ecf614c7": 32907, "ad3dd0ef": 32908, "1eb0fce6": 32909, "538450e0": 32910,
    "f2ed693d": 32911, "d298b61c": 32912, "e7ab1b56": 32913, "a0685b3b": 32914, "5eca6034": 32915, "3c4bbb30": 32916, "a50964fe": 32917, "5a252da0": 32918,
    "4016ffba": 32919, "f3525fef": 32920, "c3ce3d6a": 32921, "b5400ad0": 32922, "680b9d1b": 32923, "d86be150": 32924, "ca6d2837": 32925, "4d907502": 32926,
    "442960cf": 32927, "2bc8ed32": 32928, "a0569acf": 32929, "92c28aa7": 32930, "4ac82ab0": 32931, "820cf4e1": 32932, "a5921c10": 32933, "d0cd2f67": 32934,
    "4bfaa9f1": 32935, "e882789f": 32936, "4a310f27": 32937, "d20b42cc": 32938, "75ee43ad": 32939, "ad9333ec": 32940, "c2a0f789": 32941, "f727575c": 32942,
    "89a34ff5": 32943, "b3a82180": 32944, "652d3499": 32945, "ec25b3c5": 32946, "0c2fdc13": 32947, "ccf6ffd7": 32948, "aec330b2": 32949, "6cad36ff": 32950,
    "39c9df29": 32951, "40172e48": 32952, "a025fc7e": 32953, "0decf8a9": 32954, "4a176042": 32955, "4547a92a": 32956, "ed89a1a7": 32958, "b3b902e5": 32959,
    "4c32f0e1": 32960, "5a1b6100": 32961, "b1c5554d": 32962, "6b11c1c8": 32963, "78a5d2e1": 32964, "8de9b07d": 32965, "96316f72": 32966, "b904fe51": 32967,
    "dc377111": 32968, "cbd7d802": 32969, "9699bc07": 32970, "a5c23183": 32971, "a561eb76": 32972, "e9c99d6e": 32973, "92437bbd": 32974, "3c1d4fb5": 32975,
    "c22ff98b": 32976, "cf9d909f": 32977, "bbe65fb3": 32978, "15fe0913": 32979, "a77d1d77": 32980, "f82ea1b8": 32981, "0a47c43d": 32982, "82373bc4": 32983,
    "f929c6a0": 32984, "867fc949": 32985, "7200a37f": 32986, "3d9be980": 32987, "7b039c44": 32988, "8b07521d": 32989, "9c4a6e1d": 32990, "a0764703": 32991,
    "34afdc59": 32992, "61deafd9": 32993, "1fa457ec": 32994, "74294e88": 32995, "36116e37": 32996, "e84ca707": 32997, "e3989c0d": 32998, "b83828f8": 32999,
    "e49cec3e": 33000, "2d302dda": 33001, "8ae306f5": 33002, "0b0df95d": 33003, "a5131b6a": 33004, "e48a09a7": 33005, "07a32af9": 33006, "b0a3570f": 33007,
    "1117236c": 33008, "6fc52d84": 33009, "0f8b2c2f": 33011, "c4b82f32": 33012, "f699d011": 33013, "e4b722a0": 33014, "ff693971": 33015, "d10db79e": 33016,
    "7fd0204e": 33017, "d61fa8ea": 33018, "fa89fcdc": 33019, "93eec3f0": 33020, "554708bd": 33021, "1cd3ccf2": 33022, "0b8bd6f9": 33023, "4e5639eb": 33024,
    "ebbcd3df": 33025, "16a5a4e5": 33026, "fbc69bd5": 33027, "d040f316": 33028, "2b2ebdd3": 33029, "a125f11d": 33030, "0f08d578": 33031, "7a670319": 33032,
    "5125d0e9": 33033, "0b4ccd95": 33034, "809b7eaa": 33035, "a99a8e5a": 33036, "87bec139": 33037, "33a37277": 33038, "a6e375dc": 33039, "44332b19": 33040,
    "5550c756": 33041, "1e133f9f": 33042, "afe3744a": 33043, "a7739434": 33044, "d5f7768f": 33045, "af8e6905": 33046, "47c7a534": 33047, "c7741879": 33048,
    "94072ae9": 33049, "5d7cdb09": 33050, "7f76fd4b": 33051, "e71d3056": 33052, "74fe70c9": 33053, "72abd14f": 33054, "871a524a": 33055, "296d5f95": 33056,
    "8862c8fb": 33057, "cf596ea1": 33058, "0a1a538c": 33059, "0d63d02a": 33060, "a95a8b6f": 33061, "723394c2": 33062, "e3a672cf": 33063, "d14dcc3f": 33064,
    "0214935e": 33065, "0d8e1035": 33066, "e12675ec": 33067, "82b38100": 33068, "8bce9aaf": 33069, "7b650928": 33070, "05c08de5": 33071, "567f41c5": 33073,
    "d5fb3dc5": 33074, "442876c3": 33075, "d2b34534": 33076, "0661eadd": 33077, "885245bf": 33078, "fbee88f3": 33079, "6003ed0c": 33080, "9c5a91e6": 33081,
    "2edf84f0": 33082, "f08b66ea": 33083, "5ad57b30": 33084, "560d1362": 33085, "4db42e52": 33086, "68358b9d": 33087, "c20db847": 33088, "d13e4f00": 33089,
    "c2be5f2a": 33090, "fb47de28": 33091, "c6d45db8": 33092, "13c03cdf": 33093, "1e16ef0e": 33094, "f8735106": 33095, "2bccedd9": 33096, "07c2b50c": 33097,
    "78b5cb7d": 33098, "a7c2f492": 33099, "38cfeb17": 33100, "026c1c5f": 33101, "b9acd744": 33102, "a0fb7d9e": 33103, "8f29e17a": 33104, "534b3b95": 33105,
    "fa262911": 33106, "9ae3aca9": 33107, "71eefd16": 33108, "fd5e2c60": 33109, "71383baf": 33110, "66e65cd8": 33111, "a8f98a01": 33112, "025131a9": 33113,
    "c8c4cf6f": 33114, "686b39f4": 33115, "5eb438a9": 33116, "5c473e85": 33117, "7ff67915": 33118, "298a8bf5": 33119, "8af9e46a": 33120, "5e88129e": 33121,
    "bfbe4b9d": 33122, "b4678492": 33123, "44bb72ec": 33124, "361e179a": 33125, "ed7b7825": 33126, "8ad5c1ff": 33127, "2b72198f": 33128, "2deb1d00": 33129,
    "d9219fc9": 33130, "b5032ac4": 33131, "056dab66": 33132, "83c4e06c": 33133, "552086fb": 33134, "e562747e": 33135, "39a9f982": 33136, "4056cce6": 33137,
    "d633f1ce": 33138, "d5edaab7": 33139, "a1ae8bc4": 33140, "8c297f35": 33141, "4aa4a9e5": 33142, "d87ea3c6": 33143, "0feddf1d": 33144, "403252d1": 33145,
    "1b9d6ed9": 33146, "4339257e": 33147, "49b4324d": 33148, "932e5f21": 33149, "dda52c23": 33150, "76633fbd": 33151, "ea37e005": 33152, "0830490a": 33153,
    "5a0058b0": 33154, "6515b6cf": 33155, "ce54ca2c": 33156, "b0f6e013": 33157, "363a60b1": 33158, "715953a2": 33159, "5e294777": 33160, "79b52fbb": 33161,
    "7d7b8caf": 33162, "423f85a6": 33163, "f7de24a2": 33164, "0e10f8a2": 33165, "235916fc": 33166, "29557e74": 33167, "fab6ca41": 33168, "15c3a42b": 33169,
    "6f97422b": 33170, "567384b6": 33171, "0a97e535": 33172, "8cc28a67": 33173, "a1299bea": 33174, "ae7b7969": 33175, "5e79c841": 33176, "9afb45d5": 33177,
    "5c5abe46": 33178, "4afc6937": 33179, "a8c5944d": 33180, "9de795bd": 33181, "08554a53": 33182, "4fd8c934": 33183, "4246dd45": 33184, "bb6dd58e": 33185,
    "50dddfc6": 33186, "8aa572d6": 33187, "c61f111a": 33188, "65e15db5": 33189, "36b1198e": 33190, "8f968210": 33191, "59d66b8b": 33192, "d2a7ac06": 33193,
    "dd63497f": 33194, "76bacb0c": 33195, "f2ef4cde": 33196, "1cb8c894": 33197, "1ce8778b": 33198, "2628b11e": 33199, "5e0c2479": 33200, "ca8d138f": 33201,
    "9dd926df": 33202, "ce6547d2": 33203, "77159cd4": 33204, "11787b2e": 33205, "3acdf8b3": 33206, "a0c67214": 33207, "8ba3734d": 33208, "ba33efc1": 33209,
    "5a0f4d1b": 33210, "47b3879f": 33211, "741f4e98": 33212, "e6e34f6c": 33213, "f6aa54f9": 33214, "326251d5": 33215, "162fc5aa": 33216, "eb8c7e61": 33217,
    "a7fc5ffa": 33218, "95f1d3a7": 33219, "4fdf6641": 33220, "fbc93daa": 33221, "f6c48f4a": 33222, "cdc534f0": 33223, "2db2303c": 33224, "271f62c5": 33225,
    "f5423979": 33226, "5da31c1b": 33227, "6f73850d": 33228, "2d922b9b": 33229, "11c9a8b3": 33230, "ab5354d6": 33231, "0f70c1fa": 33232, "fe0b7be8": 33233,
    "247c44bc": 33234, "41ce5e4e": 33235, "0d0029fa": 33236, "da7be0f5": 33237, "5dd13f45": 33238, "7379a37e": 33239, "f91bb12b": 33240, "f1660808": 33241,
    "fffe1927": 33242, "b6c93d78": 33243, "5a0cc9a3": 33244, "0078d9bb": 33245, "e4e7ef1e": 33246, "0d3941d9": 33247, "58f698d5": 33248, "3b6a8c9f": 33249,
    "9d1578bc": 33250, "facd1485": 33251, "1c2e13fd": 33252, "c7ae646b": 33253, "8a681294": 33254, "6d1488a3": 33255, "72e1770f": 33256, "c592cd10": 33257,
    "c88fb5b0": 33258, "c75115e1": 33259, "cac0088f": 33260, "286826b5": 33261, "28c112be": 33262, "fa754719": 33263, "bed17e99": 33264, "8e14652d": 33265,
    "953739fd": 33266, "53419eae": 33267, "4f5049ca": 33268, "4c203e84": 33269, "15a815e7": 33270, "00cdb423": 33271, "92ab8031": 33272, "cff632e0": 33273,
    "bb6e5a29": 33274, "051964f5": 33275, "3ca8b189": 33276, "1fbf000e": 33277, "f2566097": 33278, "eb8d45f9": 33279, "416dd7d7": 33280, "0e4f5ae5": 33281,
    "3cb93e18": 33282, "a5277134": 33283, "dcb3ac4c": 33284, "b7b9fa5e": 33285, "e34a68de": 33286, "fd71d9bd": 33287, "6ff99ee5": 33288, "20516db5": 33289,
    "e467ac54": 33290, "cb54c417": 33291, "9b7f7543": 33292, "c1dfcdf7": 33293, "fedb1e9d": 33294, "bd93909d": 33295, "75c4df1d": 33296, "7127cc43": 33297,
    "e2752a0b": 33298, "6c18a99d": 33299, "a0d51adf": 33300, "46854b4e": 33301, "0e308921": 33302, "540722d0": 33303, "9ed9da20": 33304, "113527d3": 33305,
    "a903a867": 33306, "17f0415d": 33307, "04026984": 33308, "8fd3f98b": 33309, "4f63eb34": 33310, "8a88d293": 33311, "0ba214c5": 33312, "370569d9": 33313,
    "ecbc52d1": 33314, "44378e7f": 33315, "b116d288": 33316, "44b46d3d": 33317, "9c391c3e": 33318, "8a654180": 33319, "858c9039": 33320, "62e35a28": 33321,
    "5ded7400": 33322, "497ad0f9": 33323, "3a7bc6c6": 33324, "4da61be2": 33325, "5e6a2f36": 33326, "8cdb80fc": 33327, "c3773ce7": 33328, "a9e72cc4": 33329,
    "9dbbb30b": 33330, "edd28286": 33331, "189ccc1d": 33332, "5b743ffc": 33333, "95dd7f8c": 33334, "690f51b0": 33335, "186ecec5": 33336, "cb8db00a": 33337,
    "cd0eee76": 33338, "adf81cdb": 33339, "fbd750cf": 33340, "b61f8c7e": 33341, "06fe66a6": 33342, "0fcb2da0": 33343, "68c27155": 33344, "664d3622": 33345,
    "31af8fe5": 33346, "563e89bc": 33347, "82baa63b": 33348, "97f8dbd8": 33349, "a58fd5e1": 33350, "5fc8fa16": 33351, "252ce127": 33352, "db5c27ec": 33353,
    "1cd15230": 33354, "c90d08f3": 33355, "3b28b4a9": 33356, "47f69bc0": 33357, "d02de440": 33358, "d5ea1682": 33359, "9afd672d": 33360, "5bc6a973": 33361,
    "a9e20219": 33362, "425e484a": 33363, "e507c758": 33364, "6bf8cf33": 33365, "f09c9ab1": 33366, "5cb7e7a4": 33367, "75aa9569": 33368, "92b86888": 33369,
    "21a6e60b": 33370, "770df9b3": 33371, "624a4e5f": 33372, "27b9a1be": 33373, "fa914bb5": 33374, "f5217d41": 33375, "60a062e0": 33376, "f0e2b166": 33377,
    "deaef3a4": 33378, "38b6ee56": 33379, "2a4d418b": 33380, "5671acfb": 33381, "241c168b": 33382, "4a6be48a": 33383, "92569a74": 33384, "01a5c9a1": 33385,
    "b77948bf": 33386, "fb92c578": 33387, "606cad78": 33388, "17672d79": 33389, "118168fa": 33390, "a7c0c2f8": 33391, "81ac5263": 33392, "23a13fa2": 33393,
    "dd7fafbe": 33394, "688f0615": 33395, "53795aca": 33396, "23ae8c7d": 33397, "d7c6e0f6": 33398, "1dec596b": 33400, "8015c7aa": 33401, "e8897ead": 33402,
    "cbf76196": 33403, "291ab679": 33404, "024d50df": 33405, "06d79ddf": 33406, "4eaa94ac": 33407, "6c66142e": 33408, "edd46d8a": 33409, "0db95cc0": 33410,
    "8f8d33d0": 33411, "4ea743c4": 33412, "e47be755": 33413, "abdd630c": 33414, "e6309cd7": 33415, "48850f1a": 33416, "698f7564": 33417, "330abdb7": 33418,
    "ce97b4c4": 33419, "86ae64aa": 33420, "3596017c": 33421, "fef45026": 33422, "1686618e": 33423, "ac79e12e": 33424, "bdea608c": 33425, "2844fd96": 33426,
    "e4465a50": 33427, "9f71c8a0": 33428, "395f4ba3": 33429, "50f87f81": 33430, "995a45a5": 33431, "e5c96dac": 33432, "e8c717f7": 33433, "d5dbcbc1": 33434,
    "54b96efb": 33435, "9b94f1d0": 33436, "fc18a547": 33437, "d40b6a0e": 33438, "4b7448d6": 33439, "a46976cf": 33440, "43f48f00": 33441, "922f516b": 33442,
    "1cbe7948": 33443, "66a83cc9": 33444, "b8f4dacf": 33445, "e125fb85": 33446, "c00089b5": 33447, "3d84c17d": 33448, "d4e1750c": 33449, "6f831026": 33450,
    "ab07a345": 33451, "ac1a2024": 33452, "5204f3b1": 33453, "ec5753b4": 33454, "6f2758e1": 33455, "0b145121": 33456, "7dda22c4": 33457, "c63afa61": 33458,
    "e72a32e9": 33460, "3436808e": 33461, "4f9e223e": 33462, "6fabe783": 33463, "7bdbeb4e": 33464, "fd4659d2": 33465, "00b38717": 33466, "0266dccc": 33467,
    "d3daaced": 33468, "56c9a97d": 33469, "c35207c2": 33470, "c278b86a": 33471, "1eca17bb": 33472, "588463e5": 33473, "a3d8569a": 33474, "c1dcd004": 33475,
    "35eb733d": 33476, "19569c68": 33477, "6df09a78": 33478, "7b69e98b": 33479, "84d9d150": 33480, "7ff7de2b": 33481, "2b412eaa": 33482, "78c8ded0": 33483,
    "8cc137c4": 33484, "f0536d28": 33485, "9f41e10a": 33486, "7d8d52c5": 33487, "cf943ab2": 33488, "48701d8a": 33489, "13d31111": 33490, "7b59da81": 33491,
    "1ef54a30": 33492, "c80039fa": 33493, "6b1be5f7": 33494, "3c427ae4": 33495, "6158a055": 33496, "626a67dd": 33497, "bf815eb3": 33499, "47a80f05": 33500,
    "3d8ec1b6": 33501, "3ad1566c": 33502, "afc40f34": 33503, "155d2361": 33504, "1fc1c4b7": 33505, "2495a264": 33506, "5f9d4337": 33507, "eac2560a": 33508,
    "e1617d42": 33509, "9fb154ba": 33510, "11a24255": 33511, "d8c30c42": 33512, "9c1e8acc": 33513, "0f58562f": 33514, "f2cdab87": 33515, "ac393418": 33516,
    "19aeeee0": 33517, "42ce4ee0": 33518, "b69e78c2": 33519, "5c145600": 33520, "a503cf99": 33521, "541c048e": 33522, "87bc96e3": 33523, "ec815bf3": 33524,
    "b6425c22": 33525, "930fed9e": 33526, "ac459704": 33527, "a513ad5c": 33528, "8e5fa302": 33529, "6ed8df32": 33530, "97bd7eb7": 33531, "5e8248d6": 33532,
    "d49f1ff8": 33533, "c7c45b93": 33534, "9dabb39e": 33535, "63d40b88": 33536, "76b1e5cc": 33537, "78755f13": 33538, "51f7d8e8": 33539, "5ea055f3": 33540,
    "0dfdfbe8": 33541, "05778b0a": 33542, "9b79a10d": 33543, "bf8c01a9": 33544, "7640a857": 33545, "87f02b2f": 33547, "dbd3fa59": 33548, "129ba21d": 33549,
    "6ec97a37": 33550, "bd20446f": 33551, "e9bceeed": 33552, "ca981afc": 33553, "62cbc3ed": 33554, "024e8969": 33555, "7e075972": 33556, "9925d57c": 33557,
    "c50104e3": 33558, "bc4578f7": 33559, "40cd6d3b": 33560, "029051d2": 33561, "44a0af71": 33562, "9f00895c": 33563, "4fa49572": 33564, "215d1152": 33565,
    "ac6e00aa": 33566, "01910e64": 33567, "48d1c451": 33568, "2a2cad07": 33569, "d2f25d62": 33570, "e17c925b": 33572, "c20ff3ee": 33573, "e135e352": 33574,
    "c436ffb3": 33575, "8427b182": 33576, "76934aa2": 33577, "47d49d3e": 33578, "12e1a0ad": 33579, "88fc6745": 33580, "7f4370eb": 33581, "2d4d7459": 33582,
    "d0dbe1c4": 33583, "111f41bd": 33584, "c41410ae": 33585, "2b5226cf": 33586, "208b1c8e": 33587, "351748a6": 33588, "84d8890b": 33589, "e4ab43ab": 33590,
    "31e1abda": 33591, "bc77eba0": 33592, "734d4b41": 33593, "545bd84f": 33594, "a6ca1bf7": 33595, "7bf89e0c": 33596, "ed306191": 33597, "77961b1c": 33598,
    "be42b35e": 33599, "b76bab36": 33600, "69d88f59": 33601, "8527bb28": 33602, "bc82b801": 33603, "2b9ce625": 33604, "a0350286": 33605, "93a2103b": 33606,
    "417ff0ee": 33607, "9d5ddec0": 33608, "b1b0afa5": 33609, "2c4bb9c5": 33610, "0267f343": 33611, "ede18ba8": 33612, "1bb694aa": 33613, "71ddbe6c": 33614,
    "ab588c3b": 33615, "52a7b797": 33616, "95710b1d": 33617, "86b3e6a3": 33618, "c845efef": 33619, "d8ff6555": 33620, "119a3596": 33621, "d96f17bf": 33622,
    "a53dab02": 33623, "13eeb179": 33624, "17ec19d1": 33625, "44a613e6": 33626, "24ab2391": 33627, "a7b6b190": 33628, "05ba73a9": 33629, "8f11365f": 33630,
    "3f54603e": 33632, "75b39fba": 33633, "336f3cbc": 33634, "b03630b3": 33635, "ee115942": 33636, "09f6904d": 33637, "d3c8aeee": 33638, "df7c5d01": 33639,
    "fcec5f18": 33640, "897f2f45": 33641, "1d74c50b": 33642, "fd5550a7": 33643, "a45b4ee6": 33644, "2def808c": 33645, "567c0024": 33646, "147b41e2": 33647,
    "c3cbf08e": 33648, "e43b2e3e": 33649, "fb54d3ef": 33650, "6e0c5e61": 33651, "7b574a28": 33652, "a55a62b6": 33653, "88f9278d": 33654, "3c4b9dec": 33655,
    "5b2928f3": 33656, "b5e2e207": 33657, "82851fe8": 33658, "51b26fb9": 33659, "3266bb0d": 33660, "7133b748": 33661, "94ea1414": 33662, "4e9bd60f": 33663,
    "ba0e3a62": 33664, "45dc1e59": 33665, "4aa8739a": 33666, "610528c5": 33667, "0d8a1e40": 33668, "2f6298d6": 33669, "2e4c365c": 33670, "dd6571be": 33671,
    "033e063c": 33672, "ed66ae4a": 33673, "e214d881": 33674, "903a6400": 33675, "b3161ebb": 33676, "6a7d9dff": 33677, "4674f0e3": 33678, "f4073259": 33679,
    "bd8eccb1": 33680, "03a6c036": 33681, "b186e659": 33682, "fbab56af": 33683, "3a0a4a9c": 33684, "8e95f90c": 33685, "c212fe5c": 33686, "a4f5ba0f": 33687,
    "9dbe0893": 33688, "a196040d": 33689, "5a764ed9": 33690, "c43a882c": 33691, "6fe84a26": 33692, "a0b71d3f": 33693, "35d98661": 33694, "59e30ad3": 33695,
    "cc81a448": 33696, "e2219e99": 33697, "d1f41175": 33698, "c3ac46ce": 33699, "dd674005": 33700, "a32a6e4c": 33701, "69c3338f": 33702, "2f77ea8c": 33703,
    "f5a48ecf": 33704, "66200cdb": 33705, "009c8eba": 33706, "15fa279a": 33707, "4045ffee": 33708, "962f38ee": 33709, "cd7a4862": 33710, "d16f597c": 33711,
    "45b6d40e": 33712, "e0e194b1": 33713, "7c7fdd80": 33714, "c6a49c71": 33715, "bcb9e6cc": 33716, "d828c3c2": 33717, "90d98540": 33718, "ef97d1aa": 33719,
    "d1f242e9": 33720, "e48b88d4": 33721, "378c018e": 33722, "0fc749fb": 33723, "541ec2b1": 33724, "15eda128": 33725, "536fcbbd": 33726, "c79d75e1": 33727,
    "78a4f05a": 33728, "fc330645": 33729, "d894cbfc": 33730, "688d6cdb": 33731, "09b1b18c": 33732, "2c003bb3": 33733, "0299d3d4": 33734, "28a4fdaf": 33735,
    "b752a10c": 33736, "22815ebd": 33737, "0977a730": 33738, "7e484a79": 33739, "b83807cf": 33740, "e3a98714": 33741, "2c86d314": 33742, "567ef28d": 33743,
    "8fa91eb4": 33744, "5d96a1bf": 33745, "223e4c7d": 33746, "02daf273": 33747, "23e74ad3": 33748, "cdacd39d": 33749, "a1bded70": 33750, "8eb62e4e": 33751,
    "94ce237c": 33752, "265eab3f": 33753, "1d44efd0": 33754, "12f5bd6b": 33755, "a806a871": 33756, "7bd9c48e": 33757, "05e9c1c1": 33758, "f5473e41": 33759,
    "4074122e": 33760, "b752c10f": 33761, "b8222626": 33762, "347455d9": 33763, "2fac94e8": 33764, "2cd99a10": 33765, "aa93f705": 33766, "bb2bdab1": 33767,
    "6ea57e28": 33768, "a73784f0": 33769, "a46f48be": 33770, "ea2876ec": 33771, "10f44841": 33772, "17ae4a6e": 33773, "cc116d00": 33774, "24df2b1e": 33775,
    "8754ee47": 33776, "afa81bf9": 33777, "6265f31f": 33778, "2a46f8e3": 33779, "8feb8de1": 33781, "5ddb3045": 33782, "df23524f": 33783, "973420d2": 33784,
    "69f57ad4": 33785, "b5c6d1d8": 33786, "2ba5aca6": 33787, "9cb49121": 33788, "cdbe696a": 33789, "593bef50": 33790, "01607946": 33791, "fa8e98ae": 33792,
    "7a60f7ff": 33793, "996898a8": 33794, "f5f5f902": 33795, "afb9cc25": 33796, "9943a99a": 33797, "f763afc8": 33798, "e0e4cce3": 33799, "2ab6dfa5": 33800,
    "3959ea0e": 33801, "a2a1939a": 33802, "7d5833f2": 33803, "f936879b": 33804, "3a480c4b": 33805, "87612fef": 33806, "2cd3850f": 33807, "3f383d52": 33808,
    "f3faed8e": 33809, "556033e3": 33810, "5f33a1e4": 33811, "e10ddc69": 33812, "caf18eda": 33814, "353d0477": 33815, "85175fe7": 33816, "1b6d31b5": 33817,
    "8b02229e": 33818, "2dfa2b12": 33819, "df024f62": 33820, "97c00181": 33821, "a7a6778f": 33822, "cea2ddac": 33823, "505fa68d": 33824, "046c8153": 33825,
    "f1614c7a": 33826, "f44aeab4": 33827, "e9dc325f": 33828, "49632f9d": 33829, "221a2eb3": 33830, "dfd751f9": 33831, "c83e22b1": 33832, "b3eb36bd": 33833,
    "621d47fa": 33834, "31e5ed0e": 33835, "01305907": 33836, "613b8912": 33837, "32d0c637": 33838, "c64b0ab0": 33839, "3b478e3b": 33840, "e396a8fb": 33841,
    "d0dc6b38": 33842, "bd8128a1": 33843, "88626b8b": 33844, "95fdbab3": 33845, "1b000965": 33846, "975add69": 33847, "f4bbeec1": 33848, "487c9a05": 33849,
    "df8f2839": 33850, "ce002c7c": 33851, "479fb2d9": 33852, "3a53297d": 33853, "2e588141": 33854, "864cdec9": 33855, "34a33030": 33856, "fccf4480": 33857,
    "166e406a": 33858, "a7952fa4": 33859, "cab3bc46": 33860, "aa3aa3dd": 33861, "d6cd2e51": 33862, "9d28f85d": 33863, "f37635f3": 33864, "27cf9908": 33865,
    "66e2e50d": 33866, "d3d989ad": 33867, "d832307b": 33868, "1e459139": 33869, "e286fefe": 33870, "416c6d83": 33871, "9a339932": 33872, "5ae913cc": 33873,
    "5581f7ff": 33874, "bdfd7d75": 33875, "5b736c15": 33876, "f6935998": 33877, "00dc667f": 33878, "4ad24291": 33879, "eb11b512": 33880, "428a9ca1": 33881,
    "f8cb9a27": 33882, "8b6e17f7": 33883, "7e5d3b76": 33884, "76d36b82": 33885, "31f67ed4": 33886, "fffd3128": 33887, "e9bb5ad4": 33888, "cabf59c7": 33889,
    "80dc1093": 33890, "f189d8e4": 33891, "956ccc84": 33892, "9262a058": 33893, "8339466d": 33894, "455fb13a": 33895, "8b337deb": 33896, "e60c9bda": 33897,
    "e78d93e8": 33898, "e200a585": 33899, "9ffd4ee8": 33900, "6eab858d": 33901, "0d5456f0": 33902, "791af923": 33903, "515fbeb1": 33904, "66e29aae": 33905,
    "32e67eea": 33906, "791638fc": 33908, "0b610e74": 33909, "d54c8029": 33910, "56c50d43": 33911, "78fa7c41": 33912, "ecad00c9": 33913, "ad7a7575": 33914,
    "91232ab7": 33915, "d624aec0": 33916, "ab1eda9e": 33917, "95bb2a65": 33918, "8b47829b": 33919, "9ee9351f": 33920, "f246215a": 33921, "216b75ac": 33922,
    "d6bf71b4": 33923, "0d346fa4": 33924, "b082b17e": 33925, "0fc4b7bb": 33926, "23415f81": 33927, "2c34e451": 33928, "eceee445": 33929, "3bd2c388": 33930,
    "798e879f": 33931, "ec65f5e5": 33932, "1e2c9da4": 33933, "1ae6c206": 33934, "f8268363": 33935, "a9a353c8": 33936, "dc6d75ce": 33937, "86576a89": 33938,
    "c96af024": 33939, "6d6a6479": 33940, "24c6b484": 33941, "b41ad73e": 33942, "a5678da9": 33943, "2c89b896": 33944, "f1c8af4f": 33945, "3196956a": 33946,
    "0dab50ed": 33947, "a5c01d22": 33948, "59014c50": 33949, "8650bd8e": 33950, "32b0bc82": 33951, "c1b52389": 33952, "f1b06331": 33953, "b08d8c98": 33954,
    "231b036e": 33955, "540e2558": 33956, "6d03ed53": 33957, "dd715806": 33958, "02f27cb7": 33959, "04d38f27": 33960, "47e9b611": 33961, "3a736714": 33962,
    "4b347561": 33963, "5065f6c4": 33964, "623130c9": 33965, "48cf114f": 33967, "07bac408": 33968, "48bf8c5e": 33969, "c5ee8ab4": 33970, "2e441033": 33971,
    "3563a9ff": 33972, "6168b18d": 33973, "6bad3297": 33974, "0d4d516e": 33975, "5de3a83a": 33976, "e2d742a3": 33977, "fd80ab70": 33978, "b49d466b": 33979,
    "d610418e": 33980, "0e68d5da": 33981, "04c449c0": 33983, "3c6e6291": 33984, "5ede2818": 33986, "0c9a7b45": 33987, "809cd2ab": 33988, "7d580735": 33989,
    "782a9dea": 33990, "d3738eb4": 33991, "a8956be7": 33992, "025be9fa": 33993, "a0fdda61": 33994, "5b26082d": 33995, "761d714f": 33996, "b657e72a": 33997,
    "15f57b66": 33998, "90ce6357": 33999, "24b47866": 34000, "1bd47177": 34001, "a3076292": 34002, "b6a4594f": 34003, "31afeff2": 34004, "b015c455": 34005,
    "7c544b9f": 34006, "f07283b4": 34007, "94c8f09c": 34008, "2a64fc5b": 34009, "e2bac2e4": 34010, "cd2913ce": 34011, "d362ecc0": 34012, "20fe5a03": 34013,
    "b9346da1": 34014, "487f932d": 34015, "b93a7a1a": 34016, "77353a04": 34017, "30dda515": 34018, "a0281168": 34019, "75115ba7": 34020, "bad9e4ce": 34021,
    "1779697b": 34022, "e5976eb6": 34023, "4649f591": 34024, "d153f1ff": 34025, "d7f37e42": 34026, "0def1f50": 34027, "03e2ce53": 34028, "3c39b829": 34029,
    "dfe453f8": 34030, "d06538b1": 34031, "cafe09c4": 34032, "d528f20e": 34033, "8c6323db": 34034, "66ddcd70": 34035, "d4c59772": 34036, "38ca9a77": 34037,
    "4121b90e": 34038, "ed5a01f6": 34039, "ce10d7e0": 34040, "35bdb164": 34041, "4340b2ec": 34042, "0e1d28fe": 34043, "248d2c7b": 34044, "6d8f5885": 34045,
    "4db6aa99": 34046, "57c6e3d6": 34047, "d2174914": 34048, "c4935601": 34049, "057e55db": 34050, "a62ac8f7": 34051, "c3ba3e13": 34052, "354a779d": 34054,
    "41dc0f49": 34055, "ddab063f": 34057, "f6630ac7": 34058, "f64de9a1": 34059, "2068a09e": 34060, "f5e2a151": 34061, "95c94b43": 34062, "b4ad09ca": 34063,
    "f28a516f": 34064, "6dad2d02": 34065, "a5d9944c": 34066, "4e7d2cb3": 34067, "ffaaaedd": 34068, "aac59983": 34069, "722e7986": 34070, "43bf824b": 34071,
    "240ef2dd": 34072, "747c92b2": 34073, "f6eba880": 34074, "a6d1bd32": 34075, "8a98f7c3": 34077, "9e0cc9c7": 34078, "362708dc": 34079, "9f003350": 34080,
    "4706333f": 34081, "65f451be": 34082, "2d418da6": 34083, "2d1d1efd": 34084, "8f5dd620": 34085, "efabf7d9": 34086, "02fabc7a": 34087, "928fa866": 34088,
    "e73d7871": 34089, "889d7f09": 34090, "9b6ad867": 34091, "c6cbbdc8": 34092, "bd340bc3": 34093, "d131c5ba": 34094, "58b284a9": 34095, "2986946a": 34096,
    "ba88b21d": 34097, "0d51a387": 34098, "6c2cb813": 34099, "7892d410": 34100, "376170d6": 34101, "8db6e018": 34102, "bf227e9a": 34103, "adf81d22": 34104,
    "4ef01ade": 34105, "e59b0406": 34106, "45cb4a8d": 34107, "8c84fd9b": 34108, "0ca6147e": 34109, "99fe37e3": 34112, "cfa71b3d": 34113, "8e381a3d": 34114,
    "e70eb7eb": 34115, "ed6b08b0": 34116, "4378c94f": 34117, "71c2f4db": 34118, "eebf627a": 34119, "1eb18465": 34120, "7bb693fa": 34121, "bf5e8ef4": 34122,
    "9195c7b3": 34123, "24b3d37a": 34124, "7a2c026d": 34125, "275e0e55": 34126, "8345f5c8": 34127, "ba758440": 34128, "768459eb": 34129, "7018af16": 34130,
    "801dae00": 34131, "1a8469f4": 34132, "b954dda9": 34133, "8e938546": 34134, "f145b2e6": 34135, "36a13b28": 34136, "3842cdcf": 34137, "0808afcd": 34138,
    "69f40e08": 34139, "a7886f14": 34140, "f30944e7": 34141, "4bb0c8d9": 34142, "c161be4c": 34143, "1bb00424": 34144, "9c07890a": 34145, "9eb3728a": 34146,
    "40eeb18e": 34147, "34ccb935": 34148, "8787ecd5": 34149, "2a63767d": 34150, "94fca21d": 34151, "227bc5cb": 34152, "8641a70f": 34153, "25de619f": 34154,
    "313a49f5": 34155, "72191b1f": 34156, "c608a884": 34157, "fc1586f3": 34158, "96a40fcd": 34159, "a7c0a77e": 34160, "b58b4b4e": 34162, "3733560e": 34163,
    "750adaed": 34164, "9677bcca": 34165, "2cc70c7c": 34166, "ab7d7c4a": 34167, "96fa4292": 34168, "563c3d3d": 34169, "7ca4ae80": 34170, "fb58e968": 34171,
    "2b79d9ff": 34172, "10ebe4eb": 34173, "4484ecca": 34174, "9b5f43fd": 34175, "73d555ce": 34176, "6da953f7": 34177, "4ef89f80": 34178, "d022163e": 34179,
    "6d5fb932": 34180, "2fef0da3": 34181, "b858c338": 34182, "c910528d": 34183, "220c6765": 34184, "9f74ec7d": 34185, "11a877ca": 34186, "40e0fa33": 34187,
    "c48a29e2": 34188, "4e340634": 34189, "f108475e": 34190, "831daf31": 34191, "64c8e5da": 34192, "a0819c85": 34193, "9b2ef381": 34194, "04d62910": 34195,
    "63b16090": 34196, "dbf692f2": 34197, "ff1f5358": 34198, "5920cb69": 34199, "eb65968c": 34200, "b7e0c178": 34201, "4391160d": 34202, "3967112c": 34203,
    "8c2210a8": 34204, "6d4b2e30": 34205, "af08f307": 34206, "cdd720c2": 34207, "4627b24f": 34208, "f3631431": 34209, "977c87cc": 34210, "53fa6008": 34211,
    "67ef2be8": 34212, "ca8daddd": 34213, "5bb80767": 34214, "e2842e76": 34215, "8fc48206": 34216, "db12dd6a": 34217, "5edecf4b": 34218, "a8f9fa72": 34219,
    "5f0133c9": 34220, "3bd8a7c2": 34221, "db351af5": 34222, "131b0f9b": 34223, "cae74992": 34224, "e843d0e1": 34225, "d61e18da": 34226, "de10ae7c": 34227,
    "0565703f": 34228, "b314d213": 34229, "1d2ddc18": 34230, "d5f13724": 34231, "ed6df6c2": 34232, "8cc73f5c": 34233, "b0e65c69": 34234, "9e4ec2f2": 34235,
    "8b2173cc": 34236, "9592f1ea": 34237, "fd9f0abe": 34238, "204c59c1": 34239, "97ea1ef5": 34240, "9f3bdbd5": 34241, "6f8b71d1": 34242, "a31fabaf": 34243,
    "5e7134f1": 34244, "11df237e": 34245, "087c8aaa": 34246, "80f3bbf2": 34248, "5a397eaf": 34249, "08cf142b": 34250, "0fdda7dd": 34251, "9d267ba4": 34252,
    "56893a3c": 34253, "53cb6982": 34254, "d4a3783b": 34255, "00678eb5": 34256, "fb4da559": 34257, "ce74a3c8": 34258, "de5ab0d8": 34259, "2d3b9f71": 34260,
    "a83a2383": 34261, "ecf53eb1": 34262, "8725546f": 34263, "201bff7b": 34264, "62f03185": 34265, "12e2d6eb": 34266, "bbac08a3": 34267, "29d34fce": 34268,
    "ab33667f": 34269, "e73c6fbb": 34270, "043dcf3f": 34271, "3ceb91cc": 34272, "eb3d9cd3": 34273, "8d374c9a": 34274, "0d870751": 34275, "407ce3f3": 34276,
    "29f3df11": 34277, "3a01b0a0": 34278, "e454297a": 34279, "fea7b2e7": 34280, "5fa8da23": 34281, "bc118a70": 34282, "170b80bd": 34283, "692aff15": 34284,
    "c020d6a9": 34285, "ca2149d8": 34286, "c46a4658": 34287, "90710db6": 34288, "d673a686": 34289, "03289d14": 34290, "e68c7ee2": 34291, "924266b2": 34292,
    "20d962cb": 34293, "0293f5b0": 34294, "2abfed36": 34295, "f4e6b23a": 34296, "6d3aa1e2": 34297, "db1deb72": 34298, "6717431a": 34299, "c9f59a02": 34300,
    "7cff986c": 34301, "a4ac7f2a": 34302, "f5cd8a65": 34303, "09bc621a": 34304, "cb6176bd": 34305, "6bebde3f": 34306, "7818ef03": 34307, "bb7751b1": 34308,
    "251ea3e7": 34309, "156272d3": 34310, "2ce94d17": 34311, "7dea8af4": 34312, "75bfcc10": 34313, "de82cee4": 34314, "be6b7271": 34315, "94e40b97": 34316,
    "d007d103": 34317, "887231b8": 34318, "9e775394": 34319, "fae235de": 34320, "9aa1daf7": 34321, "c59cc64f": 34322, "0055d55c": 34323, "f7c1765d": 34324,
    "7b18f2ff": 34325, "226e0781": 34326, "b1e029d5": 34327, "21e14fb6": 34328, "a6ca78d4": 34329, "112b0e50": 34330, "fb0cb5a1": 34331, "4bdd7634": 34332,
    "17bc080c": 34333, "79c051a1": 34334, "c9c6ec78": 34335, "b3a648b7": 34336, "d7d7fe9c": 34338, "51ad5faf": 34339, "de7a7027": 34340, "8344736f": 34341,
    "3700119b": 34342, "c08a8164": 34343, "1bcaf027": 34344, "038ec691": 34345, "e1a24b90": 34346, "aba4cd13": 34347, "56d4d83e": 34349, "bcec5cd4": 34350,
    "488f8671": 34351, "3a067aa9": 34352, "5083de95": 34353, "3877e2ee": 34354, "2757b044": 34355, "b801b60d": 34356, "9fcec7e4": 34357, "14d6691b": 34358,
    "7aa07721": 34359, "ebb24407": 34360, "ceac22cf": 34361, "b78668e5": 34362, "b88ef80e": 34363, "c2315e50": 34364, "7db4999a": 34365, "f149edc9": 34366,
    "4009af0f": 34367, "0fa210e4": 34368, "a7e3bfa5": 34369, "cedaa216": 34370, "ceb9eb6a": 34371, "000cc4ab": 34372, "51b56a2d": 34373, "16049e4b": 34374,
    "99827d34": 34375, "7ccb1e6c": 34376, "8c3e08d9": 34377, "ae2f4a9c": 34378, "872143c8": 34379, "e66b83d7": 34380, "236331bd": 34381, "c7354869": 34382,
    "841cd132": 34383, "e08dfe25": 34384, "f4729885": 34385, "7d8b0242": 34386, "90f26d16": 34387, "fd174683": 34388, "b3abab39": 34389, "87f4dbb3": 34390,
    "94a57583": 34391, "38c21655": 34392, "44b673ea": 34393, "b6a58f9f": 34394, "4ca83290": 34395, "281b3a44": 34396, "5adc447e": 34397, "5bef5a16": 34398,
    "7f38a3df": 34399, "be770844": 34400, "596072fa": 34401, "ea2396f9": 34402, "0f91dee6": 34403, "1999a8d7": 34404, "f7c3654b": 34405, "c2e83a3d": 34406,
    "c38caf4d": 34407, "02114a89": 34408, "a8ccdb34": 34409, "940c2a28": 34410, "028605f5": 34411, "b49ad6a2": 34412, "d5147e5f": 34413, "3ae2a10b": 34414,
    "b01013d3": 34415, "b578a098": 34416, "763f40a8": 34417, "0cf039e1": 34418, "32ec6442": 34419, "02d0416f": 34420, "f0c95218": 34421, "621dc886": 34422,
    "eb69570c": 34423, "0a6f5f2d": 34424, "3d731d1b": 34425, "b8eb73a8": 34426, "bfc7628e": 34427, "dcd91518": 34428, "dfe83c22": 34429, "11c69fc5": 34430,
    "a63654f9": 34431, "7f3eb1a7": 34432, "a3bcae4b": 34433, "a4d2b99b": 34434, "0d0d6c10": 34435, "d099dbdd": 34436, "15ec25f4": 34437, "bd8bda48": 34438,
    "39b19e18": 34439, "fc6aebd4": 34440, "6a8bb040": 34441, "cdf5b312": 34442, "3769d6c5": 34443, "6800d22b": 34444, "c5586995": 34445, "389c9589": 34446,
    "ed02b8f0": 34447, "b03f1617": 34448, "fcb51891": 34449, "b5c9e232": 34450, "d8fdd28e": 34451, "049a65f1": 34452, "e6a6f267": 34453, "3e85a2bc": 34454,
    "f7cf11f5": 34455, "3866e669": 34456, "10e08504": 34457, "543ac680": 34458, "fa4713b7": 34459, "44d9e2b5": 34460, "56e2a8b7": 34461, "d0d6a758": 34462,
    "8146e288": 34463, "d05938ca": 34464, "bddd3f45": 34465, "feb6c567": 34466, "718699bd": 34467, "1981781c": 34468, "361de31d": 34469, "7b983dac": 34470,
    "f52151ca": 34471, "a33f3f36": 34472, "4f67532b": 34473, "c418cdc1": 34474, "06bbbf6d": 34475, "f5812065": 34476, "155d9a86": 34477, "c9f00a29": 34478,
    "3274c26a": 34479, "5449de31": 34480, "396e6aa5": 34481, "05daec72": 34482, "699ec7f4": 34483, "132c568b": 34484, "df4fc514": 34485, "c0501fc5": 34486,
    "19154acf": 34487, "2a41b7a4": 34488, "f00d50e8": 34489, "1c8b3c29": 34490, "fe16f1fb": 34491, "bf446c3a": 34492, "dc10cb33": 34493, "c64329af": 34494,
    "7fe542c3": 34495, "441a4f79": 34496, "8a23dad7": 34497, "152ced85": 34498, "684453be": 34499, "dfd71565": 34500, "9e670f51": 34501, "96a2b14a": 34502,
    "b77d7a50": 34503, "ab7071bf": 34504, "30d947db": 34505, "1cc9e61b": 34506, "b4b0e01f": 34507, "2f368650": 34508, "f0cccdb6": 34509, "00fb993e": 34510,
    "6d40e312": 34511, "207bcf25": 34512, "1c5d3bfe": 34513, "8e68790b": 34514, "5df51aeb": 34515, "2dd2cb78": 34516, "3e9c7a23": 34517, "f33f42aa": 34518,
    "6ee10cd7": 34519, "d65dc43d": 34520, "cf2194cf": 34521, "400b0a80": 34522, "6b81aaeb": 34523, "61f98583": 34524, "7c51a8e6": 34525, "a065650d": 34526,
    "de4f760e": 34527, "94233f31": 34528, "4be347a8": 34529, "f2358169": 34530, "e6aeb100": 34531, "8d491e0d": 34532, "765e03dd": 34533, "aa26358d": 34534,
    "6cfeac62": 34536, "ee14e337": 34537, "9ca1ee82": 34538, "38732f2e": 34539, "f6f302b5": 34540, "e6dc342b": 34541, "86e54369": 34542, "6618fb64": 34543,
    "820522b4": 34544, "2e45967a": 34545, "cd2e1c00": 34546, "a90632c2": 34547, "082e9a16": 34548, "1ea6a148": 34549, "049a0987": 34550, "3c8e2f83": 34551,
    "23ce089f": 34552, "6947a683": 34553, "b564bb01": 34554, "7739d4c3": 34555, "2cbda072": 34556, "3a302db2": 34557, "58d91ee7": 34558, "aeddd3f8": 34559,
    "9828b75a": 34560, "c79d7ec3": 34561, "c2f98a03": 34562, "2f7b7b3a": 34563, "e38291f8": 34564, "af0133d1": 34565, "187a3a62": 34566, "05751c4c": 34567,
    "c135b764": 34569, "7603e158": 34570, "73f2a2aa": 34571, "0a5f20d6": 34572, "f40d4862": 34573, "6056c07d": 34574, "c99c0973": 34575, "13eb5901": 34576,
    "99fd6501": 34577, "2c898b1b": 34578, "3d1c0966": 34579, "6db50d0f": 34580, "9919ee4d": 34581, "ebab2856": 34582, "25baf12b": 34583, "a66e50d0": 34584,
    "b6775023": 34585, "7585eebf": 34586, "64237df7": 34587, "59e89b20": 34588, "e8c7299d": 34589, "541efc45": 34590, "c382c28f": 34591, "4ec5d376": 34592,
    "b2eb4e43": 34593, "60871afd": 34594, "b1a3d456": 34595, "9cbedbb2": 34596, "04ee9ad5": 34597, "a105fdbf": 34598, "535509c8": 34599, "0516cdfe": 34600,
    "3e46e08b": 34601, "25ee3805": 34602, "551a2b11": 34603, "e3389f57": 34604, "607df32e": 34605, "0acdbca1": 34606, "888857b5": 34607, "95e654a8": 34608,
    "0c8bdd29": 34609, "f3a47130": 34610, "a3d62360": 34611, "cbad40f2": 34612, "82fc8d39": 34613, "d71d0431": 34614, "d6794d99": 34615, "e2970798": 34616,
    "3f0053d7": 34617, "4e47eb32": 34618, "3d7a9a10": 34619, "e393022f": 34620, "cef9d619": 34621, "d7a405f0": 34622, "ad83d22e": 34623, "b4d3954f": 34624,
    "1f09d844": 34625, "4f73bcdc": 34626, "f2a795c7": 34627, "36fc97be": 34628, "49a14ff5": 34629, "312c0fcf": 34630, "3a3e7360": 34631, "7ba09780": 34632,
    "865ec423": 34633, "510475a6": 34634, "8c7b11d1": 34635, "33976de6": 34636, "549304bb": 34637, "22b54e2f": 34638, "8cae58cf": 34639, "7c320354": 34640,
    "b12bf800": 34641, "44fbb4d5": 34642, "f5a96658": 34643, "0cf35c17": 34644, "9c61ea65": 34645, "0e2ddec8": 34646, "7a03f1ff": 34647, "131ee82f": 34648,
    "2bc81ef9": 34649, "c01f9e7e": 34650, "a6749ba6": 34651, "d8f888fb": 34652, "9ab916a7": 34653, "8b617be8": 34654, "e9114955": 34655, "26d657d9": 34656,
    "2080e6ed": 34657, "d2e70c7a": 34658, "e965c118": 34659, "1491a0ea": 34660, "ac420889": 34661, "3fa854ce": 34662, "4cef57a6": 34663, "6431828d": 34664,
    "ff43277a": 34665, "70b5c19a": 34666, "574deb76": 34667, "3be2c141": 34668, "4c217218": 34669, "b503534a": 34670, "ec45876b": 34671, "b8603c16": 34672,
    "aabd7ec5": 34673, "de7906fd": 34674, "b55b2b3a": 34675, "6ec2f7c0": 34676, "6dc5b775": 34677, "1871734c": 34678, "375a0490": 34679, "080fc5dc": 34680,
    "e10a0f18": 34681, "3210f1cd": 34682, "3debabde": 34683, "cb4b8ee5": 34684, "c5526718": 34685, "a956dec1": 34686, "869a1351": 34687, "51dadf70": 34688,
    "336fe029": 34689, "caf1f9cd": 34690, "7dd0aa57": 34691, "f65b15d1": 34692, "1dffdfb4": 34693, "e491e09c": 34694, "088f650e": 34695, "d45937a7": 34696,
    "c05d3e2c": 34697, "c173bb2e": 34698, "0b1b9d4f": 34699, "79d3e36e": 34700, "26c7c2cd": 34701, "c630742c": 34702, "89f1a19a": 34703, "e05d010f": 34704,
    "b3f838ba": 34705, "dea437bd": 34706, "3190ac07": 34707, "444fa819": 34708, "886b0bb3": 34709, "33b77979": 34710, "8fabd970": 34711, "b7116332": 34712,
    "915feeba": 34713, "19903a59": 34714, "18e05c99": 34715, "be71c41a": 34716, "295767bf": 34717, "552bf7a3": 34718, "ce72cdda": 34719, "f51eb25e": 34720,
    "196200b8": 34721, "f12f0f07": 34723, "dee23eb4": 34724, "247ba723": 34725, "1af09858": 34726, "b98a983d": 34727, "5738f952": 34728, "1c7aa93e": 34729,
    "5ba88579": 34730, "cf5812fe": 34731, "b4d704d6": 34732, "07bd2905": 34733, "a7fe445f": 34734, "e4c59bae": 34735, "c242b97e": 34736, "bedc03fc": 34737,
    "39eb4c16": 34738, "4b58a96e": 34739, "d45bdf66": 34740, "3ad2cbc4": 34741, "02c8b3ca": 34742, "5b1be2dc": 34743, "eeeaff8b": 34744, "7955e4a4": 34745,
    "baec3cec": 34746, "84d61cdd": 34747, "28dee53f": 34748, "1263ae45": 34749, "546cc1ab": 34750, "24ec353e": 34751, "a6a5ffef": 34752, "bd66a7bb": 34753,
    "e57492ea": 34754, "b73ec5c5": 34755, "08f90005": 34756, "03722b6f": 34757, "f6a807f4": 34758, "6eae0f99": 34759, "04593c6c": 34760, "a5688f71": 34761,
    "815941cf": 34762, "896854c8": 34763, "c7e4ccae": 34764, "33bdbad9": 34765, "5efa6409": 34766, "301a1810": 34767, "64b444be": 34769, "faf8f13c": 34770,
    "c3274f68": 34772, "2db187b9": 34773, "d607e41e": 34774, "97a53304": 34775, "5f0b9c89": 34776, "7ed681c8": 34777, "97d62b3c": 34778, "bf77838f": 34779,
    "c4785882": 34780, "31fe9148": 34781, "23bc431f": 34783, "040b3e4b": 34784, "cdf58749": 34785, "31fc5781": 34786, "ea33a395": 34787, "3b1a04f1": 34788,
    "e6b86131": 34789, "c385493b": 34790, "12cc428b": 34791, "90fee5b0": 34792, "c7bac4d2": 34793, "538c84c4": 34794, "402cccc4": 34795, "d77f777a": 34796,
    "c783cba0": 34797, "c7c3f1e6": 34798, "6c9c8dbf": 34799, "584813ba": 34800, "f7eb89fa": 34801, "464c8772": 34802, "c4e4b5d0": 34803, "56498e02": 34804,
    "266025c2": 34805, "ae8e5bab": 34806, "30b96366": 34807, "4b425cfb": 34808, "abd00ee6": 34809, "d7959a20": 34810, "16e008cc": 34811, "b2703df8": 34812,
    "fda8471d": 34813, "eaec1e59": 34814, "99bc7815": 34815, "e0fe0f8e": 34816, "35d4e277": 34817, "45e4e434": 34818, "c0a52aa2": 34819, "f690d818": 34820,
    "95d43099": 34821, "824dbc9e": 34822, "fb7e4e41": 34823, "9ff679e2": 34824, "f1bfa710": 34825, "93b65063": 34826, "6182b445": 34827, "22c44711": 34828,
    "2a3512c2": 34829, "9864cf7a": 34830, "7ade555a": 34831, "98cde9b1": 34832, "4a6e94a9": 34833, "070ab629": 34834, "32f78c40": 34835, "52035a0e": 34836,
    "60867dd7": 34837, "cb431b34": 34838, "20754d10": 34839, "df8c4205": 34840, "0115a707": 34841, "58aa4eb4": 34842, "bf83231a": 34843, "b94c7569": 34844,
    "234ceffe": 34845, "0c8b8fdd": 34846, "c6f48694": 34847, "898195cc": 34850, "1df02f72": 34851, "eedbe491": 34852, "863f3219": 34853, "dce087d3": 34854,
    "e11b0336": 34855, "d2f3f320": 34856, "33d4e288": 34857, "024c402b": 34858, "c2d7b64d": 34859, "7df63f05": 34860, "59c362e0": 34861, "41f73393": 34863,
    "640724b6": 34864, "3bb857cf": 34865, "16e729f2": 34866, "a8af755d": 34867, "f5e3d056": 34868, "4a68b36c": 34869, "3510104e": 34870, "f954af0b": 34871,
    "e6d180f8": 34872, "6606764a": 34873, "274eae57": 34874, "5748151d": 34875, "cc7580c0": 34876, "3a400fd3": 34878, "964693b6": 34879, "2b613444": 34880,
    "aee2a73a": 34881, "e9251463": 34882, "93668d90": 34883, "615addab": 34884, "fa8e2e87": 34885, "c65e5cca": 34886, "a2788346": 34887, "d35b2e95": 34888,
    "be2a44ea": 34889, "0f2fb39d": 34890, "ac12f9a0": 34891, "f325b031": 34892, "ddc0edc4": 34893, "52bbfc3f": 34894, "4f6ffcea": 34895, "01c80ce4": 34896,
    "3ad4685b": 34897, "4ca4981d": 34898, "7e472d66": 34899, "34d13ac3": 34900, "b1d0cd1a": 34901, "e69613b4": 34902, "d14660ef": 34903, "c49f44b1": 34904,
    "d3b8a45f": 34905, "4e9bdad7": 34906, "e4080d5a": 34907, "039de138": 34908, "a6d23e09": 34909, "f3db4b2c": 34910, "ce215abf": 34911, "30a8a243": 34912,
    "fc46e459": 34913, "b52b7ee6": 34914, "e80e2773": 34915, "3512dc0d": 34916, "33b04794": 34917, "7afd735f": 34918, "4ee93239": 34919, "941755b8": 34920,
    "c29ccec6": 34921, "14703f93": 34922, "fa65440b": 34923, "ea26a041": 34925, "107691c4": 34926, "1ed0c0ee": 34927, "024820a2": 34928, "611f4538": 34929,
    "63c5e286": 34930, "0ea08c56": 34931, "f1308b1a": 34932, "c29f79bd": 34933, "1e50348f": 34934, "3cf83710": 34935, "3191f0ab": 34936, "f76141c5": 34937,
    "a4fb07f1": 34938, "0c3eccab": 34939, "c0b25247": 34940, "21f91623": 34941, "b8d6b077": 34942, "c8a667ef": 34943, "0c984bee": 34945, "5e14034d": 34946,
    "c199b8ed": 34947, "744a4e84": 34948, "25f8344f": 34949, "c48728c8": 34950, "0b5078f7": 34951, "cafd8cec": 34952, "95ae24c3": 34953, "d9e51c0a": 34954,
    "5a9c7196": 34955, "b7d5ba58": 34956, "6b7c234b": 34957, "1f5a07e8": 34958, "64d3473b": 34959, "eaf7c379": 34960, "f7ce17b6": 34961, "3142008d": 34962,
    "5a098349": 34963, "9f5d9b96": 34964, "98b6a50b": 34965, "a3f8a5dd": 34966, "83d6450f": 34967, "19b5f0f7": 34968, "42ce81a6": 34969, "0ae74d79": 34970,
    "9894daa4": 34971, "ea320fea": 34972, "d876b157": 34973, "b570b920": 34974, "99cedcec": 34975, "2ed5b03b": 34977, "1a311833": 34978, "e6d3f7f5": 34979,
    "63653a53": 34980, "6a290b4c": 34981, "1d3acafe": 34982, "4b937c29": 34983, "925d4be7": 34984, "f5cc43f3": 34985, "e828f444": 34986, "9a813757": 34987,
    "eb305c2e": 34988, "ae0c96fc": 34989, "0c4fa955": 34990, "077ec9dc": 34991, "6c2268af": 34992, "8ea5102f": 34993, "ac27ea4e": 34994, "584b1fc1": 34995,
    "ad803ac3": 34996, "565c6e90": 34997, "f37244cd": 34998, "01c61c66": 34999, "3fab4950": 35000, "f0eeaa7b": 35001, "ec0c824c": 35002, "bedcbcd9": 35003,
    "5400af93": 35004, "52009eb0": 35005, "fc585e4a": 35006, "71e97f60": 35007, "87dbf478": 35008, "d3e361e6": 35009, "fc0bc92b": 35010, "5b6b85c4": 35011,
    "8dcc48c3": 35012, "c5423a26": 35013, "91ece767": 35014, "d5dc9b25": 35015, "58c75ca7": 35016, "b3f3abd0": 35017, "541db63a": 35018, "de3fed0c": 35019,
    "789a7388": 35021, "b501eb21": 35022, "958fd33d": 35023, "4a863e60": 35024, "e429bf86": 35025, "355f5394": 35026, "17d06e53": 35027, "cbfbc7d9": 35028,
    "752a5f58": 35030, "31f6ed50": 35031, "7c4dc6ef": 35032, "2a30d883": 35033, "eba50190": 35034, "34796ab6": 35035, "4790bc4d": 35036, "5981a991": 35037,
    "ee15faad": 35038, "f435d802": 35039, "387a5ee2": 35040, "0badca46": 35041, "b2d78efb": 35042, "053f3932": 35043, "c4c31c41": 35044, "f28329d8": 35045,
    "78f155f4": 35046, "f316109a": 35047, "5ffa4f5a": 35048, "4c49b1a3": 35049, "08155821": 35050, "e85024fe": 35051, "ecabd367": 35053, "a9c65150": 35054,
    "45c65640": 35055, "22521bb1": 35056, "1aa901be": 35057, "f132064f": 35058, "03bc81bb": 35059, "f22742b8": 35060, "20f904da": 35061, "8cc28677": 35062,
    "6d1196d2": 35063, "1014d21c": 35064, "00b10ae8": 35065, "106f7e40": 35066, "4268ab76": 35067, "f0f2f7f2": 35068, "bfb6cacb": 35069, "3fccf98b": 35070,
    "833c25b5": 35071, "744dfb7a": 35072, "a4abcf72": 35073, "fd17f7bb": 35076, "9081fb1b": 35077, "3c1df403": 35078, "b105964e": 35079, "94206c2e": 35080,
    "b37eaeff": 35081, "c9b73263": 35082, "823c8ffe": 35083, "d1279004": 35084, "841175ee": 35085, "4d167a5a": 35086, "6ffa594a": 35087, "c6f2d9a6": 35088,
    "160c53ff": 35089, "7497be58": 35090, "0becb3c7": 35091, "e330ff11": 35093, "f7100f3b": 35094, "695aa1c5": 35095, "cb450892": 35096, "7432e88b": 35097,
    "cb09ffaa": 35098, "43ff29f0": 35099, "81519d5b": 35100, "1697cfa7": 35101, "33d0dcdc": 35102, "7cfab562": 35103, "cdde784a": 35104, "49275f19": 35105,
    "01df2c0d": 35106, "9f951992": 35107, "6b0e70b4": 35108, "e463698e": 35109, "89a500cb": 35110, "07c6106f": 35111, "2ccc1429": 35112, "c87153ed": 35113,
    "e50256db": 35114, "263715e9": 35115, "1cc392f2": 35116, "e830a5b8": 35117, "cbc7f957": 35118, "6c58096d": 35119, "a447d686": 35120, "efc6ec16": 35121,
    "14999e60": 35122, "0fb7b9e7": 35123, "9b88d4ec": 35124, "ba50036a": 35125, "e0ebdcf6": 35126, "a3f18edb": 35127, "ea52100a": 35128, "d1e41572": 35129,
    "3d971727": 35130, "863f3498": 35131, "7f28aaaf": 35132, "25ff1dd5": 35133, "65a33793": 35134, "d431dba0": 35135, "9e6dfe46": 35136, "5723e7dc": 35137,
    "99278d20": 35138, "5b3e80aa": 35139, "6fa38132": 35140, "12febec4": 35141, "3fa9de4b": 35142, "c4f6f9e8": 35143, "e04c1297": 35144, "5a0d519a": 35145,
    "3dc9eb06": 35146, "9ec6766f": 35147, "a4500fd2": 35148, "7a815c5d": 35150, "f1789df3": 35151, "01f6e1a9": 35152, "65ec7f3a": 35153, "a4332546": 35154,
    "18bb4dbc": 35155, "28db54ef": 35156, "a786bf22": 35157, "00025235": 35158, "6814cc94": 35159, "a17313e3": 35160, "07b0844f": 35161, "21b1bbdc": 35162,
    "f99b2b8b": 35163, "7e4f8f11": 35164, "5fe21d6e": 35165, "dadbcbdc": 35166, "b8efea1f": 35167, "24b5b260": 35168, "1d8be88d": 35169, "a9c018c4": 35170,
    "4c069d41": 35171, "57e07487": 35172, "8bdfe1de": 35173, "d811ba0e": 35174, "265e9bdc": 35175, "72ac3e91": 35176, "6677a5b1": 35177, "1b7f8784": 35178,
    "990cf1ff": 35179, "ca85be7a": 35180, "83d08bf5": 35181, "7ad9fb55": 35182, "43f4167f": 35183, "c0729944": 35184, "fcfd5610": 35185, "580acafb": 35186,
    "c7517e7d": 35187, "f855ca42": 35188, "c079ed4b": 35189, "8c60c841": 35190, "78c9c26b": 35191, "a7a4e21c": 35192, "af9e7a91": 35193, "b15138e1": 35194,
    "68c890cd": 35195, "3d96006e": 35196, "c7715cef": 35197, "ab029b66": 35198, "fc9486c5": 35199, "6d3ecd74": 35200, "1b23db8e": 35201, "f8f17734": 35202,
    "da8f7569": 35203, "dbfed683": 35204, "ffd28e84": 35205, "7c94fc14": 35206, "67e0bca4": 35207, "9cd32cfb": 35208, "09b4812f": 35209, "6335a37d": 35210,
    "ea9f2bb3": 35211, "6a78ca65": 35212, "44c1b8fd": 35213, "8ae3d66e": 35214, "f21800a0": 35215, "9dd391b3": 35216, "699fca28": 35217, "a873a246": 35219,
    "04150c10": 35220, "eafa10ac": 35221, "8184635d": 35222, "1842e786": 35223, "1f9345ef": 35224, "9ee375cc": 35225, "ac6614e2": 35226, "a5b86866": 35227,
    "4d51db62": 35228, "6dcdee4a": 35229, "7c7f487d": 35230, "e3938271": 35231, "4b62f598": 35232, "53a56032": 35233, "dd94f956": 35234, "d36b93de": 35235,
    "c5abecfc": 35236, "d3149371": 35237, "f1360b71": 35238, "1b068ded": 35239, "6b2972fb": 35240, "3c96712a": 35241, "beffbc59": 35242, "77acbbe3": 35243,
    "14297c50": 35244, "7b0bbc01": 35245, "33005d6a": 35246, "fdb4c15c": 35247, "eb9f19e4": 35248, "5459ad1f": 35249, "b472adfc": 35250, "44a97028": 35251,
    "76e5f8c4": 35252, "b1fd7877": 35253, "7648d27e": 35254, "b12b33c6": 35255, "38ba564d": 35256, "4087261a": 35257, "bb5cbedf": 35258, "76b931fb": 35259,
    "cba07f8e": 35260, "172a4e2b": 35261, "773a31bd": 35262, "e05e56f7": 35263, "305b7ff0": 35264, "096667ad": 35265, "bc466f1b": 35266, "d842ed4d": 35267,
    "cea3e880": 35268, "cd1cd381": 35269, "e0cddc1a": 35270, "522af443": 35271, "c2b80ba7": 35272, "a5ba8cd4": 35273, "a143933f": 35274, "29f266b9": 35275,
    "f652e4e5": 35276, "29f4f47b": 35277, "ad7742d9": 35278, "0948a088": 35279, "498a4de2": 35280, "f28cdc5c": 35281, "cecd2fdf": 35282, "465d4694": 35283,
    "a52fbde2": 35284, "91d7cb4a": 35285, "8963cc1f": 35286, "531fd9c9": 35287, "7278076e": 35288, "3bb86a53": 35289, "5380df40": 35290, "419d5377": 35291,
    "2dcc15ab": 35292, "dbe5f591": 35293, "9d747fef": 35294, "5ccc1123": 35295, "ecac4739": 35296, "b556c3ac": 35297, "5ededa54": 35298, "fbcadd8a": 35299,
    "160c9c53": 35300, "a3348aa9": 35301, "f0974ed0": 35302, "faf5d267": 35303, "359ec0ed": 35304, "a638bec6": 35305, "19801f5c": 35306, "be5e7b7e": 35307,
    "1dee6859": 35308, "139a5854": 35309, "bb6f1b35": 35310, "ef9e6a69": 35311, "d0ed2dc2": 35312, "b73cfb45": 35313, "8c6fa7f0": 35314, "80b0e62b": 35315,
    "0efd1bbf": 35316, "7ead02e7": 35317, "5f950ff5": 35318, "98861c44": 35319, "dbf8ecfe": 35320, "f34d3c16": 35321, "917097d1": 35322, "fab9d04e": 35323,
    "7795f219": 35324, "71b43ee2": 35325, "a545122d": 35326, "9fa53f7b": 35327, "6138e118": 35328, "3675319b": 35329, "2a0a4a14": 35330, "00631ba7": 35331,
    "742b9de5": 35332, "617625a8": 35333, "0d337590": 35334, "73bf24b1": 35335, "88ea44f4": 35336, "6bc426e0": 35337, "a7172095": 35338, "3315ded1": 35339,
    "fcb0fcd8": 35340, "f755727e": 35341, "a191b31a": 35342, "19a781b0": 35343, "f5778c86": 35344, "d8501751": 35345, "e6e32b92": 35346, "41af3441": 35348,
    "41d77819": 35349, "1be4db8f": 35350, "5cf25899": 35352, "657c1dfe": 35353, "00839acb": 35354, "33fb0ddb": 35355, "638810dc": 35356, "56a117ab": 35357,
    "621283f0": 35358, "7f9c6a30": 35359, "4dd1f11b": 35360, "6e334f14": 35361, "671f94bb": 35362, "10023d4b": 35363, "7807a983": 35364, "f402f757": 35365,
    "098f6f08": 35366, "3bf4bc32": 35367, "24ac33d5": 35368, "4de07172": 35369, "6b309769": 35370, "02de424b": 35371, "6fdc6cbd": 35372, "efb6bce0": 35373,
    "2536f529": 35374, "7601126e": 35375, "43c7cb73": 35376, "ccb11959": 35377, "960cef8e": 35379, "b7f0da42": 35380, "c574c522": 35381, "25567d9f": 35382,
    "955082b4": 35383, "4d6c1054": 35384, "8776fd16": 35385, "fc27b92a": 35386, "416e6c42": 35387, "f6b44493": 35388, "661c952e": 35389, "165c4b8d": 35390,
    "01edaf5d": 35391, "ac4764ff": 35392, "eefa9123": 35393, "09c6c13c": 35394, "a7f50782": 35395, "9ce69c4d": 35396, "f16b34f0": 35397, "0db88db9": 35398,
    "644833a3": 35399, "cd86b6f2": 35400, "c4b6bf79": 35401, "3c069a4d": 35402, "8eec9d72": 35403, "1c3d28cd": 35404, "128cd1a6": 35405, "8e66fc2e": 35406,
    "c96bcfcc": 35407, "2287746a": 35408, "6cd9399d": 35409, "6446db97": 35410, "ecd80f62": 35411, "b80385b6": 35412, "a281ce3f": 35413, "d8566825": 35414,
    "af68ebfa": 35415, "5f3a27b9": 35416, "ee03c384": 35417, "198edb28": 35418, "71ae633b": 35419, "c73cdf74": 35420, "4a6c6dea": 35421, "6b6d1d10": 35422,
    "5b2107a3": 35423, "4ccc76c5": 35424, "79077ef5": 35425, "e70c878a": 35426, "f69d375a": 35427, "dac9ed26": 35428, "a8aec88a": 35429, "b738c0a7": 35430,
    "e7321479": 35431, "8fa8d197": 35432, "b6d34ebe": 35433, "4510ab8e": 35434, "24b2ac51": 35435, "920e5309": 35436, "35e4249f": 35437, "a6868831": 35438,
    "92bb7aae": 35439, "45c681c0": 35440, "822fbe43": 35441, "d185e608": 35442, "f41f4e94": 35443, "e699c522": 35444, "5b11532c": 35445, "56b2c51c": 35446,
    "1734e96c": 35447, "a39ef1f5": 35448, "deb9e244": 35449, "5a91cbfc": 35450, "228e520f": 35451, "523a072d": 35452, "1339b0bb": 35453, "3b5fd74d": 35454,
    "84bc08f3": 35455, "7333dbb6": 35456, "e07102d1": 35457, "72e2f29a": 35458, "fcce6cac": 35459, "8263ad08": 35460, "75b241e9": 35461, "db68377f": 35462,
    "24ae8154": 35463, "4c2e0439": 35464, "95bc783e": 35465, "853605fd": 35466, "f65f08c1": 35467, "da284cda": 35468, "1bc8ac48": 35469, "4086574f": 35470,
    "dbd88a02": 35471, "1d837aa6": 35472, "02243329": 35474, "ba5b7cff": 35475, "cc6667bb": 35476, "35fb4c30": 35477, "add22f4e": 35478, "88cb3b0d": 35479,
    "1aab0940": 35480, "af34acec": 35481, "810bb430": 35482, "a579880f": 35483, "92c87ceb": 35484, "ec362451": 35485, "f856b7c1": 35487, "a20cd8a4": 35488,
    "205fd80d": 35489, "3dd65347": 35490, "9bfdfb62": 35491, "616112a7": 35492, "ee4ab74d": 35493, "f83a12a1": 35494, "0a9ee189": 35495, "ffed4bbd": 35496,
    "c748f516": 35497, "1c142feb": 35498, "4f5b376f": 35499, "5feb37b4": 35500, "bb7daf07": 35501, "f496f531": 35502, "8f84567d": 35503, "9e282092": 35504,
    "499f9530": 35505, "a531638a": 35506, "116c9709": 35507, "900cedd0": 35509, "8f51a5e5": 35511, "899dbb73": 35512, "81f90bbc": 35513, "9161f13c": 35514,
    "d40a3447": 35515, "d998d0a4": 35516, "3a9404e6": 35517, "2825c178": 35518, "c67c497b": 35519, "8c3393fd": 35520, "45a15238": 35521, "03aa2aa0": 35522,
    "4e83500f": 35523, "09a481a1": 35524, "8481492c": 35525, "7862a9bd": 35526, "8cfe8a02": 35527, "8ea98659": 35528, "51ceab84": 35529, "74750a18": 35530,
    "a82f36fc": 35531, "b797f4d2": 35532, "687e06d4": 35533, "737ee67b": 35534, "e80d7c26": 35535, "a0069eb6": 35536, "a72264e5": 35537, "598d1f12": 35538,
    "40a0a1c8": 35539, "c3e2c6a5": 35540, "b887d487": 35541, "9899a1c5": 35542, "ef6f4ee9": 35543, "adb518ee": 35544, "20f1d555": 35545, "7dc7adaa": 35546,
    "891f6119": 35547, "0debf2a5": 35548, "f2020cb4": 35549, "31e1dfbc": 35551, "ebe1128a": 35552, "d454c076": 35553, "6fc55da9": 35554, "85bab465": 35555,
    "960b0f50": 35556, "698267f4": 35557, "ee1dade3": 35558, "5ecf9ea4": 35559, "62672e75": 35560, "5c38d612": 35561, "7b62a114": 35562, "073744f3": 35563,
    "4f59ed93": 35564, "2fce426e": 35565, "ad545829": 35566, "6dda25b4": 35567, "6f6248c0": 35568, "b3da16b8": 35569, "12db7c99": 35570, "a5b37cc2": 35571,
    "ab7c18b1": 35572, "8e9b1062": 35573, "c5245739": 35574, "4e84a33b": 35575, "357850c9": 35576, "6320cf0a": 35577, "1444683c": 35578, "566b9530": 35579,
    "1277dd6e": 35580, "470bd1e6": 35581, "19c128e9": 35582, "9cde8438": 35583, "447982f1": 35584, "e45ebb8e": 35585, "a017fa42": 35586, "b5f5e0b0": 35587,
    "09f775cd": 35588, "f391614e": 35589, "7ffd9a1a": 35590, "e77a7236": 35591, "1dd8a0a2": 35592, "72834dd7": 35593, "611a4f49": 35594, "dd445ff3": 35595,
    "291e78ae": 35596, "14c1ecf5": 35597, "b93d2f05": 35598, "e28627a4": 35600, "4001fbd9": 35601, "5cf22f6b": 35602, "b7a331c8": 35603, "ee3569ef": 35604,
    "e2cd30a8": 35605, "71ebfdf0": 35606, "8ae602c3": 35607, "2a9aaf8d": 35608, "7be010d1": 35609, "516ce4a1": 35610, "1c6414a4": 35611, "66d9b9c6": 35612,
    "7d26d1f2": 35613, "ed7a54ee": 35614, "15b7253f": 35615, "05d1a5b8": 35616, "d351f906": 35617, "ea860e96": 35620, "303c7bab": 35621, "f8ea0d5a": 35622,
    "02ac6041": 35623, "3d379558": 35624, "ba0c6ab3": 35625, "c0629a00": 35626, "fcaf3cff": 35627, "4b02251f": 35628, "4d488e3f": 35629, "8889023c": 35630,
    "68d9cc7b": 35631, "080ee974": 35632, "a24f6396": 35633, "1ae6c3e9": 35634, "a28eba25": 35635, "deab1317": 35636, "12c87411": 35637, "16949e0a": 35638,
    "563405cf": 35639, "cfbbb615": 35640, "79e8e923": 35641, "6d644eae": 35642, "f0f2cd96": 35643, "7ce58457": 35644, "f405d455": 35645, "76f2b0b9": 35646,
    "1e7e3b12": 35647, "e89f3f51": 35648, "373ca9f4": 35649, "50b6575c": 35650, "ad0d047d": 35651, "7bfcbd68": 35652, "24c6503b": 35653, "490fdd15": 35654,
    "9ed5e4e0": 35655, "30935dc0": 35656, "9dc6d568": 35657, "9484d60d": 35658, "eb6f9ef1": 35659, "057599e6": 35660, "319e817d": 35661, "c6bd83e9": 35662,
    "a50e76a2": 35663, "5b9cbb79": 35664, "13a8d72b": 35665, "4021b87f": 35666, "ad14b982": 35667, "792f8f5d": 35668, "14ed6b7f": 35669, "ab2af355": 35670,
    "70301fd0": 35671, "4f6f41ab": 35672, "0e6cd5b6": 35673, "32313d52": 35674, "34f53992": 35675, "09f16bfb": 35676, "41d5c9e0": 35677, "f90cc163": 35678,
    "1439dc84": 35679, "f5abca6d": 35680, "3d913d0d": 35681, "623cac3a": 35682, "4dbf7a53": 35683, "5c6bb7a3": 35684, "21f241a9": 35685, "14c8ac96": 35686,
    "3271b6ec": 35687, "5c6563d5": 35688, "b8e39b05": 35689, "3ac28201": 35690, "c9e7f0d6": 35691, "ab536179": 35692, "d7ad9dd4": 35693, "2c84f9bd": 35694,
    "a3364a08": 35695, "c54578a0": 35696, "019e0c04": 35697, "3411d73e": 35698, "26c8659d": 35699, "d4776348": 35700, "cbea27cd": 35701, "a483f550": 35702,
    "efa5c4c6": 35703, "f0df5291": 35704, "3c114119": 35705, "3d61c5e0": 35706, "9ef7a77d": 35707, "f7b15b8e": 35708, "9267c82a": 35709, "a217cf0a": 35710,
    "3d632fee": 35711, "9c8f5080": 35712, "fe375d43": 35713, "364e03a9": 35714, "fd7927e2": 35715, "ceb41d4c": 35716, "9f18b91b": 35717, "5ce14d31": 35718,
    "d33abe0e": 35719, "3a4ac670": 35720, "08f293b8": 35721, "98bf42c9": 35722, "609f41c1": 35723, "90fef4e8": 35724, "1d0d0149": 35725, "ef05d737": 35726,
    "ea496165": 35727, "28ea0d1b": 35729, "6c8278ff": 35730, "926b5c17": 35731, "71cd5e3f": 35732, "f3dde4a9": 35734, "6c09b5b6": 35735, "e799f2de": 35736,
    "33e03084": 35737, "8ee5ba08": 35738, "9a503184": 35739, "aa67ca34": 35740, "0be3d1af": 35741, "4cf92ec7": 35742, "433ad10f": 35743, "7b2ee1c6": 35744,
    "7272814e": 35745, "e8de8804": 35746, "5e45f479": 35748, "2e4312e5": 35749, "fcdcf7b1": 35750, "5786534c": 35751, "3254a5f6": 35752, "9bc2ea93": 35753,
    "f80ee5b8": 35754, "9515ead3": 35755, "84b65d17": 35756, "096cdded": 35757, "8807f994": 35758, "4d472e09": 35759, "f3d41aff": 35760, "0a2b7321": 35761,
    "c7813cba": 35762, "dae34eb4": 35763, "3ed88906": 35764, "e8233ed0": 35765, "2d68c935": 35766, "811f4321": 35767, "e55efaa1": 35768, "0f3f6dcf": 35769,
    "e3203b33": 35770, "5e88f6e2": 35771, "39f26813": 35772, "85d518ea": 35773, "1feaa7d2": 35774, "4f4834c7": 35775, "1fd8d851": 35776, "483e9348": 35777,
    "77edbc45": 35778, "9743e8d9": 35779, "42ffe1f0": 35780, "567c82fd": 35781, "5130a8f2": 35782, "472735b2": 35783, "f1adadbb": 35784, "7f0ebb84": 35785,
    "6a78bcfc": 35786, "23739c03": 35787, "2c0e4ed0": 35789, "1fb6b14e": 35790, "b4c40e84": 35791, "a58a0f9a": 35792, "b5243b6b": 35793, "58f55fbf": 35794,
    "f1fe5101": 35795, "a655b1a9": 35796, "f6bf8c93": 35797, "b39895f1": 35798, "32e2f515": 35799, "683e2c9c": 35800, "3cb9b9b2": 35801, "4f548913": 35802,
    "ac0a4c3b": 35803, "aacdc211": 35804, "05caa56c": 35805, "fc4da873": 35806, "ab56d393": 35807, "eb988938": 35808, "9b0a1f56": 35809, "6230a094": 35810,
    "aa0e6eb1": 35811, "d79dfa84": 35812, "40f33c6c": 35813, "a6e83549": 35814, "50e32344": 35815, "b22dbbea": 35816, "73d142b6": 35817, "4b3837eb": 35818,
    "c22d8b2b": 35819, "f17982f2": 35820, "31542a70": 35821, "6d887655": 35822, "c20879c6": 35823, "8fa1de97": 35824, "e8aed7e9": 35825, "21c097ba": 35826,
    "9728485f": 35827, "2e1eaff5": 35828, "0cfb4f34": 35829, "17066f73": 35830, "49e7c545": 35831, "0f897e9b": 35832, "bb7541f6": 35833, "a59a7553": 35834,
    "e7e879ec": 35835, "59e3b311": 35836, "d9509926": 35837, "13df5df6": 35838, "93d1a262": 35839, "97605b14": 35840, "d875a4f7": 35841, "c6573f7d": 35842,
    "8a3cd157": 35843, "3b1d74b2": 35844, "a914cb58": 35845, "86f36966": 35846, "54feaaef": 35847, "4ab00e44": 35848, "20a66643": 35849, "d792832d": 35851,
    "1dcbac8f": 35852, "c36889d9": 35853, "3a2c3f08": 35854, "7b1a1696": 35855, "6a044d6a": 35856, "dd7393a1": 35857, "f1ff3625": 35858, "9d6991e9": 35859,
    "ac84c985": 35860, "4f07c623": 35861, "ef3af64a": 35862, "77b8c14c": 35863, "4defa12e": 35864, "d56c261e": 35865, "b6432746": 35866, "9bbc52ec": 35867,
    "1aeeafee": 35868, "189b8602": 35869, "b39ada70": 35870, "d46cc2c2": 35872, "bef0ead6": 35873, "2313de99": 35874, "e5a458a2": 35875, "0da8e639": 35876,
    "9cd6ac08": 35877, "69a3d5fd": 35878, "10fac6bf": 35879, "58874ef1": 35880, "b839a16f": 35881, "b0dbb802": 35882, "fd3aa025": 35884, "413b187f": 35885,
    "52cb405b": 35886, "ba338b35": 35887, "f21d41e4": 35888, "6df06b73": 35889, "94c68fd3": 35890, "1a912ec0": 35891, "2d822ea7": 35892, "c7c50d3f": 35893,
    "b386d9f6": 35894, "36aa91cf": 35895, "08116780": 35896, "cb45ba89": 35897, "6293ba3c": 35898, "a6f00b14": 35899, "82437d01": 35900, "5866c578": 35901,
    "258344f6": 35902, "1c7485c5": 35903, "08d73d4f": 35904, "fe2cf2da": 35905, "da1d9bf4": 35906, "c0d34147": 35907, "61655c6e": 35908, "53f841f4": 35909,
    "38234cba": 35910, "53f01c21": 35911, "d656a339": 35912, "ba02e7a6": 35913, "bb48ff04": 35914, "cc4a7bc2": 35915, "712fb4cc": 35916, "eb4ecb46": 35917,
    "59ae41eb": 35918, "62d7210c": 35919, "c0b26a36": 35920, "e8927c7b": 35921, "398dca2a": 35922, "dbf77b8f": 35923, "dfe12f20": 35924, "c14ad453": 35925,
    "95d3f4c5": 35926, "9a3080ac": 35927, "3b36c0a6": 35928, "2c444e8c": 35929, "27c52748": 35930, "a24b533c": 35931, "dbb099ca": 35932, "fd46f3e7": 35933,
    "877335b0": 35934, "75bd9f2b": 35935, "0094002d": 35936, "e2fa2dce": 35937, "0058e3d5": 35938, "a1bef7c1": 35939, "73441a9d": 35940, "900c42cb": 35941,
    "dfc34d87": 35942, "9983e411": 35943, "dbe49470": 35944, "c0ffdd82": 35945, "ab36a0fc": 35946, "8535d7a3": 35947, "e6417df2": 35948, "d59ebf29": 35949,
    "f0d52f92": 35950, "54ef335d": 35951, "3e883858": 35952, "911bc677": 35953, "0cd5fb7f": 35954, "e7da9f41": 35955, "d9f7aa58": 35956, "62b4d502": 35957,
    "8cad2ada": 35958, "34693cca": 35959, "dc8c64e9": 35960, "e6fe1be7": 35962, "2801ebd4": 35963, "c608dd72": 35964, "451c0a82": 35965, "cdf1e7ce": 35966,
    "f171763f": 35967, "937547c6": 35968, "90f85f1b": 35969, "ccd76ea6": 35970, "226657ac": 35971, "941dfb9d": 35972, "7ecd54c0": 35973, "94bf44b3": 35974,
    "9c703729": 35975, "694cef57": 35976, "8022fe8a": 35977, "0e2018cf": 35978, "f7822307": 35979, "0d73daab": 35980, "303a64a7": 35981, "e9bfae73": 35982,
    "31835a7a": 35983, "a5635fb6": 35984, "22e82904": 35985, "f207bc7e": 35986, "7efad78f": 35987, "86dac83a": 35988, "89cc3353": 35989, "cf4769f4": 35990,
    "77b25144": 35991, "338b8c1a": 35992, "ab2aff38": 35993, "f6e420ac": 35994, "be759526": 35995, "82da12c8": 35996, "22f90e52": 35997, "86685da1": 35998,
    "30279eaf": 35999, "6673389e": 36000, "cfde1751": 36001, "c07a25c4": 36002, "a380b712": 36003, "16265a6a": 36004, "06992ecd": 36005, "d96b6523": 36006,
    "53d68abf": 36007, "0724c181": 36008, "c3d5e1d2": 36009, "b38725f7": 36010, "73fa5d54": 36011, "d6a940f0": 36012, "f88378de": 36013, "51a4d495": 36014,
    "c3ccb557": 36015, "f4b66107": 36016, "4d5288e4": 36017, "f4d9d3f4": 36018, "01419253": 36019, "5b171353": 36020, "775419c1": 36021, "74c0743b": 36023,
    "9341613a": 36024, "ba66397d": 36025, "e9f32f41": 36026, "ac95dae4": 36027, "45b207c5": 36028, "6d2abbfb": 36029, "1bd12e90": 36030, "94fc14c6": 36031,
    "a3aefad5": 36032, "75b90997": 36033, "8a34310f": 36034, "3dff400e": 36035, "7f675ded": 36036, "316dfa26": 36037, "669335f8": 36038, "921ac855": 36039,
    "82ef62c3": 36040, "8876f2d7": 36041, "d57d0fb6": 36042, "e9970d61": 36043, "b2d408a1": 36044, "873d1abe": 36045, "1d5f70ca": 36046, "81ade03b": 36047,
    "f4a415eb": 36048, "7eb51fe4": 36049, "d5dcd8aa": 36050, "77541bf4": 36051, "db81b064": 36052, "fe68ce2b": 36053, "b8d6788b": 36054, "a1e3612e": 36055,
    "c75d47b3": 36056, "f8629f93": 36057, "18a5204b": 36058, "96b53301": 36059, "abc3d889": 36060, "7f8e16fc": 36061, "5e495ec1": 36062, "4bd37d21": 36063,
    "51bfadaf": 36064, "a7e3b21f": 36065, "bf20b377": 36066, "66814e59": 36067, "b3e7628e": 36068, "db825930": 36069, "8707267d": 36070, "992ff196": 36071,
    "1ba67e9a": 36072, "3b985137": 36073, "00fb8875": 36074, "834e068f": 36075, "41eebcba": 36076, "53e2eb75": 36077, "e1f3424e": 36078, "ce9fc9a5": 36079,
    "32925a2a": 36080, "aed795a5": 36081, "07ca8f12": 36082, "8d9d75f7": 36083, "380151ad": 36084, "270491b1": 36085, "3016d0c4": 36086, "1ecfca60": 36087,
    "58dae01e": 36088, "7620e135": 36089, "bb666d23": 36090, "1dde5205": 36091, "8f43cd28": 36092, "09c5e303": 36093, "633679eb": 36094, "aa283fd2": 36095,
    "474b0b1e": 36096, "99a15785": 36097, "4bafcda6": 36098, "e6f317cf": 36099, "972157a3": 36100, "2a08a620": 36101, "f093f727": 36102, "b0245310": 36103,
    "4b5d96a7": 36104, "be627ecf": 36105, "0b6fd63e": 36106, "1864685a": 36107, "170ee2bf": 36108, "372baaee": 36109, "be278247": 36110, "a61f7673": 36111,
    "2bca0a42": 36113, "56f5a3bf": 36114, "3c104a52": 36115, "c3ad216d": 36116, "4458a020": 36117, "4e95dc83": 36118, "7f56acf6": 36119, "79a90ab4": 36120,
    "a92c4af6": 36121, "79deb7f3": 36122, "3fc3fd06": 36123, "6dabc8c8": 36124, "e7ac74af": 36125, "e8edaa1c": 36126, "9b09e126": 36127, "cf33802f": 36128,
    "2be2b557": 36129, "8af0b632": 36130, "1191f9ea": 36132, "f5f9b55f": 36133, "9c7a6328": 36134, "706e2a1a": 36135, "7a07a49f": 36136, "6fca7e72": 36137,
    "8d53d956": 36138, "5ef2af96": 36140, "4d4ceca1": 36141, "7ecbdc72": 36142, "763b057a": 36143, "594ed757": 36145, "845097ae": 36146, "973bf8d4": 36147,
    "69e75553": 36149, "6d5e6fb1": 36150, "3bba3e09": 36153, "f623ce36": 36154, "e88cc490": 36155, "3fa3b8a9": 36156, "663757a6": 36157, "2cef9474": 36158,
    "c2419e69": 36159, "05382f4d": 36160, "e649672b": 36161, "6c18c4e3": 36162, "9b0859d3": 36163, "60e67303": 36164, "ae3d2711": 36165, "0c770a7c": 36166,
    "6e13074d": 36167, "7814a6ab": 36168, "9739d3f3": 36169, "7957f78a": 36170, "df949ca4": 36171, "c6587e9c": 36172, "b10994c4": 36173, "25f9b50b": 36174,
    "e0849481": 36175, "fde1ea45": 36176, "881162ea": 36177, "3b861ca7": 36178, "8c066bc7": 36179, "7c4f7315": 36180, "b53c4fdb": 36181, "4adf448b": 36182,
    "8a39d40a": 36183, "1984bcb6": 36184, "9faa34d1": 36185, "a81454f0": 36186, "4fa49e19": 36187, "4961fbb2": 36188, "cbc705f0": 36189, "2e302e8c": 36190,
    "fc2f07bf": 36191, "61e49cdf": 36192, "c24910ce": 36193, "6bb2ccce": 36194, "c7122e2a": 36195, "9bd81a16": 36196, "479b102f": 36198, "56b2f1c2": 36199,
    "31f4fc62": 36200, "99732a23": 36201, "62d3361f": 36202, "51122f4d": 36203, "dba50116": 36204, "977f8e6e": 36205, "14604c63": 36206, "bdcc200a": 36207,
    "dae5d632": 36208, "e8c079c2": 36209, "00a9e08d": 36210, "8c6dd60e": 36211, "46b25fba": 36212, "958d5209": 36213, "c55e8167": 36214, "41c32600": 36215,
    "5c54d292": 36216, "f23613ce": 36217, "d93fdb26": 36218, "496b6611": 36219, "647514a6": 36220, "a2b49356": 36221, "3ef6df60": 36222, "2c4e702a": 36223,
    "01af100f": 36224, "cfad5c38": 36225, "41b7b894": 36226, "b98f2acb": 36227, "5fcf5546": 36228, "a3679d70": 36229, "94d41dd9": 36230, "436099dd": 36231,
    "62d6dcd7": 36232, "f3292a05": 36233, "c7f160da": 36234, "731dc9d7": 36235, "8a93e6cc": 36236, "c28b9f3c": 36237, "f6287d5e": 36238, "c40b5f2e": 36239,
    "3255afa6": 36240, "6170411e": 36241, "3cbbb5dc": 36242, "f82b9374": 36243, "c1f15025": 36244, "bd83a908": 36245, "f0eeaef5": 36246, "22bb0eac": 36247,
    "e1fe4e78": 36248, "ea34fe1d": 36249, "4b10ce84": 36250, "3b17d668": 36251, "e137388e": 36252, "14fe82c3": 36253, "219aca06": 36254, "9038923d": 36255,
    "97637a90": 36256, "3b912136": 36257, "b28f0bdf": 36258, "58a6a25a": 36259, "39d6f42f": 36260, "5f3a31a4": 36261, "e13e5920": 36262, "2ec3bb3a": 36263,
    "07e41c6f": 36264, "d4736843": 36265, "78a6ceda": 36266, "09fb2df0": 36267, "00b5ff34": 36268, "58517ffc": 36269, "f7f01278": 36270, "efdecde3": 36272,
    "75c382ba": 36273, "1a707daa": 36274, "12cabfa3": 36275, "26f19b23": 36276, "5296b6f8": 36277, "10eb7a41": 36278, "3254e1c6": 36279, "99015fb1": 36280,
    "81e51ec1": 36281, "94f5c757": 36282, "9790b739": 36283, "2f059b4c": 36284, "fb1d7dc0": 36285, "3d6bd5be": 36286, "2a81d460": 36287, "d82ab9ae": 36288,
    "baf6a891": 36289, "54bd7e2b": 36290, "8d35f254": 36291, "f2855a4e": 36292, "f84567d5": 36293, "796a04a2": 36294, "2f587a5b": 36295, "786807b6": 36296,
    "f9ccea01": 36298, "c251c86d": 36299, "548a9f4b": 36300, "5c730ef6": 36301, "6c485685": 36302, "61cb5cdb": 36303, "75ddb6b6": 36304, "d1fdcd86": 36305,
    "c79cc490": 36307, "5915af98": 36308, "69c4b5d8": 36309, "044bdf81": 36310, "e8f63941": 36311, "a58549ed": 36312, "7aaa4d1f": 36313, "8be2c28e": 36314,
    "14dfff63": 36315, "4d4b4674": 36316, "ab22a261": 36317, "8bf533ce": 36318, "36dd91a2": 36319, "91e1199d": 36320, "ab3683d3": 36321, "b2bb8648": 36322,
    "4484a967": 36323, "65d1e487": 36324, "e3820c39": 36325, "023ff5a4": 36326, "66d26f3c": 36327, "3b7ddea1": 36328, "373f46d5": 36329, "0b42cce7": 36330,
    "facd1426": 36331, "7d0baff7": 36332, "dcd190fd": 36333, "b2bcd32a": 36334, "dfcc0a6d": 36335, "409cbbab": 36336, "071ebade": 36337, "4c0ba3cd": 36338,
    "f54d03c4": 36339, "707de0b9": 36340, "e7193e5b": 36341, "fd709038": 36342, "7714159d": 36343, "a18ef403": 36344, "789612cb": 36345, "3b77ecf6": 36346,
    "5576529a": 36347, "0fb215be": 36348, "79d4f99c": 36349, "7d7c648a": 36350, "7e0c5c59": 36351, "42d67841": 36352, "9b8a3c06": 36353, "d42ed31e": 36354,
    "1020a756": 36355, "3f40e864": 36356, "ddb09a75": 36357, "0ea3cfcf": 36358, "0fbe258e": 36359, "ece8c2da": 36360, "c573f89b": 36361, "9619f218": 36362,
    "c77ece33": 36363, "594390db": 36364, "0bbdea53": 36365, "5fd0a035": 36366, "919a84d4": 36367, "4f456e02": 36368, "a3599e3c": 36369, "097f5ea8": 36370,
    "5835cdb1": 36371, "64facd69": 36372, "f459a81c": 36373, "1ab1eb27": 36374, "33c7a8f1": 36375, "0acd5bb6": 36376, "5e706fa5": 36377, "c0043dfb": 36378,
    "ac8d132b": 36379, "3c32c0e4": 36380, "2d51e6b2": 36381, "51ed62b2": 36382, "1a589384": 36383, "6abfe734": 36384, "3d0fcd44": 36385, "7db9b883": 36386,
    "cef835fb": 36387, "77173c1a": 36388, "c02fff77": 36389, "bc1b9452": 36390, "485b6733": 36391, "3f2ec502": 36392, "ae57340f": 36393, "ae6e42f5": 36394,
    "f7dbca51": 36395, "8337026d": 36396, "422160b3": 36397, "35158b44": 36398, "ff646225": 36399, "ccbb4c17": 36400, "f65ccb56": 36401, "8b8425df": 36402,
    "d4340529": 36403, "f79d1c04": 36404, "437569f4": 36405, "e74f764f": 36406, "803ee284": 36407, "46fad2bd": 36408, "a35022d3": 36409, "7793991e": 36410,
    "7280dea8": 36411, "3fd2227e": 36412, "327559f3": 36413, "f994279a": 36414, "fb387346": 36415, "b5c070a2": 36416, "27c8749f": 36417, "c0cc2c96": 36418,
    "487f4d3f": 36419, "a87f66a5": 36420, "a6e95edb": 36421, "fbc6b74d": 36422, "3098fb20": 36423, "3c279784": 36424, "ce4ca1a1": 36425, "41dd9f57": 36426,
    "efad8067": 36427, "f95f143c": 36428, "253c75b5": 36429, "df213205": 36430, "f982f6d3": 36431, "c825345f": 36432, "aeb993d0": 36433, "338b34ac": 36434,
    "302459e8": 36435, "091585ea": 36436, "8fe78806": 36437, "f32fc31f": 36438, "f5717dfd": 36439, "5c7380ef": 36440, "5408b224": 36441, "72c5fded": 36442,
    "82e4d5a5": 36443, "4bb02891": 36444, "885d73c3": 36445, "bf7a8452": 36446, "638e1c06": 36447, "1c260731": 36448, "fb6cc75c": 36449, "f3bdc32e": 36450,
    "57ea4797": 36451, "24217ab8": 36452, "781743d4": 36453, "237f2ece": 36454, "314884d8": 36455, "98c3cfd4": 36456, "6f3d0096": 36457, "051c5e26": 36458,
    "d8d5f27d": 36459, "29568a92": 36460, "86baf1e4": 36461, "64015abb": 36462, "0d8597e2": 36464, "fa429e8c": 36465, "b1c77219": 36466, "db45da85": 36467,
    "4492ca69": 36468, "e7cbc0ad": 36469, "f2ed3b27": 36470, "c5d39915": 36471, "836f73c2": 36472, "df934eae": 36473, "a583b50b": 36474, "81ee6527": 36475,
    "f0293481": 36476, "cd52ed9e": 36477, "91b203dc": 36478, "cdcf53b1": 36479, "af96a298": 36480, "6745e94f": 36481, "752d17b7": 36482, "3ad3f59a": 36483,
    "ff013d00": 36484, "af95a99a": 36485, "21be50b1": 36486, "aa358e0c": 36487, "37a9e1c5": 36488, "5d65213e": 36489, "f95b09d9": 36490, "a5fd53aa": 36491,
    "a8ee9301": 36492, "377cf1f0": 36493, "4c449d9d": 36494, "f45a2117": 36495, "c58941fa": 36496, "5cced297": 36497, "95a9aafa": 36498, "71aa4d50": 36499,
    "5a856985": 36500, "8b8f2e46": 36501, "0fdbb16d": 36502, "5b60f84f": 36503, "9d33ff4d": 36504, "93c64ab0": 36505, "c6eaedcf": 36506, "e0571c70": 36507,
    "ed49be94": 36508, "ba377991": 36509, "a88f0385": 36510, "8016cb9f": 36511, "8f432979": 36512, "edd37168": 36513, "7055e43a": 36514, "da00cd4d": 36515,
    "d3e1420e": 36516, "321b9259": 36517, "dbd79bc0": 36518, "905f9921": 36519, "11f15111": 36520, "5034a470": 36521, "6c31048f": 36522, "20d68b95": 36523,
    "5d577fae": 36524, "10df9ab4": 36525, "ec646cb1": 36526, "ea62f611": 36527, "f5da23b8": 36528, "e038c89f": 36529, "6da19645": 36530, "6d3e2c19": 36531,
    "0d9f6987": 36532, "84e7beb9": 36533, "7b807130": 36534, "d04e8972": 36535, "cbf3dc3b": 36536, "9b157683": 36537, "888e9265": 36538, "74749ddc": 36540,
    "61a54783": 36541, "20138a32": 36542, "08e4d45c": 36543, "550c103c": 36544, "4aa7c247": 36545, "c3d0b4cc": 36546, "fe857927": 36547, "81f52755": 36548,
    "9aa0ee77": 36549, "346b74a7": 36550, "750fd97e": 36551, "c8d38155": 36552, "affac33b": 36553, "27dc5224": 36554, "cef8e967": 36555, "f3b241d7": 36556,
    "f4a62ff9": 36557, "5eec7fd0": 36558, "70586fb1": 36559, "42f7d832": 36560, "a9bcc80b": 36561, "a94249a5": 36562, "8ae00938": 36563, "fc97f80e": 36564,
    "c1e5ecc2": 36565, "80f63c54": 36566, "06aad863": 36567, "24c24d3e": 36568, "c73faa23": 36569, "b215b839": 36570, "a75ec4bd": 36571, "192c2787": 36572,
    "4e412f91": 36573, "e382e787": 36574, "c4ec7ac5": 36575, "4a76b296": 36576, "fa3a5d5a": 36577, "f8645cd1": 36578, "751fcc0c": 36579, "e0c141e6": 36580,
    "9614a53d": 36581, "6617e1d5": 36582, "ba13ee3a": 36583, "14eded19": 36584, "0b3aacbb": 36585, "48176bf6": 36586, "4af5614b": 36587, "bb9b4927": 36588,
    "d9c3d91c": 36589, "f4815cfe": 36590, "c84426df": 36591, "35e2fd4b": 36592, "d8b30c8b": 36593, "d881d8e2": 36594, "f362d89a": 36595, "01704cdb": 36596,
    "bd36bb49": 36597, "6db6ef73": 36598, "692efc08": 36599, "af43256d": 36600, "e2d43cb1": 36601, "2dad9e2f": 36602, "3438b565": 36603, "06c2a755": 36604,
    "00a42850": 36605, "9e25b3f4": 36606, "1d950fcb": 36607, "8ff334a6": 36608, "400ec913": 36609, "6150ffbb": 36611, "baab3544": 36612, "df244fbb": 36613,
    "6076cf1c": 36614, "123bedfa": 36615, "32ceca0e": 36616, "95d26cb0": 36617, "60c0642d": 36618, "b964a109": 36619, "d522215e": 36620, "422cfdb0": 36621,
    "d8be91f7": 36622, "867c1438": 36623, "f355b382": 36624, "2201be13": 36625, "f0ebdb8e": 36626, "b8b58f96": 36627, "3d288e57": 36628, "81921a4c": 36629,
    "f430051e": 36630, "f6ec40a7": 36631, "cf984bd0": 36632, "218fc538": 36633, "c60951b1": 36634, "62c94302": 36635, "50c20f01": 36636, "4a0a2732": 36637,
    "53d14377": 36638, "f18a284f": 36639, "83e50973": 36640, "3ff58f11": 36641, "4bf07f6b": 36642, "1e1613cb": 36643, "e03686c3": 36644, "ef742877": 36645,
    "f0c45b1d": 36646, "25ccd299": 36647, "2afc381b": 36648, "89968e7e": 36649, "2251097d": 36650, "00ca36d7": 36651, "0588a9a1": 36652, "f8d88cc4": 36653,
    "76ece8b2": 36654, "748d86d0": 36655, "c0dbac20": 36656, "bc920878": 36657, "c4e4bc3e": 36658, "7df5e06b": 36659, "72360f35": 36660, "9e5655ee": 36661,
    "6cecbf14": 36662, "b77ba6b8": 36663, "229f149b": 36664, "022c1c60": 36665, "67ea9618": 36666, "3ca9d264": 36667, "6bdcda02": 36668, "cb99cb61": 36669,
    "c2979fee": 36670, "12fe4b2c": 36671, "b6815252": 36672, "e5f0ff10": 36673, "b5a719e2": 36674, "803df5eb": 36675, "cf972ecc": 36676, "20f2ef23": 36677,
    "1ea03c04": 36678, "a9a2ebea": 36679, "badd70c3": 36680, "bb366fda": 36681, "bd225bed": 36682, "56741b94": 36683, "47852fa6": 36684, "23c2d11c": 36685,
    "f7f0ce3f": 36686, "8efab9e3": 36687, "a83d20bd": 36688, "d04064f8": 36689, "dd5e9f2f": 36690, "469797ff": 36691, "160e3f0a": 36692, "b7ab8f99": 36693,
    "891f9ed0": 36694, "f4b93899": 36695, "5cc3155a": 36696, "792b9c05": 36697, "d327411e": 36698, "207b53c0": 36699, "821aa390": 36700, "96f3d4af": 36701,
    "cdcf13d8": 36702, "99f08ff3": 36703, "7d34e11b": 36704, "284df79d": 36705, "a18b9cd9": 36706, "3d8bf73f": 36707, "a90afc8a": 36708, "0475f7aa": 36709,
    "f2d037a5": 36711, "822402a4": 36712, "2f99314f": 36713, "7bfaf1be": 36714, "cea74ba0": 36715, "ab6b5a0b": 36716, "b5bef8f0": 36717, "7a96b311": 36718,
    "cc01da93": 36719, "9a6b5673": 36720, "a919be9d": 36721, "c79a34b1": 36723, "be045b9e": 36725, "e8da4c73": 36726, "117c459a": 36727, "f79b978e": 36728,
    "a93a7092": 36729, "11b1625f": 36730, "4315e1ca": 36731, "d9f846d7": 36732, "aa3fd794": 36733, "302ec8c8": 36734, "6de8d5db": 36735, "76418f36": 36736,
    "1a41250e": 36737, "a659fbb9": 36738, "aa6452da": 36739, "86bab9a7": 36740, "5fad6cda": 36741, "f1f3d14e": 36742, "577ccd6e": 36743, "bd45ad0a": 36744,
    "e4ba139f": 36745, "84c86566": 36746, "b1bc06ec": 36747, "62b3bf47": 36748, "7e09d7e7": 36749, "eaf16ad2": 36750, "666e4bbe": 36751, "84039a01": 36752,
    "8b9007f2": 36753, "85b136be": 36754, "441d369d": 36755, "fd22aa85": 36756, "82d9bcbb": 36757, "ae1915c7": 36758, "ebbef489": 36759, "8bb3fa68": 36760,
    "770e16b1": 36761, "fe235a32": 36762, "88768c4f": 36763, "4f37d11b": 36764, "c21c89d4": 36765, "9629ec32": 36766, "71e18d5c": 36767, "fba65b2e": 36768,
    "6eb1b5aa": 36769, "4c8c6cda": 36770, "eeb1ad2f": 36771, "1b452a6c": 36772, "6065b1fa": 36773, "74c1d0d6": 36775, "cbc74033": 36776, "cce52ca9": 36777,
    "8c68e93a": 36778, "5e7f21a7": 36779, "69348b8f": 36780, "348dd522": 36781, "7889127c": 36782, "d37a21e3": 36783, "a68e209f": 36784, "83a92a35": 36785,
    "ea42ca1f": 36786, "f2851e39": 36787, "4c19c28c": 36788, "fb2f2510": 36789, "cd948697": 36790, "01aa502f": 36791, "a6226ec0": 36793, "8f95e080": 36794,
    "f3eaadce": 36795, "6221aebd": 36797, "3edd47c8": 36798, "789ccbe3": 36799, "0252eb92": 36800, "11d4bb86": 36801, "aa050c44": 36802, "2707d592": 36803,
    "3d1a9c32": 36804, "12fcaeb2": 36805, "2351b038": 36806, "2a9de112": 36807, "c9b93cd0": 36808, "c539a169": 36809, "50b735c0": 36810, "508313a7": 36811,
    "89fd3bbb": 36812, "64112a75": 36813, "d926059b": 36814, "cbe744a8": 36815, "b7b55518": 36816, "0adc1937": 36817, "53b6342f": 36818, "48b80205": 36819,
    "40ca2d9b": 36820, "e4615759": 36821, "4f42fb72": 36822, "db34a696": 36823, "dfc4f87a": 36824, "67767f20": 36825, "7e566fc8": 36826, "251b9ab3": 36827,
    "a653567a": 36828, "63a489e5": 36829, "b729ad49": 36830, "b82f4f38": 36831, "86a65634": 36832, "83cfe9b0": 36833, "be78240f": 36834, "0a9e2561": 36835,
    "2d4d13af": 36836, "ccf21872": 36837, "6151213a": 36838, "5c67bd28": 36839, "d38aa2d2": 36840, "69387fcf": 36841, "05e9ef22": 36844, "2d3a404a": 36845,
    "26510c99": 36846, "8c6fab1a": 36847, "b3e56a05": 36848, "f92108bd": 36849, "bd63cf52": 36850, "66eaac96": 36851, "36b3e037": 36852, "da2e18b9": 36853,
    "3a6ca868": 36854, "fd05eb34": 36855, "5e3b95f2": 36856, "04cdd9ac": 36857, "056391a1": 36858, "2d25a088": 36859, "f12cace8": 36860, "123e3b40": 36861,
    "a24f6b96": 36862, "0ee445f3": 36863, "b2abc5a3": 36864, "39852d8b": 36865, "659e6755": 36866, "48b3778e": 36867, "baeda9d6": 36868, "acabb143": 36869,
    "7ef3ab1f": 36870, "e9bbf5f3": 36871, "b5d200e7": 36872, "0edc96c9": 36873, "981a7010": 36874, "999f0cd1": 36875, "40277e81": 36876, "db3cc5c3": 36877,
    "8b8e965d": 36878, "620741e0": 36879, "413761a5": 36880, "eacd5f9c": 36881, "782f1e23": 36882, "f42d73e3": 36883, "307bfe1f": 36884, "984513ed": 36885,
    "c3be6179": 36886, "709bd2ab": 36887, "a6947807": 36888, "053b27b7": 36889, "c8590370": 36890, "794dc894": 36891, "d9d52f0a": 36892, "a1528700": 36893,
    "13a7dfc2": 36894, "e1eef694": 36895, "ef256d36": 36896, "b4a73159": 36897, "23d60ab8": 36898, "01e2e829": 36899, "0ee65975": 36900, "96a23256": 36901,
    "3628d159": 36902, "505281bd": 36903, "a45faa49": 36904, "67c93d40": 36905, "3bdad360": 36906, "5e98202e": 36907, "70bfd088": 36908, "a171443b": 36909,
    "c4d45734": 36910, "ef9fdff5": 36911, "573a4660": 36912, "38fff590": 36913, "f7500c55": 36914, "953acb3c": 36915, "42689a36": 36916, "c47655db": 36917,
    "f1970b6f": 36918, "c34966b7": 36919, "4b275420": 36920, "03c2f20f": 36921, "1b59b296": 36922, "f3d4c82a": 36923, "8814799c": 36924, "abb3dcbb": 36925,
    "8b5fca0e": 36926, "fe6f2bbe": 36927, "60d082e1": 36928, "1d67b7b6": 36929, "bf5c874e": 36930, "ad381048": 36931, "aa4e4cbf": 36932, "4727c348": 36933,
    "db6ab1b3": 36934, "2eb9b5a6": 36935, "ee2ebd7b": 36936, "3d84d0bb": 36937, "aba3273b": 36938, "518174a8": 36939, "55aeb3e4": 36940, "9e45700c": 36941,
    "a5682408": 36942, "a6e63e09": 36943, "0c79bb2b": 36944, "cd364e77": 36945, "4cf767f5": 36946, "7690d82d": 36947, "4ec56da2": 36948, "d9d4cfd8": 36949,
    "039d8fc4": 36950, "8a9bf553": 36951, "1d7436b9": 36952, "3865222b": 36953, "2100c85d": 36954, "3c3f8632": 36955, "93fb010e": 36956, "56a977b6": 36957,
    "6f452cae": 36958, "9e498468": 36959, "3380b085": 36960, "669b478c": 36961, "e3865546": 36962, "14b5c171": 36963, "1931c971": 36964, "d5fe2c91": 36965,
    "0e9a8b96": 36966, "a921775e": 36967, "a4d2d964": 36968, "92d069c7": 36969, "b59f25a2": 36970, "28fbfe9d": 36971, "c1609635": 36972, "b900ab35": 36973,
    "b6795817": 36975, "ac9a474c": 36976, "292419ff": 36977, "cdc88cdf": 36978, "11dd279a": 36979, "97e027e3": 36980, "c378a13d": 36981, "dd17c996": 36982,
    "b6af4fc5": 36983, "6b8a86f3": 36984, "2b46bf4e": 36985, "81f9b7c6": 36986, "6e3f897e": 36987, "42a997be": 36988, "f4a15529": 36989, "876d25e8": 36990,
    "3c9c06d6": 36991, "2c5610d1": 36992, "cf69aa0b": 36993, "1d4021b8": 36994, "9bb550b3": 36995, "e74d63db": 36996, "56393d45": 36997, "f21e9b6b": 36998,
    "4e75e2ac": 36999, "2da9f12e": 37000, "92f92b5d": 37001, "e213b689": 37002, "f0b715ab": 37003, "1e098f74": 37004, "7bbc7c96": 37005, "116a2059": 37006,
    "fc145a9f": 37007, "25ba98d3": 37008, "0dff111c": 37009, "3d72fd2a": 37010, "e4d9015f": 37012, "5c1e41ac": 37013, "4ef5f040": 37014, "7b04ecb8": 37015,
    "aea53a78": 37016, "a2fce5f1": 37017, "fb1a8b0c": 37018, "8573bc46": 37019, "bacf6e84": 37020, "f383defa": 37021, "635299bc": 37022, "ea26a6fb": 37023,
    "4f604620": 37024, "2a390fb6": 37025, "3dc7a145": 37026, "5c3f9e66": 37027, "7cb693c8": 37028, "65edfe3f": 37029, "5ee0f381": 37030, "992479b7": 37031,
    "3431cd9e": 37032, "93a3b80a": 37033, "4dd8b550": 37034, "886f6792": 37035, "d94540fb": 37036, "62b99488": 37037, "f0afa919": 37038, "2280778e": 37039,
    "f3f909ac": 37040, "8511e54c": 37041, "eefe0069": 37042, "34bb55a3": 37043, "3d6ecbd7": 37044, "663817e5": 37045, "d21e269d": 37046, "f4b2bf64": 37047,
    "9774df84": 37048, "001e21a8": 37049, "10d9e554": 37050, "36d552b6": 37051, "325a231f": 37052, "a252fde1": 37053, "f60fb45a": 37054, "dc68de0b": 37055,
    "da494e57": 37056, "b7123c7f": 37057, "5e4a4a3b": 37058, "d25a13d7": 37059, "da62a869": 37060, "bcbf7818": 37061, "6d3b5e09": 37062, "d5f6eed6": 37064,
    "e0a8c8ec": 37065, "cf764c24": 37066, "4e4b85d8": 37067, "63b83872": 37068, "37e4d0bd": 37069, "fad0ad9b": 37070, "30d10e69": 37071, "545848d4": 37072,
    "9e2df25b": 37073, "6e53f736": 37074, "a6d3569f": 37075, "b08a2f65": 37076, "1d45548b": 37077, "b856e7ce": 37078, "f82d519a": 37079, "de8bd20f": 37080,
    "23c2bafe": 37081, "1fa7eb1d": 37082, "0aad4611": 37083, "a8f2e3fb": 37084, "965ccbf0": 37085, "8869ff65": 37086, "d16ea1af": 37087, "14a6c96a": 37088,
    "5f50e3d3": 37089, "1ce86945": 37090, "47a1c6eb": 37091, "d72e3c73": 37092, "c8842107": 37093, "164e3a35": 37094, "a053733a": 37095, "4e1064be": 37096,
    "1509f56f": 37097, "2e58cbb7": 37098, "a29a0dc8": 37099, "7c4e56fd": 37100, "c251db0d": 37101, "e90431e2": 37102, "d24d595e": 37103, "3de75254": 37104,
    "4ab1a14b": 37105, "0ddea6cb": 37106, "1f64cd38": 37107, "f542a9c1": 37108, "384c9cfb": 37109, "f998377f": 37110, "177da472": 37111, "90cbf830": 37112,
    "5423dcb5": 37113, "168a98cc": 37114, "97beb86b": 37115, "af9ea234": 37116, "f42f8cad": 37117, "0965ca0d": 37118, "5092f7f4": 37119, "dae600d6": 37120,
    "f9b284cb": 37121, "355f4e5b": 37122, "7aa370b0": 37123, "ff438e3d": 37124, "562c0007": 37125, "24c469f2": 37126, "85c60ee9": 37127, "a3493965": 37128,
    "4bdf6e62": 37129, "fc74b2db": 37130, "48502d9f": 37131, "8a5366de": 37132, "ffb151d1": 37133, "f2c0956e": 37134, "e5b908d0": 37135, "9f019e4a": 37136,
    "19ba8bfb": 37137, "9f61b599": 37138, "6dcc36d8": 37139, "11cbb10a": 37140, "f24b692d": 37141, "a25a0bbb": 37142, "01fafaf4": 37143, "d5d65b2a": 37144,
    "31fe6784": 37145, "9ffb0e5c": 37146, "9ed44590": 37147, "be9a55d9": 37148, "fbbf070b": 37149, "bfa91767": 37150, "6298688b": 37151, "00fe8dc7": 37152,
    "bcbd6cf8": 37153, "03619e36": 37154, "23f81841": 37155, "37bddb71": 37156, "d7947750": 37157, "2cfbf00a": 37158, "6bd4d4ae": 37159, "a0e2ee17": 37160,
    "6e1663e5": 37161, "1608cc1b": 37162, "4bf30093": 37163, "9f481de8": 37164, "43e33f58": 37165, "a9d68fcc": 37166, "60f20e35": 37167, "7e2a0659": 37168,
    "d4a13220": 37169, "f79daae4": 37170, "13af3c7f": 37171, "a30a5e82": 37172, "d53150e9": 37173, "fd99f139": 37174, "f10704aa": 37175, "7d5a8e12": 37176,
    "06cedef0": 37177, "1c45abdb": 37178, "988471c8": 37179, "19d9b782": 37180, "6a298fd4": 37181, "c59e62ec": 37182, "8e6504f2": 37183, "e1a37ea1": 37184,
    "b6f4f5f2": 37185, "85f27dd4": 37186, "b3457150": 37187, "e2f4d027": 37188, "2d9d8ff0": 37189, "d3282663": 37190, "3eb5bf1a": 37191, "c991ec34": 37192,
    "ea053e9b": 37193, "75fbe1a2": 37194, "ea29bcff": 37195, "0ac42969": 37196, "bcb836a4": 37197, "18fd0a83": 37198, "917a3748": 37199, "8290e1a0": 37200,
    "3399ec99": 37201, "f805d17c": 37202, "04d2558b": 37203, "8f5bb9cb": 37204, "47a0fa3e": 37205, "df32415b": 37206, "e6cc50f8": 37207, "f4bbfcc2": 37208,
    "27a2f270": 37209, "2233e3cb": 37210, "c1ccd7f1": 37211, "0a25bd17": 37212, "1c8755b0": 37213, "e027d3b7": 37214, "8036db4d": 37215, "16525cbe": 37216,
    "4d65c3b2": 37217, "9eae1c19": 37218, "d89c317d": 37219, "c80ac83d": 37220, "505a65c9": 37221, "f3b765a3": 37222, "9d6a20d5": 37223, "e3ac9e14": 37224,
    "c1ce724e": 37225, "a3e6c8f0": 37226, "c28d7c52": 37227, "c09ff57d": 37228, "a4c02986": 37229, "f59e305b": 37230, "28b06d25": 37231, "be4a4956": 37233,
    "72ee341a": 37234, "412ac4c1": 37235, "abd8c767": 37236, "0c3fa071": 37237, "f8cffc33": 37238, "8494e2f0": 37239, "6fc00072": 37240, "66d39f34": 37241,
    "c4b1b149": 37242, "3fe8c5dc": 37243, "fd9d164f": 37244, "d07e65d6": 37245, "64ddbea3": 37246, "6ab6ea84": 37247, "4ed66067": 37248, "fbd207a2": 37249,
    "7b4adf93": 37250, "e678be8d": 37251, "2f77f38c": 37252, "b4cd9bca": 37253, "dfa16cc9": 37254, "bbe26e2a": 37255, "01d5ecc6": 37256, "fba7ee6d": 37257,
    "22d154e5": 37258, "bf303279": 37259, "5343956d": 37260, "987f0699": 37261, "30364b02": 37262, "0021f997": 37263, "3d32a48f": 37264, "0fd0315a": 37265,
    "eba730cf": 37266, "73a2d857": 37267, "3974b383": 37268, "0efbc6cd": 37269, "0b2372aa": 37270, "b1db909b": 37271, "20af4293": 37272, "8f1ea5ea": 37273,
    "193e604f": 37274, "4c6c8250": 37275, "4e8fa05f": 37276, "6b5bd150": 37277, "2e8d4459": 37278, "bf1bf3f9": 37279, "9a9232fc": 37280, "dc96e7b2": 37281,
    "928cfed2": 37282, "3eb31ad3": 37283, "18f40e08": 37284, "c3be7011": 37285, "3fc37cfc": 37286, "93a74705": 37287, "f0a1883a": 37288, "a6f18ecd": 37289,
    "eafbf60d": 37290, "40c78c20": 37291, "eff262a7": 37292, "f30ab3d0": 37293, "2e8c5353": 37294, "4a203982": 37295, "1d5d02fa": 37296, "4f926cec": 37297,
    "181c04a5": 37298, "8210b767": 37299, "4d915193": 37300, "4191dbcc": 37301, "69b8ff04": 37302, "8facb54a": 37303, "bdd4c93d": 37304, "321f177a": 37305,
    "92609b4b": 37306, "ce0442d1": 37307, "b741a6bd": 37308, "274f2dce": 37310, "dbccdf89": 37311, "2637fd8f": 37312, "3d248808": 37313, "4a8f6f16": 37314,
    "5ed7653d": 37315, "a28aa730": 37316, "3e937311": 37317, "2a39145d": 37318, "2f14bd1b": 37319, "b393c295": 37320, "932a6f29": 37321, "16b0ff1d": 37322,
    "cd2a7c2b": 37324, "49f8c651": 37325, "36db46a6": 37326, "32e3b60b": 37327, "175e3916": 37328, "431385bf": 37329, "8bee8229": 37330, "05fe2f43": 37331,
    "b9c2e305": 37332, "0ae76b45": 37333, "b7826e49": 37334, "2b93aa01": 37335, "b1692519": 37336, "7dcfb8a7": 37337, "a8106a72": 37338, "5c0c760c": 37339,
    "82e32c8b": 37340, "5feb46ee": 37341, "b8483dae": 37342, "70cadbe7": 37343, "50831cf1": 37344, "6ab67db8": 37345, "08197cfd": 37346, "722d023a": 37347,
    "12535e9f": 37348, "2230fefd": 37349, "7f68b267": 37350, "7a9f6552": 37351, "6d2b4eac": 37352, "c942d590": 37353, "317cdabe": 37354, "52eb2ed2": 37355,
    "b212f8a1": 37356, "601a1ef5": 37357, "97fe9501": 37359, "720314cb": 37360, "f24ac5a3": 37361, "4bd9327d": 37362, "b9a6d480": 37363, "f8eb74bd": 37364,
    "de709fe2": 37365, "0ddf52f7": 37366, "300da4c6": 37367, "60af43e6": 37368, "aee03a18": 37369, "49ffc220": 37370, "4c9e377c": 37371, "997fed40": 37372,
    "f6e5288e": 37373, "e75c7474": 37374, "e95d40ad": 37375, "50990fb1": 37376, "e4f14bc6": 37377, "8b72b4b8": 37378, "666d5315": 37379, "7ed4d746": 37380,
    "db33b49e": 37381, "0b714ada": 37382, "f1a19900": 37383, "b25b88ca": 37385, "fd99412a": 37386, "4dd82695": 37387, "24ff723e": 37388, "c31720ec": 37389,
    "46f4b139": 37390, "df4c23df": 37391, "83fb5500": 37392, "0b8c6845": 37393, "99c9d097": 37394, "533b29c7": 37395, "c7efec4b": 37396, "947d1c4e": 37397,
    "ae622ec7": 37398, "1b764ebe": 37399, "f5e5cbba": 37400, "ebf5a37d": 37401, "3d1e2073": 37402, "00859965": 37403, "c3d04a6f": 37404, "1780b0b0": 37405,
    "8a8ea0a8": 37406, "b7529cdd": 37407, "5ec64203": 37408, "87321f44": 37409, "91ad759f": 37410, "d6938752": 37411, "4edac846": 37412, "3929339f": 37413,
    "5908413a": 37414, "8517f3c6": 37415, "d7815c93": 37416, "cec9341d": 37417, "51be37df": 37418, "2183e979": 37419, "b75461f1": 37420, "3083da26": 37421,
    "094c6820": 37422, "3a697572": 37423, "98253d99": 37424, "6498573f": 37425, "72c0ca7e": 37426, "59b8d8f0": 37427, "7860d128": 37428, "ed838bc3": 37429,
    "35f2e6d9": 37430, "7fd2ddb8": 37432, "2711f60f": 37433, "44e46d8b": 37434, "356a32e5": 37435, "0908ffd4": 37436, "216d1757": 37437, "a1d3d33d": 37438,
    "c3ef2d35": 37439, "9102110d": 37440, "ce195994": 37441, "1c36317f": 37442, "5a764617": 37443, "e33d4699": 37444, "9e8685f5": 37445, "76e75719": 37446,
    "67a6c6a3": 37447, "05c5264b": 37448, "8138a713": 37449, "a622e591": 37450, "eeb83480": 37451, "927add82": 37452, "1af1f344": 37453, "03be438b": 37454,
    "2f4dc84e": 37455, "79eabbbe": 37456, "405034f4": 37457, "36283f02": 37458, "060cf6fe": 37459, "1e5c9d56": 37460, "ffbe5a6f": 37461, "0e94118a": 37462,
    "f496797b": 37463, "1adaca82": 37464, "24ebedff": 37465, "d560a930": 37466, "66cf8835": 37467, "b0b0a40b": 37468, "1c0e2dd7": 37469, "36637cdf": 37470,
    "4d11e92e": 37471, "5067cb3a": 37472, "4f78a399": 37473, "78a8ebd5": 37474, "967de1fa": 37475, "1735c89e": 37476, "459dd49c": 37477, "f51ae573": 37478,
    "e234c89c": 37479, "fdb12dfb": 37480, "be01f7a6": 37481, "3795e5ff": 37482, "e57cbfcb": 37483, "df53efbb": 37484, "138741d2": 37485, "cd00202f": 37486,
    "0ed83c8d": 37487, "db4e40ad": 37488, "920aac50": 37489, "f7712d73": 37490, "5d0d1a0d": 37491, "cb2f5a54": 37492, "86538f0c": 37493, "e1168c52": 37494,
    "b0204d8c": 37495, "ce27e392": 37496, "a651ee6a": 37497, "f204865c": 37498, "2e83df26": 37499, "384e516c": 37500, "bbb04701": 37501, "5ac759dc": 37502,
    "bec2ec6c": 37503, "26a77461": 37504, "687810da": 37505, "4bf71ef9": 37506, "72c48f18": 37507, "bbcddbfc": 37508, "b316b45b": 37509, "93b930fe": 37510,
    "8e9fefff": 37511, "32e66cfe": 37512, "eac8de36": 37513, "fd1cd9cc": 37514, "69cdc08a": 37515, "e0a1281e": 37516, "ce39efdd": 37517, "953b7d68": 37518,
    "b69470f2": 37519, "c69b55d2": 37520, "8d6e45e0": 37521, "c79ec383": 37522, "bc4b0d4d": 37523, "3560b63c": 37524, "c32a670f": 37525, "ac8ac207": 37526,
    "347a5b5c": 37527, "112769cc": 37528, "fa512884": 37529, "2b42059b": 37530, "361c2b3b": 37531, "af4dd776": 37532, "7066d84d": 37533, "9df27c34": 37534,
    "5be8e6d7": 37535, "1fd484a1": 37536, "86d6819a": 37537, "2b45c70d": 37538, "fb9486d1": 37539, "f2c9aac4": 37540, "8c36fa9d": 37541, "b36b1f1f": 37542,
    "0d114f75": 37543, "64c70d03": 37544, "ed65e03f": 37545, "05d7c9d8": 37546, "4f7bb010": 37547, "51cc0657": 37548, "627f65b8": 37549, "d33b5ec7": 37550,
    "3a12c957": 37551, "6aac195e": 37552, "e0b46b1c": 37553, "fb4f6910": 37554, "fd913a37": 37555, "ffb92992": 37556, "abd5b269": 37557, "d1f43205": 37558,
    "1553bfb4": 37559, "360a9ea5": 37560, "a0fe3dd8": 37561, "f2f8df4e": 37562, "d1f520dd": 37563, "c6c762e7": 37564, "24943c33": 37565, "6a3cf5dc": 37566,
    "315bf7f1": 37567, "080d6697": 37568, "e8b57591": 37569, "c0118658": 37570, "a6cb7e5c": 37571, "8d54a35a": 37572, "8c7ab9fa": 37573, "d079bfde": 37574,
    "bd93dad1": 37575, "7920fbb2": 37576, "5e0d3227": 37577, "05b2c964": 37578, "b9db52b4": 37579, "11294b5b": 37580, "56b112d9": 37581, "6a178caf": 37582,
    "359a0bd5": 37583, "12e92f09": 37584, "4777f319": 37585, "3b8247a0": 37586, "049a2e77": 37587, "e02abaa5": 37588, "b92c44ce": 37589, "ebaf34e5": 37590,
    "08b4b1bb": 37591, "0d8ae6be": 37592, "227ab85e": 37593, "7c91069e": 37594, "79abe0d6": 37595, "4b12f3c2": 37596, "5bb51b6e": 37597, "933433ca": 37598,
    "7818aba3": 37599, "d4b1c86a": 37600, "bf836ced": 37601, "831a67f4": 37602, "1f2c3b1c": 37603, "de00a1a2": 37604, "ca9e0c2f": 37605, "d11c1335": 37606,
    "393e87bb": 37607, "1b27eeec": 37608, "e3c732f6": 37609, "8394a018": 37610, "69aec0c2": 37611, "b963417a": 37612, "3165d4ad": 37613, "9d0851a9": 37614,
    "081a43e3": 37615, "8fadf619": 37616, "d7cf9853": 37617, "75d1cf7c": 37618, "2fa00bb2": 37619, "e8e0a2b0": 37620, "dd952747": 37621, "48ecec72": 37622,
    "0cd03956": 37623, "74b7200b": 37624, "575c6a68": 37625, "0eba8f49": 37626, "740e9006": 37627, "54be88fd": 37628, "1434a753": 37629, "e3dd1d3b": 37630,
    "d9d5344a": 37631, "9f4d6ba1": 37632, "6423cff7": 37633, "be2d89a5": 37634, "245630af": 37635, "2fad0ae5": 37636, "43f10c47": 37637, "9921a8a9": 37638,
    "9a140e8d": 37639, "bdde1674": 37640, "d9b25bfe": 37641, "fe2de475": 37642, "169a48b8": 37643, "4e0bf0d7": 37644, "27f71f27": 37645, "798d300c": 37646,
    "26283f0e": 37647, "ba934afa": 37648, "5ef05d9f": 37649, "012d01c2": 37650, "05e977cd": 37651, "8a88d224": 37652, "f2c3035f": 37653, "ddac22c9": 37654,
    "0d364d5b": 37655, "9e6d1986": 37656, "c90f6835": 37657, "9a131d90": 37658, "535c30c4": 37659, "ef042ba2": 37660, "a3f03035": 37661, "915760b9": 37662,
    "3c4f76db": 37663, "9f162456": 37664, "747dc7c9": 37665, "e065f01c": 37666, "625bc0ac": 37667, "d08024c5": 37668, "8488193b": 37669, "ea0409ca": 37671,
    "8708dcc1": 37672, "77aa586c": 37673, "b4eab800": 37674, "395ef8b9": 37675, "3c5c46e8": 37676, "ad163a75": 37677, "a0b7cb84": 37678, "fca29efa": 37679,
    "ef302746": 37680, "a1926cca": 37681, "1bbb39c3": 37682, "34d7d54b": 37683, "ee9bd71e": 37684, "84a888a3": 37685, "66a54fa3": 37686, "81c2a940": 37687,
    "a3d92be5": 37688, "fcec4425": 37690, "f89d3746": 37691, "299b743e": 37692, "975b7e1a": 37693, "70df655d": 37694, "31d9c70e": 37695, "b70f1ac1": 37696,
    "44bcb8ee": 37697, "bb4743a3": 37698, "ceb78f2b": 37699, "717bdc04": 37700, "bc226ce7": 37701, "bd6cc7fb": 37702, "8d29831e": 37703, "a88ab5ee": 37704,
    "0e6fffb9": 37705, "db8c3533": 37706, "97b5f9af": 37707, "cba9d2c5": 37708, "e9069f66": 37710, "6fd18e0a": 37711, "e1dbb66a": 37712, "541f637b": 37713,
    "4739509b": 37714, "46ead759": 37715, "b048cac1": 37716, "fca9c41f": 37717, "204120da": 37718, "31014ed8": 37719, "35621edb": 37720, "3c21df11": 37721,
    "260659cf": 37723, "ad668c53": 37724, "454ab75b": 37725, "1033047a": 37726, "b7fec163": 37727, "b9288c66": 37728, "f54a9eb0": 37729, "467ac289": 37730,
    "7eb6a392": 37731, "feb40075": 37732, "a09e9ed6": 37733, "55e87d35": 37734, "df46519e": 37735, "5875de65": 37736, "9b3788bf": 37737, "d3db3ce6": 37738,
    "6ccc9b97": 37739, "778d5a06": 37740, "7596981c": 37741, "3fe96ecd": 37742, "5011be80": 37743, "d6646026": 37744, "5e7b0337": 37745, "e66afc7d": 37746,
    "3eae32e0": 37747, "da49adbc": 37748, "0ebd369b": 37749, "7597b4c2": 37750, "cbfa2081": 37751, "8ebd0d5b": 37752, "029cd375": 37753, "d21c6a7d": 37754,
    "72025ad3": 37755, "4a51fba0": 37756, "4a4c3aae": 37757, "886f63d1": 37758, "57d0a26f": 37759, "9cb23958": 37760, "9046ee88": 37761, "21d2b798": 37762,
    "95a905ac": 37763, "6b64697b": 37764, "3abf0da1": 37765, "196096e4": 37766, "e0de39c0": 37767, "c795e8f9": 37768, "f45ce8d2": 37769, "d1c8e97a": 37770,
    "81ffd97e": 37771, "a2d14380": 37772, "5e106e48": 37773, "212dacd1": 37774, "dafeb8e3": 37775, "a4786d2b": 37776, "28dab534": 37777, "998716b8": 37778,
    "196f28d6": 37779, "d2579ba4": 37780, "d46ce503": 37781, "bedcac20": 37782, "485d9f7c": 37783, "6f011301": 37784, "8b46f5b4": 37785, "cffd5cd0": 37786,
    "7f2cd77b": 37787, "c52e5a3c": 37788, "a1ef7f08": 37789, "9956baa6": 37790, "751d1641": 37791, "b33fd6e8": 37792, "48b9cd8d": 37793, "245de6ab": 37794,
    "4cb1ec09": 37795, "9cc1ccd4": 37797, "39925bed": 37798, "a9d838ef": 37799, "a737dbbd": 37800, "aa75411d": 37801, "1393a863": 37802, "453a16ba": 37803,
    "fd03f6fb": 37804, "88b237e4": 37805, "0d040373": 37806, "4127be13": 37807, "a201c84a": 37808, "d768c656": 37809, "345e74f4": 37810, "6e1c3988": 37811,
    "4c46cade": 37812, "a6031e7e": 37813, "0d047bf3": 37814, "fa45257c": 37815, "72fdb94a": 37816, "868523cf": 37817, "83c4aacd": 37818, "7250d783": 37819,
    "d645cd26": 37820, "976c7d2c": 37821, "16382d6d": 37822, "c765bb7d": 37824, "069ea656": 37825, "a6be4250": 37826, "d64ee57e": 37827, "bf0b32b6": 37828,
    "aa1bb843": 37829, "d8da9ef6": 37830, "616336fd": 37831, "baf10aea": 37832, "150e006e": 37833, "30b0ced3": 37834, "95cee296": 37835, "19aa5e93": 37836,
    "7a38f266": 37837, "09969cdf": 37838, "be9797ab": 37839, "176b8089": 37840, "7315c7cc": 37841, "ccc88d8c": 37842, "3eafd35b": 37843, "d90762ea": 37845,
    "c799e66e": 37846, "9e3a3fad": 37847, "c27a7dbf": 37848, "6cec718f": 37849, "c27f5ecf": 37850, "c840a894": 37851, "98be1cf2": 37852, "0212e771": 37853,
    "79e9234c": 37854, "4727ede5": 37855, "3997555c": 37856, "fee769a5": 37857, "896474d5": 37858, "62540c1a": 37859, "2185fafb": 37860, "8575e12f": 37861,
    "bb0ae904": 37862, "0bed72a8": 37863, "585293f1": 37864, "bc68e972": 37865, "59a70a45": 37866, "f16467ef": 37867, "19473e3a": 37868, "8664d08f": 37869,
    "85ed19d3": 37870, "6f2a5ae8": 37871, "81cf32af": 37872, "682e1640": 37873, "fdc58383": 37874, "548de88e": 37875, "c0dd9dec": 37876, "55875e1a": 37877,
    "7f639866": 37878, "dc650612": 37879, "d85696fd": 37880, "4fa6af7b": 37881, "59953af3": 37882, "f69efc77": 37883, "1358057a": 37884, "d633a8a7": 37885,
    "c00b9938": 37886, "47fc58bc": 37887, "b5401820": 37888, "9465fce7": 37889, "33a04baf": 37890, "afed1058": 37891, "a7457fd3": 37892, "b2133217": 37893,
    "656b20a0": 37894, "3d57b48d": 37895, "9f75567e": 37896, "22b74440": 37897, "4e4417dd": 37898, "b86b13de": 37899, "aeb5816f": 37900, "826623b3": 37901,
    "ae04c4b0": 37902, "366f55c6": 37903, "2f5dd0f5": 37904, "14a731f4": 37905, "40471ef3": 37906, "786350c5": 37907, "0f8538e5": 37908, "7d030364": 37909,
    "864ed244": 37910, "986a2c78": 37911, "15e3e28d": 37912, "054784a1": 37913, "3535b13c": 37914, "7b1acf0c": 37915, "40de9833": 37916, "2a9ec4a8": 37917,
    "43b02f0a": 37918, "7bb12952": 37919, "94f12401": 37920, "30eca96c": 37921, "149c018e": 37922, "f5d08330": 37923, "4d69debe": 37924, "d72acf2d": 37925,
    "28f4bfa1": 37926, "7b43ea7d": 37927, "b960e6eb": 37928, "3674ac33": 37930, "8072c1bb": 37931, "91452b8b": 37932, "74a7bd65": 37933, "b6af94ed": 37934,
    "5a9b574b": 37935, "5de907db": 37936, "cb3aab87": 37937, "b37a909e": 37938, "e1c07220": 37939, "e4970968": 37940, "afc2dcf7": 37941, "11e9f635": 37942,
    "ecab6efe": 37943, "1aa4484d": 37944, "c8a7be91": 37945, "5f1aa2a2": 37946, "c278373a": 37947, "bd98a11b": 37948, "e0158d36": 37949, "862e3604": 37950,
    "7f902fa4": 37951, "81cc6cd8": 37952, "a3c5e36f": 37953, "5f23e646": 37954, "4bf59ae9": 37955, "03c0a8f2": 37956, "7991d819": 37957, "7dd1b9f6": 37958,
    "40cf1128": 37959, "ecb07872": 37960, "06eb2183": 37961, "e3102b0e": 37962, "27fe5684": 37963, "c6c727b6": 37964, "2fdf4f2b": 37965, "1791e9ce": 37966,
    "ad69cd31": 37967, "76f3f1c4": 37968, "a04fb9cf": 37969, "30e8f4ab": 37970, "fdf4cd2f": 37971, "42794fec": 37972, "57c682ca": 37973, "1ce2be21": 37974,
    "8eabc516": 37975, "bf99f3e0": 37976, "788df875": 37977, "db36226e": 37978, "c36da9c9": 37979, "a5c8b411": 37980, "87e3d8ce": 37981, "85f5111e": 37982,
    "edf6cb34": 37983, "abd1a0bb": 37984, "67a73c0d": 37985, "60b1b93f": 37986, "c4e439fe": 37987, "290557fd": 37988, "6faff9cb": 37989, "b0c60cac": 37990,
    "4333598d": 37991, "94c23785": 37992, "171c0efc": 37993, "d1382217": 37994, "d6b70c68": 37995, "9fb1fc5b": 37996, "65c0ea56": 37997, "1439b1ae": 37998,
    "391ea133": 37999, "ed307d41": 38000, "60da52eb": 38001, "04cf112a": 38002, "41d287a6": 38003, "800bf93c": 38004, "69b0c1eb": 38005, "83c75719": 38006,
    "843df3d4": 38007, "1eb0a90a": 38008, "d470fd7a": 38009, "cab13841": 38010, "bbbfa8d3": 38011, "7867efdf": 38012, "6fbafc82": 38013, "a7499722": 38014,
    "44eae475": 38015, "1322fc7f": 38016, "59f1b69b": 38017, "7aa9fc62": 38018, "3e33ea78": 38019, "6dee8149": 38020, "e5b21c4d": 38021, "e7d05c7c": 38022,
    "aa43bca1": 38023, "2c830925": 38024, "5b40549a": 38025, "7accad1f": 38026, "4fa8d5b4": 38027, "20fdbb2d": 38028, "1092cbd3": 38029, "6d6baded": 38030,
    "657a3d46": 38031, "10e5d326": 38032, "b521823a": 38033, "ff0504e0": 38034, "482ba9f7": 38035, "94adf52b": 38036, "9753da7a": 38037, "fb7fea24": 38038,
    "f24c21c1": 38039, "402b3aad": 38040, "fe5af0c8": 38041, "db4b9b76": 38043, "89a38368": 38044, "c66b800c": 38045, "6a7c01bf": 38046, "e292d70d": 38047,
    "d002f805": 38048, "17ed7b00": 38049, "1003a47d": 38050, "2d7a340b": 38051, "df84c8ab": 38052, "481eed46": 38053, "78b2499a": 38054, "8b674e80": 38055,
    "ef42688c": 38056, "9f472759": 38057, "42aa1daf": 38058, "0090c5a9": 38059, "52f17261": 38060, "083236ce": 38061, "2fdc7f9b": 38062, "1cd80915": 38063,
    "689b3a7d": 38064, "2a4df7c8": 38065, "780e2322": 38066, "9657e59a": 38067, "c22697d8": 38068, "a5907fa6": 38069, "8aaaf2ed": 38070, "f42a1226": 38071,
    "03a3be8d": 38072, "031a39b6": 38073, "04251a61": 38074, "6dea2e6c": 38075, "8f012811": 38076, "9ca4d4b6": 38077, "d39b64f5": 38078, "87465bbb": 38079,
    "951ce14f": 38080, "2cf6c45d": 38081, "207b2f4a": 38082, "0c1468c5": 38083, "a4994442": 38084, "cd11fdaf": 38085, "4bddaf0e": 38086, "107ccf7e": 38087,
    "32f3ea95": 38088, "d28b2628": 38089, "44ae902e": 38090, "fa346676": 38091, "05689880": 38092, "5929de6f": 38094, "b7d5e13c": 38095, "3e47facf": 38096,
    "3cae8232": 38097, "bb210fe0": 38098, "fd225100": 38099, "300eec75": 38100, "a385f3ea": 38101, "cc49b780": 38102, "c3953a47": 38103, "d820f688": 38104,
    "38874f49": 38105, "de195961": 38106, "3fc6f405": 38107, "72aece3d": 38109, "acfe0c1d": 38110, "7a1472f0": 38111, "0b200638": 38112, "7a09a0d8": 38113,
    "8460cb5b": 38114, "9c5506c4": 38115, "9b040d1f": 38117, "8b739093": 38118, "5bed4e8a": 38119, "aa3e29d1": 38120, "5b81c99e": 38121, "fa1689e3": 38122,
    "8dbe988a": 38123, "90705e02": 38124, "e3bdca6e": 38125, "3bf86954": 38126, "6a8d7261": 38127, "c55bc584": 38128, "2ad3978f": 38129, "435f564b": 38130,
    "76ca7826": 38131, "e4fd9a98": 38132, "8c2e0927": 38133, "3a823ecb": 38134, "c46317ef": 38135, "01e15afd": 38136, "a7b016f3": 38137, "fa2e3ae3": 38138,
    "c63d64a4": 38139, "0b45c35a": 38140, "60bdeb89": 38141, "38d346ea": 38142, "b56eb05d": 38143, "4fdeef4a": 38144, "fe07cb22": 38145, "6fac002a": 38146,
    "3871c3fd": 38147, "3077f204": 38148, "16c8c41d": 38149, "d103f925": 38150, "7b2d42ac": 38151, "1b3f2d49": 38152, "6236a101": 38153, "ce5a9738": 38154,
    "df80cf0b": 38155, "1b05fcbd": 38156, "eaa22d4a": 38157, "6ededa08": 38158, "5e31cbb3": 38159, "5b3127f0": 38160, "993e4e38": 38161, "7a0edb2f": 38162,
    "b3d05ccc": 38163, "bf553bc0": 38164, "5e57377f": 38165, "d9a6f53b": 38166, "8a8a0dfa": 38167, "1a4cfa7d": 38168, "ff4feaa2": 38169, "7a7d8e4b": 38170,
    "33d6475b": 38171, "f3784cf5": 38172, "fe54fbdc": 38173, "017248ad": 38174, "15e4f276": 38175, "aecb547b": 38176, "ac54a86e": 38177, "f96cd864": 38178,
    "432d9313": 38179, "afd4b8b8": 38180, "1a22e963": 38181, "c77e25ac": 38182, "46a6c9c0": 38183, "18fc71ec": 38184, "c422b4d6": 38185, "ffe3bc46": 38186,
    "3521867d": 38187, "15c02c6a": 38188, "c9b59b29": 38189, "6a835ffc": 38190, "fa7234d9": 38191, "c5789858": 38192, "68a142fe": 38193, "2885432c": 38194,
    "12c5654f": 38195, "ecc0a1cd": 38196, "3235da37": 38197, "d56d3b2e": 38198, "99944b31": 38199, "d0e2653f": 38200, "30f0c724": 38201, "191d108c": 38202,
    "d209892e": 38203, "8ff0951f": 38204, "c4c4f941": 38205, "e729e1ad": 38206, "e5129ca8": 38207, "0d9485f4": 38208, "2e235334": 38209, "fe304863": 38210,
    "f3e4e0b5": 38211, "eb800cd7": 38212, "fe730342": 38213, "d2b47a89": 38214, "97ef5383": 38215, "f297de17": 38216, "2e844d45": 38217, "0a162c2a": 38218,
    "07e21925": 38219, "f792f6a3": 38220, "b8f2dd98": 38221, "23912bb1": 38222, "2897e75d": 38223, "974c4bf1": 38224, "b6fc7a79": 38225, "3b497e9b": 38226,
    "d44f87e5": 38227, "bb07a2c3": 38228, "e3717638": 38229, "e975f92a": 38230, "5a7024b1": 38231, "2bbbd581": 38232, "656dbd6c": 38233, "318e0bdb": 38234,
    "2d388dbc": 38235, "5df09af0": 38236, "36cedf4b": 38237, "0e0fd382": 38238, "461782f2": 38239, "7b160a51": 38240, "a52fa77e": 38241, "48cc52fb": 38242,
    "0a834218": 38243, "2a53ee30": 38244, "8bad85db": 38245, "05075933": 38246, "782d7f94": 38247, "1e6435f5": 38248, "fc3b2569": 38249, "b66f6844": 38250,
    "cdf0ada9": 38251, "ae7667ef": 38252, "f223caaf": 38253, "a79a40de": 38254, "b579a4b1": 38255, "3c911810": 38256, "ffdb9264": 38257, "41823f3e": 38258,
    "ec60ffe2": 38259, "39bf6f31": 38260, "07f52dba": 38261, "e9ceed9f": 38262, "05b5d41c": 38263, "121d3a77": 38264, "5a21f50b": 38265, "bd523f9b": 38267,
    "a476198a": 38268, "6b18c096": 38269, "13694ba4": 38270, "334a85dd": 38271, "cd50d877": 38272, "8b52b732": 38273, "bf05f612": 38274, "d8abce37": 38275,
    "d0cf33cf": 38276, "56b15ada": 38277, "953a3d4a": 38278, "68b51ec5": 38279, "0c7ce576": 38280, "6985bc0e": 38281, "544eef70": 38282, "d19eaacc": 38283,
    "46740dd7": 38284, "b9517955": 38285, "9783433c": 38286, "9a87afb9": 38287, "4506b41d": 38288, "7b5f8b7d": 38289, "4c1eb48e": 38290, "0f095e7f": 38291,
    "9e4749d6": 38292, "3021eeff": 38293, "4b4f641b": 38294, "a8194c68": 38295, "7e964750": 38296, "b91441d2": 38297, "becfc09d": 38298, "69c9f1d3": 38299,
    "f0fcfc1b": 38300, "67be458d": 38301, "c5ba548d": 38302, "7f41aeaf": 38303, "6c9a8f97": 38304, "31a466ac": 38305, "c7bee1ab": 38306, "18d527eb": 38307,
    "02b9475a": 38308, "4e03b9a5": 38309, "a52d85ad": 38310, "c3b92e54": 38311, "d3271f46": 38313, "48e96184": 38314, "2a52c9dc": 38315, "baa0a09d": 38316,
    "948d5980": 38317, "323bcc06": 38318, "49618e89": 38319, "cff25fb7": 38320, "e88c399a": 38321, "d29a4dc2": 38322, "4fef6c84": 38323, "c9798f87": 38324,
    "720a6927": 38325, "b8ee900a": 38326, "2a7238a5": 38328, "56a222d3": 38329, "a9bb82cf": 38330, "a7c094c6": 38331, "3a6c3e35": 38332, "2086a4c7": 38333,
    "6ebbe37c": 38334, "b930ad49": 38335, "249f7b84": 38336, "c08e54fe": 38337, "57c4961b": 38338, "0188f630": 38339, "c0be8632": 38340, "358346d5": 38341,
    "4241399c": 38342, "889ab689": 38343, "fbe37e85": 38344, "fa029aff": 38345, "123b3771": 38346, "d1cb6918": 38347, "d8e14967": 38348, "177b682e": 38349,
    "29e9078e": 38350, "89da3e13": 38351, "2a1d02b6": 38352, "c83f5088": 38353, "203c8e02": 38354, "6ac3b8ac": 38355, "8a6acc96": 38356, "9c4453bc": 38357,
    "5bb0a270": 38358, "34b3e8a9": 38359, "c33f6dda": 38360, "aa5ca95f": 38361, "69efe80a": 38362, "cc2613d3": 38363, "fd75f0da": 38364, "77299b29": 38365,
    "db737db1": 38366, "6b1548da": 38367, "0db046be": 38368, "97e408bd": 38369, "98c2f360": 38370, "1c474bf4": 38371, "0255b733": 38372, "5d740a24": 38373,
    "10f15b11": 38374, "45a3919d": 38375, "9b0b2f80": 38376, "68b8eb9c": 38377, "aff26501": 38378, "1c7e3160": 38379, "695d5b83": 38380, "621c798d": 38382,
    "1e605910": 38383, "2a58c0a5": 38384, "318e8993": 38386, "08cbb3f5": 38387, "4a94b3d9": 38388, "b857cd0d": 38389, "e8a40195": 38390, "b1ca6549": 38391,
    "6979c058": 38392, "3d6c8d3d": 38393, "1fa68e8a": 38394, "7ba0e882": 38395, "728423ce": 38396, "fab73a9b": 38397, "be0366cb": 38398, "6fda82f3": 38399,
    "d8274837": 38400, "75f95205": 38401, "ee2fb123": 38402, "ac82d4e5": 38403, "e73ebf7d": 38404, "67a816a5": 38405, "d18200b6": 38406, "52d74bfd": 38407,
    "93b69fdb": 38408, "2f836c1d": 38409, "58f00476": 38410, "bd4256f7": 38411, "c758f7e2": 38412, "1202cb33": 38413, "1ebb9869": 38414, "88d78657": 38415,
    "b0f9c685": 38416, "b2f773aa": 38417, "34ffbf18": 38418, "7a47eeed": 38419, "eccbffd2": 38420, "47015a4b": 38421, "02c86a6c": 38422, "e08c8d9c": 38423,
    "39e257ee": 38424, "1394ffe6": 38425, "69e4ad42": 38426, "98e309cc": 38427, "bc3bd88e": 38428, "2519a7ff": 38429, "50489a9d": 38430, "5e643361": 38431,
    "15e74019": 38432, "6c052a43": 38433, "e29a9e15": 38434, "51e345c4": 38435, "0b6d1b2a": 38436, "79c6d771": 38437, "0b7eca0c": 38438, "3e3fed13": 38439,
    "0fdd0d00": 38440, "3d21722f": 38441, "1f148778": 38442, "9481da1a": 38443, "e7153bb7": 38444, "2c5c42a6": 38445, "f094ea64": 38447, "b4ae4046": 38448,
    "86fe9207": 38449, "dd706a6d": 38450, "a1a15542": 38451, "93a3728c": 38452, "9a3d6f27": 38453, "d52c701a": 38454, "2c2640e2": 38455, "6924a8b4": 38456,
    "8c03429f": 38457, "c2f48efc": 38458, "ce8ca82b": 38459, "c4c3cb3b": 38460, "5c9e60e7": 38461, "10230efb": 38462, "831fc8f7": 38463, "44c32f71": 38464,
    "f7f64994": 38465, "161b6557": 38466, "0a782913": 38467, "763df492": 38468, "4c60a124": 38469, "74b5bdb3": 38470, "397fbc06": 38471, "1306db94": 38472,
    "3ef48afb": 38473, "1b13bf1c": 38474, "4054e97a": 38475, "8d2a0a46": 38476, "8d5480a6": 38477, "36ccd658": 38478, "e7f73ced": 38479, "cc7112e5": 38480,
    "9035aade": 38481, "0de426ed": 38482, "9e18fd7e": 38483, "0739d68e": 38484, "88b3927e": 38485, "0f229683": 38486, "79c826f5": 38487, "db405fb3": 38488,
    "03110f93": 38489, "4fdee7fd": 38490, "dade1a96": 38491, "c955824d": 38492, "05e5ba89": 38493, "7acfcf37": 38494, "7fd3201a": 38495, "6f064484": 38496,
    "a03189eb": 38497, "e48879fe": 38498, "049f03af": 38499, "af58fbb0": 38500, "b7ed4d42": 38501, "64fbf986": 38502, "df0e5a8f": 38503, "87d6bc01": 38504,
    "9d04f816": 38505, "326e41be": 38506, "f7ab0471": 38507, "434a6408": 38508, "96f8b7f5": 38509, "f342338e": 38510, "bf732382": 38511, "b82063f4": 38512,
    "0aa6708f": 38513, "bd78b78c": 38514, "6133f74b": 38515, "8ea14aa4": 38516, "ff2e72b0": 38517, "1b48effc": 38518, "5f2bb962": 38519, "583bccfb": 38520,
    "0438b198": 38521, "fa1f2b3d": 38522, "98bbfafe": 38523, "1dc9f49c": 38524, "c1588b53": 38525, "ab5bd819": 38526, "59e517a8": 38527, "f62d31ca": 38528,
    "bba0704c": 38529, "ae6fe3a9": 38530, "321dc31c": 38531, "c7275e73": 38532, "4eadf8b3": 38533, "7158a336": 38534, "febc860d": 38535, "3bec51bc": 38536,
    "1c6b16f6": 38537, "a484ea94": 38538, "1c2af4c7": 38539, "e2584ad3": 38540, "fc4afe51": 38541, "a907d3b4": 38542, "7184e0de": 38543, "3b6258b8": 38544,
    "a7b0ea0e": 38545, "8720ffa5": 38546, "2ffd78a4": 38547, "197b49cc": 38548, "410cb9c7": 38549, "8ec69c7d": 38550, "6c94a754": 38551, "6bc2e0bd": 38552,
    "7d20b2f5": 38553, "11b70fc3": 38554, "f38396ba": 38555, "890b6abc": 38556, "d964b441": 38557, "a3b21502": 38558, "98c31e80": 38559, "e6361a0e": 38560,
    "c31ef159": 38561, "76e80844": 38562, "a38d806f": 38563, "c49785ba": 38564, "1f33239e": 38565, "ec5e7815": 38566, "f8d1a3b9": 38567, "1d075dd0": 38568,
    "5c0f6ea5": 38569, "cf271d39": 38571, "bb73fa13": 38572, "1323e230": 38573, "546ebd29": 38574, "834ab909": 38575, "f8d73c41": 38576, "f4fba2e3": 38577,
    "a0a40ff6": 38578, "1c60762a": 38579, "e91b668f": 38580, "2f60b80d": 38581, "8439c595": 38582, "40a2f426": 38583, "12064d0a": 38584, "2cfcb0ce": 38585,
    "60103cd6": 38586, "8a4bceaf": 38587, "7eee7eb1": 38588, "66e590cc": 38589, "3de7c8c8": 38590, "55cc63e3": 38592, "00cc08d4": 38593, "c73ebea6": 38594,
    "44d5e0e8": 38595, "c9b4dd00": 38596, "4693681c": 38597, "a366a7af": 38598, "d29d76f4": 38599, "c84efe0b": 38600, "c925cb13": 38601, "e1be9701": 38602,
    "c84eca5a": 38603, "fcd84d84": 38604, "dbe9a293": 38605, "643fc7ae": 38606, "83eb88b8": 38607, "ab9a6a6f": 38608, "3c2f4a03": 38609, "56f960af": 38610,
    "a7661411": 38611, "6c227ab8": 38612, "fd2ff2ea": 38613, "de267bb7": 38614, "f16fc3bd": 38615, "33c0ce27": 38616, "3e0061ad": 38617, "cc4382f0": 38618,
    "66de53a7": 38619, "fc572854": 38620, "eb3d25b2": 38621, "2eab1263": 38622, "54f5763f": 38623, "401578d1": 38624, "72987fe5": 38625, "f4003487": 38626,
    "153c61b9": 38627, "346fb3b2": 38628, "ecaa3653": 38629, "b7540add": 38630, "0e6ce3bd": 38631, "f804c532": 38632, "ec467cd7": 38633, "553ddbd7": 38634,
    "7faefe9a": 38635, "aa09cee0": 38636, "6a0f529b": 38637, "825467cf": 38638, "28a2be0e": 38639, "ab5e6a83": 38640, "35655cec": 38641, "55d7ae9f": 38642,
    "6b5a1d8d": 38643, "0a1af99d": 38644, "0901a808": 38645, "365dd7ce": 38646, "96ab1f4d": 38647, "8ad0ee52": 38648, "b095afd2": 38649, "f227ab69": 38650,
    "a90f98ab": 38651, "a6fa5822": 38652, "3a86b418": 38653, "7f2264c9": 38654, "6e7c178d": 38655, "eab778d1": 38656, "efd7da28": 38657, "4af5f937": 38658,
    "9283477b": 38659, "9be7a3c6": 38661, "77635e0a": 38662, "dfe4bda0": 38663, "018ab40c": 38664, "c1a87369": 38665, "d60ae6dd": 38666, "a36f4ba9": 38667,
    "a73c3c47": 38668, "5c2a37ef": 38669, "0ff06c0f": 38670, "410522a6": 38671, "19c53771": 38672, "285a9aa8": 38673, "2e2d532f": 38674, "1a807a40": 38675,
    "cd5fb21f": 38676, "11e94bae": 38677, "9d3cfe1a": 38678, "92bb4432": 38679, "b6c27b0b": 38680, "eb963875": 38681, "ed49de7a": 38682, "1c3f5115": 38683,
    "215f6d62": 38684, "d26bea52": 38685, "13eb6716": 38686, "beed6269": 38687, "673d5377": 38688, "bb6e7c6b": 38689, "055a3d46": 38690, "da971046": 38691,
    "2759b47e": 38692, "50a8c346": 38693, "244033ab": 38694, "7f6a18a7": 38695, "68b7faf0": 38696, "196f7eee": 38697, "378b4304": 38698, "f3a96c2e": 38699,
    "a6b2a000": 38700, "1f6fa58d": 38701, "dafce208": 38702, "2c67521e": 38703, "a9d23e05": 38704, "873d54b7": 38705, "1422f530": 38706, "f876b230": 38707,
    "77149b9e": 38708, "dcea8240": 38709, "6ce76b08": 38710, "1e9ced40": 38711, "3a1a962c": 38712, "d8d7940f": 38713, "3f2ed845": 38714, "13f42d2e": 38715,
    "7d450a18": 38716, "7a7ebf21": 38717, "1439949b": 38718, "5bd1061a": 38719, "aa233ec9": 38720, "f0ba3d54": 38721, "0498ceb5": 38722, "4c872daa": 38723,
    "853a9f52": 38724, "657281a7": 38725, "f9cf00b1": 38726, "f294a3f0": 38727, "8503827c": 38728, "471145cd": 38729, "66c337bb": 38730, "9aa419e0": 38731,
    "a9c06085": 38732, "b4fb0af3": 38733, "625cf0a3": 38734, "8b9f867b": 38735, "60ce439b": 38736, "5b329c13": 38737, "9e15daf7": 38739, "53b8da4c": 38740,
    "8b3fe107": 38741, "317c549a": 38742, "3d9b60db": 38744, "23b854ce": 38745, "de40ecd6": 38746, "485986a9": 38747, "3106069e": 38748, "6724d80b": 38749,
    "864b04ea": 38750, "edb127c7": 38751, "351f55e8": 38752, "4331140f": 38753, "7b688f1c": 38754, "5d12d6c9": 38755, "3f10de5f": 38756, "4aee959e": 38757,
    "27df1fde": 38758, "c3462ab3": 38759, "5eb113c9": 38760, "f1e7960f": 38761, "809c8433": 38762, "475c4f20": 38763, "d7d3138d": 38764, "09a925f3": 38765,
    "e0ecb732": 38766, "1a3a5ca2": 38767, "2e0696d3": 38768, "06169c7d": 38769, "bacbf392": 38770, "2ea190da": 38771, "bf783a78": 38772, "21478acc": 38773,
    "ae6b0ac2": 38774, "e070032f": 38775, "28e1aefa": 38776, "f703b2ee": 38777, "bebfabeb": 38778, "dc9e272c": 38779, "f426d7c9": 38780, "b7440fa6": 38781,
    "e1796865": 38782, "a1b0f633": 38783, "63567ede": 38784, "ca2b337d": 38785, "035d1290": 38786, "ebcda2ee": 38787, "14328e47": 38788, "c8e73612": 38789,
    "7d56f753": 38790, "ad2d74d7": 38791, "a4c5e7d8": 38792, "002baa31": 38793, "6814ce5b": 38794, "b1778774": 38795, "edcbebc4": 38797, "faa74e20": 38798,
    "8bb2607d": 38799, "6593d8a3": 38800, "633c5fd5": 38801, "cc724764": 38802, "8c821c68": 38803, "bed384dc": 38804, "b2e36bfd": 38805, "00f311b7": 38806,
    "749fd68c": 38807, "69337e05": 38808, "f6714d5a": 38809, "402e718a": 38810, "de35a545": 38811, "b5ea8ca3": 38812, "aad2c1fe": 38813, "b863f2a1": 38814,
    "08cca913": 38815, "5550b1fd": 38816, "2048b159": 38817, "c1800e38": 38818, "4c3b568d": 38819, "7860b3ef": 38820, "9b5ca7c0": 38821, "f155b243": 38822,
    "c3a94b79": 38823, "a215d5e9": 38824, "96ceaeb1": 38825, "0ee5db89": 38826, "c139ef96": 38827, "faf57de4": 38828, "eefefb8a": 38829, "c4b4802e": 38830,
    "9130f8da": 38831, "bb3fa28a": 38832, "fe6c60b6": 38833, "38807f96": 38834, "754f5bec": 38835, "49c78508": 38836, "3da5a9c3": 38837, "9b39dcb9": 38838,
    "4c399de2": 38839, "8a7ad5f0": 38840, "57e9fde4": 38841, "550f5f81": 38842, "3a9a47a9": 38843, "f2a1ae91": 38844, "45e18df6": 38845, "98130b38": 38846,
    "25bba2e0": 38847, "ddd2e924": 38848, "a1501cf4": 38849, "3a9b1d1d": 38850, "89be33ac": 38851, "f99bb363": 38852, "37646d7c": 38853, "b757baf2": 38854,
    "63d880a3": 38855, "73a9ec8c": 38856, "ff60d941": 38857, "289a29a0": 38858, "53222b53": 38859, "8ee34db0": 38860, "60223c2c": 38861, "32a6fefc": 38862,
    "be7e7a0d": 38863, "520dae9b": 38864, "a4e2ce1d": 38865, "de3e264d": 38866, "e13a9cf9": 38867, "45bebb8b": 38868, "42b4ad05": 38869, "3fe5ba0d": 38870,
    "7b492166": 38871, "9543f401": 38872, "bbd0ad56": 38873, "7f4ed6dd": 38874, "fbda7de6": 38875, "e412676f": 38876, "58426d31": 38877, "c1ced1fb": 38878,
    "11d95f13": 38879, "3503bc38": 38880, "9b75cbf4": 38881, "5fc13f10": 38882, "bb957b98": 38883, "f5ff001a": 38884, "88ee6cce": 38885, "06461017": 38886,
    "fe8b99b4": 38887, "5c981f81": 38888, "d56a7464": 38889, "ad84bf9e": 38890, "8da56748": 38891, "401054de": 38892, "334c6bce": 38893, "d983859e": 38894,
    "7a9758d4": 38895, "36f62df8": 38896, "ea3e57b1": 38897, "c4dd971e": 38898, "fc8e37d9": 38899, "b9130baa": 38900, "2c0b34c1": 38901, "4083199f": 38902,
    "306f3da8": 38903, "b13838c5": 38904, "c52f4006": 38905, "bd90e9e5": 38906, "8977916a": 38907, "580c6c7c": 38908, "f883b876": 38909, "806aad05": 38910,
    "3c0c54bb": 38911, "ff0548de": 38912, "047afa76": 38913, "ee1eb7be": 38914, "f346feab": 38915, "ec9fc688": 38916, "2a79b4ba": 38917, "939cc8fc": 38918,
    "5e0592a6": 38919, "1c3e2ee3": 38920, "53a904eb": 38921, "c80e3f40": 38922, "588eb7ef": 38923, "218d6bee": 38924, "4e4fc465": 38925, "4116b896": 38926,
    "6293b3d7": 38927, "156ae74f": 38928, "19da2755": 38929, "fe556a8d": 38930, "a10bf70e": 38931, "23bb7e95": 38932, "18e767ce": 38933, "2f1dc47c": 38934,
    "5c1ec46e": 38935, "9785646b": 38936, "dea32132": 38937, "03285808": 38938, "f997a559": 38939, "ad2ca533": 38940, "1d22247f": 38941, "484d9f17": 38942,
    "99e46891": 38943, "f626f5a9": 38944, "f445b9c3": 38945, "c5946bcf": 38946, "788c8683": 38947, "a7a48c64": 38948, "8a8bb59a": 38949, "644f1a1e": 38950,
    "62ac7427": 38951, "48ae5ee7": 38952, "550dc185": 38953, "98f0d0d8": 38954, "be69fb0b": 38955, "449687c0": 38956, "bfc90c36": 38957, "9260965f": 38958,
    "ddb56bf0": 38959, "bd02a889": 38960, "5b5f32f6": 38961, "4d1cc864": 38962, "50da8c9a": 38963, "f1656dce": 38964, "1025eca0": 38965, "d5e62511": 38966,
    "7f992a23": 38967, "b9f9d64a": 38968, "c993840c": 38969, "f7d4a666": 38970, "fab3c57b": 38971, "cc8109ff": 38972, "2c0b93b2": 38973, "df9454eb": 38974,
    "08bffbc1": 38975, "877f7481": 38976, "0273308d": 38977, "26f9ad1d": 38978, "0b7a33c3": 38979, "12bd5d09": 38980, "c2940da3": 38981, "0d57ee7c": 38982,
    "df8cdbf2": 38983, "a0a17a66": 38984, "a4c5f933": 38985, "3e5d6fdc": 38986, "1c67292c": 38987, "1d558aa5": 38988, "3b2b07fc": 38989, "024364b4": 38990,
    "801c5186": 38991, "362dbb5d": 38992, "5a2bb3da": 38993, "e71cfcd5": 38994, "57873bf1": 38995, "5c04e529": 38996, "159ffe60": 38997, "2080a738": 38998,
    "2cc09be7": 38999, "f12d4461": 39000, "6b87b4c5": 39001, "2da46012": 39002, "5bade13e": 39003, "9d69e9ce": 39004, "665e7f04": 39005, "09a5d7af": 39006,
    "15b5711a": 39008, "f270e2c8": 39009, "e7f933e4": 39010, "282e5456": 39011, "05599f2b": 39012, "63e21652": 39013, "88ac8e70": 39014, "0620cd0c": 39015,
    "b2c89a56": 39016, "81027a4e": 39017, "19e8ac92": 39018, "6396b738": 39019, "101b6945": 39020, "da74370c": 39021, "915ea5f2": 39022, "80652e35": 39023,
    "be457627": 39024, "6a4f66ed": 39025, "d626f06a": 39026, "e6d0b226": 39027, "e0e295fc": 39028, "78b292e8": 39029, "78bd52ea": 39030, "a3c343d5": 39031,
    "093a2fe4": 39032, "dd9c2398": 39033, "157fb30a": 39034, "35b7c9d1": 39035, "e3744c6f": 39036, "abedbaa7": 39037, "7f7e4cfe": 39038, "380a71da": 39039,
    "12f71be5": 39040, "94daa2cd": 39041, "75df4364": 39042, "4f016a00": 39043, "127d46b3": 39044, "196253b9": 39045, "a931660d": 39046, "afdc3b51": 39047,
    "40a079cd": 39048, "02b28a13": 39049, "885509cf": 39050, "cdfde526": 39051, "9593ab65": 39052, "6b58b09c": 39053, "83b983e2": 39054, "85579e0a": 39055,
    "e02bdd3e": 39056, "338cb092": 39057, "41e4f4fe": 39058, "0d6e71a5": 39059, "9a2d8be0": 39060, "cb154818": 39061, "8336970f": 39062, "d467371c": 39063,
    "6169c87b": 39064, "d89d8201": 39065, "629d4192": 39066, "651650e9": 39067, "66ab7ec6": 39068, "163a1119": 39069, "ba542e65": 39070, "36909e0e": 39071,
    "024c9282": 39072, "73fa1dd5": 39073, "9f1842da": 39074, "8b6ddecc": 39075, "405e1325": 39076, "ccab2a1b": 39077, "3b6be8db": 39078, "123e51f7": 39079,
    "4940f249": 39080, "493a48d4": 39081, "00b06488": 39082, "ecf1cb7d": 39083, "1b44452f": 39084, "6f036733": 39085, "9fac18df": 39086, "b34210ec": 39087,
    "176c5cbd": 39088, "8a8d3bcb": 39089, "2c5d6a67": 39090, "711addd0": 39091, "d56cb1a7": 39092, "ec61d0d7": 39093, "9e7ebfe1": 39094, "2af76e13": 39095,
    "ad02c71f": 39096, "223a4b4b": 39097, "56eee1e8": 39098, "70d4526e": 39099, "ff2d39be": 39100, "a255a672": 39102, "dbb06047": 39103, "bb447b72": 39104,
    "79ff0613": 39105, "28e82a03": 39106, "5251d0c1": 39107, "9ce63a9f": 39108, "09283823": 39109, "16b43e81": 39110, "bb055d5c": 39111, "20b3efa4": 39112,
    "6d52aacc": 39113, "b260832b": 39114, "38bf499c": 39115, "bf8aa411": 39116, "a9c06997": 39117, "b9d71b26": 39118, "e51ec4a3": 39119, "1d76eb52": 39120,
    "b736df2b": 39122, "af7469eb": 39123, "cacc9e1d": 39124, "47f6d2ac": 39125, "907aafb6": 39126, "fba55b37": 39127, "4ffd542f": 39128, "b011d601": 39129,
    "d297a502": 39130, "37d151f6": 39131, "5571d9bc": 39132, "481fff01": 39133, "3a91b609": 39134, "38e74cf6": 39135, "010f162c": 39136, "e5d9bf89": 39137,
    "ef1db9d1": 39138, "80adaea2": 39139, "a7261f73": 39140, "b718d520": 39141, "7ab2fe64": 39142, "6624aa03": 39143, "ab24547c": 39144, "ce8dfd8c": 39145,
    "472f6b7d": 39146, "128d26b1": 39147, "34906d8d": 39148, "59df6685": 39149, "13d0c646": 39150, "bdb97a15": 39151, "a2d0b312": 39152, "de2697c9": 39153,
    "ca4be080": 39154, "61eb6e0c": 39155, "e2f64322": 39156, "19f76aef": 39157, "e69df200": 39158, "c4eeb1fc": 39159, "413f693f": 39160, "6405c274": 39161,
    "0f4159f8": 39162, "9844a7bc": 39163, "1713e207": 39164, "9097be8d": 39165, "78a2a432": 39166, "cba6ff72": 39168, "92ea5377": 39169, "1de483f0": 39170,
    "bff55caf": 39171, "5ffeedba": 39172, "96663baf": 39173, "38497a47": 39174, "d36320e0": 39175, "59fcfac3": 39176, "8bd91739": 39177, "6ff4deca": 39178,
    "bf6eae9f": 39180, "e1670673": 39181, "c48f1944": 39182, "1032f2a5": 39183, "19774e6f": 39184, "dbdec9cc": 39185, "2d43f7fc": 39186, "a4494e2c": 39187,
    "f87d3af1": 39188, "eb2619a1": 39189, "7c597709": 39190, "799370d7": 39191, "f63d4f61": 39192, "ef169387": 39193, "d934db0f": 39194, "e288dcfe": 39195,
    "059580ba": 39196, "decd8815": 39197, "9244aa67": 39198, "0abc2f2c": 39199, "4d128892": 39200, "ad36c823": 39201, "adec425c": 39202, "8e0f557e": 39203,
    "ab18b332": 39204, "88564fb0": 39205, "707e274c": 39206, "d8a53040": 39207, "4cb20317": 39208, "c3dcc8d9": 39209, "a764cdec": 39210, "90238f28": 39211,
    "a54c0156": 39212, "caa300e2": 39213, "63b281ce": 39214, "2190af0a": 39215, "c40bad72": 39216, "ff977f69": 39217, "9045f6fc": 39218, "3305eee4": 39219,
    "ebad9ea1": 39220, "d8f78541": 39221, "55212fcf": 39222, "e365887d": 39223, "03597323": 39224, "f5868e4b": 39225, "d331a8d9": 39226, "a426b7bc": 39227,
    "1edc9463": 39228, "41c24be3": 39229, "5dc3dfba": 39230, "4f510a6a": 39231, "6c07d47e": 39232, "c1632118": 39233, "45b28b9c": 39234, "eae1199c": 39235,
    "b690d201": 39236, "d5de3bef": 39237, "36079b0a": 39238, "fb8de00d": 39239, "ea56ea39": 39240, "6b525797": 39241, "e69c48f8": 39242, "2f9cd596": 39243,
    "4cae531d": 39244, "0a012267": 39245, "5a695fe2": 39246, "3659072f": 39247, "d6209db2": 39248, "66b0703a": 39249, "ec10a643": 39250, "83aa413e": 39251,
    "d2e31132": 39252, "5186187e": 39253, "b1c8699d": 39255, "dde6ba49": 39256, "cc3c2957": 39257, "8d61b3e6": 39258, "a435b5a9": 39259, "f1c3e2a0": 39260,
    "9b88704a": 39261, "945a0bcb": 39262, "67b61ef4": 39263, "972478d3": 39264, "144922f1": 39265, "4562a4d7": 39266, "404e6003": 39267, "2b601660": 39268,
    "c98afee9": 39269, "aa2525b4": 39270, "3687104f": 39271, "893628b0": 39272, "0795fbc6": 39273, "f58d6baf": 39274, "29a6c579": 39275, "dffa5b64": 39276,
    "484f3d89": 39277, "bedbd947": 39278, "b850ef28": 39279, "ab397a34": 39280, "dab617f0": 39281, "05a9da91": 39282, "1a3d775c": 39283, "13228d3a": 39284,
    "0784b2e9": 39285, "02cdbaa1": 39286, "27be2f48": 39287, "e7937e14": 39288, "028e55f7": 39289, "d4c0e71a": 39290, "cd985985": 39291, "b5e3241b": 39292,
    "da6b4af5": 39293, "23da5e57": 39294, "30d30cfb": 39295, "1e9a2ae6": 39296, "426e5e3c": 39297, "b90df055": 39298, "7a3aec4c": 39299, "03ac3d83": 39300,
    "6c3d9edc": 39301, "32e108a6": 39302, "de88ab3c": 39303, "812ce131": 39304, "fb3fb2ad": 39305, "f8291a90": 39306, "7d108dd0": 39307, "3bab1229": 39308,
    "9ce04f43": 39309, "83da6de6": 39310, "452c031b": 39311, "c72c9a30": 39312, "e1a3d8be": 39313, "7034e949": 39314, "9a8133db": 39315, "f7e07016": 39316,
    "1e5e3a7a": 39317, "4cd77191": 39318, "b25a9886": 39319, "5833b34c": 39320, "011494b2": 39321, "730b3173": 39322, "5eff172c": 39323, "7e7feaa4": 39324,
    "a528e208": 39325, "ca6ecaef": 39326, "92b50d22": 39327, "71506f3e": 39328, "4da850b0": 39329, "b5adf4e5": 39330, "f6cf7f7b": 39331, "b5b40af5": 39332,
    "ef6b2eef": 39333, "d77fbbde": 39334, "ddf5da59": 39335, "d421e5e2": 39336, "82885eae": 39337, "a521fe65": 39338, "8bc1188b": 39339, "f6d1c366": 39340,
    "6f1f8551": 39341, "245261e9": 39342, "6f287fed": 39343, "bb5f4ba2": 39344, "f8dd768d": 39345, "837c67db": 39346, "b3b52c42": 39347, "097af0d1": 39348,
    "ce4bb215": 39349, "69d88305": 39350, "9e048e9e": 39351, "9c83f70f": 39352, "6083d4ba": 39353, "e634b772": 39354, "443f7650": 39355, "606458dd": 39356,
    "97c4590c": 39357, "1de7d197": 39358, "bf12827e": 39359, "b63169ed": 39360, "1bafce2a": 39361, "eb5380c0": 39362, "8faf60b4": 39363, "ce230126": 39364,
    "648754bd": 39365, "fdc2be94": 39366, "427ec743": 39367, "c8d22b92": 39368, "ea33bdf7": 39369, "327ac780": 39370, "a147907f": 39371, "818ad1eb": 39372,
    "369a42d7": 39373, "7002739b": 39374, "53a3780e": 39375, "e6ad2c98": 39376, "f42ce625": 39377, "9613b308": 39378, "75965b5f": 39379, "f5ec0193": 39380,
    "ce4e643b": 39381, "495add0c": 39382, "ddef2265": 39383, "ddd42344": 39384, "d2f81154": 39385, "b7a13651": 39386, "5309f17a": 39387, "8918d62c": 39388,
    "17c3626b": 39389, "297d646c": 39390, "d9b50ebd": 39391, "d15aac15": 39392, "acc66d90": 39393, "1ba79f1e": 39394, "e438609f": 39395, "cdf5b8c3": 39396,
    "978a674a": 39397, "fa65a8de": 39398, "312d39ae": 39399, "bf99baac": 39400, "cdf43e3c": 39401, "51ab1536": 39402, "9dcd464c": 39403, "31bdfedc": 39404,
    "dcc21985": 39405, "8b624f8c": 39406, "03bc0fd8": 39407, "0fefc2e0": 39408, "e987f26d": 39409, "914574ce": 39410, "7186c518": 39411, "7ef06025": 39412,
    "afd7e198": 39413, "4e005e74": 39414, "27c21769": 39415, "5fa683fc": 39416, "8367dcb2": 39417, "662c24aa": 39418, "aed3b035": 39419, "84af6a3b": 39420,
    "6e3c70d4": 39421, "c15b987e": 39422, "c5977e6c": 39423, "7d17987f": 39424, "e8fdb506": 39425, "c2b9cb4b": 39427, "bffd8b5f": 39428, "334a1270": 39429,
    "d8b1b16a": 39430, "7df8c88c": 39431, "f5fb75f2": 39432, "bb5b5aca": 39433, "e4d4df41": 39434, "686ee7a6": 39435, "8d612d48": 39436, "a714202f": 39437,
    "a1dc6c28": 39438, "553fdadd": 39439, "9d16c956": 39440, "8e297d42": 39441, "f78cce54": 39442, "f493cc18": 39443, "e4f01476": 39444, "ff1dfa5d": 39445,
    "a338f210": 39446, "b233c306": 39447, "4b9416ab": 39448, "f2410d76": 39449, "1ae5779b": 39450, "df280cf6": 39451, "b96fa62f": 39452, "94e044ae": 39453,
    "1f727fdf": 39454, "50bc200f": 39455, "937f5eea": 39456, "8fc11185": 39457, "a7447d54": 39458, "7aa5c5e6": 39459, "95d7691d": 39460, "fc952d74": 39461,
    "03756eca": 39462, "0622dcfd": 39463, "b1fc2685": 39464, "799de247": 39465, "f94ec09a": 39466, "08855858": 39467, "e262f9bf": 39468, "563c77bb": 39469,
    "b57b4136": 39470, "84b380a7": 39471, "b0232941": 39472, "41321ff8": 39473, "6c5a7866": 39474, "6dccd0be": 39475, "dd0e80ce": 39476, "1b4b9141": 39477,
    "e9d5eaa6": 39478, "6136c046": 39479, "f91b6903": 39480, "e9f4d4fc": 39481, "4b257f75": 39482, "afb4e8e9": 39483, "c454ba20": 39484, "51e99e6a": 39485,
    "5e03d520": 39486, "fb81cdd8": 39487, "a7a9cc10": 39488, "1030421d": 39489, "5f1a7a16": 39490, "c89922f5": 39491, "579b1aa1": 39492, "ecfe8b17": 39493,
    "f0224539": 39494, "60f84557": 39495, "bbe31dbd": 39496, "c1202d64": 39498, "152851d2": 39499, "7e07631a": 39500, "1aff847f": 39502, "ee401c00": 39503,
    "ef08f6fd": 39504, "b1bd1d39": 39505, "cd497959": 39506, "a1acbd36": 39507, "e8ddc135": 39508, "26d88b15": 39509, "b8c96ac0": 39510, "560579c1": 39511,
    "6482ca94": 39512, "5c64eaec": 39513, "7a0a7eee": 39514, "7827473f": 39515, "1821780a": 39516, "c9d5dfd4": 39517, "63f5b698": 39518, "ea5bd970": 39519,
    "39990e56": 39520, "7bc6e21f": 39521, "b42e478d": 39522, "e9a77481": 39523, "d9ae2fe4": 39524, "f6d234be": 39525, "8bd50c97": 39526, "58c2b370": 39527,
    "18b12365": 39528, "987cb70e": 39529, "bd01cc40": 39530, "1a4064eb": 39532, "6d2ca78b": 39533, "2ae614c5": 39534, "dd01ab63": 39535, "242412f8": 39536,
    "ed8f5264": 39537, "71e2892f": 39538, "39d97096": 39539, "4b992af2": 39540, "cb8cf668": 39541, "3ff55230": 39542, "eb06e71c": 39543, "6411ae47": 39544,
    "b6de92ee": 39545, "000c81af": 39546, "187a41b2": 39547, "4e3bab28": 39548, "332b329f": 39549, "9b9a0be0": 39550, "6109acb3": 39551, "a3c2ed4b": 39552,
    "ef3a3579": 39553, "1471498f": 39554, "a8307889": 39555, "4d677213": 39556, "ca323621": 39557, "de718e82": 39558, "06c0e466": 39559, "0af26785": 39560,
    "0ecac9c1": 39561, "27d3ab5b": 39562, "9bde76da": 39563, "753bcb7f": 39564, "30c82ac3": 39565, "45cba8a1": 39566, "e11790e5": 39567, "bc8c6f1d": 39568,
    "6b8adbe5": 39569, "27a6f517": 39570, "a53581d7": 39571, "6015b89c": 39572, "2f6c23f9": 39573, "1ea5e7a9": 39574, "7752852d": 39575, "b5150295": 39576,
    "1dfb783b": 39577, "31ef3239": 39578, "2c62b22d": 39579, "605addd5": 39580, "1f02623f": 39581, "be2d9d50": 39582, "177bbce1": 39583, "32403d86": 39584,
    "3576efc3": 39585, "3a7d54ef": 39586, "cd269360": 39587, "6eabd310": 39588, "9e75dd85": 39589, "41c4b651": 39590, "e7528057": 39591, "2b4f0da3": 39592,
    "3c2ba361": 39593, "584230be": 39596, "8ed73648": 39597, "7fc7a40d": 39598, "04eb07ad": 39599, "d95e94f3": 39600, "238dbf78": 39601, "3fd35617": 39602,
    "ddaf2b89": 39603, "ddd034b8": 39604, "0fd48d94": 39605, "de992c4e": 39606, "41f92aa0": 39607, "3f2c88a8": 39608, "521f6272": 39609, "7852184b": 39610,
    "1a80fd61": 39611, "628ec9ee": 39612, "5e507eca": 39613, "70ebad03": 39614, "1eebc99b": 39615, "63d0bfb2": 39616, "5edf2d45": 39617, "fa04b9e8": 39618,
    "6b30662d": 39619, "3890d2a1": 39620, "b4e871d4": 39621, "d82a1ca2": 39622, "099488fc": 39623, "e66c5103": 39624, "6d3e0049": 39625, "5fb83d28": 39626,
    "dccd385c": 39627, "f83c3faf": 39628, "a428db1a": 39629, "b42c14b5": 39630, "6fb66603": 39631, "3a228dda": 39632, "07c9cdca": 39633, "52a30c5b": 39634,
    "363b1dd5": 39635, "9a3294e7": 39636, "343ce3b5": 39637, "c12f776d": 39638, "6e44e6ad": 39639, "371311ab": 39640, "9ddb49b5": 39641, "3bcfe959": 39642,
    "309ac97f": 39643, "826b56c6": 39644, "76f52b78": 39645, "fd7578cf": 39646, "aefc078a": 39647, "e3f1a8cc": 39648, "550a3275": 39649, "72fde5ad": 39650,
    "370164c5": 39651, "a1d5a6d5": 39652, "95d29802": 39653, "caa699ec": 39654, "fa0624d3": 39655, "ca1dd9f7": 39656, "91a3d16a": 39657, "1e1a4fc3": 39658,
    "bbb2df78": 39659, "bfe27edd": 39660, "c97fb793": 39661, "6d7ecb35": 39662, "59bdb28e": 39663, "391e8b93": 39664, "d4236976": 39665, "a09d936e": 39666,
    "82c846ad": 39667, "a6f995d4": 39668, "ec120657": 39669, "dc6fd301": 39670, "d093150e": 39671, "0c259a4e": 39672, "8865d0fd": 39673, "73b3a5eb": 39675,
    "66ce771d": 39676, "c8594e99": 39677, "e8373d83": 39678, "1e8db6ac": 39679, "d27fbf9a": 39680, "40a03e85": 39681, "a1f194b2": 39682, "fddef701": 39683,
    "1eb25c4c": 39684, "d3b6591e": 39685, "9dc6560a": 39686, "05ffc9c8": 39687, "5b000ec1": 39688, "794eef10": 39689, "3c698852": 39690, "b6633071": 39691,
    "2127c5a1": 39692, "330b2f02": 39693, "2d7ae684": 39694, "8e091c2e": 39695, "133b36ed": 39697, "c16202ec": 39698, "1bce0bd5": 39699, "e4e83898": 39700,
    "e1edfca6": 39701, "01c6f657": 39702, "69bdd096": 39703, "7b647704": 39704, "ef27f9ae": 39705, "c41528b5": 39706, "cee7751f": 39707, "5f04d923": 39708,
    "07452a94": 39709, "417110b4": 39710, "abf31f31": 39711, "8cbf2022": 39712, "b2efafeb": 39713, "985534f3": 39714, "4bd44b4e": 39715, "808584be": 39716,
    "e555e148": 39717, "1466c79b": 39718, "ed869362": 39719, "acf39280": 39721, "196f81b1": 39722, "62a4bc69": 39723, "31a09fff": 39724, "81ee9c68": 39725,
    "c9c31864": 39726, "477ba994": 39727, "420f234d": 39728, "34bc87c8": 39729, "8ecc5539": 39730, "f127ec41": 39731, "9390ef37": 39732, "282456e2": 39733,
    "b04db4a2": 39734, "1066e175": 39735, "deb755bd": 39736, "e378f74e": 39737, "7c2846a3": 39738, "501105e6": 39739, "cd2ae1ab": 39740, "d8cc21da": 39741,
    "c564d9ce": 39742, "655bcdd6": 39743, "16f8b704": 39744, "e9642dad": 39745, "f8045b6b": 39746, "569a628b": 39747, "d24f3182": 39748, "3fb88f8f": 39749,
    "b3bc4354": 39750, "c0b031fc": 39751, "5b2ade9d": 39752, "88deb98f": 39753, "74f2bf20": 39754, "841a968c": 39755, "b4e60207": 39756, "25d87925": 39757,
    "c6c3b199": 39758, "1ea41aae": 39759, "82c687db": 39760, "9874b8d6": 39761, "748bb29e": 39762, "7006def6": 39763, "4ef9a2e7": 39764, "994a6f83": 39765,
    "0ba001bf": 39766, "bff6f0bc": 39767, "3fc6a051": 39768, "d33ecd90": 39769, "bb166379": 39770, "349fbba8": 39771, "2e299d42": 39772, "aed2dd56": 39773,
    "4372b178": 39774, "7f4958db": 39775, "a68a2bdd": 39776, "f2617a36": 39777, "9f85e746": 39778, "eae505f0": 39779, "8b687461": 39780, "2d5a5b5f": 39781,
    "1b4b6403": 39782, "dfd8b6ac": 39783, "d15bd503": 39784, "13e5f99a": 39785, "42b20ae5": 39786, "cc96e70e": 39787, "4344b935": 39788, "a1006257": 39789,
    "75d63c1c": 39790, "d6aa0f3e": 39791, "6c5b09d8": 39792, "faae461a": 39793, "56204c9f": 39794, "3034233a": 39795, "c225e235": 39796, "f615f91c": 39797,
    "23c393a4": 39798, "9c1b21fa": 39799, "eafce12c": 39800, "85feb395": 39801, "81844c28": 39802, "241852ed": 39803, "7d448f4f": 39804, "1711fa2e": 39805,
    "a9168a06": 39806, "f41e48e5": 39807, "92fc96c2": 39808, "6dd43a1d": 39809, "d62f442f": 39810, "3a1e8a63": 39811, "751690d2": 39812, "ed698e1e": 39813,
    "02f670f6": 39814, "cc224d37": 39815, "0d099d6d": 39816, "705ea0f3": 39817, "27ebfdd6": 39818, "34dfffb9": 39819, "8413e67a": 39820, "bef88f15": 39821,
    "a90fdfbd": 39822, "9458bf3c": 39823, "9858162e": 39824, "c6ad6bdb": 39825, "c4af04de": 39826, "6e5e9455": 39827, "dffb1923": 39828, "8b8fdd10": 39829,
    "361fe6c3": 39830, "b732c982": 39831, "c1ed80d6": 39832, "2e7b6229": 39833, "29167da3": 39834, "b2d9bc5e": 39835, "88f7ffaf": 39836, "33522c11": 39837,
    "bf37cb66": 39838, "d1dcb576": 39839, "926a0326": 39840, "46107e46": 39841, "1001acff": 39842, "b865145b": 39843, "05cef396": 39844, "c81874e3": 39845,
    "f8f1433f": 39846, "3b29a8c0": 39847, "91aaa666": 39848, "ecd98fef": 39849, "363401c8": 39850, "306a8430": 39851, "a29f96d9": 39852, "b49843a8": 39853,
    "2ef9bb1b": 39854, "29e64541": 39855, "b4738a1a": 39856, "3affc5b0": 39857, "3e04e3de": 39858, "a2aacad8": 39859, "20fad42f": 39860, "d5543d2d": 39861,
    "4974f5ad": 39862, "ba8efafa": 39863, "6c33c47c": 39864, "48d8a1a9": 39865, "5d635dae": 39866, "34d3684d": 39867, "ea1f470b": 39868, "48b4ea17": 39869,
    "1e97460b": 39870, "308fac48": 39871, "b5190f9f": 39872, "c7741c06": 39873, "0c61fdb9": 39874, "6a5bb125": 39875, "e492afde": 39876, "0ae17ab7": 39877,
    "4521daea": 39878, "8c03e2fa": 39879, "4596dde5": 39880, "f37d3437": 39881, "a0b8104e": 39882, "dbfb16ef": 39883, "eedc4078": 39884, "62dcc809": 39885,
    "0634e406": 39886, "6324a515": 39887, "a3e7aacc": 39888, "9b0a6ace": 39889, "c87e7add": 39890, "b25f0549": 39891, "71ee93d5": 39892, "fe37cfca": 39893,
    "5fd4e56b": 39894, "c252c8be": 39895, "0b954864": 39896, "1b76d34e": 39897, "0224f5f1": 39898, "3d1bd413": 39899, "b14353f3": 39900, "8e8bcbab": 39901,
    "cd63ec47": 39902, "71dbb881": 39903, "be4fc05f": 39904, "3c35f1a4": 39905, "0fc8a88e": 39906, "4ecc2934": 39907, "f6312e90": 39908, "ee47ef54": 39909,
    "6fc74311": 39910, "16fe4012": 39911, "7ff04b8e": 39912, "3fc05585": 39913, "188e2875": 39914, "db6ccfab": 39915, "76e13333": 39916, "91675b9e": 39917,
    "1d3d8fe9": 39918, "8042ffee": 39919, "865d215a": 39920, "a1b81314": 39921, "a6cd3fde": 39922, "b0e4de25": 39923, "76b6d374": 39924, "c6be6938": 39925,
    "17d45246": 39926, "214aa2c2": 39927, "ac19ae17": 39928, "46ecfe5b": 39929, "4722215e": 39930, "0622e99d": 39931, "7de67e3d": 39932, "751da08f": 39933,
    "f37c6d8f": 39935, "7124d0f5": 39936, "520b2d20": 39937, "010ad11a": 39938, "85f92cac": 39939, "7457cf20": 39940, "6e948356": 39941, "5ab16ffa": 39942,
    "2874d7ce": 39943, "a542db54": 39944, "0a9b69b3": 39946, "a2d0e0a1": 39947, "6fbfed17": 39948, "49a52abd": 39949, "ba58347c": 39950, "86d81c27": 39951,
    "a1ea7d09": 39952, "bd49fd5a": 39953, "8b796ba8": 39954, "2e19ed42": 39955, "f7b9b60a": 39956, "a5595bfc": 39957, "6626528a": 39958, "f3cc6ec3": 39959,
    "dbd86d16": 39960, "18babe9a": 39961, "80ef24f4": 39962, "c153d9a1": 39963, "dd832b53": 39964, "b75c55da": 39965, "046f314d": 39967, "1871ac74": 39968,
    "36b9e126": 39969, "1fb62457": 39970, "777463eb": 39971, "afeb8a0a": 39972, "3d7f574c": 39973, "f3050b62": 39974, "071b21d7": 39976, "58974bdb": 39977,
    "a25fb12c": 39978, "eade44a3": 39979, "6ac67300": 39980, "aa25eddc": 39981, "bd1bc98b": 39982, "58556a44": 39983, "ff563603": 39984, "fbcbca74": 39985,
    "a877f733": 39986, "4d2a07ab": 39987, "b1d74140": 39988, "8852dc47": 39989, "8df3d05d": 39990, "a004a588": 39991, "a5351c7b": 39992, "ca159c13": 39993,
    "e0384f9d": 39994, "df636eee": 39995, "2df335b5": 39996, "81b75bd7": 39997, "d7314c12": 39998, "c1c3ddd7": 39999, "1ff463bb": 40000, "7c3a7a96": 40002,
    "9bbd4f52": 40003, "fc24c257": 40004, "a2187d79": 40005, "02d3d1bd": 40006, "b96b5ff1": 40007, "8ed5bf02": 40008, "ea2344ae": 40009, "43643cab": 40010,
    "3364fdfc": 40011, "68a31f52": 40012, "dfd33e71": 40013, "e748ac37": 40014, "7ccd1478": 40015, "fa61f0fb": 40016, "2f70a556": 40017, "14fd5ae1": 40020,
    "499e70ad": 40021, "ecc20769": 40022, "16594d8b": 40023, "301bac01": 40024, "f1716420": 40025, "f15025a2": 40026, "06a3b5f5": 40027, "1d9a76ef": 40028,
    "d2799361": 40029, "d8bc41ba": 40030, "d911ac79": 40031, "c56ac9f6": 40032, "614391bd": 40033, "fc337c1c": 40034, "cc8ba624": 40035, "26041c45": 40036,
    "864b0354": 40037, "8732b650": 40038, "888bbe5d": 40039, "94ee4972": 40040, "cb86d26a": 40041, "9c027373": 40042, "fef6f2c2": 40043, "f4caaeaa": 40044,
    "9a5df465": 40045, "6f37cbfa": 40046, "c4236707": 40047, "a48ee121": 40048, "6a12969b": 40049, "3a8d6039": 40050, "05992523": 40051, "363d845d": 40052,
    "efa729e9": 40053, "e874ba3a": 40054, "d6f6a2d4": 40055, "4de57347": 40056, "3284d6c5": 40057, "ed2d64fd": 40058, "f17c05ed": 40059, "a9e9e52e": 40060,
    "5c73e372": 40061, "0ddd1e46": 40062, "a8b2f4f2": 40063, "f01042eb": 40064, "fc9a966a": 40065, "6b6fbe63": 40066, "1e0db6c1": 40067, "ff9cc345": 40068,
    "ba476f9d": 40069, "f74cee80": 40070, "cb5da09e": 40071, "cd38f703": 40072, "3fdf37ee": 40073, "bd7f86c3": 40074, "53515b55": 40075, "c6b4e1b1": 40076,
    "7afd7381": 40077, "6b2a7db2": 40078, "2d704f07": 40079, "d1c7fb73": 40080, "df72f7f2": 40081, "56b6df25": 40082, "d24ae19d": 40083, "9c9fedd3": 40084,
    "0b30cc6f": 40085, "cd2c9e16": 40086, "badfb19e": 40087, "c5ce2fa9": 40088, "503d571c": 40089, "1502c239": 40090, "37f79e72": 40091, "f533fd36": 40092,
    "203034cb": 40093, "a5179aa9": 40094, "8ff605e7": 40095, "c90ee2dc": 40096, "72328c06": 40097, "e884f0f5": 40098, "a6c6e0eb": 40099, "8f4e0cbf": 40100,
    "7112f77e": 40101, "87aa0d5e": 40102, "f7a026fe": 40103, "505ebe55": 40104, "be57401b": 40105, "95b14fa8": 40106, "c91f5a28": 40108, "c891d632": 40109,
    "f03e8c5d": 40110, "a5c3b3c4": 40111, "5eabe9cb": 40112, "11e7b0e4": 40113, "7c4bbdd1": 40114, "7463f1f9": 40115, "525dd0f6": 40116, "9b784013": 40117,
    "73b4029c": 40118, "99516b21": 40119, "d3a031cb": 40120, "9775afd3": 40121, "5b1c198e": 40122, "0caae998": 40123, "065bd9dd": 40124, "512838a8": 40125,
    "541230d3": 40126, "415967a7": 40127, "326ccc33": 40128, "cd3e9a92": 40129, "a5b18316": 40130, "02a0ec8a": 40131, "b9b053d8": 40132, "41e48148": 40133,
    "7eba50d1": 40134, "9ccba753": 40135, "5853dd90": 40136, "667ca502": 40137, "8db612bc": 40138, "b6991631": 40139, "588c0df1": 40140, "8dc9f806": 40141,
    "021f4401": 40142, "8b4038ab": 40143, "8cc3219c": 40144, "e0eaf0f3": 40145, "cba69615": 40146, "f8e55412": 40147, "4553c2b4": 40148, "ea15e7ee": 40149,
    "7cddb494": 40150, "ad12b86c": 40151, "82b9880f": 40152, "b95a8718": 40153, "c458a88c": 40154, "054578f9": 40155, "d5022ba5": 40156, "ae5cb271": 40157,
    "25a95f29": 40158, "07723060": 40159, "ec5e3e95": 40160, "4f2fe0dd": 40161, "b281a9f9": 40162, "c11d5108": 40163, "e5253171": 40165, "aa33a2f3": 40167,
    "76919bc3": 40168, "3b472015": 40169, "11a31d70": 40170, "8eace2e9": 40171, "3347137a": 40172, "30c4cf13": 40173, "620aa9e5": 40174, "b0493195": 40175,
    "e387d97a": 40176, "7a3529f3": 40177, "1ca2ff25": 40178, "fe85a9cf": 40179, "511c19b2": 40180, "55a451c8": 40181, "4e63a734": 40182, "7ab89a2f": 40183,
    "1dccca3e": 40184, "699eb84a": 40185, "834c8972": 40186, "867a7b62": 40187, "841b56d1": 40188, "d0e1fade": 40189, "7c5c2cd2": 40190, "62694f2f": 40191,
    "7b06424e": 40192, "adc40c8d": 40193, "91a1097f": 40194, "8e74199e": 40195, "4bc7e053": 40196, "469ef8be": 40197, "f32950f8": 40198, "e00cf80c": 40199,
    "f96bd18a": 40200, "425e8f84": 40202, "2686894b": 40203, "477bf2b0": 40204, "1d01d208": 40205, "8a8313ee": 40206, "04ef2ad6": 40207, "6d1dd2b7": 40208,
    "6d9c4669": 40209, "ae605860": 40210, "ee52d62a": 40211, "48f2a2bb": 40212, "5dda9898": 40213, "9c948fb1": 40214, "ab432805": 40215, "df5de19d": 40216,
    "90f0fb3c": 40217, "8c00ac50": 40218, "8f2c0c86": 40219, "743ebd9d": 40220, "10251c1b": 40221, "9a1208ba": 40222, "607f0cfb": 40223, "62ed2722": 40224,
    "01f3539f": 40225, "8aa149d7": 40226, "8a8cdacc": 40227, "5012cb31": 40228, "16e4bcb2": 40229, "17c9d951": 40230, "6b23bc44": 40231, "510f6602": 40232,
    "6e317df6": 40233, "4280a9ed": 40234, "f84ecdf0": 40235, "f360ffee": 40236, "c97740d4": 40237, "6ad2c418": 40238, "2afb7a94": 40239, "77318d1b": 40240,
    "caa4994f": 40241, "fa1173e2": 40242, "52524f99": 40243, "7c047a3f": 40244, "50824f95": 40245, "65d073e9": 40246, "6e8c3db8": 40247, "240cbc86": 40248,
    "6bda81e5": 40250, "095c7d19": 40252, "cb4cdbfe": 40253, "82890b0b": 40254, "33f38879": 40255, "1c9c5e4e": 40256, "c9e4ccec": 40257, "64f6f4d4": 40258,
    "b3cdb765": 40259, "a562259e": 40261, "997034c4": 40262, "35773c95": 40263, "de5da5e0": 40264, "a514c469": 40265, "344f03de": 40267, "affce27f": 40268,
    "0e904bb2": 40269, "b8769e85": 40270, "573ae86a": 40271, "a71caee9": 40272, "4fb26da8": 40273, "919d77c8": 40274, "cca6c09b": 40275, "6bcab6a5": 40276,
    "aef11bd5": 40277, "7c059468": 40278, "b6e32de0": 40279, "53bcd899": 40280, "b39d504f": 40281, "ed20ff8f": 40282, "66a97a06": 40283, "662b9b75": 40284,
    "3bdef77f": 40285, "ec664e75": 40286, "04e6729c": 40287, "9c91187f": 40288, "57ce55bf": 40289, "102dc148": 40290, "ef352508": 40291, "4f76236b": 40292,
    "1fbb8caa": 40294, "c5a3370b": 40295, "9bce3553": 40296, "f6a3cf7c": 40297, "629632fd": 40298, "e953d343": 40299, "3949ec67": 40300, "ba2d1bd8": 40301,
    "3500ebc5": 40302, "1c9424d1": 40303, "1d5d85a0": 40304, "ca8d8634": 40305, "8eaf8826": 40306, "8ab7c9cf": 40307, "0bb83157": 40308, "40916dbd": 40309,
    "0aa88a9a": 40310, "a227c765": 40311, "fe2796c3": 40312, "83b020bc": 40313, "019cff63": 40314, "a9df0074": 40315, "5a0b532c": 40316, "ec2141db": 40317,
    "e44371de": 40318, "2de08f4b": 40319, "e5f71635": 40320, "d177fd66": 40321, "98d29fc8": 40322, "aefa4830": 40323, "bce4a23f": 40325, "7305d02f": 40326,
    "c97d2643": 40327, "a1346c43": 40328, "07242ded": 40329, "f64b8e6c": 40330, "3c65cf63": 40331, "f46753e0": 40332, "0f193bcd": 40333, "2902ab15": 40334,
    "5849ab43": 40335, "b5e41c97": 40336, "220ba578": 40337, "6f858edd": 40338, "380d8761": 40339, "f117c0d8": 40340, "916cdf9e": 40341, "6ebc1fad": 40342,
    "03234bdb": 40343, "a0f0f2ba": 40344, "f64f5f47": 40345, "e231c643": 40346, "009f66bc": 40347, "0bf7ab2d": 40348, "96bf4f28": 40349, "5640fbbd": 40350,
    "771717c3": 40351, "f217146f": 40352, "81378c28": 40353, "f4965852": 40354, "c7ee85d4": 40355, "64ff3401": 40356, "b9bfed91": 40357, "8c1c8a9b": 40358,
    "40062bdc": 40359, "378ef87b": 40360, "532d15ed": 40361, "4a69ab78": 40362, "7611553c": 40363, "182c2f3e": 40364, "fe27aa3a": 40365, "6b5ccad5": 40366,
    "235597b4": 40367, "e7657b87": 40368, "1e133843": 40369, "d130503d": 40370, "9a4448fa": 40371, "ec3a7385": 40372, "121da1d8": 40373, "351f306b": 40374,
    "523667a6": 40376, "f27662b0": 40377, "64173d49": 40378, "3f6878c0": 40379, "00060092": 40380, "74ea7b85": 40381, "f1df540e": 40382, "4799c375": 40383,
    "bf418d06": 40384, "f6dc13f7": 40385, "d30658ac": 40386, "c2a0b75a": 40387, "9c25c126": 40388, "ace030d5": 40389, "e9d9a903": 40390, "5f2be95a": 40391,
    "a858a718": 40392, "cc88338b": 40393, "d09c98d7": 40394, "b1f9fdb8": 40395, "270b2bf7": 40396, "ec970595": 40397, "e79daf4a": 40398, "5f2024e7": 40399,
    "46a443cf": 40400, "3c2e8202": 40401, "7e24931e": 40402, "d51f150b": 40403, "99e07190": 40404, "b2ccc2df": 40405, "6a285db0": 40406, "846a6985": 40407,
    "16ddaf85": 40408, "10ddfa4b": 40409, "c96d68fd": 40410, "b50616b0": 40411, "1b5402b2": 40412, "e3e0971c": 40413, "42d40283": 40414, "ff1bc7c0": 40415,
    "1364fdcf": 40416, "dda99052": 40417, "fac0981b": 40418, "5bda9be0": 40419, "c57d0f3c": 40420, "f856cc20": 40421, "e78f4bd8": 40422, "2d741a16": 40423,
    "93109a46": 40424, "75016dc5": 40425, "4222da03": 40426, "b7ab2089": 40427, "6d9aaa2d": 40428, "f0bd4318": 40429, "f613bfea": 40430, "4d95c4c9": 40431,
    "a0fd6322": 40432, "5eb5196f": 40433, "4b62d4e6": 40434, "fa624097": 40435, "8471cc7e": 40436, "d466e5b6": 40437, "381adb9b": 40438, "57ae5195": 40439,
    "8ccfc392": 40440, "ec1dd38b": 40441, "b84e5216": 40442, "faceafb0": 40443, "6d10fbee": 40444, "838673fa": 40445, "94d842e7": 40446, "233c6638": 40447,
    "3975da3a": 40448, "f3341722": 40449, "6c083181": 40450, "30dc3f58": 40451, "b61aef31": 40452, "16cf56a1": 40453, "95b5118c": 40454, "e2c68e38": 40455,
    "12c9e877": 40456, "f965e23b": 40457, "7884d822": 40458, "933cf20f": 40459, "a543fe94": 40460, "e0610a7e": 40461, "89b1e252": 40462, "5fb7188a": 40463,
    "de1ff8d5": 40464, "f9f936f8": 40465, "326da115": 40466, "35a5b6ae": 40467, "75b79455": 40468, "1e3df7d3": 40469, "40eeb777": 40470, "47f8d418": 40471,
    "bfa50667": 40472, "0b84097b": 40473, "ccd9e21d": 40474, "cde6b89e": 40475, "007173e8": 40476, "7fcb0af1": 40477, "2823dbca": 40478, "78b217d1": 40479,
    "513f03b8": 40480, "e33624ae": 40481, "86ed74af": 40482, "b8268f04": 40483, "39905b4f": 40484, "b1a00dab": 40485, "d5edbce9": 40486, "88a4806f": 40487,
    "5f749c3c": 40488, "cc538c62": 40489, "986b3264": 40490, "c65a8935": 40491, "efd77ec7": 40492, "ec7e68d3": 40493, "0671860f": 40494, "dd907621": 40495,
    "45cb7950": 40496, "7cb7e080": 40497, "188f5c84": 40498, "050cd2d4": 40499, "3bc2f390": 40500, "8f659020": 40501, "bf35fa13": 40502, "c8691492": 40503,
    "f5bcdf27": 40504, "bb521c5a": 40505, "50f275a9": 40506, "a47f19f8": 40507, "8b707052": 40508, "8b1cfc27": 40509, "fb26c812": 40510, "dd6926c5": 40511,
    "b0f72ba4": 40512, "cf9fce01": 40513, "70458dae": 40514, "31ee47b4": 40515, "e7f80e9a": 40516, "922016b3": 40517, "a5e8a9b6": 40518, "ad8a2dca": 40519,
    "922ecee7": 40520, "7cec5194": 40521, "664fd7c3": 40522, "5a09d56f": 40523, "1f7fc74c": 40524, "e2c1f7c7": 40525, "f3c9ef59": 40526, "a4f17306": 40527,
    "bec9f8fe": 40528, "cf6704e3": 40529, "eab5c492": 40530, "1fdbc408": 40531, "8bd1c457": 40532, "c2c5ec5c": 40533, "87b0d843": 40534, "82413ad3": 40535,
    "30ebbc15": 40536, "0556a6de": 40537, "a7be3762": 40538, "c995f237": 40539, "79dde119": 40540, "200a25c3": 40541, "37efe8bd": 40542, "fa3fcbbb": 40543,
    "f81dd325": 40544, "74ba17d1": 40545, "e67b7c26": 40546, "16c6d245": 40547, "3e327e55": 40548, "45724b51": 40549, "ffdfdf0b": 40550, "3c727cd3": 40551,
    "ec3db829": 40552, "4db02b59": 40553, "63f25275": 40554, "1fc11c7a": 40555, "e50b6029": 40556, "f502b5b5": 40557, "5d62e383": 40558, "641bd3ab": 40559,
    "5a4bc41a": 40560, "58737a4a": 40561, "b4d03af3": 40562, "e944e003": 40563, "75e2b24e": 40564, "c3d99c0a": 40565, "5e2edb64": 40566, "8d00e5d7": 40567,
    "29966ceb": 40568, "069a96a0": 40569, "e001f272": 40570, "7c8db68c": 40571, "8177677f": 40572, "f70c7c72": 40573, "c93fec66": 40574, "17d3b9cf": 40575,
    "300e231c": 40576, "e046fb5a": 40577, "bc690e28": 40578, "b2c7c938": 40579, "35edfaee": 40580, "9d591ef8": 40581, "cbab0ff9": 40582, "f95610c9": 40583,
    "be7a14a5": 40584, "0f49ba7c": 40585, "a7759e51": 40586, "a4f19238": 40587, "a95bb2d9": 40588, "97e3b349": 40589, "92404b56": 40590, "dfa9eae5": 40591,
    "20b7f74b": 40592, "d9d816e5": 40593, "8d723b47": 40594, "9159f9c2": 40595, "1ddaffce": 40596, "97b3cc17": 40597, "250e8bde": 40598, "44d75835": 40599,
    "6aa95f0a": 40600, "09777edc": 40601, "7c1c1fca": 40602, "96acb110": 40603, "496d41e4": 40604, "261f86ac": 40605, "162f87e7": 40606, "c157fbd8": 40607,
    "241fa8db": 40608, "ab432291": 40609, "eed250f2": 40610, "4781e505": 40611, "056226ae": 40612, "f4a2a448": 40613, "8994863b": 40614, "abe9017c": 40615,
    "a7ab3c86": 40616, "e4e98883": 40617, "5ee18423": 40618, "cf996b8c": 40619, "14415a01": 40620, "c0989157": 40621, "fb752e99": 40622, "d0ea7d70": 40623,
    "5caacafb": 40624, "c110b5a6": 40625, "b22dca8d": 40626, "ea7f8abf": 40628, "d76699ba": 40629, "67559fef": 40630, "cc4e9646": 40631, "2314e0eb": 40632,
    "e0bd1a97": 40633, "894cb4a5": 40634, "e11a628a": 40635, "7d78c886": 40636, "52bb08f4": 40637, "a1d7f36c": 40638, "043b8abf": 40639, "b1e9290c": 40640,
    "7b80bf09": 40641, "8747cb69": 40642, "497b474d": 40643, "eb47ec80": 40644, "a0dce75d": 40645, "4cc07f3a": 40646, "1169c3b7": 40648, "c3ec8a03": 40649,
    "c58f662c": 40650, "c873e4d8": 40651, "eab3dea7": 40652, "8fb27e10": 40653, "189348d2": 40654, "7ccd7243": 40655, "9762a0b1": 40656, "294119a3": 40657,
    "11297c46": 40658, "593e501c": 40659, "816fe0a9": 40660, "a0aeeccf": 40661, "4cd94d01": 40662, "afe89815": 40663, "ddca8d80": 40664, "c14a270b": 40665,
    "ec14a0fa": 40667, "1007bf2f": 40668, "7a7193b3": 40669, "57c251ed": 40670, "c18f5d8e": 40671, "33624f37": 40672, "c7af2af6": 40673, "9eb4b9a4": 40674,
    "f9aa402f": 40675, "1b46cf10": 40676, "ec9a7ff3": 40677, "7d589624": 40678, "bd4a161e": 40679, "9cb7b423": 40680, "22049bee": 40681, "0f04abdb": 40682,
    "bfd497b4": 40683, "a34f14cf": 40684, "b3db05c9": 40685, "db9408aa": 40686, "e8b34577": 40687, "ff157478": 40688, "1b1879d2": 40689, "37f744b1": 40691,
    "01022307": 40692, "06aeba08": 40693, "3513103d": 40694, "08783d86": 40695, "61a34e34": 40697, "7d856862": 40698, "abfb562e": 40699, "b3f82ad1": 40700,
    "42a97f8d": 40701, "2cace546": 40702, "740ecda8": 40703, "4b1ad359": 40704, "df0b3bea": 40705, "8b6b789e": 40706, "696c66bf": 40707, "854ff7db": 40708,
    "ce27dd66": 40709, "f02c35df": 40710, "11e33013": 40711, "448db1b8": 40714, "fc6a6490": 40715, "57bacd20": 40716, "5595b760": 40717, "4b9a19bd": 40718,
    "c319df3d": 40719, "58b01160": 40720, "7c1d51ed": 40721, "03575773": 40722, "8e107e83": 40723, "60348e54": 40724, "a3e62bc2": 40725, "3c72304f": 40726,
    "3b7f9831": 40727, "c70db812": 40728, "a20832c8": 40729, "4b6fd43f": 40730, "a14cc578": 40731, "a9781747": 40732, "5c1de6bd": 40733, "bb506c92": 40734,
    "2e2c7a69": 40735, "d5a86108": 40736, "876c1fd2": 40737, "fd202664": 40738, "3199185b": 40739, "c752415a": 40740, "8a350464": 40741, "97ed219d": 40742,
    "6f6faf31": 40743, "8f7d19de": 40744, "75c5d3b1": 40745, "a0919f3b": 40746, "4f268b91": 40747, "1e274b69": 40748, "1164a8be": 40749, "0e4e5447": 40750,
    "a780739c": 40751, "07a0c7b9": 40752, "24f47daf": 40753, "fab29f44": 40754, "b5b4782d": 40755, "e367b2fb": 40756, "5b93b4a9": 40757, "04d1ec4d": 40758,
    "794bf3d7": 40759, "b89aeeba": 40760, "fbb72503": 40761, "c1212473": 40762, "0ad9585f": 40763, "e2fbe78b": 40764, "e03e8b7b": 40765, "06a31bda": 40766,
    "f8bb2031": 40767, "e49377fd": 40768, "ecfbc909": 40769, "524dba2b": 40770, "6153f9c7": 40771, "721af0a2": 40772, "1a9125ea": 40773, "ac26c784": 40774,
    "550d3c45": 40775, "a6164a29": 40776, "c1f30a5e": 40777, "39cca32c": 40778, "5d7d7af1": 40779, "4ebc1b2c": 40780, "41b8fbd3": 40781, "45c7a24a": 40782,
    "45fbf62f": 40783, "b512ed23": 40784, "a3fd968d": 40785, "a92e8ea8": 40786, "aafea2b1": 40787, "4e8369d8": 40788, "4670d7e6": 40789, "35cf5404": 40790,
    "f49d6a9b": 40791, "5c4c4338": 40792, "f56bb21d": 40793, "59994d8f": 40795, "1f251786": 40796, "42fce8db": 40797, "0a30f631": 40798, "007c5f6a": 40799,
    "656b596d": 40800, "16e89e42": 40801, "2cea868d": 40802, "20678dad": 40803, "03573471": 40804, "87eefb85": 40805, "1c665413": 40806, "6ecf7ba3": 40807,
    "934d2fa1": 40808, "874f1544": 40809, "7b8bd1d1": 40810, "c34a01e5": 40811, "57a769f1": 40812, "3354fcad": 40813, "fc9c0b3e": 40814, "017fb3c3": 40815,
    "2d75e991": 40816, "74e3e356": 40817, "47b3fe08": 40818, "64fe7fe0": 40819, "eb26c881": 40820, "1ac2689c": 40821, "309bdad0": 40822, "0c111fdf": 40823,
    "69611d51": 40824, "cc5deb0f": 40825, "bad451de": 40826, "1ff513e6": 40827, "392eb75e": 40828, "f32addf5": 40829, "2c45e72f": 40830, "7213ee58": 40831,
    "89489f8e": 40832, "e36337c1": 40833, "27cade93": 40834, "1ada2fb1": 40835, "335edd06": 40836, "2f1cce2a": 40837, "5c9f3410": 40838, "dbd8c78e": 40839,
    "1706315f": 40840, "f07970b0": 40841, "8958d4e9": 40842, "6a9da743": 40843, "4edb24fa": 40844, "1176fb90": 40845, "4be7776f": 40846, "43e9a850": 40847,
    "d16deeeb": 40848, "ca2d948e": 40849, "7e5bd1ea": 40850, "e3cdb8c3": 40851, "364c70f3": 40852, "dc647aec": 40853, "ff18e177": 40854, "c1d2ae2e": 40855,
    "64a169ac": 40856, "293b32c1": 40857, "3967cb1b": 40858, "862ae794": 40859, "3dab357a": 40860, "f5cb4551": 40861, "f659e959": 40862, "9881530a": 40863,
    "e96f7f73": 40864, "7821addf": 40865, "e3fd9389": 40866, "902a0918": 40867, "ffd5d5d6": 40868, "90dcc075": 40869, "author": "wyn665817", "namespace": "wyn665817@163.com",
    "license": "MIT", "version": "20220515.1"
};
},

"ui/logo-fallback.js": function (module, exports, require) {
'use strict';
// Embedded project logo for offline userscript icons and UI.
module.exports = [
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAA",
    "Cxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAACIISURBVHhe5Zt3dFzFvcfvrlwly6pWb9vUJduSu407tnEBTCghQCBADN",
    "jUhJKEQCBAIIFHAiEQID0k5xFC72CwsY1tuciS1XtZ9dVKK6202pW0+3ln5t5dFZuX9/+753zPzPym/b7fKXfuvbuKoihbFU",
    "X5xf9jKM8pisL/Y0gVphvPC2PILG5MjeKlRSl8vMrMobXpHFqbwdENmRzfmMXxTdkc35xN0YVauDmLos0iLkI1rqazZdljm7",
    "IC8eOijXUZHFuXwfH1GTJdJPNFuyqObcjiuMD6TI6tz+Tougy+FtiQycerLby4KIUbUqNIC551ju//C/6zAGsjQ3hnqQHXzo",
    "Vw+VK4QoOI+3HlMvj28gl8ZwVcPSl9lQhXaJhsW67WFW1ctkRDIXxridrHlVrbVyxTbX6IcrtFXOtf5Gs+DW1fyBtL0lgREX",
    "IOl/PgmwWYq9fxUm4i7FwElxbi27WY0V2L8VxcgOcSDbsKZHrUn760UGJUg0wLu6gjysmyWv4lWp6/nZ2L8exYhGf7IjUUdX",
    "Ytxr1zMe7ti3BvysSzLR/3RWoZtyijQZYR8Z2L8O1crPq7YxHPZicyS687h9t/FCBh1gyKVlrgkkLGti/GfdFCzbHFqqMBh1",
    "Wn3TLU8jSbGoq6i1Sn/dguyhWooWhbkJlUxh+X2LaIkS0LcV+Yj+fKjYysMuPenC/TbmHfqmGbKKvGPZptfNtC2FXI4eUWYm",
    "YGncPxGwWInTWDytUZsKtAbVhzZMLJxaqjwrZVCzV4RFo4pmHkwoWaw5rNH25ZpMYn2wUpjZioN7I5H9emfFwbcnEtSWHswz",
    "cZ/cVPcOXFMrI+l5ENeYxszGNkQ64absrDvTEP96Z8Cb+NHYWUrEwn6vwiTBUgSKfjq0IjbC+YIOEnpJGTzkkHNQgnN6oYCY",
    "TCMRUuiXxc6/NwrVPTopyEn8TGCbssK+qsy2X4glyGLshhOCeOsTf+jrjct3yHoawYmTe8JofhNdlaqELUC2BtjmyTbQV8vN",
    "Awnfy5AjyYsgC2Lsbtd3CKoxNEXes1CELC0bUCeZOgOu/H0JochlbnMrQ6h6E1wpbH8Lp8htdNDvNwiboiX5RblY1zRTbO5V",
    "kMpsfief5XUgDvkBPX1btwWmJwLlfzJVZmSwwtS2coL4mh3ASG1y2UPo6szYVNi7grMeqbBUiePRPn6hzG1/mJ+UPNMQ2uAL",
    "k8NZTO+gnm4hQQaT9W5qhEVogwB6dIC0cn1RlaJaCWV/NzGFyWxcCSTBwFGTgMCxh55CdSAJ+AvZehnZtwGGMZLMxkIDeNAX",
    "Msg+lxONcsZGTv9Yy9/yYjD93L0CKDbHdsdS69K7KImTnj/AI8nhwDa/NxrcpheLUgJqaY5qAGv111UhDV4hq5QeG4gIgvy2",
    "ZwebYaLs1icGk2Axqk7ZsgyizJwlGQSf+iDPryM7CnxjB8122qAD6fFMHb0cHg+hX0JUYwsHElrvvvYvSDt/F2dcpy45XlDC",
    "5OZ7AgHecyMVOy4YJ8fpy04FwBZup0VOSZ8K3MZXhFDkMaoaGV2uiIUKSXi7xcnMtzJLmBZSr85EQ4uESMXJZKdkk2A4VaWo",
    "QFglgWDr9tqRqXNolMHIsy6F+YQX9+Bn156fTlZWBPjsF5zZXq6AsBfF6VZHMTo1/uxzs8FJgdcpn02nBesISBrBQGluZIP4",
    "RvvhW5nMwxoJ8uQO7c2XgKM3EVZuFcmi0Vk2QElucwIAgvm4AkJkZJQJCRyFbJLM7EsXiCVL+Ia7b+RQJiZDNVkosEYdUmRl",
    "qSFiOel449y0yvIRF7fCR9ceEM7fmeKoAUwatCIxywafGhm7+LIy0m0L/0oSCLocVZDC7MwDR75lQBro6YD4XZDCwSoyRGTR",
    "05R0G2rCjTIi4aWjQB2bg/7ie3MJO+aRA2adcI9uVn0pebgV1AjLAIcwTS6TUl0xMXRW9qIgNbNzL8xKOMHfsa7/CwStKrwS",
    "9CIK3K4Xrxt9jjIukXfcj+s+gXEOm8THz5WeyaP2+qAPdFR8LCbBz5amGHHBltJCcRFY3052fJhiREo36bZrf7kasRzRNTeR",
    "LZfJGXSa8gm52BLTuDHlMa3bHR2FIScFy4keEnn2D05Al8Y2MTIyymtp+416vGJ4khLs+BL6VwvRkmtb+AyJmqwNkZkJvFrR",
    "HhUwV4MDoK8rLoy9VGRkxDqWCWhD1fgyijlZMNitCPHBW92RpEPDcrkCfI9uZkYMvNxJaTSU9mOt1JCXRFR2FblM/gffcyev",
    "TrwLSeMrX/N0wa/cHbbqUnLFT2bcsWUPsMpDMzICebOyMjpwrw46goqYwkIRwWimmEJSQRDTlaOUFKIoveLLVxP3oyRToTm7",
    "BnZajw51nMdMXG0BUfh33nDlx/+yvewcEAY6/Virevb8qaDoz05Kk/HWJTbGrClpVFT2oqtowMejK0fqV/mTLty8rijoiIqQ",
    "L8RAggiYh16B9VlagczaxJ0MiJuF2ms7BlZNKTnhGATYOaTldhMtMVvYDu5CQcN9yA5+DBwEgLx91vvIHnw4/wtrYGZsG4zY",
    "bX4Qjc+v7TjBCX67V/0BkaTo/JQo85nR5L+oQvlnR8md8kQFYWvZkZUgQ5qpog0iYIC2SosKVn0itIWibQYxYdqOgWHcvORd",
    "xCV7QY8QQcN3+f0VOnAsTHSkoYfvQRRn7za8aqqgLEx5qaGPrNb3B/8AG+Ie0W53TidYmNUL0NytmglVeFEXY13ffta+mcH0",
    "W3KV2iRwuFX76MbO4Iny5AZBRIYun0ZqiExRQSEGlJ0pxBr0WFiItGJWkZz6DbpIb+zkTYFZdAZ0Q0/VdehefYcc1dcf9uZv",
    "D2fQzu+T6jRRN23+goQ489Qv8lO/F8+WXAPvLRR/RfehlepzMwC2Q7vb14TpzA53YHykp7Wztdael0xCbTnWah25hOt9FCt8",
    "GC15zJHWHTBPhxRCReOYrqdJmYMhpZY7qETQuno9uQTpdBhGpnXckGOuaF07tyDSPvvDvFOeeTv6B32VJcf3h1it1z+BD2wo",
    "U4rtiN124P2Ad/9QxW3Ux6d+2Waf+G5+3uxnbBetojouleuYa+2/Yx9No/GK2tk/mud96jPSKWzmQjnWkWOg0WOlMtjBkyuH",
    "3+tLvAj8IjGRcjZzSrU9esThc5bQzp9KRa6Ek1051qmUCKma5kDSKeYqYz1UxH2AI6Y5Jw/vxxfEPDASKjJSXYV67AvnkT44",
    "2NAbu4hp58gu45M3A+cO+E0eulf9+dWGeESDgefiSQNd7RQc+qtbSHRtKRYqR9QSJtIRFYg8NpSzDQtWErjod+TtfCpbTHp9",
    "KRKnyz0JFiZjQ1ndtDpwnwQFgEY3IUzXQbzDLsElMnzaKSSzIFyHZrYUeSiY4EDYkmOuLSaJ81H9u6C/GcODlBRBD83e/onB",
    "fC4N13T7GLDa7/O1fTpSi4nv7lpAwv9utvxhoUQnu8AevscIb+9g+ZNd5qpXvJSkm4PdlER4qJjmSTjAu0JaZhjYzDOi+Kji",
    "SjJC3QKcJkM56UdPbNC5smwHwhQIYkLaeLgKikkRWhRJKKriSLSjreRHuCmbbwRNrmRDLwk4fxeTwBHj6Xi74bb6JDURh+4Q",
    "XVpuWNt7XRu249nSLvqV9MybPffg+t+hDa4o1Y4420hcUyWlcv13Zn/lLaQqJoTzbTniRIm6dhkk3LF8Tbk1R4kr9BgFGxaa",
    "SIdaKplWKRFSXpRDMdk9AuEG+iLc6EdU407bFGRt5U13qAYGcXto2bJfmRv/9tal5rK12Fy2lXFAb33T4lb/DFV2lRQrDGpk",
    "ny1uhkOhcuZ+RYER2LV9I6N4q2RBPWRKMMVZjVMEmEmn8CCWKAJspYE82MJKWzL2TaErg/NAJPsoV2MaqaUmoobGY6EtTG2g",
    "RpDdY4Ey1B4XTmLmP0bLlGQqUx3tKKrXC5HF3XK6+oef7Nq9dO9/I1WJWZ2FavxSfO+Bp5T00drZHJWKOSscapoy+E6MgupD",
    "2rgJbgBVhl30ZaRZggYFYRb5K2VlnPJBHwNV7km2W+KyGdvecIMC8Cd6KFtikkzSriTLTFqqMtR1xDi24+3Wu2MN7VrRLz35",
    "raO+hZvFyOvPPBhzRhtBH2+bBdchVW3Tzaw+PwHC+aIk7P9/bSrJuvCawJIEY7RqzrJJW0Jn6rBmucWY3HmmiJMUqIuESMFs",
    "aaaV1gomWBiaFYC7cFT1sC94VEMJKQrpKLnYBowCoaEaFMGyWalVB6Nl+MTzvCikOJFME5RPeazbQpCo4duwOHFT9Bx9PP0a",
    "wEY50RTv8ebepreaNt7TTHmGkOT9ZIGGkRfWpEW/xE/WQlYY1cjIAgaKRZEBXxGJOMS0QbaYpS4Vxg4bY50wS4NziC4ThLQD",
    "XZgGgoWgu1dPMCI01KGN0bd+Fzaic0eQzVRvA7N9GizKY7xsB4XUMgXxKsb6QlPIXWkATaQhMZLdWWjZbvfPsDGnXhqrOiH6",
    "2/AAlByE8sxizzm0TZaJNWVk03akSlXca1MNJIU4SRwSgLt55PgKEYs9a42qBoKNCYFm/QR9JeuA5vv0N1ftKjqOP5l2lQgm",
    "lV5uF8TH2BOVkc2x3306DMo2V2DD3rdqj5kwQQ9euV+dLR6X0HCEnCalzk10caaRB+RanpBpGWMEmbhGhPwkRjhAlHpIVbZ0",
    "8XYG4EzgVmmmUnojGTrBRoMMJIw6xYmhOyGG1qlg57x714x8dl3FPXQMP8ZBqDomlPzWO8r18lpy2B8X4Hzcn5NMxNoFEJo/",
    "8HD04IpC2f/hf/RJ0yX+0rwqBCiqH5o5GR+ZFG6iMmQ+SZpCB1ms1fRm1voqwQ4JbpAvxwTgSD0Ra1kqxo0qBVnJdCw8xYXF",
    "98pZIfG5PwaQK0X34jtUooDUoYfT/4qUpufFyWEZfr8DHq9TE0zE+TJB1P/1Ytoz3iimv4i0PUKpHUh6ZRH26UqBOhJGCS8N",
    "uFb3VhRurCDNTON1AbZpBlBWq1UObLuCkAkdcXcR4BfjAnAkekmbpwg6xYOxnzjVQrodifeFZ12u3GNzKCd2REdfzoCap0Ud",
    "TNSaZeF83wp+pDjNftxqsdipxvvEetEkHdfAM1ynz6Hn16QqTxcblMxoeHaTAvp1q/gNpQA7WhadSI8gKCaJiJmjCjZjNSI8",
    "r480NVCF9FXrUWyvJhpil17WFmbpk1XYDZEfRHmCcUDTRgolKJpGXdxdJZcc/2DgzgE9DuAK1X30K5EkrtrCSaIiyM1jfA2K",
    "j6+Ko9yjrf/pAqJYKaeUKAcLq+vUcVQJtJ/pnS96d/claZS9XcVKpCDFTPM1A1z0BlSJq0Vc6Ip1yJolwJp1wJo0IJp0qJpl",
    "qfQE2Ikep5RqpCjVQLzDdpQphUaHbbfDN7pgtw96xwqYxfcVFRFK6ck0xlcDIjRSfBMyKfwLw9KnAO4qmpoTTEQIVwQBdPS/",
    "Jixtvb8Q0O4O3txdffJ8VwnThNxYxEqmanUB0UT1NKgfpoK57hxUwRs2psVBX0utspVmZTNiuV8hnJlCkRlCmhVIkZlr6Cls",
    "2X037tXjr2/JCOG+7EuuMaGs0rqZmVQmWwkcoQIxXzjFQKMaYj1EhPqIXvz5wuwMxweqVSBqpDNdXnGTirhNF1z4MwNoLX2o",
    "q3pUlFazN4PXQ98zzHFYVSZR4Vyizq9QmMiufz9lZ8ti58zgEYduIddFCds46zSjSVc1KpUOYz8Md/qktlaAjfsMCwfB8grp",
    "Zb7+OEEkRZSBrNF19H3+//grusEq/LJfOnX55mKzWhFipmJFM+10BZiDGAikmCCHG65pnPFeCemRH0hmrTRFNLjFh1fB5jFW",
    "X4rM14a6vx1lRJ0NGKp+gYtdsuo3L9Ftpu/xE9jz6D/ZfP43rjTUZe/xcjr/0D979eZ/SLz/H12eh54Q+cUOZTOjOVUiWGmr",
    "Ql6nP/qBufox/cIzA+xuDpYrr+9Dc6fvkc7vqpj83+E6WcOf73g1peQ8E2SpVQSpU4zs42cHaukbK5RsrnGqkInkBHsJmbZk",
    "yfATMisIWYqAo2SIipdFYJp+eBn0G3Fe/ZMypKi6GxlqGXX6Hrxn2MtlinOCguv5PiPf5YUzOjhw7jfuttPO+8RWVqAceVuR",
    "TrUzilzKP56lvVSt4xhktKaHv6WTr+8Bfc1raJ9nw+uVF6tfOEbN/jmfSSVLXXXbuP8tyVNORtpEKJo0xgjpnSORNCCLQHm7",
    "kxaJoAdwWF0x1spnKuWPcGyoOSqYrKZvTwQXxni/GeOIa36Gu8RUehtoLODdtxvvm+5pA2Gtrt7HyXdLq/H88XB6jZuJsiZT",
    "6nlChOKeF03Pswtr/9ndYnn8ZVWz+lTiCujbj70Z8xvG0z3u4u1T7pIFb36FPU/PQx+bzhOvA1jTkbKNHHc3a2kdLZRsqEEH",
    "OMtM+xnCvAnUKAOSYq5xgpn22gRImm7YqboOI03kNf4jt6CN/hL/F+8A6eP75Kc/4axmx2daS1URDx0U8+wvP3v+J+711Gi4",
    "oYb7MGNrfJl/2Ndyk1FnJcmcnpaDP29z6cXkS+MB3Yvo3h+38o06MnT2LXKziWFuL+Yj9jNdWq+JoAPZ/s59SFlwTqu15/m0",
    "olnOIZRkpnCZgkrLPM3Kg/jwCds82UzzZydoaBM7oEnM+/AEe+wHfwMzwv/x7XQ4/i+etrdN//EFVbL5OdyOmpnfbEBmXPzs",
    "IWGY7jW5fRv2snfVu3Yt++g77rr8f561/jOXYs8LVntLePiiuuZbisMuD08Gv/oG/1KjyffwbDQ9gLFtMZFET/LbfQU1BIx+",
    "zZdKWk0D5rFr2bNweWm7jcPTaOF65lrKtLHFOhuhJXfDqlQamcnmHkzCwTZ2YaaZlpOVeAO/ThdMw0UzbTSImSRGXCErxvvw",
    "77P8L93HM47rif8Q512lXvu4emR5+UcUHeKzoTO3F1DW2x8XSIN8c33kzv9/dgv3UvfXtvx37rbVjjEmmeE4L71OkAYds7Hz",
    "AuboeaKCOffII1aBZtsQl0bt6K1WCmY1EBtt2X4XzqKdz7P2fkwAGssQlYjRbGxQcUbRmK68Tai+j7+BNwD+G12/Cu3UprUA",
    "LH9QZOzRAw0jTDwvd00wXQhdM+w0TZDCPFShzNGy6F/e8x/udX6N+yA/fBQyph5wCncpfhLC6ZEEA7Dg/+69806mfRvmY9tn",
    "vupfeOu+ndewc9N+6h6+rraEwUDy3xeCoqVJd9Xgbfeld+/BDrduTMGawrVtMiXq1feTWOp36F65NPcR0+gvOtd+gTG+RV36",
    "F9525GDh/BU1Ornh8m7T/lN91B00M/h+EBfEN9ePbchV1ZQFGQgSK9gZNBBhqCzFx/PgE6g0xUiPWixNNz/a0M3L4PW4oBx8",
    "ZN+Ozd4BrE8emnnMpfgc+r/UjBqx5lxTV88Cvq50dTH50onRRouXAnrTu/hfXSK6lQQqiONzHW043P45YY+ehjxsWhStQ/cI",
    "BKRaH7lr0M/PstOvbspSGngLoEcSSPlXkCtp88LMv7L3mc1gRoe/kvVOy4HPq78PW04Xn+RRxKDKUz0jimT+PENwlwpy6cri",
    "ATlUEGKoOMNC9ajzU6hZ7waIZ/8QQM9MJwPw1776Lmxr1qx0J5jbx42mvafillikJtkoXux5/C9tuX6Hv1j9iff5HuB3+G9c",
    "pr6LznARjz4HP04Rty4v7iC/UXHW4Xnuoqeu65l4FX/0h9WgYt2y6m/6VX6P/jX6hOz6E6xUTfq3/CXVuL499v0fngQ/Q+/7",
    "vAPiQu55mzlC+8AF9DFb7WekY//wxHsJG6oFSO6dI4oVcFuOF8AvQEmagWAugN1M5KoT0mTb4XHP3qC2hvgo5mivOW0vuOum",
    "PLaefzMVxcQnmqhRJlFl0/fpiqlAxOKgpno1MoTUynxJxH5QVbaL7rPnr/+3XGrK34+u0SnkNf4e1ow2e34XNMfAxhZEieDV",
    "zlZZRlFnBKCeZsnImSeCOnlSCKlSBKlNk0XXRJ4CwgZuT4yAj1+etxf7kfn7UBb30VfRkX0KyIfSCNIn0a9XrTuQLcrQvHHm",
    "SkNiiNGr2BpuA0WubE0rNlF76WWmiqwfX5J5xOy2VsQH0IEtNfdDzw2X7aH/4Zw0eO0vnkM/Jo3LBjN56qakoyF3FYUai5aD",
    "fFiRl8qSg03naXerTu6WRU/PDB2oyvpxNvbzfDx47S+atnqNp2CSdC4ziiKBxTQjg6M5Sy5etof/jn9L3+Bq7TxXK3l0+c2m",
    "O5/0DUueXbOF94GXraoK+Tvt030iLOHDqxDFJpOJ8A9+jC6NOLqZJGfVAazXPTaFSiGPzFk9BWC211dP3oJ9RtvVwdff/pbF",
    "zdvb2eUaquuo6DgvzV1zHW0cHpNRv5TKT37JNlSnd8i48VhfofPABuJ962ZsZOHMXb0gC2TkbrqimaG8VRRUdpTgEtd9zDwK",
    "efcWbdVj4Qwj2u3nkmXz6xB/kF8L9YuecRHN+/Gxzdci8YePxZmpRISqQAad8kQDj9mgANQWk06pNpCrMw+vmH+MpOQH0pTU",
    "vW0fvcy1rH6vqX4dgYjT99hCOJSTTc9UOcxcUcTEzlbUWh4oab5YMQA/0cSDZLW9vvfgeDdrxNtYydOoa3sQavtYnxxlrsr7",
    "2Gu6QYhgbkncLrGebrdZt4TVE4efW1at+uIXwjLnUjFY/dfj/8n8f/8TaOtZfhs7XJZSu+EdYrSZxVUr95CfxQF86A3ijJ1+",
    "vTqFEW0LFmJ5Qdw3fyK8Y+f5+2hHzGu22T9D//NVBURPmdd9L4y6flhvfV4iV8mJzMG4rCfysKve++DbYOvHWVjAsBasvxyk",
    "2rAZx94OiFcTdNL7wgy/9TUXgvOZme/Z9P7+q8l7e7F0feJrxlZ/DVVjB2uoj6BYspVRKlAHV607l3gT26UJx6A41SoTQqlS",
    "j6H3gQzhyE0wdwPfY4NvMq+j7aT/Njv6L25jupvvwGKi++hprd36Xxhn1Yf/o4PX9+jRHtbbD/avnTH/lqyxbeSUrkixUrGK",
    "2vxtdch7e6jPHTx/BWnMFbU4a3oRpfayPeDqvcEAdPHKfqicfoP3Fcnux8I2569x+k8anfUHHD7ZzZcgWlKy6ionArDcu207",
    "rpKmw3/ADn07/HnrSMsffew1teDFUlNK66hGIlhpNSACO7ddN+JHWhMpcBvYFmIYCSRN0cE57X/4LvwHv4jn/K4KXX0GPMp/",
    "miS2m58Sa6H34Y+/PP0/eHP8hbXc+zz9F2/0+pv+q7VKzdQvWGi2i58z6cBw8HhBiT5FrxtYtH6wq8VaV4zxzHW3ZKjddX4W",
    "upl3sD4twhLx/d/36X0suu5Uj6Eo7mrODMtsup3ftDrI8/je35l+h/6VUGfvM7+h96HPsNe7Gv2Yk9Lgf3s8/hO3sCKk/Tdt",
    "NdnFCiKdYbqNIbWKLMnipAvBJEiz6FTr3Y/GJoL9iE78A7eD96He8nbzD655fwfvxvOPkFnP0aKk9CQxl0NYGzF3zq+0F5eY",
    "ZxFRfT+ctnqNt+GQ2XfJv+f70lX6CI84S3qU5Of2/lGVWA0iJ8lSXSJpfBuBt3q5Wa+x/icM5STohb6JPPMCR+WSL3Bu3yjs",
    "BQH9ja5VrHWgfNVVBbyviBTxh7/228hz6HU4fpe+oZTimxVOkMHNenMF/RTxVA4C1dDMN6Ay1KNAO37IODb+N99zW8H76O7+",
    "B7cPhDKPoczh6BiiK8ZScYKy7CffQII4cOM3zoCK5jx3GXlQdOd+IaLj5D682303zlTYycPCUPVGK0vYJ0SRHe0hP4Ks9AZz",
    "O+oQFan/gvjmcvofKWOxiqrp4g7BvD29/LWEebPEuMtVvxdrZBVxt0t0JbA9SVQ8lxfEVf4T30GeOfvY/v4CeM/P2vVMw00a",
    "Wk8rIuxk9+qgCXK8GgpNGtS2L0uafhyzfhwDtw5AO8n72J52+vMPizR7BdcxNta3bQbF5OXVQWNcFpVM9OomZuIvVhKTTGW2",
    "jJKsS6bhvdN+/D8dd/4m6yMvDpVzRdtYfel/8Mg73quj97Up2mtlY8Z8/SsPZi6q/bw0hjIz67naG338d2/yO0in1m+Vbqs1",
    "ZRm1ZIVepiKizLOZu3jso1u6i/7Hu03P0g3c+9iPP9dxk/cQRKj8OxL/Dt/4Dxj96iLXkpA0oSm3Vzzy/ATEVHkRKNN6EQ3+",
    "H38H76BsNPPob94ivoNCzGOiOeFiWMViWM9plRdEcmYE810J+VwWBBLsMrF+Fat4SRTcvwbFnO6NZluDcVMHzBQgY2rcZx37",
    "0MvP8RTXseoPNXv5WHFF/ZKehoYOSz/ViXbKP/pT8z/NYHdO2+luZIAw3iS5ESSnNQJK3BsbRHJNIRl0J3ioEeoxGb2US30U",
    "BbYjLNUfHURiZSkZBOReE6mq67BdtzL+L5/GMoOYJv8VY+UsLQTZCfKoDAGkXPeO4Ghm65i/bEfFqVaFqVCFqVGFpnJ9M2P4",
    "2OCAOdkUY6osy0RJhpDLdQH26hJsxCVXgG1ZGZ1MRm02DIpy1/CbZ1axjefSFj39nC2Pd2MvRfj1N90TX0vPJXcHYxeuQwHY",
    "UX0fuDh+jedAmt+jDaZkfTGZ1KV7xJ/iJF/FJF/kZJ/DotKxt7Xi79BfkMrCjAuWYJrvXLcG9Zydj21YxdtAr3xiU4lubRsW",
    "ghLRu24LjzRwzlbmKhcs7/h6YKIHCfMh+UODqUJFr1RpqCjNQHGagTzwi6NGoVFdVKGhVKKuVKGmWKeItkoFgxcFoxcFIxcE",
    "JJo0hJ5biSygmRPz+D+uwl2HdswnH9FVSkr2LkdDE96y6nM62AnjgjvZFx2FMs9CRb6BDf86PFFyHxvcJEzTwT1cEmKueaKZ",
    "9jomy2mbLZJsrnmKkISaciLIOayEwa47JpS8ujN7eQwVVrcOQWMqQk8l3lvP8iO1cAgWd0UaBPp0dvpkVvpklvkicocQ+t0R",
    "upCjJRruGs3kRpkImSIBPFQSZO6Y2c1pso1ps4HaTilN4kRTiupHBMSaE8KofSWQbqTGtxRJsZSTXgSDHRHmOmLtRE+WwTZ/",
    "QGinXi4cfIGcVEqSIe1cULGyNndCaK/VAExHsMUU68yhcDIw5zaViVNIYUI/crgZ/FTcf5BRC4WwljUG/Grc+gXW+hRW+R5+",
    "g6vZkavZkqvZmKIDNleiGCmdIgMyVBZs7oTZQIUTSbardIu8BpvZlTiiBmokZJYkhsmuEWSmdMIqIzam2oAos+yvVmyrW4sK",
    "vtWzgbJOxmKvUmqqV/Jlr1Zlz6dLr05slvf86HbxZAQBwYPtAl4tKlM6rPwi7FSKdFn06TPp0GvYV6vYU6vYVaiXQJkfZDtV",
    "uo0VAtEJROtT6der2Zep2ZcsVEhc5MtV6FKOevJ9oQ/TTI/kQdf3v+vlRbs96CTZ+BW5+JQ2fhn7p4spT/+C/S/10APy5Q5v",
    "KsLobjujTadOn06TIY0GUyoM9iUJ+FQ59Fnz5zEjJk2K+lhXACIi3gkGEG/TqBdBm36zLoFdDK+us7dBk49AKiP9Ge6EuFXQ",
    "tt+kwa9RYO6FJ5XBdN4cRJ7z/h/yaAH+IWkqrMZIUylw1KMBt1IRLrdMGsVoJZpcxltTJXC4NZpZvLKpE3BWqZ6RB1pmN6GR",
    "XBrNUFs14XwnolhA26EJbr5pKkTPkz1P8V/7//Pf4/wiq6Qj68WdAAAAAASUVORK5CYII="
].join("");
}
};
const cache = Object.create(null);

function load(id, from = '') {
    const parts = id.startsWith('.') ? from.split('/').slice(0, -1).concat(id.split('/')) : id.split('/');
    const normalized = [];
    for (const part of parts) {
        if (part === '..') normalized.pop();
        else if (part && part !== '.') normalized.push(part);
    }
    let key = normalized.join('/');
    if (!modules[key]) key += '.js';
    if (!modules[key]) throw new Error('Missing module: ' + key);
    if (!cache[key]) {
        const module = { exports: {} };
        cache[key] = module;
        modules[key](module, module.exports, name => load(name, key));
    }
    return cache[key].exports;
}

load('app.js').bootstrap().catch(error => console.error('[易学助手]', error));
})();