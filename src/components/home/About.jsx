const FEATURES = [
  ['Gym details', 'Gym type, full equipment list, morning and evening timings, photos and entry rules for MH-1 to MH-7.', <svg viewBox="0 0 48 48" key="a"><rect x="4" y="20" width="40" height="8" rx="3" fill="var(--navy)" /><rect x="6" y="10" width="9" height="28" rx="3" fill="var(--red)" /><rect x="33" y="10" width="9" height="28" rx="3" fill="var(--red)" /></svg>],
  ['Expert trainers', "Every trainer's speciality, batch, what they coach and how to reach them, hostel by hostel.", <svg viewBox="0 0 48 48" key="b"><circle cx="24" cy="15" r="9" fill="var(--yel)" /><path d="M6 44c2-12 9-17 18-17s16 5 18 17z" fill="var(--navy)" /></svg>],
  ['Diet guidance', 'Practical, mess-friendly food plans built around your budget or your hostel mess.', <svg viewBox="0 0 48 48" key="c"><path d="M24 6c10 6 14 14 14 22a14 14 0 0 1-28 0c0-8 4-16 14-22z" fill="var(--red)" /><path d="M24 20v22" stroke="var(--navy)" strokeWidth="3" /></svg>],
  ['Daily progress', 'Clients log every meal with a photo; trainers see who is on track at a glance.', <svg viewBox="0 0 48 48" key="d"><circle cx="24" cy="24" r="18" fill="none" stroke="var(--line)" strokeWidth="5" /><circle cx="24" cy="24" r="18" fill="none" stroke="var(--red)" strokeWidth="5" strokeDasharray="80 120" transform="rotate(-90 24 24)" strokeLinecap="round" /><circle cx="24" cy="24" r="5" fill="var(--yel)" /></svg>],
];
const STEPS = [
  ['Get your login', 'The platform owner creates your account with your details, goal and trainer.'],
  ['Open your plan', 'See your diet plan and your day-by-day workout routine.'],
  ['Train with your coach', 'Your trainer runs your batch and adjusts your plan.'],
  ['Log and improve', 'Snap every meal, keep your streak, watch your compliance grow.'],
];
const FAQ = [
  ['Who can use GymAddicts?', 'Students staying in MH-1 to MH-7 at VIT-AP. The platform owner sets up each account.'],
  ['How do I get a login?', "Ask the platform owner or your hostel gym desk. Access rules and any fees are set by each hostel; check your hostel's requirements."],
  ['Who sets my diet and workout plan?', 'Your trainer or the platform owner, based on your goal, budget and hostel mess. They can update it any time.'],
  ['Can I see other hostel gyms?', 'Yes. Once you are logged in you can open the profile of any of the seven hostel gyms.'],
];
export default function About() {
  return (
    <div className="band" id="about"><div className="wrap">
      <div className="ab-top">
        <div>
          <p className="kick rv">About GymAddicts</p>
          <h2 className="rv">Every hostel gym on campus, organised in one place</h2>
          <p className="lede rv">Each of the seven men's hostels at VIT-AP runs its own gym, with its own equipment, timings and trainers. Until now you had to walk in to find out what each one offered.</p>
          <p className="lede rv">GymAddicts puts all seven side by side, connects every client with a trainer, and turns their goal into a diet plan and a weekly routine they can follow and track.</p>
        </div>
        <div className="mission rv"><b>Our mission</b><p>Make every hostel gym easy to find, easy to start and easy to stick with.</p></div>
      </div>
      <div className="about">{FEATURES.map(([t, d, ic]) => <div className="tile rv" key={t}>{ic}<h3>{t}</h3><p className="muted">{d}</p></div>)}</div>
      <div className="journey"><p className="kick rv">Getting started</p><h2 className="rv">From login to first set in four steps</h2>
        <div className="jl rv">{STEPS.map(([t, d], i) => <div key={t}><i>{i + 1}</i><b>{t}</b><span className="muted">{d}</span></div>)}</div></div>
      <div className="journey"><p className="kick rv">Questions</p><h2 className="rv">Good to know</h2>
        <div className="faq rv">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div>
    </div></div>
  );
}
