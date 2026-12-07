import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../hooks/useNotifications';
import { storage } from '../../services/storage';
import { pageTitle } from '../../app/navigation';
import Icon from '../common/Icon';
import Avatar from '../common/Avatar';

export default function Topbar({ onMenu }) {
  const { session, me, roleLabel, logout } = useAuth();
  const { toggle } = useTheme();
  const notes = useNotifications();
  const loc = useLocation(), nav = useNavigate(), [params] = useSearchParams();
  const [open, setOpen] = useState(null), [seen, setSeen] = useState(() => storage.get('seen', []));
  const wrap = useRef(null);
  useEffect(() => {
    const close = (e) => { if (!wrap.current?.contains(e.target)) setOpen(null); };
    const esc = (e) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('click', close); addEventListener('keydown', esc);
    return () => { document.removeEventListener('click', close); removeEventListener('keydown', esc); };
  }, []);
  const unread = notes.filter((n) => !seen.includes(n.k)).length;
  const openNotes = () => {
    setOpen(open === 'n' ? null : 'n');
    const next = [...new Set([...seen, ...notes.map((n) => n.k)])].slice(-200);
    setTimeout(() => { setSeen(next); storage.set('seen', next); }, 1200);
  };
  const area = session.role === 'owner' ? 'Owner workspace' : session.role === 'trainer' ? `Coach workspace · MH-${session.hostel}` : 'Member area';
  const title = pageTitle(loc.pathname, session.role);
  return (
    <header id="top" ref={wrap}>
      <button className="ib" id="hamb" aria-label="Open menu" onClick={onMenu}><Icon name="menu" /></button>
      <div className="tt"><small>{area} / {title}</small><b>{title}</b></div>
      {session.role !== 'client' && (
        <label className="srch"><Icon name="search" />
          <input placeholder="Search clients…" aria-label="Search clients" value={params.get('q') || ''} onChange={(e) => nav('/app/clients' + (e.target.value ? '?q=' + encodeURIComponent(e.target.value) : ''), { replace: loc.pathname === '/app/clients' })} />
        </label>
      )}
      {session.role === 'owner' && <button className={'ib' + (loc.pathname.startsWith('/app/activity') ? ' on' : '')} aria-label="Audit trail" title="Audit trail: who logged in and what they did" onClick={() => nav('/app/activity')}><Icon name="spark" /></button>}
      <button className="ib" aria-label="Toggle dark theme" onClick={toggle}><Icon name="moon" /></button>
      <div className="wrapd">
        <button className="ib" aria-label="Notifications" aria-expanded={open === 'n'} onClick={openNotes}><Icon name="bell" />{unread > 0 && <span className="badge">{unread}</span>}</button>
        {open === 'n' && <div className="dd"><div className="nh"><b>Notifications</b><span className="small muted">{notes.length}</span></div>
          {notes.map((n) => <div key={n.k} className={'ni' + (seen.includes(n.k) ? '' : ' un')}><i /><div><b>{n.t}</b><span>{n.s}</span></div></div>)}</div>}
      </div>
      <div className="wrapd">
        <button className="pb" aria-label="Profile" aria-expanded={open === 'p'} onClick={() => setOpen(open === 'p' ? null : 'p')}><Avatar person={me} /><div><b>{me.name}</b><span>{roleLabel}</span></div></button>
        {open === 'p' && <div className="dd">
          <div className="pp"><Avatar person={me} /><b>{me.name}</b><div className="small muted">{roleLabel}{me.username ? ' · @' + me.username : ''}</div></div>
          <button className="pr" onClick={() => { setOpen(null); nav(session.role === 'trainer' ? '/app/profile' : '/app'); }}>My profile</button>
          {session.role === 'owner' && <button className="pr" onClick={() => { setOpen(null); nav('/app/activity'); }}>Audit trail</button>}
          <button className="pr" onClick={toggle}>Dark theme <span className="sw" /></button>
          <button className="pr" style={{ color: 'var(--pri)' }} onClick={logout}>Logout</button>
        </div>}
      </div>
    </header>
  );
}
