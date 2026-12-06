import { useEffect, useState } from 'react';
/** Animates a number from 0 up to `value` with an ease-out curve. */
export default function CountUp({ value, duration = 900 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(value);
    let raf; const t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / duration); setN(Math.round(value * (1 - (1 - p) ** 3))); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return <>{n}</>;
}
