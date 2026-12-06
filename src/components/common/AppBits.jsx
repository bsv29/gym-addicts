// Small building blocks shared by the dashboard pages.
import { useNavigate } from 'react-router-dom';
import Icon from './Icon';
import Avatar from './Avatar';
import Pill from './Pill';
import CountUp from './CountUp';
import { GOALS, GOAL_COLORS, hostelColor } from '../../data/constants';
import { bmiText, compliance } from '../../utils/fitness';
import { today } from '../../utils/date';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

export function Kpi({ i, icon, color, label, value, sub, suffix = '', children }) {
  return (
    <section className="bx kp s3" style={{ '--i': i }}>
      <div className="kt"><span className="ki" style={{ background: color }}><Icon name={icon} /></span>{label}</div>
      <div className="kv2"><CountUp value={value} />{suffix}</div>
      <div className="kd">{sub}</div>
      {children}
    </section>
  );
}

export function Box({ i = 0, span = 's12', title, aside, className = '', children }) {
  return (
    <section className={`bx ${span} ${className}`} style={{ '--i': i }}>
      {title && <div className="bh"><h3>{title}</h3>{typeof aside === 'string' ? <span>{aside}</span> : aside}</div>}
      {children}
    </section>
  );
}

export function GymCard({ i, h, span = 's8', onEdit }) {
  return (
    <section className={`bx ${span}`} style={{ '--i': 0 }}>
      <div className="gcov" style={{ '--c': hostelColor(i) }}>
        {h.images[0] ? <img src={h.images[0]} alt={`MH-${i} gym`} /> : <div className="gph"><Icon name="cam" /><span>Photos coming soon</span></div>}
        <span className="gtag">MH-{i}</span><span className={'gst' + (h.sample ? '' : ' live')}>{h.sample ? 'Sample data' : 'Live'}</span>
      </div>
      <div className="bh"><h3 style={{ fontSize: 20 }}>{h.gymName}</h3>{onEdit && <button className="b2" onClick={onEdit}><Icon name="edit" />Edit gym</button>}</div>
      <dl className="fl">
        <div><dt>Timings</dt><dd>{h.timings}</dd></div><div><dt>Equipment</dt><dd>{h.equipment.length} items</dd></div>
        <div><dt>Training styles</dt><dd>{h.types.join(', ') || '—'}</dd></div><div><dt>Trainers</dt><dd>{h.trainers.length}</dd></div>
      </dl>
    </section>
  );
}

export function ClientTable({ list }) {
  const { progress } = useData();
  const { session } = useAuth();
  const nav = useNavigate();
  const isOwner = session.role === 'owner';
  return (
    <div className="scroll"><table className="tb">
      <thead><tr><th>Client</th>{isOwner && <th>Hostel</th>}<th>Goal</th><th className="hm">Trainer</th><th className="hm">BMI</th><th className="hm">Today</th><th className="hm">Compliance</th></tr></thead>
      <tbody>{list.map((c, i) => {
        const lg = progress.filter((p) => p.client === c.id), n = lg.filter((p) => p.date === today()).length;
        return (
          <tr key={c.id} style={{ '--i': i }} onClick={() => nav('/app/clients/' + c.id)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && nav('/app/clients/' + c.id)}>
            <td><div className="nm"><Avatar person={c} size="sm" /><div><b>{c.name}</b><span>@{c.username}{c.id === 'demo' ? ' · demo' : ''}</span></div></div></td>
            {isOwner && <td><Pill color={hostelColor(c.hostel)}>MH-{c.hostel}</Pill></td>}
            <td><Pill color={GOAL_COLORS[c.goal]}>{GOALS[c.goal] || c.goal}</Pill></td>
            <td className="hm">{c.trainer || '—'}</td><td className="hm">{bmiText(c)}</td><td className="hm">{n}/5</td><td className="hm">{lg.length ? compliance(lg) + '%' : '—'}</td>
          </tr>
        );
      })}</tbody>
    </table></div>
  );
}

export function Polaroid({ p, i }) {
  return (
    <figure className="pol" style={{ '--i': i, '--r': `${(((i * 37) % 7) - 3) * 0.8}deg` }}>
      {p.photo ? <img src={p.photo} alt={`${p.meal} photo`} loading="lazy" /> : <div className="np">No photo</div>}
      <figcaption><b>{p.meal}</b> · {p.date}<br /><span className={p.ate ? 'ok3' : 'no3'}>{p.ate ? 'Eaten' : 'Skipped'}</span>{p.note ? ' · ' + p.note : ''}</figcaption>
    </figure>
  );
}

export function TrainerCard({ t, hostel, i = 0, span = '', children }) {
  return (
    <article className={'tcard ' + span} style={{ '--c': hostelColor(hostel), '--i': i }}>
      <span className="hb2">MH-{hostel}</span><Avatar person={t} />
      <h3>{t.name}</h3><span className="small" style={{ color: 'var(--pri)', fontWeight: 600 }}>{t.spec} · {t.time}</span>
      <p className="small muted" style={{ margin: '8px 0 0', minHeight: '3em' }}>{t.about}</p>
      {children}
    </article>
  );
}

const MEAL_ICONS = [[/break/i, 'sun', '#f59f00'], [/lunch/i, 'food', '#12a87a'], [/pre/i, 'bolt', '#ff5b3a'], [/post/i, 'dumb', '#2f6bff'], [/dinner/i, 'moon', '#8b5cf6'], [/water/i, 'drop', '#0ea5e9'], [/snack|mid/i, 'cup', '#6b707b']];
export function mealStyle(label) {
  const m = MEAL_ICONS.find(([re]) => re.test(label));
  return m ? { icon: m[1], color: m[2] } : { icon: 'target', color: '#6b707b' };
}
export function MealRow({ label, text, i, done, compact }) {
  const s = mealStyle(label);
  return (
    <div className={'meal' + (done ? ' done' : '')} style={{ '--i': i, ...(compact ? { padding: '10px 12px' } : {}) }}>
      <span className="mi" style={{ background: s.color, ...(compact ? { width: 34, height: 34 } : {}) }}><Icon name={s.icon} /></span>
      <div><b>{label}</b><p className={compact ? 'small' : ''}>{text}</p></div>
    </div>
  );
}
