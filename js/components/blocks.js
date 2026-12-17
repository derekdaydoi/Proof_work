// Renders case-study content blocks. Every string is inserted as text.
import { h } from '../utils/dom.js';
import { icon } from './icons.js';
import { label } from '../taxonomy.js';
import { slugify } from '../utils/format.js';
import { highlight } from './highlight.js';

function tree(node) {
  if (!node) return null;
  return h('li', null,
    h('span', { class: 'node' }, node.label, node.note ? h('em', null, node.note) : null),
    node.children?.length ? h('ul', null, node.children.map(tree)) : null);
}

const isNum = s => /^[\s+−\-~≈]*[\d.,]+\s*(%|tỷ|triệu|đ|K|M|lần|điểm %|\/năm)?$/.test(s);

const render = {
  heading(c, ctx) {
    if (c.level === 3) return h('h3', { class: 'b-sub' }, c.text);
    const id = ctx.uniqueId(slugify(c.text));
    ctx.toc.push({ id, text: c.text });
    return h('h2', { class: 'b-heading', id }, c.text);
  },
  paragraph: c => h('p', { class: 'b-p' }, c.text),
  list: c => h(c.ordered ? 'ol' : 'ul', { class: 'b-list' }, c.items.map(i => h('li', null, i))),
  metric: c => h('div', { class: 'b-metrics', role: 'list' }, c.items.filter(m => m.value.trim()).map(m => h('div', { class: 'b-metric', role: 'listitem' },
    h('span', { class: 'v' }, m.value), h('span', { class: 'l' }, m.label), m.note ? h('span', { class: 't-caption muted' }, m.note) : null,
    h('span', { class: 'label-tag basis', title: 'Cách có được con số này' }, label('BASIS', m.basis))))),
  image: c => c.src ? h('figure', { class: 'b-figure' },
    h('img', { src: c.src, alt: c.alt || '', loading: 'lazy', decoding: 'async' }),
    c.caption ? h('figcaption', null, c.caption) : null) : null,
  quote: c => h('blockquote', { class: 'b-quote' }, h('p', null, c.text), c.cite ? h('cite', null, c.cite) : null),
  table: c => {
    const num = c.columns.map((_, j) => c.rows.length > 0 && c.rows.every(r => !r[j] || isNum(r[j])));
    return h('div', { class: 'b-table-wrap', role: 'region', 'aria-label': c.caption || 'Bảng', tabindex: '0' },
      h('table', { class: 'b-table' }, c.caption ? h('caption', null, c.caption) : null,
        h('thead', null, h('tr', null, c.columns.map(col => h('th', { scope: 'col' }, col)))),
        h('tbody', null, c.rows.map(r => h('tr', null, r.map((cell, j) => h('td', { class: num[j] ? 'num' : null }, cell)))))));
  },
  process: c => h('ol', { class: 'b-process' }, c.steps.map(s => h('li', null, h('b', null, s.title), s.text ? h('span', null, s.text) : null))),
  timeline: c => h('ol', { class: 'b-timeline' }, c.items.map(i => h('li', null, h('span', { class: 'when' }, i.when),
    h('div', null, h('b', null, i.title), i.text ? h('span', null, i.text) : null)))),
  tree: c => c.root ? h('figure', { class: 'b-figure' }, h('div', { class: 'b-tree', role: 'region','aria-label': c.caption || 'Sơ đồ cây', tabindex: '0' }, h('ul', null, tree(c.root))),
    c.caption ? h('figcaption', null, c.caption) : null) : null,
  code: c => h('figure', { class: 'b-code-wrap' },
    h('figcaption', { class: 'b-code-head' }, c.lang ? h('span', { class: 'lang' }, c.lang) : null, c.caption ? h('span', null, c.caption) : null),
    h('pre', { class: 'b-code', tabindex: '0', 'aria-label': `Code ${c.lang}${c.caption ? ': ' + c.caption : ''}` }, h('code', null, highlight(c.code, c.lang))),
    c.notes?.length ? h('div', { class: 'b-why' }, h('p', { class: 'b-why-title' }, 'Vì sao viết thế này'),
      h('ol', null, c.notes.map(n => h('li', null, n)))) : null),
  link: c => c.url ? h('a', { class: 'b-link', href: c.url, target: '_blank', rel: 'noopener noreferrer' }, icon('link'),
    h('div', null, h('b', null, c.title || c.url), h('span', null, c.description || new URL(c.url).hostname)), icon('arrowUpRight')) : null,
  document: c => {
    const inner = [icon('file'), h('div', null, h('b', null, c.title), c.note ? h('span', null, c.note) : null)];
    return c.url ? h('a', { class: 'b-doc', href: c.url, target: '_blank', rel: 'noopener noreferrer' }, inner, icon('arrowUpRight')) : h('div', { class: 'b-doc' }, inner);
  },
  divider: () => h('hr', { class: 'b-divider' }),
  hypotheses: c => h('ol', { class: 'b-hyp' }, c.rows.map(r => h('li', null,
    h('div', { class: 'claim' }, h('span', { class: 'k' }, 'Giả thuyết'), h('b', null, r.claim)),
    h('div', { class: 'test' }, h('span', { class: 'k' }, 'Kiểm bằng'), h('span', null, r.test)),
    h('div', { class: 'res' }, h('span', { class: ['verdict', `v-${r.verdict}`] }, { yes: 'Đúng', no: 'Sai', open: 'Chưa kết luận', part: 'Đúng một phần' }[r.verdict] || r.verdict),
      h('span', null, r.finding))))),
};

export function isEmptyBlock(b) {
  const c = b.content || {};
  switch (b.type) {
    case 'heading': case 'paragraph': return !c.text?.trim();
    case 'list': return !c.items?.length;
    case 'metric': return !c.items?.some(m => m.value.trim());
    case 'image': return !c.src;
    case 'quote': return !c.text?.trim();
    case 'table': return !c.columns?.some(x => x.trim());
    case 'process': return !c.steps?.length;
    case 'timeline': return !c.items?.length;
    case 'tree': return !c.root?.label;
    case 'code': return !c.code?.trim();
    case 'link': return !c.url;
    case 'document': return !c.title?.trim();
    default: return false;
  }
}

export function renderBlocks(blocks) {
  const used = new Set();
  const ctx = { toc: [], uniqueId(base) { let id = 's-' + base, i = 2; while (used.has(id)) id = `s-${base}-${i++}`; used.add(id); return id; } };
  const nodes = [...blocks].sort((a, b) => a.position - b.position).filter(b => !isEmptyBlock(b)).map(b => render[b.type]?.(b.content, ctx)).filter(Boolean);
  return { nodes, toc: ctx.toc };
}
