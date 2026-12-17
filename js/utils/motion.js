// Quiet motion: reveal on scroll, KPI count-up, route transitions.
// Everything is skipped when the user prefers reduced motion; content is never hidden without JS.

const mq = matchMedia('(prefers-reduced-motion: reduce)');
export const reduced = () => mq.matches;

const REVEAL = '.pcard, .featured, .person, .pd-cover, .b-figure, .b-metrics, .b-table, .b-process, .b-tree, .b-timeline, .prow, .about-steps > li, .skill-proof > div, .side-facts';
const COUNT = '.b-metric .v, .featured-points b';

let io = null;
function observer() {
  if (io) return io;
  io = new IntersectionObserver(entries => {
    const hits = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
    hits.forEach((e, i) => {
      const el = e.target;
      io.unobserve(el);
      if (el.classList.contains('rv')) { el.style.setProperty('--rv-d', `${Math.min(i, 6) * 60}ms`); el.classList.add('in'); }
      if (el.dataset.count === 'wait') countUp(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  return io;
}

// "91,9 tỷ" -> { pre: '', num: 91.9, dec: 1, dot: false, post: ' tỷ' }. Vietnamese: comma decimal, dot thousands.
function parse(text) {
  const m = text.match(/^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(.*)$/s);
  if (!m) return null;
  const num = Number(m[2].replace(/\./g, '') + (m[3] ? '.' + m[3] : ''));
  if (!Number.isFinite(num) || num === 0) return null;
  return { pre: m[1], num, dec: m[3] ? m[3].length : 0, dot: m[2].includes('.'), post: m[4] };
}
function fmt(v, p) {
  let [int, frac] = v.toFixed(p.dec).split('.');
  if (p.dot) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return p.pre + int + (frac ? ',' + frac : '') + p.post;
}

function prepCount(el) {
  const text = el.textContent;
  const p = parse(text.trim());
  if (!p) return;
  el._count = p;
  const shown = document.createElement('span');
  shown.setAttribute('aria-hidden', 'true');
  shown.textContent = fmt(0, p);
  const real = document.createElement('span');
  real.className = 'sr-only';
  real.textContent = text;
  el.replaceChildren(shown, real);
  el.dataset.count = 'wait';
  observer().observe(el);
}
function countUp(el) {
  el.dataset.count = 'done';
  const p = el._count, shown = el.firstChild;
  const t0 = performance.now(), dur = 900;
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    shown.textContent = fmt(p.num * e, p);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function enhance(root) {
  if (reduced() || !('IntersectionObserver' in window)) return;
  for (const el of root.querySelectorAll(REVEAL)) {
    if (el.dataset.rv || el.closest('.preview-frame, dialog')) continue;
    el.dataset.rv = '1';
    el.classList.add('rv');
    observer().observe(el);
  }
  for (const el of root.querySelectorAll(COUNT)) {
    if (el.dataset.count || el.closest('.preview-frame, dialog')) continue;
    el.dataset.count = 'skip';
    prepCount(el);
  }
}

// Watch a container so content added later ("Xem thêm", filters, tabs) is enhanced too.
export function watch(root) {
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; enhance(root); });
  }).observe(root, { childList: true, subtree: true });
}

// Swap page content inside a view transition when the browser supports it.
export function swap(update, animate) {
  if (!animate || reduced() || !document.startViewTransition) { update(); return; }
  if (document.hidden) { update(); return; }
  const t = document.startViewTransition(update);
  // A skipped transition (fast clicks) rejects these promises; the DOM update still runs.
  for (const p of [t.ready, t.finished]) p?.catch(() => {});
}
