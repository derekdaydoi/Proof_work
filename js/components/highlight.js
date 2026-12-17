// Tiny syntax highlighter for SQL, DAX and Power Query M. Returns DOM nodes built with
// textContent only, so code is never parsed as HTML.
import { h } from '../utils/dom.js';

const SQL_KW = new Set(`select from where group by order having join left right inner outer full cross on as and or not in is null
case when then else end with over partition row_number lag lead sum count avg min max distinct union all insert into values update set
delete create table drop if exists primary key foreign references constraint check default index include go use declare cast convert
try_convert between like top exec persisted nullif isnull coalesce datediff dateadd datefromparts eomonth sqrt for json path
without_array_wrapper include_nulls`.split(/\s+/));
const DAX_KW = new Set('var return in if switch true false not && ||'.split(' '));
const M_KW = new Set('let in each if then else null type true false and or not'.split(' '));

const RULES = [
  ['c', /^(--[^\n]*|\/\/[^\n]*|\/\*[\s\S]*?\*\/)/],
  ['s', /^('(?:[^']|'')*'|N'(?:[^']|'')*'|"(?:[^"]|"")*")/],
  ['r', /^(\[[^\]\n]*\])/],
  ['n', /^(\d+(?:\.\d+)?(?:e\d+)?)\b/i],
  ['w', /^([A-Za-z_#@][\w.#@]*)/],
  ['x', /^([\s\S])/],
];

export function highlight(code, lang = '') {
  const l = lang.toLowerCase();
  const kw = l.includes('dax') ? DAX_KW : l === 'm' || l.includes('power query') ? M_KW : SQL_KW;
  const out = [];
  let plain = '';
  const flush = () => { if (plain) { out.push(plain); plain = ''; } };
  let rest = code;
  while (rest.length) {
    for (const [kind, re] of RULES) {
      const m = rest.match(re);
      if (!m) continue;
      const t = m[1];
      rest = rest.slice(t.length);
      let cls = null;
      if (kind === 'c') cls = 'tk-c';
      else if (kind === 's') cls = 'tk-s';
      else if (kind === 'r') cls = 'tk-r';
      else if (kind === 'n') cls = 'tk-n';
      else if (kind === 'w') {
        if (kw.has(t.toLowerCase())) cls = 'tk-k';
        else if (/^\s*\(/.test(rest) && t === t.toUpperCase() && /[A-Z]/.test(t)) cls = 'tk-f';
      }
      if (cls) { flush(); out.push(h('span', { class: cls }, t)); } else plain += t;
      break;
    }
  }
  flush();
  return out;
}
