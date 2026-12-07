import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { HOSTELS } from '../../data/constants';
import { clearPwOverride, hashPassword } from '../../utils/crypto';
import { imageToDataUrl } from '../../utils/image';
import { Box } from '../../components/common/AppBits';
import Avatar from '../../components/common/Avatar';
import Empty from '../../components/common/Empty';
import Icon from '../../components/common/Icon';

const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);
const toForm = (h) => ({ ...h, types: h.types.join(', '), equipment: h.equipment.join('\n'), requirements: h.requirements.join('\n'), diet: h.diet.join('\n'), trainers: h.trainers.map((t) => ({ ...t, pw: '' })) });

/** Owner-only editor for each hostel's gym details, photos, trainers (with logins) and trainer applications. */
export default function GymEditor() {
  const { hostel, saveHostel, applications } = useData();
  const toast = useToast(), [params, setParams] = useSearchParams();
  const sel = HOSTELS.includes(+params.get('hostel')) ? +params.get('hostel') : 1;
  const [f, setF] = useState(() => toForm(hostel(sel)));
  useEffect(() => setF(toForm(hostel(sel))), [sel]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const setT = (i, k, v) => setF({ ...f, trainers: f.trainers.map((t, j) => (j === i ? { ...t, [k]: v } : t)) });
  const upload = async (file, w) => imageToDataUrl(file, w);
  const addPhotos = async (e) => { try { const imgs = []; for (const file of e.target.files) imgs.push(await upload(file, 900)); setF({ ...f, images: [...f.images, ...imgs] }); } catch (err) { toast(err.message); } };
  const save = async () => {
    const trainers = [];
    for (const t of f.trainers) { const { pw, ...rest } = t; if (!rest.name.trim()) continue; if (pw) { rest.pin = await hashPassword(pw); clearPwOverride(rest.username); } trainers.push(rest); }
    saveHostel(sel, { gymName: f.gymName.trim(), timings: f.timings.trim(), types: f.types.split(',').map((x) => x.trim()).filter(Boolean), equipment: lines(f.equipment), requirements: lines(f.requirements), diet: lines(f.diet), images: f.images, trainers });
    toast(`MH-${sel} saved`);
  };
  return (
    <Page anim="gym">
      <section className="bx">
        <div className="tool">
          <div className="fld"><label htmlFor="eH">Hostel</label><select id="eH" value={sel} onChange={(e) => setParams({ hostel: e.target.value })}>{HOSTELS.map((i) => <option key={i} value={i}>MH-{i}{hostel(i).sample ? ' (sample, not saved yet)' : ''}</option>)}</select></div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}><button className="b2" onClick={() => setF(toForm(hostel(sel)))}>Discard changes</button><button className="b2 p" onClick={save}><Icon name="check" />Save MH-{sel}</button></div>
        </div>
        <div className="g2">
          <div className="fld"><label htmlFor="eN">Gym name</label><input id="eN" value={f.gymName} onChange={set('gymName')} /></div>
          <div className="fld"><label htmlFor="eT">Timings</label><input id="eT" value={f.timings} onChange={set('timings')} /></div>
          <div className="fld"><label htmlFor="eTy">Training styles (comma separated)</label><input id="eTy" value={f.types} onChange={set('types')} /></div>
        </div>
        <div className="g2" style={{ marginTop: 14 }}>
          <div className="fld"><label htmlFor="eE">Equipment (one per line)</label><textarea id="eE" rows="6" value={f.equipment} onChange={set('equipment')} /></div>
          <div className="fld"><label htmlFor="eR">Requirements (one per line)</label><textarea id="eR" rows="6" value={f.requirements} onChange={set('requirements')} /></div>
          <div className="fld"><label htmlFor="eD">Diet tips (one per line)</label><textarea id="eD" rows="6" value={f.diet} onChange={set('diet')} /></div>
        </div>
      </section>
      <div className="bento" style={{ marginTop: 16 }}>
        <Box i={1} title="Gym photos" aside={<label className="b2" style={{ cursor: 'pointer' }}><Icon name="img" />Upload photos<input type="file" accept="image/*" multiple hidden onChange={addPhotos} /></label>}>
          {f.images.length ? <div className="pols">{f.images.map((src, k) => <figure className="pol" key={k} style={{ '--r': '0deg', position: 'relative' }}><img src={src} alt="" /><button className="x" aria-label="Remove photo" onClick={() => setF({ ...f, images: f.images.filter((_, j) => j !== k) })}>×</button></figure>)}</div> : <Empty icon="img">No photos yet. Students see "Photos coming soon".</Empty>}
        </Box>
        <Box i={2} title="Trainers" aside={<button className="b2" onClick={() => setF({ ...f, trainers: [...f.trainers, { name: '', spec: '', time: '', about: '', contact: '', photo: '', username: '', pin: '', pw: '' }] })}><Icon name="plus" />Add trainer</button>}>
          {f.trainers.map((t, i) => (
            <div className="trow" key={i}>
              <label style={{ margin: 0, cursor: 'pointer' }} title="Upload photo"><Avatar person={t.photo || t.name ? t : { name: '+' }} /><input type="file" accept="image/*" hidden onChange={async (e) => { const file = e.target.files[0]; if (file) setT(i, 'photo', await upload(file, 320)); }} /></label>
              <input placeholder="Name" aria-label="Trainer name" value={t.name} onChange={(e) => setT(i, 'name', e.target.value)} />
              <input placeholder="Speciality" aria-label="Speciality" value={t.spec} onChange={(e) => setT(i, 'spec', e.target.value)} />
              <div className="full">
                <input placeholder="Batch / timing" aria-label="Timing" value={t.time} onChange={(e) => setT(i, 'time', e.target.value)} style={{ flex: '1 1 150px' }} />
                <input placeholder="Contact" aria-label="Contact" value={t.contact} onChange={(e) => setT(i, 'contact', e.target.value)} style={{ flex: '1 1 150px' }} />
                <textarea rows="2" placeholder="What they do" aria-label="What they do" value={t.about} onChange={(e) => setT(i, 'about', e.target.value)} style={{ flex: '1 1 100%' }} />
                <input placeholder="Login username" aria-label="Trainer login username" value={t.username || ''} onChange={(e) => setT(i, 'username', e.target.value)} style={{ flex: '1 1 150px' }} autoComplete="off" />
                <input placeholder={t.pin ? 'New password (blank keeps current)' : 'Set login password'} aria-label="Trainer login password" value={t.pw} onChange={(e) => setT(i, 'pw', e.target.value)} style={{ flex: '1 1 150px' }} autoComplete="new-password" />
                <button className="b2" onClick={() => setF({ ...f, trainers: f.trainers.filter((_, j) => j !== i) })}><Icon name="trash" />Remove</button>
              </div>
            </div>
          ))}
        </Box>
        <Box i={3} title="Trainer applications" aside={String(applications.length)}>
          {applications.length ? applications.slice().sort((a, b) => b.at - a.at).map((a) => (
            <div className="lr" key={a.id}><div><b>{a.name} · {a.country}</b><span>{a.spec} · {a.years} yrs · {a.cert || 'No certification given'} · prefers {a.hostel === 'any' ? 'any hostel' : 'MH-' + a.hostel} · {a.contact}</span></div></div>
          )) : <Empty icon="coach">No applications yet. They come from the "Join the team" form on the cover page.</Empty>}
        </Box>
      </div>
    </Page>
  );
}
