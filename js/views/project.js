import { h } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { avatar, toast, setTitle, dialog, emptyState } from '../components/ui.js';
import { cover, projectCard, profileHref, saveButton } from '../components/cards.js';
import { renderBlocks } from '../components/blocks.js';
import { label, evidenceNote } from '../taxonomy.js';
import { formatDate, formatCount } from '../utils/format.js';
import * as projects from '../repositories/projects.js';
import * as interactions from '../repositories/interactions.js';
import { getUser } from '../repositories/people.js';
import { StorageFullError } from '../store.js';

export async function share(url, title) {
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title, url }); return; }
    await navigator.clipboard.writeText(url);
    toast('Đã chép liên kết');
  } catch (e) {
    if (e?.name === 'AbortError') return;
    const input = h('input', { class: 'field', value: url, readonly: true, 'aria-label': 'Liên kết' });
    dialog({ title: 'Chia sẻ liên kết', body: [h('p', null, 'Trình duyệt không cho chép tự động. Hãy chép liên kết dưới đây.'), input], actions: [{ label: 'Đóng', kind: 'primary' }], initialFocus: () => { setTimeout(() => input.select()); return input; } });
  }
}

export function collectionsDialog(p, onDone) {
  const cols = interactions.collections();
  const boxes = cols.map(c => {
    const cb = h('input', { type: 'checkbox', value: c.id, checked: c.projectIds.includes(p.id) });
    return h('label', { class: 'check-row' }, cb, h('span', null, c.name, h('span', { class: 't-caption muted' }, ` · ${c.projectIds.length} dự án`)));
  });
  dialog({
    title: 'Thêm vào bộ sưu tập',
    body: cols.length ? [h('p', null, 'Bộ sưu tập là riêng tư và chỉ lưu trong trình duyệt này.'), h('div', null, boxes)]
      : [h('p', null, 'Bạn chưa có bộ sưu tập nào. Tạo bộ sưu tập trong mục Đã lưu.'), h('a', { class: 'btn small', href: '#/saved' }, 'Đến mục Đã lưu')],
    actions: cols.length ? [{ label: 'Hủy' }, { label: 'Lưu', kind: 'primary', run: () => {
      try { interactions.setMembership(p.id, boxes.map(b => b.querySelector('input')).filter(i => i.checked).map(i => i.value)); toast('Đã cập nhật bộ sưu tập'); onDone?.(); }
      catch (e) { toast(e instanceof StorageFullError ? e.message : 'Không lưu được.', { error: true }); return false; }
    } }] : [{ label: 'Đóng' }],
  });
}

