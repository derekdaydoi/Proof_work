// Safe DOM builder. User content always goes through text nodes or attribute setters,
// never through innerHTML. Only internally generated SVG markup uses `svg()`.

const BOOL_ATTRS = new Set(['hidden', 'disabled', 'checked', 'required', 'readonly', 'multiple', 'open', 'selected', 'autofocus']);

export function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  if (attrs) setAttrs(el, attrs);
  append(el, children);
  return el;
}

export function setAttrs(el, attrs) {
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = Array.isArray(v) ? v.filter(Boolean).join(' ') : v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'value') el.value = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'href' || k === 'src') el.setAttribute(k, safeUrl(v, k === 'src'));
    else if (BOOL_ATTRS.has(k)) { if (v) el.setAttribute(k, ''); if (k === 'checked') el.checked = !!v; }
    else el.setAttribute(k, v === true ? '' : String(v));
  }
}

export function append(el, children) {
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false || c === true) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export function clear(el) { while (el.firstChild) el.firstChild.remove(); return el; }

// Accepts relative paths, hash routes, http(s), mailto and (for images) data:image URLs.
export function safeUrl(url, isImage = false) {
  const s = String(url ?? '').trim();
  if (!s) return '#';
  if (s.startsWith('#') || s.startsWith('./') || s.startsWith('assets/')) return s;
  if (isImage && /^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(s)) return s;
  if (isImage && s.startsWith('blob:')) return s;
  try {
    const u = new URL(s);
    if (u.protocol === 'https:' || u.protocol === 'http:' || (!isImage && u.protocol === 'mailto:')) return u.href;
  } catch { /* invalid */ }
  return '#';
}

// Parse internally generated SVG markup (covers, icons). Never pass user text here unescaped.
const parser = new DOMParser();
export function svg(markup) {
  const doc = parser.parseFromString(markup, 'image/svg+xml');
  return document.importNode(doc.documentElement, true);
}

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

let uid = 0;
export const nextId = (p = 'id') => `${p}-${++uid}`;

export function debounce(fn, ms) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}
