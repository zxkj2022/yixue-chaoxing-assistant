'use strict';
const { abortError, delay } = require('./primitives');
const { version: clientVersion } = require('../metadata.json');
const SEARCH_TIMEOUT_MS = 150000;
const AI_SEARCH_TIMEOUT_MS = 180000;
const SEARCH_RETRY_DELAY_MS = 5000;
const SEARCH_RETRY_TIMEOUT_MS = 30000;
const SEARCH_CONFLICT_RETRY_MS = 1500;
const SEARCH_RATE_LIMIT_BASE_MS = 2000;
const SEARCH_MAX_RETRIES = 2;
const DELIVERED_CACHE_LIMIT = 200;
const OAUTH_CLIENT_ID = 'app_ys_dcb264a867e45f67';
const OAUTH_WEBSITE = 'https://tk.sanzwk.com';
const OAUTH_ALLOWED_HOSTS = new Set(['tk.sanzwk.com', 'sanzwk.com']);
const isSafeAuthorizeUrl = raw => {
    try {
        const url = new URL(String(raw || ''));
        if (url.protocol !== 'https:' || url.username || url.password) return '';
        if (!OAUTH_ALLOWED_HOSTS.has(url.hostname.toLowerCase())) return '';
        if (!/^\/authorize\/?$/i.test(url.pathname) || !url.searchParams.get('code')?.trim()) return '';
        return url.href;
    } catch (_) {
        return '';
    }
};
const BANK_TYPE_ALIASES = Object.freeze({
    '0': 'single', single: 'single', choice: 'single', 单选题: 'single', 单选: 'single',
    '1': 'multiple', multiple: 'multiple', multi: 'multiple', 多选题: 'multiple', 多选: 'multiple', 不定项: 'multiple', 不定项选择: 'multiple', 不定项选择题: 'multiple',
    '2': 'fill', '8': 'fill', '9': 'fill', '10': 'fill', fill: 'fill', completion: 'fill', blank: 'fill', 'fill-in-the-blank': 'fill', 填空题: 'fill', 填空: 'fill', 填空客观题: 'fill',
    '3': 'judge', judge: 'judge', judgement: 'judge', judgment: 'judge', truefalse: 'judge', true_false: 'judge', tf: 'judge', 判断题: 'judge', 判断: 'judge',
    '4': 'answer', '5': 'answer', '6': 'answer', '7': 'answer', answer: 'answer', short: 'answer', short_answer: 'answer', essay: 'answer', subjective: 'answer', qa: 'answer',
    简答题: 'answer', 简答: 'answer', 问答题: 'answer', 问答: 'answer', 论述题: 'answer', 论述: 'answer', 名词解释: 'answer',
    计算题: 'answer', 计算: 'answer', 作文题: 'answer', 作文: 'answer', 主观题: 'answer', 主观: 'answer',
    连线题: 'answer', 连线: 'answer', 分录题: 'answer', 分录: 'answer', 资料题: 'answer', 资料: 'answer', 其他题: 'answer', 其它题: 'answer', 其他: 'answer', 其它: 'answer',
});
const EDITOR_NOISE_RE = /^(?:填写答案|请输入答案|作答区|答题区)\s*(?:段落|字体|字号|arial|\d+px|点击上传|\[媒体\]|上传附件|插入图片|公式)*|(?:段落\s*arial\s*\d+px|点击上传\s*x?\s*\[媒体\]|\[媒体\]\s*$)/i;
const EDITOR_NOISE_COMPACT = new Set(['填写答案', '请输入答案', '作答区', '答题区', '点击上传', '[媒体]', '段落arial16px', '上传附件']);
const cleanBankOptions = (rawOptions, type, toText) => {
    if (type === 'fill' || type === 'answer') return [];
    return rawOptions
        .map(value => toText(value).replace(/[\u200b\u200c\u200d\ufeff]/g, '').trim())
        .filter(text => {
            if (!text) return false;
            const compact = text.replace(/\s+/g, '').toLowerCase();
            if (EDITOR_NOISE_COMPACT.has(compact)) return false;
            return !(EDITOR_NOISE_RE.test(text) && /段落|arial|点击上传|\[媒体\]|填写答案|请输入答案|上传附件/i.test(text));
        });
};
// Standalone transport: the page code below consumes a normalized answer string.
function createQuestionBankClient({ request, getValue, setValue, deleteValue, fetchImpl, clearOnUnauthorized = false, toText = value => String(value ?? ''), now = () => Date.now() }) {
    const defaultBase = 'https://api.sanzwk.com';
    const legacyBase = 'https://tk.sanzwk.com';
    const canonicalBase = value => value === legacyBase ? defaultBase : value;
    const tokenKey = 'shenchanranToken';
    const pendingKey = 'yixuePendingSearches';
    const deliveredCache = new Map();
    const rememberDelivered = (key, value) => {
        if (deliveredCache.size >= DELIVERED_CACHE_LIMIT) deliveredCache.delete(deliveredCache.keys().next().value);
        deliveredCache.set(key, value);
    };
    let blocked = null;
    let usage = '尚未查询题目';
    let balance = null, balanceError = '', balanceIdentity = '', balanceEpoch = 0;
    let balanceFlight = null, balanceAttempt = null, balanceRetryAt = 0, balanceUpdatedAt = 0;
    const balanceListeners = new Set();
    const unauthorizedListeners = new Set();
    let compatibilityUntil = 0, compatibilityProbeAfter = 0, compatibilityFlight = null, routeEpoch = 0;
    const resetRoute = () => { routeEpoch++; compatibilityUntil = 0; compatibilityProbeAfter = 0; compatibilityFlight = null; };
    let capability = null, capabilityError = '', capabilityIdentity = '', capabilityFlight = null, capabilityAttempt = null, capabilityRetryAt = 0, capabilityUpdatedAt = 0, capabilityEpoch = 0;
    const aiReasons = { account_disabled: '账户未开启 AI，请到题库账户设置开启', plan_disallowed: '当前套餐不允许 AI', service_unavailable: 'AI 服务未就绪', unsupported_model: '当前 AI 模型暂不支持', insufficient_points: 'AI 所需积分不足', not_requested: '本次未请求 AI', answer_found: '普通题源已命中，无需 AI', cache_hit: '使用 AI 缓存结果', interrupted: 'AI 查询已中断', query_error: '查询异常，未完成 AI 查询', none: 'AI 可用' };
    const notifyBalance = () => { for (const listener of balanceListeners) { try { listener(); } catch (_) {} } };
    const notifyUnauthorized = info => { for (const listener of unauthorizedListeners) { try { listener(info); } catch (_) {} } };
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
    let knownToken = getToken();
    const clearCollection = () => {
        setValue('yixueSubmissionToken', '');
        setValue('yixueSubmissionConsent', false);
        setValue('yixueSubmissionSeen', '');
        for (const key of ['yixueSubmissionOwner', 'yixueSubmissionHistory', 'yixueSubmissionRetry', 'yixueSubmissionProvision', 'yixueSubmissionNext']) setValue(key, null);
    };
    const removeStoredToken = () => {
        if (typeof deleteValue === 'function') {
            try { deleteValue(tokenKey); return; } catch (_) {}
        }
        setValue(tokenKey, '');
    };
    const clearToken = ({ reason = 'manual', keepBlocked = false } = {}) => {
        const hadToken = Boolean(getToken() || knownToken);
        removeStoredToken();
        setValue(pendingKey, {});
        setValue('yixueTokenRevision', uuid());
        deliveredCache.clear();
        clearCollection();
        knownToken = '';
        usage = '尚未查询题目';
        if (!keepBlocked) blocked = null;
        resetBalance();
        if (reason === 'unauthorized' && hadToken) notifyUnauthorized({ reason, cleared: true });
        return hadToken;
    };
    const handleUnauthorized = (usedToken, endpoint, { keepBlocked = false } = {}) => {
        if (!usedToken || getToken() !== usedToken) return;
        if (clearOnUnauthorized) {
            clearToken({ reason: 'unauthorized', keepBlocked });
        } else {
            notifyUnauthorized({ reason: 'unauthorized', endpoint, cleared: false });
        }
    };
    const setToken = value => {
        if (!isValidToken(value)) throw new Error('请完整复制题库「脚本接入」中的 Token；支持新版无前缀 Token，也兼容已有 ys_、tk_ Token。');
        if (value !== getToken()) {
            setValue(pendingKey, {});
            setValue('yixueTokenRevision', uuid());
            deliveredCache.clear();
            clearCollection();
            usage = '尚未查询题目';
            resetBalance();
        }
        setValue(tokenKey, value);
        setValue('yixueApiTokenOrigin', defaultBase);
        knownToken = value;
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
                if (response.status === 401) handleUnauthorized(token, '/api/v1/capabilities');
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
            const memberUntil = data?.member_until ?? 0;
            const valid = response.status === 200 && response.body?.code === 'OK' && response.body.cost === 0 && data &&
                Number.isSafeInteger(data.points) && data.points >= 0 && typeof data.member === 'boolean' &&
                Number.isFinite(memberUntil) && memberUntil >= 0 && memberUntil <= 8640000000000 &&
                Number.isSafeInteger(data.daily_limit) && data.daily_limit >= 0 &&
                Number.isSafeInteger(data.daily_remaining) && data.daily_remaining >= 0 && data.daily_remaining <= data.daily_limit;
            if (valid) {
                balance = { points: data.points, member: data.member, member_until: memberUntil, daily_limit: data.daily_limit, daily_remaining: data.daily_remaining };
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
                if (response.status === 401) handleUnauthorized(token, '/api/v1/balance');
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
        const rawType = toText(input.type).trim().toLowerCase();
        const type = Object.hasOwn(BANK_TYPE_ALIASES, rawType) ? BANK_TYPE_ALIASES[rawType] : 'unknown';
        const rawOptions = Array.isArray(input.options) ? input.options : typeof input.options === 'string' ? input.options.split(/\r?\n/) : [];
        const query = {
            title: toText(input.title).trim(),
            options: cleanBankOptions(rawOptions, type, toText),
            type,
            use_ai: input.use_ai === true,
        };
        const aiModel = typeof input.ai_model === 'string' ? input.ai_model.trim() : '';
        if (query.use_ai && aiModel) query.ai_model = aiModel;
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
        let timeoutRetried = false;
        for (let retry = 0; retry < SEARCH_MAX_RETRIES && sameAccount(); ) {
            let waitMs = 0;
            let retryTimeout = query.use_ai ? AI_SEARCH_TIMEOUT_MS : SEARCH_TIMEOUT_MS;
            if (response.reason === 'timeout' && !timeoutRetried) {
                timeoutRetried = true;
                waitMs = SEARCH_RETRY_DELAY_MS;
                retryTimeout = SEARCH_RETRY_TIMEOUT_MS;
                onTimeoutRetry?.(waitMs);
            } else if (response.status === 409) {
                retry++;
                waitMs = SEARCH_CONFLICT_RETRY_MS;
            } else if (response.status === 429) {
                waitMs = SEARCH_RATE_LIMIT_BASE_MS * (2 ** retry) + Math.floor(Math.random() * 600);
                retry++;
            } else {
                break;
            }
            await delay(waitMs, signal);
            if (!sameAccount()) break;
            if (blocked) return blocked;
            if (readPendingKey(getValue(pendingKey, {})[identity]) !== idempotencyKey) return failure('原请求的状态已有更新，请核对现有查询结果。');
            response = await sendSearch(retryTimeout);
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
        const messages = { 401: '搜题 Token 无效或已撤销，请点击“连接题库”重新授权或设置。', 402: '题库额度不足，请到题库网站充值后刷新额度再试。', 403: '账户停用或当前查询未获授权，请到题库网站查看。', 429: '题库查询过于频繁，请稍后重试。' };
        if (messages[response.status]) {
            if (response.status !== 429) forget();
            blocked = fail(messages[response.status], true);
            if (response.status === 401) handleUnauthorized(token, '/api/v1/search', { keepBlocked: true });
            return blocked;
        }
        if (response.status === 422) { forget(); return fail('题目字段或请求标识未通过题库校验。'); }
        if (response.status === 409) return fail('原查询仍在处理，请稍后重试；请求标识已保留。');
        if (response.status !== 200 || !response.body) return fail(requestErrorLabel(response) + '查询结果尚未确认；请重试原题，脚本会复用请求标识，避免重复扣费。');
        if (Object.hasOwn(body, 'protocol_version') && body.protocol_version !== '1') {
            blocked = fail('题库协议版本不匹配，请更新脚本或联系题库管理员；请求标识已保留。', true, 'protocol-mismatch');
            return blocked;
        }
        if (body.code === 'ALREADY_DELIVERED') {
            forget();
            const cached = deliveredCache.get(idempotencyKey);
            if (cached) return { ...cached };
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
        const result = {
            code: 1,
            data: answerFormat === 'letters' || query.type === 'answer' ? answer.answer : answer.answer.replaceAll('###', '#!#'),
            answer_format: answerFormat,
            msg: metadata.is_ai === true ? 'ai' : '',
            cost: metadata.cost,
            bucket: metadata.bucket,
            analysis: typeof answer.analysis === 'string' ? answer.analysis : '',
            metadata,
        };
        rememberDelivered(idempotencyKey, result);
        return result;
    };
    let oauthSession = 0;
    const cancelOAuth = () => { oauthSession += 1; };
    const oauthJsonRequest = (path, { method = 'GET', body, timeout = 15000, signal } = {}) => {
        const origin = defaultBase;
        const url = origin + path;
        const headers = { Accept: 'application/json' };
        if (body !== undefined) headers['Content-Type'] = 'application/json';
        if (typeof request === 'function') {
            return new Promise(resolve => {
                let handle, settled = false;
                const finish = result => { if (!settled) { settled = true; clearTimeout(timer); signal?.removeEventListener('abort', cancel); resolve({ origin, ...result }); } };
                const cancel = () => { finish({ status: 0, aborted: true }); try { handle?.abort(); } catch (_) {} };
                const timer = setTimeout(() => { finish({ status: 0, reason: 'timeout' }); try { handle?.abort(); } catch (_) {} }, timeout);
                if (signal?.aborted) { cancel(); return; }
                signal?.addEventListener('abort', cancel, { once: true });
                try {
                    handle = request({
                        method, url, headers, anonymous: true, redirect: 'error', timeout,
                        ...(body === undefined ? {} : { data: JSON.stringify(body) }),
                        onload: response => {
                            try {
                                if (response.finalUrl && new URL(response.finalUrl).origin !== origin) return finish({ status: 0, reason: 'redirect' });
                                const payload = JSON.parse(response.responseText || '{}');
                                finish({ status: response.status, body: payload && typeof payload === 'object' ? payload : {} });
                            } catch (_) { finish({ status: response.status || 0, reason: 'format' }); }
                        },
                        onerror: error => finish({ status: 0, reason: classifyRequestError(error) }),
                        ontimeout: () => finish({ status: 0, reason: 'timeout' }),
                        onabort: () => finish({ status: 0, reason: 'aborted' }),
                    });
                } catch (error) { finish({ status: 0, reason: classifyRequestError(error) }); }
            });
        }
        const fetcher = typeof fetchImpl === 'function' ? fetchImpl : (typeof fetch === 'function' ? fetch : null);
        if (!fetcher) return Promise.resolve({ origin, status: 0, reason: 'network' });
        const controller = new AbortController();
        let timedOut = false;
        const onAbort = () => controller.abort();
        if (signal?.aborted) return Promise.resolve({ origin, status: 0, aborted: true });
        signal?.addEventListener('abort', onAbort, { once: true });
        const timer = setTimeout(() => { timedOut = true; controller.abort(); }, timeout);
        return Promise.resolve(fetcher(url, {
            method, mode: 'cors', credentials: 'omit', headers,
            ...(body === undefined ? {} : { body: JSON.stringify(body) }),
            signal: controller.signal,
        })).then(async resp => {
            const raw = await resp.text();
            try {
                const payload = JSON.parse(raw || '{}');
                return { origin, status: resp.status, body: payload && typeof payload === 'object' ? payload : {} };
            } catch (_) { return { origin, status: resp.status || 0, reason: 'format' }; }
        }, error => ({
            origin, status: 0,
            ...(signal?.aborted ? { aborted: true } : { reason: timedOut ? 'timeout' : classifyRequestError(error) }),
        })).finally(() => { clearTimeout(timer); signal?.removeEventListener('abort', onAbort); });
    };
    const startOAuthDeviceFlow = async ({ signal, clientId = OAUTH_CLIENT_ID } = {}) => {
        const bodyPayload = clientId ? { client_id: String(clientId).trim() } : {};
        const response = await oauthJsonRequest('/api/v1/oauth/device-code', { method: 'POST', body: bodyPayload, timeout: 15000, signal });
        if (response.aborted || signal?.aborted) throw abortError('已取消授权');
        if (response.status === 429) throw new Error('授权请求过于频繁，请稍后再试或直接手动粘贴 Token。');
        if (response.status !== 200 || !response.body) {
            const detail = typeof response.body?.detail === 'string' ? response.body.detail : '';
            throw new Error(detail || requestErrorLabel(response, '申请授权码失败，请稍后重试。'));
        }
        const deviceCode = typeof response.body.device_code === 'string' ? response.body.device_code.trim() : '';
        const code = typeof response.body.code === 'string' ? response.body.code.trim() : '';
        const authorizeUrl = isSafeAuthorizeUrl(response.body.authorize_url);
        if (!deviceCode || !code || !authorizeUrl) {
            throw new Error('题库返回的授权地址或授权码无效，请稍后重试。');
        }
        const expiresIn = Math.max(30, Math.min(1800, Number(response.body.expires_in) || 300));
        const interval = Math.max(2, Math.min(30, Number(response.body.interval) || 2));
        return { deviceCode, code, authorizeUrl, expiresIn, interval, origin: response.origin };
    };
    const pollOAuthDeviceToken = async (deviceCode, { signal } = {}) => {
        const response = await oauthJsonRequest('/api/v1/oauth/token?device_code=' + encodeURIComponent(String(deviceCode || '')), { method: 'GET', timeout: 15000, signal });
        if (response.aborted || signal?.aborted) throw abortError('已取消授权');
        if (response.status === 429) return { status: 'rate_limited' };
        if (response.status === 200 && response.body) {
            const status = response.body.status;
            if (status === 'approved') {
                const token = typeof response.body.token === 'string' ? response.body.token.trim() : '';
                if (!isValidToken(token)) throw new Error('题库返回的授权 Token 格式无效，请重新授权。');
                return { status: 'approved', token };
            }
            if (status === 'expired') return { status: 'expired' };
            if (status === 'pending') return { status: 'pending' };
        }
        if (response.status === 0 || response.status >= 500) {
            return { status: 'retryable_error', message: requestErrorLabel(response) };
        }
        const detail = typeof response.body?.detail === 'string' ? response.body.detail : '';
        throw new Error(detail || requestErrorLabel(response, '查询授权状态失败，请重试。'));
    };
    const waitPollWindow = (ms, { signal, wait, document: doc, lastPollAt } = {}) => {
        if (!doc || typeof doc.addEventListener !== 'function') return wait(ms, signal);
        return new Promise((resolve, reject) => {
            let done = false;
            const cleanup = () => {
                if (done) return;
                done = true;
                clearTimeout(timer);
                signal?.removeEventListener('abort', onAbort);
                doc.removeEventListener('visibilitychange', onVisible);
            };
            const onAbort = () => { cleanup(); reject(signal?.reason || abortError('已取消授权')); };
            const onVisible = () => {
                if (doc.hidden) return;
                if (now() - (lastPollAt || 0) >= 1500) { cleanup(); resolve(); }
            };
            if (signal?.aborted) { onAbort(); return; }
            const timer = setTimeout(() => { cleanup(); resolve(); }, ms);
            signal?.addEventListener('abort', onAbort, { once: true });
            doc.addEventListener('visibilitychange', onVisible);
        });
    };
    const authorizeWithOAuth = async ({ openTab, onOpened, onStatus, onTick, signal, wait = delay, document: doc, clientId = OAUTH_CLIENT_ID } = {}) => {
        const sid = ++oauthSession;
        const isCancelled = () => sid !== oauthSession || Boolean(signal?.aborted);
        const flow = await startOAuthDeviceFlow({ signal, clientId });
        if (isCancelled()) throw abortError('已取消授权');
        onOpened?.({ code: flow.code, authorizeUrl: flow.authorizeUrl, expiresIn: flow.expiresIn, interval: flow.interval });
        try { openTab?.(flow.authorizeUrl); } catch (_) {}
        const deadline = now() + flow.expiresIn * 1000;
        let pollMs = Math.max(2000, flow.interval * 1000);
        let transientErrors = 0;
        let lastPollAt = now();
        const emitTick = () => {
            const left = Math.max(0, Math.ceil((deadline - now()) / 1000));
            onTick?.(left);
            return left;
        };
        emitTick();
        const tickTimer = typeof onTick === 'function' && wait === delay ? setInterval(() => { if (!isCancelled()) emitTick(); }, 1000) : null;
        try {
            while (now() < deadline) {
                if (isCancelled()) throw abortError('已取消授权');
                const remainingMs = Math.min(pollMs, Math.max(100, deadline - now()));
                await waitPollWindow(remainingMs, { signal, wait, document: doc, lastPollAt });
                if (isCancelled()) throw abortError('已取消授权');
                lastPollAt = now();
                const polled = await pollOAuthDeviceToken(flow.deviceCode, { signal });
                if (isCancelled()) throw abortError('已取消授权');
                if (polled.status === 'approved') {
                    setToken(polled.token);
                    onStatus?.({ status: 'approved' });
                    return polled.token;
                }
                if (polled.status === 'expired') {
                    onStatus?.({ status: 'expired' });
                    throw new Error('授权已过期或被取消，请重新发起授权。');
                }
                if (polled.status === 'rate_limited') {
                    pollMs = Math.min(10000, Math.round(pollMs * 2));
                    const remainingSeconds = emitTick();
                    onStatus?.({ status: 'pending', remainingSeconds });
                    continue;
                }
                if (polled.status === 'retryable_error') {
                    transientErrors++;
                    if (transientErrors >= 5) throw new Error(polled.message || '网络连接异常，未能获取授权结果。');
                    pollMs = Math.min(10000, pollMs + 2000);
                    const remainingSeconds = emitTick();
                    onStatus?.({ status: 'pending', remainingSeconds });
                    continue;
                }
                transientErrors = 0;
                const remainingSeconds = emitTick();
                onStatus?.({ status: 'pending', remainingSeconds });
            }
            onStatus?.({ status: 'expired' });
            throw new Error('等待授权超时，请重新点击一键授权。');
        } finally {
            if (tickTimer !== null) clearInterval(tickTimer);
        }
    };
    const syncExternalToken = () => {
        const latest = getToken();
        const nextIdentity = currentBalanceIdentity();
        const changed = latest !== knownToken
            || (balanceIdentity && balanceIdentity !== nextIdentity)
            || (capabilityIdentity && capabilityIdentity !== nextIdentity)
            || (!balanceIdentity && Boolean(latest));
        if (!changed) return false;
        knownToken = latest;
        blocked = null;
        deliveredCache.clear();
        usage = '尚未查询题目';
        resetBalance();
        if (latest) {
            void refreshBalance().catch(() => {});
            void refreshCapabilities().catch(() => {});
        }
        return true;
    };
    return {
        base, routeState, website: () => OAUTH_WEBSITE, oauthClientId: OAUTH_CLIENT_ID,
        getToken, setToken, clearToken, isValidToken, syncExternalToken, search, usageLabel: () => usage, resume: () => { blocked = null; },
        startOAuthDeviceFlow, pollOAuthDeviceToken, authorizeWithOAuth, cancelOAuth,
        refreshBalance, balanceState, balanceLabel, refreshCapabilities, capabilitiesState, capabilitiesLabel,
        onBalanceChange: listener => { balanceListeners.add(listener); return () => balanceListeners.delete(listener); },
        onUnauthorized: listener => { unauthorizedListeners.add(listener); return () => unauthorizedListeners.delete(listener); },
        health: async () => { const result = await jsonRequest('/api/health', { timeout: 10000 }); return result.status === 200 && result.body?.status === 'ok'; },
        provisionSubmission: () => jsonRequest('/api/submission-tokens/provision', { method: 'POST', token: getToken(), body: {}, timeout: 15000 }),
        submitQuestions: (token, body, idempotencyKey) => jsonRequest('/api/question-submissions', { method: 'POST', token, body, idempotencyKey, timeout: 15000 }),
    };
}

module.exports = createQuestionBankClient;

