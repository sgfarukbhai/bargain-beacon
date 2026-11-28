// Verdicts: the honest "is it really a deal?" signal for each deal.
// Computed only from the two prices the source printed — never invented.
// pct = discount off the usual price. A big cut on a product whose price
// the source called the lowest yet earns NEW LOW; a small cut stays honest.

export function discountPct(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.max(0, Math.round((deal.was - deal.price) * 100) / 100);
}

// Returns { label, level, reason } — level 0 (weakest) to 3 (strongest).
export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (deal.lowest) {
    return {
      label: "NEW LOW",
      level: 3,
      reason: `Lowest price yet — ${pct}% off list, and the source calls it the best price so far.`,
    };
  }
  if (pct >= 50) {
    return {
      label: "STRONG DEAL",
      level: 3,
      reason: `Half price or better (${pct}% off list) — a genuine deep cut, not a token markdown.`,
    };
  }
  if (pct >= 30) {
    return {
      label: "GOOD DEAL",
      level: 2,
      reason: `${pct}% off list — a solid saving on a current product.`,
    };
  }
  if (pct >= 15) {
    return {
      label: "FAIR DEAL",
      level: 1,
      reason: `${pct}% off list — worth it if you already wanted it, not a reason to buy alone.`,
    };
  }
  return {
    label: "SMALL CUT",
    level: 0,
    reason: `Only ${pct}% off list — a small markdown; buy it for the product, not the discount.`,
  };
}

export function verdictScore(deal) {
  // Sort key: verdict strength first, then discount, then dollars saved.
  return verdictFor(deal).level * 1000 + discountPct(deal) * 10 + Math.min(99, Math.floor(savedAmount(deal)));
}
