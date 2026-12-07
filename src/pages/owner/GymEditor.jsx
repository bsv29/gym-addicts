import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { HOSTELS, hostelColor } from '../../data/constants';
import { clearPwOverride, hashPassword } from '../../utils/crypto';
import { imageToDataUrl } from '../../utils/image';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';

const toForm = (h) => ({ gymName: h.gymName || '', timings: h.timings || '', types: [...(h.types || [])], equipment: [...(h.equipment || [])], requirements: [...(h.requirements || [])], diet: [...(h.diet || [])], images: [...(h.images || [])], trainers: h.trainers.map((t) => ({ ...t, pw: '' })) });
const BLANK_TRAINER = { name: '', spec: '', time: '', about: '', contact: '', photo: '', username: '', pin: '', pw: '' };
const SECTIONS = [['basics', 'Basics', 'home'], ['equipment', 'Equipment', 'dumb'], ['rules', 'Rules', 'check'], ['diet', 'Diet tips', 'food'], ['photos', 'Photos', 'img'], ['trainers', 'Trainers', 'coach'], ['applications', 'Applications', 'users']];

/** Chip-style list editor: type and press Enter to add, × to remove. */
function ListEditor({ items, onChange, placeholder }) {
  const [v, setV] = useState('');
  const add = () => { const x = v.trim(); if (x && !items.includes(x)) onChange([...items, x]); setV(''); };
  return (
    <div className="le">
      <div className="le-list">
        {items.map((x, i) => (
          <span key={x + i} className="le-chip" style={{ '--i': i }}>{x}<button type="button" aria-label={'Remove ' + x} onClick={() => onChange(items.filter((_, j) => j !== i))}>×</button></span>
        ))}
        {!items.length && <span className="le-none">Nothing added yet.</span>}
      </div>
      <div className="le-add">
        <input value={v} placeholder={placeholder} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} />
        <button type="button" className="b2" onClick={add} disabled={!v.trim()}><Icon name="plus" />Add</button>
      </div>
    </div>
  );
}

function Card({ id, icon, title, sub, aside, children }) {
  return (
    <section className="ge-card" id={'ge-' + id}>
      <header><span className="ge-ic"><Icon name={icon} /></span><div><h3>{title}</h3>{sub && <p>{sub}</p>}</div>{aside && <div className="ge-aside">{aside}</div>}</header>
      {children}
    </section>
  );
}

