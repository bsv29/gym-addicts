import { GOALS } from '../../../data/constants';
import { budgetTier } from '../../../utils/fitness';

export default function ReviewStep({ w, set, editing }) {
  const rows = [['Name', w.name || '—'], ['Hostel', 'MH-' + w.hostel], ['Trainer', w.trainer || '—'], ['Batch', w.timings], ['Goal', GOALS[w.goal]], ['Budget', `₹${w.budget} · ${budgetTier(w.budget)}`], ['Diet', w.dietMode === 'hostel' ? 'Hostel mess' : 'Budget'], ['Workout days', w.routineDays.filter(Boolean).length + ' / 7']];
  return (
    <>
      <h2>Login and review</h2><p>Set the client's login, check everything, then {editing ? 'save' : 'create'}.</p>
      <div className="g2">
        <div className="fld"><label htmlFor="wU">Username</label><input id="wU" value={w.username} onChange={(e) => set({ username: e.target.value })} placeholder="e.g. ravi" autoComplete="off" /></div>
        <div className="fld"><label htmlFor="wP">{editing ? 'New password (blank keeps current)' : 'Password'}</label><input id="wP" value={w.password} onChange={(e) => set({ password: e.target.value })} autoComplete="new-password" /></div>
      </div>
      <div className="rev">{rows.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
    </>
  );
}
