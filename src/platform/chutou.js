'use strict';

const { createUniversalQuiz } = require('./universal-quiz');
const { delay, abortError } = require('../core/primitives');

function classifyChutou(href) {
    try {
        const url = new URL(href);
        if (!/(^|\.)superchutou\.com$/i.test(url.hostname)) return '';
        const full = url.pathname + url.hash;
        if (/\/onlineclass\/paper\/|\/exam|\/homework/i.test(full)) return 'quiz';
        if (/\/onlineclass\/|\/course|\/study|\/learn/i.test(full) || url.hash.length > 2) return 'study';
        return 'entry';
    } catch (_) { return ''; }
}

function chutouCourseKey(href) {
    try {
        const url = new URL(href);
        const m = (url.pathname + url.hash + url.search).match(/(?:curriculumId|Curriculum_ID|courseId|Course_ID)[=/](\d+)/i);
        return m ? `ct:${m[1]}` : 'ct:' + url.hostname + url.pathname;
    } catch (_) { return ''; }
}

function toInt(val, fallback = 0) {
    const n = parseInt(val, 10);
    return Number.isFinite(n) ? n : fallback;
}

function chapterDuration(chapter) {
    const direct = toInt(chapter?.Duration, 0);
    return direct > 0 ? direct : toInt(chapter?.VideoDuration || chapter?.WareDuration || chapter?.TimeLength, 0);
}

function chapterLearned(chapter) {
    const total = Number(chapter?.TotalSecond);
    if (Number.isFinite(total) && total > 0) return Math.floor(total);
    return toInt(chapter?.PlayRecord || chapter?.LookDuration || chapter?.LastWatchPos || chapter?.StudyDuration, 0);
}

function isChapterDone(chapter) {
    const id = toInt(chapter?.ID, 0);
    if (id > 0 && toInt(chapter?.IsLook, 0) === id) return true;
    if (toInt(chapter?.LookEndTime, 0) > 0) return true;
    const dur = chapterDuration(chapter);
    const learned = chapterLearned(chapter);
    if (dur > 0 && learned >= dur) return true;
    const progress = chapter?.Progress ?? chapter?.StudyProgress;
    return progress != null && toInt(progress, 0) >= 100;
}

function extractLeafChapters(nodes, out = []) {
    for (const node of nodes || []) {
        const children = node?.Children || node?.children || node?.ChildList || [];
        if (Array.isArray(children) && children.length) {
            extractLeafChapters(children, out);
            continue;
        }
        const wareType = node?.CourseWareType_ID ?? node?.WareType;
        if (wareType != null && ![0, 1, 2].includes(toInt(wareType, -1))) continue;
        if (node?.ID != null) out.push(node);
    }
    return out;
}

