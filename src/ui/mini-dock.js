'use strict';

const { element, button, brand } = require('./dom');

const MINI_SIZE = 56;
const EDGE_MARGIN = 10;
const DRAG_THRESHOLD = 5;
const HOVER_OPEN_MS = 180;
const HOVER_CLOSE_MS = 180;
const LONG_PRESS_MS = 550;
const POPOVER_WIDTH = 244;
const POPOVER_HEIGHT = 178;
const POPOVER_GAP = 12;
const STORAGE_KEY = 'yixueMiniDockPos';

function clampMiniPosition(point, viewport, size = MINI_SIZE, margin = EDGE_MARGIN) {
    const width = Math.max(size + margin * 2, Number(viewport?.width) || 1280);
    const height = Math.max(size + margin * 2, Number(viewport?.height) || 800);
    const maxX = Math.max(margin, width - size - margin);
    const maxY = Math.max(margin, height - size - margin);
    const x = Math.min(maxX, Math.max(margin, Number(point?.x) || maxX));
    const y = Math.min(maxY, Math.max(margin, Number(point?.y) || maxY));
    return { x: Math.round(x), y: Math.round(y) };
}

function dockMiniPosition(point, viewport, savedEdge = '', size = MINI_SIZE, margin = EDGE_MARGIN) {
    const width = Math.max(size + margin * 2, Number(viewport?.width) || 1280);
    const height = Math.max(size + margin * 2, Number(viewport?.height) || 800);
    const clamped = clampMiniPosition(point, { width, height }, size, margin);
    const maxX = Math.max(margin, width - size - margin);
    const maxY = Math.max(margin, height - size - margin);
    const distances = [
        ['left', clamped.x - margin],
        ['right', maxX - clamped.x],
        ['top', clamped.y - margin],
        ['bottom', maxY - clamped.y],
    ];
    let edge = ['left', 'right', 'top', 'bottom'].includes(savedEdge) ? savedEdge : '';
    if (!edge) {
        distances.sort((a, b) => a[1] - b[1]);
        edge = distances[0][0];
    }
    if (edge === 'left') return { x: margin, y: clamped.y, edge };
    if (edge === 'right') return { x: maxX, y: clamped.y, edge };
    if (edge === 'top') return { x: clamped.x, y: margin, edge };
    return { x: clamped.x, y: maxY, edge: 'bottom' };
}

function computePopoverPosition(dockPos, viewport, popSize = { width: POPOVER_WIDTH, height: POPOVER_HEIGHT }, size = MINI_SIZE) {
    const vw = Math.max(320, Number(viewport?.width) || 1280);
    const vh = Math.max(320, Number(viewport?.height) || 800);
    const pw = Math.min(popSize.width || POPOVER_WIDTH, vw - 16);
    const ph = popSize.height || POPOVER_HEIGHT;
    let left;
    let top;
    if (dockPos.edge === 'left') {
        left = dockPos.x + size + POPOVER_GAP;
        top = dockPos.y + size / 2 - ph / 2;
    } else if (dockPos.edge === 'top') {
        left = dockPos.x + size / 2 - pw / 2;
        top = dockPos.y + size + POPOVER_GAP;
    } else if (dockPos.edge === 'bottom') {
        left = dockPos.x + size / 2 - pw / 2;
        top = dockPos.y - ph - POPOVER_GAP;
    } else {
        left = dockPos.x - pw - POPOVER_GAP;
        top = dockPos.y + size / 2 - ph / 2;
    }
    left = Math.round(Math.min(Math.max(8, left), Math.max(8, vw - pw - 8)));
    top = Math.round(Math.min(Math.max(8, top), Math.max(8, vh - ph - 8)));
    return { left, top };
}

