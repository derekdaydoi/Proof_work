import { h, clear } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { select, emptyState, setTitle } from '../components/ui.js';
import { personCard } from '../components/cards.js';
import { DISCIPLINES, INDUSTRIES } from '../taxonomy.js';
import { queryPeople, peopleFacets } from '../repositories/people.js';
import { byAuthor } from '../repositories/projects.js';
import * as router from '../router.js';

const KEYS = ['q', 'discipline', 'industry', 'skill', 'location'];

export function professionalsView({ query }) {
  setTitle('Chuyên gia');
  const f = Object.fromEntries(KEYS.map(k => [k, query[k] || '']));
  const filtersEl = h('div', { class: 'filters' });
  const results = h('div');
  const live = h('p', { class: 'sr-only', 'aria-live': 'polite' });
  const search = h('input', { type: 'search', placeholder: 'Tìm theo tên, chức danh, kỹ năng…', value: f.q, 'aria-label': 'Tìm chuyên gia', autocomplete: 'off' });
  let t;
  search.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => set('q', search.value.trim()), 200); });
  const active = () => KEYS.some(k => f[k]);
  const set = (k, v) => { f[k] = v; router.replaceQuery(f); draw(); };

  function draw() {
    const fac = peopleFacets();
    const people = queryPeople(f);
    live.textContent = `${people.length} người phù hợp`;
    clear(filtersEl).append(
      h('div', { class: 'chips', role: 'group', 'aria-label': 'Lĩnh vực' },
        [['', 'Tất cả'], ...DISCIPLINES].map(([id, text]) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(f.discipline === id), onclick: () => set('discipline', id) }, text))),
      h('div', { class: 'filter-row' },
        select({ label: 'Ngành', value: f.industry, options: INDUSTRIES.filter(([id]) => fac.industries.has(id)), onChange: v => set('industry', v) }),
        select({ label: 'Kỹ năng', value: f.skill, options: fac.skills.map(s => [s, s]), onChange: v => set('skill', v) }),
        select({ label: 'Nơi làm việc', value: f.location, options: fac.locations.map(s => [s, s]), onChange: v => set('location', v) }),
        active() ? h('button', { type: 'button', class: 'btn ghost small', onclick: () => { KEYS.forEach(k => { f[k] = ''; }); search.value = ''; set('q', ''); } }, icon('x'), 'Xóa bộ lọc') : null,
        h('span', { class: 'grow' }), h('span', { class: 'result-count' }, `${people.length} người`)));
    clear(results).append(people.length
      ? h('div', { class: 'people-grid' }, people.map(u => personCard(u, byAuthor(u.id))))
      : emptyState({ title: 'Không có ai phù hợp', text: 'Thử bỏ bớt bộ lọc.' }));
  }
  draw();
  return h('div', { class: 'page' },
    h('div', { class: 'page-head' }, h('div', null, h('h1', null, 'Chuyên gia'), h('p', null, 'Tìm người theo việc họ đã làm, không theo chức danh. Danh sách không xếp hạng con người.'))),
    h('div', { class: 'search', style: { width: 'min(100%, 420px)' } }, icon('search'), search),
    filtersEl, live, results);
}
