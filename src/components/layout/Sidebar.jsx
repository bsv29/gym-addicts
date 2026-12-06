import { Link, NavLink } from 'react-router-dom';
import { NAV } from '../../app/navigation';
import { useAuth } from '../../context/AuthContext';
import Icon from '../common/Icon';
import Avatar from '../common/Avatar';
import Logo from '../brand/Logo';

export default function Sidebar({ onNavigate }) {
  const { session, me, roleLabel, logout } = useAuth();
  return (
    <aside id="side" aria-label="App navigation">
      <Link className="sb-logo" to="/app" onClick={onNavigate}><Logo size={34} /></Link>
      <div id="sbNav">
        {NAV[session.role].map((x) => x.length === 1
          ? <div className="sb-h" key={x[0]}>{x[0]}</div>
          : <NavLink key={x[0]} to={x[0]} end={x[0] === '/app'} onClick={onNavigate} className={({ isActive }) => 'sb-i' + (isActive ? ' on' : '')}><Icon name={x[2]} />{x[1]}</NavLink>)}
      </div>
      <div className="sb-me">
        <Avatar person={me} /><div><b>{me.name}</b><span>{roleLabel}</span></div>
        <button onClick={logout} aria-label="Logout" title="Logout"><Icon name="out" /></button>
      </div>
    </aside>
  );
}
