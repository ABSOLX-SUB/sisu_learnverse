import assert from 'node:assert/strict';
import test from 'node:test';
import {
  job,
  sights,
  span,
  length,
  baseRise,
  initial,
  advance,
  sight,
  answer,
  gradient,
  stars,
  choices,
  sums,
  dials,
  past,
} from './src/bst/level-state.js';
import { diagram, report, scope } from './src/bst/level-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone } from './src/bst/course.js';

const run = (s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? advance(s, ...key) : advance(s, key)));
const level = ['start', 'right', 'right', 'right', 'right', 'lock'];
const readA = ['aimA', 'focus', ['set', 255], 'book'];
const readB = ['aimB', 'focus', ['set', 145], 'book'];
const all = [...level, ...readA, ['set', 10], 'check', ...readB, ['set', 12], 'check', ['set', 22], 'check'];
const en = (e) => e,
  si = (e, s) => s;

test('The scene is job 5 of Land Survey and reuses the lesson readings', () => {
  assert.equal(job.id, 5);
  assert.equal(job.page, 59);
  assert.equal(inZone(2)[0], job);
  assert.equal(bstBenches.find((b) => b.id === 'bst-level').job, 5);
  assert.deepEqual(span, { A: 10, B: 12 });
  assert.equal(length, 22);
  assert.equal(baseRise, 110);
  const s = initial();
  assert.deepEqual(sight(s, 'A'), sights[0]);
  assert.deepEqual(sight(s, 'B'), sights[1]);
  assert.equal(gradient(s), 5);
  for (const k of Object.keys(dials)) {
    const a = answer(s, k);
    assert.ok(a >= dials[k].min && a <= dials[k].max && dials[k].start !== a, k);
  }
});

test('The bubble must be centred before any reading', () => {
  const s = initial();
  run(s, 'start', 'aimA');
  assert.equal(s.aim, null, 'no sighting while the instrument is tilted');
  run(s, 'lock');
  assert.equal(s.warn, 'tilted');
  assert.equal(s.errors, 1);
  run(s, 'lock');
  assert.equal(s.errors, 1);
  for (let i = 0; i < 12; i++) advance(s, 'right');
  assert.equal(s.tilt, 5);
  for (let i = 0; i < 5; i++) advance(s, 'left');
  run(s, 'lock');
  assert.equal(s.stage, 'sightA');
  assert.equal(s.guess, dials.sightA.start);
});

test('A reading needs the right staff, a sharp image and the middle wire', () => {
  const s = initial();
  run(s, ...level, 'book');
  assert.equal(s.warn, 'noaim');
  run(s, 'focus');
  assert.equal(s.warn, 'noaim');
  assert.equal(s.errors, 0);
  run(s, 'aimB', 'focus', 'book');
  assert.equal(s.warn, 'wrongstaff');
  run(s, 'aimA');
  assert.equal(s.sharp, false, 'a new staff is at a different distance');
  run(s, ['set', 255], 'book');
  assert.equal(s.warn, 'blur');
  assert.equal(s.errors, 2);
  run(s, 'focus', ['set', 260], 'book');
  assert.equal(s.warn, 'readHigh');
  run(s, 'book');
  assert.equal(s.errors, 3, 'the same wrong reading is charged once');
  run(s, ['set', 250], 'book');
  assert.equal(s.warn, 'readLow');
  assert.equal(s.errors, 4);
  run(s, ['set', 255], 'book');
  assert.deepEqual(s.log.A, sights[0]);
  assert.equal(s.stage, 'distA');
  assert.equal(s.warn, '');
});

test('Distances, rise and gradient follow from the field book', () => {
  const s = initial();
  run(s, ...all);
  assert.equal(s.stage, 'rise');
  assert.equal(s.errors, 0);
  assert.deepEqual(s.log, { A: sights[0], B: sights[1] });
  assert.deepEqual(sums.map((k) => answer(s, k)), [10, 12, 22, 5]);
  const right = choices('rise').filter((key) => {
    const c = structuredClone(s);
    advance(c, key);
    return c.stage === 'gradient';
  });
  assert.deepEqual(right, ['rRise']);
  run(s, 'rFall', 'rBig', 'rRise', ['set', 22], 'check');
  assert.equal(s.warn, 'gradientHigh');
  assert.equal(s.guess, 15, 'the dial is clamped');
  run(s, ['set', 5], 'check');
  assert.equal(s.stage, 'won');
  assert.equal(stars(s.errors), 1);
});

test('A clean run earns three stars and free practice keeps the field book', () => {
  const s = initial();
  run(s, ...all, 'rRise', ['set', 5], 'check');
  assert.equal(stars(s.errors), 3);
  run(s, 'explore', ['set', -44], 'aimB', 'focus', 'book');
  assert.equal(s.stage, 'free');
  assert.equal(s.rise, -40);
  assert.equal(sight(s, 'B').middle, 295);
  assert.equal(gradient(s), -1.8);
  assert.deepEqual(s.log.B, sights[1]);
  assert.equal(s.errors, 0);
});

test('Views are bilingual and reveal wire values and sums only when earned', () => {
  const s = initial();
  run(s, ...level);
  const open = diagram(s, en);
  for (const key of ['aimA', 'aimB', 'left', 'right', 'focus']) assert.ok(open.includes(`data-vn="${key}"`));
  run(s, 'aimA', 'focus');
  assert.ok(!scope(s, en).includes('2.55'), 'the reading is not printed before it is booked');
  run(s, ['set', 255], 'book');
  assert.ok(scope(s, en).includes('2.55'));
  const early = report(s, en);
  assert.ok(early.includes('2.60 m') && !early.includes('10 m'));
  assert.ok(!past(s, 'distA'));
  run(s, ...all.slice(level.length + readA.length), 'rRise', ['set', 5], 'check');
  const end = report(s, en);
  assert.ok(end.includes('22 m') && end.includes('5%') && end.includes('1.10 m'));
  assert.match(report(s, si), /[\u0d80-\u0dff]/);
  assert.match(diagram(s, si), /[\u0d80-\u0dff]/);
});
