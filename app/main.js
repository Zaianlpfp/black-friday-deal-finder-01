// Bootstrap for the deal finder: wires the search box, the store,
// discount and sort controls, the category pills and the hash router
// (#/ for the list, #/deal/<id> for one deal) to the renderers.

import { allDeals, defaultFilters } from './filters.js';
import { renderList, renderDetail, sourcesHtml } from './render.js';

const deals = allDeals();
const filters = defaultFilters();
const root = document.getElementById('app');
document.getElementById('sources').innerHTML = sourcesHtml();

function show() {
  const hash = window.location.hash || '#/';
  // A hash query such as #/?discount=50 presets the filters (used by the
  // screenshots, so a filtered view is reproducible from its URL alone).
  const qmark = hash.indexOf('?');
  if (qmark !== -1) {
    // A shared/filter link states the whole filter set: start from the
    // defaults, then apply only what the link names.
    Object.assign(filters, defaultFilters());
    const params = new URLSearchParams(hash.slice(qmark + 1).split('#')[0]);
    if (params.get('discount')) filters.discount = Number(params.get('discount'));
    if (params.get('store')) filters.store = params.get('store');
    if (params.get('category')) filters.category = params.get('category');
    if (params.get('q')) filters.query = params.get('q');
    if (params.get('sort') && ['discount', 'saved', 'price-low', 'price-high', 'name'].includes(params.get('sort'))) filters.sort = params.get('sort');
  }
  if (hash.startsWith('#/deal/')) {
    const id = hash.slice('#/deal/'.length);
    renderDetail(root, deals.find((d) => d.id === id), deals);
    window.scrollTo(0, 0);
    return;
  }
  renderList(root, deals, filters, deals.length);
  wire();
}

function wire() {
  const q = document.getElementById('q');
  if (q) {
    q.addEventListener('input', () => {
      filters.query = q.value;
      refreshGridOnly();
    });
  }
  const store = document.getElementById('store');
  if (store) store.addEventListener('change', () => { filters.store = store.value; show(); });
  const discount = document.getElementById('discount');
  if (discount) discount.addEventListener('change', () => { filters.discount = Number(discount.value); show(); });
  const sort = document.getElementById('sort');
  if (sort) sort.addEventListener('change', () => { filters.sort = sort.value; show(); });
  root.querySelectorAll('.pill').forEach((pill) => {
    pill.addEventListener('click', () => { filters.category = pill.dataset.cat; show(); });
  });
  const clear = document.getElementById('clear');
  if (clear) {
    clear.addEventListener('click', () => {
      Object.assign(filters, defaultFilters());
      show();
    });
  }
}

// Typing in the search box re-renders the grid without rebuilding the
// controls, so focus stays in the box while results update live.
function refreshGridOnly() {
  const keep = document.activeElement === document.getElementById('q');
  const pos = qCaret();
  show();
  const box = document.getElementById('q');
  if (box && keep) {
    box.focus();
    box.setSelectionRange(pos, pos);
  }
}

function qCaret() {
  const box = document.getElementById('q');
  return box ? box.selectionStart : 0;
}

window.addEventListener('hashchange', show);
show();
