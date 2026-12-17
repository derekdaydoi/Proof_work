import { h } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { setTitle } from '../components/ui.js';
import { projectRow } from '../components/cards.js';
import { OWNER, PROJECTS, projectHref } from '../data.js';

export const PATH = [
  ['Đề bài', 'Ai hỏi, và họ thật sự cần ra quyết định gì.'],
  ['Chẻ bài toán', 'Logic tree theo MECE, và giả thuyết viết ra trước khi nhìn số.'],
  ['Metric tree', 'Chỉ số đích, các đòn bẩy, và định nghĩa đã chốt với người dùng.'],
  ['Dữ liệu', 'Lỗi tìm thấy, cách xử lý, vì sao không làm cách khác.'],
  ['SQL', 'Truy vấn thật trong repo, kèm lý do của từng lựa chọn.'],
  ['DAX', 'Định nghĩa biến thành measure, kèm lý do.'],
  ['Kết luận', 'Khuyến nghị có người chịu trách nhiệm và chỉ số để đo.'],
  ['Tự rà soát', 'Lỗi của chính tôi đã sửa, và giới hạn còn lại.'],
];

export function homeView() {
  setTitle('');
  const first = PROJECTS[0];
  const github = OWNER.links.find(l => /github\.com\/[^/]+$/.test(l.url));
  return h('div', { class: 'page home' },
    h('section', { class: 'hero', 'aria-labelledby': 'hero-title' },
      h('p', { class: 'eyebrow' }, OWNER.headline),
      h('h1', { id: 'hero-title' }, OWNER.displayName),
      h('p', { class: 'lead' }, 'Tôi bắt đầu từ câu hỏi của người ra quyết định, không bắt đầu từ dữ liệu. Mỗi case study dưới đây cho thấy cách tôi chẻ bài toán, dựng metric tree, làm sạch dữ liệu, viết SQL và DAX, và vì sao tôi chọn cách đó.'),
      h('div', { class: 'btn-row' },
        h('a', { class: 'btn primary', href: projectHref(first) }, 'Đọc case study PawnCo', icon('arrowRight')),
        github ? h('a', { class: 'btn', href: github.url, target: '_blank', rel: 'noopener noreferrer' }, icon('github'), 'GitHub') : null),
      h('dl', { class: 'hero-stats' },
        [['4', 'case study, từ đề bài đến khuyến nghị'], ['743K', 'dòng dữ liệu làm sạch có nhật ký (PawnCo)'], ['26', 'kiểm thử SQL tự động, trượt một là dừng'], ['198', 'measure DAX lưu dạng chữ, review được']]
          .map(([v, l]) => h('div', null, h('dt', null, v), h('dd', null, l))))),

    h('section', { class: 'home-sec', 'aria-labelledby': 'path-title' },
      h('div', { class: 'sec-head' },
        h('h2', { id: 'path-title' }, 'Mỗi case study đọc theo cùng một mạch'),
        h('p', null, 'Để người xem so được cách tôi xử lý các bài toán khác nhau, và nhảy thẳng tới phần mình quan tâm.')),
      h('ol', { class: 'path' }, PATH.map(([t, d]) => h('li', null, h('b', null, t), h('span', null, d))))),

    h('section', { class: 'home-sec', id: 'projects', 'aria-labelledby': 'projects-title' },
      h('div', { class: 'sec-head' },
        h('h2', { id: 'projects-title' }, 'Dự án'),
        h('p', null, 'Dữ liệu trong các dự án là dữ liệu mô phỏng, dữ liệu công khai, hoặc đã thay bằng số giả. Mỗi dự án ghi rõ là loại nào.')),
      h('div', { class: 'prj-list' }, PROJECTS.map((p, i) => projectRow(p, { eager: i === 0 })))),

    h('section', { class: 'home-sec', 'aria-labelledby': 'skills-title' },
      h('div', { class: 'sec-head' },
        h('h2', { id: 'skills-title' }, 'Kỹ năng, kèm nơi thể hiện'),
        h('p', null, 'Mỗi kỹ năng trỏ tới dự án dùng nó. Đây là liên kết tôi tự khai báo, không phải điểm đánh giá.')),
      skillProof()),

    h('section', { class: 'home-cta' },
      h('h2', null, 'Muốn xem cách tôi làm việc?'),
      h('p', null, 'Sáu bước tôi luôn đi qua, và năm nguyên tắc khi làm dữ liệu.'),
      h('a', { class: 'btn', href: '#/approach' }, 'Cách tôi làm việc', icon('arrowRight'))));
}

function skillProof() {
  const map = new Map(OWNER.skills.map(s => [s, []]));
  for (const p of PROJECTS) for (const s of p.skills) { if (!map.has(s)) map.set(s, []); map.get(s).push(p); }
  const rows = [...map.entries()].filter(([, ps]) => ps.length).sort((a, b) => b[1].length - a[1].length);
  return h('div', { class: 'skill-proof' }, rows.map(([s, ps]) => h('div', null,
    h('h3', null, s, h('span', null, `${ps.length} dự án`)),
    h('ul', null, ps.map(p => h('li', null, h('a', { href: projectHref(p) }, p.title.split(':')[0])))))));
}
