// Sidebar items per role: [path, label, icon] or [groupTitle].
export const NAV = {
  owner: [['Workspace'], ['/app', 'Overview', 'spark'], ['/app/blocks', 'Hostel blocks', 'grid'], ['/app/clients', 'Clients', 'users'], ['/app/trainers', 'Trainers', 'coach'], ['/app/new-client', 'New client', 'plus'],
    ['Manage'], ['/app/gym-editor', 'Gym editor', 'edit'], ['/app/hostels', 'Hostel pages', 'home']],
  trainer: [['Coaching'], ['/app', 'Overview', 'spark'], ['/app/clients', 'My clients', 'users'], ['/app/new-client', 'New client', 'plus'], ['/app/block', 'My block', 'grid'], ['Account'], ['/app/profile', 'My profile', 'me']],
  client: [['My plan'], ['/app', 'Today', 'spark'], ['/app/workout', 'Workout plan', 'dumb'], ['/app/diet', 'Diet plan', 'food'], ['/app/progress', 'Food progress', 'cam'], ['/app/trainer', 'My trainer', 'coach'], ['/app/gym', 'My hostel gym', 'home']],
};

export function pageTitle(pathname, role) {
  const flat = NAV[role].filter((x) => x.length === 3);
  const exact = flat.find(([p]) => p === pathname);
  if (exact) return exact[1];
  if (pathname.endsWith('/edit')) return 'Edit client';
  if (pathname.startsWith('/app/clients/')) return 'Client';
  if (pathname.startsWith('/app/hostels')) return 'Hostel pages';
  if (pathname.startsWith('/app/activity')) return 'Activity log';
  const prefix = flat.filter(([p]) => p !== '/app' && pathname.startsWith(p)).sort((a, b) => b[0].length - a[0].length)[0];
  return prefix ? prefix[1] : 'Overview';
}
