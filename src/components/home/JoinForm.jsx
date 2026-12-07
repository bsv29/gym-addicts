import { useState } from 'react';
import { HOSTELS, TRAINING_TYPES } from '../../data/constants';
import { useData } from '../../context/DataContext';
import { newId } from '../../utils/crypto';

const EMPTY = { name: '', country: '', spec: TRAINING_TYPES[0], years: 2, cert: '', hostel: 'any', contact: '' };

function Globe() {
  return (
    <svg className="globe" viewBox="0 0 300 300" aria-hidden="true">
      <defs><radialGradient id="gl" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#3a3f8f" /><stop offset="1" stopColor="#062a31" /></radialGradient><clipPath id="gc"><circle cx="150" cy="150" r="100" /></clipPath></defs>
      <circle cx="150" cy="150" r="100" fill="url(#gl)" />
      <g clipPath="url(#gc)" fill="none" stroke="#2fd6a6" strokeOpacity=".45" strokeWidth="1.5">
        {[0, -1.5, -3, -4.5].map((d) => <ellipse key={d} className="mer" cx="150" cy="150" rx="100" ry="100" style={{ animationDelay: d + 's' }} />)}
        <path d="M50 150h200M60 110h180M60 190h180M80 75h140M80 225h140" />
      </g>
      <circle cx="150" cy="150" r="100" fill="none" stroke="#2fd6a6" strokeWidth="2" />
      <ellipse cx="150" cy="150" rx="140" ry="44" fill="none" stroke="#ffffff22" strokeDasharray="4 8" transform="rotate(-20 150 150)" />
      <g className="orbit"><circle cx="290" cy="150" r="9" fill="#5d63f5" /><circle cx="290" cy="150" r="3.5" fill="#fff" /></g>
      <g className="orbit b"><circle cx="20" cy="150" r="7" fill="#2fd6a6" /></g>
      <circle className="pin" cx="118" cy="120" r="5" fill="#5d63f5" /><circle className="pin" cx="190" cy="170" r="5" fill="#5d63f5" style={{ animationDelay: '-.8s' }} /><circle className="pin" cx="150" cy="205" r="5" fill="#5d63f5" style={{ animationDelay: '-1.6s' }} />
      <circle cx="190" cy="170" r="2" fill="#fff" /><text x="198" y="166" fontFamily="Barlow, sans-serif" fontWeight="700" fontSize="13" fill="#fff">VIT-AP</text>
    </svg>
  );
}

/** "Trainers from anywhere" application form. Applications appear in the owner's Gym editor. */
export default function JoinForm() {
  const { addApplication } = useData();
  const [f, setF] = useState(EMPTY), [msg, setMsg] = useState(['', false]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.country.trim() || !f.contact.trim()) return setMsg(['Please fill in your name, country and contact.', true]);
    addApplication({ ...f, id: newId('a'), years: +f.years || 0, at: Date.now() });
    setF(EMPTY); setMsg(['Application received. The platform owner will be in touch.', false]);
  };
  return (
    <div className="join" id="join">
      <div className="rv">
        <Globe />
        <p className="kick" style={{ color: 'var(--yel)' }}>Join the team</p>
        <h2 style={{ fontSize: 'clamp(30px,3.6vw,44px)' }}>Trainers from anywhere in the world, welcome</h2>
        <p style={{ color: '#dcdde9', margin: 0 }}>Wherever you trained and wherever you're from, if you're a qualified coach you can apply to train students at a VIT-AP hostel gym.</p>
        <ul className="perks"><li>Coach motivated students across seven hostel gyms</li><li>Tell us the hostel and batch you'd like to run</li><li>Your profile reaches every student on GymAddicts</li></ul>
      </div>
      <form className="jf rv" onSubmit={submit}>
        <h3>Apply to coach</h3><p className="small muted" style={{ margin: '4px 0 0' }}>The platform owner reviews every application.</p>
        <div className="g2"><div><label htmlFor="jN">Full name</label><input id="jN" value={f.name} onChange={set('name')} required /></div><div><label htmlFor="jC">Country</label><input id="jC" value={f.country} onChange={set('country')} placeholder="India" required /></div></div>
        <div className="g2"><div><label htmlFor="jS">Speciality</label><select id="jS" value={f.spec} onChange={set('spec')}>{TRAINING_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div><div><label htmlFor="jY">Years coaching</label><input id="jY" type="number" min="0" max="60" value={f.years} onChange={set('years')} /></div></div>
        <label htmlFor="jCert">Certification</label><input id="jCert" value={f.cert} onChange={set('cert')} placeholder="e.g. a recognised personal-trainer certificate" />
        <div className="g2"><div><label htmlFor="jH">Preferred hostel</label><select id="jH" value={f.hostel} onChange={set('hostel')}><option value="any">Any hostel</option>{HOSTELS.map((i) => <option key={i} value={i}>MH-{i}</option>)}</select></div><div><label htmlFor="jE">Email or phone</label><input id="jE" value={f.contact} onChange={set('contact')} required /></div></div>
        <button className="btn solid" style={{ width: '100%', marginTop: 18 }}>Send application</button>
        <p className={'msg' + (msg[1] ? ' err' : '')}>{msg[0]}</p>
      </form>
    </div>
  );
}
