// Read-only portfolio data, loaded from code. Nothing is stored in the browser.
import { owner, ownerProjects } from './seed/owner.js';

const normalise = p => {
  const { blocks, ...rest } = p;
  return Object.freeze({
    ...rest,
    contentBlocks: blocks.map((b, i) => ({ id: `${p.id}_b${i}`, type: b.type, content: b.content, position: i })),
  });
};

export const OWNER = Object.freeze(owner);
export const PROJECTS = Object.freeze(ownerProjects.map(normalise).sort((a, b) => a.rank - b.rank));
export const getBySlug = slug => PROJECTS.find(p => p.slug === slug) || null;
export const indexOf = p => PROJECTS.indexOf(p);
export const projectHref = p => `#/projects/${encodeURIComponent(p.slug)}`;
