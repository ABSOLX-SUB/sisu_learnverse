import assert from 'node:assert/strict';
import test from 'node:test';
import { job, weeks, initial, advance, busy, week, choices, stars } from './src/bst/tc-state.js';
import { diagram, report } from './src/bst/tc-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { plantCourse } from './src/bst/plant-course.js';

const run = (s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? advance(s, ...key) : advance(s, key)));
const wait = ['tick', 9];
const all = ['start', 'A', 'B', 'C', 'roots', 'excise', 'incubate', wait];
const en = (e) => e,
  si = (e, s) => s;

test('tissue culture bench is job 12', () => {
  assert.equal(job.id, 12);
  assert.equal(job.page, 66);
  assert.equal(bstBenches.find((b) => b.id === 'bst-tissue').job, 12);
});

test('a correct run keeps three stars and grows the culture', () => {
  const s = initial();
  run(s, ...all);
  assert.equal(s.stage, 'won');
  assert.equal(stars(s.errors), 3);
  assert.equal(week(s), weeks);
});

test('wrong markers cost a star each, once per repeated pick', () => {
  const s = initial();
  run(s, 'start', 'B', 'B', 'C', 'A', 'A', 'B', 'A', 'C', 'petals', 'roots');
  assert.equal(s.stage, 'excise');
  assert.equal(s.errors, 5);
  assert.equal(stars(s.errors), 1);
});

test('the culture only grows after it is incubated', () => {
  const s = initial();
  run(s, 'start', 'A', 'B', 'C', 'roots', wait, 'incubate');
  assert.equal(s.stage, 'excise');
  run(s, 'excise', wait);
  assert.equal(s.g, 0);
  assert.equal(busy(s), false);
  run(s, 'incubate', ['tick', 1]);
  assert.equal(busy(s), true);
  assert.equal(s.stage, 'culture');
  run(s, wait);
  assert.equal(s.stage, 'won');
});

test('free practice moves through the weeks', () => {
  const s = initial();
  run(s, ...all, 'explore', ['set', 2]);
  assert.equal(week(s), 2);
  run(s, ['set', 40]);
  assert.equal(week(s), weeks);
});

test('answers match the lesson and results stay hidden until earned', () => {
  for (const t of [en, si]) {
    const steps = plantCourse(t)[12].steps;
    ['parent', 'explant', 'plantlet', 'anatomy'].forEach((id, i) => {
      const s = initial();
      run(s, 'start', ...['A', 'B', 'C', 'roots'].slice(0, i));
      assert.equal(s.stage, id);
      const before = s.stage;
      run(s, choices(id)[steps[i].answer]);
      assert.notEqual(s.stage, before);
      assert.equal(s.errors, 0);
    });
    const s = initial();
    assert.doesNotMatch(report(s, t), /A · |B · |C · /);
    assert.match(diagram(s, t), /<svg/);
    run(s, ...all);
    assert.match(report(s, t), /A · /);
  }
});
