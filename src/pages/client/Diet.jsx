import { useNavigate } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { GOALS, MEALS, hostelColor } from '../../data/constants';
import { budgetTier, splitLines } from '../../utils/fitness';
import { today } from '../../utils/date';
import { mealStyle } from '../../components/common/AppBits';
import Icon from '../../components/common/Icon';

/** The client's diet plan as a day timeline, with today's logging status on each meal. */
export default function Diet() {
  const { me: c } = useAuth();
  const { progress } = useData();
  const nav = useNavigate(), lines = splitLines(c.diet);
  const meals = lines.filter(([k]) => !/^(tip|water|note)$/i.test(k));
  const tips = lines.filter(([k]) => /^(tip|note)$/i.test(k)).map(([, v]) => v);
  const water = lines.find(([k]) => /water/i.test(k))?.[1];
  const td = progress.filter((p) => p.client === c.id && p.date === today());
  const statusOf = (label) => td.find((p) => p.meal.toLowerCase() === label.toLowerCase() || label.toLowerCase().startsWith(p.meal.toLowerCase().split('-')[0]));
  const eaten = td.filter((p) => p.ate).length;
  const plan = c.dietMode === 'hostel' ? `MH-${c.hostel} mess plan` : `Budget plan · ₹${c.budget}/month`;

  return (
    <Page anim="diet">
      <section className="cx-hero" style={{ '--c': hostelColor(c.hostel) }}>
        <div className="cx-hl">
          <span className="cx-tag">{c.dietMode === 'hostel' ? 'Hostel mess' : budgetTier(c.budget) + ' budget'}</span>
          <h2>{plan}</h2>
          <p>Built for {GOALS[c.goal]?.toLowerCase()} · {meals.length} meals a day{water ? ' · ' + water + ' water' : ''}</p>
          <button className="b2 p" onClick={() => nav('/app/progress')}><Icon name="cam" />Log a meal</button>
        </div>
        <div className="cx-ring" style={{ '--p': Math.round((eaten / MEALS.length) * 100) }}>
          <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" /><circle cx="20" cy="20" r="16" className="v" pathLength="100" /></svg>
          <div><b>{eaten}/{MEALS.length}</b><small>eaten today</small></div>
        </div>
      </section>

      <div className="cx-split">
        <section className="hp-card">
          <h3><Icon name="food" />Your day<em>{meals.length} meals</em></h3>
          {meals.length ? (
            <ol className="dt">
              {meals.map(([k, v], i) => {
                const s = mealStyle(k), log = statusOf(k);
                return (
                  <li key={i} style={{ '--i': i, '--m': s.color }}>
                    <span className="dt-ic"><Icon name={s.icon} /></span>
                    <div className="dt-b"><b>{k}</b><p>{v}</p></div>
                    <span className={'dt-st ' + (log ? (log.ate ? 'ok' : 'no') : '')}>{log ? (log.ate ? 'Eaten' : 'Skipped') : 'Not logged'}</span>
                  </li>
                );
              })}
            </ol>
          ) : <div className="act-empty"><b>No diet plan yet</b><span>Your trainer will add one soon.</span></div>}
        </section>

        <div className="cx-side">
          {water && <section className="hp-card cx-water"><Icon name="drop" /><div><small>Daily water</small><b>{water}</b></div></section>}
          <section className="hp-card">
            <h3><Icon name="check" />Tips{tips.length ? <em>{tips.length}</em> : null}</h3>
            <ul className="hp-ul">{(tips.length ? tips : ['Eat protein at every meal', 'Avoid fried mess snacks on training days', 'Log each meal right after you eat']).map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
          <section className="hp-card cx-goal">
            <div><small>Goal</small><b>{GOALS[c.goal]}</b></div>
            <div><small>Plan</small><b>{c.dietMode === 'hostel' ? 'Mess' : '₹' + c.budget}</b></div>
            <div><small>Trainer</small><b>{c.trainer || '—'}</b></div>
          </section>
        </div>
      </div>
    </Page>
  );
}
