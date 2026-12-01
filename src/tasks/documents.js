'use strict';

const resources = new Map([
    ['document', { path: '/ananas/job/document', label: '文档', wait: 5000 }],
    ['book', { path: '/ananas/job', label: '图书', wait: 5000 }],
    ['read', { path: '/ananas/job/readv2', label: '阅读', wait: 5000 }],
    ['hyperlink', { path: '/ananas/job/hyperlink', label: '链接', wait: 2000 }],
    ['microCourse', { path: '/ananas/job/microCourse', label: '微课', wait: 5000 }],
]);

async function runDocument(task, env) {
    const specification = resources.get(task.type);
    if (!task.jobid) throw new Error('缺少任务 ID');
    const parameters = { jobid: task.jobid, knowledgeid: env.chapter.id, courseid: env.context.courseId, clazzid: env.context.classId, jtoken: task.jtoken };
    if (task.type === 'microCourse') {
        const timestamp = Date.now();
        Object.assign(parameters, { checkMicroTopic: true, microTopicId: 'undefined', jsoncallback: 'jQuery371' + timestamp, _: timestamp });
    }
    const timingSeconds = Number(task.property?.timing || 0);
    const totalWaitMs = Number.isFinite(timingSeconds) && timingSeconds > 0
        ? Math.max(specification.wait, Math.min(3600, Math.ceil(timingSeconds)) * 1000)
        : specification.wait;
    if (totalWaitMs > 10000) {
        env.log(`${specification.label}计时阅读任务，需等待约 ${Math.ceil(totalWaitMs / 1000)} 秒：${env.name}`);
        let elapsed = 0;
        while (elapsed < totalWaitMs) {
            const slice = Math.min(5000, totalWaitMs - elapsed);
            await env.wait(slice, env.signal);
            elapsed += slice;
            env.progress?.(Math.min(99, Math.floor(elapsed / totalWaitMs * 100)));
        }
    } else {
        await env.wait(totalWaitMs, env.signal);
    }
    const text = await env.requestText(specification.path, parameters);
    let confirmed = false;
    if (task.type === 'microCourse') confirmed = text.includes('添加考核点成功');
    else {
        const parsed = env.parseJSON(text);
        confirmed = parsed.status === true || parsed.code === 1 || parsed.result === 1;
    }
    if (!confirmed) throw new Error(specification.label + '任务未获得平台确认');
    env.log(specification.label + '任务完成：' + env.name, 'success');
    return 'confirmed';
}

module.exports = { runDocument, documentTypes: [...resources.keys()] };
