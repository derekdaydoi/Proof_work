// Project composer: guided 4-step flow with autosaved drafts and a block-based case-study editor.
import { h, clear, debounce } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { setTitle, toast, confirmDialog, emptyState } from '../components/ui.js';
import { cover as coverEl } from '../components/cards.js';
import { ACCENTS, COVER_KINDS } from '../components/covers.js';
import { DISCIPLINES, INDUSTRIES, PROJECT_TYPES, STATUSES, EVIDENCE, BASIS, BLOCK_TYPES, SECTIONS, label } from '../taxonomy.js';
import { parseTree, treeToText, parseTable, tableToText, parsePairs, pairsToText, parseLines } from '../utils/blocktext.js';
import { isHttpUrl } from '../utils/validate.js';
import { uid, timeAgo } from '../utils/format.js';
import { blockContent } from '../utils/validate.js';
import * as projects from '../repositories/projects.js';
import { me } from '../repositories/people.js';
import { projectPage } from './project.js';
import * as router from '../router.js';
import { StorageFullError } from '../store.js';

const STEPS = ['Thông tin cơ bản', 'Case study', 'Bằng chứng & bảo mật', 'Xem trước & đăng'];

const TEMPLATES = [
  ['product', 'Phát triển sản phẩm', 'Từ vấn đề người dùng đến giải pháp và kết quả', ['summary', 'context', 'problem', 'objective', 'contribution', 'decision', 'solution', 'results', 'learnings']],
  ['data', 'Phân tích dữ liệu', 'Câu hỏi → phân tích → phát hiện → khuyến nghị', ['summary', 'problem', 'analysis:tree', 'decision', 'results:metric', 'tradeoffs', 'learnings', 'evidence']],
  ['risk', 'Phân tích rủi ro tín dụng', 'Chính sách, mô hình, đánh đổi rủi ro và tăng trưởng', ['summary', 'context', 'problem', 'analysis', 'decision:table', 'solution', 'results:metric', 'tradeoffs', 'evidence']],
  ['strategy', 'Chiến lược kinh doanh', 'Các phương án, tiêu chí chọn và khuyến nghị', ['summary', 'context', 'problem', 'analysis', 'decision:table', 'solution', 'tradeoffs']],
  ['process', 'Cải tiến quy trình', 'Đo hiện trạng, tìm điểm nghẽn, đo lại sau khi sửa', ['summary', 'problem', 'analysis:process', 'solution', 'execution:timeline', 'results:metric', 'learnings']],
  ['research', 'Nghiên cứu thị trường', 'Mục tiêu, phương pháp, phát hiện và giới hạn', ['summary', 'objective', 'analysis', 'results', 'tradeoffs', 'evidence']],
  ['tech', 'Triển khai công nghệ', 'Kiến trúc, quyết định kỹ thuật và vận hành', ['summary', 'problem', 'contribution', 'decision:table', 'execution:timeline', 'results', 'tradeoffs', 'learnings']],
];

const CHECKS = [
  'Không có thông tin cá nhân của khách hàng (tên, số điện thoại, số giấy tờ, địa chỉ…).',
  'Không có dữ liệu mật của công ty hoặc số liệu tài chính nội bộ chưa được phép công bố.',
  'Không có mã nguồn bị hạn chế hoặc tài liệu độc quyền.',
  'Không có nội dung thuộc thỏa thuận bảo mật (NDA).',
  'Ảnh chụp màn hình không lộ tên khách hàng, tên nội bộ hay số liệu thật.',
  'Tôi hiểu rằng ẩn danh hay ghi chú miễn trừ không tự động làm nội dung mật trở nên an toàn để công bố.',
];

function newBlock(type, content) {
  return { id: uid('b'), type, content: content || blockContent(type, type === 'metric' ? { items: [{ value: '', label: '', basis: 'self' }] } : {}), position: 0 };
}
function expandTemplate(ids) {
  const out = [];
  for (const spec of ids) {
    const [sec, extra] = spec.split(':');
    out.push(newBlock('heading', { text: label('SECTIONS', sec), section: sec, level: 2 }));
    out.push(newBlock('paragraph', { text: '' }));
    if (extra) out.push(newBlock(extra));
  }
  return out;
}

async function readImage(file, maxW) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw new Error('Chỉ nhận ảnh PNG, JPEG hoặc WebP.');
  if (file.size > 15 * 1024 * 1024) throw new Error('Ảnh lớn hơn 15 MB.');
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxW / bmp.width);
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close?.();
  const url = c.toDataURL('image/jpeg', 0.82);
  if (url.length > 2_900_000) throw new Error('Ảnh vẫn quá lớn sau khi nén. Hãy dùng ảnh nhỏ hơn.');
  return url;
}

