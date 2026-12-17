import * as store from '../store.js';
import { SEED_USERS } from '../seed-data.js';
import { fold } from '../utils/format.js';
import { label } from '../taxonomy.js';

export const me = () => store.get().me;

export function getUser(id) {
  if (id === 'me') return store.get().me;
  return SEED_USERS.find(u => u.id === id) || null;
}
export function byUsername(username) {
  if (username === 'me') return store.get().me;
  return SEED_USERS.find(u => u.username === username) || null;
}

export function updateMe(patch) {
  store.commit(s => { s.me = { ...s.me, ...patch, id: 'me', username: 'me', updatedAt: new Date().toISOString() }; }, 'me');
}

/** People shown in discovery. The local profile appears once it has a published project. */
export function listPeople() {
  const s = store.get();
  const list = SEED_USERS.filter(u => !u.demo || s.prefs.showDemo);
  if (s.projects.some(p => p.status === 'published')) list.push(s.me);
  return list;
}

export function queryPeople({ q = '', discipline = '', industry = '', skill = '', location = '' } = {}, projectCount) {
  const terms = fold(q).split(/\s+/).filter(Boolean);
  return listPeople().filter(u =>
    (!discipline || u.discipline === discipline) && (!industry || u.industry === industry) &&
    (!skill || (u.skills || []).includes(skill)) && (!location || u.location === location) &&
    (!terms.length || (h => terms.every(t => h.includes(t)))(fold([u.displayName, u.headline, u.role, label('DISCIPLINES', u.discipline), ...(u.skills || [])].join(' ')))))
    // Not a ranking of people: owner first (this is their portfolio), then alphabetical.
    .sort((a, b) => (a.demo === b.demo ? 0 : a.demo ? 1 : -1) || a.displayName.localeCompare(b.displayName, 'vi'));
}

export function peopleFacets() {
  const list = listPeople();
  const skills = new Set(); const locations = new Set(); const industries = new Set();
  for (const u of list) { (u.skills || []).forEach(s => skills.add(s)); if (u.location) locations.add(u.location); if (u.industry) industries.add(u.industry); }
  return { skills: [...skills].sort((a, b) => a.localeCompare(b, 'vi')), locations: [...locations].sort((a, b) => a.localeCompare(b, 'vi')), industries };
}
