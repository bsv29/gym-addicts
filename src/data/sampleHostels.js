// Sample gym data shown until the platform owner saves real details for a hostel.
import { TRAINING_TYPES } from './constants';

const NAMES = [
  ['Ravi Kumar', 'Pranav S'], ['Jammi Bharath Chandra', 'Imran Shaik'], ['Arjun Reddy', 'Nikhil Rao'],
  ['Kiran Varma', 'Deepak M'], ['Mahesh Babu', 'Rahul Jain'], ['Vikram Rao', 'Sandeep K'], ['Sai Teja', 'Anil Kumar'],
];

export const ROLE_TEXT = {
  Strength: 'Plans strength programmes, teaches squat, bench and deadlift form and tracks progress.',
  Cardio: 'Runs conditioning circuits and treadmill sessions for fat loss and stamina.',
  CrossFit: 'Coaches high-intensity WODs and Olympic-lift basics in small groups.',
  Calisthenics: 'Teaches bodyweight skills: pull-ups, dips, handstands and core control.',
  Powerlifting: 'Coaches heavy compound lifts with safe spotting and periodised plans.',
  'Yoga & mobility': 'Leads mobility and stretching sessions to prevent injury and aid recovery.',
};

export function sampleHostel(i) {
  const types = [TRAINING_TYPES[i % 6], TRAINING_TYPES[(i + 1) % 6], TRAINING_TYPES[(i + 3) % 6]];
  return {
    sample: true,
    gymName: `MH-${i} Fitness Zone`,
    timings: i % 2 ? '5:30–9:00 AM · 5:00–9:30 PM' : '6:00–9:30 AM · 4:30–10:00 PM',
    types,
    equipment: ['Dumbbells 2.5–40 kg', 'Flat & incline benches', 'Squat rack with Olympic bar', i % 2 ? 'Treadmills ×4' : 'Cross-trainers ×3', 'Cable crossover', 'Pull-up & dip station'],
    requirements: ['Carry your hostel ID card', 'Sports shoes only, no slippers', 'Bring your own towel', 'Re-rack weights after use', 'Register with the trainer in week one'],
    diet: ['Add eggs or paneer from the mess to breakfast', 'Choose dal, curd and sprouts at lunch', 'Eat a banana or peanut chikki 45 min before training', 'Drink 3–4 litres of water a day'],
    trainers: NAMES[i - 1].map((name, k) => ({
      name, spec: types[k], time: k ? 'Evening batch' : 'Morning batch', about: ROLE_TEXT[types[k]],
      contact: 'At the hostel gym desk', photo: '', username: '', pin: '',
    })),
    images: [],
  };
}
