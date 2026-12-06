/** Vertical bar chart. bars: { label, value, color }[] */
export default function VBars({ bars }) {
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <div className="vbars">
      {bars.map((b, i) => (
        <div className="vbar" key={b.label + i}>
          <i style={{ height: `${Math.max(4, (b.value / max) * 100)}%`, background: b.color, animationDelay: `${0.2 + i * 0.07}s` }}><b>{b.value}</b></i>
          <span>{b.label}</span>
        </div>
      ))}
    </div>
  );
}
