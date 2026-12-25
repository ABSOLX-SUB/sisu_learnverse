import { jobs } from './course.js';
import { plantCourse, edgeShift } from './plant-course.js';
import { sequence } from './seq-state.js';

// Grade 12 practical 14. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 14);
// The cambium ring sizes, the dial and every answer come from the existing lesson.
const lesson = plantCourse((en) => en)[14].steps;
export const dial = lesson[2].dial;
export const rings = { stock: 10, scion: 6 }; // ring diameters in mm
export const shift = lesson[2].answer;
export const weeks = 6;
export const range = { min: 0, max: weeks, step: 1 };
const seq = sequence(
  [
    { id: 'which', kind: 'choice', keys: ['stock', 'tape', 'scion'], answer: 'scion' },
    { id: 'shape', kind: 'choice', keys: ['flat', 'wedge', 'knob'], answer: 'wedge' },
    { id: 'align', kind: 'dial', field: 'shift', dial, answer: shift, key: 'seat' },
    { id: 'bind', kind: 'choice', keys: ['hold', 'apart', 'replace'], answer: 'hold' },
    // Unscored: the scion leafs out once the union has healed.
    { id: 'heal', kind: 'wait', field: 'g', time: 5, auto: true },
  ],
  { free: (s, val) => (s.g = Math.min(weeks, Math.max(0, Math.round(+val || 0))) / weeks) },
);
export const { order, initial, advance, past, done, busy, choices, stars } = seq;
export const week = (s) => Math.round(s.g * weeks);
// Gap between the right edges of the two rings, in mm.
export const gap = (s) => edgeShift(rings.stock, rings.scion) - s.shift;
