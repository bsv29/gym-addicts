import { useState } from 'react';
import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useStreak } from '../../hooks/useStreak';
import { MEALS } from '../../data/constants';
import { today } from '../../utils/date';
import { compliance } from '../../utils/fitness';
import { imageToDataUrl } from '../../utils/image';
import { newId } from '../../utils/crypto';
import { Box, Polaroid } from '../../components/common/AppBits';
import Ring from '../../components/charts/Ring';
import Empty from '../../components/common/Empty';
import Icon from '../../components/common/Icon';

export default function Progress() {
  const { me: c } = useAuth();
  const { progress, addProgress } = useData();
  const toast = useToast(), streak = useStreak(c.id);
  const [meal, setMeal] = useState(MEALS[0]), [ate, setAte] = useState(true), [photo, setPhoto] = useState(''), [date, setDate] = useState(today()), [note, setNote] = useState('');
  const logs = progress.filter((p) => p.client === c.id).sort((a, b) => b.at - a.at);
  const onPhoto = async (e) => { const f = e.target.files[0]; if (!f) return; try { setPhoto(await imageToDataUrl(f, 640)); } catch (err) { toast(err.message || 'Photo upload failed'); } };
  const save = () => {
    addProgress({ id: newId('p'), client: c.id, date: date || today(), meal, ate, photo, note: note.trim(), at: Date.now() });
    setPhoto(''); setNote(''); toast('Meal logged');
  };
  return (
    <Page anim="progress"><div className="bento">
      <Box span="s8" title="Log a meal" aside={`${logs.filter((p) => p.date === today()).length} logged today`}>
        <div className="fld"><label>Meal</label><div className="seg2">{MEALS.map((m) => <button key={m} className={meal === m ? 'on' : ''} onClick={() => setMeal(m)}>{m}</button>)}</div></div>
        <div className="g2" style={{ marginTop: 14 }}>
          <div className="fld"><label>Did you eat it?</label><div className="seg2"><button className={ate ? 'on' : ''} onClick={() => setAte(true)}>Ate it</button><button className={ate ? '' : 'on'} onClick={() => setAte(false)}>Skipped</button></div></div>
          <div className="fld"><label htmlFor="pD">Date</label><input id="pD" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
        </div>
        <div className="g2" style={{ marginTop: 14 }}>
          <div className="fld"><label>Food photo</label><label className="drop">{photo ? <img src={photo} alt="" /> : <Icon name="img" />}<span>{photo ? 'Photo added · tap to change' : 'Tap to add a photo of your plate'}</span><input type="file" accept="image/*" hidden onChange={onPhoto} /></label></div>
          <div className="fld"><label htmlFor="pN">Note</label><input id="pN" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. 2 eggs, extra dal" /></div>
        </div>
        <div style={{ marginTop: 16 }}><button className="b2 p" onClick={save}><Icon name="check" />Save log</button></div>
      </Box>
      <Box i={1} span="s4" title="Compliance" aside="all time">
        <div style={{ display: 'grid', placeItems: 'center' }}><Ring value={compliance(logs)} max={100} label="eaten" color="#12a87a" /></div>
        <div className="stat4" style={{ marginTop: 14 }}><div><span>Logs</span><b>{logs.length}</b></div><div><span>Streak</span><b>{streak}d</b></div></div>
      </Box>
      <Box i={2} title="Your food wall" aside="newest first">
        {logs.length ? <div className="pols">{logs.map((p, i) => <Polaroid key={p.id} p={p} i={i} />)}</div> : <Empty icon="cam">Your logged meals will appear here.</Empty>}
      </Box>
    </div></Page>
  );
}
