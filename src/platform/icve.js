'use strict';

const { unwrapWindow } = require('../core/primitives');
const { createUniversalWatch, isElementVisible } = require('./universal-watch');
const { createUniversalQuiz, readProfileQuestions } = require('./universal-quiz');

const FOLDER_TYPES = new Set(['', '目录', '父节点', '子节点', '文件夹', '章节', '节点']);
const KIND_BY_TYPE = Object.freeze({
    视频: 'media', video: 'media', 音频: 'media', audio: 'media',
    文档: 'doc', ppt: 'doc', pptx: 'doc', pdf: 'doc', word: 'doc', doc: 'doc', docx: 'doc', 图片: 'doc', 图文: 'doc',
    测验: 'exam', 作业: 'exam', 考试: 'exam',
});

function classifyIcve(href) {
    try {
        const url = new URL(href);
        if (!/(^|\.)icve\.com\.cn$/i.test(url.hostname)) return '';
        const full = url.pathname + url.hash + url.search;
        if (/preview-exam|spocjobTest|studentExam|homework|doHomework|doExam|workExam|testPaper/i.test(full)) return 'quiz';
        if (/excellent-study|\/kcnr|study|courseware|learn|process/i.test(full)) return 'study';
        return 'entry';
    } catch (_) { return ''; }
}

function icveCourseKey(href) {
    try {
        const url = new URL(href);
        const id = url.searchParams.get('courseOpenId') || url.searchParams.get('courseId') || url.pathname.match(/\/([a-z0-9]{10,})/i)?.[1] || '';
        return id ? `icve:${id}` : 'icve:' + url.hostname + url.pathname;
    } catch (_) { return ''; }
}

function readIcveCookie(cookieStr, name) {
    const prefix = `${name}=`;
    const part = String(cookieStr || '').split(';').map(item => item.trim()).find(item => item.startsWith(prefix));
    return part ? decodeURIComponent(part.slice(prefix.length)) : '';
}

function resolveIcveCellKind(fileType) {
    const raw = String(fileType || '').trim();
    const lower = raw.toLowerCase();
    if (FOLDER_TYPES.has(raw)) return 'folder';
    if (Object.hasOwn(KIND_BY_TYPE, raw)) return KIND_BY_TYPE[raw];
    if (Object.hasOwn(KIND_BY_TYPE, lower)) return KIND_BY_TYPE[lower];
    if (/mp4|m3u8|video|audio|mp3/i.test(lower)) return 'media';
    if (/pdf|ppt|doc|img|pic|jpg|png|txt|html/i.test(lower)) return 'doc';
    if (/exam|test|quiz|work/i.test(lower)) return 'exam';
    return 'unsupported';
}

function isIcveNodeLocked(node, now = Date.now()) {
    if (!node || typeof node !== 'object') return false;
    return [
        [node.controlType, node.fixedPublishTime],
        [node.topicControlType, node.topicFixedPublishTime],
        [node.cellControlType, node.cellFixedPublishTime],
    ].some(([type, time]) => Number(type) === 2 && typeof time === 'string' && new Date(time).getTime() > now);
}

function flattenIcveCells(nodes, { chapterId = '', sorted = false, isDone = () => false, isLocked = isIcveNodeLocked } = {}) {
    const list = Array.isArray(nodes) ? nodes.filter(item => item && typeof item === 'object') : [];
    const ordered = sorted ? [...list].sort((a, b) => Number(a.sort ?? 0) - Number(b.sort ?? 0)) : list;
    const out = [];
    for (const node of ordered) {
        const children = Array.isArray(node.children) ? node.children : (Array.isArray(node.childNodeList) ? node.childNodeList : []);
        const fileType = String(node.fileType || node.categoryName || '').trim();
        const kind = resolveIcveCellKind(fileType);
        const id = String(node.id || node.cellId || '').trim();
        if (children.length) {
            out.push(...flattenIcveCells(children, { chapterId: chapterId || id, sorted, isDone, isLocked }));
            continue;
        }
        if (!id || kind === 'folder' || kind === 'exam' || kind === 'unsupported' || isLocked(node)) continue;
        out.push({
            id,
            chapterId: chapterId || String(node.parentId || ''),
            title: String(node.name || node.cellName || node.title || id).trim(),
            fileType,
            kind,
            done: Boolean(isDone(node)),
            raw: node,
        });
    }
    return out;
}

function pickNextIcveCell(cells, currentId, { visited = new Set() } = {}) {
    if (!Array.isArray(cells) || !cells.length) return null;
    const idx = currentId ? cells.findIndex(cell => cell.id === currentId) : -1;
    const ordered = idx >= 0 ? [...cells.slice(idx + 1), ...cells.slice(0, idx)] : cells;
    return ordered.find(cell => cell.id !== currentId && !cell.done && !visited.has(cell.id)) || null;
}

