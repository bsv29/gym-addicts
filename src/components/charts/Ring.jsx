export default function Ring({ value, max, label, color }) {
  const p = max ? Math.min(1, value / max) : 0;
  return (
    <div className="ring2">
      <svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="48" fill="none" stroke="var(--soft)" strokeWidth="10" />
        <circle className="rp2" cx="55" cy="55" r="48" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDashoffset={(302 - 302 * p).toFixed(1)} /></svg>
      <b>{value}{max === 100 ? '%' : '/' + max}<small>{label}</small></b>
    </div>
  );
}
