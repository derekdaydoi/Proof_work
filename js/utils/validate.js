// Validation and sanitisation for everything that enters local storage:
// the stored state on load (lenient: bad items dropped) and imported JSON (strict: any error rejects the file).
import { has } from '../taxonomy.js';
import { ACCENTS, COVER_KINDS } from '../components/covers.js';

export const SCHEMA_VERSION = 1;
const KINDS = new Set(COVER_KINDS.map(k => k[0]));
const ID_RE = /^[A-Za-z0-9_-]{1,80}$/;
const MAX_IMAGE = 3_000_000;

export const str = (v, max = 300) => (typeof v === 'string' ? v.slice(0, max) : '');
const bool = v => v === true;
const arr = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);
const iso = v => (typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? new Date(v).toISOString() : null);

export function isHttpUrl(s) {
  try { const u = new URL(String(s)); return u.protocol === 'https:' || u.protocol === 'http:'; } catch { return false; }
}
export function isImageSrc(s) {
  if (typeof s !== 'string') return false;
  if (/^assets\/[A-Za-z0-9/_.-]+\.(png|jpe?g|webp|svg)$/.test(s)) return true;
  return s.length <= MAX_IMAGE && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
}

class Problems {
  constructor(strict) { this.strict = strict; this.list = []; }
  add(msg) { this.list.push(msg); return null; }
}

function cover(c, pr, where) {
  if (!c || typeof c !== 'object') return { type: 'generated', kind: 'bars', accent: 'c1', label: '' };
  if (c.type === 'image') {
    if (!isImageSrc(c.src)) return pr.add(`${where}: ảnh bìa không hợp lệ`);
    return { type: 'image', src: c.src, alt: str(c.alt, 300) };
  }
  return { type: 'generated', kind: KINDS.has(c.kind) ? c.kind : 'bars', accent: ACCENTS[c.accent] ? c.accent : 'c1', label: str(c.label, 40) };
}

function treeNode(n, depth = 0) {
  if (!n || typeof n !== 'object' || depth > 6) return null;
  return { label: str(n.label, 200), note: str(n.note, 200), children: arr(n.children, 20).map(c => treeNode(c, depth + 1)).filter(Boolean) };
}

export function blockContent(type, c = {}) {
  c = c && typeof c === 'object' ? c : {};
  switch (type) {
    case 'heading': return { text: str(c.text, 200), section: has('SECTIONS', c.section) ? c.section : '', level: c.level === 3 ? 3 : 2 };
    case 'paragraph': return { text: str(c.text, 6000) };
    case 'list': return { items: arr(c.items, 40).map(s => str(s, 600)).filter(Boolean), ordered: bool(c.ordered) };
    case 'metric': return { items: arr(c.items, 4).map(m => ({ value: str(m?.value, 40), label: str(m?.label, 160), basis: has('BASIS', m?.basis) ? m.basis : 'self', note: str(m?.note, 200) })) };
    case 'image': return isImageSrc(c.src) ? { src: c.src, alt: str(c.alt, 300), caption: str(c.caption, 300) } : { src: '', alt: str(c.alt, 300), caption: str(c.caption, 300) };
    case 'quote': return { text: str(c.text, 800), cite: str(c.cite, 160) };
    case 'table': return { caption: str(c.caption, 160), columns: arr(c.columns, 8).map(s => str(s, 400)), rows: arr(c.rows, 60).map(r => arr(r, 8).map(s => str(s, 400))) };
    case 'process': return { steps: arr(c.steps, 30).map(s => ({ title: str(s?.title, 200), text: str(s?.text, 300) })) };
    case 'timeline': return { items: arr(c.items, 30).map(s => ({ when: str(s?.when, 60), title: str(s?.title, 200), text: str(s?.text, 300) })) };
    case 'tree': return { caption: str(c.caption, 160), root: treeNode(c.root) };
    case 'code': return { lang: str(c.lang, 24), code: str(c.code, 10000), caption: str(c.caption, 200) };
    case 'link': return { url: isHttpUrl(c.url) ? c.url : '', title: str(c.title, 200), description: str(c.description, 300) };
    case 'document': return { title: str(c.title, 200), url: isHttpUrl(c.url) ? c.url : '', note: str(c.note, 300) };
    case 'divider': return {};
    default: return null;
  }
}

