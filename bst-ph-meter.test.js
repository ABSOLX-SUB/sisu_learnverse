import assert from 'node:assert/strict';
import test from 'node:test';
import {
  job,
  initial,
  advance,
  display,
  stable,
  rested,
  stars,
  choices,
  questions,
  calibrated,
  inBeaker,
  classify,
  buffers,
  soilMass,
  waterVolume,
  soilPh,
} from './src/bst/ph-meter-state.js';
import { diagram, report } from './src/bst/ph-meter-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone } from './src/bst/course.js';

const settle = (s) => {
  for (let i = 0; i < 60 && (!stable(s) || (s.stirred && s.rest < 1)); i++) advance(s, 'tick', 0.1);
};
const run = (s, ...keys) => {
  for (const key of keys) {
    if (Array.isArray(key)) advance(s, ...key);
    else advance(s, key);
    if (['b4', 'b7', 'soil', 'rinse', 'stir'].includes(key)) settle(s);
  }
};
const calibrate = ['start', 'b4', 'down', 'down', 'down', 'cal', 'rinse', 'b7', 'up', 'up', 'up', 'cal'];
const prepare = [['mass', 5], ['mass', 5], ['mass', 5], 'ok', ['pour', 25], ['pour', 25], ['pour', 25], 'ok'];
const measure = ['stir', 'rinse', 'soil', 'record'];
const en = (e) => e,
  si = (e, s) => s;

test('The bench is job 2 of Soil & Weather and reuses the lesson values', () => {
  assert.equal(job.id, 2);
  assert.equal(job.page, 56);
  assert.equal(inZone(1)[1], job);
  assert.equal(bstBenches.find((b) => b.id === 'bst-ph-meter').job, 2);
  assert.deepEqual(buffers, { b4: 4, b7: 7 });
  assert.deepEqual([soilMass, waterVolume, soilPh], [20, 100, 5.8]);
  assert.equal(waterVolume, soilMass * 5);
  assert.deepEqual([4, 7, 7.2].map(classify), ['acid', 'neutral', 'alkaline']);
});

test('Each buffer shows the meter error and is corrected before it is confirmed', () => {
  const s = initial();
  run(s, 'start');
  advance(s, 'b7');
  assert.equal(s.warn, 'first4');
  advance(s, 'soil');
  assert.equal(s.warn, 'notready');
  advance(s, 'cal');
  assert.equal(s.warn, 'nobuffer');
  assert.equal(s.errors, 0);
  advance(s, 'b4');
  advance(s, 'down');
  assert.equal(s.warn, 'unstable');
  settle(s);
  assert.equal(s.warn, '');
  assert.deepEqual(display(s), { ph: 4.3, stable: true });
  advance(s, 'cal');
  assert.equal(s.warn, 'high');
  assert.equal(s.errors, 1);
  run(s, 'down', 'down', 'down');
  assert.equal(display(s).ph, 4);
  advance(s, 'cal');
  assert.equal(s.stage, 'cal7');
  assert.deepEqual(calibrated(s), { b4: true, b7: false });
  advance(s, 'b7');
  assert.equal(s.warn, 'rinse');
  assert.equal(s.errors, 2);
  run(s, 'rinse', 'b7');
  assert.equal(display(s).ph, 6.7);
  run(s, 'up', 'up');
  advance(s, 'cal');
  assert.equal(s.warn, 'low');
  run(s, 'up', 'cal');
  assert.equal(s.stage, 'weigh');
  assert.equal(stars(s.errors), 1);
});

