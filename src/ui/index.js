'use strict';

const dialogCss = require('./dialogs.css');
const dashboardCss = require('./dashboard.css');
const questionCss = require('./question-panel.css');
const { element, button, brand } = require('./dom');
const createModalHost = require('./modal');
const createEntry = require('./entry');
const createDashboard = require('./dashboard');
const { createQuestionPanel } = require('./question-panel');
const { createMiniDock } = require('./mini-dock');

function createUi({ document, window, bank, access, settings, store, updates, answerCache, logoUrl = require('./logo'), onTokenSaved, openTab }) {
    const host = element(document, 'div', { id: 'yixue-ui-root' });
    host.style.cssText = 'all:initial!important;display:block!important;position:static!important;opacity:1!important;visibility:visible!important;transform:none!important;filter:none!important;';
    // 使用 Open Shadow DOM 彻底隔离脚本 UI 样式与宿主页面 CSS 冲突
    const shadow = typeof host.attachShadow === 'function' ? host.attachShadow({ mode: 'open' }) : host;
    const shadowResetCss = [
        ':host{all:initial!important;display:block!important;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:#1d1d1f;letter-spacing:0;text-align:left;-webkit-text-size-adjust:100%}',
        '.yixue-shadow-stage{pointer-events:none}',
        '.yixue-shadow-stage>*{pointer-events:auto}',
        '.yixue-shadow-stage button,.yixue-shadow-stage input,.yixue-shadow-stage select,.yixue-shadow-stage textarea{font:inherit}',
    ].join('\n');
    const style = element(document, 'style', { 'data-yixue-ui-style': '', text: [shadowResetCss, dialogCss, dashboardCss, questionCss].join('\n') });
    const root = element(document, 'div', { className: 'yixue-shadow-stage' });
    shadow.append(style, root);
    (document.body || document.documentElement).append(host);

    const modal = createModalHost({ document, window, root, logoUrl });
    const surfaces = new Set();
    let tokenFlight = null;
    let accessFlight = null;
    let disposed = false;
    let miniDock = null;

    const openExternalTab = url => {
        if (typeof openTab === 'function') return openTab(url);
        return window.open(url, '_blank', 'noopener,noreferrer');
    };
    async function finalizeToken(token) {
        await onTokenSaved?.(token);
        if (bank.getToken()) await Promise.all([bank.refreshBalance({ force: true }), bank.refreshCapabilities?.({ force: true })]);
        return token;
    }
    async function saved(value, forAccess = false) {
        const token = forAccess ? access.saveToken(value) : bank.setToken(String(value).trim()) || bank.getToken();
        return finalizeToken(token);
    }
    const connect = () => (typeof bank.authorizeWithOAuth === 'function'
        ? requestApiToken({ autoStartOAuth: true })
        : openExternalTab(bank.website?.() || 'https://tk.sanzwk.com'));

    function ensureMiniDock(labelOrOpts, onClick) {
        if (disposed) return null;
        if (!miniDock) {
            miniDock = createMiniDock({ document, window, root, logoUrl, settings, store });
        }
        const opts = typeof labelOrOpts === 'object' && labelOrOpts !== null
            ? labelOrOpts
            : { label: labelOrOpts || '打开易学助手', onExpand: onClick };
        return miniDock.show(opts);
    }
    function hideMiniDock() {
        miniDock?.hide();
    }
    function setMiniDockStatus(nextStatus) {
        miniDock?.setStatus(nextStatus);
    }
    const context = {
        document, window, root, host, bank, access, settings, store, updates, answerCache, logoUrl, modal, connect,
        saveToken: value => saved(value, true),
        showMiniDock: ensureMiniDock,
        hideMiniDock,
        setMiniDockStatus,
    };

    function track(surface) {
        surfaces.add(surface);
        if (surface.onCleanup) surface.onCleanup(() => surfaces.delete(surface));
        else {
            const destroy = surface.destroy;
            surface.destroy = (...args) => { surfaces.delete(surface); return destroy(...args); };
        }
        return surface;
    }

    function formatCountdown(seconds) {
        const s = Math.max(0, Math.floor(Number(seconds) || 0));
        const mm = String(Math.floor(s / 60)).padStart(2, '0');
        const ss = String(s % 60).padStart(2, '0');
        return `剩余 ${mm}:${ss}`;
    }

    function requestApiToken({ autoStartOAuth = false } = {}) {
        if (disposed) return Promise.resolve('');
        if (tokenFlight) return tokenFlight;
        tokenFlight = new Promise(resolve => {
            let oauthController = null;
            let unsubExternal = null;
            const initialToken = bank.getToken();
            const defaultWeb = bank.website?.() || 'https://tk.sanzwk.com';
            const dialog = modal.open({
                id: 'yixue-token-dialog',
                title: '连接题库',
                subtitle: '支持一键授权自动同步，也可直接手动粘贴完整 Token',
                compact: true,
                onClose: value => {
                    oauthController?.abort();
                    oauthController = null;
                    bank.cancelOAuth?.();
                    unsubExternal?.();
                    unsubExternal = null;
                    tokenFlight = null;
                    resolve(typeof value === 'string' ? value : '');
                },
            });

            const oauthStatus = element(document, 'div', { className: 'yx-oauth-status', hidden: true, role: 'status', 'aria-live': 'polite' });
            const oauthText = element(document, 'div', { text: '' });
            const oauthCode = element(document, 'span', { className: 'yx-oauth-code', text: '' });
            const oauthTimer = element(document, 'span', { className: 'yx-oauth-timer', text: '' });
            const copyCodeBtn = button(document, '复制短码', () => {
                const codeText = oauthCode.textContent || '';
                if (!codeText) return;
                try {
                    window.navigator?.clipboard?.writeText?.(codeText);
                    copyCodeBtn.textContent = '已复制';
                    window.setTimeout(() => { copyCodeBtn.textContent = '复制短码'; }, 1200);
                } catch (_) {}
            }, { className: 'yx-oauth-copy-code' });
            const oauthLink = element(document, 'a', { className: 'yx-oauth-link', href: defaultWeb, target: '_blank', rel: 'noopener noreferrer', text: '重新打开授权页 (tk.sanzwk.com)' });
            const oauthCodeRow = element(document, 'div', { className: 'yx-oauth-code-row', hidden: true }, [
                element(document, 'span', { text: '授权码：' }),
                oauthCode,
                copyCodeBtn,
                oauthTimer,
            ]);
            const oauthLinkRow = element(document, 'div', { className: 'yx-oauth-code-row', hidden: true }, [oauthLink]);
            oauthStatus.append(oauthCodeRow, oauthLinkRow, oauthText);

            const error = element(document, 'p', { className: 'yx-error', role: 'status' });
            const cancelOAuthBtn = button(document, '取消等待', () => {
                oauthController?.abort();
                oauthController = null;
                bank.cancelOAuth?.();
                oauthBtn.disabled = false;
                oauthBtn.textContent = '一键授权获取 Token';
                cancelOAuthBtn.hidden = true;
                oauthTimer.textContent = '';
                oauthText.textContent = '已取消本次等待，可重新点击一键授权或直接手动粘贴 Token。';
            }, { className: 'yx-button yx-quiet', hidden: true });

            const startOAuth = async () => {
                if (typeof bank.authorizeWithOAuth !== 'function') {
                    openExternalTab(defaultWeb);
                    return;
                }
                if (oauthController) return;
                error.textContent = '';
                oauthController = new AbortController();
                const currentController = oauthController;
                oauthBtn.disabled = true;
                oauthBtn.textContent = '正在申请授权…';
                oauthStatus.hidden = false;
                oauthCodeRow.hidden = true;
                oauthLinkRow.hidden = true;
                cancelOAuthBtn.hidden = false;
                oauthText.textContent = '正在向题库请求一次性授权码…';
                try {
                    const token = await bank.authorizeWithOAuth({
                        openTab: openExternalTab,
                        document,
                        signal: currentController.signal,
                        onOpened: ({ code, authorizeUrl, expiresIn }) => {
                            if (dialog.closed || currentController.signal.aborted) return;
                            oauthBtn.textContent = '等待授权确认中…';
                            oauthCode.textContent = code;
                            oauthTimer.textContent = formatCountdown(expiresIn);
                            oauthLink.href = authorizeUrl;
                            try { oauthLink.textContent = `重新打开授权页 (${new URL(authorizeUrl).hostname})`; } catch (_) {}
                            oauthCodeRow.hidden = false;
                            oauthLinkRow.hidden = false;
                            oauthText.textContent = '已打开授权页，请完成登录并点击「确认授权」，完成后自动同步。';
                        },
                        onTick: remainingSeconds => {
                            if (dialog.closed || currentController.signal.aborted) return;
                            oauthTimer.textContent = formatCountdown(remainingSeconds);
                        },
                        onStatus: info => {
                            if (dialog.closed || currentController.signal.aborted) return;
                            if (info?.status === 'pending' && Number.isFinite(info.remainingSeconds)) {
                                oauthTimer.textContent = formatCountdown(info.remainingSeconds);
                            } else if (info?.status === 'approved') {
                                oauthTimer.textContent = '已确认';
                                oauthText.textContent = '授权成功，正在同步账户额度…';
                            }
                        },
                    });
                    await finalizeToken(token);
                    if (oauthController === currentController) oauthController = null;
                    if (!dialog.closed) dialog.close(token);
                } catch (failure) {
                    if (oauthController === currentController) oauthController = null;
                    if (dialog.closed || currentController.signal.aborted || failure?.name === 'AbortError') return;
                    oauthBtn.disabled = false;
                    oauthBtn.textContent = '重新一键授权';
                    cancelOAuthBtn.hidden = true;
                    oauthTimer.textContent = '';
                    if (oauthCodeRow.hidden) oauthStatus.hidden = true;
                    else oauthText.textContent = '本次授权未完成，请点击上方按钮重新授权或手动粘贴 Token。';
                    error.textContent = failure?.message || '一键授权失败，请重试或手动粘贴 Token。';
                }
            };

            const oauthBtn = button(document, '一键授权获取 Token', () => void startOAuth(), { id: 'yixue-oauth-start', className: 'yx-button yx-primary' });
            const oauthBox = element(document, 'div', { className: 'yx-oauth-box' }, [
                element(document, 'p', { className: 'yx-oauth-copy', text: '点击下方按钮将打开题库授权页，完成注册或登录并确认授权后自动回传 Token，无需手动复制粘贴。' }),
                element(document, 'div', { className: 'yx-oauth-actions' }, [oauthBtn, cancelOAuthBtn]),
                oauthStatus,
            ]);

            const divider = element(document, 'div', { className: 'yx-oauth-divider', text: '或手动粘贴完整 Token' });
            const input = element(document, 'input', { id: 'yixue-api-token', className: 'yx-form-input', type: 'password', autocomplete: 'off', spellcheck: false, value: initialToken, 'aria-label': '搜题 API Token', placeholder: '粘贴完整 Token' });
            const save = button(document, '保存 Token', async () => {
                error.textContent = '';
                save.disabled = true;
                try {
                    oauthController?.abort();
                    oauthController = null;
                    bank.cancelOAuth?.();
                    const token = await saved(input.value);
                    if (!dialog.closed) dialog.close(token);
                }
                catch (failure) { error.textContent = failure?.message || 'Token 保存失败'; }
                finally { save.disabled = false; }
            }, { className: 'yx-button' });
            const unbind = initialToken && typeof bank.clearToken === 'function'
                ? button(document, '解绑当前账号', () => {
                    oauthController?.abort();
                    oauthController = null;
                    bank.cancelOAuth?.();
                    bank.clearToken({ reason: 'manual' });
                    input.value = '';
                    unbind.hidden = true;
                    error.textContent = '已解绑当前题库账号，可重新一键授权或粘贴新 Token。';
                }, { id: 'yixue-unbind-token', className: 'yx-button yx-danger-text' })
                : null;

            if (typeof bank.onBalanceChange === 'function') {
                unsubExternal = bank.onBalanceChange(() => {
                    const latest = bank.getToken();
                    if (!dialog.closed && !oauthController && latest && latest !== initialToken) {
                        dialog.close(latest);
                    }
                });
            }

            dialog.sheet.append(
                oauthBox,
                divider,
                input,
                error,
                element(document, 'div', { className: 'yx-input-row' }, [save, button(document, '取消', () => dialog.close(), { className: 'yx-button yx-quiet' }), unbind].filter(Boolean)),
            );
            input.addEventListener('keydown', event => { if (event.key === 'Enter' && !save.disabled) save.click(); });
            window.queueMicrotask(() => {
                if (dialog.closed) return;
                if (autoStartOAuth) void startOAuth();
                else input.focus();
            });
        });
        return tokenFlight;
    }

    function requestCourseAccess() {
        if (disposed) return Promise.resolve('');
        if (access.hasAccess()) return Promise.resolve(access.getDisplayToken());
        if (accessFlight) return accessFlight;
        accessFlight = new Promise(resolve => {
            let unsubExternal = null;
            const dialog = modal.open({
                id: 'yixue-access-dialog',
                title: '首次使用易学助手',
                subtitle: '选择本地模式，或一键授权连接题库账户开始使用',
                compact: true,
                onClose: value => {
                    unsubExternal?.();
                    unsubExternal = null;
                    accessFlight = null;
                    resolve(typeof value === 'string' ? value : '');
                },
            });
            if (typeof bank.onBalanceChange === 'function') {
                unsubExternal = bank.onBalanceChange(() => {
                    const latest = bank.getToken();
                    if (!dialog.closed && latest) dialog.close(latest);
                });
            }
            const choices = element(document, 'div', { className: 'yx-choice-grid' });
            const choice = (label, description, action) => element(document, 'div', { className: 'yx-choice' }, [button(document, label, action, { className: 'yx-button' }), element(document, 'small', { text: description })]);
            choices.append(
                choice('连接题库', '一键注册/登录授权并自动同步 Token（推荐）', async () => {
                    const token = await requestApiToken({ autoStartOAuth: true });
                    if (token && !dialog.closed) dialog.close(token);
                }),
                choice('手动填写 Token', '已有题库 API Token 时直接粘贴', async () => {
                    const token = await requestApiToken();
                    if (token && !dialog.closed) dialog.close(token);
                }),
                choice('随机生成 Token', '保存在本机，先使用视频和文档功能', () => { const token = access.createLocalToken(); dialog.close(token); }),
            );
            dialog.sheet.append(element(document, 'p', { className: 'yx-body-copy', text: '本地模式无需连接题库；需要参考答案时可随时一键授权或粘贴题库 Token。' }), choices);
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
        setMiniDockStatus,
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
            miniDock?.destroy();
            miniDock = null;
            modal.destroy();
            window.removeEventListener('yixue-course-ui-suppressed', closeSurfaces);
            host.remove();
        },
    };
}

module.exports = { createUi };
