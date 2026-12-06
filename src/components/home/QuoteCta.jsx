import { Link } from 'react-router-dom';
const WORDS = 'The weight never gets lighter. You get'.split(' ');
const ECG = Array.from({ length: 6 }, (_, k) => `H${90 + k * 180}l10-10 10 20 14-58 16 80 12-32h18`).join('');
const Plate = ({ cls, fill }) => <svg className={'rl ' + cls} viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill={fill} /><circle cx="50" cy="50" r="34" fill="none" stroke="#0003" strokeWidth="5" /><circle cx="50" cy="50" r="9" fill="#04191d" /></svg>;

export default function QuoteCta() {
  return (
    <div className="band cta" id="quote">
      <div className="aur" aria-hidden="true" /><div className="grid2" aria-hidden="true" />
      <div className="ring" aria-hidden="true" /><div className="ring b" aria-hidden="true" />
      <svg className="ecgb" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d={'M0 60' + ECG + 'H1200'} fill="none" stroke="#ff5b3a" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg>
      <Plate cls="a" fill="#ff5b3a" /><Plate cls="b" fill="#ffcf5c" />
      <div className="wrap">
        <blockquote className="q rv">
          {WORDS.map((w, k) => <span key={k}><span className="w" style={{ '--k': k }}>{w}</span> </span>)}
          <span className="w st" style={{ '--k': WORDS.length }}>stronger.</span>
        </blockquote>
        <p className="qby rv">Gym-floor wisdom</p>
        <Link className="btn solid rv" to="/login">Get started</Link>
      </div>
    </div>
  );
}
