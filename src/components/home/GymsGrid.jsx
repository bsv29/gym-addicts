import { useNavigate } from 'react-router-dom';
import { HOSTELS, hostelColor } from '../../data/constants';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';

export default function GymsGrid() {
  const { hostel } = useData();
  const { session } = useAuth();
  const nav = useNavigate();
  const sample = HOSTELS.filter((i) => hostel(i).sample).length;
  return (
    <div className="band" id="gyms" style={{ paddingTop: 0 }}><div className="wrap">
      <p className="kick rv">The gyms</p><h2 className="rv">MH-1 to MH-7 at a glance</h2>
      <p className="lede rv">What each hostel gym focuses on, when it's open and who runs it. Tap a gym for its full profile.</p>
      <div className="gyms">
        {HOSTELS.map((i) => {
          const h = hostel(i), head = h.trainers[0];
          return (
            <button className="gc rv" key={i} onClick={() => nav(session ? `/hostels/${i}` : '/login')}>
              <div className="top" style={{ background: hostelColor(i) }}><b>MH-{i}</b><span style={{ fontWeight: 700 }}>{h.gymName}</span></div>
              <div className="bd">
                <div className="small muted">Open {h.timings}</div>
                <div className="chips">{h.types.map((x) => <span key={x}>{x}</span>)}</div>
                {head ? <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Avatar person={head} /><div><b>{head.name}</b><div className="small muted">{head.spec}</div></div></div> : <div className="muted small">Trainers coming soon</div>}
              </div>
              <div className="ft"><span>{h.trainers.length} trainers · {h.equipment.length} equipment</span><span aria-hidden="true">→</span></div>
            </button>
          );
        })}
      </div>
      {sample > 0 && <p className="small muted" style={{ marginTop: 14 }}>{sample} of 7 hostels still show sample details until the platform owner updates them.</p>}
    </div></div>
  );
}
