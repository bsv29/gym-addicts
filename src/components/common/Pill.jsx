export default function Pill({ color, children }) {
  return <span className="pill">{color && <i style={{ background: color }} />}{children}</span>;
}
