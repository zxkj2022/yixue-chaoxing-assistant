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
    const connect = button(document, dashboard ? '连接题库' : '获取 Token', () => onConnect?.(), { id: `${prefix}-connect`, className: 'yx-refresh yx-account-link', title: '一键授权并自动同步题库 Token' });
    const tokenGuide = dashboard ? null : element(document, 'div', { className: 'yx-token-guide' }, [
        element(document, 'p', { text: '点击「获取 Token」在题库网站一键授权自动同步，也可从「脚本接入」复制粘贴完整 Token。' }), connect,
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

