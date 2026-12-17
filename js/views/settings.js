import { h, clear } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { setTitle, toast, confirmDialog, avatar, dialog } from '../components/ui.js';
import { DISCIPLINES, INDUSTRIES, LEVELS } from '../taxonomy.js';
import { me, updateMe } from '../repositories/people.js';
import { isHttpUrl, sanitizeState } from '../utils/validate.js';
import * as store from '../store.js';

async function readAvatar(file) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw new Error('Chỉ nhận ảnh PNG, JPEG hoặc WebP.');
  const bmp = await createImageBitmap(file);
  const s = Math.min(bmp.width, bmp.height), c = document.createElement('canvas');
  c.width = c.height = 256;
  c.getContext('2d').drawImage(bmp, (bmp.width - s) / 2, (bmp.height - s) / 2, s, s, 0, 0, 256, 256);
  return c.toDataURL('image/jpeg', 0.85);
}

export function settingsView() {
  setTitle('Cài đặt');
  const u = structuredClone(me());
  const errors = {};

  const fld = (key, text, el, hint) => {
    el.id = 's-' + key;
    const err = h('p', { class: 'error', id: `s-${key}-err`, hidden: true });
    errors[key] = { el, err };
    return h('div', { class: ['form-row', ['bio', 'headline', 'links', 'skills'].includes(key) && 'span-2'] }, h('label', { for: el.id }, text), el, hint ? h('p', { class: 'hint' }, hint) : null, err);
  };
  const txt = (key, attrs = {}) => h('input', { class: 'field', value: u[key] || '', ...attrs });
  const opt = (key, list) => { const s = h('select', { class: 'field' }, h('option', { value: '' }, 'Chưa chọn'), list.map(([v, l]) => h('option', { value: v }, l))); s.value = u[key] || ''; return s; };

  const name = txt('displayName', { maxlength: 80, required: true, autocomplete: 'name' });
  const headline = txt('headline', { maxlength: 140, placeholder: 'Ví dụ: Data Analyst · Fintech' });
  const role = txt('role', { maxlength: 100 });
  const location = txt('location', { maxlength: 80 });
  const bio = h('textarea', { class: 'field', rows: 5, maxlength: 2000 }); bio.value = u.bio || '';
  const discipline = opt('discipline', DISCIPLINES), industry = opt('industry', INDUSTRIES), level = opt('level', LEVELS);
  const skills = txt('skills', { value: (u.skills || []).join(', '), maxlength: 1200 });
  const links = h('textarea', { class: 'field', rows: 3, placeholder: 'GitHub | https://github.com/ten-ban' }); links.value = (u.links || []).map(l => `${l.label} | ${l.url}`).join('\n');

  const avBox = h('span');
  const drawAv = () => clear(avBox).append(avatar(u, 'lg'));
  drawAv();
  const avIn = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', class: 'sr-only', id: 'av-file' });
  avIn.addEventListener('change', async () => {
    const f = avIn.files[0]; if (!f) return;
    try { u.avatar = await readAvatar(f); drawAv(); } catch (e) { toast(e.message || 'Không đọc được ảnh.', { error: true }); }
    avIn.value = '';
  });

  const form = h('form', { novalidate: true, onsubmit: e => {
    e.preventDefault();
    Object.values(errors).forEach(({ el, err }) => { err.hidden = true; el.removeAttribute('aria-invalid'); });
    const fail = (k, m) => { errors[k].err.textContent = m; errors[k].err.hidden = false; errors[k].el.setAttribute('aria-invalid', 'true'); errors[k].el.setAttribute('aria-describedby', `s-${k}-err`); return true; };
    let bad = false;
    if (!name.value.trim()) bad = fail('displayName', 'Cần có tên hiển thị.') || bad;
    const parsedLinks = links.value.split('\n').map(l => l.trim()).filter(Boolean).map(l => { const i = l.lastIndexOf('|'); return i < 0 ? { label: '', url: l.trim() } : { label: l.slice(0, i).trim(), url: l.slice(i + 1).trim() }; });
    const badLink = parsedLinks.find(l => !isHttpUrl(l.url));
    if (badLink) bad = fail('links', `Liên kết không hợp lệ: ${badLink.url}. Phải bắt đầu bằng https://`) || bad;
    if (parsedLinks.length > 6) bad = fail('links', 'Tối đa 6 liên kết.') || bad;
    if (bad) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    try {
      updateMe({ displayName: name.value.trim(), headline: headline.value.trim(), role: role.value.trim(), location: location.value.trim(), bio: bio.value.trim(),
        discipline: discipline.value, industry: industry.value, level: level.value, avatar: u.avatar || '',
        skills: [...new Set(skills.value.split(',').map(s => s.trim()).filter(Boolean))].slice(0, 30), links: parsedLinks.map(l => ({ label: l.label || new URL(l.url).hostname, url: l.url })) });
      toast('Đã lưu hồ sơ');
    } catch (e) { toast(e.message || 'Không lưu được.', { error: true }); }
  } },
    h('div', { class: 'avatar-edit' }, avBox,
      h('label', { class: 'btn small', for: 'av-file', tabindex: '0', onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); avIn.click(); } } }, icon('upload'), 'Đổi ảnh đại diện'),
      u.avatar ? h('button', { type: 'button', class: 'btn small ghost', onclick: e => { u.avatar = ''; drawAv(); e.currentTarget.remove(); } }, 'Bỏ ảnh') : null, avIn),
    h('div', { class: 'form-grid', style: { marginTop: 'var(--space-6)' } },
      fld('displayName', 'Tên hiển thị', name), fld('role', 'Vai trò hiện tại', role),
      fld('headline', 'Dòng giới thiệu ngắn', headline),
      fld('discipline', 'Lĩnh vực chính', discipline), fld('industry', 'Ngành', industry),
      fld('level', 'Kinh nghiệm', level), fld('location', 'Nơi làm việc (không bắt buộc)', location),
      fld('bio', 'Giới thiệu', bio, 'Đoạn đầu tiên hiện ở đầu hồ sơ.'),
      fld('skills', 'Kỹ năng', skills, 'Ngăn cách bằng dấu phẩy.'),
      fld('links', 'Liên kết', links, 'Mỗi dòng: Tên | https://địa-chỉ. Tối đa 6.')),
    h('div', { class: 'btn-row', style: { marginTop: 'var(--space-6)' } }, h('button', { type: 'submit', class: 'btn primary' }, 'Lưu hồ sơ'), h('a', { class: 'btn', href: '#/profile/me' }, 'Xem hồ sơ')));

  // Preferences
  const demoSwitch = h('input', { type: 'checkbox', class: 'switch', role: 'switch', id: 'pref-demo', checked: store.get().prefs.showDemo });
  demoSwitch.addEventListener('change', () => {
    try { store.commit(s => { s.prefs.showDemo = demoSwitch.checked; }, 'data'); toast(demoSwitch.checked ? 'Đang hiện nội dung minh họa' : 'Đã ẩn nội dung minh họa'); }
    catch (e) { toast(e.message, { error: true }); demoSwitch.checked = !demoSwitch.checked; }
  });

  // Data
  function exportData() {
    const blob = new Blob([store.exportJson()], { type: 'application/json' });
    const a = h('a', { href: '#', download: `proofwork-${new Date().toISOString().slice(0, 10)}.json` });
    a.href = URL.createObjectURL(blob); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('Đã tạo tệp xuất dữ liệu');
  }
  const importIn = h('input', { type: 'file', accept: 'application/json,.json', class: 'sr-only', id: 'import-file' });
  importIn.addEventListener('change', async () => {
    const f = importIn.files[0]; importIn.value = '';
    if (!f) return;
    if (f.size > 20 * 1024 * 1024) { toast('Tệp lớn hơn 20 MB.', { error: true }); return; }
    let parsed;
    try { parsed = JSON.parse(await f.text()); } catch { showErrors(['Tệp không phải JSON hợp lệ.']); return; }
    const res = sanitizeState(parsed, { strict: true });
    if (!res.ok) { showErrors(res.errors); return; }
    const s = res.state;
    const ok = await confirmDialog({ title: 'Thay toàn bộ dữ liệu cục bộ?', message: `Tệp có ${s.projects.length} dự án, ${s.interactions.length} tương tác, ${s.collections.length} bộ sưu tập. Dữ liệu hiện tại trong trình duyệt này sẽ bị thay thế. Nên xuất bản sao trước.`, confirmLabel: 'Nhập và thay thế', danger: true });
    if (!ok) return;
    try { store.replaceAll(s); toast('Đã nhập dữ liệu'); location.hash = '#/portfolio'; } catch (e) { toast(e.message, { error: true }); }
  });
  function showErrors(list) {
    dialog({ title: 'Tệp bị từ chối', body: [h('p', null, 'Không có gì thay đổi. Lý do:'), h('ul', { class: 'b-list', style: { font: 'var(--type-body-s)' } }, list.slice(0, 8).map(e => h('li', null, e)),
      list.length > 8 ? h('li', null, `… và ${list.length - 8} lỗi khác`) : null)], actions: [{ label: 'Đóng', kind: 'primary' }] });
  }
  async function reset() {
    if (await confirmDialog({ title: 'Xóa toàn bộ dữ liệu cục bộ?', message: 'Hồ sơ, dự án, bản nháp, mục đã lưu và bộ sưu tập trong trình duyệt này sẽ bị xóa vĩnh viễn. Không hoàn tác được. Nội dung mẫu không bị ảnh hưởng.', confirmLabel: 'Xóa vĩnh viễn', danger: true })) {
      store.resetAll(); toast('Đã xóa dữ liệu cục bộ'); location.hash = '#/explore';
    }
  }
  const s = store.get();
  return h('div', { class: 'page' }, h('div', { class: 'page-head' }, h('div', null, h('h1', null, 'Cài đặt'), h('p', null, 'Hồ sơ, tùy chọn hiển thị và dữ liệu trong trình duyệt này.'))),
    h('div', { class: 'settings' },
      h('section', { 'aria-labelledby': 'set-profile' }, h('h2', { id: 'set-profile' }, 'Hồ sơ'), h('p', null, 'Hồ sơ cục bộ, không phải tài khoản. Không cần và không có mật khẩu.'), form),
      h('section', { 'aria-labelledby': 'set-pref' }, h('h2', { id: 'set-pref' }, 'Hiển thị'),
        h('div', { class: 'switch-row' }, h('label', { for: 'pref-demo' }, h('b', null, 'Hiện nội dung minh họa'), h('span', null, 'Dự án và người dùng hư cấu, dùng để thể hiện cách nền tảng hoạt động. Tắt để chỉ xem dự án thật và dự án của bạn.')), demoSwitch)),
      h('section', { 'aria-labelledby': 'set-data' }, h('h2', { id: 'set-data' }, 'Dữ liệu & Demo Mode'),
        h('div', { class: 'notice info' }, icon('info'), h('div', null, h('strong', null, 'Mọi thứ bạn tạo chỉ nằm trong trình duyệt này'),
          h('p', null, 'Proofwork hiện là bản thử chạy trên trang tĩnh, chưa có máy chủ hay tài khoản. Dự án bạn đăng chỉ hiện trong trình duyệt này; người khác không thấy. Xóa dữ liệu trình duyệt là mất dữ liệu, nên hãy xuất bản sao.'))),
        h('p', { class: 't-body-s muted' }, `Đang lưu: ${s.projects.length} dự án, ${s.interactions.filter(x => x.type === 'save').length} mục đã lưu, ${s.collections.length} bộ sưu tập.`),
        h('div', { class: 'btn-row' },
          h('button', { type: 'button', class: 'btn', onclick: exportData }, icon('download'), 'Xuất JSON'),
          h('label', { class: 'btn', for: 'import-file', tabindex: '0', onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); importIn.click(); } } }, icon('upload'), 'Nhập JSON'), importIn,
          h('button', { type: 'button', class: 'btn danger', onclick: reset }, icon('trash'), 'Xóa dữ liệu cục bộ')),
        h('p', { class: 't-caption muted' }, 'Tệp nhập được kiểm tra trước khi dùng: sai cấu trúc, sai phiên bản hay có nội dung không hợp lệ thì bị từ chối toàn bộ.'))));
}
