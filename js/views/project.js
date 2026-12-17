import { h } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { toast, setTitle, dialog, emptyState } from '../components/ui.js';
import { cover, caseNo } from '../components/cards.js';
import { renderBlocks } from '../components/blocks.js';
import { label, evidenceNote } from '../taxonomy.js';
import { PROJECTS, getBySlug, indexOf, projectHref } from '../data.js';

async function share(url, title) {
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

const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
const jump = id => e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: smooth() }); };

export function projectView({ params }) {
  const p = getBySlug(params.slug);
  if (!p) {
    setTitle('Không tìm thấy dự án');
    return h('div', { class: 'page narrow' }, emptyState({ title: 'Không tìm thấy dự án', text: 'Đường dẫn có thể đã đổi.', action: h('a', { class: 'btn primary', href: '#/' }, 'Về danh sách dự án') }));
  }
  setTitle(p.title.split(':')[0]);
  const { nodes, toc } = renderBlocks(p.contentBlocks);
  const i = indexOf(p);
  const prev = PROJECTS[i - 1], next = PROJECTS[i + 1];
  const repo = p.contentBlocks.find(b => b.type === 'link')?.content.url;

  const facts = [['Vai trò', p.authorRole], ['Công cụ', p.tools], ['Dữ liệu', p.dataNote], ['Loại dự án', label('EVIDENCE', p.evidenceClassification)]];

  // Reading path: the case-study headings in order, minus the summary and evidence.
  const steps = toc.filter(t => !/^(Tóm tắt|Bằng chứng)$/.test(t.text));
  const pathNav = h('nav', { class: 'pd-path', 'aria-label': 'Mạch đọc của case study' },
    h('p', null, 'Đi thẳng tới'),
    h('ol', null, steps.map((t, k) => h('li', null, h('a', { href: `#${t.id}`, onclick: jump(t.id) }, h('span', { class: 'n' }, String(k + 1)), t.text)))));

  const tocNav = h('nav', { class: 'pd-toc', 'aria-label': 'Mục lục' }, h('p', null, 'Mục lục'),
    toc.map(t => h('a', { href: `#${t.id}`, dataset: { target: t.id }, onclick: jump(t.id) }, t.text)));

  const node = h('article', { class: 'page' },
    h('header', { class: 'pd-head' },
      h('nav', { class: 'crumbs', 'aria-label': 'Đường dẫn' }, h('a', { href: '#/' }, 'Dự án'), h('span', { 'aria-hidden': 'true' }, '/'), h('span', null, `Case study ${caseNo(p)}`)),
      h('h1', { class: 'pd-title' }, p.title),
      h('p', { class: 'pd-summary' }, p.summary),
      h('div', { class: 'pd-actions' },
        repo ? h('a', { class: 'btn small primary', href: repo, target: '_blank', rel: 'noopener noreferrer' }, icon('github'), 'Mã nguồn trên GitHub') : null,
        h('button', { type: 'button', class: 'btn small', onclick: () => share(location.href.split('#')[0] + projectHref(p), p.title) }, icon('share'), 'Chia sẻ'))),
    h('dl', { class: 'pd-facts' }, facts.map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v || '—')))),
    pathNav,
    h('div', { class: 'pd-cover' }, cover(p, { eager: true })),
    h('div', { class: 'pd-layout' }, tocNav,
      h('div', { class: 'pd-article' }, nodes,
        h('footer', { class: 'pd-end' },
          h('h2', { class: 't-h5' }, 'Kỹ năng thể hiện trong dự án'),
          h('div', { class: 'skill-list' }, p.skills.map(s => h('span', { class: 'skill' }, s))),
          h('div', { class: 'notice' }, icon('shield'), h('div', null,
            h('strong', null, label('EVIDENCE', p.evidenceClassification)), h('p', null, evidenceNote(p.evidenceClassification))))))),
    h('nav', { class: 'pd-next', 'aria-label': 'Dự án khác' },
      prev ? h('a', { href: projectHref(prev) }, h('span', null, icon('arrowLeft'), 'Case study trước'), h('b', null, prev.title)) : h('span'),
      next ? h('a', { class: 'next', href: projectHref(next) }, h('span', null, 'Case study tiếp theo', icon('arrowRight')), h('b', null, next.title))
        : h('a', { class: 'next', href: '#/' }, h('span', null, 'Về danh sách', icon('arrowRight')), h('b', null, 'Tất cả dự án'))));

  let observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      for (const en of entries) if (en.isIntersecting) {
        tocNav.querySelectorAll('a').forEach(a => a.setAttribute('aria-current', String(a.dataset.target === en.target.id)));
      }
    }, { rootMargin: '-80px 0px -70% 0px' });
    requestAnimationFrame(() => toc.forEach(t => { const el = document.getElementById(t.id); if (el) observer.observe(el); }));
  }
  return { node, cleanup: () => observer?.disconnect() };
}
