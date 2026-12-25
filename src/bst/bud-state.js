import { jobs } from './course.js';
import { plantCourse } from './plant-course.js';
import { sequence } from './seq-state.js';

// Grade 12 practical 13. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 13);
// Dial ranges and answers come from the existing lesson.
const lesson = plantCourse((en) => en)[13].steps;
export const dials = { height: lesson[1].dial, tall: lesson[2].dial };
export const right = { height: lesson[1].answer, tall: lesson[2].answer };
export const wide = 8; // width of the opening in mm, from the lesson
export const weeks = 6;
export const range = { min: 0, max: weeks, step: 1 };
const seq = sequence(
  [
    { id: 'patch', kind: 'choice', keys: ['A', 'B', 'C'], answer: 'B' },
    { id: 'height', kind: 'dial', field: 'height', dial: dials.height, answer: right.height, key: 'mark' },
    { id: 'size', kind: 'dial', field: 'tall', dial: dials.tall, answer: right.tall, key: 'fit' },
    { id: 'secure', kind: 'choice', keys: ['bud', 'whole', 'roots'], answer: 'bud' },
    // Unscored: the bud grows out once the patch has taken.
    { id: 'heal', kind: 'wait', field: 'g', time: 5, auto: true },
  ],
  { free: (s, val) => (s.g = Math.min(weeks, Math.max(0, Math.round(+val || 0))) / weeks) },
);
export const { order, initial, advance, past, done, busy, choices, stars } = seq;
export const week = (s) => Math.round(s.g * weeks);