function findVueInstance(document, selector, predicate) {
    try {
        for (const el of document.querySelectorAll(selector)) {
            const raw = unwrapWindow(el);
            const vm = raw?.__vue__ || raw?.__vueParentComponent?.proxy;
            if (vm && (!predicate || predicate(vm))) return vm;
        }
    } catch (_) {}
    return null;
}

function acceptIcveResumeDialog(document) {
    try {
        const wraps = [...document.querySelectorAll('.el-message-box__wrapper, .el-dialog__wrapper, .ivu-modal-wrap')].filter(isElementVisible);
        for (const wrap of wraps) {
            const text = String(wrap.textContent || '');
            if (!/继续学习|断点续播|上次学习|继续观看|确认继续/.test(text)) continue;
            const confirm = [...wrap.querySelectorAll('button, .el-button--primary, .ivu-btn-primary')].find(
                btn => isElementVisible(btn) && /确定|继续|确认|是/.test(String(btn.textContent || '').trim()),
            );
            if (confirm) { confirm.click(); return true; }
        }
    } catch (_) {}
    return false;
}

function advanceIcveDocPreview(document) {
    const preview = findVueInstance(document, '.FilePreview, [class*="FilePreview"]', vm => Array.isArray(vm.photoList) && vm.photoList.length > 0);
    if (preview) {
        const total = preview.photoList.length;
        const cur = Number(preview.pageIndex ?? preview.currentPage ?? preview.activeIndex ?? 0);
        if (cur >= total - 1) return 'done';
        if (typeof preview.nextPage === 'function') {
            try { preview.nextPage(); return 'progress'; } catch (_) {}
        }
        const nextBtn = [...document.querySelectorAll('.FilePreview .next, .MPreview-arrowRight, .next-page, .pdf-next, [class*="arrow-right"]')].find(isElementVisible);
        if (nextBtn && !nextBtn.disabled) { nextBtn.click(); return 'progress'; }
    }
    const nextPage = [...document.querySelectorAll('.MPreview-arrowRight, .next-page, .pdf-next, [class*="arrow-right"]')].find(isElementVisible);
    if (nextPage && !nextPage.disabled) { nextPage.click(); return 'progress'; }
    return '';
}

