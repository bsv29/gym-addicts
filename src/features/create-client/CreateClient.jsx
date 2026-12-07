import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Page } from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import Icon from '../../components/common/Icon';
import MemberCard from './MemberCard';
import ProfileStep from './steps/ProfileStep';
import HostelStep from './steps/HostelStep';
import GoalStep from './steps/GoalStep';
import DietStep from './steps/DietStep';
import RoutineStep from './steps/RoutineStep';
import ReviewStep from './steps/ReviewStep';
import { generateDiet, generateRoutineDays, routineToText } from '../../utils/plans';
import { splitLines } from '../../utils/fitness';
import { clearPwOverride, hashPassword, newId } from '../../utils/crypto';
import { imageToDataUrl } from '../../utils/image';

const STEPS = ['Profile', 'Hostel & trainer', 'Goal & budget', 'Diet plan', 'Workout plan', 'Login & review'];

/** Six-step wizard to create a client or edit an existing one (route /app/clients/:id/edit). */
export default function CreateClient() {
  const { id } = useParams();
  const { session } = useAuth();
  const { clients, hostel, saveClient } = useData();
  const toast = useToast(), nav = useNavigate();
  const editing = id ? clients[id] : null;
  const locked = session.role === 'trainer' ? { hostel: session.hostel, name: session.name } : null;
  const initial = useMemo(() => editing
    ? { ...editing, password: '', routineDays: splitLines(editing.routine).map((x) => x[1]) }
    : { id: '', username: '', pin: '', name: '', age: 20, weight: 65, height: 170, budget: 2000, hostel: locked?.hostel || 1, timings: 'Morning batch', goal: 'lose', trainer: locked?.name || '', photo: '', dietMode: 'budget', diet: '', routineDays: [], password: '' },
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [id]);
  const [w, setW] = useState(initial), [step, setStep] = useState(0), [dir, setDir] = useState(1);
  if (id && !editing) return <Navigate to="/app/clients" replace />;
  if (editing && locked && (editing.hostel !== locked.hostel || editing.trainer !== locked.name)) return <Navigate to="/app/clients" replace />;

  const set = (patch) => setW((p) => ({ ...p, ...patch }));
  const done = [!!w.name.trim(), !!w.trainer, !!w.goal, !!w.diet, w.routineDays.some(Boolean), !!(w.username && (w.password || w.pin))];
  const go = (n) => {
    if (n > step && step === 0 && !w.name.trim()) return toast("Enter the client's name.");
    if (n > step && step === 1 && !w.trainer) return toast('Pick a trainer.');
    const patch = {};
    if (n >= 3 && !w.diet) patch.diet = generateDiet(w, w.dietMode, hostel(w.hostel));
    if (n >= 4 && !w.routineDays.some(Boolean)) patch.routineDays = generateRoutineDays(w.goal);
    set(patch); setDir(n > step ? 1 : -1); setStep(Math.max(0, Math.min(STEPS.length - 1, n))); scrollTo({ top: 0, behavior: 'smooth' });
  };
  const onPhoto = async (e) => { const f = e.target.files[0]; if (!f) return; try { set({ photo: await imageToDataUrl(f, 320) }); } catch (err) { toast(err.message || 'Photo upload failed'); } };
  const save = async () => {
    if (!w.name.trim()) return setStep(0), toast("Enter the client's name.");
    if (!w.trainer) return setStep(1), toast('Pick a trainer.');
    const un = w.username.trim().toLowerCase();
    if (!un) return toast('Set a username.');
    if (!editing && !w.password) return toast('Set a password.');
    if (['owner', 'trainer'].includes(un) || Object.values(clients).some((c) => c.username.toLowerCase() === un && c.id !== w.id)) return toast('That username is taken.');
    const { password, routineDays, ...rest } = w;
    const client = { ...rest, username: w.username.trim(), name: w.name.trim(), routine: routineToText(routineDays), diet: w.diet || generateDiet(w, w.dietMode, hostel(w.hostel)), id: w.id && w.id !== 'demo' ? w.id : newId('c'), at: w.at || Date.now() };
    if (password) { client.pin = await hashPassword(password); clearPwOverride(client.username); }
    saveClient(client); toast(editing ? 'Client updated' : 'Client created'); nav('/app/clients/' + client.id);
  };

  const bodies = [
    <ProfileStep w={w} set={set} onPhoto={onPhoto} />,
    <HostelStep w={w} set={set} hostel={hostel} lockedTo={locked} />,
    <GoalStep w={w} set={set} />,
    <DietStep w={w} set={set} regenerate={(mode) => set({ dietMode: mode, diet: generateDiet(w, mode, hostel(w.hostel)) })} />,
    <RoutineStep w={w} set={set} regenerate={() => set({ routineDays: generateRoutineDays(w.goal) })} />,
    <ReviewStep w={w} set={set} editing={!!editing} />,
  ];
  return (
    <Page anim="create">
      <div className="wz">
        <section className="bx" style={{ padding: 24 }}>
          <div className="stp">
            <span className="pf" style={{ width: `calc((100% - 36px) * ${step / (STEPS.length - 1)})` }} />
            {STEPS.map((s, i) => <button key={s} className={i === step ? 'on' : done[i] && i < step ? 'dn' : ''} onClick={() => go(i)}><i>{done[i] && i < step ? '✓' : i + 1}</i><span>{s}</span></button>)}
          </div>
          <div className="wbody"><div className={'wst ' + (dir > 0 ? 'fw' : 'bw')} key={step}>{bodies[step]}</div></div>
          <div className="wfoot">
            <button className="b2" disabled={!step} onClick={() => go(step - 1)}><Icon name="back" />Back</button>
            <span className="small muted">Step {step + 1} of {STEPS.length}</span>
            {step < STEPS.length - 1
              ? <button className="b2 p" onClick={() => go(step + 1)}>Continue<Icon name="next" /></button>
              : <button className="b2 p" onClick={save}><Icon name="check" />{editing ? 'Save changes' : 'Create client'}</button>}
          </div>
        </section>
        <aside>
          <MemberCard w={w} />
          <ul className="chk">{STEPS.map((s, i) => <li key={s} className={done[i] ? 'ok' : ''}><i />{s}</li>)}</ul>
        </aside>
      </div>
    </Page>
  );
}
