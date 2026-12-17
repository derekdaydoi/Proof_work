// App shell: top navigation, footer and the route outlet.
import { h, clear } from './utils/dom.js';
import { icon, brandMark } from './components/icons.js';
import { toast, setTitle } from './components/ui.js';
import * as router from './router.js';
import * as motion from './utils/motion.js';
import { OWNER } from './data.js';
import { homeView } from './views/home.js';
import { approachView } from './views/approach.js';
import { projectView } from './views/project.js';

router.route('/', homeView);
router.route('/approach', approachView);
router.route('/projects/:slug', projectView);

// Links from the earlier platform version still land somewhere useful.
const LEGACY = /^\/(explore|professionals|profile|saved|portfolio|create|edit|settings)(\/|$)/;

const NAV = [['/', 'Dự án'], ['/approach', 'Cách tôi làm việc']];
const outlet = h('main', { id: 'main', tabindex: '-1' });
const navLinks = [];
let cleanup = null;
const github = OWNER.links.find(l => /github\.com\/[^/]+$/.test(l.url));

const topbar = h('header', { class: 'topbar' },
  h('a', { class: 'brand', href: '#/', 'aria-label': `${OWNER.displayName}, về trang chủ` }, brandMark(), h('span', null, OWNER.displayName)),
  h('nav', { class: 'mainnav', 'aria-label': 'Điều hướng chính' }, NAV.map(([href, text]) => {
    const a = h('a', { class: 'tab', href: '#' + href }, text); navLinks.push([href, a]); return a;
  })),
  h('div', { class: 'top-actions' },
    github ? h('a', { class: 'icon-btn outline', href: github.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'GitHub', title: 'GitHub' }, icon('github')) : null));

const footer = h('footer', { class: 'site-foot' },
  h('span', null, `${OWNER.displayName} · ${OWNER.role}`),
  h('span', null, 'Dữ liệu trong các dự án là dữ liệu mô phỏng, công khai hoặc đã thay bằng số giả. ',
    github ? h('a', { href: github.url, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub') : null));

document.body.append(h('a', { class: 'skip', href: '#main', onclick: e => { e.preventDefault(); outlet.focus(); } }, 'Bỏ qua đến nội dung'), topbar, outlet, footer);

function setActive(path) {
  const owned = path.startsWith('/projects') ? '/' : path;
  for (const [href, a] of navLinks) {
    if (href === owned) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
}

let lastPath = null;
let seq = 0;
async function render(r) {
  const turn = ++seq;
  if (LEGACY.test(r.path)) { history.replaceState(history.state, '', '#/'); r = router.parse('#/'); }
  if (typeof cleanup === 'function') { try { cleanup(); } catch { /* ignore */ } }
  cleanup = null;
  setActive(r.path);
  if (!r.view) { r = { ...r, view: notFound }; }
  const fresh = r.path !== lastPath;
  try {
    const result = await r.view(r);
    if (turn !== seq) { result?.cleanup?.(); return; }
    const node = result?.node ?? result;
    cleanup = result?.cleanup || null;
    motion.swap(() => { if (turn !== seq) return; clear(outlet).append(node); if (fresh) window.scrollTo(0, 0); motion.enhance(outlet); }, fresh && lastPath !== null);
  } catch (err) {
    console.error(err);
    setTitle('Lỗi');
    clear(outlet).append(h('div', { class: 'page narrow' }, h('div', { class: 'empty' }, h('strong', null, 'Không mở được trang này'),
      h('p', null, 'Thử tải lại trang.'), h('a', { class: 'btn', href: '#/' }, 'Về trang chủ'))));
    if (fresh) window.scrollTo(0, 0);
  }
  if (fresh && lastPath !== null) outlet.focus({ preventScroll: true });
  lastPath = r.path;
}

function notFound() {
  setTitle('Không tìm thấy');
  return h('div', { class: 'page narrow' }, h('div', { class: 'empty' }, h('strong', null, 'Không tìm thấy trang'),
    h('p', null, 'Đường dẫn có thể đã đổi.'), h('a', { class: 'btn primary', href: '#/' }, 'Về trang chủ')));
}

motion.watch(outlet);
window.addEventListener('error', e => console.error('Unhandled error', e.error));
window.addEventListener('unhandledrejection', e => { console.error('Unhandled rejection', e.reason); toast('Có lỗi xảy ra.', { error: true }); });

router.start(render);
