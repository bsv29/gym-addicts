import { useEffect, useState } from 'react';
import { LogoMark } from './Logo';

/**
 * Cinematic intro (~5s). Timeline:
 *  0.0s  light streak sweeps across the dark screen, embers start rising
 *  0.3s  the plate spins in and draws itself into a G, shockwave rings burst out
 *  1.1s  the A draws, 1.55s the barbell slams in (flash + shake)
 *  2.0s  GYMADDICTS rises letter by letter, underline wipes in, shine sweeps across
 *  3.2s  tagline settles in
 *  4.4s  everything fades and the screen splits open to reveal the site
 * Click / tap / any key skips straight to the exit.
 */
const EXIT_AT = 4400;
const EXIT_LEN = 1000;
const WORD = [...'GYM'].map((c) => [c, false]).concat([...'ADDICTS'].map((c) => [c, true]));
const EMBERS = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  d: ((i * 0.53) % 3.2).toFixed(2),
  s: (2.6 + ((i * 7) % 5) * 0.45).toFixed(2),
  z: 2 + (i % 4),
}));

export default function Splash() {
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [phase, setPhase] = useState('in'); // in -> out -> gone

  useEffect(() => {
    if (phase === 'gone') return undefined;
    if (phase === 'out') {
      const t = setTimeout(() => setPhase('gone'), EXIT_LEN);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase('out'), reduced ? 1200 : EXIT_AT);
    const skip = () => setPhase('out');
    window.addEventListener('keydown', skip);
    return () => { clearTimeout(t); window.removeEventListener('keydown', skip); };
  }, [phase, reduced]);

  useEffect(() => {
    document.body.style.overflow = phase === 'gone' ? '' : 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [phase]);

  if (phase === 'gone') return null;
  return (
    <div id="splash" className={phase === 'out' ? 'out' : ''} onClick={() => setPhase('out')} aria-hidden="true">
      <div className="sp-panel sp-top" />
      <div className="sp-panel sp-bot" />
      <div className="sp-seam" />
      <div className="sp-fx">
        <div className="sp-glow" />
        <div className="sp-grid" />
        <div className="sp-embers">
          {EMBERS.map((e, i) => (
            <i key={i} style={{ '--x': e.x + '%', '--d': e.d + 's', '--s': e.s + 's', '--z': e.z + 'px' }} />
          ))}
        </div>
        <div className="sp-streak" />
      </div>

      <div className="sp-stage">
        <div className="sp-logo">
          <span className="sp-ring" />
          <span className="sp-ring r2" />
          <span className="sp-flash" />
          <LogoMark size={150} className="sp-mark" />
        </div>
        <div className="sp-wm">
          {WORD.map(([c, red], i) => (
            <span key={i} className={red ? 'ch red' : 'ch'} style={{ '--i': i }}>{c}</span>
          ))}
        </div>
        <div className="sp-line" />
        <div className="sp-tag">Seven hostels. One obsession.</div>
      </div>

      <div className="sp-load"><span /></div>
      <div className="sp-skip">Tap to skip</div>
    </div>
  );
}
