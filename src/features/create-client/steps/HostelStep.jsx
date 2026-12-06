import { BATCHES, HOSTELS, hostelColor } from '../../../data/constants';
import Avatar from '../../../components/common/Avatar';
import Empty from '../../../components/common/Empty';

export default function HostelStep({ w, set, hostel, lockedTo }) {
  const pickHostel = (i) => set({ hostel: i, trainer: hostel(i).trainers.some((t) => t.name === w.trainer) ? w.trainer : '' });
  return (
    <>
      <h2>Hostel and trainer</h2>
      <p>{lockedTo ? 'Clients you create are added to your block and assigned to you.' : "Pick the client's MH block, batch and trainer."}</p>
      <div className="fld"><label>MH hostel</label>
        <div className="hpick">{HOSTELS.map((i) => <button key={i} className={w.hostel === i ? 'on' : ''} style={{ background: hostelColor(i) }} disabled={lockedTo && i !== lockedTo.hostel} onClick={() => pickHostel(i)}>MH-{i}</button>)}</div>
      </div>
      <div className="fld" style={{ marginTop: 18 }}><label>Batch timing</label>
        <div className="seg2">{BATCHES.map((x) => <button key={x} className={w.timings === x ? 'on' : ''} onClick={() => set({ timings: x })}>{x}</button>)}</div>
      </div>
      <div className="fld" style={{ marginTop: 18 }}><label>Trainer · MH-{w.hostel}</label>
        {hostel(w.hostel).trainers.length ? <div className="opts">{hostel(w.hostel).trainers.map((t) => (
          <button key={t.name} className={'opt' + (w.trainer === t.name ? ' on' : '')} disabled={lockedTo && t.name !== lockedTo.name} style={lockedTo && t.name !== lockedTo.name ? { opacity: 0.4 } : undefined} onClick={() => set({ trainer: t.name })}>
            <Avatar person={t} /><div><b>{t.name}</b><span>{t.spec} · {t.time}</span></div>
          </button>))}</div> : <Empty icon="coach">No trainers in this hostel yet.</Empty>}
      </div>
    </>
  );
}
