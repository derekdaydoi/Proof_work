// Assembles the read-only seed dataset (owner portfolio + clearly marked demo content).
// Seed records are never written to storage: they are loaded from code on every start,
// so updating the portfolio is a code change and can never overwrite a visitor's local work.
import { owner, ownerProjects } from './seed/owner.js';
import { demoUsers, demoProjects } from './seed/demo.js';

const normalise = (p) => ({
  rank: null, demo: false, demoStats: null, confidentialityStatus: 'reviewed', status: 'published',
  createdAt: p.publishedAt, updatedAt: p.publishedAt,
  ...p,
  seed: true,
  contentBlocks: p.blocks.map((b, i) => ({ id: `${p.id}_b${i}`, projectId: p.id, type: b.type, content: b.content, position: i })),
  blocks: undefined,
});

export const SEED_USERS = Object.freeze([owner, ...demoUsers].map(u => Object.freeze({ ...u, seed: true })));
export const SEED_PROJECTS = Object.freeze([...ownerProjects, ...demoProjects].map(normalise).map(p => { delete p.blocks; return Object.freeze(p); }));
export const OWNER_ID = owner.id;
