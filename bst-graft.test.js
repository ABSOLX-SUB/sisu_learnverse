import assert from 'node:assert/strict';
import test from 'node:test';
import * as bud from './src/bst/bud-state.js';
import * as cleft from './src/bst/cleft-state.js';
import * as budD from './src/bst/bud-diagram.js';
import * as cleftD from './src/bst/cleft-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { plantCourse } from './src/bst/plant-course.js';

const run = (m, s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? m.advance(s, ...key) : m.advance(s, key)));
const wait = ['tick', 9];
const budAll = ['start', 'B', ['set', 15], 'mark', ['set', 16], 'fit', 'bud', wait];
const cleftAll = ['start', 'scion', 'wedge', ['set', 2], 'seat', 'hold', wait];
const en = (e) => e,
  si = (e, s) => s;

test('grafting benches are jobs 13 and 14', () => {
  assert.equal(bud.job.id, 13);
  assert.equal(cleft.job.id, 14);
  assert.equal(bstBenches.find((b) => b.id === 'bst-bud-graft').job, 13);
  assert.equal(bstBenches.find((b) => b.id === 'bst-cleft-graft').job, 14);
});

test('correct runs keep three stars and finish the healing animation', () => {
  const a = bud.initial(),
    b = cleft.initial();
  run(bud, a, ...budAll);
  run(cleft, b, ...cleftAll);
  assert.equal(a.stage, 'won');
  assert.equal(b.stage, 'won');
  assert.equal(bud.stars(a.errors), 3);
  assert.equal(cleft.stars(b.errors), 3);
  assert.equal(bud.week(a), bud.weeks);
});

test('bud grafting blocks a wrong height and a wrong patch size', () => {
  const s = bud.initial();
  run(bud, s, 'start', 'A', 'B', 'mark', 'mark');
  assert.equal(s.warn, 'heightLow');
  assert.equal(s.errors, 2);
  run(bud, s, ['set', 22], 'mark');
  assert.equal(s.warn, 'heightHigh');
  run(bud, s, ['set', 15], 'mark', 'fit');
  assert.equal(s.stage, 'size');
  assert.equal(s.warn, 'tallLow');
  run(bud, s, ['set', 16], 'fit', 'whole', 'bud');
  assert.equal(s.stage, 'heal');
  assert.equal(s.errors, 5);
  assert.equal(bud.busy(s), true);
});

test('cleft grafting needs a 2 mm shift before the scion seats', () => {
  const s = cleft.initial();
  run(cleft, s, 'start', 'stock', 'scion', 'flat', 'wedge', 'seat');
  assert.equal(s.stage, 'align');
  assert.equal(s.warn, 'shiftLow');
  assert.equal(cleft.gap(s), 2);
  run(cleft, s, ['set', 4], 'seat');
  assert.equal(s.warn, 'shiftHigh');
  assert.equal(cleft.gap(s), -2);
  run(cleft, s, ['set', 2]);
  assert.equal(cleft.gap(s), 0);
  run(cleft, s, 'seat', 'apart', 'hold', wait);
  assert.equal(s.stage, 'won');
  assert.equal(s.errors, 5);
});

test('answers match the lesson and results stay hidden until earned', () => {
  for (const t of [en, si]) {
    const b = plantCourse(t)[13].steps,
      c = plantCourse(t)[14].steps;
    assert.equal(bud.choices('patch').indexOf('B'), b[0].answer);
    assert.equal(bud.right.height, b[1].answer);
    assert.equal(bud.right.tall, b[2].answer);
    assert.equal(bud.choices('secure').indexOf('bud'), b[3].answer);
    assert.equal(cleft.choices('which').indexOf('scion'), c[0].answer);
    assert.equal(cleft.choices('shape').indexOf('wedge'), c[1].answer);
    assert.equal(cleft.shift, c[2].answer);
    assert.equal(cleft.choices('bind').indexOf('hold'), c[3].answer);
    const s1 = bud.initial(),
      s2 = cleft.initial();
    assert.doesNotMatch(budD.report(s1, t), /15 cm|16 mm/);
    assert.doesNotMatch(cleftD.report(s2, t), />2 mm</);
    assert.match(budD.diagram(s1, t), /<svg/);
    assert.match(cleftD.diagram(s2, t), /<svg/);
    run(bud, s1, ...budAll);
    run(cleft, s2, ...cleftAll);
    assert.match(budD.report(s1, t), /15 cm/);
    assert.match(cleftD.report(s2, t), />2 mm</);
  }
});
