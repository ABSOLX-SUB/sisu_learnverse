import assert from 'node:assert/strict';
import test from 'node:test';
import {
  job,
  masses,
  soilMass,
  capacity,
  truth,
  initial,
  advance,
  mass,
  reading,
  next,
  answer,
  stars,
  choices,
  sums,
  dials,
} from './src/bst/density-state.js';
import { diagram, report } from './src/bst/density-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone } from './src/bst/course.js';

const run = (s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? advance(s, ...key) : advance(s, key)));
const weigh = [
  'start',
  'bottle',
  'record',
  'soil',
  'bottle',
  'record',
  'water',
  'degas',
  'water',
  'wipe',
  'bottle',
  'record',
  'empty',
  'water',
  'wipe',
  'bottle',
  'record',
];
const solve = [['set', 54], 'check', ['set', 20], 'check', ['set', 2.7], 'check'];
const en = (e) => e,
  si = (e, s) => s;

test('The bench is job 4 of Soil & Weather and reuses the lesson masses', () => {
  assert.equal(job.id, 4);
  assert.equal(job.page, 58);
  assert.equal(inZone(1)[3], job);
  assert.equal(bstBenches.find((b) => b.id === 'bst-density').job, 4);
  assert.deepEqual(masses, [30, 84, 114, 80]);
  assert.deepEqual([soilMass, capacity], [54, 50]);
  assert.deepEqual(truth, { soil: 54, displaced: 20, density: 2.7 });
});

test('A careful run reproduces the four lesson masses', () => {
  const s = initial();
  assert.equal(reading(s), 0);
  const seen = [];
  for (const key of weigh) {
    if (key === 'record') seen.push(next(s));
    advance(s, key);
  }
  assert.deepEqual(seen, ['record', 'record', 'record', 'record'], 'the prompt agrees with each weighing');
  assert.deepEqual(s.log, masses);
  assert.equal(s.errors, 0);
  assert.equal(s.stage, 'mass');
  assert.equal(s.guess, dials.mass.start);
});

test('Handling slips change the balance reading and are blocked', () => {
  const s = initial();
  run(s, 'start', 'soil');
  assert.equal(s.warn, 'emptyfirst');
  assert.equal(s.errors, 1);
  run(s, 'record');
  assert.equal(s.warn, 'place');
  run(s, 'bottle', 'record', 'water');
  assert.equal(s.warn, 'dryfirst');
  run(s, 'record');
  assert.equal(s.warn, 'nosoil');
  assert.equal(s.errors, 3);
  run(s, 'soil');
  assert.equal(s.on, false, 'handling lifts the bottle off the pan');
  run(s, 'bottle', 'record', 'water');
  assert.equal(next(s), 'degas');
  assert.equal(mass(s), 113.4, 'air and a wet outside: 114 − 1.4 + 0.8');
  run(s, 'bottle', 'record');
  assert.equal(s.warn, 'bubbles');
  run(s, 'degas');
  assert.equal(next(s), 'top');
  run(s, 'bottle', 'record');
  assert.equal(s.warn, 'level');
  run(s, 'water', 'bottle');
  assert.equal(mass(s), 114.8);
  run(s, 'record');
  assert.equal(s.warn, 'wetout');
  run(s, 'empty');
  assert.equal(s.warn, 'weighfirst');
  assert.equal(s.errors, 7);
  run(s, 'wipe', 'bottle', 'record');
  assert.equal(s.log[2], 114);
  run(s, 'water', 'wipe', 'bottle', 'record');
  assert.equal(s.warn, 'stillsoil');
  run(s, 'soil');
  assert.equal(s.warn, 'hassoil');
  run(s, 'empty', 'soil');
  assert.equal(s.warn, 'nosoilnow');
  run(s, 'water', 'bottle', 'record', 'wipe', 'bottle', 'record');
  assert.deepEqual(s.log, masses);
  assert.equal(stars(s.errors), 1);
});

test('Each calculation accepts only the value from the records', () => {
  const s = initial();
  run(s, ...weigh);
  assert.deepEqual(sums.map((k) => answer(s, k)), [54, 20, 2.7]);
  run(s, ['set', 114], 'check');
  assert.equal(s.guess, 90, 'the dial is clamped');
  assert.equal(s.warn, 'massHigh');
  run(s, 'check');
  assert.equal(s.errors, 1, 'the same wrong value is charged once');
  run(s, ['set', 50], 'check');
  assert.equal(s.warn, 'massLow');
  assert.equal(s.errors, 2);
  run(s, ['set', 54], 'check');
  assert.equal(s.stage, 'volume');
  assert.equal(s.warn, '');
  run(s, ['set', 20], 'check', ['set', 2.65], 'check');
  assert.equal(s.guess, 2.7, 'the dial snaps to its step');
  assert.equal(s.stage, 'air');
});

test('The air question has one accepted answer among three options', () => {
  const right = choices('air').filter((key) => {
    const s = initial();
    run(s, ...weigh, ...solve);
    assert.equal(s.stage, 'air');
    advance(s, key);
    return s.stage === 'won';
  });
  assert.equal(choices('air').length, 3);
  assert.deepEqual(right, ['bLow']);
  // Trapped air lowers the third mass, which raises the displaced volume.
  const low = 54 / (masses[3] + 54 - (masses[2] - 1.4));
  assert.ok(low < truth.density);
});

test('A clean run earns three stars and free practice keeps the records', () => {
  const s = initial();
  run(s, ...weigh, ...solve, 'bLow');
  assert.equal(s.stage, 'won');
  assert.equal(stars(s.errors), 3);
  run(s, 'explore', ['set', 2.4], 'soil', 'water', 'degas', 'water', 'wipe', 'bottle', 'record');
  assert.equal(s.stage, 'free');
  assert.equal(reading(s), 111.5, '30 + 54 + 50 − 54 ÷ 2.4');
  assert.deepEqual(s.log, masses);
  assert.equal(s.errors, 0);
});

test('Diagram and results sheet are bilingual and reveal each sum only when solved', () => {
  const s = initial();
  run(s, 'start');
  const open = diagram(s, en);
  for (const key of ['bottle', 'soil', 'water', 'degas', 'wipe', 'empty'])
    assert.ok(open.includes(`data-vn="${key}"`));
  run(s, ...weigh.slice(1));
  const early = report(s, en);
  assert.ok(early.includes('114.00 g') && !early.includes('54 g') && !early.includes('2.7 g/cm³'));
  run(s, ['set', 54], 'check');
  const mid = report(s, en);
  assert.ok(mid.includes('54 g') && !mid.includes('20 cm³'));
  run(s, ...solve.slice(2), 'bLow');
  assert.ok(report(s, en).includes('2.7 g/cm³'));
  assert.match(report(s, si), /[\u0d80-\u0dff]/);
  assert.match(diagram(s, si), /[\u0d80-\u0dff]/);
});