function createIcveApiNavigator({ document, window = document?.defaultView, fetchJson, log = () => {} } = {}) {
    const visited = new Set();
    let cachedCells = null;
    let loading = null;
    const defaultFetchJson = async (url, token) => {
        const headers = { Accept: 'application/json' };
        if (token) headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
        const resp = await window.fetch(url, { credentials: 'include', headers });
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const body = await resp.json();
        return body?.data ?? body?.rows ?? body;
    };
    const requestJson = typeof fetchJson === 'function' ? fetchJson : defaultFetchJson;

    const host = String(window?.location?.hostname || '').toLowerCase();
    const isAi = host === 'ai.icve.com.cn';
    const isSpoc = host === 'zjy2.icve.com.cn';

    const safeCookie = () => { try { return document?.cookie || ''; } catch (_) { return ''; } };

    async function loadAiCells() {
        const match = String(window.location.pathname || '').match(/\/excellent-study\/([^/]+)\/([^/]+)/);
        if (!match) return [];
        const [, courseId, courseInfoId] = match;
        const token = readIcveCookie(safeCookie(), 'admin-token');
        const q = (path, extra = {}) => `/prod-api/course/${path}?${new URLSearchParams({ courseId, courseInfoId, ...extra })}`;
        const [chapters, doneList] = await Promise.all([
            requestJson(q('courseDesign/getStudentDesignList'), token),
            requestJson(q('studyRecord/completed/courseware'), token).catch(() => []),
        ]);
        const doneIds = new Set(Array.isArray(doneList) ? doneList.filter(id => typeof id === 'string') : []);
        const groups = await Promise.all((Array.isArray(chapters) ? chapters : []).map(async chapter => {
            const chapterId = String(chapter?.id || '');
            if (!chapterId) return [];
            const nodes = await requestJson(q('courseDesign/getCellList', { parentId: chapterId }), token).catch(() => []);
            return flattenIcveCells(nodes, { chapterId, sorted: true, isDone: node => doneIds.has(String(node.id || '')) });
        }));
        return groups.flat();
    }

    async function loadSpocCells() {
        const query = new URLSearchParams(window.location.search || '');
        let sessionCourse = {};
        try { sessionCourse = JSON.parse(window.sessionStorage?.getItem('courseInfo') || '{}') || {}; } catch (_) {}
        const classId = query.get('classId') || String(sessionCourse.classId || '');
        const token = readIcveCookie(safeCookie(), 'Token');
        const q = (path, params) => `/prod-api/spoc/courseDesign/${path}?${new URLSearchParams(params)}`;
        let courseId = query.get('courseId') || String(sessionCourse.courseId || '');
        let courseInfoId = query.get('courseInfoId') || String(sessionCourse.courseInfoId || '');
        const curCellId = query.get('id') || '';
        if ((!courseId || !courseInfoId) && curCellId && classId) {
            const info = await requestJson(q('getStudyCellInfo', { id: curCellId, classId }), token).catch(() => null);
            if (info && typeof info === 'object') {
                courseId = courseId || String(info.courseId || '');
                courseInfoId = courseInfoId || String(info.courseInfoId || '');
            }
        }
        if (!courseId || !courseInfoId || !classId) return [];
        const course = { courseId, courseInfoId, classId };
        const CHILD_LEVEL = { 父节点: 2, 子节点: 3 };
        const expand = async node => {
            const level = CHILD_LEVEL[String(node?.fileType || '').trim()];
            if (!level) return node;
            const children = await requestJson(q('study/record', { ...course, parentId: String(node.id || ''), level: String(level) }), token).catch(() => []);
            if (!Array.isArray(children)) return node;
            return { ...node, children: await Promise.all(children.map(expand)) };
        };
        const chapters = await requestJson(q('study/record', { ...course, parentId: '0', level: '1' }), token);
        const cells = [];
        for (const ch of (Array.isArray(chapters) ? chapters : [])) {
            cells.push(...flattenIcveCells([await expand(ch)], {
                chapterId: String(ch?.id || ''),
                isDone: node => Number(node.speed) >= 100,
            }));
        }
        return cells;
    }

    async function ensureCells(force = false) {
        if (!isAi && !isSpoc) return [];
        if (cachedCells && !force) return cachedCells;
        if (loading) return loading;
        loading = (isAi ? loadAiCells() : loadSpocCells())
            .then(list => { cachedCells = Array.isArray(list) ? list : []; return cachedCells; })
            .catch(() => cachedCells || [])
            .finally(() => { loading = null; });
        return loading;
    }

    function currentCellId() {
        if (isAi) return document.querySelector('.panelList .node.active')?.id || new URLSearchParams(window.location.search).get('reid') || '';
        if (isSpoc) return new URLSearchParams(window.location.search).get('id') || '';
        return '';
    }

    async function openCell(cell) {
        if (!cell) return false;
        visited.add(cell.id);
        if (isAi) {
            let node = document.getElementById(cell.id);
            if (!node && cell.chapterId) {
                document.getElementById(cell.chapterId)?.querySelector?.('.one-title')?.click();
                node = document.getElementById(cell.id);
            }
            if (node) { node.click(); return true; }
            const query = new URLSearchParams({ designId: cell.chapterId, reid: cell.id, isLast: '1' });
            window.location.assign(`${window.location.pathname}?${query}`);
            return true;
        }
        if (isSpoc) {
            const vm = findVueInstance(document, 'div', candidate => typeof candidate.preNext === 'function' && typeof candidate.nextCourseWare === 'function');
            if (vm) {
                try { vm.preNext(cell.raw); return true; } catch (_) {}
            }
            try { window.localStorage?.setItem('courseList', JSON.stringify(cell.raw)); } catch (_) {}
            const query = new URLSearchParams(window.location.search || '');
            const classId = query.get('classId') || '';
            const base = window.location.pathname.startsWith('/study/v2/') ? '/study/v2' : '/study';
            const nextQuery = new URLSearchParams({ id: cell.id, classId, fileType: cell.fileType });
            window.location.assign(`${base}/coursePreview/spoccourseIndex/courseware?${nextQuery}`);
            return true;
        }
        return false;
    }

    function findNextAction() {
        if (!isAi && !isSpoc) return null;
        if (!cachedCells) {
            void ensureCells();
            return null;
        }
        const cur = currentCellId();
        if (cur) visited.add(cur);
        const next = pickNextIcveCell(cachedCells, cur, { visited });
        if (!next) return null;
        return () => {
            log(`智慧职教接口目录切换下一课件：${next.title}`);
            void openCell(next);
        };
    }

    return { ensureCells, currentCellId, openCell, findNextAction };
}

