import { h } from '../utils/dom.js';
import { icon } from './icons.js';
import { projectHref, indexOf } from '../data.js';

export function cover(p, { eager = false } = {}) {
  return h('img', { src: p.cover.src, alt: p.cover.alt || '', loading: eager ? 'eager' : 'lazy', decoding: 'async', width: 1600, height: 1000 });
}

export const caseNo = p => String(indexOf(p) + 1).padStart(2, '0');

/** Large project row for the home page: cover, the question, what is inside the case study. */
export function projectRow(p, { eager = false } = {}) {
  const href = projectHref(p);
  return h('article', { class: 'prj' },
    h('a', { class: 'prj-cover', href, tabindex: '-1', 'aria-hidden': 'true' }, cover(p, { eager })),
    h('div', { class: 'prj-body' },
      h('p', { class: 'prj-no' }, `Case study ${caseNo(p)}`),
      h('h3', { class: 'prj-title' }, h('a', { href }, p.title)),
      h('p', { class: 'prj-sum' }, p.summary),
      h('dl', { class: 'prj-facts' },
        h('div', null, h('dt', null, 'Công cụ'), h('dd', null, p.tools)),
        h('div', null, h('dt', null, 'Dữ liệu'), h('dd', null, p.dataNote))),
      h('ul', { class: 'prj-inside', 'aria-label': 'Có trong case study' }, p.inside.map(x => h('li', null, x))),
      h('a', { class: 'btn small', href }, 'Đọc case study', icon('arrowRight'))));
}
