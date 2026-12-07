// App-wide constants: hostel colours, goals, meals and days.
export const HOSTELS = [1, 2, 3, 4, 5, 6, 7];
export const HOSTEL_COLORS = ['#5d63f5', '#22b59a', '#3ba7f0', '#9b7bff', '#6f7f99', '#d9688a', '#46c2d6'];
export const hostelColor = (i) => HOSTEL_COLORS[(i - 1) % 7];

export const TRAINING_TYPES = ['Strength', 'Cardio', 'CrossFit', 'Calisthenics', 'Powerlifting', 'Yoga & mobility'];

export const GOALS = { lose: 'Fat loss', gain: 'Muscle gain', fit: 'General fitness', strength: 'Strength', endurance: 'Endurance' };
export const GOAL_COLORS = { lose: '#5d63f5', gain: '#3ba7f0', fit: '#22b59a', strength: '#9b7bff', endurance: '#6f7f99' };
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
