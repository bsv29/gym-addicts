import { useEffect } from 'react';
/** Adds the `in` class to every `.rv` element inside `ref` when it scrolls into view. */
export function useReveal(ref, deps = []) {
  useEffect(() => {
    const root = ref.current; if (!root) return;
    const els = [...root.querySelectorAll('.rv:not(.in)')];
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el, k) => { el.style.transitionDelay = (k % 4) * 90 + 'ms'; io.observe(el); });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