// ---- small field helpers ----
let fid = 0;
function field(labelText, control, { hint, error, span } = {}) {
  const id = control.id || (control.id = 'f' + ++fid);
  const err = h('p', { class: 'error', id: id + '-err', hidden: !error }, error || '');
  if (hint) control.setAttribute('aria-describedby', id + '-hint');
  return h('div', { class: ['form-row', span && 'span-2'] }, h('label', { for: id }, labelText), control, hint ? h('p', { class: 'hint', id: id + '-hint' }, hint) : null, err);
}
const input = (value, on, attrs = {}) => { const el = h('input', { class: 'field', value: value ?? '', ...attrs }); el.addEventListener('input', () => on(el.value)); return el; };
const area = (value, on, attrs = {}) => { const el = h('textarea', { class: 'field', ...attrs }); el.value = value ?? ''; el.addEventListener('input', () => on(el.value)); return el; };
function sel(value, options, on, empty = 'Chọn…') {
  const el = h('select', { class: 'field' }, empty != null ? h('option', { value: '' }, empty) : null, options.map(([v, l]) => h('option', { value: v }, l)));
  el.value = value || ''; el.addEventListener('change', () => on(el.value)); return el;
}

export function composerView({ params, query }) {
  let p;
  if (params.id) {
    const found = projects.getById(params.id);
    if (!found || !projects.isMine(found)) {
      setTitle('Không tìm thấy');
      return h('div', { class: 'page narrow' }, emptyState({ title: 'Không sửa được dự án này', text: 'Bạn chỉ sửa được dự án tạo trong trình duyệt này.', action: h('a', { class: 'btn primary', href: '#/portfolio' }, 'Về Portfolio của tôi') }));
    }
    p = structuredClone(found);
  } else {
    p = projects.blank();
    p.authorRole = me().role || '';
  }
  setTitle(params.id ? `Sửa: ${p.title || 'bản nháp'}` : 'Tạo dự án');
  let step = Math.min(3, Math.max(0, Number(query.step) || 0));
  let persisted = !!params.id;
  let savedAt = persisted ? Date.parse(p.updatedAt) : null;
  const raw = new Map(); // per-block raw text for structured fields
  const statusEl = h('span', { class: 'saved', role: 'status', 'aria-live': 'polite' });
  const panel = h('section', { class: 'step-panel', 'aria-labelledby': 'step-title' });
  const stepper = h('ol', { class: 'stepper' });
  const foot = h('div', { class: 'composer-foot' });

  const hasContent = () => p.title.trim() || p.summary.trim() || p.contentBlocks.some(b => JSON.stringify(b.content).length > 40);
  function persist(explicit = false) {
    if (!hasContent() && !explicit) return false;
    try {
      p = { ...projects.save(p), contentBlocks: p.contentBlocks };
      savedAt = Date.now();
      if (!persisted) { persisted = true; history.replaceState(history.state, '', `#/edit/${p.id}?step=${step}`); }
      showStatus();
      if (explicit) toast(p.status === 'published' ? 'Đã lưu thay đổi' : 'Đã lưu bản nháp trong trình duyệt này');
      return true;
    } catch (e) {
      statusEl.textContent = 'Chưa lưu được';
      toast(e instanceof StorageFullError ? e.message : 'Không lưu được bản nháp.', { error: true });
      return false;
    }
  }
  const autosave = debounce(() => persist(false), 600);
  const touch = () => { statusEl.textContent = 'Đang lưu…'; autosave(); };
  function showStatus() { statusEl.textContent = savedAt ? `${p.status === 'published' ? 'Đã đăng' : 'Bản nháp'} · đã lưu ${timeAgo(savedAt)}` : 'Chưa lưu'; }
  const statusTimer = setInterval(showStatus, 30000);
  showStatus();

  function goStep(i) {
    step = i;
    if (persisted) history.replaceState(history.state, '', `#/edit/${p.id}?step=${i}`);
    draw();
    panel.querySelector('h2')?.focus();
    window.scrollTo({ top: 0 });
  }

  function drawStepper() {
    clear(stepper).append(...STEPS.map((s, i) => h('li', null, h('button', { type: 'button', class: i < step ? 'done' : null, 'aria-current': i === step ? 'step' : null, onclick: () => goStep(i) },
      h('span', null, `Bước ${i + 1}`), h('span', null, s)))));
  }

  // ---------- Step 1 ----------
  function stepBasics() {
    const coverBox = h('div', { class: 'pcard-cover' }, coverEl(p));
    const redrawCover = () => clear(coverBox).append(coverEl(p));
    const fileIn = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', class: 'sr-only', id: 'cover-file' });
    const coverErr = h('p', { class: 'error', role: 'alert' });
    fileIn.addEventListener('change', async () => {
      const f = fileIn.files[0]; if (!f) return;
      coverErr.textContent = 'Đang xử lý ảnh…';
      try { p.cover = { type: 'image', src: await readImage(f, 1600), alt: p.cover.alt || '' }; coverErr.textContent = ''; redrawCover(); drawCoverOpts(); touch(); }
      catch (e) { coverErr.textContent = e.message || 'Không đọc được ảnh.'; }
      fileIn.value = '';
    });
    const coverOpts = h('div', { class: 'cover-opts' });
    function drawCoverOpts() {
      const isImg = p.cover.type === 'image';
      clear(coverOpts).append(
        h('div', { class: 'btn-row' },
          h('label', { class: 'btn small', for: 'cover-file', tabindex: '0', onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileIn.click(); } } }, icon('upload'), isImg ? 'Đổi ảnh' : 'Tải ảnh lên'),
          isImg ? h('button', { type: 'button', class: 'btn small ghost', onclick: () => { p.cover = { type: 'generated', kind: 'bars', accent: 'c1', label: '' }; redrawCover(); drawCoverOpts(); touch(); } }, 'Dùng bìa tạo sẵn') : null),
        fileIn, coverErr,
        isImg
          ? field('Mô tả ảnh bìa (alt)', input(p.cover.alt, v => { p.cover.alt = v; touch(); }, { maxlength: 300 }), { hint: 'Mô tả nội dung ảnh cho người dùng trình đọc màn hình.' })
          : [field('Kiểu bìa', sel(p.cover.kind, COVER_KINDS, v => { p.cover.kind = v; redrawCover(); touch(); }, null)),
            h('div', { class: 'form-row' }, h('span', { class: 'label', id: 'accent-l' }, 'Màu nhấn'),
              h('div', { class: 'swatches', role: 'group', 'aria-labelledby': 'accent-l' }, Object.entries(ACCENTS).map(([k, c], i) =>
                h('button', { type: 'button', class: 'swatch', 'aria-label': `Màu ${i + 1}`, 'aria-pressed': String(p.cover.accent === k), onclick: e => {
                  p.cover.accent = k; coverOpts.querySelectorAll('.swatch').forEach(s => s.setAttribute('aria-pressed', String(s === e.currentTarget))); redrawCover(); touch();
                } }, h('span', { style: { background: c } }))))),
            field('Chữ trên bìa', input(p.cover.label, v => { p.cover.label = v; redrawCover(); touch(); }, { maxlength: 40, placeholder: 'Ví dụ: Roll rate' }), { hint: 'Tối đa 40 ký tự. Có thể để trống.' })]);
    }
    drawCoverOpts();

    const titleErr = h('p', { class: 'error', hidden: true }, 'Cần có tên dự án.');
    const titleIn = input(p.title, v => { p.title = v; titleErr.hidden = !!v.trim(); titleIn.removeAttribute('aria-invalid'); touch(); }, { maxlength: 160, placeholder: 'Một câu nói rõ bài toán, ví dụ: Lead rơi ở khâu nào trong phễu gọi điện?' });
    const count = h('p', { class: 'hint' });
    const sumIn = area(p.summary, v => { p.summary = v; count.textContent = `${v.length}/300`; touch(); }, { maxlength: 300, rows: 3, placeholder: 'Hai, ba câu: đề bài, cách làm, kết quả chính.' });
    count.textContent = `${p.summary.length}/300`;

    return [
      h('h2', { id: 'step-title', tabindex: '-1' }, 'Thông tin cơ bản'),
      h('p', null, 'Người xem quyết định có đọc tiếp hay không dựa trên phần này. Tên dự án nên là một câu hỏi hoặc một kết luận, không phải tên công cụ.'),
      h('div', { class: 'form-grid' },
        h('div', { class: 'form-row span-2' }, h('label', { for: 'p-title' }, 'Tên dự án'), Object.assign(titleIn, { id: 'p-title' }), titleErr),
        h('div', { class: 'form-row span-2' }, h('label', { for: 'p-sum' }, 'Tóm tắt ngắn'), Object.assign(sumIn, { id: 'p-sum' }), count),
        field('Lĩnh vực chuyên môn', sel(p.category, DISCIPLINES, v => { p.category = v; touch(); })),
        field('Ngành', sel(p.industry, INDUSTRIES, v => { p.industry = v; touch(); })),
        field('Loại dự án', sel(p.projectType, PROJECT_TYPES, v => { p.projectType = v; touch(); })),
        field('Trạng thái dự án', sel(p.projectStatus, STATUSES, v => { p.projectStatus = v; touch(); }, null)),
        field('Vai trò của bạn trong dự án', input(p.authorRole, v => { p.authorRole = v; touch(); }, { maxlength: 120, placeholder: 'Ví dụ: Data Analyst, làm end to end' }), { span: true, hint: 'Nói rõ phần việc của bạn khác với thành quả của cả nhóm.' }),
        h('div', { class: 'form-row span-2' }, h('span', { class: 'label', id: 'skills-l' }, 'Kỹ năng thể hiện'), tagInput(p.skills, v => { p.skills = v; touch(); }), h('p', { class: 'hint' }, 'Gõ rồi bấm Enter hoặc dấu phẩy. Tối đa 20.')),
      ),
      h('div', { class: 'form-row' }, h('span', { class: 'label' }, 'Ảnh bìa'), h('div', { class: 'cover-pick' }, coverBox, coverOpts)),
    ];
  }

  function tagInput(values, onChange) {
    const wrap = h('div', { class: 'tags-input' });
    const inp = h('input', { type: 'text', 'aria-labelledby': 'skills-l', placeholder: values.length ? '' : 'SQL, Power BI, Phân tích phễu…', maxlength: 60 });
    const draw = () => {
      clear(wrap).append(...values.map((s, i) => h('span', { class: 'tag-x' }, s, h('button', { type: 'button', 'aria-label': `Bỏ kỹ năng ${s}`, onclick: () => { values.splice(i, 1); onChange([...values]); draw(); inp.focus(); } }, icon('x')))), inp);
    };
    const add = () => { const v = inp.value.replace(/,/g, '').trim(); if (v && !values.includes(v) && values.length < 20) { values.push(v); onChange([...values]); } inp.value = ''; draw(); inp.focus(); };
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
      else if (e.key === 'Backspace' && !inp.value && values.length) { values.pop(); onChange([...values]); draw(); inp.focus(); }
    });
    inp.addEventListener('blur', () => { if (inp.value.trim()) add(); });
    draw();
    return wrap;
  }

  // ---------- Step 2 ----------
  function stepCase() {
    const out = [h('h2', { id: 'step-title', tabindex: '-1' }, 'Case study'),
      h('p', null, 'Không cần viết đủ 13 mục. Giữ những mục cho thấy cách bạn nghĩ: đề bài, phương án đã cân nhắc, quyết định, kết quả và điều bạn sẽ làm khác.')];
    if (!p.contentBlocks.length) {
      out.push(h('div', { class: 'form-row' }, h('span', { class: 'label' }, 'Bắt đầu từ một mẫu'),
        h('div', { class: 'templates' }, TEMPLATES.map(([id, name, desc, secs]) => h('button', { type: 'button', class: 'template', onclick: () => {
          p.contentBlocks = expandTemplate(secs); touch(); draw(); panel.querySelector('.block-ed textarea, .block-ed input')?.focus();
        } }, h('b', null, name), h('span', null, desc))),
          h('button', { type: 'button', class: 'template', onclick: () => { p.contentBlocks = [newBlock('heading', { text: 'Tóm tắt', section: 'summary', level: 2 }), newBlock('paragraph')]; touch(); draw(); } },
            h('b', null, 'Bắt đầu trống'), h('span', null, 'Tự thêm từng khối')))));
      return out;
    }
    let lastSection = '';
    const list = h('div', { class: 'blocks-ed' }, p.contentBlocks.map((b, i) => {
      if (b.type === 'heading' && b.content.level !== 3) lastSection = b.content.section;
      return blockEditor(b, i, lastSection);
    }));
    out.push(list, addBar(p.contentBlocks.length));
    return out;
  }

  function addBar(at) {
    const secSel = h('select', { class: 'select', 'aria-label': 'Thêm mục theo khung case study' }, h('option', { value: '' }, '+ Mục theo khung'), SECTIONS.map(([id, l]) => h('option', { value: id }, l)));
    secSel.addEventListener('change', () => {
      if (!secSel.value) return;
      insert(at, [newBlock('heading', { text: label('SECTIONS', secSel.value), section: secSel.value, level: 2 }), newBlock('paragraph')]);
    });
    return h('div', { class: 'add-block' }, h('span', null, 'Thêm khối'),
      BLOCK_TYPES.map(([t, l]) => h('button', { type: 'button', class: 'btn small', onclick: () => insert(at, [newBlock(t)]) }, l)), secSel);
  }
  function insert(at, blocks) {
    p.contentBlocks.splice(at, 0, ...blocks); touch(); draw();
    const eds = panel.querySelectorAll('.block-ed');
    eds[at]?.querySelector('textarea, input, select, button.btn')?.focus();
  }

  function blockEditor(b, i, section) {
    const n = p.contentBlocks.length;
    const c = b.content;
    const move = (d) => {
      const j = i + d; if (j < 0 || j >= n) return;
      [p.contentBlocks[i], p.contentBlocks[j]] = [p.contentBlocks[j], p.contentBlocks[i]]; touch(); draw();
      panel.querySelectorAll('.block-ed')[j]?.querySelector(`[data-act="${d < 0 ? 'up' : 'down'}"]`)?.focus();
    };
    const del = () => {
      const removed = p.contentBlocks.splice(i, 1)[0]; touch(); draw();
      toast('Đã xóa khối', { action: { label: 'Hoàn tác', run: () => { p.contentBlocks.splice(i, 0, removed); touch(); draw(); } } });
      (panel.querySelectorAll('.block-ed')[Math.min(i, p.contentBlocks.length - 1)]?.querySelector('[data-act="del"]') || panel.querySelector('.add-block button'))?.focus();
    };
    const tLabel = label('BLOCK_TYPES', b.type) + (b.type === 'heading' && c.section ? ` · ${label('SECTIONS', c.section)}` : '');
    const head = h('div', { class: 'block-ed-head' }, h('span', { class: 'type' }, tLabel), h('span', { class: 'num' }, `${i + 1}/${n}`),
      h('button', { type: 'button', class: 'icon-btn', 'data-act': 'up', 'aria-label': `Đưa khối ${i + 1} lên`, disabled: i === 0, onclick: () => move(-1) }, icon('arrowUp')),
      h('button', { type: 'button', class: 'icon-btn', 'data-act': 'down', 'aria-label': `Đưa khối ${i + 1} xuống`, disabled: i === n - 1, onclick: () => move(1) }, icon('arrowDown')),
      h('button', { type: 'button', class: 'icon-btn', 'data-act': 'del', 'aria-label': `Xóa khối ${i + 1}`, onclick: del }, icon('trash')));
    const body = h('div', { class: 'block-ed-body' }, blockFields(b, section));
    return h('div', { class: 'block-ed', role: 'group', 'aria-label': `Khối ${i + 1}: ${tLabel}` }, head, body);
  }

  function rawText(b, key, fallback) { const k = b.id + key; if (!raw.has(k)) raw.set(k, fallback()); return raw.get(k); }
  function structured(b, key, toText, fromText, attrs) {
    return area(rawText(b, key, () => toText(b.content)), v => { raw.set(b.id + key, v); fromText(v); touch(); }, attrs);
  }

  function blockFields(b, section) {
    const c = b.content;
    const set = (k, v) => { c[k] = v; touch(); };
    const q = SECTIONS.find(s => s[0] === section)?.[2];
    switch (b.type) {
      case 'heading': return [h('div', { class: 'row2' },
        field('Tiêu đề', input(c.text, v => set('text', v), { maxlength: 200 })),
        field('Gắn với mục khung', sel(c.section, SECTIONS, v => { set('section', v); }, 'Không gắn'))),
        h('label', { class: 'check-row' }, h('input', { type: 'checkbox', checked: c.level === 3, onchange: e => set('level', e.target.checked ? 3 : 2) }), h('span', null, 'Mục con (không hiện trong mục lục)'))];
      case 'paragraph': return field('Đoạn văn', area(c.text, v => set('text', v), { rows: 4, maxlength: 6000, placeholder: q || 'Viết nội dung…' }), { hint: q ? `Gợi ý: ${q}` : null });
      case 'list': return [field('Mỗi dòng một ý', structured(b, 'items', x => x.items.join('\n'), v => { c.items = parseLines(v); }, { rows: 4 })),
        h('label', { class: 'check-row' }, h('input', { type: 'checkbox', checked: c.ordered, onchange: e => set('ordered', e.target.checked) }), h('span', null, 'Đánh số thứ tự'))];
      case 'metric': {
        const rows = c.items.map((m, k) => h('div', { class: 'row3' },
          field('Con số', input(m.value, v => { m.value = v; touch(); }, { maxlength: 40, placeholder: '+12%' })),
          field('Ý nghĩa', input(m.label, v => { m.label = v; touch(); }, { maxlength: 160, placeholder: 'Tỷ lệ chuyển đổi sau 30 ngày' })),
          field('Nguồn gốc con số', sel(m.basis, BASIS, v => { m.basis = v; touch(); }, null))));
        return [h('p', { class: 'hint t-caption muted' }, 'Ghi rõ con số là kết quả thực tế, mô phỏng, ước tính hay đề xuất. Không ghi kết quả của cả nhóm như thể của riêng bạn.'), ...rows,
          h('div', { class: 'btn-row' },
            c.items.length < 4 ? h('button', { type: 'button', class: 'btn small', onclick: () => { c.items.push({ value: '', label: '', basis: 'self', note: '' }); touch(); draw(); } }, icon('plus'), 'Thêm chỉ số') : null,
            c.items.length > 1 ? h('button', { type: 'button', class: 'btn small ghost', onclick: () => { c.items.pop(); touch(); draw(); } }, 'Bỏ chỉ số cuối') : null)];
      }
      case 'image': {
        const prev = h('div');
        const err = h('p', { class: 'error', role: 'alert' });
        const fin = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', class: 'sr-only', id: 'img-' + b.id });
        const drawPrev = () => clear(prev).append(c.src ? h('img', { class: 'img-prev', src: c.src, alt: '' }) : h('p', { class: 'hint t-caption muted' }, 'Chưa có ảnh. PNG, JPEG hoặc WebP; ảnh được nén lại trong trình duyệt.'));
        drawPrev();
        fin.addEventListener('change', async () => {
          const f = fin.files[0]; if (!f) return; err.textContent = 'Đang xử lý ảnh…';
          try { c.src = await readImage(f, 1400); err.textContent = ''; drawPrev(); touch(); } catch (e) { err.textContent = e.message; }
          fin.value = '';
        });
        return [prev, h('div', { class: 'btn-row' }, h('label', { class: 'btn small', for: 'img-' + b.id, tabindex: '0', onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fin.click(); } } }, icon('upload'), c.src ? 'Đổi ảnh' : 'Chọn ảnh')), fin, err,
          h('div', { class: 'row2' }, field('Mô tả ảnh (alt)', input(c.alt, v => set('alt', v), { maxlength: 300 }), { hint: 'Bắt buộc khi đăng.' }), field('Chú thích', input(c.caption, v => set('caption', v), { maxlength: 300 })))];
      }
      case 'quote': return [field('Trích dẫn', area(c.text, v => set('text', v), { rows: 2, maxlength: 800 })), field('Nguồn', input(c.cite, v => set('cite', v), { maxlength: 160 }))];
      case 'table': return [field('Tiêu đề bảng', input(c.caption, v => set('caption', v), { maxlength: 160 })),
        field('Nội dung', structured(b, 'tbl', x => x.columns.length ? tableToText(x) : '', v => { Object.assign(c, parseTable(v)); }, { rows: 5, class: 'field', style: { fontFamily: 'var(--font-mono)', fontSize: '.875rem' }, placeholder: 'Phương án | Ưu | Nhược\nA | Nhanh | Tốn kém' }),
          { hint: 'Dòng đầu là tiêu đề cột. Ngăn cách ô bằng dấu |. Tối đa 8 cột.' })];
      case 'process': return field('Các bước', structured(b, 'steps', x => pairsToText(x.steps), v => { c.steps = parsePairs(v); }, { rows: 4, placeholder: 'Thu thập | 3 nguồn dữ liệu\nLàm sạch | 12 quy tắc\nPhân tích' }), { hint: 'Mỗi dòng một bước: Tên bước | mô tả ngắn.' });
      case 'timeline': return field('Các mốc', structured(b, 'tl', x => pairsToText(x.items, 3), v => { c.items = parsePairs(v, 3); }, { rows: 4, placeholder: 'Tuần 1 | Phỏng vấn | 12 người dùng\nTuần 3 | Thử nghiệm' }), { hint: 'Mỗi dòng: Thời điểm | Mốc | mô tả.' });
      case 'tree': return [field('Chú thích', input(c.caption, v => set('caption', v), { maxlength: 160, placeholder: 'Cây vấn đề, metric tree…' })),
        field('Các nút', structured(b, 'tree', x => treeToText(x.root), v => { c.root = parseTree(v); }, { rows: 6, style: { fontFamily: 'var(--font-mono)', fontSize: '.875rem' }, placeholder: 'Lợi nhuận | 1,2 tỷ\n  Doanh thu\n    Số đơn\n    × Giá trị đơn\n  − Chi phí' }),
          { hint: 'Mỗi dòng một nút. Thụt vào 2 dấu cách để tạo nút con. Ghi chú sau dấu |.' })];
      case 'code': return [h('div', { class: 'row2' }, field('Ngôn ngữ', input(c.lang, v => set('lang', v), { maxlength: 24, placeholder: 'SQL, DAX, Python…' })), field('Chú thích', input(c.caption, v => set('caption', v), { maxlength: 200 }))),
        field('Code', area(c.code, v => set('code', v), { rows: 6, maxlength: 10000, spellcheck: 'false', style: { fontFamily: 'var(--font-mono)', fontSize: '.875rem' } }), { hint: 'Không dán mã nguồn bị hạn chế.' })];
      case 'link': case 'document': {
        const urlIn = input(c.url, v => {
          const ok = !v || isHttpUrl(v); urlIn.setAttribute('aria-invalid', String(!ok));
          urlErr.hidden = ok; if (ok) set('url', v.trim());
        }, { type: 'url', inputmode: 'url', placeholder: 'https://…', maxlength: 500 });
        const urlErr = h('p', { class: 'error', hidden: true }, 'Liên kết phải bắt đầu bằng https:// hoặc http://');
        return [h('div', { class: 'row2' }, field(b.type === 'link' ? 'Tiêu đề' : 'Tên tài liệu', input(c.title, v => set('title', v), { maxlength: 200 })),
          h('div', { class: 'form-row' }, h('label', { for: urlIn.id = 'u-' + b.id }, b.type === 'link' ? 'Địa chỉ' : 'Địa chỉ (không bắt buộc)'), urlIn, urlErr)),
          field(b.type === 'link' ? 'Mô tả' : 'Ghi chú', input(b.type === 'link' ? c.description : c.note, v => set(b.type === 'link' ? 'description' : 'note', v), { maxlength: 300 }))];
      }
      case 'divider': return h('p', { class: 'hint t-caption muted' }, 'Đường kẻ ngang ngăn cách hai phần.');
      default: return null;
    }
  }

  // ---------- Step 3 ----------
  function stepEvidence() {
    const checks = CHECKS.map(() => p.confidentialityStatus === 'reviewed');
    const allBox = h('div', { class: 'notice', role: 'status' });
    const syncReview = () => {
      const ok = checks.every(Boolean);
      p.confidentialityStatus = ok ? 'reviewed' : 'unreviewed';
      allBox.className = ok ? 'notice ok' : 'notice';
      clear(allBox).append(icon(ok ? 'check' : 'shield'), h('div', null, h('strong', null, ok ? 'Đã rà soát bảo mật' : `Còn ${checks.filter(x => !x).length} mục cần xác nhận`),
        h('p', null, ok ? 'Bạn vẫn chịu trách nhiệm về nội dung đã đăng.' : 'Phải xác nhận đủ các mục trước khi đăng.')));
    };
    syncReview();
    return [
      h('h2', { id: 'step-title', tabindex: '-1' }, 'Bằng chứng & bảo mật'),
      h('p', null, 'Người đọc cần biết dự án thuộc loại nào để hiểu đúng các con số.'),
      h('fieldset', { style: { border: 0, padding: 0, margin: 0 } }, h('legend', { class: 'label', style: { marginBottom: 'var(--space-2)' } }, 'Loại dự án'),
        h('div', { class: 'radio-list' }, EVIDENCE.map(([id, l, note]) => h('label', null,
          h('input', { type: 'radio', name: 'evidence', value: id, checked: p.evidenceClassification === id, onchange: () => { p.evidenceClassification = id; touch(); } }),
          h('div', null, h('strong', null, l), h('span', null, note)))))),
      h('div', { class: 'notice info' }, icon('info'), h('div', null, h('strong', null, 'Proofwork không xác minh dự án'),
        h('p', null, 'Chưa có cơ chế xác minh độc lập, nên không có huy hiệu "đã xác minh". Hãy ghi nguồn gốc của mỗi con số trong khối Chỉ số.'))),
      h('fieldset', { style: { border: 0, padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' } },
        h('legend', { class: 'label', style: { marginBottom: 'var(--space-2)' } }, 'Rà soát bảo mật trước khi đăng'),
        CHECKS.map((t, i) => h('label', { class: 'check-row' }, h('input', { type: 'checkbox', checked: checks[i], onchange: e => { checks[i] = e.target.checked; syncReview(); touch(); } }), h('span', null, t)))),
      allBox,
    ];
  }

  // ---------- Step 4 ----------
  function stepPreview() {
    let mode = 'desktop';
    const frame = h('div', { class: 'preview-frame' });
    const drawFrame = () => {
      frame.className = 'preview-frame' + (mode === 'mobile' ? ' mobile' : '');
      const { node } = projectPage({ ...p, contentBlocks: p.contentBlocks.map((b, i) => ({ ...b, position: i })) }, { preview: true });
      clear(frame).append(node);
    };
    drawFrame();
    const problems = projects.publishProblems(p);
    const toggle = h('div', { class: 'chips', role: 'group', 'aria-label': 'Kích thước xem trước' },
      [['desktop', 'Máy tính', 'monitor'], ['mobile', 'Điện thoại', 'phone']].map(([id, l, ic]) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(mode === id), onclick: e => {
        mode = id; toggle.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c === e.currentTarget))); drawFrame();
      } }, l)));
    return [
      h('h2', { id: 'step-title', tabindex: '-1' }, 'Xem trước & đăng'),
      problems.length ? h('div', { class: 'notice error', role: 'alert' }, icon('alert'), h('div', null, h('strong', null, 'Cần hoàn thiện trước khi đăng'), h('ul', { class: 'b-list', style: { font: 'var(--type-body-s)' } }, problems.map(x => h('li', null, x)))))
        : h('div', { class: 'notice ok' }, icon('check'), h('div', null, h('strong', null, 'Sẵn sàng đăng'), h('p', null, 'Mọi mục bắt buộc đã đủ.'))),
      h('div', { class: 'notice info' }, icon('info'), h('div', null, h('strong', null, 'Demo Mode'),
        h('p', null, 'Đăng ở đây chỉ đưa dự án vào trang Khám phá của chính trình duyệt này. Người khác không thấy. Muốn mang sang máy khác, hãy xuất dữ liệu JSON trong Cài đặt.'))),
      h('div', { class: 'preview-bar' }, toggle, h('span', { class: 't-caption muted' }, mode === 'mobile' ? 'Khung 390 px' : 'Khung rộng')),
      frame,
    ];
  }

  async function publish() {
    const problems = projects.publishProblems(p);
    if (problems.length) { toast('Chưa đăng được: ' + problems[0], { error: true }); if (step !== 3) goStep(3); return; }
    const wasPublished = p.status === 'published', prevAt = p.publishedAt;
    p.status = 'published'; p.publishedAt = p.publishedAt || new Date().toISOString();
    if (!persist(false) && !persisted) { p.status = wasPublished ? 'published' : 'draft'; p.publishedAt = prevAt; return; }
    toast(wasPublished ? 'Đã cập nhật dự án' : 'Đã đăng. Dự án hiện trong Khám phá của trình duyệt này.');
    router.go(`/projects/${p.slug}`);
  }
  async function unpublish() {
    if (!(await confirmDialog({ title: 'Gỡ đăng dự án?', message: 'Dự án về trạng thái nháp và không còn trong Khám phá của trình duyệt này.', confirmLabel: 'Gỡ đăng' }))) return;
    p.status = 'draft'; if (persist(true)) draw(); else p.status = 'published';
  }

  function drawFoot() {
    const published = p.status === 'published';
    clear(foot).append(
      step > 0 ? h('button', { type: 'button', class: 'btn', onclick: () => goStep(step - 1) }, icon('chevronLeft'), 'Quay lại') : h('button', { type: 'button', class: 'btn', onclick: () => persist(true) }, 'Lưu nháp'),
      h('div', { class: 'right' },
        step > 0 ? h('button', { type: 'button', class: 'btn ghost', onclick: () => persist(true) }, published ? 'Lưu' : 'Lưu nháp') : null,
        published && step === 3 ? h('button', { type: 'button', class: 'btn', onclick: unpublish }, 'Gỡ đăng') : null,
        step < 3 ? h('button', { type: 'button', class: 'btn primary', onclick: () => {
          if (step === 0 && !p.title.trim()) { const t = panel.querySelector('#p-title'); t.setAttribute('aria-invalid', 'true'); t.nextElementSibling.hidden = false; t.focus(); return; }
          persist(); goStep(step + 1);
        } }, 'Tiếp tục', icon('chevronRight'))
          : h('button', { type: 'button', class: 'btn primary', onclick: publish }, published ? 'Cập nhật bản đã đăng' : 'Đăng dự án')));
  }

  function draw() {
    drawStepper();
    const build = [stepBasics, stepCase, stepEvidence, stepPreview][step];
    clear(panel).append(...[build()].flat(Infinity).filter(Boolean));
    drawFoot();
  }
  draw();

  const beforeUnload = () => { if (hasContent()) persist(false); };
  window.addEventListener('pagehide', beforeUnload);

  return {
    node: h('div', { class: 'page' }, h('div', { class: 'composer' },
      h('div', { class: 'composer-head' }, h('div', null, h('h1', null, params.id ? 'Sửa dự án' : 'Tạo dự án'), statusEl),
        h('a', { class: 'btn small ghost', href: '#/portfolio' }, 'Về Portfolio')),
      stepper, panel, foot)),
    cleanup: () => { clearInterval(statusTimer); window.removeEventListener('pagehide', beforeUnload); if (hasContent()) persist(false); },
  };
}
