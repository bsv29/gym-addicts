import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Logo from '../brand/Logo';
import { useAuth } from '../../context/AuthContext';

/** Public top bar. Section links show only on the cover page; other public pages get just Home / Dashboard. */
export default function Navbar() {
  const { session } = useAuth();
  const nav = useNavigate(), loc = useLocation();
  const [shadow, setShadow] = useState(false);
  useEffect(() => { const f = () => setShadow(scrollY > 10); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  const goSection = (id) => (e) => {
    e.preventDefault();
    if (loc.pathname !== '/') nav('/', { state: { scrollTo: id } });
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <nav id="nav" className={shadow ? 'sh' : ''}>
      <Link className="logo" to="/" aria-label="GymAddicts home"><Logo size={36} /></Link>
      {loc.pathname === '/' ? (
        <>
          <a className="lk" href="#about" onClick={goSection('about')}>About</a>
          <a className="lk" href="#gyms" onClick={goSection('gyms')}>Gyms</a>
          <a className="lk" href="#trainers" onClick={goSection('trainers')}>Trainers</a>
          <Link className="lk" to="/hostels">Hostels</Link>
          <Link className="lk" to={session ? '/app' : '/login'}>{session ? 'Dashboard' : 'Login'}</Link>
        </>
      ) : (
        <>
          <Link className="lk" to="/">Home</Link>
          {session && <Link className="lk" to="/app">Dashboard</Link>}
        </>
      )}
    </nav>
  );
}
