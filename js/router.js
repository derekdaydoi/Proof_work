// Hash router: works on GitHub Pages under any sub-path, supports deep links, refresh and back/forward.
const routes = [];
let onRoute = () => {};

export function route(pattern, view) {
  const keys = [];
  const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }) + '/?$');
  routes.push({ re, keys, view });
}

export function parse(hash = location.hash) {
  const raw = hash.replace(/^#/, '') || '/explore';
  const [path, qs = ''] = raw.split('?');
  const query = Object.fromEntries(new URLSearchParams(qs));
  for (const r of routes) {
    const m = path.match(r.re);
    if (m) return { view: r.view, path, query, params: Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])])) };
  }
  return { view: null, path, query, params: {} };
}

export function start(handler) {
  onRoute = handler;
  window.addEventListener('hashchange', () => onRoute(parse()));
  onRoute(parse());
}

export function go(path) {
  if (location.hash === '#' + path) onRoute(parse());
  else location.hash = path;
}

/** Update the query string of the current route without re-rendering (filters, search). */
export function replaceQuery(query) {
  const { path } = parse();
  const qs = new URLSearchParams(Object.entries(query).filter(([, v]) => v !== '' && v != null)).toString();
  history.replaceState(history.state, '', '#' + path + (qs ? '?' + qs : ''));
}

export const current = () => parse();
