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
const { classifyZhihuishu, createZhihuishuStudy, setupPolymasPreviewBridge, parseZhihuishuLobbyCourses } = require('./platform/zhihuishu');
const { createMasteryController } = require('./platform/zhihuishu-mastery');
const createScreenAwake = require('./core/screen-awake');
const { createCourseActivity } = require('./core/course-activity');
const { createChapterVisits, isVisitEnabled } = require('./platform/chapter-visits');
const { prepareVideoSession } = require('./platform/video-session');
const { createScriptGuard } = require('./core/script-guard');
const { createUpdateChecker } = require('./core/updates');
const { createClipboardUnlock } = require('./core/clipboard-unlock');
const { createAttentionGuard } = require('./core/attention-guard');
const { createCourseQueue, parseChaoxingCourseList, zhihuishuCourseKey } = require('./core/course-queue');
const { matchExternalPlatform } = require('./platform/registry');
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
    const external = zhihuishu ? null : matchExternalPlatform(location.href);
    const route = external ? `ext-${external.mode}`
        : zhihuishu === 'work' ? 'work'
        : (zhihuishu === 'exam' || zhihuishu === 'questions') ? 'exam'
        : zhihuishu ? 'zhihuishu-' + zhihuishu
        : classifyPage(location.href);
    const reviewPage = !external && (isReviewPath(location.href) || (['work', 'exam', 'other'].includes(route) && isReviewDocument(document)));
    const questionPage = reviewPage || ['work', 'exam', 'zhihuishu-study', 'ext-quiz'].includes(route) || /\/(?:work\/phone\/work|modules\/work\/index\.html|page\/quiz\/stu\/answerQuestion2)/.test(location.pathname);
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
    const store = {
        read: (key, fallback) => GM_getValue(key, fallback),
        write: (key, value) => GM_setValue(key, value),
        remove: key => (typeof GM_deleteValue === 'function' ? GM_deleteValue(key) : GM_setValue(key, '')),
    };
    const settings = createSettings(store);
    const bank = createQuestionBankClient({
        request: typeof GM_xmlhttpRequest === 'function' ? details => GM_xmlhttpRequest(details) : undefined,
        getValue: store.read,
        setValue: store.write,
        deleteValue: store.remove,
        clearOnUnauthorized: true,
        toText,
    });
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
    const openTab = url => {
        if (typeof GM_openInTab === 'function') return GM_openInTab(url, { active: true, insert: true });
        return window.open(url, '_blank', 'noopener,noreferrer');
    };
    ui = createUi({ document, window, bank, access, settings, store, updates, answerCache, openTab, onTokenSaved: () => collection.send() });
    if (typeof GM_addValueChangeListener === 'function') {
        try {
            const tokenListenerId = GM_addValueChangeListener('shenchanranToken', (_name, _oldValue, _newValue, remote) => {
                if (remote !== false && bank.syncExternalToken?.() && bank.getToken()) void collection.send().catch(() => {});
            });
            lifetime.add(() => {
                if (typeof GM_removeValueChangeListener === 'function' && tokenListenerId !== undefined) {
                    try { GM_removeValueChangeListener(tokenListenerId); } catch (_) {}
                }
            });
        } catch (_) {}
    }
    lifetime.listen(document, 'visibilitychange', () => {
        if (!document.hidden && bank.syncExternalToken?.() && bank.getToken()) void collection.send().catch(() => {});
    });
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

    let clipboard = null;
    if (['work', 'exam', 'zhihuishu-study', 'study', 'ext-study', 'ext-quiz'].includes(route)) {
        clipboard = createClipboardUnlock({ document, window, unsafeWindow: unwrapWindow(unsafeWindow), enabled: settings.get('unlockClipboard', true) });
        lifetime.add(() => clipboard.destroy());
    }

    if (external) {
        const fetchBytes = url => new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                method: 'GET', url, responseType: 'arraybuffer', timeout: 12000,
                onload: res => {
                    if (res.status >= 200 && res.status < 300 && res.response) resolve(new Uint8Array(res.response));
                    else reject(new Error('HTTP ' + res.status));
                },
                onerror: () => reject(new Error('字体加载失败')),
                ontimeout: () => reject(new Error('字体加载超时')),
            });
        });
        if (external.id === 'welearn' && external.mode === 'frame') {
            const { setupWelearnFrameBridge } = require('./platform/welearn');
            lifetime.add(setupWelearnFrameBridge({ document, window, settings, bank, answerCache, unsafeWindow: unwrapWindow(unsafeWindow) }));
            return;
        }
        if ((external.id === 'yuketang' || external.id === 'xuetangx') && window !== window.top) {
            const { isYktExamOrigin, setupYktExamFrameBridge } = require('./platform/yuketang');
            if (isYktExamOrigin(location.href)) {
                lifetime.add(setupYktExamFrameBridge({ document, window, settings, store, bank, answerCache, unsafeWindow: unwrapWindow(unsafeWindow), fetchBytes }));
                return;
            }
        }
        const controller = new AbortController(); activeController = controller;
        let study = null;
        let yktExamBridge = null;
        const panel = ui.showQuestionPanel({
            title: `${external.name}学习助手`,
            showClipboard: external.mode !== 'entry',
            onClipboardToggle: enabled => clipboard?.update(enabled),
            onPause: paused => study?.pause?.(paused),
            onAssistChange: (kind, enabled) => {
                if (kind === 'video') study?.pause?.(!enabled);
                if (kind === 'answer') yktExamBridge?.sync?.();
            },
            onConnect: () => ui.requestApiToken(),
            onRefresh: () => bank.refreshBalance({ force: true }),
            onAiToggle: enabled => settings.set('doAI', enabled),
        });
        lifetime.add(bank.onUnauthorized(() => panel.log('题库 Token 已失效或被撤销，本地凭据已自动清理，请点击「连接题库」重新一键授权。', 'warning')));
        if (external.id === 'yuketang' && window === window.top) {
            const { createYktExamHostBridge } = require('./platform/yuketang');
            yktExamBridge = createYktExamHostBridge({ document, window, settings, bank, onLog: panel.log, onSummary: res => panel.setSummary(res) });
            lifetime.add(() => yktExamBridge.stop());
        }
        if (external.mode === 'entry') {
            panel.log(`已识别 ${external.name}，请进入具体课程学习页或作业/考试页后使用。`);
            return;
        }
        const extAwake = createScreenAwake({ document, window });
        lifetime.add(() => extAwake.destroy());
        const extAttention = createAttentionGuard({
            document, window, settings, platform: external.id,
            onDetect: hit => panel.setAttention?.(hit, () => extAttention.markResolved()),
            onResolve: () => panel.setAttention?.(null),
            onLog: (msg, tone) => panel.log(msg, tone),
        });
        lifetime.add(() => extAttention.destroy());
        const extQueue = createCourseQueue({ platform: external.id, store, window });
        lifetime.add(() => extQueue.destroy());
        const adapter = external.create({
            document, window, settings, store, bank, answerCache,
            unsafeWindow: unwrapWindow(unsafeWindow),
            attentionGuard: extAttention, fetchBytes, signal: controller.signal,
            onLog: panel.log,
            onQuestionProgress: item => panel.setQuestionState?.(item),
            waitIfPaused: panel.waitIfPaused,
            emit: event => {
                if (event.type === 'log') panel.log(event.message, event.tone);
                if (event.type === 'pauseSync') void panel.setPaused(event.paused, { notify: false });
                if (event.type === 'state') {
                    const map = { stopped: '已停止', paused: '已暂停', blocked: '等待验证', waiting: '等待加载', playing: '正在学习', ended: '本节结束', finished: '已遍历完成', switching: '正在切换' };
                    const statusEl = (panel.bodyElement || panel.element).querySelector('[role="status"]');
                    if (statusEl) statusEl.textContent = map[event.status] || '等待开始';
                    extAwake.update({ enabled: settings.get('keepAwake', true), running: event.running && !event.paused });
                    if (event.status === 'finished' && extQueue.snapshot().status === 'running' && extQueue.isOwner()) {
                        const next = extQueue.advance('done', '已遍历完成');
                        if (next?.url) {
                            panel.log(`${external.name}当前课程完成，3 秒后跳转下一门：${next.name}`, 'success');
                            window.setTimeout(() => { window.location.href = next.url; }, 3000);
                        } else panel.log(`${external.name}多课队列已全部完成！`, 'success');
                    }
                }
            },
        });
        const quiz = adapter.createQuiz();
        const runQuiz = async () => {
            if (!guard.check()) return;
            if (!bank.getToken()) { panel.log('题库未连接，请先点击“连接题库”保存 Token。', 'warning'); return; }
            bank.resume?.();
            const res = await quiz.run(document, { signal: controller.signal });
            panel.setSummary(res);
            panel.log(res.answered ? `已填写 ${res.answered}/${res.total} 题参考答案，最终提交请由你核对确认。` : '未确认填写答案，请查看题目日志或检查题型与 Token。', res.answered ? 'info' : 'warning');
        };
        const actions = document.createElement('div'); actions.className = 'yixue-question-actions';
        if (external.mode === 'study') {
            study = adapter.createStudy();
            lifetime.add(() => study.destroy());
            const queueBar = document.createElement('div'); queueBar.className = 'yixue-question-actions';
            const queueStatus = document.createElement('p'); queueStatus.className = 'yixue-question-usage';
            const curEntry = () => ({ key: adapter.courseKey(location.href), name: document.title.replace(/[-_|].*$/, '').trim() || external.name + '课程', url: location.href });
            for (const [label, fn] of [
                ['开始学习', () => { void panel.setPaused(false, { notify: false }); extAwake.update({ enabled: settings.get('keepAwake', true), running: true }); study.start(); }],
                ['下一节', () => study.next()],
                ['停止学习', () => { extQueue.stop(); study.stop(); extAwake.update({ running: false }); void panel.setPaused(false, { notify: false }); }],
                ['查询当前题目', () => void runQuiz().catch(err => panel.log(err.message, 'warning'))],
            ]) {
                const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'yixue-panel-button'; btn.textContent = label;
                btn.addEventListener('click', fn); actions.append(btn);
            }
            const addBtn = document.createElement('button'); addBtn.type = 'button'; addBtn.className = 'yixue-panel-button'; addBtn.textContent = '加入队列';
            addBtn.addEventListener('click', () => panel.log(extQueue.add(curEntry()) ? `已将当前${external.name}课程加入队列。` : '该课程已在队列中。'));
            const runQBtn = document.createElement('button'); runQBtn.type = 'button'; runQBtn.className = 'yixue-panel-button'; runQBtn.textContent = '队列连刷';
            runQBtn.addEventListener('click', () => {
                if (extQueue.snapshot().status === 'running') { extQueue.stop(); panel.log(`已停止${external.name}多课队列。`); return; }
                if (!extQueue.snapshot().items.length) extQueue.add(curEntry());
                const started = extQueue.start();
                if (!started.ok) { panel.log('另一个标签页正在运行该平台队列。', 'warning'); return; }
                if (started.item.key === adapter.courseKey(location.href)) { extAwake.update({ enabled: settings.get('keepAwake', true), running: true }); study.start(); }
                else if (started.item.url) window.location.href = started.item.url;
            });
            const clearBtn = document.createElement('button'); clearBtn.type = 'button'; clearBtn.className = 'yixue-panel-button'; clearBtn.textContent = '清空队列';
            clearBtn.addEventListener('click', () => { extQueue.clear(); panel.log(`已清空${external.name}多课队列。`); });
            queueBar.append(addBtn, runQBtn, clearBtn);
            lifetime.add(extQueue.subscribe(snap => {
                runQBtn.textContent = snap.status === 'running' ? '停止队列' : '队列连刷';
                const done = snap.items.filter(item => item.status === 'done').length;
                queueStatus.textContent = snap.items.length ? `${external.name}多课队列：已完成 ${done}/${snap.items.length} 门${snap.status === 'running' ? '（连刷中）' : ''}` : '';
            }));
            (panel.bodyElement || panel.element.querySelector('.yixue-question-body')).prepend(actions, queueBar, queueStatus);
            panel.log(`已识别 ${external.name} 学习页面，点击“开始学习”运行。`);
            const initSnap = extQueue.snapshot();
            if (initSnap.status === 'running' && !initSnap.ownedByOther && extQueue.currentItem()?.key === adapter.courseKey(location.href) && extQueue.claimOwnership()) {
                panel.log(`检测到进行中的${external.name}队列，自动继续学习。`);
                extAwake.update({ enabled: settings.get('keepAwake', true), running: true });
                study.start();
            }
        } else {
            const queryBtn = document.createElement('button'); queryBtn.type = 'button'; queryBtn.className = 'yixue-panel-button'; queryBtn.textContent = '查询并填写当前页';
            queryBtn.addEventListener('click', async () => { queryBtn.disabled = true; try { await runQuiz(); } finally { queryBtn.disabled = false; } });
            actions.append(queryBtn);
            (panel.bodyElement || panel.element.querySelector('.yixue-question-body')).prepend(actions);
            panel.log(`已识别 ${external.name} 答题页面（默认只填不自动交卷）。`);
            if (bank.getToken() && !restored) void runQuiz().catch(err => panel.log(err.message, 'warning'));
        }
        return;
    }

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
                    if (settings.get('unlockClipboard', true)) {
                        const frameClip = createClipboardUnlock({ document: frame.contentDocument, window: frame.contentWindow, unsafeWindow: unwrapWindow(frame.contentWindow), enabled: true });
                        lifetime.add(() => frameClip.destroy());
                    }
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
        const panel = ui.showQuestionPanel({
            title: '智慧树学习助手',
            showClipboard: route === 'zhihuishu-study',
            onClipboardToggle: enabled => clipboard?.update(enabled),
            onPause: paused => study?.pause(paused),
            onAssistChange: (kind, enabled) => { if (kind === 'video') study?.pause(!enabled); },
            onConnect: () => ui.requestApiToken(),
        });
        lifetime.add(bank.onUnauthorized(() => panel.log('题库 Token 已失效或被撤销，本地凭据已自动清理，请点击「连接题库」重新一键授权。', 'warning')));
        const zhsQueue = createCourseQueue({ platform: 'zhihuishu', store, window });
        lifetime.add(() => zhsQueue.destroy());
        const queueBar = document.createElement('div'); queueBar.className = 'yixue-question-actions';
        const queueStatus = document.createElement('p'); queueStatus.className = 'yixue-question-usage';
        if (route === 'zhihuishu-entry') {
            const importBtn = document.createElement('button'); importBtn.type = 'button'; importBtn.className = 'yixue-panel-button'; importBtn.textContent = '导入全部课程';
            importBtn.addEventListener('click', () => {
                const courses = parseZhihuishuLobbyCourses({ document, window });
                if (!courses.length) {
                    panel.log('未在当前大厅读取到未完成课程，请滚动加载课程列表后再试，或进入具体课程页加入队列。', 'warning');
                    return;
                }
                const added = zhsQueue.addMany(courses);
                panel.log(`已扫描到 ${courses.length} 门未完成课程，新增 ${added} 门进入智慧树多课队列。`, 'success');
            });
            const runLobbyQueueBtn = document.createElement('button'); runLobbyQueueBtn.type = 'button'; runLobbyQueueBtn.className = 'yixue-panel-button'; runLobbyQueueBtn.textContent = '队列连刷';
            runLobbyQueueBtn.addEventListener('click', () => {
                if (zhsQueue.snapshot().status === 'running') { zhsQueue.stop(); panel.log('已停止智慧树多课队列。'); return; }
                if (!zhsQueue.snapshot().items.length) {
                    const courses = parseZhihuishuLobbyCourses({ document, window });
                    if (courses.length) zhsQueue.addMany(courses);
                }
                const started = zhsQueue.start();
                if (!started.ok) { panel.log(started.reason === 'owned-by-other' ? '另一个标签页正在运行智慧树队列，请勿重复启动。' : '队列为空，请先点击「导入全部课程」。', 'warning'); return; }
                if (started.item?.url) {
                    panel.log(`开始智慧树多课队列连刷，正在进入：${started.item.name}`, 'info');
                    window.location.href = started.item.url;
                }
            });
            const clearLobbyBtn = document.createElement('button'); clearLobbyBtn.type = 'button'; clearLobbyBtn.className = 'yixue-panel-button'; clearLobbyBtn.textContent = '清空队列';
            clearLobbyBtn.addEventListener('click', () => { zhsQueue.clear(); panel.log('已清空智慧树多课队列。'); });
            queueBar.append(importBtn, runLobbyQueueBtn, clearLobbyBtn);
            lifetime.add(zhsQueue.subscribe(snap => {
                runLobbyQueueBtn.textContent = snap.status === 'running' ? '停止队列' : '队列连刷';
                const doneCount = snap.items.filter(item => item.status === 'done').length;
                queueStatus.textContent = snap.items.length ? `智慧树多课队列：已完成 ${doneCount}/${snap.items.length} 门${snap.status === 'running' ? '（连刷中）' : ''}` : '';
            }));
            (panel.bodyElement || panel.element.querySelector('.yixue-question-body')).prepend(queueBar, queueStatus);
            panel.log('已识别智慧树课程大厅，可点击「导入全部课程」批量加入多课队列并一键连刷。');
            return;
        }
        const zhsAwake = createScreenAwake({ document, window });
        lifetime.add(() => zhsAwake.destroy());
        const zhsAttention = createAttentionGuard({
            document, window, settings, platform: 'zhihuishu',
            onDetect: hit => panel.setAttention?.(hit, () => zhsAttention.markResolved()),
            onResolve: () => panel.setAttention?.(null),
            onLog: (msg, tone) => panel.log(msg, tone),
        });
        lifetime.add(() => zhsAttention.destroy());
        const mastery = createMasteryController({ document, window, store, settings, onLog: panel.log });
        const actions = document.createElement('div'); actions.className = 'yixue-question-actions';
        const currentZhsEntry = () => ({ key: zhihuishuCourseKey(location.href), name: document.title.replace(/[-_].*$/, '').trim() || '智慧树课程', url: location.href });
        const workflow = createQuestionWorkflow({ bank, settings, transport, unsafeWindow: unwrapWindow(unsafeWindow), answerCache, onLog: panel.log, onQuestionProgress: item => panel.setQuestionState?.(item), waitIfPaused: panel.waitIfPaused, onCollect: collection.send });
        for (const [text, callback] of [['开始播放', () => { void panel.setPaused(false, { notify: false }); zhsAwake.update({ enabled: settings.get('keepAwake', true), running: true }); study.start(); }], ['下一资源', () => study.next()], ['停止播放', () => { zhsQueue.stop(); study.stop(); zhsAwake.update({ running: false }); void panel.setPaused(false, { notify: false }); }], ['查询当前练习', async () => {
            try { bank.resume?.(); panel.setSummary(await workflow.run(document, { signal: controller.signal })); }
            catch (error) { panel.log(error.message, 'warning'); }
        }]]) {
            const button = document.createElement('button'); button.type = 'button'; button.className = 'yixue-panel-button'; button.textContent = text;
            button.addEventListener('click', callback); actions.append(button);
        }
        const masteryToggle = document.createElement('button'); masteryToggle.type = 'button'; masteryToggle.className = 'yixue-panel-button yixue-ai-toggle';
        masteryToggle.setAttribute('role', 'switch');
        masteryToggle.setAttribute('aria-checked', String(settings.get('autoMastery', false) === true));
        masteryToggle.textContent = '掌握度自动提升';
        masteryToggle.addEventListener('click', () => {
            const enabled = masteryToggle.getAttribute('aria-checked') !== 'true';
            settings.set('autoMastery', enabled);
            masteryToggle.setAttribute('aria-checked', String(enabled));
            panel.log(enabled ? '已开启掌握度自动提升（仅掌握度练习达标后自动提交并回跳，正式考试绝不自动交卷）。' : '已关闭掌握度自动提升。');
            if (enabled && mastery.isMasteryCenter()) mastery.pickAndEnterNextCard(zhihuishuCourseKey(location.href));
        });
        actions.append(masteryToggle);
        const addZhsQueueBtn = document.createElement('button'); addZhsQueueBtn.type = 'button'; addZhsQueueBtn.className = 'yixue-panel-button'; addZhsQueueBtn.textContent = '加入队列';
        addZhsQueueBtn.addEventListener('click', () => {
            const added = zhsQueue.add(currentZhsEntry());
            panel.log(added ? '已将当前智慧树课程加入多课队列。' : '当前智慧树课程已在队列中。');
        });
        const runZhsQueueBtn = document.createElement('button'); runZhsQueueBtn.type = 'button'; runZhsQueueBtn.className = 'yixue-panel-button'; runZhsQueueBtn.textContent = '队列连刷';
        runZhsQueueBtn.addEventListener('click', () => {
            if (zhsQueue.snapshot().status === 'running') { zhsQueue.stop(); panel.log('已停止智慧树多课队列。'); return; }
            if (!zhsQueue.snapshot().items.length) zhsQueue.add(currentZhsEntry());
            const started = zhsQueue.start();
            if (!started.ok) { panel.log(started.reason === 'owned-by-other' ? '另一个标签页正在运行智慧树队列，请勿重复启动。' : '队列为空。', 'warning'); return; }
            if (started.item.key === zhihuishuCourseKey(location.href)) {
                panel.log(`开始队列连刷：${started.item.name}`);
                void panel.setPaused(false, { notify: false });
                zhsAwake.update({ enabled: settings.get('keepAwake', true), running: true });
                study.start();
            } else if (started.item.url) {
                panel.log(`正在跳转到队列首门课程：${started.item.name}`);
                window.location.href = started.item.url;
            }
        });
        const clearZhsQueueBtn = document.createElement('button'); clearZhsQueueBtn.type = 'button'; clearZhsQueueBtn.className = 'yixue-panel-button'; clearZhsQueueBtn.textContent = '清空队列';
        clearZhsQueueBtn.addEventListener('click', () => { zhsQueue.clear(); panel.log('已清空智慧树多课队列。'); });
        queueBar.append(addZhsQueueBtn, runZhsQueueBtn, clearZhsQueueBtn);
        lifetime.add(zhsQueue.subscribe(snap => {
            runZhsQueueBtn.textContent = snap.status === 'running' ? '停止队列' : '队列连刷';
            const doneCount = snap.items.filter(item => item.status === 'done').length;
            queueStatus.textContent = snap.items.length ? `智慧树多课队列：已完成 ${doneCount}/${snap.items.length} 门${snap.status === 'running' ? '（连刷中）' : ''}` : '';
        }));
        (panel.bodyElement || panel.element.querySelector('.yixue-question-body')).prepend(actions, queueBar, queueStatus);
        if (mastery.isMasteryResult()) {
            void mastery.handleResultReturn(controller.signal).catch(() => {});
        } else if (mastery.isMasteryCenter() && settings.get('autoMastery', false) === true) {
            window.setTimeout(() => { if (!controller.signal.aborted) mastery.pickAndEnterNextCard(zhihuishuCourseKey(location.href)); }, 1200);
        }
        const statuses = { stopped: '已停止', paused: '已暂停', blocked: '等待处理验证码', waiting: '等待播放器', playing: '正在播放', ended: '播放结束', finished: '已遍历完成', switching: '正在切换资源' };
        let advancingZhsQueue = false;
        study = createZhihuishuStudy({
            document, window, settings, store, signal: controller.signal, attentionGuard: zhsAttention,
            solveExercise: root => workflow.run(root, { signal: controller.signal }),
            emit: event => {
                if (event.type === 'log') panel.log(event.message, event.tone);
                if (event.type === 'pauseSync') void panel.setPaused(event.paused, { notify: false });
                if (event.type === 'state') {
                    const statusEl = (panel.bodyElement || panel.element).querySelector('[role="status"]');
                    if (statusEl) statusEl.textContent = statuses[event.status] || '等待开始';
                    zhsAwake.update({ enabled: settings.get('keepAwake', true), running: event.running && !event.paused });
                    if (event.status === 'finished' && !advancingZhsQueue && zhsQueue.snapshot().status === 'running' && zhsQueue.isOwner()) {
                        advancingZhsQueue = true;
                        const next = zhsQueue.advance('done', '已遍历完成');
                        if (next?.url) {
                            panel.log(`当前课程已完成，3 秒后自动跳转下一门队列课程：${next.name}`, 'success');
                            window.setTimeout(() => { window.location.href = next.url; }, 3000);
                        } else {
                            panel.log('智慧树多课队列已全部完成！', 'success');
                        }
                    }
                }
            },
        });
        lifetime.add(() => study.destroy());
        panel.log('已识别智慧树/Polymas 学习页面（已启用静音防拦截、失焦自动恢复、弹题自动处理与验证码提醒），点击“开始播放”运行。');
        const initialSnap = zhsQueue.snapshot();
        if (initialSnap.status === 'running' && !initialSnap.ownedByOther && zhsQueue.currentItem()?.key === zhihuishuCourseKey(location.href)) {
            if (zhsQueue.claimOwnership()) {
                panel.log(`检测到进行中的智慧树队列，自动接续播放：${zhsQueue.currentItem().name}`, 'info');
                zhsAwake.update({ enabled: settings.get('keepAwake', true), running: true });
                study.start();
            }
        }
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
        let surface, running = false, lastRunner = null, lastController = null, queueController = null;
        lifetime.add(() => { queueController?.abort(); lastController?.abort(); });
        const studyTime = createStudyTimeTracker({ store, uid: context.uid, courseId: context.courseId });
        const keepAlive = createBackgroundKeepAlive({ document, window });
        lifetime.add(() => keepAlive.destroy());
        const cxAttention = createAttentionGuard({
            document, window, settings, platform: 'chaoxing',
            onDetect: hit => surface?.setAttention?.(hit, () => cxAttention.markResolved()),
            onResolve: () => surface?.setAttention?.(null),
            onLog: (msg, tone) => surface?.log?.(msg, tone),
        });
        lifetime.add(() => cxAttention.destroy());
        const cxQueue = createCourseQueue({ platform: 'chaoxing', store, window });
        lifetime.add(() => cxQueue.destroy());
        const currentQueueEntry = () => ({
            key: `${context.courseId}:${context.classId}`,
            name: context.courseName || `课程 ${context.courseId}`,
            url: consoleUrl(context),
            origin: context.origin,
            prefix: context.prefix,
            courseId: context.courseId,
            classId: context.classId,
            cpi: context.cpi,
            uid: context.uid,
            fid: context.fid,
        });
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
        const run = async ({ challenge, signal, courseContext = context }) => {
            guard.assertAllowed();
            if (running) return { ok: false, fatal: false };
            running = true;
            bank.resume?.();
            const activeCtx = courseContext;
            const keepAliveEnabled = () => settings.get('keepAwake', true) === true && settings.get('bgAudioKeepAlive', true) === true;
            keepAlive.update({ enabled: keepAliveEnabled(), running: true });
            lastController?.abort(); lastRunner = null; lastController = null;
            surface.setCourseName?.(activeCtx.courseName || context.courseName);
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
            let outcome = { ok: false, fatal: false, message: '' };
            try {
                if (!activeCtx.courseId || !activeCtx.classId) throw new Error('课程参数不全，请从课程首页重新进入控制台。');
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
                const activity = createCourseActivity({ window, context: activeCtx, onConflict: event => {
                    if (event.sameCourse) controller.abort();
                    surface.log(event.sameCourse ? '检测到同一课程重复运行，已停止当前任务，请仅保留一个运行页面。' : '检测到其他课程正在运行，请避免同账号并行执行。', 'warning');
                } });
                const started = activity.start(); scope.add(() => activity.destroy());
                if (!started && activity.duplicate()) throw new Error('同一课程正在其他页面运行，请先停止另一个页面再试。');
                guard.assertAllowed();
                surface.log('开始查询任务：' + (activeCtx.courseName || activeCtx.courseId));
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
                    if (event.type === 'attention') cxAttention.trigger(event);
                };
                const questions = {
                    openPage: openChapterQuestions,
                    run: (page, options) => createQuestionWorkflow({ bank, settings, transport, unsafeWindow: unwrapWindow(page.defaultView || unsafeWindow), answerCache, onLog: (message, tone) => surface.log(message, tone), onCollect: collection.send }).run(page, options),
                };
                await activity.runExclusive(async () => {
                    const runner = createCourseRunner({ context: activeCtx, transport, settings, bank, questions, emit, prepareVideoSession: course => prepareVideoSession(document, course), recordStudyMinutes, daemonRequest, taskCache });
                    await runner.run({ challenge, signal: controller.signal });
                    lastRunner = runner; lastController = controller;
                });
                outcome = { ok: true, fatal: false, message: '' };
            } catch (error) {
                const fatal = Boolean(error?.sessionExpired || [401, 429].includes(error?.status) || error?.code === 'VERIFICATION_REQUIRED');
                outcome = { ok: false, fatal, message: error?.message || String(error) };
                if (controller.signal.aborted || error.name === 'AbortError') { lastRunner = null; surface.log('任务已停止，可重新开始。'); }
                else surface.log('任务运行失败：' + error.message + '。处理后可点击启动重试。', 'danger');
            } finally {
                scope.dispose();
                keepAlive.update({ running: false });
                if (controller.signal.aborted) surface.setRemaining(null);
                running = false;
                if (activeController === controller) activeController = null;
            }
            return outcome;
        };
        const stopQueue = () => {
            queueController?.abort(abortError());
            queueController = null;
            cxQueue.stop();
            surface.setRunning(false);
            surface.log('已停止多课连刷队列。');
        };
        const runQueue = async ({ resumeExisting = false } = {}) => {
            if (queueController || running) return;
            if (!resumeExisting) {
                if (!cxQueue.snapshot().items.length && context.courseId && context.classId) cxQueue.add(currentQueueEntry());
                const started = cxQueue.start();
                if (!started.ok) {
                    surface.log(started.reason === 'owned-by-other' ? '另一个标签页正在运行超星多课队列，请勿重复启动。' : '请先加入至少一门课程再启动队列。', 'warning');
                    return;
                }
            } else if (!cxQueue.claimOwnership()) {
                surface.log('检测到其他标签页持有队列锁，本页未重复接管。', 'warning');
                return;
            }
            const qCtrl = new AbortController();
            queueController = qCtrl;
            surface.setRunning(true);
            try {
                while (!qCtrl.signal.aborted && cxQueue.snapshot().status === 'running') {
                    const item = cxQueue.currentItem() || cxQueue.nextPending();
                    if (!item) break;
                    if (item.origin && item.origin !== location.origin) {
                        surface.log(`下一门课程位于不同校域（${item.origin}），正在跳转接力：${item.name}`, 'info');
                        location.href = consoleUrl(item);
                        return;
                    }
                    surface.log(`队列连刷切换课程：${item.name}`, 'info');
                    const courseContext = {
                        ...context,
                        origin: item.origin || context.origin,
                        prefix: item.prefix ?? context.prefix,
                        courseId: item.courseId,
                        classId: item.classId,
                        cpi: item.cpi || context.cpi,
                        uid: item.uid || context.uid,
                        fid: item.fid || context.fid,
                        courseName: item.name,
                    };
                    const result = await run({ challenge: false, signal: qCtrl.signal, courseContext });
                    if (qCtrl.signal.aborted) break;
                    if (result.fatal) {
                        cxQueue.pause();
                        surface.log(`遇到全局限制（${result.message}），已暂停多课队列，请处理后继续。`, 'warning');
                        break;
                    }
                    const daily = studyTime.status(settings.get('dailyLimitHours', 18));
                    if (daily.overLimit) {
                        cxQueue.pause();
                        surface.log(`已达到单日学习预警上限（${daily.hours}/${daily.limit} 小时），队列自动暂停以保护账号。`, 'warning');
                        break;
                    }
                    const next = cxQueue.advance(result.ok ? 'done' : 'failed', result.message || '');
                    if (!next) {
                        surface.log('超星多课队列已全部执行完成！', 'success');
                        break;
                    }
                    surface.log(`课程「${item.name}」已结束，3 秒后同控制台切换下一门：「${next.name}」。`, 'info');
                    await new Promise((resolve, reject) => {
                        const timer = window.setTimeout(resolve, 3000);
                        qCtrl.signal.addEventListener('abort', () => { window.clearTimeout(timer); reject(abortError()); }, { once: true });
                    });
                }
            } catch (error) {
                if (!qCtrl.signal.aborted && error?.name !== 'AbortError') surface.log('多课队列执行异常：' + error.message, 'danger');
            } finally {
                if (queueController === qCtrl) queueController = null;
                if (cxQueue.snapshot().status === 'running' && qCtrl.signal.aborted) cxQueue.stop();
                surface.setRunning(false);
            }
        };
        const importChaoxingCourses = async () => {
            const endpoints = [
                'https://mooc2-ans.chaoxing.com/mooc2-ans/visit/courselistdata?courseType=1&courseFolderId=0&query=&pageHeader=0&single=0&superstarClass=0',
                new URL('/visit/courses/list?v=16&rss=1&start=0&size=500&catalogId=0&searchname=', context.origin).href,
            ];
            let added = 0;
            for (const url of endpoints) {
                try {
                    const res = await transport.request({ method: 'GET', url });
                    if (res.status >= 200 && res.status < 300 && res.responseText) {
                        const parsed = parseChaoxingCourseList(res.responseText, { baseOrigin: new URL(url).origin, cookie: document.cookie, document });
                        if (parsed.length) { added += cxQueue.addMany(parsed); break; }
                    }
                } catch (_) {}
            }
            if (!added && context.courseId && context.classId) added += cxQueue.add(currentQueueEntry());
            return added;
        };
        surface = ui.showDashboard({
            courseName: context.courseName,
            onRun: run,
            onConnect: () => ui.requestApiToken(),
            onRefreshProgress: async () => {
                guard.assertAllowed();
                if (running) return;
                if (!lastRunner?.refresh) { surface.log('请先运行课程任务，再刷新本轮进度。'); return; }
                const controller = lastController;
                activeController = controller;
                try { await lastRunner.refresh(); surface.log('已刷新本轮课程进度。'); }
                finally { if (activeController === controller) activeController = null; }
            },
            queueConfig: {
                queue: cxQueue,
                onAddCurrent: () => (context.courseId && context.classId ? cxQueue.add(currentQueueEntry()) : 0),
                onImportCourses: importChaoxingCourses,
                onRunQueue: () => void runQueue({ resumeExisting: false }),
                onStopQueue: stopQueue,
            },
        });
        surface.setDailyTime?.(studyTime.status(settings.get('dailyLimitHours', 18)));
        if (isCourseEnded(document.body?.innerText)) surface.setCourseEnded?.(true);
        const installedVersion = typeof GM_info === 'object' ? GM_info?.script?.version : '';
        surface.log('脚本初始化成功（版本 ' + (installedVersion || '未知') + '），点击启动按钮开始刷课。' + support, 'info');
        if (!bank.getToken()) surface.log('本地随机 Token 未连接题库，视频、文档可先使用；章节答题将跳过，请填写题库 Token 后再启用。', 'warning');
        const initQueueSnap = cxQueue.snapshot();
        if (initQueueSnap.status === 'running' && !initQueueSnap.ownedByOther && cxQueue.currentItem()?.key === `${context.courseId}:${context.classId}`) {
            void runQueue({ resumeExisting: true });
        }
        return;
    }

    if (['work-list', 'exam-list', 'work', 'exam'].includes(route)) {
        const panel = ui.showQuestionPanel({
            title: route.startsWith('exam') ? '考试参考答案' : '作业参考答案',
            showAutoNext: route === 'exam',
            showClipboard: ['work', 'exam'].includes(route),
            onClipboardToggle: enabled => clipboard?.update(enabled),
            onConnect: () => ui.requestApiToken(),
            onRefresh: () => bank.refreshBalance({ force: true }),
            onAiToggle: enabled => settings.set('doAI', enabled),
            onAutoNextToggle: enabled => settings.set('autoNextQuestion', enabled),
        });
        lifetime.add(bank.onUnauthorized(() => panel.log('题库 Token 已失效或被撤销，本地凭据已自动清理，请点击「连接题库」重新一键授权。', 'warning')));
        if (route.endsWith('-list')) { panel.log(route === 'work-list' ? '脚本准备就绪，请进入作业' : '脚本准备就绪，请进入考试'); return; }
        if (route === 'exam' && !zhihuishu) {
            lifetime.add(require('./platform/exam-preview').protectExamTimer(unsafeWindow, { log: panel.log }));
        }
        const zhsMastery = zhihuishu ? createMasteryController({ document, window, store, settings, onLog: panel.log }) : null;
        if (zhsMastery) zhsMastery.recordPracticeEntry(location.href);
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
                const isMasteryPractice = Boolean(zhsMastery?.isMasteryPractice());
                if (isMasteryPractice) {
                    state.textContent = '已识别智慧树掌握度练习，正在归位第 1 题…';
                    await zhsMastery.rewindToFirstQuestion(controller.signal);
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
                if (isMasteryPractice && !result.stopped && result.total > 0) {
                    const accuracy = (Number(result.answered || 0) / Number(result.total)) * 100;
                    const submitOutcome = await zhsMastery.trySubmitMastery({ isMastery: true, accuracy, signal: controller.signal });
                    if (submitOutcome.submitted) {
                        state.textContent = `掌握度练习已自动提交（命中 ${result.answered}/${result.total} 题），等待跳转结果页…`;
                        return;
                    }
                }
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

