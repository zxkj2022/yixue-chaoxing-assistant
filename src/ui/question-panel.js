'use strict';

const { element, button, brand, appendLog } = require('./dom');
const createMembershipView = require('./membership');
const createProductInfo = require('./product-info');

function maskToken(token) {
    if (!token) return '尚未连接题库';
    return token.length > 12 ? `${token.slice(0, 6)}••••${token.slice(-4)}` : '••••••••';
}

function createQuestionPanel(context, { title = '题目助手', onConnect, onRefresh, onAiToggle, onAutoNextToggle, onClipboardToggle, onPause, onAssistChange, showAutoNext = false, showClipboard = false, hideAccount = false }) {
    const { document, window, root, bank, settings, answerCache, logoUrl, connect, showMiniDock, hideMiniDock, setMiniDockStatus } = context;
    const panel = element(document, 'aside', { id: 'yixue-question-panel', className: 'yixue-question-panel', 'aria-label': title, 'data-yixue-course-ui': 'true' });
    const titleText = element(document, 'strong', { text: title });
    const header = element(document, 'div', { className: 'yixue-question-header' }, [brand(document, logoUrl, 'yixue-question-mark'), titleText]);
    const body = element(document, 'div', { className: 'yixue-question-body' });
    let minimized = false;
    let docked = false;
    const restoreFromDock = () => {
        if (!docked) return;
        docked = false;
        panel.hidden = false;
        hideMiniDock?.();
        resize();
    };
    const dockToggle = typeof showMiniDock === 'function' ? button(document, '◉', () => {
        docked = true;
        panel.hidden = true;
        showMiniDock({
            label: `展开 ${title}`,
            onExpand: restoreFromDock,
            onAssistChange,
            status: paused ? 'paused' : 'running',
        });
    }, { className: 'yixue-panel-icon yixue-dock-icon', 'aria-label': '收起到悬浮球', title: '收起到吸边悬浮球' }) : null;
    const minimize = button(document, '−', () => {
        minimized = !minimized;
        body.hidden = minimized;
        minimize.textContent = minimized ? '+' : '−';
        minimize.setAttribute('aria-label', minimized ? '展开面板' : '最小化面板');
        minimize.setAttribute('aria-expanded', String(!minimized));
        resize();
    }, { className: 'yixue-panel-icon', 'aria-label': '最小化面板', 'aria-expanded': 'true' });
    if (dockToggle) header.append(dockToggle);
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
    const clipboardToggle = (showClipboard || typeof onClipboardToggle === 'function') ? button(document, '允许复制', () => {
        const enabled = clipboardToggle.getAttribute('aria-checked') !== 'true';
        settings.set('unlockClipboard', enabled);
        clipboardToggle.setAttribute('aria-checked', String(enabled));
        onClipboardToggle?.(enabled);
    }, { className: 'yixue-panel-button yixue-ai-toggle', role: 'switch', 'aria-checked': String(settings.get('unlockClipboard', true) === true) }) : null;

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

    const attentionBanner = element(document, 'div', { className: 'yixue-attention-banner', role: 'alert', hidden: true });
    const attentionText = element(document, 'span', {});
    let attentionResolver = null;
    const attentionButton = button(document, '已处理，继续', () => {
        const resolve = attentionResolver;
        attentionResolver = null;
        attentionBanner.hidden = true;
        resolve?.();
    }, {});
    attentionBanner.append(attentionText, attentionButton);

    const primaryActions = element(document, 'div', { className: 'yixue-question-actions' }, hideAccount ? [pause] : [connectButton, refresh]);
    const secondaryActions = hideAccount ? null : element(document, 'div', { className: 'yixue-question-actions' }, [aiToggle, autoNextToggle, clipboardToggle, pause].filter(Boolean));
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
        body.append(attentionBanner, primaryActions, livePane, productInfo.element);
    } else {
        body.append(...[attentionBanner, token, membership.element, balance, usageLine, primaryActions, secondaryActions, tabsBar, livePane, recordWrap, productInfo.element].filter(Boolean));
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
        setAttention(hit, onResolve) {
            if (!hit) {
                attentionResolver = null;
                attentionBanner.hidden = true;
                if (docked) setMiniDockStatus?.(paused ? 'paused' : 'running');
                return;
            }
            attentionResolver = typeof onResolve === 'function' ? onResolve : null;
            attentionText.textContent = hit.label || '检测到需要人工处理的验证弹窗，请完成后继续。';
            attentionButton.hidden = !attentionResolver;
            attentionBanner.hidden = false;
            if (docked) setMiniDockStatus?.('attention');
        },
        log: (message, tone) => appendLog(document, logs, message, tone),
        setSummary(stats = {}) {
            const labels = { total: '共', completed: '完成', answered: '已填', matched: '命中', skipped: '跳过', failed: '失败' };
            summary.textContent = Object.entries(labels).filter(([key]) => stats[key] !== undefined).map(([key, label]) => `${label} ${stats[key]}`).join(' · ') || '等待处理题目';
            if (!hideAccount && bank.usageLabel) usageLine.textContent = bank.usageLabel();
        },
        isPaused: () => paused,
        setPaused: async (value, opts) => {
            await setPaused(value, opts);
            if (docked) setMiniDockStatus?.(paused ? 'paused' : 'running');
        },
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
            if (docked) { docked = false; hideMiniDock?.(); }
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
