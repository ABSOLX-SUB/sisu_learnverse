import assert from 'node:assert/strict';
import test from 'node:test';
import {
  job,
  names,
  chips,
  code,
  parse,
  truth,
  initial,
  advance,
  shown,
  compare,
  complete,
  count,
  stars,
  choices,
  questions,
} from './src/bst/munsell-state.js';
import { diagram, report } from './src/bst/munsell-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone } from './src/bst/course.js';

const run = (s, ...keys) => keys.forEach((key) => advance(s, key));
// Dry match, moisten, moist match for one sample.
const sample = (i) => ['s' + i, 'c' + truth(i, false), 'record', 'wet', 'c' + truth(i, true), 'record'];
const all = ['start', ...sample(0), ...sample(1), ...sample(2), 'decide'];
const en = (e) => e,
  si = (e, s) => s;

test('The bench is job 3 of Soil & Weather and reuses the lesson chips', () => {
  assert.equal(job.id, 3);
  assert.equal(job.page, 57);
  assert.equal(inZone(1)[2], job);
  assert.equal(bstBenches.find((b) => b.id === 'bst-munsell').job, 3);
  assert.equal(chips.length, 6);
  assert.deepEqual(parse('10YR 5/3'), { hue: '10YR', value: 5, chroma: 3 });
  names.forEach((n, i) => {
    const dry = parse(code(truth(i, false))),
      moist = parse(code(truth(i, true)));
    assert.equal(dry.hue, moist.hue, 'moistening keeps the hue page');
    assert.ok(moist.value < dry.value, 'moist soil has a lower value');
  });
});

test('A held chip is judged by hue page first, then value', () => {
  assert.equal(compare(1, 1), 'match');
  assert.equal(compare(3, 1), 'hue');
  assert.equal(compare(5, 1), 'light');
  assert.equal(compare(0, 1), 'dark');
});

test('The dry colour must be recorded before the sample is moistened', () => {
  const s = initial();
  run(s, 'c1');
  assert.equal(s.chip, null, 'nothing happens before the start');
  run(s, 'start', 'record');
  assert.equal(s.warn, 'nochip');
  assert.equal(s.errors, 0);
  run(s, 'wet');
  assert.equal(s.warn, 'dryfirst');
  assert.equal(s.errors, 1);
  assert.equal(s.wet[0], false);
  run(s, 'wet');
  assert.equal(s.errors, 1, 'the same slip twice in a row is charged once');
  run(s, 'c3', 'record');
  assert.equal(s.warn, 'hue');
  run(s, 'record');
  assert.equal(s.errors, 2, 'the same wrong chip is charged once');
  run(s, 'c5', 'record');
  assert.equal(s.warn, 'light');
  assert.equal(s.errors, 3);
  run(s, 'c1', 'record');
  assert.equal(s.warn, '');
  assert.deepEqual(s.log[0], [1, null]);
  run(s, 'c1', 'record');
  assert.equal(s.warn, 'logged');
  run(s, 'wet');
  assert.equal(s.wet[0], true);
  assert.equal(shown(s), 0);
  assert.equal(s.chip, null);
  run(s, 'wet');
  assert.equal(s.wet[0], true, 'a moist sample cannot be dried again');
  run(s, 'c1', 'record');
  assert.equal(s.warn, 'light');
  run(s, 'c0', 'record');
  assert.deepEqual(s.log[0], [1, 0]);
  assert.equal(count(s), 2);
  run(s, 'decide');
  assert.equal(s.warn, 'missing');
  assert.equal(s.stage, 'match');
});

test('Samples can be matched in any order', () => {
  const s = initial();
  run(s, 'start', ...sample(2), ...sample(0), 's1', 'c3', 'record', 's0', 's1');
  assert.equal(s.sample, 1);
  assert.equal(s.wet[1], false);
  run(s, 'wet', 'c2', 'record');
  assert.ok(complete(s));
  assert.equal(s.errors, 0);
  run(s, 'decide');
  assert.equal(s.stage, 'family');
});

test('Every question has one accepted answer among three options', () => {
  for (const stage of questions) {
    const right = choices(stage).filter((key) => {
      const s = initial();
      run(s, ...all);
      if (stage === 'value') advance(s, 'fHue');
      assert.equal(s.stage, stage);
      advance(s, key);
      return s.stage !== stage;
    });
    assert.equal(choices(stage).length, 3);
    assert.equal(right.length, 1);
  }
});

test('A clean run earns three stars and free practice keeps the records', () => {
  const s = initial();
  run(s, ...all, 'fValue', 'fValue', 'fChroma', 'fHue', 'vValue');
  assert.equal(s.stage, 'won');
  assert.equal(s.errors, 2);
  assert.equal(stars(s.errors), 1);
  const log = JSON.stringify(s.log);
  run(s, 'explore', 'wet', 'c5', 'record', 'wet', 'decide');
  assert.equal(s.stage, 'free');
  assert.equal(s.wet[0], false, 'free practice can dry the sample again');
  assert.equal(s.errors, 2);
  assert.equal(JSON.stringify(s.log), log);
  const clean = initial();
  run(clean, ...all, 'fHue', 'vValue');
  assert.equal(stars(clean.errors), 3);
});

test('Diagram and results sheet are bilingual and hide the conclusion until the end', () => {
  const s = initial();
  run(s, 'start');
  const open = diagram(s, en);
  for (const key of ['s0', 's1', 's2', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'wet'])
    assert.ok(open.includes(`data-vn="${key}"`));
  assert.ok(!report(s, en).includes('→'));
  run(s, ...all.slice(1));
  const early = report(s, en);
  assert.ok(early.includes('5 → 3') && !early.includes('darker'));
  run(s, 'fHue', 'vValue');
  assert.ok(report(s, en).includes('darker'));
  assert.match(report(s, si), /[\u0d80-\u0dff]/);
  assert.match(diagram(s, si), /[\u0d80-\u0dff]/);
});
