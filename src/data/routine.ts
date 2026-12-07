import { mascots } from '../lib/mascot';
import type { Mascot } from '../lib/mascot';

export type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
  equipment: string;
  sets: number;
  reps: string;
  restSeconds: number;
  notes: string;
  media?: { kind: 'video' | 'image' | 'youtube'; src: string; alt?: string; caption?: string };
  mascotImages?: Record<Mascot, string>;
};

export type ExerciseOptionGroup = {
  label: string;
  options: { label: string; exercise: Exercise }[];
};

export type DayPlan = {
  id: string;
  label: string;
  shortLabel: string;
  shortTitle: string;
  type: 'workout' | 'rest';
  title: string;
  focus: string;
  durationMinutes: number | null;
  groupExercisesByMuscle?: boolean;
  exercises: Exercise[];
  exerciseOptions?: Record<string, ExerciseOptionGroup>;
  notes: string[];
};

export const routineMeta = {
  title: 'The weekly routine',
  description: 'Your weekly split and set counts are confirmed. Some exercise choices, plus rep ranges and rest times, are provisional.',
  isSample: false,
  hasPlaceholderExercises: true,
  progressVersion: 'v2',
};

// The owner supplied the schedule and two working sets per exercise.
// muscleGroup is the primary target used for the six-set count; secondary
// involvement in compound exercises is not counted again.
const placeholderNotes = 'Provisional exercise choice. Rep range and rest time are editable placeholders until the routine owner confirms them.';
function exercise(
  id: string, name: string, muscleGroup: string, equipment: string,
  reps = '8–12', restSeconds = 90, notes = placeholderNotes,
): Exercise {
  return {
    id, name, muscleGroup, equipment, sets: 2, reps, restSeconds, notes,
    mascotImages: {
      kitten: `/demos/pixel/kitten/${id}.webp`,
      bunny: `/demos/pixel/bunny/${id}.webp`,
    },
  };
}

export function exerciseWithMascot(exercise: Exercise, mascot: Mascot): Exercise {
  const src = exercise.mascotImages?.[mascot];
  if (!src) return exercise;

  return {
    ...exercise,
    media: {
      kind: 'image',
      src,
      alt: `${mascots[mascot].animal} demonstrating ${exercise.name.toLowerCase()} with a little green toot cloud by its tail.`,
      caption: mascots[mascot].caption,
    },
  };
}

