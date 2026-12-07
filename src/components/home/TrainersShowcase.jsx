import { useEffect, useRef } from 'react';
import { useData } from '../../context/DataContext';
import { hostelColor } from '../../data/constants';
import Avatar from '../common/Avatar';
import CountUp from '../common/CountUp';
import JoinForm from './JoinForm';

function TrainerCard({ t, hidden }) {
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(800px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateY(-6px)`;
  };
  return (
    <article className="tc" aria-hidden={hidden || undefined} onPointerMove={onMove} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}>
      <div className="tci">
        <span className="hb" style={{ background: hostelColor(t.hostel) }}>MH-{t.hostel}</span>
        <div className="tav"><Avatar person={t} />
          <svg className="orb" viewBox="0 0 112 112" aria-hidden="true"><circle cx="56" cy="56" r="54" fill="none" stroke="#2fd6a6" strokeWidth="2" strokeDasharray="5 9" strokeLinecap="round" /><circle cx="56" cy="2" r="4" fill="#5d63f5" /></svg>
        </div>
        <h3>{t.name}</h3><div className="sp">{t.spec}</div><span className="bt">{t.time}</span>
        <p>{t.about || `Coaches members at the MH-${t.hostel} gym.`}</p>
      </div>
    </article>
  );
}

/** Auto-scrolling trainer carousel (pauses on hover/touch) plus the "join the team" panel. */
export default function TrainersShowcase() {
  const { trainers } = useData();
  const track = useRef(null), state = useRef({ auto: true, pos: 0, hold: 0 });
  const dup = trainers.length > 3;
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const step = () => {
      const el = track.current, s = state.current;
      if (el && s.auto && el.scrollWidth > el.clientWidth) { s.pos += 0.5; const half = el.scrollWidth / 2; if (dup && s.pos >= half) s.pos -= half; el.scrollLeft = s.pos; }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [dup]);
  const pause = () => { state.current.auto = false; clearTimeout(state.current.hold); };
  const resume = (ms) => { clearTimeout(state.current.hold); state.current.hold = setTimeout(() => { state.current.pos = track.current?.scrollLeft || 0; state.current.auto = true; }, ms); };
  const nudge = (dx) => { pause(); track.current?.scrollBy({ left: dx, behavior: 'smooth' }); resume(2500); };
  const specs = new Set(trainers.map((t) => t.spec.toLowerCase()).filter(Boolean)).size;
  return (
    <div className="band" id="trainers"><div className="wrap">
      <div className="trh">
        <div><p className="kick rv">The trainers</p><h2 className="rv">Coaches who run the floor</h2>
          <p className="lede rv">Our trainers plan programmes, run the morning and evening batches, correct form and get first-timers lifting with confidence.</p></div>
        <div className="trst rv"><div><b><CountUp value={trainers.length} /></b><span>Trainers</span></div><div><b><CountUp value={specs} /></b><span>Specialities</span></div><div><b>7</b><span>Hostel gyms</span></div></div>
      </div>
      <div className="arw"><button onClick={() => nudge(-310)} aria-label="Previous trainers">←</button><button onClick={() => nudge(310)} aria-label="Next trainers">→</button></div>
      <div className="trs" ref={track} onPointerEnter={pause} onPointerLeave={() => resume(400)} onTouchStart={pause} onTouchEnd={() => resume(3000)} onFocus={pause} onBlur={() => resume(400)}>
        {trainers.map((t) => <TrainerCard key={t.hostel + t.name} t={t} />)}
        {dup && trainers.map((t) => <TrainerCard key={'d' + t.hostel + t.name} t={t} hidden />)}
      </div>
      <JoinForm />
    </div></div>
  );
}
