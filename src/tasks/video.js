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
