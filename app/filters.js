// Filtering and sorting for the deal board. Pure functions over the deals
// array so the list view and the detail view always agree.

import { discountPct, savedAmount, verdictScore } from "./verdict.js";

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}

export function applyFilters(deals, query) {
  const q = (query.text || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (query.category !== "All" && deal.category !== query.category) return false;
    if (query.store !== "All" && deal.store !== query.store) return false;
    if (discountPct(deal) < query.minDiscount) return false;
    if (query.onlyNewLows && !deal.lowest) return false;
    if (q) {
      const hay = `${deal.title} ${deal.store} ${deal.category} ${deal.note}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function applySort(filtered, sort) {
  const list = [...filtered];
  if (sort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sort === "saved") list.sort((a, b) => savedAmount(b) - savedAmount(a));
  else if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => verdictScore(b) - verdictScore(a)); // "best" (default)
  return list;
}

// Same product at other stores, for the cross-store comparison on a deal
// page. Matches on a normalised title so "AirPods Pro 3" finds its twins.
export function sameProductElsewhere(deals, deal) {
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const key = norm(deal.title);
  return deals.filter((d) => d.id !== deal.id && norm(d.title) === key);
}

export function boardStats(deals) {
  const totalSaved = deals.reduce((sum, d) => sum + savedAmount(d), 0);
  const avgPct = deals.length
    ? Math.round(deals.reduce((sum, d) => sum + discountPct(d), 0) / deals.length)
    : 0;
  const best = [...deals].sort((a, b) => verdictScore(b) - verdictScore(a))[0];
  return { count: deals.length, totalSaved, avgPct, best };
}
