/** parts: [label, value, colour][] */
export default function Donut({ parts, caption = 'clients' }) {
  const total = parts.reduce((a, p) => a + p[1], 0), C = 2 * Math.PI * 48;
  let off = 0;
  return (
    <div className="dn">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="48" fill="none" stroke="var(--soft)" strokeWidth="16" />
        {parts.filter((p) => p[1]).map((p) => {
          const len = (p[1] / (total || 1)) * C;
          const el = <circle key={p[0]} className="sg" cx="60" cy="60" r="48" fill="none" stroke={p[2]} strokeWidth="16" strokeDasharray={`${len.toFixed(2)} ${C.toFixed(2)}`} strokeDashoffset={(-off).toFixed(2)} transform="rotate(-90 60 60)" />;
          off += len; return el;
        })}
        <text x="60" y="58" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="22" fill="currentColor">{total}</text>
        <text x="60" y="76" textAnchor="middle" fontFamily="Inter" fontSize="10" fill="var(--mute)">{caption}</text>
      </svg>
      <div className="lg">{parts.map((p) => <div key={p[0]}><i style={{ background: p[2] }} />{p[0]}<b>{p[1]}</b></div>)}</div>
    </div>
  );
}
