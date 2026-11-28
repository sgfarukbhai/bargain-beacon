// Rendering: turns deals into HTML. No network, no images — every card is
// text and numbers from data.js, so the board works fully offline.

import { discountPct, savedAmount, verdictFor } from "./verdict.js";
import { sameProductElsewhere } from "./filters.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toUTCString().slice(0, 22) + " UTC";
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const v = verdictFor(deal);
  return `
  <article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="verdict v${v.level}">${esc(v.label)}</span>
    </div>
    <h3><a href="#/deal/${esc(deal.id)}">${esc(deal.title)}</a></h3>
    <p class="cat">${esc(deal.category)}</p>
    <p class="prices"><span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="pct">−${pct}%</span></p>
    <p class="save">You save ${money(savedAmount(deal))}</p>
    <p class="why">${esc(v.reason)}</p>
    <p class="meta">Checked ${esc(checkedLabel(deal.checked))} · ${esc(deal.source)}</p>
    <a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
  </article>`;
}

export function dealDetail(deal, allDeals) {
  const pct = discountPct(deal);
  const v = verdictFor(deal);
  const others = sameProductElsewhere(allDeals, deal);
  const compare = others.length
    ? `<section class="compare"><h2>Same product, other stores</h2>
      <table><thead><tr><th>Store</th><th>Price</th><th>Was</th><th>Off</th><th></th></tr></thead><tbody>
      ${[deal, ...others]
        .sort((a, b) => a.price - b.price)
        .map(
          (d) => `<tr${d.id === deal.id ? ' class="here"' : ""}><td>${esc(d.store)}</td><td>${money(d.price)}</td><td>${money(d.was)}</td><td>−${discountPct(d)}%</td><td>${d.id === deal.id ? "this deal" : `<a href="#/deal/${esc(d.id)}">view</a>`}</td></tr>`,
        )
        .join("")}
      </tbody></table>
      <p class="compare-note">Cheapest first. Prices checked the same day; confirm at checkout — Black Friday prices move fast.</p></section>`
    : `<section class="compare"><h2>Same product, other stores</h2>
      <p class="compare-note">No other store on this board lists this exact product today — this is the only price we verified for it.</p></section>`;
  return `
  <p class="back"><a href="#/">← All deals</a></p>
  <article class="detail">
    <div class="card-top"><span class="store">${esc(deal.store)}</span><span class="verdict v${v.level}">${esc(v.label)}</span></div>
    <h2>${esc(deal.title)}</h2>
    <p class="cat">${esc(deal.category)} · ${esc(deal.store)}</p>
    <p class="prices big"><span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span><span class="pct">−${pct}%</span></p>
    <p class="save">You save ${money(savedAmount(deal))}</p>
    <h3>Is it really a deal?</h3>
    <p>${esc(v.reason)}</p>
    <p>${esc(deal.note)}</p>
    <p class="meta">Price checked ${esc(checkedLabel(deal.checked))}. Source: ${esc(deal.source)}.<br>
    Prices can change or sell out — always confirm the price at the store before you pay.</p>
    <a class="buy big" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
  </article>
  ${compare}`;
}

export function emptyState() {
  return `<p class="empty">No deals match those filters. Loosen the discount, pick another store, or clear the search.</p>`;
}
