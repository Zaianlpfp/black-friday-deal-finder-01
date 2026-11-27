// Rendering for the deal finder: deal cards, the detail page, the stats
// bar and the filter controls. All product art is a small inline SVG icon
// drawn for the deal's category — the site's own art, never a store's
// image or brand mark.

import { SOURCES, CATEGORIES, STORES, CHECKED_DATE } from './deals.js';
import { dealSignal, storeUrl, formatPrice, applyFilters, averageDiscount, totalSaved, compareGroups, compareFor } from './filters.js';

const ICONS = {
  TVs: '<rect x="6" y="10" width="52" height="32" rx="4"/><line x1="22" y1="46" x2="42" y2="46"/><line x1="32" y1="42" x2="32" y2="46"/>',
  Laptops: '<rect x="10" y="12" width="44" height="28" rx="3"/><line x1="4" y1="44" x2="60" y2="44"/><line x1="8" y1="48" x2="56" y2="48"/>',
  Headphones: '<path d="M12 40v-8a20 20 0 0 1 40 0v8"/><rect x="8" y="36" width="10" height="16" rx="4"/><rect x="46" y="36" width="10" height="16" rx="4"/>',
  Phones: '<rect x="20" y="8" width="24" height="48" rx="5"/><line x1="28" y1="50" x2="36" y2="50"/>',
  Tablets: '<rect x="14" y="8" width="36" height="48" rx="5"/><circle cx="32" cy="49" r="2"/>',
  'Smart Home': '<path d="M10 32 32 12l22 20"/><path d="M16 30v22h32V30"/><rect x="28" y="38" width="8" height="14"/>',
  Gaming: '<rect x="8" y="20" width="48" height="24" rx="12"/><circle cx="22" cy="32" r="3"/><circle cx="42" cy="28" r="2"/><circle cx="46" cy="34" r="2"/>',
  Wearables: '<circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="9"/><line x1="32" y1="8" x2="32" y2="16"/><line x1="32" y1="48" x2="32" y2="56"/>',
  Kitchen: '<path d="M18 10h28l-4 34a6 6 0 0 1-6 5H28a6 6 0 0 1-6-5z"/><line x1="22" y1="10" x2="24" y2="4"/><line x1="42" y1="10" x2="40" y2="4"/>',
  Monitors: '<rect x="6" y="10" width="52" height="34" rx="4"/><line x1="32" y1="44" x2="32" y2="52"/><line x1="20" y1="52" x2="44" y2="52"/>',
  Home: '<rect x="10" y="24" width="30" height="16" rx="8"/><line x1="40" y1="32" x2="52" y2="20"/><circle cx="18" cy="44" r="4"/><circle cx="32" cy="44" r="4"/>',
  Storage: '<rect x="10" y="22" width="44" height="20" rx="4"/><circle cx="20" cy="32" r="3"/><line x1="30" y1="32" x2="46" y2="32"/>',
  Cameras: '<rect x="8" y="20" width="48" height="28" rx="5"/><circle cx="32" cy="34" r="9"/><circle cx="32" cy="34" r="4"/><rect x="24" y="14" width="16" height="6" rx="2"/>',
  Accessories: '<rect x="18" y="14" width="28" height="36" rx="6"/><line x1="26" y1="26" x2="38" y2="26"/><line x1="26" y1="34" x2="38" y2="34"/>',
};

