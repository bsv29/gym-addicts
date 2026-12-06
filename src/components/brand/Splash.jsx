import { useEffect, useState } from 'react';
import { LogoMark } from './Logo';

/** Intro screen: the plate draws itself into a G, the A rises, the barbell slides in, then the name. */
export default function Splash() {
  const [gone, setGone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGone(true), 2300); return () => clearTimeout(t); }, []);
  if (gone) return null;
  return (
    <div id="splash" aria-hidden="true">
      <div>
        <LogoMark size={132} animated className="sl" />
        <div className="wm"><span>GYM<b>ADDICTS</b></span></div>
        <div className="tag">Seven hostels. One obsession.</div>
      </div>
    </div>
  );
}
