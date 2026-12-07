import { useState } from 'react';
import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useStreak } from '../../hooks/useStreak';
import { DAYS, MEALS } from '../../data/constants';
import { last7Days, today } from '../../utils/date';
import { compliance } from '../../utils/fitness';
import { imageToDataUrl } from '../../utils/image';
import { newId } from '../../utils/crypto';
import { mealStyle } from '../../components/common/AppBits';
import Icon from '../../components/common/Icon';

const nice = (d) => new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

/** Log meals with a photo and see the food wall, compliance and streak. */
export default function Progress() {
  const { me: c } = useAuth();
  const { progress, addProgress } = useData();
  const toast = useToast(), streak = useStreak(c.id);
  const [meal, setMeal] = useState(MEALS[0]), [ate, setAte] = useState(true), [photo, setPhoto] = useState(''), [date, setDate] = useState(today()), [note, setNote] = useState('');
  const [filter, setFilter] = useState('all');
  const logs = progress.filter((p) => p.client === c.id).sort((a, b) => b.at - a.at);
  const td = logs.filter((p) => p.date === today()), d7 = last7Days();
  const onPhoto = async (f) => { if (!f) return; try { setPhoto(await imageToDataUrl(f, 640)); } catch (err) { toast(err.message || 'Photo upload failed'); } };
  const save = () => {
    addProgress({ id: newId('p'), client: c.id, date: date || today(), meal, ate, photo, note: note.trim(), at: Date.now() });
    setPhoto(''); setNote(''); toast(`${meal} logged`);
    const next = MEALS[MEALS.indexOf(meal) + 1]; if (next) setMeal(next);
  };
  const wall = logs.filter((p) => filter === 'all' || (filter === 'ate' ? p.ate : !p.ate));
  const kpis = [['cam', 'Today', `${td.length}/${MEALS.length}`, 'meals logged'], ['check', 'Compliance', compliance(logs) + '%', 'meals eaten'], ['fire', 'Streak', streak + ' days', 'in a row'], ['img', 'Food wall', logs.length, 'total logs']];

  return (
    <Page anim="progress">
      <div className="pro-kpis">
        {kpis.map(([ic, l, v, s], i) => <div key={l} className="pro-kpi" style={{ '--i': i }}><span className="pk-ic"><Icon name={ic} /></span><div><small>{l}</small><b>{v}</b><span>{s}</span></div></div>)}
      </div>

      <div className="cx-split">
        <section className="hp-card fp-log">
          <h3><Icon name="cam" />Log a meal<em>{nice(date)}</em></h3>
          <div className="fp-meals">
            {MEALS.map((m) => {
              const s = mealStyle(m), done = td.find((p) => p.meal === m);
              return (
                <button key={m} className={(meal === m ? 'on ' : '') + (done ? 'done' : '')} style={{ '--m': s.color }} onClick={() => setMeal(m)}>
                  <span><Icon name={done ? 'check' : s.icon} /></span>{m}
                </button>
              );
            })}
          </div>
          <div className="fp-body">
            <label className={'fp-drop' + (photo ? ' has' : '')} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onPhoto(e.dataTransfer.files[0]); }}>
              {photo ? <img src={photo} alt="" /> : <><span className="ge-ic"><Icon name="cam" /></span><b>Add a photo of your plate</b><small>Tap or drop an image</small></>}
              <input type="file" accept="image/*" capture="environment" hidden onChange={(e) => onPhoto(e.target.files[0])} />
            </label>
            <div className="fp-form">
              <span className="fp-lbl">Did you eat it?</span>
              <div className="fp-ate">
                <button className={ate ? 'on ok' : ''} onClick={() => setAte(true)}><Icon name="check" />Ate it</button>
                <button className={!ate ? 'on no' : ''} onClick={() => setAte(false)}><Icon name="trash" />Skipped</button>
              </div>
              <label className="ge-f"><span>Date</span><input type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} /></label>
              <label className="ge-f"><span>Note</span><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. 2 eggs, extra dal" /></label>
              <button className="b2 p fp-save" onClick={save}><Icon name="check" />Save {meal.toLowerCase()}</button>
            </div>
          </div>
        </section>

        <section className="hp-card fp-week">
          <h3><Icon name="spark" />Last 7 days</h3>
          <div className="fp-bars">
            {d7.map((d) => {
              const day = logs.filter((p) => p.date === d), a = day.filter((p) => p.ate).length, s = day.length - a;
              return (
                <div key={d} className={d === today() ? 'td' : ''}>
                  <div className="fp-col"><i className="s" style={{ height: (s / MEALS.length) * 100 + '%' }} /><i className="a" style={{ height: (a / MEALS.length) * 100 + '%' }} /></div>
                  <small>{DAYS[(new Date(d).getDay() + 6) % 7]}</small>
                </div>
              );
            })}
          </div>
          <div className="fp-legend"><span><i className="a" />Eaten</span><span><i className="s" />Skipped</span></div>
        </section>
      </div>

      <section className="hp-card fp-wall">
        <h3><Icon name="img" />Food wall<em>{logs.length}</em>
          <div className="act-chips fp-f">{[['all', 'All'], ['ate', 'Eaten'], ['skip', 'Skipped']].map(([k, l]) => <button key={k} className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>{l}</button>)}</div>
        </h3>
        {wall.length ? (
          <div className="fw">
            {wall.map((p, i) => {
              const s = mealStyle(p.meal);
              return (
                <figure key={p.id} style={{ '--i': Math.min(i, 12), '--m': s.color }}>
                  {p.photo ? <img src={p.photo} alt={p.meal} loading="lazy" /> : <div className="fw-np"><Icon name={s.icon} /></div>}
                  <span className={'fw-b ' + (p.ate ? 'ok' : 'no')}>{p.ate ? 'Eaten' : 'Skipped'}</span>
                  <figcaption><b>{p.meal}</b><small>{nice(p.date)}{p.note ? ' · ' + p.note : ''}</small></figcaption>
                </figure>
              );
            })}
          </div>
        ) : <div className="act-empty big"><Icon name="cam" /><b>No meals here yet</b><span>Log your first meal above and it shows up on your wall.</span></div>}
      </section>
    </Page>
  );
}
