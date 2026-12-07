import { Link } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { GOALS, hostelColor } from '../../data/constants';
import { splitLines } from '../../utils/fitness';
import { weekdayIndex } from '../../utils/date';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';

/** The client's coach: who they are, how to reach them, and the rest of the gym's team. */
export default function MyTrainer() {
  const { me: c } = useAuth();
  const { hostel } = useData();
  const h = hostel(c.hostel), col = hostelColor(c.hostel);
  if (!c.trainer) return <Page anim="trainer"><div className="hp-card act-empty big"><Icon name="coach" /><b>No trainer assigned yet</b><span>The platform owner will assign one soon.</span></div></Page>;
  const t = h.trainers.find((x) => x.name === c.trainer) || { name: c.trainer, spec: '', time: '', about: '', contact: '' };
  const others = h.trainers.filter((x) => x.name !== t.name);
  const phone = /\d{6,}/.test((t.contact || '').replace(/\s/g, '')) ? t.contact.replace(/[^\d+]/g, '') : '';
  const todays = splitLines(c.routine)[weekdayIndex()];
  const same = t.time && c.timings && t.time.split(' ')[0].toLowerCase() === c.timings.split(' ')[0].toLowerCase();

  return (
    <Page anim="trainer">
      <section className="cx-hero tr-hero" style={{ '--c': col }}>
        <div className="tp-id">
          <span className="tp-av"><Avatar person={t} /></span>
          <div>
            <div className="tp-tags"><span>Your coach</span><span>MH-{c.hostel}</span></div>
            <h2>{t.name}</h2>
            <p>{[t.spec, t.time].filter(Boolean).join(' · ')}</p>
          </div>
        </div>
        <div className="cx-cta">
          {phone ? <a className="b2 p" href={'tel:' + phone}><Icon name="bell" />Call</a> : null}
          <Link className="b2" to="/app/gym"><Icon name="home" />Find at MH-{c.hostel} gym</Link>
        </div>
      </section>

      <div className="tp-grid cx-tg">
        <section className="hp-card tp-about">
          <h3><Icon name="me" />About {t.name.split(' ')[0]}</h3>
          <p className="tp-bio">{t.about || 'No description yet.'}</p>
          <dl className="tp-dl">
            <div><dt><Icon name="dumb" />Speciality</dt><dd>{t.spec || '—'}</dd></div>
            <div><dt><Icon name="sun" />Batch</dt><dd>{t.time || '—'}</dd></div>
            <div><dt><Icon name="bell" />Contact</dt><dd>{t.contact || 'At the hostel gym desk'}</dd></div>
            <div><dt><Icon name="home" />Gym</dt><dd>{h.gymName}</dd></div>
          </dl>
        </section>

        <section className="hp-card cx-match">
          <h3><Icon name="target" />You and your coach</h3>
          <div className="cx-pair">
            <div><small>Your batch</small><b>{c.timings || '—'}</b></div>
            <span className={'cx-link ' + (same ? 'ok' : '')}><Icon name={same ? 'check' : 'next'} /></span>
            <div><small>Coach's batch</small><b>{t.time || '—'}</b></div>
          </div>
          <p className="cx-note">{same ? 'Same batch. You can train together every session.' : 'Different batches. Message your coach to plan check-ins.'}</p>
          <div className="cx-goal">
            <div><small>Your goal</small><b>{GOALS[c.goal]}</b></div>
            <div><small>Today's session</small><b>{todays ? todays[1] : '—'}</b></div>
            <div><small>Gym hours</small><b>{h.timings}</b></div>
          </div>
        </section>

        <section className="hp-card cx-team">
          <h3><Icon name="users" />Other trainers at MH-{c.hostel}<em>{others.length}</em></h3>
          {others.length ? others.map((o) => (
            <div key={o.name} className="cx-mate"><Avatar person={o} /><div><b>{o.name}</b><small>{o.spec} · {o.time}</small></div></div>
          )) : <p className="hp-none">Your coach is the only trainer here.</p>}
        </section>
      </div>
    </Page>
  );
}
