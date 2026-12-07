import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HOSTEL_COLORS } from '../../data/constants';
import CountUp from '../common/CountUp';

const LEFT = [[140, 'MH-1', 0], [112, 'MH-2', 1], [84, 'MH-3', 2], [56, 'MH-4', 3]];
const RIGHT = [[394, 'MH-5', 4], [422, 'MH-6', 5], [450, 'MH-7', 6], [478, 'YOU', 7]];
const ECG = 'M0 0H40l8-6 8 12 10-46 12 64 10-24 8 0H140l8-6 8 12 10-46 12 64 10-24 8 0H280M280 0H320l8-6 8 12 10-46 12 64 10-24 8 0H420l8-6 8 12 10-46 12 64 10-24 8 0H560l8-6 8 12 10-46 12 64 10-24 8 0H700l8-6 8 12 10-46 12 64 10-24 8 0H840';

function Plate({ x, label, idx, side }) {
  const you = label === 'YOU';
  const delay = 1.7 + (side === 'l' ? idx * 0.3 : (idx - 4) * 0.3 + 0.15);
  return (
    <g transform={`translate(${x} 206)`}>
      <g className={'ld ' + side} style={{ animationDelay: delay.toFixed(2) + 's' }}>
        <rect x="0" y="-82" width="26" height="164" rx="6" fill={you ? '#2fd6a6' : HOSTEL_COLORS[idx]} />
        <rect x="0" y="-82" width="7" height="164" rx="3" fill="#fff" opacity=".22" />
        <text transform="translate(17 0) rotate(-90)" textAnchor="middle" fontFamily="Anton" fontSize="13" fill={you ? '#15171c' : '#fff'}>{label}</text>
      </g>
    </g>
  );
}

/** Cover hero: the bar is loaded with all seven hostels and a YOU plate, then lifted in reps. */
export default function Hero({ trainerCount, equipmentCount }) {
  const [reps, setReps] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let iv; const t = setTimeout(() => { setReps(1); iv = setInterval(() => setReps((r) => r + 1), 2800); }, 4660);
    return () => { clearTimeout(t); clearInterval(iv); };
  }, []);
  return (
    <div className="band hero">
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h1>
          <span className="ln"><span>Seven hostels.</span></span>
          <span className="ln"><span>One place to <span className="rot"><b>train.</b><b>lift.</b><b>run.</b><b>grow.</b></span></span></span>
        </h1>
        <p>Every men's hostel gym at VIT-AP, MH-1 to MH-7, in one place: timings, equipment, trainers and diet guidance, kept current by the platform owner.</p>
        <div className="acts"><Link className="btn solid" to="/login">Login</Link><a className="btn" href="#gyms" onClick={(e) => { e.preventDefault(); document.getElementById('gyms')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore the gyms</a></div>
        <div className="stats">
          <div><b>7</b><span>Hostel gyms</span></div>
          <div><b><CountUp value={trainerCount} /></b><span>Trainers</span></div>
          <div><b><CountUp value={equipmentCount} /></b><span>Equipment items</span></div>
        </div>
      </div>
      <div className="fig" aria-label="Animation: seven hostel plates and a YOU plate load onto a barbell, which then lifts in reps over a heartbeat line">
        <svg viewBox="0 0 560 420" role="img">
          <defs>
            <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f5f5f7" /><stop offset="1" stopColor="#8d93a0" /></linearGradient>
            <radialGradient id="spot" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
            <clipPath id="ecgc"><rect x="20" y="300" width="520" height="90" /></clipPath>
          </defs>
          <ellipse cx="280" cy="200" rx="270" ry="210" fill="url(#spot)" />
          <g clipPath="url(#ecgc)"><g className="ecg" transform="translate(0 360)"><path d={ECG} fill="none" stroke="#5d63f5" strokeWidth="3" strokeLinejoin="round" /></g></g>
          <ellipse className="shadow" cx="280" cy="392" rx="240" ry="11" fill="#000" opacity=".3" />
          <text x="540" y="40" textAnchor="end" fontFamily="Barlow, sans-serif" fontWeight="700" fontSize="14" fill="#a9b0bd">REPS</text>
          <text x="540" y="86" textAnchor="end" fontFamily="Anton" fontSize="48" fill="#2fd6a6">{reps}</text>
          <text className="loadtx" x="20" y="40" fontFamily="Barlow, sans-serif" fontWeight="700" fontSize="14" fill="#a9b0bd">LOADING THE BAR…</text>
          <g className="lift">
            <rect x="16" y="200" width="528" height="12" rx="6" fill="url(#bar)" />
            <path d="M200 201v10M210 201v10M220 201v10M340 201v10M350 201v10M360 201v10" stroke="#7f8592" strokeWidth="1.2" opacity=".6" />
            {LEFT.map(([x, l, i]) => <Plate key={l} x={x} label={l} idx={i} side="l" />)}
            {RIGHT.map(([x, l, i]) => <Plate key={l} x={x} label={l} idx={i} side="r" />)}
            <rect x="168" y="190" width="12" height="32" rx="3" fill="#d9dbe2" /><rect x="380" y="190" width="12" height="32" rx="3" fill="#d9dbe2" />
          </g>
          <g fill="#fff">
            <circle className="dust" cx="160" cy="370" r="4" /><circle className="dust" cx="220" cy="378" r="3" style={{ animationDelay: '.9s' }} />
            <circle className="dust" cx="340" cy="372" r="5" style={{ animationDelay: '1.7s' }} /><circle className="dust" cx="400" cy="380" r="3" style={{ animationDelay: '2.4s' }} />
          </g>
        </svg>
      </div>
    </div>
  );
}
