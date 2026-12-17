// Saves, appreciations, follows, local view counts and personal collections.
import * as store from '../store.js';
import { uid } from '../utils/format.js';

export const has = (type, targetId) => store.get().interactions.some(x => x.type === type && x.targetId === targetId);
export const localCount = (type, targetId) => store.get().interactions.filter(x => x.type === type && x.targetId === targetId).length;

export function toggle(type, targetId) {
  let on = false;
  store.commit(s => {
    const i = s.interactions.findIndex(x => x.type === type && x.targetId === targetId);
    if (i >= 0) { s.interactions.splice(i, 1); on = false; if (type === 'save') s.collections.forEach(c => { c.projectIds = c.projectIds.filter(id => id !== targetId); }); }
    else { s.interactions.push({ id: uid('i'), userId: 'me', targetId, type, createdAt: new Date().toISOString() }); on = true; }
  }, 'interactions');
  return on;
}

/** Count a view once per browser session per project. */
export function recordView(projectId) {
  const k = 'pw-viewed:' + projectId;
  try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch { /* ignore */ }
  try { store.commit(s => { s.viewCounts[projectId] = (s.viewCounts[projectId] || 0) + 1; }, 'views'); } catch { /* non-critical */ }
}

export function savedIds() {
  return store.get().interactions.filter(x => x.type === 'save').sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)).map(x => x.targetId);
}

// ---- Collections ----
export const collections = () => store.get().collections;

export function createCollection(name) {
  const c = { id: uid('c'), userId: 'me', name: name.trim().slice(0, 60), projectIds: [] };
  store.commit(s => { s.collections.push(c); }, 'collections');
  return c;
}
export function renameCollection(id, name) {
  store.commit(s => { const c = s.collections.find(x => x.id === id); if (c) c.name = name.trim().slice(0, 60); }, 'collections');
}
export function deleteCollection(id) {
  store.commit(s => { s.collections = s.collections.filter(c => c.id !== id); }, 'collections');
}
export function setMembership(projectId, collectionIds) {
  store.commit(s => {
    for (const c of s.collections) {
      const inIt = c.projectIds.includes(projectId), want = collectionIds.includes(c.id);
      if (want && !inIt) c.projectIds.push(projectId);
      if (!want && inIt) c.projectIds = c.projectIds.filter(x => x !== projectId);
    }
    // Adding to a collection implies saving.
    if (collectionIds.length && !s.interactions.some(x => x.type === 'save' && x.targetId === projectId))
      s.interactions.push({ id: uid('i'), userId: 'me', targetId: projectId, type: 'save', createdAt: new Date().toISOString() });
  }, 'collections');
}
