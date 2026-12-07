import type { PtSlab, PtState } from './professionalTax';

// Professional tax for one employee from their monthly gross salary.

const lookup = (slabs: PtSlab[], amount: number) => slabs.find((slab) => slab.upTo === null || amount <= slab.upTo)?.tax ?? 0;

export function professionalTax(state: PtState, monthlyGross: number, woman = false) {
  const slabs = woman && state.womenSlabs?.length ? state.womenSlabs : state.slabs;
  if (!state.levies || !slabs.length) return { periodTax: 0, annual: 0, monthly: 0, periodLabel: 'month' as const };
  if (state.basis === 'half-yearly') {
    const periodTax = lookup(slabs, monthlyGross * 6);
    const annual = Math.min(periodTax * 2, state.annualMax || Infinity);
    return { periodTax, annual, monthly: Math.round(annual / 12), periodLabel: 'half-year' as const };
  }
  if (state.basis === 'annual') {
    const annual = Math.min(lookup(slabs, monthlyGross * 12), state.annualMax || Infinity);
    return { periodTax: annual, annual, monthly: Math.round(annual / 12), periodLabel: 'year' as const };
  }
  const periodTax = lookup(slabs, monthlyGross);
  const topTax = Math.max(...slabs.map((slab) => slab.tax));
  // The special month (e.g. ₹300 in February) applies to the top slab only.
  const annualRaw = state.specialMonth && periodTax === topTax && periodTax > 0 ? periodTax * 11 + state.specialMonth.tax : periodTax * 12;
  const annual = Math.min(annualRaw, state.annualMax || Infinity);
  return { periodTax, annual, monthly: periodTax, periodLabel: 'month' as const };
}

/** "₹10,001 – ₹15,000" style label for a slab row. */
export function slabRange(slabs: PtSlab[], index: number) {
  const from = index === 0 ? 0 : (slabs[index - 1].upTo ?? 0) + 1;
  const upTo = slabs[index].upTo;
  const inr = (value: number) => '₹' + value.toLocaleString('en-IN');
  if (upTo === null) return `Above ${inr(from - 1)}`;
  return index === 0 ? `Up to ${inr(upTo)}` : `${inr(from)} – ${inr(upTo)}`;
}
