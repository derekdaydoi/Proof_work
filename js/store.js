// Persistence layer for Demo Mode: one versioned JSON document in localStorage.
// Only the visitor's own data lives here (their profile, projects, drafts, interactions).
// Repositories in js/repositories/ are the only modules that read or write it.
import { sanitizeState, SCHEMA_VERSION } from './utils/validate.js';

const KEY = 'proofwork:v1';
const listeners = new Set();
let state = null;
export let loadProblem = null;

export class StorageFullError extends Error {}

function fresh() {
  const now = new Date().toISOString();
  return {
    app: 'proofwork', schema: SCHEMA_VERSION,
    me: { id: 'me', username: 'me', displayName: 'Hồ sơ của bạn', headline: '', role: '', bio: '', location: '', avatar: '', discipline: '', industry: '', level: '', skills: [], links: [], createdAt: now, updatedAt: now },
    projects: [], interactions: [], collections: [], viewCounts: {}, prefs: { showDemo: true },
  };
}

export function load() {
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch { loadProblem = 'Trình duyệt đang chặn bộ nhớ cục bộ. Thay đổi sẽ mất khi đóng trang.'; }
  if (!raw) { state = fresh(); return state; }
  try {
    const res = sanitizeState(JSON.parse(raw), { strict: false });
    if (res.ok) { state = res.state; if (res.errors.length) loadProblem = `Đã bỏ qua ${res.errors.length} mục dữ liệu hỏng.`; }
    else throw new Error(res.errors.join('; '));
  } catch {
    try { localStorage.setItem(KEY + ':backup-' + Date.now(), raw); } catch { /* ignore */ }
    loadProblem = 'Dữ liệu cục bộ bị hỏng nên đã được sao lưu và khởi tạo lại.';
    state = fresh();
  }
  return state;
}

export const get = () => state;

export function commit(mutator, event = 'data') {
  const prev = JSON.stringify(state);
  mutator(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    state = JSON.parse(prev); // roll back so memory and storage stay in sync
    if (e && (e.name === 'QuotaExceededError' || e.code === 22)) throw new StorageFullError('Bộ nhớ trình duyệt đã đầy. Hãy dùng ảnh nhỏ hơn hoặc xóa bớt dự án.');
    throw e;
  }
  emit(event);
}

export function replaceAll(next) {
  const prev = state;
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { state = prev; throw new StorageFullError('Không đủ chỗ để lưu dữ liệu nhập.'); }
  emit('data');
}

export function resetAll() {
  state = fresh();
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  emit('data');
}

export function exportJson() {
  return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2);
}

export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit(e) { for (const fn of listeners) fn(e); }

// Keep tabs in sync.
window.addEventListener('storage', e => { if (e.key === KEY) { load(); emit('data'); } });
