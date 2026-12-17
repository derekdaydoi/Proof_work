const dateFmt = new Intl.DateTimeFormat('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' });
const monthFmt = new Intl.DateTimeFormat('vi-VN', { month: '2-digit', year: 'numeric' });
const numFmt = new Intl.NumberFormat('vi-VN');

export function formatDate(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : dateFmt.format(d);
}
export function formatMonth(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : 'Tháng ' + monthFmt.format(d);
}
export function formatCount(n) {
  n = Number(n) || 0;
  if (n >= 10000) return numFmt.format(Math.round(n / 100) / 10) + 'K';
  return numFmt.format(n);
}
export function timeAgo(ms) {
  const s = Math.round((Date.now() - ms) / 1000);
  if (s < 10) return 'vừa xong';
  if (s < 60) return `${s} giây trước`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} phút trước`;
  return formatDate(ms);
}

// Lowercase, strip Vietnamese diacritics: used for search and slugs.
export function fold(s) {
  return String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}
export function slugify(s) {
  return fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70) || 'du-an';
}
export function initials(name) {
  const parts = String(name ?? '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2);
  return parts[parts.length - 2][0] + parts[parts.length - 1][0];
}
export const uid = (p) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