function createMiniDock({ document, window, root, logoUrl, settings, store }) {
    let visible = false;
    let destroyed = false;
    let onExpand = null;
    let onAssistChange = null;
    let status = 'idle';
    let drag = null;
    let openTimer = null;
    let closeTimer = null;
    let touchTimer = null;
    let popoverOpen = false;

    const readViewport = () => ({ width: window.innerWidth || 1280, height: window.innerHeight || 800 });
    const readSavedPos = () => {
        try {
            const raw = store?.read?.(STORAGE_KEY, null);
            if (raw && typeof raw === 'object' && Number.isFinite(raw.x) && Number.isFinite(raw.y)) {
                return dockMiniPosition(raw, readViewport(), raw.edge || '');
            }
        } catch (_) {}
        const vp = readViewport();
        return dockMiniPosition({ x: vp.width - MINI_SIZE - EDGE_MARGIN, y: vp.height - MINI_SIZE - 28 }, vp, 'right');
    };
    const savePos = pos => {
        try { store?.write?.(STORAGE_KEY, { x: pos.x, y: pos.y, edge: pos.edge }); } catch (_) {}
    };

    let position = readSavedPos();

    const dot = element(document, 'span', { className: 'yixue-mini-dock-dot', 'aria-hidden': 'true' });
    const dockBtn = button(document, '', () => {}, {
        id: 'yixue-mini-dock',
        className: 'yixue-mini-dock',
        'aria-label': '打开易学助手',
        title: '点击展开，拖动可吸附四边',
        hidden: true,
    });
    dockBtn.append(brand(document, logoUrl, 'yixue-mini-dock-icon'), dot);

    const popover = element(document, 'div', {
        id: 'yixue-mini-popover',
        className: 'yixue-mini-popover',
        role: 'region',
        'aria-label': '易学助手快捷控制',
        hidden: true,
    });

    const makeTile = (kind, label, iconGlyph) => {
        const stateText = element(document, 'span', { className: 'yixue-assist-state', text: '已开启' });
        const statusRow = element(document, 'span', { className: 'yixue-assist-status' }, [
            element(document, 'span', { className: 'yixue-assist-dot', 'aria-hidden': 'true' }),
            stateText,
        ]);
        const icon = element(document, 'span', { className: 'yixue-assist-icon', text: iconGlyph, 'aria-hidden': 'true' });
        const title = element(document, 'span', { className: 'yixue-assist-label', text: label });
        const tile = button(document, '', () => {
            const key = kind === 'video' ? 'assistVideo' : 'assistAnswer';
            const next = !(settings?.get?.(key, true) === true);
            try { settings?.set?.(key, next); } catch (_) {}
            syncAssist();
            try { onAssistChange?.(kind, next); } catch (_) {}
        }, {
            className: `yixue-assist-tile is-${kind}`,
            role: 'switch',
            'aria-checked': 'true',
            'data-assist-kind': kind,
        });
        tile.append(icon, title, statusRow);
        return { tile, stateText };
    };

    const videoTile = makeTile('video', '刷课助手', '▶');
    const answerTile = makeTile('answer', '答题助手', '✓');
    const expandBtn = button(document, '展开完整面板', () => {
        closePopover();
        onExpand?.();
    }, { className: 'yixue-mini-expand' });

    const header = element(document, 'div', { className: 'yixue-mini-pop-head' }, [
        brand(document, logoUrl, 'yixue-mini-pop-logo'),
        element(document, 'strong', { text: '易学助手 · 快捷控制' }),
    ]);
    const grid = element(document, 'div', { className: 'yixue-assist-grid' }, [videoTile.tile, answerTile.tile]);
    popover.append(header, grid, expandBtn);

    function syncAssist() {
        const videoOn = settings?.get?.('assistVideo', true) !== false;
        const answerOn = settings?.get?.('assistAnswer', true) !== false;
        videoTile.tile.setAttribute('aria-checked', String(videoOn));
        videoTile.tile.classList.toggle('is-active', videoOn);
        videoTile.stateText.textContent = videoOn ? (status === 'running' ? '运行中' : '已开启') : '已关闭';
        answerTile.tile.setAttribute('aria-checked', String(answerOn));
        answerTile.tile.classList.toggle('is-active', answerOn);
        answerTile.stateText.textContent = answerOn ? '已开启' : '已关闭';
        dockBtn.dataset.status = status === 'attention' ? 'attention' : (!videoOn && !answerOn ? 'paused' : status);
    }

    function applyDockPosition(pos) {
        position = pos;
        dockBtn.style.left = `${pos.x}px`;
        dockBtn.style.top = `${pos.y}px`;
        dockBtn.style.right = 'auto';
        dockBtn.style.bottom = 'auto';
        dockBtn.dataset.edge = pos.edge || 'right';
        if (popoverOpen) positionPopover();
    }

    function positionPopover() {
        const rect = popover.getBoundingClientRect();
        const coords = computePopoverPosition(position, readViewport(), {
            width: rect.width || POPOVER_WIDTH,
            height: rect.height || POPOVER_HEIGHT,
        });
        popover.style.left = `${coords.left}px`;
        popover.style.top = `${coords.top}px`;
        popover.dataset.edge = position.edge || 'right';
    }

    function clearTimers() {
        window.clearTimeout(openTimer); openTimer = null;
        window.clearTimeout(closeTimer); closeTimer = null;
        window.clearTimeout(touchTimer); touchTimer = null;
    }

    function openPopover() {
        if (!visible || destroyed || drag?.moved) return;
        clearTimers();
        syncAssist();
        popoverOpen = true;
        popover.hidden = false;
        positionPopover();
    }

    function closePopover() {
        clearTimers();
        popoverOpen = false;
        popover.hidden = true;
    }

    function scheduleOpen() {
        if (!visible || destroyed || drag?.moved) return;
        window.clearTimeout(closeTimer); closeTimer = null;
        if (popoverOpen) return;
        window.clearTimeout(openTimer);
        openTimer = window.setTimeout(openPopover, HOVER_OPEN_MS);
    }

    function scheduleClose() {
        window.clearTimeout(openTimer); openTimer = null;
        if (!popoverOpen) return;
        window.clearTimeout(closeTimer);
        closeTimer = window.setTimeout(closePopover, HOVER_CLOSE_MS);
    }

    const onPointerDown = event => {
        if (event.button !== 0) return;
        drag = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            origX: position.x,
            origY: position.y,
            moved: false,
            longPressed: false,
        };
        dockBtn.setPointerCapture?.(event.pointerId);
        if (event.pointerType === 'touch') {
            window.clearTimeout(touchTimer);
            touchTimer = window.setTimeout(() => {
                if (drag && !drag.moved) {
                    drag.longPressed = true;
                    openPopover();
                }
            }, LONG_PRESS_MS);
        }
    };

    const onPointerMove = event => {
        if (!drag || (drag.pointerId !== undefined && drag.pointerId !== event.pointerId)) return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved && Math.hypot(dx, dy) >= DRAG_THRESHOLD) {
            drag.moved = true;
            window.clearTimeout(touchTimer); touchTimer = null;
            closePopover();
            dockBtn.classList.add('is-dragging');
        }
        if (!drag.moved) return;
        const clamped = clampMiniPosition({ x: drag.origX + dx, y: drag.origY + dy }, readViewport());
        applyDockPosition({ ...clamped, edge: position.edge });
    };

    const onPointerUp = event => {
        if (!drag || (drag.pointerId !== undefined && drag.pointerId !== event.pointerId)) return;
        window.clearTimeout(touchTimer); touchTimer = null;
        const current = drag;
        drag = null;
        dockBtn.classList.remove('is-dragging');
        if (current.moved) {
            const docked = dockMiniPosition(position, readViewport());
            applyDockPosition(docked);
            savePos(docked);
            return;
        }
        if (current.longPressed) return;
        closePopover();
        onExpand?.();
    };

    const onKeyDown = event => {
        if (event.key === 'Escape' && popoverOpen) closePopover();
    };

    const onResize = () => {
        const docked = dockMiniPosition(position, readViewport(), position.edge);
        applyDockPosition(docked);
    };

    const onDocPointerDown = event => {
        if (!popoverOpen) return;
        const path = typeof event.composedPath === 'function' ? event.composedPath() : [event.target];
        if (path.includes(dockBtn) || path.includes(popover)) return;
        closePopover();
    };

    dockBtn.addEventListener('pointerdown', onPointerDown);
    dockBtn.addEventListener('pointerenter', scheduleOpen);
    dockBtn.addEventListener('pointerleave', scheduleClose);
    popover.addEventListener('pointerenter', () => { window.clearTimeout(closeTimer); closeTimer = null; });
    popover.addEventListener('pointerleave', scheduleClose);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onDocPointerDown, true);

    root.append(dockBtn, popover);
    applyDockPosition(position);
    syncAssist();

    return {
        element: dockBtn,
        popover,
        show({ label, onExpand: expandCb, onAssistChange: assistCb, status: nextStatus } = {}) {
            if (destroyed) return dockBtn;
            if (label) {
                dockBtn.setAttribute('aria-label', label);
                dockBtn.title = label;
            }
            if (typeof expandCb === 'function') onExpand = expandCb;
            if (typeof assistCb === 'function') onAssistChange = assistCb;
            if (nextStatus) status = nextStatus;
            visible = true;
            dockBtn.hidden = false;
            applyDockPosition(dockMiniPosition(position, readViewport(), position.edge));
            syncAssist();
            return dockBtn;
        },
        hide() {
            visible = false;
            dockBtn.hidden = true;
            closePopover();
        },
        setStatus(nextStatus) {
            status = nextStatus || 'idle';
            syncAssist();
        },
        openPopover,
        closePopover,
        syncAssist,
        position: () => ({ ...position }),
        destroy() {
            if (destroyed) return;
            destroyed = true;
            clearTimers();
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('pointercancel', onPointerUp);
            window.removeEventListener('resize', onResize);
            window.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('pointerdown', onDocPointerDown, true);
            dockBtn.remove();
            popover.remove();
        },
    };
}

module.exports = { createMiniDock, clampMiniPosition, dockMiniPosition, computePopoverPosition, STORAGE_KEY };
