'use strict';

const { matchAnswer, normalizeType, normalizeText, booleanValue, normalizeBooleanOptions } = require('./matcher.js');
const { unwrapWindow } = require('../core/primitives.js');

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}

function setNativeValue(element, value) {
    const view = element.ownerDocument?.defaultView;
    const proto = element.tagName === 'TEXTAREA' ? view?.HTMLTextAreaElement?.prototype : view?.HTMLInputElement?.prototype;
    const setter = proto && Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (typeof setter === 'function') setter.call(element, value);
    else element.value = value;
}

function emitChanges(element) {
    const view = element.ownerDocument?.defaultView;
    const EventClass = view?.Event;
    if (!EventClass) return;
    element.dispatchEvent(new EventClass('input', { bubbles: true }));
    element.dispatchEvent(new EventClass('change', { bubbles: true }));
    element.dispatchEvent(new EventClass('blur', { bubbles: true }));
}

function isSelected(choice) {
    if (choice.input) return choice.input.checked;
    const element = choice.element;
    return element.getAttribute('aria-checked') === 'true' ||
        element.matches('.check_answer,.check_answer_dx,.checked,.selected,.on,.cur,.is-checked') ||
        Boolean(element.querySelector('.check_answer,.check_answer_dx,.checked,.selected,.is-checked,[aria-checked="true"]'));
}

function prepareFill(field, value, host) {
    const element = field.element;
    if (!element || element.disabled || element.readOnly) return null;
    if (field.kind === 'editor') {
        const editor = field.id && host?.UE?.getEditor?.(field.id);
        if (typeof editor?.setContent === 'function') return () => editor.setContent(escapeHtml(value).replace(/\r?\n/g, '<br>'));
        return null;
    }
    if (field.kind === 'prosemirror') {
        return () => {
            const doc = element.ownerDocument;
            element.replaceChildren(...String(value).split(/\r?\n/).map(line => {
                const p = doc.createElement('p');
                p.textContent = line;
                return p;
            }));
            emitChanges(element);
        };
    }
    if (field.kind === 'contenteditable') {
        return () => {
            const text = String(value ?? '');
            const doc = element.ownerDocument;
            if (text.includes('\n') && doc?.createElement && typeof element.replaceChildren === 'function') {
                element.replaceChildren(...text.split(/\r?\n/).map(line => {
                    const p = doc.createElement('p');
                    p.textContent = line;
                    return p;
                }));
            } else {
                element.textContent = text;
            }
            emitChanges(element);
        };
    }
    return () => { setNativeValue(element, value); emitChanges(element); };
}

function fillMatching(question, values) {
    const boxes = question.matchingBoxes || [];
    if (!boxes.length || boxes.length !== values.length) return false;
    let filled = 0;
    boxes.forEach((box, index) => {
        const target = String(values[index] || '').trim().toUpperCase();
        if (!target) return;
        const item = Array.from(box.querySelectorAll('li[data]')).find(node => String(node.getAttribute('data') || '').trim().toUpperCase() === target);
        const link = item?.querySelector('a') || item;
        if (link) { link.click(); filled++; return; }
        const opt = Array.from(box.querySelectorAll('option[value]')).find(node => String(node.getAttribute('value') || '').trim().toUpperCase() === target);
        if (opt) {
            box.querySelector('option[selected]')?.removeAttribute('selected');
            opt.setAttribute('selected', '');
            if (box.tagName === 'SELECT') { box.value = opt.value; emitChanges(box); }
            const chosenLabel = box.parentElement?.querySelector('.chosen-single span');
            if (chosenLabel) chosenLabel.textContent = opt.textContent || target;
            filled++;
        }
    });
    return filled === boxes.length;
}

function fillComposite(question, values) {
    const subs = question.subQuestions || [];
    if (!subs.length || subs.length !== values.length) return false;
    let filled = 0;
    subs.forEach((sub, index) => {
        const raw = String(values[index] || '').trim();
        const upper = raw.toUpperCase();
        const key = normalizeText(raw);
        const hit = sub.options.find(opt => opt.letter === upper || (key && normalizeText(opt.text) === key));
        if (hit) { hit.element.click(); filled++; }
    });
    return filled === subs.length;
}

function confirmModernHost(question, match, choices, booleanOptions) {
    if (question.host?.kind !== 'modern-chapter') return true;
    const expected = match.indices.map(index => choices[index].letter).sort().join('');
    const actual = question.host.answerInput?.value?.replace(/[\s,，、]/g, '').toUpperCase().split('').sort().join('');
    const actualValue = question.host.answerInput?.value;
    const truth = booleanOptions?.[match.indices[0]]?.truth;
    const nativeJudgment = normalizeType(question.type) === 'judge' && truth !== undefined && booleanValue(actualValue) === truth;
    return nativeJudgment || (Boolean(expected) && expected === actual);
}

