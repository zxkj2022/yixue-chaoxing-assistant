'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..', '..');
const BUILT_SCRIPT = path.join(root, 'dist', '易学超星学习通助手.user.js');

async function launchBrowser(chromium) {
    const channel = process.env.PW_CHANNEL;
    const options = { headless: true };
    if (channel) {
        try { return await chromium.launch({ ...options, channel }); }
        catch (_) { /* Fall back to default Playwright browser or system Chrome. */ }
    }
    try { return await chromium.launch(options); }
    catch (_) {
        const candidates = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
        const executablePath = candidates.find(candidate => fs.existsSync(candidate));
        if (executablePath) return chromium.launch({ ...options, executablePath });
        return chromium.launch({ ...options, channel: 'chrome' });
    }
}

module.exports = { launchBrowser, BUILT_SCRIPT };
