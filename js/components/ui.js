// Shared interaction primitives: toast, dialogs, menus, avatar, select.
import { h, clear } from '../utils/dom.js';
import { icon } from './icons.js';
import { initials } from '../utils/format.js';

// ---------- Toast ----------
let toastRegion;
export function toast(message, { error = false, action, timeout = 4000 } = {}) {
  if (!toastRegion) {
    toastRegion = h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' });
    document.body.append(toastRegion);
  }
  const el = h('div', { class: ['toast', error && 'error'] }, h('span', null, message));
  if (action) el.append(h('button', { type: 'button', onclick: () => { action.run(); el.remove(); } }, action.label));
  toastRegion.append(el);
  setTimeout(() => el.remove(), action ? timeout + 2000 : timeout);
}

// ---------- Dialog ----------
// Native <dialog> with showModal(): focus trap, Escape and inert background come from the platform.
export function dialog({ title, body, actions = [], wide = false, onClose, initialFocus }) {
  const opener = document.activeElement;
  const dlg = h('dialog', { class: ['dialog', wide && 'wide'], 'aria-labelledby': 'dlg-title' });
  const close = (value) => { if (dlg.open) dlg.close(value ?? ''); };
  const head = h('div', { class: 'dialog-head' }, h('h2', { id: 'dlg-title' }, title),
    h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Đóng', onclick: () => close() }, icon('x')));
  const bodyEl = h('div', { class: 'dialog-body' }, body);
  const foot = actions.length ? h('div', { class: 'dialog-foot' }, actions.map(a =>
    h('button', { type: 'button', class: ['btn', a.kind], onclick: async () => { if (a.run && (await a.run(close)) === false) return; close(a.value); } }, a.label))) : null;
  dlg.append(head, bodyEl, foot);
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); }); // light dismiss on backdrop
  dlg.addEventListener('close', () => { onClose?.(dlg.returnValue); dlg.remove(); if (opener && document.contains(opener)) opener.focus(); });
  document.body.append(dlg);
  dlg.showModal();
  (initialFocus?.() || dlg.querySelector('[autofocus]') || foot?.firstElementChild)?.focus();
  return { el: dlg, close, body: bodyEl };
}

export function confirmDialog({ title, message, confirmLabel = 'Xác nhận', danger = false }) {
  return new Promise(resolve => {
    dialog({
      title, body: h('p', null, message),
      actions: [{ label: 'Hủy', value: 'no' }, { label: confirmLabel, kind: danger ? 'danger solid' : 'primary', value: 'yes' }],
      onClose: v => resolve(v === 'yes'),
    });
  });
}

export function promptDialog({ title, label, value = '', confirmLabel = 'Lưu', maxLength = 60 }) {
  return new Promise(resolve => {
    const input = h('input', { class: 'field', id: 'prompt-input', value, maxlength: maxLength, autocomplete: 'off' });
    const err = h('p', { class: 'error', hidden: true }, 'Không được để trống.');
    let result = null;
    const d = dialog({
      title, body: h('div', { class: 'form-row' }, h('label', { for: 'prompt-input' }, label), input, err),
      actions: [{ label: 'Hủy' }, { label: confirmLabel, kind: 'primary', run: () => {
        if (!input.value.trim()) { err.hidden = false; input.setAttribute('aria-invalid', 'true'); input.focus(); return false; }
        result = input.value.trim();
      } }],
      onClose: () => resolve(result), initialFocus: () => input,
    });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); d.el.querySelector('.dialog-foot .primary').click(); } });
  });
}

// ---------- Menu ----------
// Disclosure menu: button[aria-expanded] + list of actions. Arrow keys move, Escape closes.
export function menu(trigger, buildItems, { up = false } = {}) {
  const wrap = h('div', { class: 'menu-wrap' }, trigger);
  let panel = null;
  const close = (focus = true) => {
    if (!panel) return;
    panel.remove(); panel = null; trigger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', outside, true);
    if (focus) trigger.focus();
  };
  const outside = e => { if (!wrap.contains(e.target)) close(false); };
  trigger.setAttribute('aria-haspopup', 'true');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.addEventListener('click', () => {
    if (panel) return close();
    panel = h('div', { class: ['menu', up && 'up'], role: 'menu' });
    for (const it of buildItems()) {
      if (it === '-') { panel.append(h('hr')); continue; }
      if (it.head) { panel.append(h('div', { class: 'menu-head' }, it.head)); continue; }
      const tag = it.href ? 'a' : 'button';
      const el = h(tag, { class: ['menu-item', it.danger && 'danger'], role: 'menuitem', href: it.href, type: it.href ? null : 'button', tabindex: '-1',
        onclick: () => { close(!it.href); it.run?.(); } }, it.icon ? icon(it.icon) : null, it.label);
      panel.append(el);
    }
    wrap.append(panel);
    trigger.setAttribute('aria-expanded', 'true');
    panel.querySelector('.menu-item')?.focus();
    document.addEventListener('pointerdown', outside, true);
    panel.addEventListener('keydown', e => {
      const items = [...panel.querySelectorAll('.menu-item')];
      const i = items.indexOf(document.activeElement);
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      else if (e.key === 'Tab') close(false);
    });
  });
  return wrap;
}

// ---------- Avatar ----------
export function avatar(user, size = '') {
  const el = h('span', { class: ['avatar', size], 'aria-hidden': 'true' });
  if (user?.avatar) el.append(h('img', { src: user.avatar, alt: '' }));
  else el.textContent = initials(user?.displayName);
  return el;
}

// ---------- Select ----------
export function select({ label, value, options, onChange, all = 'Tất cả', id }) {
  const el = h('select', { class: ['select', value && 'on'], 'aria-label': label, id },
    h('option', { value: '' }, `${label}: ${all}`),
    options.map(([v, l]) => h('option', { value: v, selected: v === value }, l)));
  el.value = value || '';
  el.addEventListener('change', () => onChange(el.value));
  return el;
}

export function emptyState({ title, text, action }) {
  return h('div', { class: 'empty' }, h('strong', null, title), text ? h('p', null, text) : null, action || null);
}

export function setTitle(t) { document.title = t ? `${t} · Nguyễn Thái Hoàng` : 'Nguyễn Thái Hoàng · Data / BI Analyst'; }
export { clear };
