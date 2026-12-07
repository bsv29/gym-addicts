// Sample audit-trail entries so the owner's Audit trail is not empty on a fresh install.
// Times are relative to "now" when first generated, then saved like real entries.
const TRAINERS = [
  ['Jammi Bharath Chandra', 2, 'trainer'], ['Ravi Kumar', 1, 'ravi.k'], ['Arjun Reddy', 3, 'arjun.r'],
  ['Deepak M', 4, 'deepak.m'], ['Mahesh Babu', 5, 'mahesh.b'], ['Anil Kumar', 7, 'anil.k'],
];
const CLIENTS = [
  ['Demo Client', 2, 'client', 'demo'], ['Sai Teja', 1, 'saiteja'], ['Rahul Varma', 3, 'rahulv'],
  ['Karthik N', 4, 'karthikn'], ['Vamsi Krishna', 6, 'vamsik'], ['Harsha P', 2, 'harshap'],
];
const T_ACTIONS = [
  ['view', 'Opened Overview'], ['view', 'Opened My clients'], ['client', 'Updated client Sai Teja'],
  ['client', 'Added client Rahul Varma'], ['view', 'Opened My block'], ['gym', 'Updated the MH-2 gym page'],
  ['client', 'Updated client Harsha P'], ['view', 'Opened My profile'],
];
const C_ACTIONS = [
  ['view', 'Opened Today'], ['meal', 'Ate Breakfast (with photo)'], ['view', 'Opened Diet plan'],
  ['meal', 'Ate Lunch'], ['view', 'Opened Workout plan'], ['meal', 'Skipped Pre-workout'],
  ['meal', 'Ate Dinner (with photo)'], ['view', 'Opened Food progress'], ['view', 'Opened My trainer'],
];

export function sampleActivity(now = Date.now()) {
  const out = [];
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const session = (who, actions, start) => {
    let t = start;
    out.push({ ...who, type: 'login', action: 'Logged in', at: t });
    const n = 2 + Math.floor(rnd() * 4);
    for (let k = 0; k < n; k++) { t += (1 + rnd() * 6) * 60e3; const [type, action] = actions[Math.floor(rnd() * actions.length)]; out.push({ ...who, type, action, at: t }); }
    if (rnd() > 0.3) out.push({ ...who, type: 'logout', action: 'Logged out', at: t + (2 + rnd() * 8) * 60e3 });
  };
  for (let day = 0; day < 5; day++) {
    const base = now - day * 864e5;
    TRAINERS.forEach(([name, hostel, username], i) => {
      if (rnd() < 0.35) return;
      session({ role: 'trainer', name, hostel, username }, T_ACTIONS, base - (2 + i * 1.3 + rnd() * 3) * 36e5);
    });
    CLIENTS.forEach(([name, hostel, username, clientId], i) => {
      if (rnd() < 0.3) return;
      session({ role: 'client', name, hostel, username, clientId: clientId || username }, C_ACTIONS, base - (1 + i * 1.1 + rnd() * 4) * 36e5);
    });
  }
  return out.filter((e) => e.at < now).sort((a, b) => b.at - a.at).map((e, k) => ({ ...e, id: 'smp' + k, sample: true }));
}
