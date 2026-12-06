import { hostelColor } from '../../data/constants';
import Avatar from './Avatar';

const CAM = <svg viewBox="0 0 44 44"><rect x="4" y="12" width="36" height="24" rx="5" fill="none" stroke="#fff" strokeWidth="3" /><circle cx="22" cy="24" r="7" fill="none" stroke="#ffcf5c" strokeWidth="3" /><rect x="15" y="7" width="14" height="6" rx="2" fill="#fff" /></svg>;
const EQ = <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="3" height="6" rx="1" /><rect x="18" y="9" width="3" height="6" rx="1" /><rect x="6" y="7" width="3" height="10" rx="1" /><rect x="15" y="7" width="3" height="10" rx="1" /><rect x="9" y="11" width="6" height="2" /></svg>;

/** Full public profile of one hostel gym. */
export default function HostelDetail({ i, h }) {
  const [morning, evening] = h.timings.split('·').map((x) => x.trim());
  return (
    <div className="swap" key={i}>
      <div className="hhead" style={{ '--c': hostelColor(i) }}>
        <div className="hl"><span className="hpl" aria-hidden="true" /><div><h2>MH-{i}</h2><p>{h.gymName}</p>{h.sample && <span className="tag" style={{ marginTop: 8 }}>Sample details until the owner updates this hostel</span>}</div></div>
        <div className="facts"><div><span>Morning</span><b>{morning || '—'}</b></div><div><span>Evening</span><b>{evening || '—'}</b></div><div><span>Trainers</span><b>{h.trainers.length}</b></div><div><span>Equipment</span><b>{h.equipment.length}</b></div></div>
      </div>
      <div className="gal">
        {h.images.length ? h.images.map((src, k) => <img key={k} src={src} alt={`MH-${i} gym photo`} loading="lazy" />)
          : [1, 2, 3].map((k) => <div className="cs" key={k}><div style={{ position: 'relative' }}>{CAM}<b>Photos coming soon</b><span className="small">MH-{i} gym</span></div></div>)}
      </div>
      <div className="sec"><div className="sh"><h3>Training styles</h3></div><div className="chips big">{h.types.map((x) => <span key={x}>{x}</span>)}</div></div>
      <div className="sec"><div className="sh"><h3>Equipment on the floor</h3><span className="muted small">{h.equipment.length} items</span></div><div className="eq">{h.equipment.map((x) => <div key={x}>{EQ}<span>{x}</span></div>)}</div></div>
      <div className="sec"><div className="sh"><h3>Trainers</h3><span className="muted small">{h.trainers.length} coaches</span></div>
        <div className="tg">{h.trainers.map((t) => <div className="tcl" key={t.name}><Avatar person={t} /><div><b>{t.name}</b><div className="small" style={{ color: 'var(--red)', fontWeight: 700 }}>{t.spec} · {t.time}</div><p className="small muted">{t.about}</p><div className="small"><b>Contact:</b> {t.contact}</div></div></div>)}</div></div>
      <div className="two">
        <div className="sec"><div className="sh"><h3>Requirements to join</h3></div><ol className="req">{h.requirements.map((x) => <li key={x}>{x}</li>)}</ol></div>
        <div className="sec"><div className="sh"><h3>Diet tips</h3></div><ul className="ck">{h.diet.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
    </div>
  );
}
