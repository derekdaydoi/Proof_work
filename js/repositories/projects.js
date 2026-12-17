// Project repository. The UI only talks to these functions; a future Supabase
// implementation keeps the same names (made async) and swaps the internals.
import * as store from '../store.js';
import { SEED_PROJECTS } from '../seed-data.js';
import { slugify, fold, uid } from '../utils/format.js';
import { label } from '../taxonomy.js';
import { getUser } from './people.js';
import { localCount } from './interactions.js';
import { isEmptyBlock } from '../components/blocks.js';

const showDemo = () => store.get().prefs.showDemo;
const seedVisible = () => SEED_PROJECTS.filter(p => !p.demo || showDemo());
const local = () => store.get().projects;

export const isMine = p => p?.authorId === 'me';

/** Every project visible in discovery: seed (demo respects the preference) + local published. */
export function listPublished() {
  return [...seedVisible(), ...local().filter(p => p.status === 'published')];
}

export function getBySlug(slug) {
  return local().find(p => p.slug === slug) || SEED_PROJECTS.find(p => p.slug === slug) || null;
}
export function getById(id) {
  return local().find(p => p.id === id) || SEED_PROJECTS.find(p => p.id === id) || null;
}
export function byAuthor(userId, { includeDrafts = false } = {}) {
  const all = userId === 'me' ? local() : SEED_PROJECTS;
  return all.filter(p => p.authorId === userId && (includeDrafts || p.status === 'published'))
    .sort((a, b) => (a.rank ?? 999) - (b.rank ?? 999) || Date.parse(b.publishedAt || b.updatedAt) - Date.parse(a.publishedAt || a.updatedAt));
}
export const mine = () => [...local()].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));

export function stats(p) {
  return {
    appreciations: (p.demoStats?.appreciations || 0) + localCount('appreciate', p.id),
    views: (p.demoStats?.views || 0) + (store.get().viewCounts[p.id] || 0),
  };
}

function haystack(p) {
  const a = getUser(p.authorId);
  return fold([p.title, p.summary, a?.displayName, label('DISCIPLINES', p.category), label('INDUSTRIES', p.industry), label('PROJECT_TYPES', p.projectType), p.authorRole, ...(p.skills || [])].join(' '));
}

/**
 * Recommended order (documented editorial ranking, not a personalised algorithm):
 * 1) curated projects by their `rank`, 2) everything else newest first.
 */
export function query({ q = '', category = '', industry = '', skill = '', type = '', level = '', sort = 'recommended' } = {}) {
  const terms = fold(q).split(/\s+/).filter(Boolean);
  let list = listPublished().filter(p =>
    (!category || p.category === category) && (!industry || p.industry === industry) && (!type || p.projectType === type) &&
    (!skill || (p.skills || []).includes(skill)) && (!level || getUser(p.authorId)?.level === level) &&
    (!terms.length || (h => terms.every(t => h.includes(t)))(haystack(p))));
  const time = p => Date.parse(p.publishedAt || p.updatedAt) || 0;
  const by = {
    recommended: (a, b) => (a.rank ?? 1e6) - (b.rank ?? 1e6) || time(b) - time(a),
    recent: (a, b) => time(b) - time(a),
    appreciated: (a, b) => stats(b).appreciations - stats(a).appreciations || time(b) - time(a),
    viewed: (a, b) => stats(b).views - stats(a).views || time(b) - time(a),
  }[sort] || ((a, b) => 0);
  return list.sort(by);
}

export function facets() {
  const list = listPublished();
  const skills = new Map();
  for (const p of list) for (const s of p.skills || []) skills.set(s, (skills.get(s) || 0) + 1);
  return {
    industries: new Set(list.map(p => p.industry).filter(Boolean)),
    types: new Set(list.map(p => p.projectType).filter(Boolean)),
    skills: [...skills.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'vi')).map(e => e[0]),
  };
}

