import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DEMO_ACCOUNTS } from '../../data/constants';
import { LogoMark } from '../../components/brand/Logo';

export default function LoginPage() {
  const { login, session } = useAuth();
  const nav = useNavigate();
  const [u, setU] = useState(''), [p, setP] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  if (session) return <Navigate to="/app" replace />;
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    const ok = await login(u, p); setBusy(false);
    if (ok) nav('/app'); else setErr('Wrong username or password.');
  };
  return (
    <main className="authw">
      <div className="side"><div>
        <h2>Your hostel gym, one tap away</h2>
        <p style={{ fontSize: 18, color: '#cfe9ea', margin: 0 }}>Timings, trainers, diet plans and daily progress for MH-1 to MH-7.</p>
        <div className="side-mark"><LogoMark size={180} animated /></div>
      </div></div>
      <div className="auth">
        <h2 style={{ fontSize: 40 }}>Welcome back</h2>
        <p className="muted" style={{ margin: '0 0 6px' }}>Log in with your username and password.</p>
        <form onSubmit={submit}>
          <label htmlFor="mU">Username</label><input id="mU" value={u} onChange={(e) => setU(e.target.value)} autoComplete="username" required />
          <label htmlFor="mP">Password</label><input id="mP" type="password" value={p} onChange={(e) => setP(e.target.value)} autoComplete="current-password" required />
          <button className="btn dark" style={{ width: '100%', marginTop: 18 }} disabled={busy}>{busy ? 'Checking…' : 'Login'}</button>
        </form>
        <p className="msg err">{err}</p>
        <div className="demo"><b>Demo accounts</b>
          {Object.entries(DEMO_ACCOUNTS).map(([role, a]) => <div key={role} style={{ textTransform: 'none' }}>{role === 'owner' ? 'Platform owner' : role[0].toUpperCase() + role.slice(1)}: <code>{a.username}</code> / <code>{a.password}</code></div>)}
        </div>
      </div>
    </main>
  );
}
