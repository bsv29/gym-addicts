import Icon from '../../../components/common/Icon';
import { bmiLabel, bmiPosition, bmiText, bmiValue } from '../../../utils/fitness';

export default function ProfileStep({ w, set, onPhoto }) {
  const b = bmiValue(w);
  const num = (k) => (e) => set({ [k]: +e.target.value || 0 });
  return (
    <>
      <h2>Who is the client?</h2><p>Basic details and a profile photo.</p>
      <div className="ph0">
        <label title="Upload photo">{w.photo ? <img src={w.photo} alt="" /> : <Icon name="img" />}<input type="file" accept="image/*" hidden onChange={onPhoto} /></label>
        <div><b>Profile photo</b><div className="small muted">Tap the square to upload. JPG or PNG.</div></div>
      </div>
      <div className="g2">
        <div className="fld"><label htmlFor="wN">Full name</label><input id="wN" value={w.name} onChange={(e) => set({ name: e.target.value })} placeholder="e.g. Ravi Teja" /></div>
        <div className="fld"><label htmlFor="wA">Age</label><input id="wA" type="number" min="12" max="90" value={w.age} onChange={num('age')} /></div>
        <div className="fld"><label htmlFor="wH">Height (cm)</label><input id="wH" type="number" min="100" max="230" value={w.height} onChange={num('height')} /></div>
        <div className="fld"><label htmlFor="wW">Weight (kg)</label><input id="wW" type="number" min="25" max="250" value={w.weight} onChange={num('weight')} /></div>
      </div>
      <div className="gauge">
        <div className="gt"><span>BMI</span><span>{bmiText(w)} · {bmiLabel(b)}</span></div>
        <div className="gb"><span className="gm" style={{ left: bmiPosition(b) + '%' }} /></div>
        <div className="gl"><span>15</span><span>18.5</span><span>25</span><span>30</span><span>35</span></div>
      </div>
    </>
  );
}
