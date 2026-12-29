'use strict';

const dialogCss = require('./dialogs.css');
const dashboardCss = require('./dashboard.css');
const questionCss = require('./question-panel.css');
const { element, button, brand } = require('./dom');
const createModalHost = require('./modal');
const createEntry = require('./entry');
const createDashboard = require('./dashboard');
const { createQuestionPanel } = require('./question-panel');

function createUi({ document, window, bank, access, settings, updates, answerCache, logoUrl = require('./logo'), onTokenSaved, openTab }) {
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

    function requestApiToken({ autoStartOAuth = false } = {}) {
        if (disposed) return Promise.resolve('');
        if (tokenFlight) return tokenFlight;
        tokenFlight = new Promise(resolve => {
            let oauthController = null;
            let unsubExternal = null;
            const initialToken = bank.getToken();
            const dialog = modal.open({
                id: 'yixue-token-dialog',
                title: '连接题库',
                subtitle: '支持一键授权自动同步，也可直接手动粘贴完整 Token',
                compact: true,
                onClose: value => {
                    oauthController?.abort();
                    oauthController = null;
                    unsubExternal?.();
                    unsubExternal = null;
                    tokenFlight = null;
                    resolve(typeof value === 'string' ? value : '');
                },
            });

            const oauthStatus = element(document, 'div', { className: 'yx-oauth-status', hidden: true, role: 'status', 'aria-live': 'polite' });
            const oauthText = element(document, 'div', { text: '' });
            const oauthCode = element(document, 'span', { className: 'yx-oauth-code', text: '' });
            const oauthLink = element(document, 'a', { className: 'yx-oauth-link', href: bank.website?.() || 'https://tk.sanzwk.com', target: '_blank', rel: 'noopener noreferrer', text: '重新打开授权页' });
            const oauthCodeRow = element(document, 'div', { className: 'yx-oauth-code-row', hidden: true }, [
                element(document, 'span', { text: '授权码：' }),
                oauthCode,
                oauthLink,
            ]);
            oauthStatus.append(oauthText, oauthCodeRow);

            const error = element(document, 'p', { className: 'yx-error', role: 'status' });
            const cancelOAuthBtn = button(document, '取消等待', () => {
                oauthController?.abort();
                oauthController = null;
                oauthBtn.disabled = false;
                oauthBtn.textContent = '一键授权获取 Token';
                cancelOAuthBtn.hidden = true;
                oauthText.textContent = '已取消本次等待，可重新点击一键授权或直接手动粘贴 Token。';
            }, { className: 'yx-button yx-quiet', hidden: true });

            const startOAuth = async () => {
                if (typeof bank.authorizeWithOAuth !== 'function') {
                    openExternalTab(bank.website?.() || 'https://tk.sanzwk.com');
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
                            oauthLink.href = authorizeUrl;
                            oauthCodeRow.hidden = false;
                            oauthText.textContent = `已打开授权页，请完成注册/登录并点击「确认授权」（约 ${Math.ceil(expiresIn / 60)} 分钟内有效），完成后将自动同步…`;
                        },
                        onStatus: info => {
                            if (dialog.closed || currentController.signal.aborted) return;
                            if (info?.status === 'pending' && Number.isFinite(info.remainingSeconds)) {
                                oauthText.textContent = `正在等待你在授权页点击「确认授权」…（剩余约 ${info.remainingSeconds} 秒）`;
                            } else if (info?.status === 'approved') {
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
                    const token = await saved(input.value);
                    if (!dialog.closed) dialog.close(token);
                }
                catch (failure) { error.textContent = failure?.message || 'Token 保存失败'; }
                finally { save.disabled = false; }
            }, { className: 'yx-button' });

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
                element(document, 'div', { className: 'yx-input-row' }, [save, button(document, '取消', () => dialog.close(), { className: 'yx-button yx-quiet' })]),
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
