'use strict';
const { unwrapWindow } = require('../core/primitives');
const { zhihuishuCourseKey } = require('../core/course-queue');
const { createMasteryController } = require('./zhihuishu-mastery');

function classifyZhihuishu(href) {
    let url;
    try { url = new URL(href); } catch { return null; }
    if (!/^https?:$/.test(url.protocol)) return null;
    const host = url.hostname.toLowerCase(), path = url.pathname + url.hash;
    if (host === 'polymas.com' || host.endsWith('.polymas.com')) {
        if (/\/resource\/online\/preview(?:[/?#]|$)/i.test(path)) return 'polymas-preview';
        if (/\/stu\/answer-training|\/practiceQuestions/i.test(path)) return 'work';
        if (/\/tools-hike\/studentStudyResource|\/aidedteaching\/sourceLearning|\/study|\/learn/i.test(path)) return 'study';
        if (/\/stu-hike\/agent-course-hike\/ai-course-center/i.test(path)) return 'entry';
        return null;
    }
    if (host !== 'zhihuishu.com' && !host.endsWith('.zhihuishu.com')) return null;
    // 明确区分智慧树作业与正式考试路由
    if (/\/atHomeworkExam\/stu\/homeworkQ\/exerciseList|\/homework\/|\/point\//i.test(path)) return 'work';
    if (/\/(?:ReviewExam|ReviewTestOrExam|studentReviewTestOrExam|stuExamWeb\.html|examloop|exam)(?:[/?#]|$)|\/atHomeworkExam\/stu\/examQ\/examexercise/i.test(path)
        || ['smartcourseexam.zhihuishu.com', 'studentexamcomh5.zhihuishu.com', 'studentexambaseh5.zhihuishu.com'].includes(host)) return 'exam';
    if (host === 'onlineweb.zhihuishu.com' && /\/onlinestuh5(?:[/?#]|$)/.test(path)) return 'entry';
    if (host === 'wenda.zhihuishu.com' && /\/stu\/courseInfo\/studyResource/i.test(path)) return 'entry';
    if ([
        'studyvideoh5.zhihuishu.com',
        'studyplush5.zhihuishu.com',
        'fusioncourseh5.zhihuishu.com',
        'ai-smart-course-student-pro.zhihuishu.com',
        'smartcoursestudent.zhihuishu.com',
        'courseresource.zhihuishu.com',
        'lc.zhihuishu.com',
    ].includes(host)) return 'study';
    if (/\/(?:learnPage|singleCourse|courseVideo|vod_room|aidedteaching\/sourceLearning|tools-hike\/studentStudyResource|study\/mastery|pointOfMastery|masteryHistory)(?:[/?#]|$)/i.test(path)) return 'study';
    if (['studywisdomh5.zhihuishu.com', 'wisdom-mooc.zhihuishu.com'].includes(host) && /\/(?:study\/(?:index|mastery)|pointOfMastery\/)/i.test(path)) return 'study';
    return null;
}

// Selectors identify supported course players and their chapter lists.
const profiles = [
    { name: '共享课', list: 'li.video', current: '.current_play', done: '.time_icofinish', title: '.catalogue_title' },
    { name: '新共享课', list: '.child-main', current: '.current', done: '.finish-icon', parentDone: true, filter: item => Boolean(item.parentElement?.querySelector('.child-time')) },
    { name: '校内课', list: '.file-item', current: '.active', done: '.icon-finish', title: '.file-name' },
    { name: '资源课', list: '.tree .chapter-tree-level2, .chapter-tree-level2', current: '.current-chapter,.active', done: '.finish-icon,.icon-finish', title: '.chapter-title,.title' },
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

const { detectZhihuishuCaptcha } = require('../core/attention-guard');

function createZhihuishuStudy({ document, window = document.defaultView, settings = { get: (_key, fallback) => fallback }, store, solveExercise, signal, emit = () => {}, pollMs = 1000, attentionGuard } = {}) {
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
    const captchaHit = () => {
        const direct = [...document.querySelectorAll('.yidun_popup,.yidun_modal,.geetest_panel,.geetest_holder')].some(node => visible(node));
        if (direct) return { kind: 'captcha', reason: 'zhihuishu-captcha', label: '检测到平台人机验证码，请手动完成验证后继续。' };
        return detectZhihuishuCaptcha(document, window);
    };
    const captchaVisible = () => Boolean(captchaHit());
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
        const host = String(window?.location?.hostname || '').toLowerCase();
        const maxAllowed = (host === 'courseresource.zhihuishu.com' || host === 'lc.zhihuishu.com') ? 1.8 : 16;
        const rate = Number.isFinite(requested) && requested > 0 ? Math.min(requested, maxAllowed) : 1;
        if (!setMediaPlaybackRate(media, rate)) notice('rate', '平台未接受所选倍速，已保留播放器设置。');
        if (maxAllowed === 1.8 && requested > 1.8) notice('rate-cap', '资源课/直播回放页最高限制 1.8 倍速，已自动调整为 1.8 倍速。');
        else if (rate > 1.5) notice('rate-cap', '当前智慧树播放倍速高于 1.5 倍，请注意平台风控风险。');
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
    const masteryController = createMasteryController({ document, window, store, settings, onLog: log });
    const checkMasteryTask = () => {
        if (settings.get('autoMastery', false) !== true || !store) return false;
        const courseKey = zhihuishuCourseKey(window.location?.href || '');
        const res = masteryController.pickAndEnterNextCard(courseKey);
        return Boolean(res?.entered);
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
        const hit = captchaHit();
        if (hit) {
            blocked = 'captcha'; status = 'blocked'; pauseMedia();
            attentionGuard?.trigger?.(hit);
            notice('captcha', hit.label || '检测到平台人机验证码，请手动完成验证后继续。'); publish(); return;
        }
        const popup = exerciseDialog();
        if (popup) {
            if (!solvingPopup) void solvePopupExercise(popup);
            return;
        }
        if (blocked && blocked !== 'autoplay') {
            if (blocked === 'captcha') attentionGuard?.resolve?.();
            blocked = ''; status = userPaused ? 'paused' : 'waiting'; lastNotice = '';
        }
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

function resolveZhsCourseUrl(item, baseOrigin = 'https://studyvideoh5.zhihuishu.com') {
    if (!item || typeof item !== 'object') return '';
    for (const field of ['studyUrl', 'courseUrl', 'jumpUrl', 'learnUrl', 'url', 'href']) {
        const val = String(item[field] || '').trim();
        if (/^https?:\/\/[^/]*(?:zhihuishu\.com|polymas\.com)\//i.test(val)) return val;
    }
    const secret = String(item.secret || item.recruitAndCourseId || item.secretStr || '').trim();
    if (secret) {
        if (item.courseType === 'smart' || item.isSmartCourse || item.smartCourse) {
            return `https://smartcoursestudent.zhihuishu.com/learnPage?recruitAndCourseId=${encodeURIComponent(secret)}`;
        }
        return `${baseOrigin}/stuStudy?recruitAndCourseId=${encodeURIComponent(secret)}`;
    }
    const courseId = String(item.courseId || item.id || '').trim();
    if (courseId && /^\d+$/.test(courseId)) {
        return `https://wenda.zhihuishu.com/stu/courseInfo/studyResource?courseId=${encodeURIComponent(courseId)}`;
    }
    return '';
}

function parseZhihuishuLobbyCourses({ document, window = document?.defaultView } = {}) {
    if (!document) return [];
    const results = [];
    const seen = new Set();
    const pushCourse = (url, rawName, progress) => {
        if (!url) return;
        let normalizedUrl = '';
        try {
            const parsed = new URL(url, window?.location?.href || 'https://onlineweb.zhihuishu.com');
            if (!/^https?:$/.test(parsed.protocol) || !/(?:^|\.)(?:zhihuishu\.com|polymas\.com)$/i.test(parsed.hostname)) return;
            normalizedUrl = parsed.href;
        } catch (_) { return; }
        const pct = Number(progress);
        if (Number.isFinite(pct) && pct >= 100) return;
        const key = zhihuishuCourseKey(normalizedUrl);
        if (!key || seen.has(key)) return;
        seen.add(key);
        const name = String(rawName || '').replace(/\s+/g, ' ').trim().slice(0, 80) || '智慧树课程';
        results.push({ key, name, url: normalizedUrl });
    };

    // 通道 1：读取大厅 Vue 组件实例中的结构化课程列表
    try {
        const nodes = document.querySelectorAll('div, section, main, ul');
        let visited = 0;
        for (const el of nodes) {
            if (++visited > 400) break;
            const rawEl = unwrapWindow(el);
            const vm = rawEl?.__vue__ || rawEl?.__vueParentComponent?.proxy;
            if (!vm || typeof vm !== 'object') continue;
            for (const prop of ['courseList', 'shareCourseList', 'smartCourseList', 'flipCourseList', 'studyCourseList', 'list', 'records']) {
                const arr = vm[prop];
                if (!Array.isArray(arr) || !arr.length || arr.length > 200) continue;
                for (const item of arr) {
                    if (!item || typeof item !== 'object') continue;
                    const name = item.courseName || item.name || item.title || item.recruitName || '';
                    const url = resolveZhsCourseUrl(item);
                    const pct = item.progress ?? item.studyProgress ?? item.learnProgress ?? item.finishRate;
                    if (name && url) pushCourse(url, name, pct);
                }
            }
        }
    } catch (_) {}

    // 通道 2：DOM 课程卡片与直达学习链接兜底
    try {
        const links = document.querySelectorAll('a[href*="studyvideoh5"], a[href*="studyplush5"], a[href*="smartcoursestudent"], a[href*="studywisdomh5"], a[href*="fusioncourseh5"], a[href*="sourceLearning"], a[href*="studentStudyResource"], a[href*="recruitAndCourseId="]');
        for (const a of links) {
            const card = a.closest('.course-item, .myCourse, [class*="course-card"], li') || a;
            const cardText = String(card.textContent || '');
            if (/(?:100(?:\.0+)?%|已完成|已结课)/.test(cardText)) continue;
            const titleNode = card.querySelector('.courseName, .course-name, .name, .title, h3, h4') || a;
            pushCourse(a.getAttribute('href') || a.href, titleNode.textContent, NaN);
        }
    } catch (_) {}

    return results;
}

module.exports = { classifyZhihuishu, createZhihuishuStudy, setupPolymasPreviewBridge, setMediaPlaybackRate, parseZhihuishuLobbyCourses };
