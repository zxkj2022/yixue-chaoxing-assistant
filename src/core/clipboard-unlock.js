'use strict';

const CLIPBOARD_EVENTS = ['copy', 'cut', 'paste', 'contextmenu', 'selectstart', 'dragstart'];
const INLINE_ATTRS = CLIPBOARD_EVENTS.map(name => 'on' + name);
const STYLE_ID = 'yixue-clipboard-unlock-style';
const UNLOCK_CSS = [
    'html, body, p, span, div, li, td, th, h1, h2, h3, h4, h5, h6, pre, code, label, article, section, input, textarea, [contenteditable] {',
    '  -webkit-user-select: text !important;',
    '  -moz-user-select: text !important;',
    '  -ms-user-select: text !important;',
    '  user-select: text !important;',
    '}',
].join('\n');

function isInsideOwnUi(target) {
    const node = target?.nodeType === 1 ? target : target?.parentElement;
    return Boolean(node?.closest?.('#yixue-ui-root,[data-yixue-course-ui]'));
}

function clearInlineHandlers(node) {
    if (!node || isInsideOwnUi(node)) return;
    for (const attr of INLINE_ATTRS) {
        try { if (node[attr]) node[attr] = null; } catch (_) {}
        try { if (typeof node.removeAttribute === 'function' && node.hasAttribute?.(attr)) node.removeAttribute(attr); } catch (_) {}
    }
    try {
        if (node.style && node.style.userSelect === 'none') node.style.userSelect = 'text';
        if (node.style && node.style.webkitUserSelect === 'none') node.style.webkitUserSelect = 'text';
    } catch (_) {}
}

function createClipboardUnlock({ document, window = document?.defaultView, unsafeWindow = window, enabled = true } = {}) {
    let active = Boolean(enabled);
    let disposed = false;
    const attached = new Map();
    const observers = new Set();

    const stopCapture = event => {
        if (!active || disposed) return;
        if (isInsideOwnUi(event?.target)) return;
        // 仅阻断宿主页面注册的拦截器，不调用 preventDefault，保留浏览器原生复制/粘贴/右键能力
        event.stopImmediatePropagation?.();
    };

    function patchUeditor(win) {
        if (!active || disposed) return;
        try {
            const instances = win?.UE?.instants;
            if (!instances || typeof instances !== 'object') return;
            for (const editor of Object.values(instances)) {
                try {
                    if (editor?.__listeners?.beforepaste) editor.__listeners.beforepaste = [];
                    if (editor?.document) attachDocument(editor.document);
                } catch (_) {}
            }
        } catch (_) {}
    }

    function applyStyle(doc, show) {
        if (!doc?.createElement) return;
        const existing = doc.getElementById?.(STYLE_ID);
        if (!show) {
            existing?.remove?.();
            return;
        }
        if (existing) return;
        const style = doc.createElement('style');
        style.id = STYLE_ID;
        style.textContent = UNLOCK_CSS;
        (doc.head || doc.documentElement)?.appendChild?.(style);
    }

    function scrubDocument(doc) {
        if (!doc) return;
        clearInlineHandlers(doc);
        clearInlineHandlers(doc.documentElement);
        clearInlineHandlers(doc.body);
        try {
            doc.querySelectorAll?.('[oncopy],[oncut],[onpaste],[oncontextmenu],[onselectstart],[ondragstart],input,textarea,[contenteditable]').forEach(clearInlineHandlers);
        } catch (_) {}
    }

    function detachDocument(doc) {
        const record = attached.get(doc);
        if (!record) return;
        for (const eventName of CLIPBOARD_EVENTS) {
            try { record.win?.removeEventListener?.(eventName, stopCapture, true); } catch (_) {}
            try { doc.removeEventListener?.(eventName, stopCapture, true); } catch (_) {}
        }
        applyStyle(doc, false);
        attached.delete(doc);
    }

    function attachDocument(doc) {
        if (!doc || disposed || attached.has(doc)) return;
        const win = doc.defaultView || null;
        for (const eventName of CLIPBOARD_EVENTS) {
            try { win?.addEventListener?.(eventName, stopCapture, true); } catch (_) {}
            try { doc.addEventListener?.(eventName, stopCapture, true); } catch (_) {}
        }
        attached.set(doc, { win });
        if (active) {
            applyStyle(doc, true);
            scrubDocument(doc);
        }
        try {
            doc.querySelectorAll?.('iframe').forEach(frame => {
                try { if (frame.contentDocument) attachDocument(frame.contentDocument); } catch (_) {}
            });
        } catch (_) {}
    }

    function sync() {
        if (disposed) return;
        if (!active) {
            for (const doc of [...attached.keys()]) detachDocument(doc);
            for (const observer of observers) observer.disconnect();
            observers.clear();
            return;
        }
        attachDocument(document);
        patchUeditor(unsafeWindow);
        if (document?.documentElement && typeof window?.MutationObserver === 'function' && !observers.size) {
            const observer = new window.MutationObserver(records => {
                if (!active || disposed) return;
                for (const record of records) {
                    if (isInsideOwnUi(record.target)) continue;
                    for (const node of record.addedNodes || []) {
                        if (node?.nodeType !== 1 || isInsideOwnUi(node)) continue;
                        if (node.tagName === 'IFRAME') {
                            try { if (node.contentDocument) attachDocument(node.contentDocument); } catch (_) {}
                            node.addEventListener?.('load', () => {
                                try { if (active && !disposed && node.contentDocument) attachDocument(node.contentDocument); } catch (_) {}
                            });
                        } else if (node.querySelectorAll) {
                            clearInlineHandlers(node);
                            node.querySelectorAll('iframe').forEach(frame => {
                                try { if (frame.contentDocument) attachDocument(frame.contentDocument); } catch (_) {}
                            });
                        }
                    }
                }
                patchUeditor(unsafeWindow);
            });
            observer.observe(document.documentElement, { subtree: true, childList: true });
            observers.add(observer);
        }
    }

    sync();

    return {
        isEnabled: () => active && !disposed,
        update(value) {
            if (disposed) return;
            active = Boolean(value);
            sync();
        },
        apply(doc) {
            if (disposed || !active) return;
            attachDocument(doc || document);
            patchUeditor(unsafeWindow);
        },
        destroy() {
            if (disposed) return;
            disposed = true;
            active = false;
            for (const doc of [...attached.keys()]) detachDocument(doc);
            for (const observer of observers) observer.disconnect();
            observers.clear();
        },
    };
}

module.exports = { createClipboardUnlock, CLIPBOARD_EVENTS };
