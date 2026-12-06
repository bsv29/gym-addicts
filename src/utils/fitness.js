// Body metrics, budget tiers and plan text helpers.
export const bmiValue = (c) => (c.weight && c.height ? c.weight / (c.height / 100) ** 2 : 0);
export const bmiText = (c) => (bmiValue(c) ? bmiValue(c).toFixed(1) : '—');
export const bmiLabel = (b) => (!b ? '—' : b < 18.5 ? 'Underweight' : b < 25 ? 'Healthy' : b < 30 ? 'Overweight' : 'Obese');
export const bmiPosition = (b) => (b ? Math.max(0, Math.min(100, ((b - 15) / 20) * 100)) : 0);
export const budgetTier = (b) => (b < 1500 ? 'Basic' : b < 3500 ? 'Standard' : 'Premium');

/** Splits "Label: value" lines into [label, value] pairs. */
export const splitLines = (text) => (text || '').split('\n').map((x) => x.trim()).filter(Boolean)
  .map((l) => { const k = l.indexOf(':'); return k > 0 && k < 24 ? [l.slice(0, k).trim(), l.slice(k + 1).trim()] : ['Note', l]; });

export const compliance = (logs) => (logs.length ? Math.round((logs.filter((p) => p.ate).length / logs.length) * 100) : 0);