export const exerciseLibrary: Exercise[] = [
  exercise('smith-incline-press', 'Incline Smith machine press', 'Chest', 'Smith machine', '8–12', 90,
    'Set the bench to a low incline with the head end raised to target the upper chest. Rep range and rest time are provisional.'),
  exercise('machine-chest-press', 'Machine chest press', 'Chest', 'Seated chest press machine', '8–12', 90,
    'Use the seated chest press machine for the second chest exercise. Rep range and rest time are provisional.'),
  exercise('pec-deck-fly', 'Machine chest fly', 'Chest', 'Pec-deck machine', '10–15', 60,
    'Finish the chest block with a seated pec-deck fly before moving to triceps. Rep range and rest time are provisional.'),

  exercise('triceps-pushdown', 'Triceps pushdown', 'Triceps', 'Cable machine with black rope', '10–15', 60,
    'Clip the black rope to the high pulley. Hold one end in each hand, keep your elbows by your sides, and press the rope down toward your thighs. Rep range and rest time are provisional.'),
  exercise('overhead-triceps-extension', 'Overhead cable triceps extension', 'Triceps', 'Cable machine with black rope', '10–15', 60,
    'Face away from the cable machine with one foot forward. Hold one end of the rope in each hand. Keep your upper arms beside your head as you straighten your elbows. Rep range and rest time are provisional.'),
  exercise('lying-triceps-extension', 'Lying dumbbell triceps extension', 'Triceps', 'Dumbbells', '10–15', 60),

  exercise('pull-ups', 'Pull-ups', 'Back', 'Pull-up bar', '8–12', 90,
    'Start the back workout with pull-ups on a fixed bar. Rep range and rest time are provisional.'),
  exercise('lat-pulldown', 'Lat pulldown', 'Back', 'Cable machine'),
  exercise('seated-row', 'Seated cable row', 'Back', 'Cable machine'),

  exercise('biceps-curl', 'Dumbbell curl', 'Biceps', 'Dumbbells', '8–12', 60),
  exercise('incline-curl', 'Incline dumbbell curl', 'Biceps', 'Dumbbells', '8–12', 60),
  exercise('cable-curl', 'Rope cable curl', 'Biceps', 'Cable machine with black rope', '10–15', 60,
    'Clip the black rope to the low pulley. Hold one end in each hand and curl with your palms facing each other. Rep range and rest time are provisional.'),

  exercise('smith-shoulder-press', 'High-incline Smith machine shoulder press', 'Shoulders', 'Smith machine', '8–12', 90,
    'Use a near-upright bench for the shoulder press. Rep range and rest time are provisional.'),
  exercise('single-arm-cable-lateral-raise', 'Single-arm cable lateral raise', 'Shoulders', 'Low cable pulley', '10–15', 60,
    'Do 10–15 reps on each arm before marking the set complete. Rep range and rest time are provisional.'),
  exercise('barbell-upright-row', 'Barbell upright row', 'Shoulders', 'Barbell', '10–15', 60,
    'Hold the bar with both hands and lead with the elbows as you raise it toward shoulder level. Rep range and rest time are provisional.'),
  exercise('rear-delt-fly', 'Rear delt fly', 'Shoulders', 'Machine', '10–15', 60),

  exercise('reverse-curl', 'Reverse barbell curl', 'Forearms', 'Barbell', '10–15', 60),
  exercise('wrist-curl', 'Seated wrist curl', 'Forearms', 'Dumbbells', '12–15', 60),
  exercise('standing-cable-wrist-curl', 'Standing single-arm cable wrist curl', 'Forearms', 'Low cable pulley', '12–15', 60,
    'Face away from the low pulley and hold one handle behind your hip. Let your arm hang freely and curl your palm toward the inside of your forearm. Do 12–15 reps per hand before marking the set complete. Rep range and rest time are provisional.'),

  exercise('lying-leg-curl', 'Lying leg curl', 'Hamstrings', 'Prone leg curl machine', '10–15', 60,
    'Lie face down and bend your knees to bring your heels toward your glutes. This works the hamstrings. Rep range and rest time are provisional.'),
  exercise('leg-extension', 'Leg extension', 'Quads', 'Machine', '10–15', 60),
  exercise('leg-press', 'Leg press', 'Quads', 'Machine', '8–12', 120),
  exercise('hip-adduction', 'Seated hip adduction', 'Inner thighs', 'Hip adduction machine', '12–15', 60,
    'Place the machine pads against the inside of your thighs and bring your knees together against the resistance. Rep range and rest time are provisional.'),
  exercise('hip-abduction', 'Seated hip abduction', 'Outer hips', 'Hip abduction machine', '12–15', 60,
    'Place the machine pads against the outside of your thighs and press your knees apart against the resistance. Rep range and rest time are provisional.'),
  exercise('calf-raise', 'Standing calf raise', 'Calves', 'Machine', '12–15', 60),
  exercise('seated-calf-raise', 'Seated calf raise', 'Calves', 'Seated calf raise machine', '12–15', 60,
    'With the pad over your thighs, press through the balls of your feet to lift your heels. Rep range and rest time are provisional.'),
  exercise('romanian-deadlift', 'Romanian deadlift', 'Hamstrings', 'Dumbbells', '8–12', 120),
  exercise('leg-curl', 'Seated leg curl', 'Hamstrings', 'Machine', '10–15', 60),
];

const byId = new Map(exerciseLibrary.map((item) => [item.id, item]));
function exerciseById(id: string): Exercise {
  const item = byId.get(id);
  if (!item) throw new Error('Unknown exercise ID: ' + id);
  return item;
}

