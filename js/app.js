// App shell: top navigation, mobile bottom navigation, footer, and the route outlet.
import { h, clear } from './utils/dom.js';
import { icon, brandMark } from './components/icons.js';
import { avatar, menu, toast, setTitle } from './components/ui.js';
import * as store from './store.js';
import * as router from './router.js';
import { me } from './repositories/people.js';
import { exploreView } from './views/explore.js';
import { projectView } from './views/project.js';
import { professionalsView } from './views/professionals.js';
import { profileView } from './views/profile.js';
import { savedView } from './views/saved.js';
import { portfolioView } from './views/portfolio.js';
import { composerView } from './views/composer.js';
import { settingsView } from './views/settings.js';

store.load();

router.route('/explore', exploreView);
router.route('/projects/:slug', projectView);
router.route('/professionals', professionalsView);
router.route('/profile/:username', profileView);
router.route('/saved', savedView);
router.route('/portfolio', portfolioView);
router.route('/create', composerView);
router.route('/edit/:id', composerView);
router.route('/settings', settingsView);

const NAV = [['/explore', 'Khám phá', 'compass'], ['/professionals', 'Chuyên gia', 'users'], ['/saved', 'Đã lưu', 'bookmark']];
const outlet = h('main', { id: 'main', tabindex: '-1' });
const navLinks = [];
let cleanup = null;

function searchForm(id) {
  const input = h('input', { type: 'search', id, name: 'q', placeholder: 'Tìm dự án, kỹ năng, người…', autocomplete: 'off', 'aria-label': 'Tìm kiếm toàn trang' });
  const form = h('form', { class: 'search', role: 'search', onsubmit: e => {
    e.preventDefault();
    const q = input.value.trim();
    router.go('/explore' + (q ? '?q=' + encodeURIComponent(q) : ''));
    input.blur();
    mobileSearch.classList.remove('open');
  } }, icon('search'), input);
  return { form, input };
}

const desktopSearch = searchForm('global-search');
const mobileSearchForm = searchForm('global-search-m');
const mobileSearch = h('div', { class: 'mobile-search' }, mobileSearchForm.form);

const accountBtn = h('button', { type: 'button', class: 'avatar-btn', 'aria-label': 'Tài khoản' });
const renderAccount = () => { clear(accountBtn).append(avatar(me(), 'sm')); };
renderAccount();

const topbar = h('header', { class: 'topbar' },
  h('a', { class: 'brand', href: '#/explore', 'aria-label': 'Proofwork, về trang Khám phá' }, brandMark(), h('span', null, 'Proofwork')),
  h('nav', { class: 'mainnav', 'aria-label': 'Điều hướng chính' }, NAV.map(([href, text]) => {
    const a = h('a', { class: 'tab', href: '#' + href }, text); navLinks.push([href, a]); return a;
  })),
  h('div', { class: 'top-actions' },
    desktopSearch.form,
    h('button', { type: 'button', class: 'icon-btn search-toggle', 'aria-label': 'Tìm kiếm', onclick: () => {
      mobileSearch.classList.toggle('open');
      if (mobileSearch.classList.contains('open')) mobileSearchForm.input.focus();
    } }, icon('search')),
    h('a', { class: 'btn primary small btn-create', href: '#/create' }, icon('plus'), h('span', { class: 'btn-create-label' }, 'Tạo dự án')),
    menu(accountBtn, () => [
      { head: h('div', null, h('div', { class: 't-label' }, me().displayName), h('div', { class: 't-caption muted' }, 'Hồ sơ cục bộ · Demo Mode')) },
      { label: 'Portfolio của tôi', icon: 'folder', href: '#/portfolio' },
      { label: 'Xem hồ sơ công khai', icon: 'user', href: '#/profile/me' },
      { label: 'Đã lưu', icon: 'bookmark', href: '#/saved' },
      '-',
      { label: 'Cài đặt và dữ liệu', icon: 'settings', href: '#/settings' },
    ])));

const BOTTOM = [['/explore', 'Khám phá', 'compass'], ['/professionals', 'Chuyên gia', 'users'], ['/create', 'Tạo', 'plus'], ['/saved', 'Đã lưu', 'bookmark'], ['/portfolio', 'Của tôi', 'folder']];
const bottomNav = h('nav', { class: 'bottom-nav', 'aria-label': 'Điều hướng chính' }, BOTTOM.map(([href, text, ic]) => {
  const a = h('a', { href: '#' + href, class: href === '/create' ? 'create' : null }, icon(ic), h('span', null, text)); navLinks.push([href, a]); return a;
}));

const footer = h('footer', { class: 'site-foot' },
  h('span', null, 'Proofwork · Show your work. Not just your title.'),
  h('span', null, 'Demo Mode: dữ liệu bạn tạo chỉ lưu trong trình duyệt này. ', h('a', { href: '#/settings' }, 'Tìm hiểu thêm')));

document.body.append(h('a', { class: 'skip', href: '#main', onclick: e => { e.preventDefault(); outlet.focus(); } }, 'Bỏ qua đến nội dung'), topbar, mobileSearch, outlet, footer, bottomNav);

function setActive(path) {
  const top = '/' + path.split('/')[1];
  const owned = path.startsWith('/edit') ? '/portfolio' : top === '/projects' ? '' : top;
  for (const [href, a] of navLinks) {
    if (href === owned) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
}

let lastPath = null;
async function render(r) {
  if (typeof cleanup === 'function') { try { cleanup(); } catch { /* ignore */ } }
  cleanup = null;
  setActive(r.path);
  desktopSearch.input.value = r.path === '/explore' ? (r.query.q || '') : '';
  if (!r.view) { r = { ...r, view: notFound }; }
  try {
    const result = await r.view(r);
    const node = result?.node ?? result;
    cleanup = result?.cleanup || null;
    clear(outlet).append(node);
  } catch (err) {
    console.error(err);
    setTitle('Lỗi');
    clear(outlet).append(h('div', { class: 'page narrow' }, h('div', { class: 'empty' }, h('strong', null, 'Không mở được trang này'),
      h('p', null, 'Đã có lỗi khi hiển thị. Thử tải lại trang; dữ liệu của bạn vẫn còn.'), h('a', { class: 'btn', href: '#/explore' }, 'Về Khám phá'))));
  }
  if (r.path !== lastPath) { window.scrollTo(0, 0); if (lastPath !== null) outlet.focus({ preventScroll: true }); }
  lastPath = r.path;
}

function notFound() {
  setTitle('Không tìm thấy');
  return h('div', { class: 'page narrow' }, h('div', { class: 'empty' }, h('strong', null, 'Không tìm thấy trang'),
    h('p', null, 'Đường dẫn có thể đã đổi hoặc dự án đã bị xóa khỏi trình duyệt này.'), h('a', { class: 'btn primary', href: '#/explore' }, 'Về Khám phá')));
}

store.subscribe(e => { if (e === 'me' || e === 'data') renderAccount(); });

if (store.loadProblem) setTimeout(() => toast(store.loadProblem, { error: true, timeout: 7000 }), 300);
window.addEventListener('error', e => console.error('Unhandled error', e.error));
window.addEventListener('unhandledrejection', e => { console.error('Unhandled rejection', e.reason); toast('Có lỗi xảy ra. Thao tác có thể chưa hoàn tất.', { error: true }); });

router.start(render);
