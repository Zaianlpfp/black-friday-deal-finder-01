// Search, filter, sort and deal-signal logic for the deal finder.
// Pure functions over the deal rows in deals.js: no DOM here, so the
// rules stay testable on their own.

import { DEALS } from './deals.js';

// A deal row becomes an object the views can render.
export function toDeal(row, index) {
  const [name, store, category, sale, usual, source] = row;
  const saved = Math.round((usual - sale) * 100) / 100;
  const pct = Math.round(((usual - sale) / usual) * 100);
  return { id: 'd' + String(index + 1).padStart(2, '0'), name, store, category, sale, usual, source, saved, pct };
}

export function allDeals() {
  return DEALS.map((row, i) => toDeal(row, i));
}

// Honest deal signal, derived only from the discount the source listed.
// No price-history claim is made anywhere: the evidence line on each card
// says exactly how the signal was earned.
export function dealSignal(pct) {
  if (pct >= 50) return { label: 'STRONG DEAL', tone: 'strong', why: 'Half price or more off the usual price.' };
  if (pct >= 40) return { label: 'STRONG DEAL', tone: 'strong', why: '40% or more off the usual price.' };
  if (pct >= 25) return { label: 'GOOD DEAL', tone: 'good', why: 'A quarter or more off the usual price.' };
  if (pct >= 15) return { label: 'MODEST DEAL', tone: 'modest', why: 'A real cut, but under a quarter off.' };
  return { label: 'ROUTINE SALE', tone: 'routine', why: 'Only a small cut versus the usual price.' };
}

// Store link: the store's own search page for this exact product name.
// No product URL is invented; the link opens the store and shows the product.
export function storeUrl(store, name) {
  const q = encodeURIComponent(name);
  if (store === 'Amazon') return 'https://www.amazon.com/s?k=' + q;
  if (store === 'Walmart') return 'https://www.walmart.com/search?q=' + q;
  if (store === 'Best Buy') return 'https://www.bestbuy.com/site/searchpage.jsp?st=' + q;
  if (store === 'Target') return 'https://www.target.com/s?searchTerm=' + q;
  return '#';
}

export function formatPrice(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

// The current filter state. `discount` is a minimum percent-off.
export function defaultFilters() {
  return { query: '', category: 'All', store: 'All', discount: 0, sort: 'discount' };
}

export function applyFilters(deals, f) {
  const q = f.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (f.category !== 'All' && d.category !== f.category) return false;
    if (f.store !== 'All' && d.store !== f.store) return false;
    if (d.pct < f.discount) return false;
    if (q && !(d.name + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (f.sort === 'discount') out = out.slice().sort((a, b) => b.pct - a.pct || b.saved - a.saved);
  if (f.sort === 'saved') out = out.slice().sort((a, b) => b.saved - a.saved);
  if (f.sort === 'price-low') out = out.slice().sort((a, b) => a.sale - b.sale);
  if (f.sort === 'price-high') out = out.slice().sort((a, b) => b.sale - a.sale);
  if (f.sort === 'name') out = out.slice().sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

export function averageDiscount(deals) {
  if (!deals.length) return 0;
  return Math.round(deals.reduce((s, d) => s + d.pct, 0) / deals.length);
}

export function totalSaved(deals) {
  return Math.round(deals.reduce((s, d) => s + d.saved, 0));
}