function createChutouAdapter({ document, window = document?.defaultView, settings, bank, answerCache, unsafeWindow, signal, emit = () => {}, onLog, onQuestionProgress, waitIfPaused, fetchApi, wait = delay } = {}) {
    const log = (message, tone = 'info') => { (onLog || (m => emit({ type: 'log', message: m, tone })))(message, tone); };

    function readUser() {
        try { return JSON.parse(window?.localStorage?.getItem?.('user') || '{}') || {}; }
        catch (_) { return {}; }
    }

    async function ctApi(method, path, { params, body } = {}) {
        const base = /^https?:\/\//i.test(window?.location?.origin || '') ? window.location.origin : 'https://web2.superchutou.com';
        const url = new URL('/service' + (path.startsWith('/') ? path : '/' + path), base);
        for (const [k, v] of Object.entries(params || {})) {
            if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
        }
        const headers = { Accept: '*/*' };
        let payload;
        if (body !== undefined) {
            headers['Content-Type'] = 'application/json; charset=utf-8';
            payload = JSON.stringify(body);
        }
        const raw = typeof fetchApi === 'function'
            ? await fetchApi(url.href, { method, headers, body: payload })
            : await (async () => {
                const res = await window.fetch(url.href, { method, headers, body: payload, credentials: 'include' });
                return { status: res.status, text: await res.text() };
            })();
        if (raw.status === 401 || raw.status === 403) throw new Error('出头登录已失效，请重新登录');
        if (raw.status < 200 || raw.status >= 300) throw new Error(`出头接口返回 HTTP ${raw.status}`);
        return JSON.parse(raw.text || '{}');
    }

    function createStudy({ reportGapMs = 1500 } = {}) {
        let running = false;
        let paused = false;
        let status = 'idle';
        let ctrl = null;
        const publish = () => emit({ type: 'state', id: 'chutou', name: '出头科技', status, running, paused, blocked: '', rate: 1 });

        async function runProtocol() {
            const user = readUser();
            if (!user.StuID || !user.StuDetail_ID) {
                status = 'waiting';
                log('出头科技：未读取到登录信息（localStorage.user），请先登录后重试。', 'warning');
                publish();
                running = false;
                return;
            }
            try {
                status = 'playing';
                publish();
                const treeRes = await ctApi('GET', '/eduSuper/Specialty/GetStuSpecialtyCurriculumList', {
                    params: { StuDetail_ID: user.StuDetail_ID, IsStudyYear: 1, StuID: user.StuID },
                });
                if (!treeRes?.SuccessResponse) throw new Error(treeRes?.Message || '读取出头课程列表失败');
                const data = treeRes.Data || {};
                const list = Array.isArray(data.list || data.rows || data) ? (data.list || data.rows || data) : [];
                const courses = list.filter(c => toInt(c.Course_ID || c.spcuCourseId, 0) > 0 && toInt(c.CourseChapters, 0) > 0);
                if (!courses.length) {
                    status = 'finished';
                    running = false;
                    log('出头科技：未发现可学习的课程章节。', 'info');
                    publish();
                    return;
                }
                let reported = 0;
                for (const course of courses) {
                    if (!running || ctrl.signal.aborted) break;
                    const courseId = toInt(course.Course_ID || course.spcuCourseId, 0);
                    const curriculumId = course.Curriculum_ID || '';
                    const chapRes = await ctApi('GET', '/eduSuper/Question/GetCourse_ChaptersNodeList', {
                        params: { Valid: 1, Course_ID: courseId, StuID: user.StuID, Curriculum_ID: curriculumId, Examination_ID: 0, StuDetail_ID: user.StuDetail_ID },
                    });
                    const leaves = extractLeafChapters(Array.isArray(chapRes?.Data) ? chapRes.Data : []);
                    const pending = leaves.filter(ch => !isChapterDone(ch));
                    log(`出头科技：课程「${course.CourseName || courseId}」待完成 ${pending.length}/${leaves.length} 节。`);
                    for (const ch of pending) {
                        while (paused && running && !ctrl.signal.aborted) await wait(400, ctrl.signal);
                        if (!running || ctrl.signal.aborted) break;
                        const dur = Math.max(60, chapterDuration(ch));
                        await ctApi('POST', '/datastore/WebCourse/SaveCourse_Look', {
                            body: {
                                CourseChapters_ID: toInt(ch.ID, 0),
                                LookType: 0,
                                LookTime: dur,
                                LastWatchPos: dur,
                                IP: (window?.returnCitySN && window.returnCitySN.cip) || '127.0.0.1',
                            },
                        });
                        reported++;
                        log(`出头科技：已完成章节上报「${ch.Title || ch.Name || ch.ID}」（${dur}s）。`, 'success');
                        if (reportGapMs > 0) await wait(reportGapMs, ctrl.signal);
                    }
                }
                if (running && !ctrl.signal.aborted) {
                    status = 'finished';
                    running = false;
                    log(`出头科技：协议学习已完成，本次共上报 ${reported} 个未完成章节。`, 'success');
                    publish();
                }
            } catch (error) {
                if (error?.name !== 'AbortError') log('出头科技协议刷课异常：' + (error?.message || error), 'warning');
                status = 'stopped';
                running = false;
                publish();
            }
        }

        return {
            start() {
                if (running) { paused = false; status = 'playing'; publish(); return; }
                running = true; paused = false; ctrl = new AbortController();
                signal?.addEventListener?.('abort', () => ctrl?.abort(abortError()), { once: true });
                void runProtocol();
            },
            pause(v = true) { paused = Boolean(v); status = paused ? 'paused' : 'playing'; publish(); },
            resume() { paused = false; if (!running) this.start(); else { status = 'playing'; publish(); } },
            next() { log('出头科技：协议引擎正自动顺序遍历所有未完成章节。'); },
            stop() { running = false; paused = false; status = 'stopped'; ctrl?.abort(abortError()); publish(); },
            destroy() { this.stop(); },
            snapshot: () => ({ id: 'chutou', name: '出头科技', status, running, paused }),
        };
    }

    function createQuiz() {
        const profile = {
            id: 'chutou',
            name: '出头科技',
            roots: ['.paper-question', '.exam-question', '.question-item', '.topic-item'],
            title: ['.question-title', '.topic-title', '.stem', 'h4, h3'],
            type: ['.question-type', '.topic-type', '.el-tag'],
            options: ['.el-radio', '.el-checkbox', '.option-item', 'ul li label'],
            optionText: ['.el-radio__label', '.el-checkbox__label', '.option-text'],
            blanks: ['textarea', 'input[type="text"]'],
        };
        return createUniversalQuiz({
            profile,
            bank,
            settings,
            unsafeWindow,
            answerCache,
            onLog: log,
            onQuestionProgress,
            waitIfPaused,
        });
    }

    return {
        id: 'chutou',
        name: '出头科技',
        createStudy,
        createQuiz,
        courseKey: chutouCourseKey,
    };
}

module.exports = {
    classifyChutou,
    chutouCourseKey,
    chapterDuration,
    chapterLearned,
    isChapterDone,
    extractLeafChapters,
    createChutouAdapter,
};
