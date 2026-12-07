import { Link, useNavigate, useParams } from 'react-router-dom';
import { HOSTELS, hostelColor } from '../../data/constants';
import { useData } from '../../context/DataContext';
import HostelDetail from '../../components/common/HostelDetail';
import { Page } from '../../components/layout/AppLayout';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';

/** One hostel's gym as a dashboard: header, photos, equipment, styles, trainers, rules, diet. */
export function HostelDash({ sel, h, canEdit = false }) {
  const [morning, evening] = h.timings.split('·').map((x) => x.trim());
  return (
    <div className="hp-main" key={sel}>
      <section className="hp-head">
        <span className="hp-spin" aria-hidden="true" />
        <div className="hp-ht">
          <span className="hp-tag">{h.sample ? 'Sample data' : 'Live'}</span>
          <h2>MH-{sel}<small>{h.gymName}</small></h2>
        </div>
        <div className="hp-acts">
          {canEdit && <Link className="b2" to={'/app/gym-editor?hostel=' + sel}><Icon name="edit" />Edit</Link>}
        </div>
        <div className="hp-facts">
          {[['sun', 'Morning', morning || '—'], ['moon', 'Evening', evening || '—'], ['coach', 'Trainers', h.trainers.length], ['dumb', 'Equipment', h.equipment.length]].map(([ic, l, v]) => (
            <div key={l}><Icon name={ic} /><span>{l}</span><b>{v}</b></div>
          ))}
        </div>
      </section>

      <div className="hp-gal">
        {h.images.length ? h.images.slice(0, 4).map((src, k) => <img key={k} src={src} alt={`MH-${sel} gym`} loading="lazy" />)
          : [0, 1, 2].map((k) => <div key={k} className="hp-ph"><Icon name="cam" /><span>Photo {k + 1}</span></div>)}
      </div>

      <div className="hp-grid">
        <section className="hp-card s7"><h3><Icon name="dumb" />Equipment<em>{h.equipment.length}</em></h3>
          <div className="hp-eq">{h.equipment.map((x) => <span key={x}>{x}</span>)}</div></section>
        <section className="hp-card s5"><h3><Icon name="bolt" />Training styles<em>{h.types.length}</em></h3>
          <div className="hp-chips">{h.types.map((x) => <span key={x}>{x}</span>)}</div></section>
        <section className="hp-card s12"><h3><Icon name="coach" />Trainers<em>{h.trainers.length}</em></h3>
          <div className="hp-trs">{h.trainers.map((t) => (
            <div key={t.name} className="hp-tr"><Avatar person={t} /><div><b>{t.name}</b><span>{t.spec} · {t.time}</span><p>{t.about}</p><small><Icon name="me" />{t.contact || 'No contact'}</small></div></div>
          ))}{!h.trainers.length && <p className="hp-none">No trainers yet.</p>}</div></section>
        <section className="hp-card s6"><h3><Icon name="check" />Requirements<em>{h.requirements.length}</em></h3>
          <ol className="hp-ol">{h.requirements.map((x) => <li key={x}>{x}</li>)}</ol></section>
        <section className="hp-card s6"><h3><Icon name="food" />Diet tips<em>{h.diet.length}</em></h3>
          <ul className="hp-ul">{h.diet.map((x) => <li key={x}>{x}</li>)}</ul></section>
      </div>
    </div>
  );
}

/** Owner view inside the app: hostel list on the left, one tidy dashboard per hostel on the right. */
function AppHostels({ sel, base }) {
  const { hostel } = useData();
  const nav = useNavigate();
  const h = hostel(sel);
  return (
    <Page anim="hostels">
      <div className="hp" style={{ '--c': hostelColor(sel) }}>
        <aside className="hp-list">
          <div className="hp-lh"><b>Hostel gyms</b><span>{HOSTELS.length}</span></div>
          {HOSTELS.map((i) => {
            const x = hostel(i);
            return (
              <button key={i} className={'hp-it' + (i === sel ? ' on' : '')} style={{ '--c': hostelColor(i), '--i': i }} onClick={() => nav(`${base}/${i}`)}>
                <span className="hp-plate">MH-{i}</span>
                <span className="hp-im"><b>{x.gymName}</b><small>{x.trainers.length} trainers · {x.equipment.length} equipment</small></span>
                <i className={x.sample ? 'smp' : 'live'} title={x.sample ? 'Sample data' : 'Live'} />
              </button>
            );
          })}
        </aside>

        <HostelDash sel={sel} h={h} canEdit />
      </div>
    </Page>
  );
}

/** Plate rack to pick a hostel, then its full gym profile. Used publicly (after login) and inside the app. */
export default function HostelsPage({ base = '/hostels' }) {
  const { id } = useParams();
  const sel = HOSTELS.includes(+id) ? +id : 1;
  const { hostel } = useData();
  const nav = useNavigate();
  if (base.startsWith('/app')) return <AppHostels sel={sel} base={base} />;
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