/** The full case-study page. Also used by the composer preview (preview = true: no side effects). */
export function projectPage(p, { preview = false } = {}) {
  const author = getUser(p.authorId);
  const { nodes, toc } = renderBlocks(p.contentBlocks);
  const mine = projects.isMine(p);

  const appreciate = h('button', { type: 'button', class: 'btn small' });
  const syncApp = () => {
    const on = interactions.has('appreciate', p.id);
    const n = projects.stats(p).appreciations;
    appreciate.setAttribute('aria-pressed', String(on));
    appreciate.replaceChildren(icon('heart'), on ? 'Đã thích' : 'Thích', n ? h('span', { class: 'muted' }, ` · ${formatCount(n)}`) : '');
  };
  syncApp();
  appreciate.addEventListener('click', () => {
    if (preview) return;
    try { interactions.toggle('appreciate', p.id); syncApp(); } catch (e) { toast(e.message || 'Không lưu được.', { error: true }); }
  });

  const saveBtn = saveButton(p);
  saveBtn.className = 'btn small';
  const syncSave = () => { const on = interactions.has('save', p.id); saveBtn.replaceChildren(icon('bookmark'), on ? 'Đã lưu' : 'Lưu'); };
  syncSave();
  saveBtn.addEventListener('click', syncSave);

  const actions = h('div', { class: 'pd-actions' }, appreciate, saveBtn,
    h('button', { type: 'button', class: 'btn small', onclick: () => !preview && collectionsDialog(p, syncSave) }, icon('layers'), 'Bộ sưu tập'),
    h('button', { type: 'button', class: 'btn small', onclick: () => !preview && share(location.href.split('#')[0] + `#/projects/${p.slug}`, p.title) }, icon('share'), 'Chia sẻ'),
    mine && !preview ? h('a', { class: 'btn small primary', href: `#/edit/${p.id}` }, icon('edit'), 'Sửa') : null);
  if (preview) actions.querySelectorAll('button').forEach(b => { b.disabled = true; });

  const facts = [
    ['Lĩnh vực', label('DISCIPLINES', p.category)], ['Ngành', label('INDUSTRIES', p.industry)], ['Loại dự án', label('PROJECT_TYPES', p.projectType)],
    ['Vai trò của tác giả', p.authorRole], ['Trạng thái', label('STATUSES', p.projectStatus)],
    ['Ngày đăng', p.publishedAt ? formatDate(p.publishedAt) : 'Chưa đăng'],
  ];

  const notices = [];
  if (p.demo) notices.push(h('div', { class: 'notice' }, icon('info'), h('div', null, h('strong', null, 'Nội dung minh họa'),
    h('p', null, 'Dự án và tác giả này là hư cấu, được tạo để minh họa cách Proofwork hoạt động. Mọi con số đều là số giả định.'))));
  if (p.status === 'draft') notices.push(h('div', { class: 'notice info' }, icon('eyeOff'), h('div', null, h('strong', null, 'Bản nháp'),
    h('p', null, 'Chỉ bạn thấy bản nháp này, trong trình duyệt này.'))));

  const evidence = p.evidenceClassification ? h('div', { class: 'notice' }, icon('shield'), h('div', null,
    h('strong', null, label('EVIDENCE', p.evidenceClassification)), h('p', null, evidenceNote(p.evidenceClassification)),
    h('p', null, 'Proofwork chưa có cơ chế xác minh độc lập. Mỗi con số ghi rõ nó là kết quả thực tế, mô phỏng, ước tính hay đề xuất.'))) : null;

  const tocNav = toc.length > 2 ? h('nav', { class: 'pd-toc', 'aria-label': 'Mục lục dự án' }, h('p', null, 'Mục lục'),
    toc.map(t => h('a', { href: `#${t.id}`, dataset: { target: t.id }, onclick: e => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } }, t.text))) : h('div');

  const more = preview ? [] : projects.byAuthor(p.authorId).filter(x => x.id !== p.id).slice(0, 4);
  const rel = preview ? [] : projects.related(p, 4);

  const node = h('article', { class: 'page' },
    h('header', { class: 'pd-head' },
      h('nav', { class: 'crumbs', 'aria-label': 'Đường dẫn' }, h('a', { href: '#/explore' }, 'Khám phá'), h('span', { 'aria-hidden': 'true' }, '/'),
        p.category ? h('a', { href: `#/explore?category=${p.category}` }, label('DISCIPLINES', p.category)) : h('span', null, 'Dự án')),
      h('h1', { class: 'pd-title' }, p.title || 'Chưa đặt tên'),
      p.summary ? h('p', { class: 'pd-summary' }, p.summary) : null,
      h('div', { class: 'pd-byline' },
        author ? h('div', { class: 'pd-author' }, avatar(author, 'lg'), h('div', null, h('a', { href: profileHref(author) }, author.displayName),
          h('div', { class: 'muted' }, author.headline || author.role || ''))) : h('span'),
        actions)),
    h('dl', { class: 'pd-facts' }, facts.map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v || '—')))),
    notices,
    h('div', { class: 'pd-cover' }, cover(p, { eager: true })),
    h('div', { class: 'pd-layout' }, tocNav,
      h('div', { class: 'pd-article' },
        nodes.length ? nodes : emptyState({ title: 'Chưa có nội dung', text: 'Dự án này chưa có khối nội dung nào.' }),
        h('footer', { class: 'pd-end' },
          p.skills?.length ? [h('h2', { class: 't-h5' }, 'Kỹ năng thể hiện trong dự án'),
            h('div', { class: 'skill-list' }, p.skills.map(s => h('a', { class: 'skill', href: `#/explore?skill=${encodeURIComponent(s)}` }, s)))] : null,
          evidence))),
    more.length ? h('section', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' } },
      h('h2', { class: 'section-title' }, `Thêm từ ${author?.displayName || 'tác giả'}`, h('a', { class: 't-body-s', href: profileHref(author) }, 'Xem hồ sơ')),
      h('div', { class: 'pgrid' }, more.map(x => projectCard(x)))) : null,
    rel.length ? h('section', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' } },
      h('h2', { class: 'section-title' }, 'Dự án liên quan'), h('div', { class: 'pgrid' }, rel.map(x => projectCard(x)))) : null);

  let observer = null;
  if (!preview && toc.length > 2 && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      for (const en of entries) if (en.isIntersecting) {
        tocNav.querySelectorAll('a').forEach(a => a.setAttribute('aria-current', String(a.dataset.target === en.target.id)));
      }
    }, { rootMargin: '-80px 0px -70% 0px' });
    requestAnimationFrame(() => toc.forEach(t => { const el = document.getElementById(t.id); if (el) observer.observe(el); }));
  }
  return { node, cleanup: () => observer?.disconnect() };
}

export function projectView({ params }) {
  const p = projects.getBySlug(params.slug);
  if (!p) return notFoundProject();
  if (!projects.isMine(p) && p.status !== 'published') return notFoundProject();
  setTitle(p.title || 'Dự án');
  if (p.status === 'published') interactions.recordView(p.id);
  return projectPage(p);
}

function notFoundProject() {
  setTitle('Không tìm thấy dự án');
  return h('div', { class: 'page narrow' }, emptyState({ title: 'Không tìm thấy dự án', text: 'Dự án có thể đã bị gỡ hoặc chỉ tồn tại trong trình duyệt của người tạo ra nó (Demo Mode).',
    action: h('a', { class: 'btn primary', href: '#/explore' }, 'Về Khám phá') }));
}
