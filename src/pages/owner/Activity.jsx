import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useData } from '../../context/DataContext';
import { hostelColor } from '../../data/constants';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';

const DAY = 864e5;
const startOfDay = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
export function ago(t) {
  if (!t) return 'Never';
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return 'Just now';
  if (s < 3600) return Math.floor(s / 60) + ' min ago';
  if (s < 86400) return Math.floor(s / 3600) + ' h ago';
  if (s < 7 * 86400) return Math.floor(s / 86400) + ' d ago';
  return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}
const clock = (t) => new Date(t).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
const dayLabel = (t) => {
  const d = startOfDay(t), today = startOfDay(Date.now());
  if (d === today) return 'Today';
  if (d === today - DAY) return 'Yesterday';
  return new Date(t).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' });
};
const TYPE = {
  login: ['out', 'Login', 'in'], logout: ['out', 'Logout', 'off'], meal: ['food', 'Meal', 'meal'],
  client: ['users', 'Client', 'chg'], gym: ['edit', 'Gym', 'chg'], delete: ['trash', 'Removed', 'del'], view: ['grid', 'Page view', 'pv'],
};
const FILTERS = [['all', 'Everything'], ['login', 'Logins'], ['meal', 'Meals'], ['chg', 'Changes'], ['view', 'Pages opened']];

