import { h, clear } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { avatar, setTitle, emptyState, toast } from '../components/ui.js';
import { projectCard, projectHref } from '../components/cards.js';
import { label } from '../taxonomy.js';
import { byUsername } from '../repositories/people.js';
import { byAuthor } from '../repositories/projects.js';
import * as interactions from '../repositories/interactions.js';
import { share } from './project.js';

export function profileView({ params, query }) {
  const u = byUsername(params.username);
  if (!u) {
    setTitle('Không tìm thấy');
    return h('div', { class: 'page narrow' }, emptyState({ title: 'Không tìm thấy hồ sơ', action: h('a', { class: 'btn primary', href: '#/professionals' }, 'Xem danh sách chuyên gia') }));
  }
  setTitle(u.displayName);
  const isMe = u.id === 'me';
  const list = byAuthor(u.id);
  const tabs = [['projects', `Dự án`, list.length], ['about', 'Giới thiệu'], ['skills', 'Kỹ năng & bằng chứng']];
  if (isMe) tabs.push(['collections', 'Bộ sưu tập', interactions.collections().length]);
  let tab = tabs.some(t => t[0] === query.tab) ? query.tab : 'projects';

  const follow = !isMe ? h('button', { type: 'button', class: 'btn small' }) : null;
  const syncFollow = () => { const on = interactions.has('follow', u.id); follow.setAttribute('aria-pressed', String(on)); follow.replaceChildren(on ? icon('check') : icon('plus'), on ? 'Đang theo dõi' : 'Theo dõi'); };
  if (follow) {
    syncFollow();
    follow.addEventListener('click', () => {
      try { const on = interactions.toggle('follow', u.id); syncFollow(); toast(on ? `Đang theo dõi ${u.displayName} (lưu trong trình duyệt này)` : 'Đã bỏ theo dõi'); }
      catch (e) { toast(e.message, { error: true }); }
    });
  }

  const panel = h('div', { role: 'tabpanel', id: 'profile-panel', tabindex: '0' });
  const tabBtns = tabs.map(([id, text, count]) => h('button', { type: 'button', role: 'tab', class: 'tab', id: `tab-${id}`, 'aria-controls': 'profile-panel',
    'aria-selected': String(id === tab), tabindex: id === tab ? '0' : '-1', onclick: () => select(id) }, text, count != null ? h('span', { class: 'count' }, count) : null));
  const tablist = h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Nội dung hồ sơ' }, tabBtns);
  tablist.addEventListener('keydown', e => {
    const i = tabs.findIndex(t => t[0] === tab);
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (n == null) return;
    e.preventDefault();
    const next = tabs[(n + tabs.length) % tabs.length][0];
    select(next); document.getElementById(`tab-${next}`).focus();
  });

  function select(id) {
    tab = id;
    tabBtns.forEach((b, i) => { const on = tabs[i][0] === id; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', `tab-${id}`);
    history.replaceState(history.state, '', `#/profile/${encodeURIComponent(u.username)}${id === 'projects' ? '' : '?tab=' + id}`);
    clear(panel).append(renderTab(id));
  }

  function renderTab(id) {
    if (id === 'projects') {
      if (!list.length) return emptyState(isMe ? { title: 'Chưa có dự án nào được đăng', text: 'Dự án bạn đăng sẽ hiện ở đây.', action: h('a', { class: 'btn primary', href: '#/create' }, 'Tạo dự án đầu tiên') } : { title: 'Chưa có dự án' });
      return h('div', { class: 'pgrid' }, list.map((p, i) => projectCard(p, { eager: i < 4 })));
    }
    if (id === 'about') {
      const facts = [
        ['Vai trò hiện tại', u.role], ['Lĩnh vực', label('DISCIPLINES', u.discipline)], ['Ngành', label('INDUSTRIES', u.industry)],
        ['Kinh nghiệm', label('LEVELS', u.level)], ['Nơi làm việc', u.location],
      ].filter(([, v]) => v);
      return h('div', { class: 'about' },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' } },
          h('section', null, h('h2', { class: 't-h4', style: { marginBottom: 'var(--space-3)' } }, 'Giới thiệu'),
            h('p', { class: 'b-p' }, u.bio || (isMe ? 'Bạn chưa viết giới thiệu. Thêm trong Cài đặt.' : 'Chưa có giới thiệu.'))),
          u.approach?.length ? h('section', null, h('h2', { class: 't-h4', style: { marginBottom: 'var(--space-3)' } }, 'Cách tôi xử lý một bài toán'),
            h('ol', { class: 'about-steps' }, u.approach.map(([t, d]) => h('li', null, h('div', null, h('b', null, t), h('span', null, d)))))) : null),
        h('dl', { class: 'side-facts' }, facts.map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v))),
          u.links?.length ? h('div', null, h('dt', null, 'Liên kết'), h('dd', null, u.links.map(l => h('div', null, h('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' }, l.label || l.url))))) : null));
    }
    if (id === 'skills') {
      const map = new Map();
      for (const s of u.skills || []) map.set(s, []);
      for (const p of list) for (const s of p.skills || []) { if (!map.has(s)) map.set(s, []); map.get(s).push(p); }
      if (!map.size) return emptyState({ title: 'Chưa khai báo kỹ năng' });
      const rows = [...map.entries()].sort((a, b) => b[1].length - a[1].length);
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' } },
        h('p', { class: 't-body-s muted', style: { maxWidth: 'var(--reading)' } }, 'Mỗi kỹ năng được nối với dự án thể hiện nó. Đây là liên kết do tác giả khai báo, không phải điểm đánh giá năng lực.'),
        h('div', { class: 'skill-proof' }, rows.map(([s, ps]) => h('div', null,
          h('h3', null, s, h('span', null, ps.length ? `${ps.length} dự án` : 'Chưa gắn dự án')),
          ps.length ? h('ul', null, ps.map(p => h('li', null, h('a', { href: projectHref(p) }, p.title)))) : h('span', { class: 't-body-s muted' }, '—')))));
    }
    // collections (own profile only, private)
    const cols = interactions.collections();
    if (!cols.length) return emptyState({ title: 'Chưa có bộ sưu tập', text: 'Bộ sưu tập là riêng tư. Tạo trong mục Đã lưu.', action: h('a', { class: 'btn', href: '#/saved' }, 'Đến Đã lưu') });
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' } },
      h('p', { class: 't-body-s muted' }, 'Chỉ bạn thấy mục này.'),
      h('ul', { class: 'prow-list', role: 'list' }, cols.map(c => h('li', { class: 'prow', style: { gridTemplateColumns: 'minmax(0,1fr) auto' } },
        h('div', { class: 'prow-main' }, h('a', { href: `#/saved?collection=${c.id}` }, c.name), h('span', { class: 'meta' }, `${c.projectIds.length} dự án`))))));
  }

  select(tab);
  const shareUrl = location.href.split('#')[0] + `#/profile/${encodeURIComponent(u.username)}`;
  return h('div', { class: 'page' },
    u.demo ? h('div', { class: 'notice' }, icon('info'), h('div', null, h('strong', null, 'Hồ sơ minh họa'), h('p', null, 'Người này là hư cấu, dùng để minh họa nền tảng.'))) : null,
    isMe ? h('div', { class: 'notice info' }, icon('info'), h('div', null, h('strong', null, 'Đây là hồ sơ cục bộ của bạn'), h('p', null, 'Chỉ hiện trong trình duyệt này. Người khác không thấy hồ sơ và dự án bạn đăng trong Demo Mode.'))) : null,
    h('header', { class: 'profile-head' }, avatar(u, 'xl'),
      h('div', { style: { minWidth: 0 } },
        h('h1', null, u.displayName), u.headline ? h('p', { class: 'headline' }, u.headline) : null,
        h('div', { class: 'profile-meta' },
          u.role ? h('span', null, icon('briefcase'), u.role) : null,
          u.location ? h('span', null, icon('mapPin'), u.location) : null,
          u.industry ? h('span', null, icon('layers'), label('INDUSTRIES', u.industry)) : null,
          (u.links || []).slice(0, 2).map(l => h('span', null, icon(/github\.com/.test(l.url) ? 'github' : 'link'), h('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' }, l.label || new URL(l.url).hostname)))),
        u.bio ? h('p', { class: 'profile-summary' }, u.bio.split('\n')[0]) : null),
      h('div', { class: 'profile-actions' }, follow,
        h('button', { type: 'button', class: 'btn small', onclick: () => share(shareUrl, u.displayName) }, icon('share'), 'Chia sẻ hồ sơ'),
        isMe ? h('a', { class: 'btn small', href: '#/settings' }, icon('edit'), 'Sửa hồ sơ') : null)),
    tablist, panel);
}