/** Owner-only editor for each hostel's gym details, photos, trainers (with logins) and trainer applications. */
export default function GymEditor() {
  const { hostel, saveHostel, applications } = useData();
  const toast = useToast(), [params, setParams] = useSearchParams();
  const sel = HOSTELS.includes(+params.get('hostel')) ? +params.get('hostel') : 1;
  const [f, setF] = useState(() => toForm(hostel(sel)));
  const [saving, setSaving] = useState(false), [active, setActive] = useState('basics');
  useEffect(() => setF(toForm(hostel(sel))), [sel]); // eslint-disable-line react-hooks/exhaustive-deps

  const original = useMemo(() => JSON.stringify(toForm(hostel(sel))), [hostel, sel]);
  const dirty = JSON.stringify(f) !== original;
  const put = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const setT = (i, k, v) => setF((p) => ({ ...p, trainers: p.trainers.map((t, j) => (j === i ? { ...t, [k]: v } : t)) }));
  const addPhotos = async (files) => { try { const imgs = []; for (const file of files) imgs.push(await imageToDataUrl(file, 900)); setF((p) => ({ ...p, images: [...p.images, ...imgs] })); } catch (err) { toast(err.message); } };

  const checks = [f.gymName.trim(), f.timings.trim(), f.types.length, f.equipment.length, f.requirements.length, f.diet.length, f.images.length, f.trainers.some((t) => t.name.trim())];
  const score = Math.round((checks.filter(Boolean).length / checks.length) * 100);

  const switchHostel = (i) => {
    if (dirty && !window.confirm(`Discard unsaved changes to MH-${sel}?`)) return;
    setParams({ hostel: String(i) });
  };
  const save = async () => {
    setSaving(true);
    const trainers = [];
    for (const t of f.trainers) { const { pw, ...rest } = t; if (!rest.name.trim()) continue; if (pw) { rest.pin = await hashPassword(pw); clearPwOverride(rest.username); } trainers.push(rest); }
    saveHostel(sel, { gymName: f.gymName.trim(), timings: f.timings.trim(), types: f.types, equipment: f.equipment, requirements: f.requirements, diet: f.diet, images: f.images, trainers });
    setSaving(false); toast(`MH-${sel} saved`);
  };
  const jump = (id) => { setActive(id); document.getElementById('ge-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const apps = applications.slice().sort((a, b) => b.at - a.at);

  return (
    <Page anim="gym">
      <div className="ge-head" style={{ '--c': hostelColor(sel) }}>
        <div className="ge-title">
          <span className="ge-badge">MH-{sel}</span>
          <div><h2>{f.gymName || `MH-${sel} gym`}</h2><p>{hostel(sel).sample ? 'Sample data. Save once to publish it to students.' : 'Live. Students see this on the hostel page.'}</p></div>
          <div className="ge-score" style={{ '--p': score }}><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" /><circle cx="20" cy="20" r="16" className="v" pathLength="100" /></svg><b>{score}%</b><span>complete</span></div>
        </div>
        <div className="ge-hostels">
          {HOSTELS.map((i) => (
            <button key={i} className={sel === i ? 'on' : ''} style={{ '--c': hostelColor(i) }} onClick={() => switchHostel(i)}>
              <i className={hostel(i).sample ? 'smp' : 'live'} />MH-{i}
            </button>
          ))}
        </div>
      </div>

      <div className="ge-layout">
        <nav className="ge-nav">
          {SECTIONS.map(([id, label, icon]) => (
            <button key={id} className={active === id ? 'on' : ''} onClick={() => jump(id)}><Icon name={icon} />{label}
              {id === 'trainers' && <span>{f.trainers.length}</span>}{id === 'applications' && apps.length > 0 && <span>{apps.length}</span>}
            </button>
          ))}
        </nav>

        <div className="ge-main">
          <Card id="basics" icon="home" title="Basics" sub="The name, hours and training styles students see first.">
            <div className="ge-fields">
              <label className="ge-f"><span>Gym name</span><input value={f.gymName} onChange={(e) => put('gymName', e.target.value)} placeholder="e.g. MH-1 Fitness Zone" /></label>
              <label className="ge-f"><span>Timings</span><input value={f.timings} onChange={(e) => put('timings', e.target.value)} placeholder="5:30–9:00 AM · 5:00–9:30 PM" /></label>
            </div>
            <div className="ge-f"><span>Training styles</span><ListEditor items={f.types} onChange={(v) => put('types', v)} placeholder="Add a style, e.g. CrossFit" /></div>
          </Card>

          <Card id="equipment" icon="dumb" title="Equipment" sub="What the gym has. One item per chip." aside={<em>{f.equipment.length} items</em>}>
            <ListEditor items={f.equipment} onChange={(v) => put('equipment', v)} placeholder="Add equipment, e.g. Squat rack" />
          </Card>

          <Card id="rules" icon="check" title="Rules & requirements" sub="What students need before they walk in." aside={<em>{f.requirements.length} rules</em>}>
            <ListEditor items={f.requirements} onChange={(v) => put('requirements', v)} placeholder="Add a rule, e.g. Carry your ID card" />
          </Card>

          <Card id="diet" icon="food" title="Diet tips" sub="Short, mess-friendly food advice." aside={<em>{f.diet.length} tips</em>}>
            <ListEditor items={f.diet} onChange={(v) => put('diet', v)} placeholder="Add a tip, e.g. Dal and curd at lunch" />
          </Card>

          <Card id="photos" icon="img" title="Gym photos" sub="Bright, wide shots work best." aside={<em>{f.images.length} photos</em>}>
            <label className="ge-drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addPhotos(e.dataTransfer.files); }}>
              <input type="file" accept="image/*" multiple hidden onChange={(e) => addPhotos(e.target.files)} />
              <span className="ge-ic"><Icon name="img" /></span><b>Drop photos here or click to upload</b><small>JPG or PNG · resized automatically</small>
            </label>
            {f.images.length > 0 && (
              <div className="ge-photos">
                {f.images.map((src, k) => (
                  <figure key={k} style={{ '--i': k }}><img src={src} alt="" />
                    <button aria-label="Remove photo" onClick={() => put('images', f.images.filter((_, j) => j !== k))}><Icon name="trash" /></button>
                    {k === 0 && <figcaption>Cover</figcaption>}
                  </figure>
                ))}
              </div>
            )}
          </Card>

          <Card id="trainers" icon="coach" title="Trainers" sub="Profiles students see, plus each trainer's login." aside={<button className="b2" onClick={() => put('trainers', [...f.trainers, { ...BLANK_TRAINER }])}><Icon name="plus" />Add trainer</button>}>
            <div className="ge-trainers">
              {f.trainers.map((t, i) => (
                <div className="ge-tr" key={i} style={{ '--i': i }}>
                  <div className="ge-tr-h">
                    <label className="ge-tr-av" title="Upload photo"><Avatar person={t.photo || t.name ? t : { name: '+' }} /><span><Icon name="cam" /></span>
                      <input type="file" accept="image/*" hidden onChange={async (e) => { const file = e.target.files[0]; if (file) setT(i, 'photo', await imageToDataUrl(file, 320)); }} /></label>
                    <div><b>{t.name || 'New trainer'}</b><small>{t.spec || 'Speciality not set'}</small></div>
                    <button className="ge-x" aria-label="Remove trainer" onClick={() => put('trainers', f.trainers.filter((_, j) => j !== i))}><Icon name="trash" /></button>
                  </div>
                  <div className="ge-fields three">
                    <label className="ge-f"><span>Name</span><input value={t.name} onChange={(e) => setT(i, 'name', e.target.value)} /></label>
                    <label className="ge-f"><span>Speciality</span><input value={t.spec} onChange={(e) => setT(i, 'spec', e.target.value)} placeholder="CrossFit" /></label>
                    <label className="ge-f"><span>Batch / timing</span><input value={t.time} onChange={(e) => setT(i, 'time', e.target.value)} placeholder="Morning batch" /></label>
                  </div>
                  <label className="ge-f"><span>What they do</span><textarea rows="2" value={t.about} onChange={(e) => setT(i, 'about', e.target.value)} /></label>
                  <div className="ge-cred">
                    <span className="ge-cred-h"><Icon name="me" />Login</span>
                    <label className="ge-f"><span>Contact</span><input value={t.contact} onChange={(e) => setT(i, 'contact', e.target.value)} /></label>
                    <label className="ge-f"><span>Username</span><input value={t.username || ''} onChange={(e) => setT(i, 'username', e.target.value)} autoComplete="off" /></label>
                    <label className="ge-f"><span>{t.pin ? 'New password' : 'Password'}</span><input type="password" value={t.pw} onChange={(e) => setT(i, 'pw', e.target.value)} placeholder={t.pin ? 'Leave blank to keep' : 'Set a password'} autoComplete="new-password" /></label>
                  </div>
                </div>
              ))}
              {!f.trainers.length && <div className="act-empty"><b>No trainers yet</b><span>Add the first trainer for MH-{sel}.</span></div>}
            </div>
          </Card>

          <Card id="applications" icon="users" title="Trainer applications" sub="From the “Join the team” form on the cover page." aside={<em>{apps.length}</em>}>
            {apps.length ? <div className="ge-apps">{apps.map((a) => (
              <div className="ge-app" key={a.id}><Avatar person={a} /><div><b>{a.name}<small> · {a.country}</small></b><span>{a.spec} · {a.years} yrs · {a.cert || 'No certification'}</span></div>
                <div className="ge-app-r"><em>{a.hostel === 'any' ? 'Any hostel' : 'MH-' + a.hostel}</em><small>{a.contact}</small></div></div>
            ))}</div> : <div className="act-empty"><b>No applications yet</b><span>They appear here when someone applies.</span></div>}
          </Card>
        </div>
      </div>

      <div className={'ge-bar' + (dirty ? ' show' : '')} role="status">
        <span className="ge-dot" /><div><b>Unsaved changes</b><small>MH-{sel} · students won't see them until you save</small></div>
        <button className="b2" onClick={() => setF(toForm(hostel(sel)))}>Discard</button>
        <button className="b2 p" onClick={save} disabled={saving}><Icon name="check" />{saving ? 'Saving…' : `Save MH-${sel}`}</button>
      </div>
    </Page>
  );
}