function createIcveAdapter({ document, window = document?.defaultView, settings, bank, answerCache, unsafeWindow, attentionGuard, fetchJson, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused } = {}) {
    const aiProfile = {
        id: 'icve-ai',
        name: '智慧职教 AI / MOOC 学院',
        roots: ['.examination-paper .content-item', '.questions-content .content-item'],
        title: ['.single-title-content', '.multiple-title-content', '.judge-title-content', '.fill-title-content', '[class*="title-content"]'],
        type: ['.single-title-fz', '.multiple-title-fz', '[class*="title-fz"]'],
        typeFrom: root => {
            const tx = root.getAttribute('txdmmc') || '';
            if (tx) return tx;
            if (root.querySelector('.multiple')) return '多选';
            if (root.querySelector('.judge')) return '判断';
            if (root.querySelector('.fill')) return '填空';
            if (root.querySelector('.single')) return '单选';
            return '';
        },
        options: ['.sinle-item label.ivu-radio-wrapper', '.single-item label.ivu-radio-wrapper', '.multiple-item label.ivu-checkbox-wrapper', 'label.ivu-radio-wrapper', 'label.ivu-checkbox-wrapper'],
        optionText: ['.single-item-xxnr', '.multiple-item-xxnr', '.judge-item-xx', '[class*="item-xxnr"]'],
        blanks: ['.tinymce-editor textarea', '.ivu-input-wrapper input', '.ivu-input-group input', '.fill-item input', 'textarea', '[contenteditable="true"]'],
    };

    const zjyProfile = {
        id: 'icve-zjy',
        name: '职教云',
        roots: ['.subjectDet'],
        title: ['.titleBox .seeTitle .htmlP', '.titleBox .seeTitle', '.titleTest span', 'h3, h4'],
        type: ['.titleBox .seeTitle .xvhao', '.titleTest span'],
        options: ['.optionList label.el-radio', '.optionList label.el-checkbox'],
        optionText: [],
        blanks: ['.tkInput input[type="text"]', '.tkInput textarea', '.tinymce-editor textarea', 'textarea'],
    };

    const spocProfile = {
        id: 'icve-spoc',
        name: '智慧职教 SPOC',
        roots: ['.e-q-body', '.question-item', '.topic-item'],
        title: ['.e-q-q', '.question-title', '.topic-title'],
        type: ['.e-q-type', '.question-type'],
        options: ['.e-a-g li', 'label.el-radio', 'label.el-checkbox', 'label.ivu-radio-wrapper', 'label.ivu-checkbox-wrapper'],
        optionText: ['.e-a-content', '.el-radio__label', '.el-checkbox__label'],
        blanks: ['.tinymce-editor textarea', 'input[type="text"]', 'textarea'],
    };

    const apiNav = createIcveApiNavigator({
        document,
        window,
        fetchJson,
        log: msg => (onLog || (text => emit({ type: 'log', message: text })))(msg),
    });

    function createStudy() {
        void apiNav.ensureCells();
        return createUniversalWatch({
            id: 'icve',
            name: '智慧职教',
            document,
            window,
            settings,
            signal,
            attentionGuard,
            emit,
            maxRate: 2,
            allowedRates: [0.5, 1, 1.25, 1.5, 2],
            playSelectors: ['.vjs-big-play-button', '.jw-icon-display', '.prism-big-play-btn', '[class*="big-play"]'],
            nextSelectors: ['.next-btn:not([disabled])', '.center_btn .ivu-btn:nth-child(2)', '[class*="next"]:not([disabled])'],
            captchaSelectors: ['.yidun_popup', '.geetest_panel'],
            onPopup: ({ document: doc, log }) => {
                if (acceptIcveResumeDialog(doc)) {
                    log('智慧职教：已自动确认继续学习弹窗。');
                    return 'pause';
                }
                return '';
            },
            findNext: () => apiNav.findNextAction(),
            onDocTask: ({ document: doc, ticks }) => {
                const flipped = advanceIcveDocPreview(doc);
                if (flipped) return flipped;
                if (doc.querySelector('.FilePreview, .MPreview-box, .doc-preview, .pdf-viewer') && ticks >= 4) return 'done';
                return '';
            },
        });
    }

    function createQuiz() {
        const profile = {
            id: 'icve',
            name: '智慧职教',
            read: doc => {
                for (const candidate of [aiProfile, zjyProfile, spocProfile]) {
                    const qs = readProfileQuestions(doc, candidate);
                    if (qs.length) return qs;
                }
                return [];
            },
        };
        return createUniversalQuiz({
            profile,
            bank,
            settings,
            unsafeWindow,
            answerCache,
            onLog: onLog || (msg => emit({ type: 'log', message: msg })),
            onQuestionProgress,
            waitIfPaused,
        });
    }

    return {
        id: 'icve',
        name: '智慧职教',
        apiNav,
        createStudy,
        createQuiz,
        courseKey: icveCourseKey,
    };
}

module.exports = {
    classifyIcve,
    icveCourseKey,
    readIcveCookie,
    resolveIcveCellKind,
    isIcveNodeLocked,
    flattenIcveCells,
    pickNextIcveCell,
    acceptIcveResumeDialog,
    advanceIcveDocPreview,
    createIcveApiNavigator,
    createIcveAdapter,
};