function applyCore(question, answer, { unsafeWindow, answerFormat = 'text' } = {}) {
    const match = matchAnswer(question, answer, { answerFormat });
    if (!match.matched) return { done: true, result: { ...match, applied: false } };
    const host = unwrapWindow(unsafeWindow || question.element?.ownerDocument?.defaultView);
    const type = normalizeType(question.type);
    try {
        if (type === 'fill' || type === 'answer') {
            const writes = question.fields.map((field, index) => prepareFill(field, match.values[index] ?? '', host));
            if (writes.some(write => !write)) return { done: true, result: { ...match, applied: false, reason: 'unavailable-editor' } };
            writes.forEach(write => write());
            if (question.nativeId && typeof host?.syncAnswer === 'function') host.syncAnswer(question.nativeId, type === 'answer' ? '4' : '2');
            return { done: true, result: { ...match, applied: true } };
        }
        if (type === 'matching') {
            return { done: true, result: { ...match, applied: fillMatching(question, match.values), reason: 'host-write-failed' } };
        }
        if (type === 'cloze' || type === 'reading') {
            return { done: true, result: { ...match, applied: fillComposite(question, match.values), reason: 'host-write-failed' } };
        }
        const choices = question.choices || [];
        const booleanOptions = normalizeBooleanOptions(question);
        const chosen = new Set(match.indices);
        const multiple = type === 'multiple';
        const cannotChange = choice => choice.input?.disabled || choice.element.getAttribute('aria-disabled') === 'true';
        if (match.indices.some(index => !choices[index]?.element) || choices.some((choice, index) => {
            const change = chosen.has(index) ? !isSelected(choice) : multiple && isSelected(choice);
            return change && cannotChange(choice);
        })) {
            return { done: true, result: { ...match, applied: false, reason: 'unavailable-option' } };
        }
        if (question.host?.kind === 'mobile-chapter') {
            if (!question.host.answerInput) return { done: true, result: { ...match, applied: false, reason: 'unavailable-host-answer' } };
            let value = match.indices.map(index => choices[index].letter || String.fromCharCode(65 + index)).sort().join('');
            let judgment = null;
            if (type === 'judge') {
                const truth = booleanValue(booleanOptions?.[match.indices[0]]?.text || choices[match.indices[0]].text);
                if (truth === null) return { done: true, result: { ...match, applied: false, reason: 'unmatched-judgment' } };
                judgment = truth;
                value = String(truth);
            }
            setNativeValue(question.host.answerInput, value);
            choices.forEach((choice, index) => choice.element.classList.toggle('cur', chosen.has(index)));
            emitChanges(question.host.answerInput);
            const stored = question.host.answerInput.value;
            if ((judgment === null ? stored !== value : booleanValue(stored) !== judgment) || choices.some((choice, index) => isSelected(choice) !== chosen.has(index))) {
                return { done: true, result: { ...match, applied: false, reason: 'host-selection-unconfirmed' } };
            }
            return { done: true, result: { ...match, applied: true } };
        }
        choices.forEach((choice, index) => {
            const selected = isSelected(choice);
            const desired = chosen.has(index);
            if ((desired && !selected) || (multiple && selected && !desired)) (choice.input || choice.element).click();
        });
        const verify = () => !choices.some((choice, index) => isSelected(choice) !== chosen.has(index))
            && confirmModernHost(question, match, choices, booleanOptions);
        if (verify()) return { done: true, result: { ...match, applied: true } };
        return { done: false, match, verify };
    } catch (_) {
        return { done: true, result: { ...match, applied: false, reason: 'host-write-failed' } };
    }
}

function applyAnswer(question, answer, options = {}) {
    const step = applyCore(question, answer, options);
    if (step.done) return step.result;
    return { ...step.match, applied: false, reason: 'host-selection-unconfirmed' };
}

async function applyAnswerAsync(question, answer, options = {}) {
    const step = applyCore(question, answer, options);
    if (step.done) return step.result;
    // Vue / 智慧树等异步组件在点击后需等待微任务或下一帧才更新 .is-checked / aria-checked
    for (const waitMs of [0, 30, 60, 80]) {
        await new Promise(resolve => setTimeout(resolve, waitMs));
        try { if (step.verify()) return { ...step.match, applied: true }; } catch (_) {}
    }
    return { ...step.match, applied: false, reason: 'host-selection-unconfirmed' };
}

module.exports = { applyAnswer, applyAnswerAsync, escapeHtml };
