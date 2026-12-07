import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { pageTitle } from '../../app/navigation';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

/** Logged-in shell: floating sidebar, sticky top bar, animated page area. */
export default function AppLayout() {
  const { session } = useAuth();
  const { logActivity } = useData();
  const loc = useLocation();
  const [menu, setMenu] = useState(false);
  useEffect(() => { document.body.classList.add('app'); return () => document.body.classList.remove('app'); }, []);
  useEffect(() => { document.body.classList.toggle('sbo', menu); }, [menu]);
  useEffect(() => { setMenu(false); scrollTo(0, 0); }, [loc.pathname]);
  // Audit trail: record which pages trainers and clients open.
  useEffect(() => {
    if (session && session.role !== 'owner') logActivity({ type: 'view', action: 'Opened ' + pageTitle(loc.pathname, session.role) });
  }, [loc.pathname, session?.role]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!session) return <Navigate to="/login" replace />;
  return (
    <>
      <Sidebar onNavigate={() => setMenu(false)} />
      <div id="scrim" onClick={() => setMenu(false)} />
      <Topbar onMenu={() => setMenu(true)} />
      <main className="view on" id="v-dash"><div className="band"><div className="wrap"><Outlet /></div></div></main>
    </>
  );
}

/** Wrap each page so its own entrance animation runs when it mounts. */
export function Page({ anim, children }) {
  return <div className={'pg a-' + anim}>{children}</div>;
}
