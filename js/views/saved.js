import { h, clear } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { setTitle, emptyState, promptDialog, confirmDialog, toast, menu } from '../components/ui.js';
import { projectCard } from '../components/cards.js';
import { getById } from '../repositories/projects.js';
import { getUser } from '../repositories/people.js';
import * as interactions from '../repositories/interactions.js';
import { collectionsDialog } from './project.js';
import { fold } from '../utils/format.js';
import { label } from '../taxonomy.js';
import * as router from '../router.js';
import * as store from '../store.js';

export function savedView({ query }) {
  setTitle('Đã lưu');
  let col = query.collection || '';
  let q = query.q || '';
  const tabsEl = h('div');
  const results = h('div');
  const input = h('input', { type: 'search', value: q, placeholder: 'Tìm trong mục đã lưu', 'aria-label': 'Tìm trong mục đã lưu', autocomplete: 'off' });
  let t;
  input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { q = input.value.trim(); sync(); draw(); }, 150); });
  const sync = () => router.replaceQuery({ collection: col, q });

  const run = fn => { try { fn(); } catch (e) { toast(e.message || 'Không lưu được.', { error: true }); } };

  function draw() {
    const cols = interactions.collections();
    if (col && !cols.some(c => c.id === col)) col = '';
    const all = interactions.savedIds().map(getById).filter(Boolean);
    const current = cols.find(c => c.id === col);
    let list = current ? current.projectIds.map(getById).filter(Boolean) : all;
    const terms = fold(q).split(/\s+/).filter(Boolean);
    if (terms.length) list = list.filter(p => { const hs = fold([p.title, p.summary, getUser(p.authorId)?.displayName, label('DISCIPLINES', p.category), ...(p.skills || [])].join(' ')); return terms.every(x => hs.includes(x)); });

    clear(tabsEl).append(h('div', { class: 'filter-row' },
      h('div', { class: 'chips', role: 'group', 'aria-label': 'Bộ sưu tập' },
        h('button', { type: 'button', class: 'chip', 'aria-pressed': String(!col), onclick: () => { col = ''; sync(); draw(); } }, `Tất cả · ${all.length}`),
        cols.map(c => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(col === c.id), onclick: () => { col = c.id; sync(); draw(); } }, `${c.name} · ${c.projectIds.length}`))),
      h('button', { type: 'button', class: 'btn small ghost', onclick: async () => {
        const name = await promptDialog({ title: 'Bộ sưu tập mới', label: 'Tên bộ sưu tập', confirmLabel: 'Tạo' });
        if (name) run(() => { const c = interactions.createCollection(name); col = c.id; sync(); draw(); toast('Đã tạo bộ sưu tập'); });
      } }, icon('plus'), 'Bộ sưu tập mới'),
      current ? menu(h('button', { type: 'button', class: 'btn small ghost', 'aria-label': 'Tùy chọn bộ sưu tập' }, icon('more'), 'Tùy chọn'), () => [
        { label: 'Đổi tên', icon: 'edit', run: async () => { const n = await promptDialog({ title: 'Đổi tên bộ sưu tập', label: 'Tên mới', value: current.name }); if (n) run(() => { interactions.renameCollection(current.id, n); draw(); }); } },
        { label: 'Xóa bộ sưu tập', icon: 'trash', danger: true, run: async () => {
          if (await confirmDialog({ title: 'Xóa bộ sưu tập?', message: `“${current.name}” sẽ bị xóa. Các dự án vẫn còn trong mục Đã lưu.`, confirmLabel: 'Xóa', danger: true })) run(() => { interactions.deleteCollection(current.id); col = ''; sync(); draw(); toast('Đã xóa bộ sưu tập'); });
        } },
      ]) : null));

    clear(results);
    if (!all.length) { results.append(emptyState({ title: 'Chưa lưu dự án nào', text: 'Bấm biểu tượng dấu trang trên một dự án để lưu lại đọc sau. Mục này là thư viện nghiên cứu riêng của bạn.', action: h('a', { class: 'btn primary', href: '#/explore' }, 'Khám phá dự án') })); return; }
    if (!list.length) { results.append(emptyState({ title: current && !q ? 'Bộ sưu tập này còn trống' : 'Không có kết quả', text: current && !q ? 'Mở một dự án và bấm “Bộ sưu tập” để thêm vào.' : 'Thử từ khóa khác.' })); return; }
    results.append(h('div', { class: 'pgrid' }, list.map(p => {
      const card = projectCard(p, { onSaveChange: () => draw() });
      card.append(h('button', { type: 'button', class: 'link-btn', style: { alignSelf: 'flex-start', paddingLeft: 0 }, onclick: () => collectionsDialog(p, draw) }, 'Thêm vào bộ sưu tập'));
      return card;
    })));
  }
  draw();
  const unsub = store.subscribe(e => { if (e === 'data') draw(); });
  return { node: h('div', { class: 'page' },
    h('div', { class: 'page-head' }, h('div', null, h('h1', null, 'Đã lưu'), h('p', null, 'Thư viện nghiên cứu riêng của bạn. Lưu trong trình duyệt này.'))),
    h('div', { class: 'search', style: { width: 'min(100%, 420px)' } }, icon('search'), input), tabsEl, results), cleanup: unsub };
}
