import Avatar from '../../components/common/Avatar';
import { GOALS, hostelColor } from '../../data/constants';
import { bmiText } from '../../utils/fitness';

/** Live preview of the client's membership card, updated as the form is filled. */
export default function MemberCard({ w }) {
  return (
    <div className="mcard" style={{ '--c': hostelColor(w.hostel) }}>
      <div className="mt"><span>GYM<b>ADDICTS</b></span><span style={{ font: '600 12px Inter' }}>MEMBER</span></div>
      <Avatar person={w} />
      <h3>{w.name || 'New client'}</h3>
      <div className="ms">MH-{w.hostel} · {GOALS[w.goal]}</div>
      <dl>
        <div><dt>Trainer</dt><dd>{w.trainer || '—'}</dd></div><div><dt>Batch</dt><dd>{w.timings}</dd></div>
        <div><dt>BMI</dt><dd>{bmiText(w)}</dd></div><div><dt>Budget</dt><dd>₹{w.budget}</dd></div>
      </dl>
      <div className="bc" />
    </div>
  );
}
