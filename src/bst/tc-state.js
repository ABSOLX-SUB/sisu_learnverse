import { jobs } from './course.js';
import { sequence } from './seq-state.js';

// Grade 12 practical 12. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 12);
export const weeks = 6; // culture time shown on the bench clock
export const range = { min: 0, max: weeks, step: 1 };
// The four identification answers follow the existing lesson. The excise and culture
// steps are an unscored demonstration of where an explant comes from and what it becomes.
const seq = sequence(
  [
    { id: 'parent', kind: 'choice', keys: ['A', 'B', 'C'], answer: 'A' },
    { id: 'explant', kind: 'choice', keys: ['A', 'B', 'C'], answer: 'B' },
    { id: 'plantlet', kind: 'choice', keys: ['A', 'B', 'C'], answer: 'C' },
    { id: 'anatomy', kind: 'choice', keys: ['leaves', 'roots', 'petals'], answer: 'roots' },
    { id: 'excise', kind: 'do', key: 'excise' },
    { id: 'culture', kind: 'wait', field: 'g', time: 5, start: 'incubate', auto: true },
  ],
  { free: (s, val) => (s.g = Math.min(weeks, Math.max(0, Math.round(+val || 0))) / weeks) },
);
export const { order, initial, advance, past, done, busy, choices, stars } = seq;
export const week = (s) => Math.round(s.g * weeks);
