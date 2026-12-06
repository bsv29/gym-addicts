import Icon from '../../../components/common/Icon';
import { DAYS } from '../../../data/constants';

export default function RoutineStep({ w, set, regenerate }) {
  const edit = (i) => (e) => { const d = [...w.routineDays]; d[i] = e.target.value; set({ routineDays: d }); };
  return (
    <>
      <h2>Daily routine</h2><p>A plan for each day of the week. Generated from the goal, edit freely.</p>
      <div className="rt">{DAYS.map((d, i) => <div key={d}><b>{d}</b><input value={w.routineDays[i] || ''} onChange={edit(i)} placeholder="e.g. Upper body + 15 min cardio" aria-label={`${d} workout`} /></div>)}</div>
      <button className="b2" style={{ marginTop: 12 }} onClick={regenerate}><Icon name="spark" />Generate from goal</button>
    </>
  );
}