export function sanitizeProject(p, pr, i = 0) {
  const where = `Dự án ${i + 1}`;
  if (!p || typeof p !== 'object') return pr.add(`${where}: không phải đối tượng`);
  if (!ID_RE.test(p.id || '')) return pr.add(`${where}: thiếu id hợp lệ`);
  if (p.authorId !== 'me') return pr.add(`${where}: chỉ nhập được dự án của chính bạn`);
  const title = str(p.title, 160).trim();
  if (!title && p.status === 'published') return pr.add(`${where}: dự án đã đăng phải có tên`);
  const blocks = [];
  for (const [k, b] of arr(p.contentBlocks, 200).entries()) {
    if (!b || !has('BLOCK_TYPES', b.type)) { pr.add(`${where}: khối nội dung ${k + 1} có loại không hỗ trợ`); continue; }
    blocks.push({ id: ID_RE.test(b.id || '') ? b.id : `${p.id}_b${k}`, projectId: p.id, type: b.type, content: blockContent(b.type, b.content), position: blocks.length });
  }
  const c = cover(p.cover, pr, where);
  if (!c) return null;
  const now = new Date().toISOString();
  return {
    id: p.id, authorId: 'me', slug: str(p.slug, 80).replace(/[^a-z0-9-]/g, '') || p.id,
    title, summary: str(p.summary, 400), cover: c,
    category: has('DISCIPLINES', p.category) ? p.category : '', industry: has('INDUSTRIES', p.industry) ? p.industry : '',
    projectType: has('PROJECT_TYPES', p.projectType) ? p.projectType : '', authorRole: str(p.authorRole, 120),
    skills: [...new Set(arr(p.skills, 20).map(s => str(s, 60).trim()).filter(Boolean))],
    contentBlocks: blocks,
    evidenceClassification: has('EVIDENCE', p.evidenceClassification) ? p.evidenceClassification : '',
    confidentialityStatus: p.confidentialityStatus === 'reviewed' ? 'reviewed' : 'unreviewed',
    projectStatus: has('STATUSES', p.projectStatus) ? p.projectStatus : 'completed',
    status: p.status === 'published' ? 'published' : 'draft',
    createdAt: iso(p.createdAt) || now, updatedAt: iso(p.updatedAt) || now, publishedAt: iso(p.publishedAt),
  };
}

export function sanitizeUser(u, pr) {
  if (!u || typeof u !== 'object') return pr.add('Hồ sơ: không hợp lệ');
  const avatar = isImageSrc(u.avatar) ? u.avatar : '';
  return {
    id: 'me', username: 'me', displayName: str(u.displayName, 80).trim() || 'Hồ sơ của bạn', headline: str(u.headline, 140), role: str(u.role, 100),
    bio: str(u.bio, 2000), location: str(u.location, 80), avatar,
    discipline: has('DISCIPLINES', u.discipline) ? u.discipline : '', industry: has('INDUSTRIES', u.industry) ? u.industry : '',
    level: has('LEVELS', u.level) ? u.level : '',
    skills: [...new Set(arr(u.skills, 30).map(s => str(s, 60).trim()).filter(Boolean))],
    links: arr(u.links, 6).map(l => ({ label: str(l?.label, 60), url: isHttpUrl(l?.url) ? l.url : '' })).filter(l => l.url),
    createdAt: iso(u.createdAt) || new Date().toISOString(), updatedAt: iso(u.updatedAt) || new Date().toISOString(),
  };
}

const TYPES = new Set(['save', 'appreciate', 'follow']);

// Returns { ok, state, errors }. strict=true rejects on any problem (import); strict=false drops bad items (load).
export function sanitizeState(raw, { strict }) {
  const pr = new Problems(strict);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, errors: ['Tệp không phải dữ liệu Proofwork.'] };
  if (raw.app !== 'proofwork') pr.add('Thiếu dấu hiệu "app": "proofwork".');
  if (raw.schema !== SCHEMA_VERSION) return { ok: false, errors: [`Phiên bản dữ liệu ${raw.schema ?? 'không rõ'} không được hỗ trợ (cần ${SCHEMA_VERSION}).`] };
  const me = sanitizeUser(raw.me, pr);
  const seen = new Set();
  const projects = arr(raw.projects, 500).map((p, i) => sanitizeProject(p, pr, i)).filter(p => {
    if (!p) return false;
    if (seen.has(p.id)) { pr.add(`Trùng id dự án: ${p.id}`); return false; }
    seen.add(p.id); return true;
  });
  const interactions = arr(raw.interactions, 5000).filter(x => {
    const ok = x && TYPES.has(x.type) && typeof x.targetId === 'string' && ID_RE.test(x.targetId);
    if (!ok) pr.add('Một tương tác không hợp lệ'); return ok;
  }).map(x => ({ id: str(x.id, 80) || `i_${x.type}_${x.targetId}`, userId: 'me', targetId: x.targetId, type: x.type, createdAt: iso(x.createdAt) || new Date().toISOString() }));
  const collections = arr(raw.collections, 50).filter(c => {
    const ok = c && ID_RE.test(c.id || '') && typeof c.name === 'string' && c.name.trim();
    if (!ok) pr.add('Một bộ sưu tập không hợp lệ'); return ok;
  }).map(c => ({ id: c.id, userId: 'me', name: str(c.name, 60).trim(), projectIds: [...new Set(arr(c.projectIds, 500).filter(id => typeof id === 'string' && ID_RE.test(id)))] }));
  const viewCounts = {};
  if (raw.viewCounts && typeof raw.viewCounts === 'object') for (const [k, v] of Object.entries(raw.viewCounts)) if (ID_RE.test(k) && Number.isInteger(v) && v >= 0) viewCounts[k] = Math.min(v, 1e6);
  const prefs = { showDemo: raw.prefs?.showDemo !== false };
  if (!me) return { ok: false, errors: pr.list };
  if (strict && pr.list.length) return { ok: false, errors: pr.list };
  return { ok: true, errors: pr.list, state: { app: 'proofwork', schema: SCHEMA_VERSION, me, projects, interactions, collections, viewCounts, prefs } };
}
