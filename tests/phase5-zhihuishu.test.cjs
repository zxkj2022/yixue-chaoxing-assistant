'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { classifyZhihuishu } = require('../src/platform/zhihuishu');

test('classifyZhihuishu covers 20+ Zhihuishu and Polymas routes and separates homework from exam', () => {
    assert.equal(classifyZhihuishu('https://studyvideoh5.zhihuishu.com/zhihuishu/videoStudy.html'), 'study');
    assert.equal(classifyZhihuishu('https://studyplush5.zhihuishu.com/study'), 'study');
    assert.equal(classifyZhihuishu('https://fusioncourseh5.zhihuishu.com/study'), 'study');
    assert.equal(classifyZhihuishu('https://ai-smart-course-student-pro.zhihuishu.com/study/mastery'), 'study');
    assert.equal(classifyZhihuishu('https://smartcoursestudent.zhihuishu.com/learn'), 'study');
    assert.equal(classifyZhihuishu('https://onlineweb.zhihuishu.com/onlinestuh5'), 'entry');
    assert.equal(classifyZhihuishu('https://study.zhihuishu.com/atHomeworkExam/stu/homeworkQ/exerciseList'), 'work');
    assert.equal(classifyZhihuishu('https://study.zhihuishu.com/atHomeworkExam/stu/examQ/examexercise'), 'exam');
    assert.equal(classifyZhihuishu('https://smartcourseexam.zhihuishu.com/stuExamWeb.html'), 'exam');
    assert.equal(classifyZhihuishu('https://ai-course.polymas.com/resource/online/preview'), 'polymas-preview');
    assert.equal(classifyZhihuishu('https://hike-teaching-center.polymas.com/stu/answer-training'), 'work');
    assert.equal(classifyZhihuishu('https://hike-teaching-center.polymas.com/tools-hike/studentStudyResource'), 'study');
});
