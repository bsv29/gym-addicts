import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DEMO_ACCOUNTS } from '../../data/constants';
import Logo, { LogoMark } from '../../components/brand/Logo';

const WORDS = ['LIFT.', 'TRACK.', 'EAT RIGHT.', 'REPEAT.'];
const HOSTELS = ['MH-1', 'MH-2', 'MH-3', 'MH-4', 'MH-5', 'MH-6', 'MH-7'];
const ROLE_LABEL = { owner: 'Platform owner', trainer: 'Trainer', client: 'Client' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const Svg = ({ d, ...rest }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{d}</svg>
);
const I = {
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-7 8-7s8 3 8 7" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="3" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  eyeOff: <><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6A17 17 0 0 0 2 12s4 7 10 7a10 10 0 0 0 4.4-1" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>,
  back: <path d="M15 6l-6 6 6 6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  fire: <path d="M12 3c4 4 6 7 6 11a6 6 0 0 1-12 0c0-3 2-5 3-6 0 3 1 4 3 4 0-3-1-6 0-9z" />,
  dumb: <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" />,
  food: <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 6s1 4 3 4v8" />,
};

export default function LoginPage() {
  const { login, session } = useAuth();
  const nav = useNavigate();
  const [u, setU] = useState(''), [p, setP] = useState('');
  const [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false), [shake, setShake] = useState(0), [done, setDone] = useState(false);
  const root = useRef(null), typing = useRef(0), leaving = useRef(false);

  // Spotlight + parallax follow the pointer (written as CSS vars, one update per frame).
  useEffect(() => {
    const el = root.current; if (!el) return undefined;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', ((e.clientX - r.left) / r.width).toFixed(3));
        el.style.setProperty('--my', ((e.clientY - r.top) / r.height).toFixed(3));
      });
    };
    el.addEventListener('pointermove', move);
    return () => { el.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  if (session && !leaving.current) return <Navigate to="/app" replace />;

  const submit = async (e) => {
    e?.preventDefault();
    if (busy) return;
    setBusy(true); setErr(''); leaving.current = true;
    const [ok] = await Promise.all([login(u, p), sleep(650)]);
    if (ok) { setDone(true); await sleep(900); nav('/app'); return; }
    leaving.current = false; setBusy(false); setErr('Wrong username or password.'); setShake((n) => n + 1);
  };

  // Demo chips type the credentials in, character by character.
  const fill = async (acc) => {
    const id = ++typing.current;
    setErr(''); setU(''); setP('');
    for (let i = 1; i <= acc.username.length; i++) { await sleep(45); if (id !== typing.current) return; setU(acc.username.slice(0, i)); }
    for (let i = 1; i <= acc.password.length; i++) { await sleep(35); if (id !== typing.current) return; setP(acc.password.slice(0, i)); }
  };

  return (
    <main className={'lgn' + (done ? ' done' : '')} ref={root}>
      <div className="lg-bg" aria-hidden="true">
        <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
        <span className="lg-grid" /><span className="lg-spot" /><span className="lg-noise" />
      </div>

      <header className="lg-top">
        <Link to="/" className="lg-brand" aria-label="GymAddicts home"><Logo size={34} /></Link>
        <Link to="/" className="lg-home"><Svg d={I.back} /> Back to home</Link>
      </header>

      <section className="lg-hero" aria-hidden="true">
        <div className="lg-kinetic">
          <span className="pre">Your hostel gym.</span>
          <span className="rot">{WORDS.map((w, i) => <b key={w} style={{ '--i': i }}>{w}</b>)}</span>
        </div>

        <div className="lg-orbit">
          <span className="ring r1" /><span className="ring r2" /><span className="ring r3" />
          <span className="sat s1" /><span className="sat s2" /><span className="sat s3" />
          <div className="lg-core"><LogoMark size={170} animated /></div>

          <div className="fc fc1"><span className="ic red"><Svg d={I.fire} /></span><div><b>12-day streak</b><small>Don't break it today</small></div>
            <div className="bars">{[40, 65, 50, 80, 70, 95, 60].map((h, i) => <i key={i} style={{ '--h': h + '%', '--i': i }} />)}</div>
          </div>
          <div className="fc fc2"><span className="dot" /><div><b>MH-3 gym is open</b><small>5:30 – 9:00 AM · 18 inside</small></div></div>
          <div className="fc fc3"><span className="ic yel"><Svg d={I.dumb} /></span><div><b>Push day</b><small>6 exercises · 55 min</small></div></div>
          <div className="fc fc4"><span className="ic grn"><Svg d={I.food} /></span><div><b>142 g protein</b><small>of 160 g goal</small></div></div>
        </div>

        <div className="lg-marq"><div>{[...HOSTELS, ...HOSTELS, ...HOSTELS].map((h, i) => <span key={i}>{h}<i>✦</i></span>)}</div></div>
      </section>

      <section className="lg-panel">
        <div key={shake} className={'lg-card' + (shake ? ' shake' : '')}>
          <div className="lg-card-in">
            <span className="lg-chip">Members only</span>
            <h1 className="lg-title">Welcome <em>back</em></h1>
            <p className="lg-sub">Log in to see your workouts, diet and progress.</p>

            <form onSubmit={submit} noValidate>
              <label className={'fl' + (u ? ' has' : '')}>
                <Svg d={I.user} className="fi" />
                <input value={u} onChange={(e) => { typing.current++; setU(e.target.value); }} autoComplete="username" required placeholder=" " />
                <span>Username</span><i className="fl-bar" />
              </label>
              <label className={'fl' + (p ? ' has' : '')}>
                <Svg d={I.lock} className="fi" />
                <input type={show ? 'text' : 'password'} value={p} onChange={(e) => { typing.current++; setP(e.target.value); }} autoComplete="current-password" required placeholder=" " />
                <span>Password</span><i className="fl-bar" />
                <button type="button" className="eye" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}><Svg d={show ? I.eyeOff : I.eye} /></button>
              </label>

              <p className="lg-err" role="alert">{err}</p>

              <button className={'lg-btn' + (busy ? ' busy' : '')} disabled={busy || !u || !p}>
                <span className="t">{busy ? 'Checking' : 'Login'}</span>
                <span className="a">{busy ? <span className="spin" /> : <Svg d={I.arrow} />}</span>
              </button>
            </form>

            <div className="lg-demo">
              <span className="lbl">Try a demo account</span>
              <div className="chips">
                {Object.entries(DEMO_ACCOUNTS).map(([role, a]) => (
                  <button key={role} type="button" onClick={() => fill(a)}><b>{ROLE_LABEL[role] || role}</b><code>{a.username}</code></button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="lg-warp" aria-hidden="true"><LogoMark size={120} /></div>
    </main>
  );
}
