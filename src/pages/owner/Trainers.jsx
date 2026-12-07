import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useData } from '../../context/DataContext';
import { HOSTELS, hostelColor } from '../../data/constants';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';
import { ago } from './Activity';

/** Owner view of every trainer across the seven hostel gyms. */
export default function Trainers() {
  const { trainers, clients, progress, activity } = useData();
  const [h, setH] = useState(0), [q, setQ] = useState('');

  const rows = useMemo(() => trainers.map((t) => {
    const mine = Object.values(clients).filter((c) => c.trainer === t.name && c.hostel === t.hostel), ids = mine.map((c) => c.id);
    const ev = activity.filter((e) => e.role === 'trainer' && e.name === t.name && e.hostel === t.hostel);
    return { t, clients: mine.length, logs: progress.filter((p) => ids.includes(p.client)).length, login: Boolean(t.username), seen: ev.find((e) => e.type === 'login')?.at || 0 };
  }), [trainers, clients, progress, activity]);

  const shown = rows.filter(({ t }) => (!h || t.hostel === h) && (!q || (t.name + ' ' + t.spec + ' ' + t.time).toLowerCase().includes(q.toLowerCase())));
  const kpis = [
    ['coach', 'Trainers', trainers.length, 'across 7 hostel gyms'],
    ['check', 'Login ready', rows.filter((r) => r.login).length, 'have a username set'],
    ['users', 'Clients coached', rows.reduce((n, r) => n + r.clients, 0), 'assigned to a trainer'],
    ['spark', 'Seen this week', rows.filter((r) => r.seen > Date.now() - 7 * 864e5).length, 'logged in last 7 days'],
  ];

  return (
    <Page anim="trainers">
      <div className="pro-kpis">
        {kpis.map(([ic, l, v, s], i) => (
          <div key={l} className="pro-kpi" style={{ '--i': i }}><span className="pk-ic"><Icon name={ic} /></span><div><small>{l}</small><b>{v}</b><span>{s}</span></div></div>
        ))}
      </div>

      <div className="pro-tool">
        <div className="pro-pills">
          <button className={!h ? 'on' : ''} onClick={() => setH(0)}>All <span>{trainers.length}</span></button>
          {HOSTELS.map((i) => <button key={i} className={h === i ? 'on' : ''} style={{ '--c': hostelColor(i) }} onClick={() => setH(i)}><i />MH-{i} <span>{trainers.filter((t) => t.hostel === i).length}</span></button>)}
        </div>
        <label className="pro-search"><Icon name="search" /><input placeholder="Search trainers…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <Link className="b2" to="/app/activity"><Icon name="spark" />Activity log</Link>
        <Link className="b2 p" to={'/app/gym-editor' + (h ? '?hostel=' + h : '')}><Icon name="plus" />Add trainer</Link>
      </div>

      <div className="tr-grid">
        {shown.map(({ t, clients: n, logs, login, seen }, i) => (
          <article key={t.hostel + t.name} className="tr-card" style={{ '--c': hostelColor(t.hostel), '--i': i }}>
            <div className="tr-top">
              <span className="tr-av"><Avatar person={t} /></span>
              <div className="tr-id"><h3>{t.name}</h3><span>{t.spec || 'Trainer'}</span></div>
              <span className="tr-h">MH-{t.hostel}</span>
            </div>
            <div className="tr-meta">
              <span><Icon name="sun" />{t.time || 'Batch not set'}</span>
              <span className={'tr-login' + (login ? ' ok' : '')}><i />{login ? '@' + t.username : 'No login yet'}</span>
            </div>
            <p className="tr-about">{t.about || 'No description yet.'}</p>
            <div className="tr-stats">
              <div><b>{n}</b><span>clients</span></div>
              <div><b>{logs}</b><span>food logs</span></div>
              <div><b>{seen ? ago(seen) : '—'}</b><span>last login</span></div>
            </div>
            <div className="tr-acts">
              <Link to={'/app/gym-editor?hostel=' + t.hostel}><Icon name="edit" />Edit</Link>
              <Link to="/app/activity"><Icon name="spark" />Activity</Link>
              <Link to={'/app/clients?q=' + encodeURIComponent(t.name)}><Icon name="users" />Clients</Link>
            </div>
          </article>
        ))}
      </div>
      {!shown.length && <div className="act-empty big"><Icon name="coach" /><b>No trainers match</b><span>Try another hostel or clear the search.</span></div>}
    </Page>
  );
}
