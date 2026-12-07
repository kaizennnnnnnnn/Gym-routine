import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import test from 'node:test';
import { exerciseLibrary, exerciseWithMascot, routineMeta, weekPlan } from './routine';
import type { Exercise } from './routine';
import { countTotalSets } from '../lib/progress';
import { mascotForDate, mascots } from '../lib/mascot';

test('the weekly split follows the confirmed five-workout, two-rest-day schedule', () => {
  assert.deepEqual(weekPlan.map(({ id, type, title }) => ({ id, type, title })), [
    { id: 'monday', type: 'workout', title: 'Chest & triceps' },
    { id: 'tuesday', type: 'workout', title: 'Back & biceps' },
    { id: 'wednesday', type: 'rest', title: 'Rest day' },
    { id: 'thursday', type: 'workout', title: 'Shoulders & forearms' },
    { id: 'friday', type: 'workout', title: 'Biceps & triceps' },
    { id: 'saturday', type: 'workout', title: 'Legs & calves' },
    { id: 'sunday', type: 'rest', title: 'Rest day' },
  ]);
  assert.equal(weekPlan.filter(day => day.type === 'workout').length, 5);
  for (const day of weekPlan.filter(day => day.type === 'rest')) {
    assert.deepEqual(day.exercises, []);
    assert.equal(countTotalSets(day), 0);
  }
  assert.equal(routineMeta.isSample, false);
  assert.equal(routineMeta.hasPlaceholderExercises, true);
});

test('upper-body days have the intended exercise count per muscle and two sets per exercise', () => {
  const expectedMuscles: Record<string, Record<string, number>> = {
    monday: { Chest: 3, Triceps: 3 },
    tuesday: { Back: 3, Biceps: 3 },
    thursday: { Shoulders: 4, Forearms: 3 },
    friday: { Biceps: 3, Triceps: 3 },
  };
  for (const [dayId, exerciseCounts] of Object.entries(expectedMuscles)) {
    const day = weekPlan.find(item => item.id === dayId);
    assert.ok(day, dayId + ' exists');
    const totalExercises = Object.values(exerciseCounts).reduce((total, count) => total + count, 0);
    assert.equal(day.exercises.length, totalExercises, dayId + ' exercise count');
    assert.equal(countTotalSets(day), totalExercises * 2, dayId + ' working sets');
    assert.ok(day.exercises.every(exercise => exercise.sets === 2), dayId + ' uses two sets per exercise');
    assert.deepEqual([...new Set(day.exercises.map(exercise => exercise.muscleGroup))].sort(), Object.keys(exerciseCounts).sort());
    for (const [muscleGroup, count] of Object.entries(exerciseCounts)) {
      const exercises: Exercise[] = day.exercises.filter(exercise => exercise.muscleGroup === muscleGroup);
      assert.equal(exercises.length, count, dayId + ' exercise count for ' + muscleGroup);
    }
  }
});

test('Monday starts with the confirmed chest exercises in order', () => {
  const monday = weekPlan.find(day => day.id === 'monday');
  assert.ok(monday);
  assert.deepEqual(monday.exercises.slice(0, 3).map(exercise => exercise.id), [
    'smith-incline-press', 'machine-chest-press', 'pec-deck-fly',
  ]);
  assert.equal(monday.exercises[2].equipment, 'Pec-deck machine');
  assert.ok(monday.exercises.slice(3).every(exercise => exercise.muscleGroup === 'Triceps'));
});

test('Tuesday opens with pull-ups followed by lat pulldown and seated cable row', () => {
  const tuesday = weekPlan.find(day => day.id === 'tuesday');
  assert.ok(tuesday);
  assert.deepEqual(tuesday.exercises.slice(0, 3).map(exercise => exercise.id), [
    'pull-ups', 'lat-pulldown', 'seated-row',
  ]);
});

test('Thursday ends with forearms led by reverse barbell curl', () => {
  const thursday = weekPlan.find(day => day.id === 'thursday');
  assert.ok(thursday);
  assert.deepEqual(thursday.exercises.slice(0, 4).map(exercise => exercise.id), [
    'smith-shoulder-press', 'single-arm-cable-lateral-raise', 'barbell-upright-row', 'rear-delt-fly',
  ]);
  assert.deepEqual(thursday.exercises.slice(4).map(exercise => exercise.id), [
    'reverse-curl', 'wrist-curl', 'standing-cable-wrist-curl',
  ]);
});