function exercises(...ids: string[]): Exercise[] {
  return ids.map(exerciseById);
}

const chest = ['smith-incline-press', 'machine-chest-press', 'pec-deck-fly'];
const triceps = ['triceps-pushdown', 'overhead-triceps-extension', 'lying-triceps-extension'];
const back = ['pull-ups', 'lat-pulldown', 'seated-row'];
const biceps = ['biceps-curl', 'incline-curl', 'cable-curl'];
const shoulders = ['smith-shoulder-press', 'single-arm-cable-lateral-raise', 'barbell-upright-row', 'rear-delt-fly'];
const forearms = ['reverse-curl', 'wrist-curl', 'standing-cable-wrist-curl'];
const upperNotes = ['Three exercises per muscle group, two working sets each: six sets per muscle group in this session. Some exercise choices, plus rep ranges and rest times, are provisional.'];
const recoveryNotes = ['A scheduled rest day in your confirmed weekly split.'];

export const weekPlan: DayPlan[] = [
  { id: 'monday', label: 'Monday', shortLabel: 'Mon', shortTitle: 'Chest / Tri', type: 'workout', title: 'Chest & triceps', focus: '6 chest sets + 6 triceps sets', durationMinutes: null, exercises: exercises(...chest, ...triceps), notes: upperNotes },
  { id: 'tuesday', label: 'Tuesday', shortLabel: 'Tue', shortTitle: 'Back / Bi', type: 'workout', title: 'Back & biceps', focus: '6 back sets + 6 biceps sets', durationMinutes: null, exercises: exercises(...back, ...biceps), notes: upperNotes },
  { id: 'wednesday', label: 'Wednesday', shortLabel: 'Wed', shortTitle: 'Rest', type: 'rest', title: 'Rest day', focus: 'Time to recharge', durationMinutes: 0, exercises: [], notes: recoveryNotes },
  { id: 'thursday', label: 'Thursday', shortLabel: 'Thu', shortTitle: 'Shldr / FA', type: 'workout', title: 'Shoulders & forearms', focus: '8 shoulder sets + 6 forearm sets', durationMinutes: null, exercises: exercises(...shoulders, ...forearms), notes: ['Four shoulder exercises and three forearm exercises, with two working sets each. Some exercise choices, plus rep ranges and rest times, are provisional.'] },
  { id: 'friday', label: 'Friday', shortLabel: 'Fri', shortTitle: 'Bi / Tri', type: 'workout', title: 'Biceps & triceps', focus: '6 biceps sets + 6 triceps sets', durationMinutes: null, exercises: exercises(...biceps, ...triceps), notes: upperNotes },
  {
    id: 'saturday', label: 'Saturday', shortLabel: 'Sat', shortTitle: 'Legs / Calves', type: 'workout',
    title: 'Legs & calves', focus: '5 exercises, 2 sets each, calves included', durationMinutes: null, groupExercisesByMuscle: false,
    exercises: exercises('lying-leg-curl', 'leg-extension', 'leg-press', 'hip-adduction', 'calf-raise'),
    exerciseOptions: {
      'hip-adduction': {
        label: 'Choose a thigh machine movement',
        options: [
          { label: 'Squeeze in', exercise: exerciseById('hip-adduction') },
          { label: 'Press out', exercise: exerciseById('hip-abduction') },
        ],
      },
      'calf-raise': {
        label: 'Choose a calf raise',
        options: [
          { label: 'Standing', exercise: exerciseById('calf-raise') },
          { label: 'Seated', exercise: exerciseById('seated-calf-raise') },
        ],
      },
    },
    notes: ['Choose one thigh machine movement and one calf raise. Each choice uses the same two set checkboxes in its slot. Rep ranges and rest times are provisional.'],
  },
  { id: 'sunday', label: 'Sunday', shortLabel: 'Sun', shortTitle: 'Rest', type: 'rest', title: 'Rest day', focus: 'A fresh week is next', durationMinutes: 0, exercises: [], notes: recoveryNotes },
];
