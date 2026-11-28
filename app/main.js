// Bargain Beacon — the board itself: state, hash routing, search and
// filters. Static data only; nothing is fetched, so it works offline.

import { deals, CHECKED_AT } from "./data.js";
import { uniqueValues, applyFilters, applySort, boardStats } from "./filters.js";
import { dealCard, dealDetail, emptyState, checkedLabel, money } from "./render.js";

const state = {
  text: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  onlyNewLows: false,
  sort: "best",
};

const $ = (id) => document.getElementById(id);

function optionList(values, current) {
  return values.map((v) => `<option${v === current ? " selected" : ""}>${v}</option>`).join("");
}

function buildControls() {
  const cats = uniqueValues(deals, "category");
  const stores = uniqueValues(deals, "store");
  $("category").innerHTML = optionList(["All", ...cats], state.category);
  $("store").innerHTML = optionList(["All", ...stores], state.store);
}

function statsLine() {
  const s = boardStats(deals);
  $("stats").innerHTML =
    `<strong>${s.count} verified deals</strong> · average discount ${s.avgPct}% · ` +
    `<strong>${money(s.totalSaved)}</strong> total savings if you bought one of each · ` +
    `best cut: ${s.best.title} at ${s.best.store}, ${money(s.best.price)} (was ${money(s.best.was)})`;
  $("checked-line").textContent =
    `Every price checked ${checkedLabel(CHECKED_AT)} and read at the store or in a deals source that names the store. See Sources below.`;
}

function renderList() {
  const found = applySort(applyFilters(deals, state), state.sort);
  $("count").textContent = found.length === deals.length
    ? `${found.length} deals`
    : `${found.length} of ${deals.length} deals`;
  $("results").innerHTML = found.length ? found.map(dealCard).join("") : emptyState();
  $("detail").innerHTML = "";
  $("results").hidden = false;
}

function renderDetail(id) {
  const deal = deals.find((d) => d.id === id);
  if (!deal) {
    location.hash = "#/";
    return;
  }
  $("count").textContent = "";
  $("results").innerHTML = "";
  $("results").hidden = true;
  $("detail").innerHTML = dealDetail(deal, deals);
  window.scrollTo(0, 0);
}

function route() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/deal/")) renderDetail(decodeURIComponent(hash.slice(7)));
  else renderList();
}

function wireEvents() {
  $("search").addEventListener("input", (e) => { state.text = e.target.value; renderList(); });
  $("category").addEventListener("change", (e) => { state.category = e.target.value; renderList(); });
  $("store").addEventListener("change", (e) => { state.store = e.target.value; renderList(); });
  $("discount").addEventListener("change", (e) => { state.minDiscount = Number(e.target.value); renderList(); });
  $("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderList(); });
  $("newlows").addEventListener("change", (e) => { state.onlyNewLows = e.target.checked; renderList(); });
  $("clear").addEventListener("click", () => {
    Object.assign(state, { text: "", category: "All", store: "All", minDiscount: 0, onlyNewLows: false, sort: "best" });
    $("search").value = "";
    $("category").value = "All";
    $("store").value = "All";
    $("discount").value = "0";
    $("sort").value = "best";
    $("newlows").checked = false;
    renderList();
  });
  window.addEventListener("hashchange", route);
}

buildControls();
statsLine();
wireEvents();
route();
