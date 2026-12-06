import { useNavigate, useParams } from 'react-router-dom';
import { HOSTELS, hostelColor } from '../../data/constants';
import { useData } from '../../context/DataContext';
import HostelDetail from '../../components/common/HostelDetail';

/** Plate rack to pick a hostel, then its full gym profile. Used publicly (after login) and inside the app. */
export default function HostelsPage({ base = '/hostels' }) {
  const { id } = useParams();
  const sel = HOSTELS.includes(+id) ? +id : 1;
  const { hostel } = useData();
  const nav = useNavigate();
  return (
    <div className="band"><div className="wrap">
      <p className="kick">Hostel gyms</p><h2>Pick your hostel</h2>
      <div className="rack">
        {HOSTELS.map((i) => (
          <button key={i} className={'plate' + (i === sel ? ' sel' : '')} style={{ background: hostelColor(i), '--i': i }} aria-pressed={i === sel} onClick={() => nav(`${base}/${i}`)}>
            <b>MH-{i}</b><small>{hostel(i).gymName}</small>
          </button>
        ))}
      </div>
      <HostelDetail i={sel} h={hostel(sel)} />
    </div></div>
  );
}