export function iconFor(category) {
  const inner = ICONS[category] || ICONS.Accessories;
  return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function cardHtml(d, groups) {
  const sig = dealSignal(d.pct);
  const src = SOURCES[d.source];
  const others = groups ? compareFor(d, groups) : [];
  let compareLine = '';
  if (others.length) {
    const all = [d, ...others].slice().sort((a, b) => a.sale - b.sale);
    const best = all[0];
    compareLine =
      '<div class="compare">Also at ' + others.map((o) => esc(o.store) + ' ' + formatPrice(o.sale)).join(' &middot; ') +
      '. Cheapest: <strong>' + esc(best.store) + ' ' + formatPrice(best.sale) + '</strong>.</div>';
  }
  return (
    '<article class="card" data-id="' + d.id + '">' +
    '<div class="card-top"><span class="card-icon">' + iconFor(d.category) + '</span>' +
    '<span class="store-badge store-' + d.store.replace(/\s/g, '') + '">' + esc(d.store) + '</span></div>' +
    '<h3 class="card-name"><a href="#/deal/' + d.id + '">' + esc(d.name) + '</a></h3>' +
    '<div class="card-cat">' + esc(d.category) + '</div>' +
    '<div class="price-row"><span class="sale">' + formatPrice(d.sale) + '</span>' +
    '<span class="usual">' + formatPrice(d.usual) + '</span>' +
    '<span class="pct">-' + d.pct + '%</span></div>' +
    '<div class="save-line">You save ' + formatPrice(d.saved) + '</div>' +
    compareLine +
    '<div class="signal signal-' + sig.tone + '">' + sig.label + '</div>' +
    '<div class="why">' + sig.why + '</div>' +
    '<a class="cta" href="' + storeUrl(d.store, d.name) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' &rarr;</a>' +
    '<div class="src-line">Price read: ' + esc(src.name) + ' &middot; ' + esc(src.readAt) + '</div>' +
    '</article>'
  );
}

export function detailHtml(d, groups) {
  const sig = dealSignal(d.pct);
  const src = SOURCES[d.source];
  const others = groups ? compareFor(d, groups) : [];
  let compareBlock = '';
  if (others.length) {
    const rows = [d, ...others].slice().sort((a, b) => a.sale - b.sale);
    compareBlock =
      '<div class="compare-box"><h3>Same product at other stores</h3>' +
      '<table class="compare-table"><thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Off</th><th>You save</th><th></th></tr></thead><tbody>' +
      rows.map((r) =>
        '<tr' + (r.id === d.id ? ' class="this-row"' : '') + '>' +
        '<td>' + esc(r.store) + (r.id === d.id ? ' (this deal)' : '') + '</td>' +
        '<td><strong>' + formatPrice(r.sale) + '</strong></td>' +
        '<td>' + formatPrice(r.usual) + '</td><td>-' + r.pct + '%</td>' +
        '<td>' + formatPrice(r.saved) + '</td>' +
        '<td><a href="' + storeUrl(r.store, r.name) + '" target="_blank" rel="noopener">View &rarr;</a></td></tr>'
      ).join('') +
      '</tbody></table>' +
      '<p class="compare-note">Cheapest: <strong>' + esc(rows[0].store) + ' ' + formatPrice(rows[0].sale) + '</strong>. ' +
      'Prices were read from the same roundups on ' + esc(CHECKED_DATE) + '; the store page is the final word.</p></div>';
  }
  return (
    '<div class="detail">' +
    '<a class="back" href="#/">&larr; All deals</a>' +
    '<div class="detail-grid">' +
    '<div class="detail-icon">' + iconFor(d.category) + '</div>' +
    '<div class="detail-main">' +
    '<span class="store-badge store-' + d.store.replace(/\s/g, '') + '">' + esc(d.store) + '</span> ' +
    '<span class="card-cat">' + esc(d.category) + '</span>' +
    '<h2>' + esc(d.name) + '</h2>' +
    '<div class="price-row big"><span class="sale">' + formatPrice(d.sale) + '</span>' +
    '<span class="usual">' + formatPrice(d.usual) + '</span>' +
    '<span class="pct">-' + d.pct + '%</span></div>' +
    '<div class="save-line big">You save ' + formatPrice(d.saved) + ' off the usual price of ' + formatPrice(d.usual) + '.</div>' +
    '<div class="signal signal-' + sig.tone + '">' + sig.label + '</div>' +
    '<p class="why big">' + sig.why + ' The discount is the one the source below listed for this product on ' + esc(CHECKED_DATE) + '.</p>' +
    '<a class="cta big" href="' + storeUrl(d.store, d.name) + '" target="_blank" rel="noopener">View this deal at ' + esc(d.store) + ' &rarr;</a>' +
    compareBlock +
    '<div class="verify-box"><h3>How this price was checked</h3>' +
    '<p>Sale price ' + formatPrice(d.sale) + ' and usual price ' + formatPrice(d.usual) + ' were read from <a href="' + src.url + '" target="_blank" rel="noopener">' + esc(src.article) + '</a> (' + esc(src.name) + ') on ' + esc(src.readAt) + '. The store link above opens a search for this exact product at ' + esc(d.store) + '.</p></div>' +
    '</div></div></div>'
  );
}

export function statsHtml(deals) {
  const strong = deals.filter((d) => d.pct >= 40).length;
  return (
    '<div class="stat"><strong>' + deals.length + '</strong><span>verified deals</span></div>' +
    '<div class="stat"><strong>' + STORES.length + '</strong><span>stores</span></div>' +
    '<div class="stat"><strong>' + averageDiscount(deals) + '%</strong><span>average discount</span></div>' +
    '<div class="stat"><strong>' + strong + '</strong><span>40% off or more</span></div>' +
    '<div class="stat"><strong>$' + totalSaved(deals).toLocaleString('en-US') + '</strong><span>total savings</span></div>'
  );
}

export function categoryPills(active) {
  const all = ['All', ...CATEGORIES];
  return all.map((c) => '<button class="pill' + (c === active ? ' active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>').join('');
}

export function storeOptions(active) {
  return ['All', ...STORES].map((s) => '<option value="' + esc(s) + '"' + (s === active ? ' selected' : '') + '>' + esc(s) + '</option>').join('');
}

export function renderList(root, deals, filters, total) {
  const shown = applyFilters(deals, filters);
  const groups = compareGroups(deals);
  root.innerHTML =
    '<div class="stats">' + statsHtml(deals) + '</div>' +
    '<div class="controls">' +
    '<input id="q" type="search" placeholder="Search ' + total + ' deals — try &quot;airpods&quot; or &quot;tv&quot;" value="' + esc(filters.query) + '" aria-label="Search deals">' +
    '<select id="store" aria-label="Filter by store">' + storeOptions(filters.store) + '</select>' +
    '<select id="discount" aria-label="Filter by discount">' +
    '<option value="0"' + (filters.discount === 0 ? ' selected' : '') + '>Any discount</option>' +
    '<option value="25"' + (filters.discount === 25 ? ' selected' : '') + '>25% off or more</option>' +
    '<option value="40"' + (filters.discount === 40 ? ' selected' : '') + '>40% off or more</option>' +
    '<option value="50"' + (filters.discount === 50 ? ' selected' : '') + '>50% off or more</option>' +
    '</select>' +
    '<select id="sort" aria-label="Sort deals">' +
    '<option value="discount"' + (filters.sort === 'discount' ? ' selected' : '') + '>Best deals first (biggest % off)</option>' +
    '<option value="saved"' + (filters.sort === 'saved' ? ' selected' : '') + '>Biggest savings ($ off)</option>' +
    '<option value="price-low"' + (filters.sort === 'price-low' ? ' selected' : '') + '>Lowest price</option>' +
    '<option value="price-high"' + (filters.sort === 'price-high' ? ' selected' : '') + '>Highest price</option>' +
    '<option value="name"' + (filters.sort === 'name' ? ' selected' : '') + '>Name A–Z</option>' +
    '</select></div>' +
    '<div class="pills">' + categoryPills(filters.category) + '</div>' +
    '<p class="count" id="count">Showing <strong>' + shown.length + '</strong> of ' + total + ' deals &middot; prices checked ' + esc(CHECKED_DATE) + '</p>' +
    (shown.length
      ? '<div class="grid">' + shown.map((d) => cardHtml(d, groups)).join('') + '</div>'
      : '<div class="empty"><h2>No deals match those filters.</h2><p>Try a different search word, or clear the category, store and discount filters.</p><button id="clear">Clear all filters</button></div>');
}

export function renderDetail(root, deal, deals) {
  root.innerHTML = deal ? detailHtml(deal, compareGroups(deals || [])) : '<div class="empty"><h2>Deal not found.</h2><p><a href="#/">Back to all deals</a></p></div>';
}

export function sourcesHtml() {
  return SOURCES.map((s) => '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + esc(s.article) + '</a> — ' + esc(s.name) + ', read ' + esc(s.readAt) + '.</li>').join('');
}
