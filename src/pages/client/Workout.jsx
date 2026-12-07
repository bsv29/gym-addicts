import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { GOALS, hostelColor } from '../../data/constants';
import { splitLines } from '../../utils/fitness';
import { weekdayIndex } from '../../utils/date';
import Icon from '../../components/common/Icon';

const kindOf = (v) => (/rest/i.test(v) ? 'rest' : /run|cardio|walk|cycle|hiit|interval|tempo/i.test(v) ? 'cardio' : /yoga|mobility|stretch/i.test(v) ? 'mobility' : 'strength');
const KIND = { strength: ['dumb', 'Strength'], cardio: ['bolt', 'Cardio'], mobility: ['sun', 'Mobility'], rest: ['moon', 'Recovery'] };
const TIPS = {
  rest: ['Sleep 7–8 hours tonight', 'Light walk or stretching only', 'Keep protein and water up'],
  cardio: ['5 min easy warm-up first', 'Stay where you can still talk', 'Drink water every 15 min'],
  mobility: ['Move slowly, breathe out on each stretch', 'Hold each stretch 30 seconds', 'Never stretch into pain'],
  strength: ['Warm up with 2 light sets', 'Rest 60–90 s between sets', 'Form first, then add weight'],
};

/** The client's week of training, today first. */
export default function Workout() {
  const { me: c } = useAuth();
  const days = splitLines(c.routine), wd = weekdayIndex();
  const today = days[wd], k = today ? kindOf(today[1]) : 'rest';
  const counts = days.reduce((m, [, v]) => ({ ...m, [kindOf(v)]: (m[kindOf(v)] || 0) + 1 }), {});

  return (
    <Page anim="workout">
      <section className="cx-hero" style={{ '--c': hostelColor(c.hostel) }}>
        <div className="cx-hl">
          <span className="cx-tag">Today · {today ? today[0] : '—'}</span>
          <h2>{today ? today[1] : 'No plan yet'}</h2>
          <p>{GOALS[c.goal]} plan · set by {c.trainer || 'your trainer'}</p>
          <div className="cx-tips">{TIPS[k].map((t) => <span key={t}><Icon name="check" />{t}</span>)}</div>
        </div>
        <div className="cx-big"><Icon name={KIND[k][0]} /><b>{KIND[k][1]}</b><small>Day {wd + 1} of 7</small></div>
      </section>

      {days.length ? (
        <div className="wk">
          {days.map(([d, v], i) => {
            const kk = kindOf(v), st = i < wd ? 'past' : i === wd ? 'now' : 'next';
            return (
              <article key={i} className={'wk-d ' + kk + ' ' + st} style={{ '--i': i }}>
                <header><b>{d}</b>{st === 'now' ? <em>Today</em> : st === 'past' ? <Icon name="check" /> : null}</header>
                <span className="wk-ic"><Icon name={KIND[kk][0]} /></span>
                <p>{v}</p>
                <small>{KIND[kk][1]}</small>
              </article>
            );
          })}
        </div>
      ) : <div className="hp-card act-empty big"><Icon name="dumb" /><b>No plan yet</b><span>Your trainer will set your weekly plan soon.</span></div>}

      <div className="cx-row3">
        {Object.entries(KIND).map(([key, [ic, label]]) => (
          <div key={key} className={'cx-mini ' + key}><span><Icon name={ic} /></span><div><b>{counts[key] || 0} {counts[key] === 1 ? 'day' : 'days'}</b><small>{label}</small></div></div>
        ))}
      </div>
    </Page>
  );
}
