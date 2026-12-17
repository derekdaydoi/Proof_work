import { h, clear } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { setTitle, emptyState, confirmDialog, toast, menu, dialog } from '../components/ui.js';
import { cover, projectHref } from '../components/cards.js';
import { label } from '../taxonomy.js';
import { timeAgo, formatDate } from '../utils/format.js';
import * as projects from '../repositories/projects.js';
import * as router from '../router.js';
import * as store from '../store.js';

export function portfolioView({ query }) {
  setTitle('Portfolio của tôi');
  let tab = ['published', 'draft'].includes(query.tab) ? query.tab : 'all';
  const body = h('div');
  const run = fn => { try { return fn(); } catch (e) { toast(e.message || 'Thao tác không thành công.', { error: true }); return null; } };

  function row(p) {
    const published = p.status === 'published';
    const problems = projects.publishProblems(p);
    return h('li', { class: 'prow' },
      h('a', { class: 'prow-thumb', href: published ? projectHref(p) : `#/edit/${p.id}`, tabindex: '-1', 'aria-hidden': 'true' }, cover(p)),
      h('div', { class: 'prow-main' },
        h('a', { href: published ? projectHref(p) : `#/edit/${p.id}` }, p.title || 'Bản nháp chưa đặt tên'),
        h('div', { class: 'meta' },
          h('span', { class: ['label-tag', published ? 'ok' : 'strong'] }, published ? 'Đã đăng' : 'Bản nháp'),
          h('span', null, label('DISCIPLINES', p.category) || 'Chưa chọn lĩnh vực'),
          h('span', null, published ? `Đăng ${formatDate(p.publishedAt)}` : `Sửa ${timeAgo(Date.parse(p.updatedAt))}`),
          !published && problems.length ? h('span', null, `Còn ${problems.length} việc trước khi đăng`) : null)),
      h('div', { class: 'prow-actions' },
        h('a', { class: 'btn small', href: `#/edit/${p.id}` }, icon('edit'), 'Sửa'),
        menu(h('button', { type: 'button', class: 'icon-btn outline', 'aria-label': `Thao tác khác cho ${p.title || 'bản nháp'}` }, icon('more')), () => [
          { label: 'Xem trước', icon: 'eye', run: () => preview(p) },
          { label: 'Nhân bản', icon: 'copy', run: () => { const c = run(() => projects.duplicate(p.id)); if (c) { toast('Đã tạo bản sao dạng nháp'); draw(); } } },
          published
            ? { label: 'Gỡ đăng (về bản nháp)', icon: 'eyeOff', run: async () => {
              if (await confirmDialog({ title: 'Gỡ đăng dự án?', message: 'Dự án sẽ về trạng thái nháp và biến khỏi Khám phá trong trình duyệt này. Bạn có thể đăng lại bất cứ lúc nào.', confirmLabel: 'Gỡ đăng' }))
                if (run(() => projects.setStatus(p.id, 'draft'))) { toast('Đã gỡ đăng'); draw(); }
            } }
            : { label: 'Đăng', icon: 'send', run: () => {
              if (problems.length) { toast('Chưa đăng được: ' + problems[0], { error: true }); router.go(`/edit/${p.id}`); return; }
              if (run(() => projects.setStatus(p.id, 'published'))) { toast('Đã đăng trong trình duyệt này'); draw(); }
            } },
          '-',
          { label: 'Xóa', icon: 'trash', danger: true, run: async () => {
            if (await confirmDialog({ title: 'Xóa dự án vĩnh viễn?', message: `“${p.title || 'Bản nháp chưa đặt tên'}” và các lượt lưu, thích của nó sẽ bị xóa khỏi trình duyệt này. Không hoàn tác được, trừ khi bạn đã xuất dữ liệu.`, confirmLabel: 'Xóa vĩnh viễn', danger: true })) {
              if (run(() => { projects.remove(p.id); return true; })) { toast('Đã xóa dự án'); draw(); }
            }
          } },
        ])));
  }

  function preview(p) {
    import('./project.js').then(m => {
      const { node } = m.projectPage(p, { preview: true });
      const frame = h('div', { class: 'preview-frame' }, node);
      dialog({ title: 'Xem trước', body: frame, wide: true, actions: [{ label: 'Đóng' }, { label: 'Sửa', kind: 'primary', run: () => router.go(`/edit/${p.id}`) }] });
    });
  }

  function draw() {
    const all = projects.mine();
    const pub = all.filter(p => p.status === 'published'), drafts = all.filter(p => p.status === 'draft');
    const list = tab === 'published' ? pub : tab === 'draft' ? drafts : all;
    const tabs = h('div', { class: 'tabs', role: 'group', 'aria-label': 'Lọc theo trạng thái' },
      [['all', 'Tất cả', all.length], ['published', 'Đã đăng', pub.length], ['draft', 'Bản nháp', drafts.length]].map(([id, t, n]) =>
        h('button', { type: 'button', class: 'tab', 'aria-pressed': String(tab === id), 'aria-selected': String(tab === id), onclick: () => { tab = id; router.replaceQuery({ tab: id === 'all' ? '' : id }); draw(); } }, t, h('span', { class: 'count' }, n))));
    clear(body).append(tabs, list.length ? h('ul', { class: 'prow-list', role: 'list' }, list.map(row))
      : all.length ? emptyState({ title: tab === 'draft' ? 'Không có bản nháp' : 'Chưa đăng dự án nào' })
        : emptyState({ title: 'Portfolio của bạn đang trống', text: 'Viết case study đầu tiên: đề bài, cách bạn nghĩ, quyết định đã chọn và kết quả. Có sẵn mẫu theo từng loại dự án.', action: h('a', { class: 'btn primary', href: '#/create' }, icon('plus'), 'Tạo dự án') }));
  }
  draw();
  const unsub = store.subscribe(e => { if (e === 'data') draw(); });
  return { node: h('div', { class: 'page' },
    h('div', { class: 'page-head' }, h('div', null, h('h1', null, 'Portfolio của tôi'), h('p', null, 'Quản lý dự án đã đăng và bản nháp. Lưu trong trình duyệt này.')),
      h('div', { class: 'btn-row' }, h('a', { class: 'btn small', href: '#/profile/me' }, 'Xem hồ sơ'), h('a', { class: 'btn small primary', href: '#/create' }, icon('plus'), 'Tạo dự án'))),
    body), cleanup: unsub };
}
