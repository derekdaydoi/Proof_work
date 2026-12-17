// Generated project covers: small SVG data pictures that reflect the project's subject.
// Inputs are internal ids and numbers; the only free text (label) is escaped.
import { svg, esc } from '../utils/dom.js';

export const ACCENTS = { c1: '#4C7BE0', c2: '#E8875B', c3: '#3FA7A0', c4: '#A77BD6', c5: '#E2B43F', c6: '#E3708A', c7: '#7FB8DE', c8: '#A39581' };
export const COVER_KINDS = [
  ['bars', 'Cột'], ['line', 'Đường xu hướng'], ['funnel', 'Phễu'], ['flow', 'Luồng'], ['process', 'Quy trình'], ['matrix', 'Ma trận'],
  ['scatter', 'Phân tán'], ['segments', 'Phân khúc'], ['waterfall', 'Thác nước'], ['forecast', 'Dự báo'], ['curve', 'Đường cong'], ['screens', 'Màn hình'], ['tasks', 'Danh sách'],
];

const W = 800, H = 500, INK = '#111111';

function rng(seedStr) {
  let h = 2166136261;
  for (const ch of String(seedStr)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
}
function tint(hex, amt) { // mix with white
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v + (255 - v) * amt));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}

const kinds = {
  bars(r, a) {
    let s = ''; const n = 9, bw = 44, gap = 22, x0 = 96, base = 380;
    for (let i = 0; i < n; i++) { const h = 60 + r() * 200 + i * 8; const hi = i === n - 2;
      s += `<rect x="${x0 + i * (bw + gap)}" y="${base - h}" width="${bw}" height="${h}" rx="4" fill="${hi ? a : tint(a, .55)}"/>`; }
    return s + `<line x1="80" y1="${base}" x2="720" y2="${base}" stroke="${INK}" stroke-opacity=".25"/>`;
  },
  line(r, a) {
    const pts = []; let y = 300;
    for (let i = 0; i < 12; i++) { y = Math.max(110, Math.min(360, y + (r() - .62) * 70)); pts.push([90 + i * 56, y]); }
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const last = pts[pts.length - 1];
    let grid = ''; for (let g = 0; g < 4; g++) grid += `<line x1="80" x2="720" y1="${130 + g * 80}" y2="${130 + g * 80}" stroke="${INK}" stroke-opacity=".08"/>`;
    return grid + `<path d="${d}" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><line x1="80" x2="720" y1="250" y2="250" stroke="${INK}" stroke-dasharray="6 8" stroke-opacity=".4"/><circle cx="${last[0]}" cy="${last[1]}" r="9" fill="${INK}"/>`;
  },
  funnel(r, a) {
    let s = ''; const vals = [1, .62, .38, .2, .1];
    vals.forEach((v, i) => { const w = 560 * v, x = 400 - w / 2, y = 90 + i * 58;
      s += `<rect x="${x}" y="${y}" width="${w}" height="44" rx="6" fill="${i === 3 ? a : tint(a, .2 + i * .14)}"/>`; });
    return s;
  },
  flow(r, a) {
    const nodes = [[150, 150], [400, 150], [650, 150], [275, 330], [525, 330]];
    let s = `<path d="M210 150H340M460 150H590M400 180C400 260 300 260 290 300M400 180C400 260 500 260 515 300" fill="none" stroke="${INK}" stroke-opacity=".45" stroke-width="3"/>`;
    nodes.forEach(([x, y], i) => { s += `<rect x="${x - 70}" y="${y - 32}" width="140" height="64" rx="32" fill="${i === 1 ? a : '#FFFFFF'}" stroke="${i === 1 ? a : INK}" stroke-opacity="${i === 1 ? 1 : .3}" stroke-width="2"/>`; });
    return s;
  },
  process(r, a) {
    let s = '';
    for (let i = 0; i < 5; i++) { const w = 70 + r() * 70; const x = 90 + i * 128;
      s += `<rect x="${x}" y="150" width="104" height="40" rx="6" fill="${INK}" fill-opacity=".85"/><rect x="${x}" y="206" width="${Math.min(104, w)}" height="120" rx="6" fill="${i === 1 ? a : tint(a, .6)}"/>`; }
    return s + `<line x1="80" x2="720" y1="340" y2="340" stroke="${INK}" stroke-opacity=".25"/>`;
  },
  matrix(r, a) {
    let s = ''; const n = 6, c = 58, x0 = 226, y0 = 70;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = i === j ? .9 : j === i + 1 ? .55 + r() * .3 : Math.max(0, r() * .35 - Math.abs(i - j) * .04);
      s += `<rect x="${x0 + j * c}" y="${y0 + i * c}" width="${c - 4}" height="${c - 4}" rx="4" fill="${a}" fill-opacity="${(0.08 + v * .9).toFixed(2)}"/>`;
    }
    return s;
  },
  scatter(r, a) {
    let s = `<line x1="100" y1="380" x2="720" y2="380" stroke="${INK}" stroke-opacity=".3"/><line x1="100" y1="80" x2="100" y2="380" stroke="${INK}" stroke-opacity=".3"/>`;
    for (let i = 0; i < 70; i++) { const x = 120 + r() * 580; const y = 360 - (x - 120) * .42 - r() * 120;
      s += `<circle cx="${x.toFixed(1)}" cy="${Math.max(90, y).toFixed(1)}" r="6" fill="${a}" fill-opacity="${(.35 + r() * .5).toFixed(2)}"/>`; }
    return s + `<path d="M120 360 Q 420 300 700 120" fill="none" stroke="${INK}" stroke-width="3"/>`;
  },
  segments(r, a) {
    const centers = [[220, 170], [420, 130], [590, 200], [300, 320], [520, 330]];
    let s = '';
    centers.forEach(([cx, cy], k) => { for (let i = 0; i < 16; i++) { const ang = r() * 6.28, rad = r() * 48;
      s += `<circle cx="${(cx + Math.cos(ang) * rad).toFixed(1)}" cy="${(cy + Math.sin(ang) * rad).toFixed(1)}" r="7" fill="${k === 2 ? INK : a}" fill-opacity="${k === 2 ? .8 : (.3 + k * .15).toFixed(2)}"/>`; }
      s += `<circle cx="${cx}" cy="${cy}" r="62" fill="none" stroke="${INK}" stroke-opacity=".15" stroke-dasharray="4 6"/>`; });
    return s;
  },
  waterfall(r, a) {
    const steps = [220, -50, -40, -55, -30, 0]; let s = '', level = 380, x = 110;
    steps.forEach((v, i) => { const last = i === steps.length - 1; const top = last ? level : v > 0 ? level - v : level;
      const h = last ? 380 - level : Math.abs(v);
      s += `<rect x="${x}" y="${last ? level : top}" width="70" height="${h}" rx="4" fill="${last ? INK : v > 0 ? a : tint(a, .55)}"/>`;
      if (!last) level = v > 0 ? level - v : level + Math.abs(v);
      x += 100; });
    return s + `<line x1="90" x2="720" y1="380" y2="380" stroke="${INK}" stroke-opacity=".3"/>`;
  },
  forecast(r, a) {
    const pts = []; for (let i = 0; i < 14; i++) pts.push([90 + i * 46, 260 + Math.sin(i / 1.6) * 70 + (r() - .5) * 30]);
    const hist = pts.slice(0, 9), fut = pts.slice(8);
    const d = p => p.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
    const band = fut.map(q => `${q[0].toFixed(1)} ${(q[1] - 40).toFixed(1)}`).join(' L') + ' L' + fut.slice().reverse().map(q => `${q[0].toFixed(1)} ${(q[1] + 40).toFixed(1)}`).join(' L');
    return `<path d="M${band} Z" fill="${a}" fill-opacity=".2"/><path d="${d(hist)}" fill="none" stroke="${INK}" stroke-width="4"/><path d="${d(fut)}" fill="none" stroke="${a}" stroke-width="4" stroke-dasharray="10 8"/>`;
  },
  curve(r, a) {
    let s = '';
    [0, 1, 2].forEach(k => { const top = 120 + k * 70; s += `<path d="M100 380 C 260 ${top} 420 ${top - 10} 720 ${top - 20}" fill="none" stroke="${k === 0 ? a : INK}" stroke-opacity="${k === 0 ? 1 : .35 - k * .08}" stroke-width="${k === 0 ? 5 : 3}"/>`; });
    return s + `<line x1="100" x2="720" y1="380" y2="380" stroke="${INK}" stroke-opacity=".3"/>`;
  },
  screens(r, a) {
    let s = '';
    for (let i = 0; i < 4; i++) { const x = 130 + i * 150, y = 90 + (i % 2) * 20;
      s += `<rect x="${x}" y="${y}" width="120" height="240" rx="18" fill="#FFFFFF" stroke="${INK}" stroke-opacity=".3" stroke-width="2"/>`
        + `<rect x="${x + 16}" y="${y + 30}" width="88" height="12" rx="6" fill="${INK}" fill-opacity=".7"/>`
        + `<rect x="${x + 16}" y="${y + 54}" width="60" height="8" rx="4" fill="${INK}" fill-opacity=".25"/>`
        + `<rect x="${x + 16}" y="${y + 190}" width="88" height="30" rx="15" fill="${i === 2 ? a : INK}" fill-opacity="${i === 2 ? 1 : .15}"/>`; }
    return s;
  },
  tasks(r, a) {
    let s = '';
    const widths = [300, 240, 330, 200, 270];
    widths.forEach((w, i) => { const y = 110 + i * 56; const done = i < 2;
      s += `<circle cx="210" cy="${y}" r="14" fill="${done ? a : 'none'}" stroke="${done ? a : INK}" stroke-opacity="${done ? 1 : .45}" stroke-width="2.5"/>`
        + (done ? `<path d="M203 ${y} l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : '')
        + `<rect x="244" y="${y - 7}" width="${w}" height="14" rx="7" fill="${INK}" fill-opacity="${done ? .2 : .75}"/>`; });
    return s + `<circle cx="640" cy="150" r="44" fill="none" stroke="${INK}" stroke-opacity=".12" stroke-width="10"/><path d="M640 106 A44 44 0 0 1 682 163" fill="none" stroke="${a}" stroke-width="10" stroke-linecap="round"/>`;
  },
};

export function coverSvg(cover, seed = '') {
  const kind = kinds[cover?.kind] ? cover.kind : 'bars';
  const a = ACCENTS[cover?.accent] || ACCENTS.c1;
  const r = rng(seed + kind);
  const label = esc(String(cover?.label ?? '').slice(0, 40));
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label || 'Ảnh bìa tạo sẵn'}">`
    + `<rect width="${W}" height="${H}" fill="${tint(a, .9)}"/>`
    + `<g>${kinds[kind](r, a)}</g>`
    + (label ? `<text x="48" y="${H - 44}" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="30" font-weight="500" letter-spacing="-0.6" fill="${INK}">${label}</text>` : '')
    + `</svg>`;
  return svg(markup);
}
