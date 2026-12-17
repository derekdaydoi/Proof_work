import { h } from '../utils/dom.js';
import { icon } from './icons.js';
import { coverSvg } from './covers.js';
import { avatar, toast } from './ui.js';
import { label } from '../taxonomy.js';
import { formatCount } from '../utils/format.js';
import { getUser } from '../repositories/people.js';
import { stats } from '../repositories/projects.js';
import * as interactions from '../repositories/interactions.js';
import { StorageFullError } from '../store.js';

export const projectHref = p => `#/projects/${encodeURIComponent(p.slug)}`;
export const profileHref = u => `#/profile/${encodeURIComponent(u.username)}`;

export function cover(p, { eager = false } = {}) {
  if (p.cover?.type === 'image' && p.cover.src) {
    return h('img', { src: p.cover.src, alt: p.cover.alt || '', loading: eager ? 'eager' : 'lazy', decoding: 'async', width: 1600, height: 1000 });
  }
  return coverSvg(p.cover, p.id);
}

export function saveButton(p, { onChange } = {}) {
  const btn = h('button', { type: 'button', class: 'icon-btn' }, icon('bookmark'));
  const sync = () => {
    const on = interactions.has('save', p.id);
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? `Bỏ lưu: ${p.title}` : `Lưu: ${p.title}`);
    btn.title = on ? 'Bỏ lưu' : 'Lưu';
  };
  sync();
  btn.addEventListener('click', () => {
    try {
      const on = interactions.toggle('save', p.id);
      sync();
      toast(on ? 'Đã lưu vào mục Đã lưu' : 'Đã bỏ lưu', on ? undefined : { action: { label: 'Hoàn tác', run: () => { interactions.toggle('save', p.id); sync(); onChange?.(); } } });
      onChange?.(on);
    } catch (e) { toast(e instanceof StorageFullError ? e.message : 'Không lưu được.', { error: true }); }
  });
  return btn;
}

export function projectCard(p, { eager = false, onSaveChange } = {}) {
  const author = getUser(p.authorId);
  const s = stats(p);
  const href = projectHref(p);
  return h('article', { class: 'pcard' },
    h('a', { class: 'pcard-cover', href, tabindex: '-1', 'aria-hidden': 'true' }, cover(p, { eager })),
    h('div', { class: 'pcard-head' },
      h('h3', { class: 'pcard-title' }, h('a', { href }, p.title || 'Chưa đặt tên')),
      saveButton(p, { onChange: onSaveChange })),
    h('div', { class: 'pcard-meta' },
      author ? h('a', { class: 'pcard-author', href: profileHref(author) }, avatar(author, 'xs'), h('span', null, author.displayName)) : null,
      h('span', { class: 'pcard-stats' },
        s.appreciations ? h('span', { title: 'Lượt thích' }, icon('heart'), h('span', { class: 'sr-only' }, 'Lượt thích: '), formatCount(s.appreciations)) : null,
        s.views ? h('span', { title: 'Lượt xem' }, icon('eye'), h('span', { class: 'sr-only' }, 'Lượt xem: '), formatCount(s.views)) : null)),
    h('div', { class: 'pcard-sub' },
      h('span', null, label('DISCIPLINES', p.category) || 'Chưa phân loại'),
      p.industry ? [h('span', { class: 'sep', 'aria-hidden': 'true' }), h('span', null, label('INDUSTRIES', p.industry))] : null,
      p.demo ? h('span', { class: 'label-tag', title: 'Dự án và tác giả hư cấu, dùng để minh họa' }, 'Minh họa') : null,
      p.status === 'draft' ? h('span', { class: 'label-tag strong' }, 'Bản nháp') : null));
}

export function personCard(u, projects) {
  const thumbs = projects.slice(0, 3);
  return h('article', { class: 'person' },
    h('div', { class: 'person-head' }, avatar(u, 'lg'),
      h('div', null,
        h('h3', { class: 'person-name' }, h('a', { href: profileHref(u) }, u.displayName)),
        h('p', { class: 'person-headline' }, u.headline || u.role || ''))),
    h('div', { class: 'pcard-sub' },
      h('span', null, label('DISCIPLINES', u.discipline) || '—'),
      u.industry ? [h('span', { class: 'sep', 'aria-hidden': 'true' }), h('span', null, label('INDUSTRIES', u.industry))] : null,
      u.location ? [h('span', { class: 'sep', 'aria-hidden': 'true' }), h('span', null, u.location)] : null,
      u.demo ? h('span', { class: 'label-tag' }, 'Minh họa') : null),
    thumbs.length ? h('div', { class: 'person-thumbs' }, thumbs.map(p => h('a', { href: projectHref(p), 'aria-label': p.title, title: p.title }, cover(p))),
      Array.from({ length: 3 - thumbs.length }, () => h('span', { 'aria-hidden': 'true' }))) : null,
    h('div', { class: 'person-foot' },
      h('span', { class: 't-body-s muted' }, `${projects.length} dự án đã đăng`),
      h('a', { class: 'btn small', href: profileHref(u) }, 'Xem hồ sơ')));
}
