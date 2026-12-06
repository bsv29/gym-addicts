// App-wide constants: hostel colours, goals, meals and days.
export const HOSTELS = [1, 2, 3, 4, 5, 6, 7];
export const HOSTEL_COLORS = ['#ff5b3a', '#147a8a', '#e09a00', '#7b3f8c', '#2a6fb0', '#d6457a', '#3f6b57'];
export const hostelColor = (i) => HOSTEL_COLORS[(i - 1) % 7];

export const TRAINING_TYPES = ['Strength', 'Cardio', 'CrossFit', 'Calisthenics', 'Powerlifting', 'Yoga & mobility'];

export const GOALS = { lose: 'Fat loss', gain: 'Muscle gain', fit: 'General fitness', strength: 'Strength', endurance: 'Endurance' };
export const GOAL_COLORS = { lose: '#ff5b3a', gain: '#2f6bff', fit: '#12a87a', strength: '#f59f00', endurance: '#8b5cf6' };
export const GOAL_TAGLINES = {
  lose: 'Burn fat, keep muscle',
  gain: 'Build size and strength',
  fit: 'Feel fitter every week',
  strength: 'Lift heavier, safely',
  endurance: 'Go longer, recover faster',
};

export const MEALS = ['Breakfast', 'Lunch', 'Pre-workout', 'Post-workout', 'Dinner'];
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const BATCHES = ['Morning batch', 'Evening batch', 'Morning & evening'];

// Demo credentials shown on the login page. Replace with a real auth backend before launch.
export const DEMO_ACCOUNTS = {
  owner: { username: 'owner', password: 'owner123' },
  trainer: { username: 'trainer', password: 'trainer123' },
  client: { username: 'client', password: 'client123' },
};
