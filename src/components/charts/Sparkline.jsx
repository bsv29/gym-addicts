export default function Sparkline({ values, color }) {
  const max = Math.max(1, ...values), W = 96, H = 38;
  const d = values.map((v, i) => `${((i / (values.length - 1)) * W).toFixed(1)} ${(H - 4 - (v / max) * (H - 8)).toFixed(1)}`).join(' L');
  return <svg className="spk" viewBox={`0 0 ${W} ${H}`} aria-hidden="true"><path d={'M' + d} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
