// Short constructors for seed content blocks. Output matches the ProjectBlock shape:
// { type, content } (id and position are assigned when the seed is loaded).
import { parseTree, parseTable, parsePairs } from '../utils/blocktext.js';

export const H = (text, section) => ({ type: 'heading', content: { text, section: section || '' } });
export const SUB = text => ({ type: 'heading', content: { text, level: 3 } });
export const P = text => ({ type: 'paragraph', content: { text } });
export const L = (items, ordered = false) => ({ type: 'list', content: { items, ordered } });
export const M = (...items) => ({ type: 'metric', content: { items: items.map(([value, label, basis = 'simulated', note = '']) => ({ value, label, basis, note })) } });
export const IMG = (src, alt, caption = '') => ({ type: 'image', content: { src, alt, caption } });
export const Q = (text, cite = '') => ({ type: 'quote', content: { text, cite } });
export const T = (caption, text) => ({ type: 'table', content: { caption, ...parseTable(text) } });
export const PR = text => ({ type: 'process', content: { steps: parsePairs(text) } });
export const TL = text => ({ type: 'timeline', content: { items: parsePairs(text, 3) } });
export const TREE = (caption, text) => ({ type: 'tree', content: { caption, root: parseTree(text) } });
export const CODE = (lang, code, caption = '', notes = []) => ({ type: 'code', content: { lang, code: code.trim(), caption, notes } });
// A hypothesis table row set: [hypothesis, test, verdict, finding]
export const HYP = rows => ({ type: 'hypotheses', content: { rows: rows.map(([claim, test, verdict, finding]) => ({ claim, test, verdict, finding })) } });
export const LINK = (url, title, description = '') => ({ type: 'link', content: { url, title, description } });
export const DOC = (title, url, note = '') => ({ type: 'document', content: { title, url, note } });
export const HR = () => ({ type: 'divider', content: {} });
