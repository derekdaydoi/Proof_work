// Plain-text formats for structured blocks. Used by the seed content and by the composer,
// so authors type simple text instead of filling nested forms.

// Tree: one node per line, two spaces of indent per level, optional "| note".
//   Lợi nhuận | 17,1 tỷ
//     Thu lãi phí
//     Tổn thất ròng
export function parseTree(text) {
  const lines = String(text ?? '').split('\n').map(l => l.replace(/\t/g, '  ')).filter(l => l.trim());
  if (!lines.length) return null;
  const root = { label: '', note: '', children: [] };
  const stack = [{ node: root, indent: -1 }];
  for (const line of lines) {
    const indent = line.match(/^ */)[0].length;
    const [label, ...rest] = line.trim().replace(/^[-*]\s*/, '').split('|');
    const node = { label: label.trim().slice(0, 200), note: rest.join('|').trim().slice(0, 200), children: [] };
    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) stack.pop();
    stack[stack.length - 1].node.children.push(node);
    stack.push({ node, indent });
  }
  return root.children.length === 1 ? root.children[0] : { label: 'Gốc', note: '', children: root.children };
}
export function treeToText(node, depth = 0) {
  if (!node) return '';
  const line = '  '.repeat(depth) + node.label + (node.note ? ' | ' + node.note : '');
  return [line, ...(node.children || []).map(c => treeToText(c, depth + 1))].join('\n');
}

// Table: first line is the header, cells separated by "|".
export function parseTable(text) {
  const rows = String(text ?? '').split('\n').filter(l => l.trim()).map(l => l.split('|').map(c => c.trim().slice(0, 400)));
  if (!rows.length) return { columns: [], rows: [] };
  const width = Math.max(...rows.map(r => r.length));
  const pad = r => [...r, ...Array(width - r.length).fill('')];
  return { columns: pad(rows[0]).slice(0, 8), rows: rows.slice(1, 61).map(r => pad(r).slice(0, 8)) };
}
export const tableToText = t => [t.columns, ...t.rows].map(r => r.join(' | ')).join('\n');

// Steps / timeline: "Title | detail" per line (timeline: "When | Title | detail").
export function parsePairs(text, n = 2) {
  return String(text ?? '').split('\n').filter(l => l.trim()).slice(0, 30).map(l => {
    const parts = l.split('|').map(s => s.trim().slice(0, 300));
    return n === 3 ? { when: parts[0] || '', title: parts[1] || '', text: parts.slice(2).join(' | ') } : { title: parts[0] || '', text: parts.slice(1).join(' | ') };
  });
}
export const pairsToText = (items, n = 2) => items.map(i => (n === 3 ? [i.when, i.title, i.text] : [i.title, i.text]).join(' | ').replace(/( \| )+$/, '')).join('\n');

export const parseLines = text => String(text ?? '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 40).map(s => s.slice(0, 600));