test('each mascot has its own banner and illustration for every exercise', () => {
  const sources = new Set<string>();
  for (const mascot of ['kitten', 'bunny'] as const) {
    assert.ok(statSync(new URL(`../../public${mascots[mascot].banner}`, import.meta.url)).size > 0);
    for (const item of exerciseLibrary) {
      const { id, media } = exerciseWithMascot(item, mascot);
      assert.ok(media?.kind === 'image', id + ' has an image preview');
      assert.equal(media.src, `/demos/pixel/${mascot}/${id}.webp`);
      assert.ok(media.alt?.includes(mascot), id + ' identifies its mascot in the alternative text');
      assert.ok(statSync(new URL(`../../public${media.src}`, import.meta.url)).size > 0);
      sources.add(media.src);
    }
  }
  assert.equal(sources.size, exerciseLibrary.length * 2);
});

test('mascots alternate by calendar date, including across weeks and years', () => {
  assert.equal(mascotForDate(new Date(2026, 11, 7, 0, 1)), 'kitten');
  assert.equal(mascotForDate(new Date(2026, 11, 7, 23, 59)), 'kitten');
  assert.equal(mascotForDate(new Date(2026, 11, 8)), 'bunny');
  assert.equal(mascotForDate(new Date(2026, 11, 13)), 'kitten');
  assert.equal(mascotForDate(new Date(2026, 11, 14)), 'bunny');
  assert.notEqual(mascotForDate(new Date(2026, 11, 31)), mascotForDate(new Date(2027, 0, 1)));
  assert.notEqual(mascotForDate(new Date(2027, 2, 28)), mascotForDate(new Date(2027, 2, 29)));
});

test('Friday repeats Tuesday’s biceps and Monday’s triceps, including both rope exercises', () => {
  const monday = weekPlan.find(day => day.id === 'monday');
  const tuesday = weekPlan.find(day => day.id === 'tuesday');
  const friday = weekPlan.find(day => day.id === 'friday');
  assert.ok(monday && tuesday && friday);
  const biceps = tuesday.exercises.filter(exercise => exercise.muscleGroup === 'Biceps');
  const triceps = monday.exercises.filter(exercise => exercise.muscleGroup === 'Triceps');
  assert.deepEqual(friday.exercises, [...biceps, ...triceps]);
  assert.equal(biceps.find(exercise => exercise.id === 'cable-curl')?.equipment, 'Cable machine with black rope');
  assert.equal(triceps.find(exercise => exercise.id === 'triceps-pushdown')?.equipment, 'Cable machine with black rope');
});

test('leg day has five slots in order and retains two sets when swapping a thigh or calf exercise', () => {
  const day = weekPlan.find(item => item.id === 'saturday');
  assert.ok(day);
  assert.deepEqual(day.exercises.map(exercise => exercise.id), [
    'lying-leg-curl', 'leg-extension', 'leg-press', 'hip-adduction', 'calf-raise',
  ]);
  assert.ok(day.exercises.every(exercise => exercise.sets === 2));
  assert.equal(countTotalSets(day), 10);
  assert.ok(day.exerciseOptions);
  assert.deepEqual(day.exerciseOptions['hip-adduction'].options.map(({ exercise }) => exercise.id), ['hip-adduction', 'hip-abduction']);
  assert.deepEqual(day.exerciseOptions['calf-raise'].options.map(({ exercise }) => exercise.id), ['calf-raise', 'seated-calf-raise']);
  for (const { options } of Object.values(day.exerciseOptions)) {
    for (const { exercise } of options) {
      assert.equal(exercise.sets, 2);
      assert.ok(exerciseLibrary.includes(exercise));
    }
  }
});

test('exercise IDs are unique and every scheduled exercise resolves to the library', () => {
  const ids = exerciseLibrary.map(exercise => exercise.id);
  assert.equal(new Set(ids).size, ids.length);
  const knownIds = new Set(ids);
  for (const day of weekPlan) {
    assert.equal(new Set(day.exercises.map(exercise => exercise?.id)).size, day.exercises.length, day.id + ' has no repeated exercises');
    for (const exercise of day.exercises) {
      assert.ok(exercise, day.id + ' has no unresolved exercise references');
      assert.ok(knownIds.has(exercise.id), exercise.id + ' resolves to a library entry');
    }
  }
});
