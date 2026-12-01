'use strict';
const abortError = () => Object.assign(new Error('任务已中止'), { name: 'AbortError' });

let sharedTimerWorker = null, workerUnavailable = false, workerSeq = 0;
const workerCallbacks = new Map();

function getTimerWorker() {
    if (sharedTimerWorker) return sharedTimerWorker;
    if (workerUnavailable || typeof Worker !== 'function' || typeof Blob !== 'function' || typeof URL?.createObjectURL !== 'function') return null;
    try {
        const code = 'const t=new Map();self.onmessage=e=>{const{id,ms,cancel}=e.data;if(cancel){clearTimeout(t.get(id));t.delete(id);return;}t.set(id,setTimeout(()=>{t.delete(id);self.postMessage(id);},ms));};';
        const url = URL.createObjectURL(new Blob([code], { type: 'application/javascript' }));
        const worker = new Worker(url);
        URL.revokeObjectURL(url);
        worker.onmessage = event => {
            const cb = workerCallbacks.get(event.data);
            if (cb) { workerCallbacks.delete(event.data); cb(); }
        };
        worker.onerror = () => {
            workerUnavailable = true;
            if (sharedTimerWorker === worker) sharedTimerWorker = null;
            for (const [id, cb] of [...workerCallbacks.entries()]) { workerCallbacks.delete(id); cb(); }
        };
        sharedTimerWorker = worker;
        return worker;
    } catch (_) {
        workerUnavailable = true;
        return null;
    }
}

function delay(milliseconds, signal) {
    const ms = Math.max(0, Number(milliseconds) || 0);
    return new Promise((resolve, reject) => {
        if (signal?.aborted) return reject(abortError());
        const useWorker = ms >= 5000 && typeof document !== 'undefined' && document.hidden === true;
        const worker = useWorker ? getTimerWorker() : null;
        if (worker) {
            const id = ++workerSeq;
            const cancel = () => {
                workerCallbacks.delete(id);
                try { worker.postMessage({ id, cancel: true }); } catch (_) {}
                signal?.removeEventListener('abort', cancel);
                reject(abortError());
            };
            signal?.addEventListener('abort', cancel, { once: true });
            workerCallbacks.set(id, () => { signal?.removeEventListener('abort', cancel); resolve(); });
            try { worker.postMessage({ id, ms }); return; }
            catch (_) { workerCallbacks.delete(id); signal?.removeEventListener('abort', cancel); }
        }
        let timer;
        const cancel = () => { clearTimeout(timer); signal?.removeEventListener('abort', cancel); reject(abortError()); };
        signal?.addEventListener('abort', cancel, { once: true });
        timer = setTimeout(() => { signal?.removeEventListener('abort', cancel); resolve(); }, ms);
    });
}
function unwrapWindow(win) {
    try { return win?.wrappedJSObject || win; }
    catch (_) { return win; }
}
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, symbol => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[symbol]);
function toText(value, documentObject = globalThis.document) {
    if (typeof documentObject?.createElement !== 'function') documentObject = globalThis.document;
    if (!documentObject) return String(value ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const fragment = documentObject.createElement('template');
    fragment.innerHTML = String(value ?? '').replace(/<(?:br|\/p|\/div|\/li)\b[^>]*>/gi, ' ');
    fragment.content.querySelectorAll('script,style').forEach(element => element.remove());
    return (fragment.content.textContent || '').replace(/\s+/g, ' ').trim();
}
function parseCookie(name, cookie = globalThis.document?.cookie || '') {
    const entry = cookie.split(';').map(part => part.trim()).find(part => part.startsWith(name + '='));
    if (!entry) return '';
    try { return decodeURIComponent(entry.slice(name.length + 1)); } catch { return entry.slice(name.length + 1); }
}
function disposableScope() {
    const cleanups = [];
    return {
        add(cleanup) { cleanups.push(cleanup); return cleanup; },
        listen(target, event, callback, options) { target.addEventListener(event, callback, options); cleanups.push(() => target.removeEventListener(event, callback, options)); },
        dispose() { for (const cleanup of cleanups.splice(0).reverse()) { try { cleanup(); } catch {} } },
    };
}
module.exports = { delay, unwrapWindow, escapeText, toText, parseCookie, abortError, disposableScope };
