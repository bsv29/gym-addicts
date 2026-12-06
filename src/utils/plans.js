// Generates a starting diet plan and weekly routine that the owner or trainer can then edit.
import { DAYS } from '../data/constants';

export function generateDiet(client, mode, hostel) {
  const b = +client.budget || 2000, t = b < 1500 ? 0 : b < 3500 ? 1 : 2, cut = client.goal === 'lose';
  const P = [
    ['2 boiled eggs from the mess', 'roasted chana 50 g', 'peanuts 30 g'],
    ['2 eggs + 1 glass milk', 'paneer 100 g', 'curd bowl'],
    ['whey protein shake', 'paneer or chicken 150 g', 'Greek yogurt'],
  ][t];
  if (mode === 'budget') {
    return [
      `Breakfast: mess breakfast + ${P[0]}`,
      `Mid-morning: 1 banana${t ? ' + 1 glass milk' : ''}`,
      `Lunch: mess lunch, extra dal, ${cut ? 'half rice and extra salad' : 'full rice + curd'}`,
      `Pre-workout: ${['peanut chikki', 'banana + black coffee', 'oats with banana'][t]}`,
      `Post-workout: ${P[1]}`,
      `Dinner: mess dinner, ${cut ? '2 chapati, skip fried items' : '3–4 chapati + sabzi + ' + P[2]}`,
      `Water: ${cut ? '3.5' : '3'} litres a day`,
    ].join('\n');
  }
  return [
    `Breakfast: idli, dosa or upma from the MH-${client.hostel} mess + eggs or sprouts if served`,
    `Lunch: rice ${cut ? '(half portion)' : '(full portion)'}, dal, sabzi, curd`,
    `Snacks: ${cut ? 'skip fried mess snacks, take fruit' : 'mess snacks + a banana'}`,
    `Dinner: chapati ${cut ? '×2' : '×4'}, dal, sabzi; non-veg on mess non-veg days`,
    ...(hostel?.diet || []).map((x) => 'Tip: ' + x),
  ].join('\n');
}

const ROUTINES = {
  lose: ['Full body circuit + 20 min cardio', 'HIIT 25 min + core', 'Upper body + 15 min incline walk', 'Brisk walk or cycle 40 min', 'Lower body + core', 'Circuit training 45 min', 'Rest + stretching 20 min'],
  gain: ['Push: chest, shoulders, triceps', 'Pull: back, biceps', 'Legs: squats, lunges, calves', 'Rest + mobility', 'Push (heavy)', 'Pull (heavy) + core', 'Rest'],
  strength: ['Squat 5×5 + accessories', 'Bench press 5×5 + rows', 'Rest', 'Deadlift 3×5 + core', 'Overhead press 5×5 + pull-ups', 'Light technique day', 'Rest'],
  endurance: ['Run 30 min easy', 'Circuit + core', 'Intervals 8×1 min', 'Rest', 'Tempo run 25 min', 'Long cardio 45 min', 'Rest'],
  fit: ['Full body', 'Cardio 30 min', 'Upper body', 'Rest', 'Lower body', 'Yoga & mobility', 'Rest'],
};
export const generateRoutineDays = (goal) => [...(ROUTINES[goal] || ROUTINES.fit)];
export const routineToText = (days) => days.map((x, i) => (x ? `${DAYS[i]}: ${x}` : '')).filter(Boolean).join('\n');