/** Audit trail rows as a CSV download (opens in Excel / Google Sheets). */
function exportCsv(rows, tab) {
  const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const lines = [['Date', 'Time', 'Name', 'Role', 'Hostel', 'Username', 'Type', 'Action'].join(',')]
    .concat(rows.map((e) => [new Date(e.at).toLocaleDateString(), new Date(e.at).toLocaleTimeString(), e.name, e.role, e.hostel ? 'MH-' + e.hostel : '', e.username || '', (TYPE[e.type] || [])[1] || e.type, e.action].map(esc).join(',')));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }));
  a.download = `gymaddicts-audit-${tab}s-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click(); URL.revokeObjectURL(a.href);
}

/** Owner-only audit trail: when each trainer and client logged in, which pages they opened and what they changed. */
export default function Activity() {
  const { activity, trainers, clients } = useData();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'clients' ? 'client' : 'trainer';
  const [pick, setPick] = useState(null), [kind, setKind] = useState('all'), [q, setQ] = useState('');

  const keyOf = (e) => (e.role === 'client' ? 'c:' + (e.clientId || e.username) : 't:' + e.hostel + ':' + e.name);
  const people = useMemo(() => {
    const base = tab === 'trainer'
      ? trainers.map((t) => ({ key: 't:' + t.hostel + ':' + t.name, name: t.name, hostel: t.hostel, photo: t.photo, sub: t.spec || 'Trainer' }))
      : Object.values(clients).map((c) => ({ key: 'c:' + c.id, alt: 'c:' + c.username, name: c.name, hostel: c.hostel, photo: c.photo, sub: '@' + c.username }));
    const mine = activity.filter((e) => e.role === tab);
    return base.map((p) => {
      const ev = mine.filter((e) => keyOf(e) === p.key || keyOf(e) === p.alt);
      const logins = ev.filter((e) => e.type === 'login');
      return { ...p, last: ev[0]?.at || 0, lastLogin: logins[0]?.at || 0, logins: logins.length, actions: ev.filter((e) => !['login', 'logout', 'view'].includes(e.type)).length };
    }).sort((a, b) => b.last - a.last || a.name.localeCompare(b.name));
  }, [tab, trainers, clients, activity]); // eslint-disable-line react-hooks/exhaustive-deps

  const picked = people.find((p) => p.key === pick);
  const feed = useMemo(() => activity.filter((e) => {
    if (e.role !== tab) return false;
    if (picked && keyOf(e) !== picked.key && keyOf(e) !== picked.alt) return false;
    if (kind === 'login' && !['login', 'logout'].includes(e.type)) return false;
    if (kind === 'meal' && e.type !== 'meal') return false;
    if (kind === 'chg' && !['client', 'gym', 'delete'].includes(e.type)) return false;
    if (kind === 'view' && e.type !== 'view') return false;
    return !q || (e.name + ' ' + e.action).toLowerCase().includes(q.toLowerCase());
  }), [activity, tab, picked, kind, q]); // eslint-disable-line react-hooks/exhaustive-deps

  const groups = [];
  for (const e of feed) { const l = dayLabel(e.at); if (!groups.length || groups[groups.length - 1][0] !== l) groups.push([l, []]); groups[groups.length - 1][1].push(e); }

  const today = startOfDay(Date.now());
  const ofTab = activity.filter((e) => e.role === tab);
  const kpis = [
    ['Logins today', ofTab.filter((e) => e.type === 'login' && e.at >= today).length],
    ['Active today', new Set(ofTab.filter((e) => e.at >= today).map(keyOf)).size + ' / ' + people.length],
    ['Actions this week', ofTab.filter((e) => !['login', 'logout', 'view'].includes(e.type) && e.at >= today - 6 * DAY).length],
    ['Never logged in', people.filter((p) => !p.lastLogin).length],
  ];
  const counts = { trainer: activity.filter((e) => e.role === 'trainer').length, client: activity.filter((e) => e.role === 'client').length };
  const switchTab = (t) => { setPick(null); setParams(t === 'client' ? { tab: 'clients' } : {}); };

  return (
    <Page anim="activity">
      <div className="act-head">
        <div>
          <h2>Audit trail</h2>
          <p>Every login, logout, page opened and change made, kept separately for trainers and clients. Only you can see this page.</p>
        </div>
        <div className="seg" role="tablist" data-on={tab}>
          <i className="seg-ind" />
          <button role="tab" aria-selected={tab === 'trainer'} className={tab === 'trainer' ? 'on' : ''} onClick={() => switchTab('trainer')}><Icon name="coach" />Trainers<span>{counts.trainer}</span></button>
          <button role="tab" aria-selected={tab === 'client'} className={tab === 'client' ? 'on' : ''} onClick={() => switchTab('client')}><Icon name="users" />Clients<span>{counts.client}</span></button>
        </div>
      </div>

      <div className="act-kpis" key={tab}>
        {kpis.map(([l, v], i) => <div key={l} style={{ '--i': i }}><span>{l}</span><b>{v}</b></div>)}
      </div>

      <div className="act-grid">
        <section className="act-people">
          <div className="act-ph"><b>{tab === 'trainer' ? 'Trainers' : 'Clients'}</b><span>{people.length}</span></div>
          <div className="act-plist">
            {people.map((p, i) => {
              const live = p.last && Date.now() - p.last < 15 * 60e3, todayOn = p.last >= today;
              return (
                <button key={p.key} className={'act-p' + (pick === p.key ? ' on' : '')} style={{ '--i': i, '--c': hostelColor(p.hostel) }} onClick={() => setPick(pick === p.key ? null : p.key)}>
                  <span className="act-av"><Avatar person={p} /><i className={live ? 'live' : todayOn ? 'today' : ''} /></span>
                  <span className="act-pm"><b>{p.name}</b><small>MH-{p.hostel} · {p.sub}</small></span>
                  <span className="act-ps"><b>{p.lastLogin ? ago(p.lastLogin) : 'Never'}</b><small>{p.logins} logins · {p.actions} actions</small></span>
                </button>
              );
            })}
            {!people.length && <p className="act-empty">No {tab === 'trainer' ? 'trainers' : 'clients'} yet.</p>}
          </div>
        </section>

        <section className="act-feed">
          <div className="act-ft">
            <div className="act-chips">{FILTERS.map(([k, l]) => <button key={k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{l}</button>)}</div>
            <label className="act-search"><Icon name="search" /><input placeholder="Search activity…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
            <button className="b2" onClick={() => exportCsv(feed, tab)} disabled={!feed.length}><Icon name="out" />Export CSV</button>
          </div>
          {picked && <div className="act-pick">Showing <b>{picked.name}</b> only <button onClick={() => setPick(null)}>Show everyone</button></div>}
          <div className="act-tl">
            {groups.map(([label, list]) => (
              <div key={label} className="act-day">
                <div className="act-dl">{label}<span>{list.length}</span></div>
                {list.map((e, i) => {
                  const [icon, tag, cls] = TYPE[e.type] || ['spark', 'Action', 'chg'];
                  return (
                    <div key={e.id} className={'act-e ' + cls} style={{ '--i': Math.min(i, 12) }}>
                      <span className="act-ic"><Icon name={icon} /></span>
                      <div className="act-et"><b>{e.name}</b> {e.action.charAt(0).toLowerCase() + e.action.slice(1)}<small>{e.hostel ? 'MH-' + e.hostel + ' · ' : ''}{tag}</small></div>
                      <time title={new Date(e.at).toLocaleString()}>{clock(e.at)}</time>
                    </div>
                  );
                })}
              </div>
            ))}
            {!groups.length && (
              <div className="act-empty big"><Icon name="spark" /><b>Nothing here yet</b>
                <span>{activity.length ? 'No activity matches these filters.' : 'Activity appears as soon as trainers and clients log in and use the app.'}</span></div>
            )}
          </div>
        </section>
      </div>
    </Page>
  );
}