export function related(p, n = 4) {
  return listPublished().filter(x => x.id !== p.id && x.authorId !== p.authorId)
    .map(x => ({ x, s: (x.category === p.category ? 2 : 0) + (x.industry === p.industry ? 1 : 0) + (x.skills || []).filter(s => (p.skills || []).includes(s)).length }))
    .filter(o => o.s > 0).sort((a, b) => b.s - a.s || (a.x.rank ?? 999) - (b.x.rank ?? 999)).slice(0, n).map(o => o.x);
}

// ---- Local authoring ----

export function blank() {
  const now = new Date().toISOString();
  return {
    id: uid('p'), authorId: 'me', slug: '', title: '', summary: '', cover: { type: 'generated', kind: 'bars', accent: 'c1', label: '' },
    category: '', industry: '', projectType: '', authorRole: '', skills: [], contentBlocks: [],
    evidenceClassification: '', confidentialityStatus: 'unreviewed', projectStatus: 'completed', status: 'draft',
    createdAt: now, updatedAt: now, publishedAt: null,
  };
}

function uniqueSlug(title, id) {
  const base = slugify(title || 'du-an');
  const taken = new Set([...SEED_PROJECTS, ...local()].filter(p => p.id !== id).map(p => p.slug));
  let s = base, i = 2;
  while (taken.has(s)) s = `${base}-${i++}`;
  return s;
}

export function save(project) {
  const p = structuredClone({ ...project, authorId: 'me', updatedAt: new Date().toISOString() });
  p.slug = uniqueSlug(p.title, p.id);
  p.contentBlocks = p.contentBlocks.map((b, i) => ({ ...b, projectId: p.id, position: i }));
  store.commit(s => {
    const i = s.projects.findIndex(x => x.id === p.id);
    if (i >= 0) s.projects[i] = p; else s.projects.push(p);
  }, 'projects');
  return p;
}

export function publishProblems(p) {
  const out = [];
  if (!p.title.trim()) out.push('Thêm tên dự án.');
  if (!p.summary.trim()) out.push('Thêm tóm tắt ngắn.');
  if (!p.category) out.push('Chọn lĩnh vực chuyên môn.');
  if (!p.contentBlocks.some(b => b.type !== 'heading' && b.type !== 'divider' && !isEmptyBlock(b))) out.push('Viết nội dung cho ít nhất một khối (không tính tiêu đề).');
  if (!p.evidenceClassification) out.push('Chọn loại dự án ở bước Bằng chứng & bảo mật.');
  if (p.confidentialityStatus !== 'reviewed') out.push('Hoàn tất rà soát bảo mật.');
  if (p.contentBlocks.some(b => b.type === 'image' && b.content.src && !b.content.alt.trim())) out.push('Thêm mô tả (alt) cho mọi hình ảnh.');
  return out;
}

export function setStatus(id, status) {
  let out = null;
  store.commit(s => {
    const p = s.projects.find(x => x.id === id);
    if (!p) return;
    p.status = status;
    p.updatedAt = new Date().toISOString();
    if (status === 'published' && !p.publishedAt) p.publishedAt = p.updatedAt;
    out = p;
  }, 'projects');
  return out;
}

export function remove(id) {
  store.commit(s => {
    s.projects = s.projects.filter(p => p.id !== id);
    s.interactions = s.interactions.filter(x => x.targetId !== id);
    s.collections.forEach(c => { c.projectIds = c.projectIds.filter(x => x !== id); });
    delete s.viewCounts[id];
  }, 'projects');
}

export function duplicate(id) {
  const src = getById(id);
  if (!src || !isMine(src)) return null;
  const copy = { ...structuredClone(src), id: uid('p'), title: `${src.title} (bản sao)`, status: 'draft', publishedAt: null, createdAt: new Date().toISOString() };
  copy.contentBlocks = copy.contentBlocks.map(b => ({ ...b, id: uid('b') }));
  return save(copy);
}
