import { h } from '../utils/dom.js';
import { icon } from '../components/icons.js';
import { setTitle } from '../components/ui.js';
import { OWNER, PROJECTS, projectHref } from '../data.js';

const PRINCIPLES = [
  ['Không dòng nào biến mất im lặng', 'Mỗi dòng dữ liệu gốc hoặc vào bảng sạch, hoặc vào kho cách ly kèm lý do. Kiểm thử chứng minh: gốc = sạch + cách ly.'],
  ['Sửa ở một chỗ, dùng ở mọi nơi', 'Quy tắc nghiệp vụ nằm ở lớp dữ liệu, không rải trong từng báo cáo. Ngưỡng quá hạn nằm trong một bảng dim, không viết CASE WHEN dpd > 30 khắp nơi.'],
  ['Ràng buộc thay cho niềm tin', 'Grain được bảo vệ bằng PRIMARY KEY, quan hệ bằng FOREIGN KEY, giá trị bằng CHECK. Nạp sai là lỗi ngay, không đợi tới lúc số trên dashboard lệch.'],
  ['Đúng là phải chứng minh được', 'Mỗi lần build đều đối soát với một nguồn độc lập. Phần chưa khớp thì để lộ ra, không ép cho khớp.'],
  ['Chạy lại không hỏng', 'Mọi script chạy 1 lần hay 10 lần đều cho cùng kết quả.'],
];

export function approachView() {
  setTitle('Cách tôi làm việc');
  const pawnco = PROJECTS[0];
  return h('div', { class: 'page narrow-wide' },
    h('header', { class: 'page-head' }, h('div', null,
      h('h1', null, 'Cách tôi làm việc'),
      h('p', null, 'Sáu bước tôi đi qua với mọi bài toán dữ liệu, và năm nguyên tắc tôi giữ khi dựng pipeline. Mỗi điều đều có ví dụ thật trong các case study.'))),
    h('section', { class: 'home-sec', 'aria-labelledby': 'steps-title' },
      h('h2', { id: 'steps-title', class: 'sec-title' }, 'Sáu bước với một bài toán'),
      h('ol', { class: 'about-steps' }, OWNER.approach.map(([t, d]) => h('li', null, h('div', null, h('b', null, t), h('span', null, d)))))),
    h('section', { class: 'home-sec', 'aria-labelledby': 'rules-title' },
      h('h2', { id: 'rules-title', class: 'sec-title' }, 'Năm nguyên tắc khi làm dữ liệu'),
      h('p', { class: 'muted' }, 'Rút ra từ nhật ký quyết định của dự án PawnCo.'),
      h('ol', { class: 'path path-rules' }, PRINCIPLES.map(([t, d]) => h('li', null, h('b', null, t), h('span', null, d)))),
      h('a', { class: 'btn', href: projectHref(pawnco) }, 'Xem các nguyên tắc này trong PawnCo', icon('arrowRight'))),
    h('section', { class: 'home-sec', 'aria-labelledby': 'links-title' },
      h('h2', { id: 'links-title', class: 'sec-title' }, 'Liên kết'),
      h('div', { class: 'link-list' }, OWNER.links.map(l => h('a', { class: 'b-link', href: l.url, target: '_blank', rel: 'noopener noreferrer' },
        icon('github'), h('div', null, h('b', null, l.label), h('span', null, l.url.replace('https://', ''))), icon('arrowUpRight'))))));
}
