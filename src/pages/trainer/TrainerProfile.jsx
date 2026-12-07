import { Link } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useAuth, useScopedClients } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { DAYS, GOALS, GOAL_COLORS, hostelColor } from '../../data/constants';
import { compliance } from '../../utils/fitness';
import { last7Days } from '../../utils/date';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';
import VBars from '../../components/charts/VBars';
import { ago } from '../owner/Activity';

/** A trainer's own profile: identity, numbers, their clients, this week's logging and their recent activity. */
export default function TrainerProfile() {
  const { session, me } = useAuth();
  const { progress, activity } = useData();
  const L = useScopedClients(), ids = L.map((c) => c.id);
  const logs = progress.filter((p) => ids.includes(p.client));
  const d7 = last7Days(), week = logs.filter((p) => d7.includes(p.date));
  const mine = activity.filter((e) => e.role === 'trainer' && e.name === me.name && e.hostel === session.hostel);
  const lastLogin = mine.find((e) => e.type === 'login')?.at;
  const c = hostelColor(session.hostel);

  const stats = [
    ['users', 'Clients', L.length],
    ['cam', 'Meals logged', week.length, 'this week'],
    ['check', 'Compliance', compliance(week) + '%', 'meals eaten'],
    ['spark', 'Last login', lastLogin ? ago(lastLogin) : 'Now'],
  ];
  const details = [
    ['dumb', 'Speciality', me.spec || '—'], ['sun', 'Batch', me.time || '—'], ['home', 'Hostel', 'MH-' + session.hostel],
    ['me', 'Username', '@' + me.username], ['bell', 'Contact', me.contact || '—'],
  ];

  return (
    <Page anim="profile">
      <section className="tp-hero" style={{ '--c': c }}>
        <div className="tp-id">
          <span className="tp-av"><Avatar person={me} /></span>
          <div>
            <div className="tp-tags"><span>MH-{session.hostel}</span><span>Trainer</span></div>
            <h2>{me.name}</h2>
            <p>{[me.spec, me.time].filter(Boolean).join(' · ') || 'Trainer'}</p>
          </div>
        </div>
        <div className="tp-stats">
          {stats.map(([ic, l, v, s], i) => (
            <div key={l} style={{ '--i': i }}><Icon name={ic} /><span>{l}</span><b>{v}</b>{s && <small>{s}</small>}</div>
          ))}
        </div>
      </section>

      <div className="tp-grid">
        <section className="hp-card tp-about">
          <h3><Icon name="me" />About</h3>
          <p className="tp-bio">{me.about || 'No description yet.'}</p>
          <dl className="tp-dl">
            {details.map(([ic, k, v]) => <div key={k}><dt><Icon name={ic} />{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="tp-note"><Icon name="edit" />Profile changes are made by the platform owner.</div>
        </section>

        <section className="hp-card tp-clients">
          <h3><Icon name="users" />My clients<em>{L.length}</em><Link className="tp-add" to="/app/new-client"><Icon name="plus" />New client</Link></h3>
          {L.length ? (
            <div className="tp-list">
              {L.map((cl, i) => {
                const cw = week.filter((p) => p.client === cl.id), pct = compliance(cw);
                return (
                  <Link key={cl.id} to={'/app/clients/' + cl.id} className="tp-row" style={{ '--i': i }}>
                    <Avatar person={cl} />
                    <div className="tp-rn"><b>{cl.name}</b><small>@{cl.username} · {cl.timings}</small></div>
                    <span className="tp-goal" style={{ '--g': GOAL_COLORS[cl.goal] }}>{GOALS[cl.goal] || cl.goal}</span>
                    <div className="tp-bar"><span><b>{cw.length}</b> meals · {pct}%</span><i><u style={{ width: pct + '%' }} /></i></div>
                    <Icon name="next" />
                  </Link>
                );
              })}
            </div>
          ) : <div className="act-empty"><b>No clients yet</b><span>Add your first client to start tracking their meals.</span></div>}
        </section>

        <section className="hp-card tp-week">
          <h3><Icon name="cam" />Meals logged this week<em>{week.length}</em></h3>
          <VBars bars={d7.map((d, i) => ({ label: DAYS[(new Date(d).getDay() + 6) % 7], value: week.filter((p) => p.date === d).length, color: i === 6 ? 'var(--pri)' : 'color-mix(in srgb,var(--pri) 35%,var(--soft))' }))} />
        </section>

        <section className="hp-card tp-act">
          <h3><Icon name="spark" />Recent activity</h3>
          {mine.length ? (
            <div className="tp-feed">
              {mine.slice(0, 6).map((e) => (
                <div key={e.id}><i className={e.type} /><span>{e.action}</span><time>{ago(e.at)}</time></div>
              ))}
            </div>
          ) : <div className="act-empty"><span>Your logins and changes show up here.</span></div>}
        </section>
      </div>
    </Page>
  );
}
