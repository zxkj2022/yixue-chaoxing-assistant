'use strict';
const defaults = Object.freeze({
    doVideo: true, doDocument: true, doLive: true, doWork: true, doRenwu: false, doNoMission: false,
    doAI: true, autoSubmit: true, keepAwake: true, bgAudioKeepAlive: true,
    unlockClipboard: true, alertSound: true, alertNotify: true, discussTaskWait: false,
    // 本地后台守护进程（127.0.0.1:6503/add）仅支持在代码内手动开启，不在 UI 展示
    localDaemonEnabled: false, localDaemonUrl: 'http://127.0.0.1:6503/add',
    autoNextQuestion: true, autoMastery: false,
    assistVideo: true, assistAnswer: true,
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