test('The sample needs 20 g of soil and 100 mL of water', () => {
  const s = initial();
  run(s, ...calibrate);
  assert.equal(s.stage, 'weigh');
  assert.equal(s.errors, 0);
  advance(s, 'soil');
  assert.equal(s.warn, 'prepare');
  advance(s, 'ok');
  assert.equal(s.warn, 'light');
  run(s, ['mass', 5], ['mass', 5], ['mass', 5], ['mass', 5]);
  advance(s, 'ok');
  assert.equal(s.warn, 'heavy');
  run(s, ['mass', -5], 'ok');
  assert.equal(s.stage, 'water');
  assert.deepEqual(inBeaker(s), { soil: true, water: false });
  advance(s, 'ok');
  assert.equal(s.warn, 'dry');
  run(s, ['pour', 25], ['pour', 25], ['pour', 25], ['pour', 5]);
  advance(s, 'ok');
  assert.equal(s.warn, 'wet');
  run(s, ['pour', -5], 'ok');
  assert.equal(s.stage, 'read');
  assert.equal(s.errors, 4);
  run(s, ['mass', 99], ['pour', 99]);
  assert.deepEqual([s.mass, s.water], [20, 100], 'accepted amounts cannot change later');
});

test('The soil is stirred, settled and read with a rinsed probe', () => {
  const s = initial();
  run(s, ...calibrate, ...prepare);
  assert.equal(s.errors, 0);
  advance(s, 'record');
  assert.equal(s.warn, 'nosample');
  advance(s, 'soil');
  assert.equal(s.warn, 'stir');
  advance(s, 'stir');
  advance(s, 'soil');
  assert.equal(s.warn, 'settle');
  settle(s);
  assert.ok(rested(s));
  assert.equal(s.warn, '');
  advance(s, 'soil');
  assert.equal(s.warn, 'rinse', 'buffer is still on the probe');
  assert.equal(s.errors, 1);
  run(s, 'rinse');
  advance(s, 'soil');
  advance(s, 'record');
  assert.equal(s.warn, 'unstable');
  assert.equal(s.record, null);
  settle(s);
  advance(s, 'record');
  assert.equal(s.record, 5.8);
  assert.equal(s.stage, 'classify');
  advance(s, 'neutral');
  advance(s, 'alkaline');
  assert.equal(s.errors, 3);
  run(s, 'acid', 'warm', 'two');
  assert.equal(s.stage, 'won');
});

test('Every question has one accepted answer among three options', () => {
  for (const stage of questions) {
    const right = choices(stage).filter((key) => {
      const s = initial();
      run(s, ...calibrate, ...prepare, ...measure);
      if (stage === 'why') advance(s, 'acid');
      assert.equal(s.stage, stage);
      advance(s, key);
      return s.stage !== stage;
    });
    assert.equal(choices(stage).length, 3);
    assert.equal(right.length, 1);
  }
});

test('A clean run earns three stars and free practice keeps the record', () => {
  const s = initial();
  run(s, ...calibrate, ...prepare, ...measure, 'acid', 'two');
  assert.equal(s.stage, 'won');
  assert.equal(stars(s.errors), 3);
  run(s, 'explore', 'soil', ['set', 7.84]);
  assert.equal(display(s).ph, 7.8);
  advance(s, 'b4');
  assert.equal(s.warn, 'rinse');
  assert.equal(s.errors, 0);
  run(s, 'rinse', 'b4');
  assert.equal(display(s).ph, 4, 'the calibrated meter reads the buffer value');
  assert.equal(s.record, 5.8);
});

test('Diagram and results sheet are bilingual and hide the class until the end', () => {
  const s = initial();
  run(s, 'start');
  const open = diagram(s, en);
  for (const key of ['b4', 'b7', 'soil', 'rinse', 'up', 'down', 'cal'])
    assert.ok(open.includes(`data-vn="${key}"`));
  assert.ok(!report(s, en).includes('5.8'));
  run(s, ...calibrate.slice(1), ...prepare, ...measure);
  const early = report(s, en);
  assert.ok(early.includes('pH 5.8') && !early.includes('Acidic'));
  run(s, 'acid', 'two');
  assert.ok(report(s, en).includes('Acidic'));
  assert.match(report(s, si), /[\u0d80-\u0dff]/);
  assert.match(diagram(s, si), /[\u0d80-\u0dff]/);
});
