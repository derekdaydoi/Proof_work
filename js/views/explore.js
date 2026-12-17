import { h, clear } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { select, emptyState, setTitle, avatar } from '../components/ui.js';
import { projectCard, cover, projectHref, profileHref } from '../components/cards.js';
import { DISCIPLINES, INDUSTRIES, PROJECT_TYPES, LEVELS, SORTS, label, has } from '../taxonomy.js';
import * as projects from '../repositories/projects.js';
import { getUser } from '../repositories/people.js';
import * as router from '../router.js';
import * as store from '../store.js';

const PAGE = 12;
const KEYS = ['q', 'category', 'industry', 'skill', 'type', 'level', 'sort'];

export function exploreView({ query }) {
  setTitle('Khám phá');
  const f = Object.fromEntries(KEYS.map(k => [k, query[k] || '']));
  if (!has('SORTS', f.sort)) f.sort = 'recommended';
  let shown = PAGE;

  const results = h('div', { class: 'stack-results', style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-10)' } });
  const filtersEl = h('div', { class: 'filters' });
  const live = h('p', { class: 'sr-only', 'aria-live': 'polite' });

  const active = () => ['q', 'category', 'industry', 'skill', 'type', 'level'].some(k => f[k]);
  const set = (k, v) => { f[k] = v; shown = PAGE; router.replaceQuery({ ...f, sort: f.sort === 'recommended' ? '' : f.sort }); draw(); };

  function drawFilters(count) {
    const fac = projects.facets();
    const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Lĩnh vực chuyên môn' },
      [['', 'Tất cả dự án'], ...DISCIPLINES].map(([id, text]) =>
        h('button', { type: 'button', class: 'chip', 'aria-pressed': String(f.category === id), onclick: () => set('category', id) }, text)));
    const skillOpts = fac.skills.map(s => [s, s]);
    if (f.skill && !fac.skills.includes(f.skill)) skillOpts.unshift([f.skill, f.skill]);
    const row = h('div', { class: 'filter-row' },
      select({ label: 'Ngành', value: f.industry, options: INDUSTRIES.filter(([id]) => fac.industries.has(id) || id === f.industry), onChange: v => set('industry', v) }),
      select({ label: 'Kỹ năng', value: f.skill, options: skillOpts, onChange: v => set('skill', v) }),
      select({ label: 'Loại dự án', value: f.type, options: PROJECT_TYPES.filter(([id]) => fac.types.has(id) || id === f.type), onChange: v => set('type', v) }),
      select({ label: 'Kinh nghiệm', value: f.level, options: LEVELS, onChange: v => set('level', v) }),
      active() ? h('button', { type: 'button', class: 'btn ghost small', onclick: () => { for (const k of KEYS) f[k] = ''; f.sort = 'recommended'; set('q', ''); } }, icon('x'), 'Xóa bộ lọc') : null,
      h('span', { class: 'grow' }),
      h('span', { class: 'result-count' }, `${count} dự án`),
      (() => { const s = h('select', { class: 'select', 'aria-label': 'Sắp xếp' }, SORTS.map(([v, l]) => h('option', { value: v, selected: v === f.sort }, `Sắp xếp: ${l}`)));
        s.value = f.sort; s.addEventListener('change', () => set('sort', s.value)); return s; })());
    const parts = [chips, row];
    if (f.q) parts.push(h('p', { class: 't-body-s muted' }, 'Kết quả cho “', h('strong', { style: { color: 'var(--text-primary)' } }, f.q), '” · ',
      h('button', { type: 'button', class: 'link-btn', onclick: () => set('q', '') }, 'Bỏ từ khóa')));
    if (f.level) parts.push(h('p', { class: 't-caption muted' }, 'Lọc theo kinh nghiệm chỉ áp dụng cho tác giả đã khai báo số năm kinh nghiệm.'));
    clear(filtersEl).append(...parts);
  }

  function featured(p) {
    const a = getUser(p.authorId);
    const blocks = p.contentBlocks;
    const metric = blocks.find(b => b.type === 'metric')?.content.items.slice(0, 3) || [];
    return h('section', { class: 'featured', 'aria-labelledby': 'feat-title' },
      h('a', { class: 'pcard-cover', href: projectHref(p), tabindex: '-1', 'aria-hidden': 'true' }, cover(p, { eager: true })),
      h('div', { class: 'featured-body' },
        h('span', { class: 't-label muted' }, 'Tuyển chọn · ', label('DISCIPLINES', p.category)),
        h('h2', { id: 'feat-title' }, h('a', { href: projectHref(p) }, p.title)),
        h('p', { class: 'muted' }, p.summary),
        metric.length ? h('ul', { class: 'featured-points' }, metric.map(m => h('li', null, h('b', null, m.value), h('span', null, m.label)))) : null,
        a ? h('a', { class: 'pcard-author', href: profileHref(a) }, avatar(a, 'sm'), h('span', null, a.displayName)) : null));
  }

  function draw() {
    const list = projects.query(f);
    drawFilters(list.length);
    live.textContent = `${list.length} dự án phù hợp`;
    clear(results);
    if (!list.length) {
      results.append(emptyState({ title: 'Không có dự án phù hợp', text: 'Thử bỏ bớt bộ lọc hoặc dùng từ khóa khác. Tìm kiếm không phân biệt dấu tiếng Việt.',
        action: h('button', { type: 'button', class: 'btn', onclick: () => { for (const k of KEYS) f[k] = ''; f.sort = 'recommended'; set('q', ''); } }, 'Xóa bộ lọc') }));
      return;
    }
    let rest = list;
    if (!active() && f.sort === 'recommended' && list[0]?.rank === 1) { results.append(featured(list[0])); rest = list.slice(1); }
    const grid = h('div', { class: 'pgrid' }, rest.slice(0, shown).map((p, i) => projectCard(p, { eager: i < 4 })));
    results.append(grid);
    if (rest.length > shown) {
      results.append(h('div', { class: 'load-more' },
        h('button', { type: 'button', class: 'btn', onclick: () => {
          const from = shown; shown += PAGE;
          grid.append(...rest.slice(from, shown).map(p => projectCard(p)));
          if (shown >= rest.length) results.querySelector('.load-more')?.remove();
          else results.querySelector('.load-more .caption').textContent = `Đang hiện ${Math.min(shown, rest.length)} / ${rest.length}`;
          grid.children[from]?.querySelector('.pcard-title a')?.focus();
        } }, 'Xem thêm dự án'),
        h('span', { class: 'caption t-caption muted' }, `Đang hiện ${shown} / ${rest.length}`)));
    }
  }

  draw();
  const unsub = store.subscribe(e => { if (e === 'data') draw(); });

  const node = h('div', { class: 'page' },
    h('div', { class: 'page-head' }, h('div', null, h('h1', null, 'Khám phá'), h('p', null, 'Xem cách người làm nghề giải những bài toán thật: đề bài, cách nghĩ, quyết định và kết quả.'))),
    filtersEl, live, results);
  return { node, cleanup: unsub };
}
