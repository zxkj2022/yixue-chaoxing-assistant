'use strict';

const { classifyYuketang, createYuketangAdapter } = require('./yuketang');
const { classifyMooc163, createMooc163Adapter } = require('./mooc163');
const { classifyIcve, createIcveAdapter } = require('./icve');
const { classifyXuetangx, createXuetangxAdapter } = require('./xuetangx');
const { classifyUnipus, createUnipusAdapter } = require('./unipus');
const { classifyWelearn, createWelearnAdapter } = require('./welearn');
const { classifyQingshu, createQingshuAdapter } = require('./qingshu');
const { classifyChutou, createChutouAdapter } = require('./chutou');
const { classifyOuchn, createOuchnAdapter } = require('./ouchn');
const { LONGTAIL_PLATFORMS } = require('./longtail');

const EXTERNAL_PLATFORMS = [
    { id: 'yuketang', name: '雨课堂', classify: classifyYuketang, create: createYuketangAdapter },
    { id: 'mooc163', name: '中国大学MOOC', classify: classifyMooc163, create: createMooc163Adapter },
    { id: 'icve', name: '智慧职教', classify: classifyIcve, create: createIcveAdapter },
    { id: 'xuetangx', name: '学堂在线', classify: classifyXuetangx, create: createXuetangxAdapter },
    { id: 'unipus', name: 'U校园', classify: classifyUnipus, create: createUnipusAdapter },
    { id: 'welearn', name: 'WE Learn', classify: classifyWelearn, create: createWelearnAdapter },
    { id: 'qingshu', name: '青书学堂', classify: classifyQingshu, create: createQingshuAdapter },
    { id: 'chutou', name: '出头科技', classify: classifyChutou, create: createChutouAdapter },
    { id: 'ouchn', name: '国家开放大学', classify: classifyOuchn, create: createOuchnAdapter },
    ...LONGTAIL_PLATFORMS,
];

function matchExternalPlatform(href) {
    for (const entry of EXTERNAL_PLATFORMS) {
        const mode = entry.classify(href);
        if (mode) return { ...entry, mode };
    }
    return null;
}

function listExternalPlatforms() {
    return EXTERNAL_PLATFORMS.map(({ id, name }) => ({ id, name }));
}

module.exports = { matchExternalPlatform, listExternalPlatforms, EXTERNAL_PLATFORMS };
