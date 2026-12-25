import assert from 'node:assert/strict';
import test from 'node:test';
import {
  job,
  initial,
  advance,
  display,
  verdict,
  stable,
  complete,
  stars,
  choices,
  questions,
  settleTime,
  limits,
} from './src/bst/ph-ec-state.js';
import { plots } from './src/bst/soil-course.js';
import { diagram, report } from './src/bst/ph-ec-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone, unlocked, award } from './src/bst/course.js';

const settle = (s) => {
  for (let i = 0; i < 40 && !stable(s); i++) advance(s, 'tick', 0.1);
};
function measure(s, i) {
  advance(s, 'rinse');
  advance(s, 'dip' + i);
  settle(s);
  advance(s, 'record');
}
function measured() {
  const s = initial();
  advance(s, 'start');
  for (const i of [0, 1, 2]) measure(s, i);
  return s;
}
const en = (e) => e,
  si = (e, s) => s;

test('The 3D bench is job 1 of Soil & Weather and keeps the guide citation', () => {
  assert.equal(job.id, 1);
  assert.equal(job.zone, 1);
  assert.equal(job.grade, 12);
  assert.equal(job.page, 55);
  assert.equal(inZone(1)[0], job);
  const bench = bstBenches.find((b) => b.id === 'bst-ph-ec');
  assert.equal(bench.job, 1);
  assert.equal(new Set(bstBenches.map((b) => b.id)).size, bstBenches.length);
  assert.ok(bstBenches.every((b) => b.id.startsWith('bst-')));
});

test('Limits are pH 6–7 inclusive and EC strictly below 2 mS/cm', () => {
  assert.deepEqual(limits, { phMin: 6, phMax: 7, ecMax: 2 });
  assert.deepEqual(plots.map(verdict), [
    { phOk: false, ecOk: true, ok: false },
    { phOk: true, ecOk: true, ok: true },
    { phOk: true, ecOk: false, ok: false },
  ]);
  assert.ok(verdict({ ph: 6, ec: 1.99 }).ok);
  assert.ok(verdict({ ph: 7, ec: 0 }).ok);
  assert.ok(!verdict({ ph: 7.1, ec: 1 }).ok);
  assert.ok(!verdict({ ph: 6.5, ec: 2 }).ok);
});

test('Readings appear only by measuring and settle to the course data', () => {
  const s = initial();
  advance(s, 'dip0');
  assert.equal(s.at, 'rinse', 'the probe stays put until the student starts');
  advance(s, 'start');
  assert.deepEqual(s.log, [null, null, null]);
  assert.deepEqual(display(s), { ph: 7, ec: 0, stable: true });
  advance(s, 'dip0');
  assert.equal(s.at, 0);
  assert.ok(!stable(s));
  const first = display(s);
  assert.ok(first.ph > 6.5 && first.ec < 0.3, 'starts near the rinse water reading');
  advance(s, 'record');
  assert.equal(s.warn, 'unstable');
  assert.equal(s.log[0], null);
  assert.equal(s.errors, 0);
  advance(s, 'tick', settleTime / 2);
  assert.ok(!stable(s));
  assert.equal(s.warn, 'unstable', 'a tick does not clear the warning');
  settle(s);
  assert.equal(s.warn, '', 'the wait warning clears once the reading is steady');
  assert.deepEqual(display(s), { ph: 5, ec: 1.4, stable: true });
  advance(s, 'record');
  assert.deepEqual(s.log[0], { ph: 5, ec: 1.4 });
  assert.equal(s.warn, '');
});

test('The probe must be rinsed between cups and a wrong order costs a star once', () => {
  const s = initial();
  advance(s, 'start');
  advance(s, 'record');
  assert.equal(s.warn, 'nosample');
  measure(s, 2);
  advance(s, 'dip1');
  assert.equal(s.at, 2);
  assert.equal(s.warn, 'rinse');
  assert.equal(s.errors, 1);
  advance(s, 'dip0');
  assert.equal(s.errors, 1, 'repeating the same slip is not charged again');
  advance(s, 'decide');
  assert.equal(s.warn, 'missing');
  assert.equal(s.stage, 'measure');
  advance(s, 'rinse');
  assert.ok(s.clean);
  assert.equal(s.warn, '');
  assert.ok(!stable(s));
  advance(s, 'dip1');
  settle(s);
  advance(s, 'record');
  measure(s, 0);
  assert.ok(complete(s));
  assert.deepEqual(s.log, plots);
  advance(s, 'decide');
  assert.equal(s.stage, 'choose');
  assert.equal(stars(s.errors), 2);
});

test('Wrong decisions give a specific reason and allow a retry', () => {
  const s = measured();
  assert.equal(s.errors, 0);
  advance(s, 'decide');
  advance(s, 'p0');
  assert.equal(s.warn, 'p0');
  assert.equal(s.stage, 'choose');
  advance(s, 'p2');
  assert.equal(s.warn, 'p2');
  assert.equal(s.errors, 2);
  advance(s, 'p1');
  assert.equal(s.stage, 'why');
  assert.equal(s.warn, '');
  advance(s, 'dip0');
  assert.equal(s.stage, 'why', 'bench controls are ignored during questions');
  for (const key of ['both', 'ec3', 'rinse']) advance(s, key);
  assert.equal(s.stage, 'won');
  assert.equal(stars(s.errors), 1);
  assert.equal(stars(0), 3);
  assert.equal(stars(9), 1);
});

test('Every question has one accepted answer among three options', () => {
  for (const stage of questions) {
    const right = choices(stage).filter((key) => {
      const s = measured();
      advance(s, 'decide');
      for (const q of questions.slice(0, questions.indexOf(stage)))
        advance(s, { choose: 'p1', why: 'both', salt: 'ec3' }[q]);
      assert.equal(s.stage, stage);
      advance(s, key);
      return s.stage !== stage;
    });
    assert.equal(choices(stage).length, 3);
    assert.equal(right.length, 1);
  }
});

test('Free practice changes sample values without touching the assessed record', () => {
  const s = measured();
  advance(s, 'decide');
  for (const key of ['p1', 'both', 'ec3', 'rinse']) advance(s, key);
  const errors = s.errors;
  advance(s, 'explore');
  assert.equal(s.stage, 'free');
  advance(s, 'dip0');
  advance(s, 'set', { ph: 6.24, ec: 9 });
  settle(s);
  assert.deepEqual(display(s), { ph: 6.2, ec: 5, stable: true });
  advance(s, 'record');
  advance(s, 'dip1');
  assert.equal(s.warn, 'rinse');
  assert.equal(s.errors, errors, 'free practice is never penalised');
  assert.deepEqual(s.log, plots);
  assert.deepEqual(plots[0], { ph: 5, ec: 1.4 });
  const again = initial();
  assert.deepEqual(again.values, plots);
  assert.equal(again.stage, 'intro');
});

test('The existing award path scores a completion once and keeps the best', () => {
  const record = {};
  const [first, second] = inZone(1);
  assert.ok(!unlocked(second, record));
  assert.equal(award(record, first, 1), 70);
  assert.equal(record[1], 2);
  assert.ok(unlocked(second, record));
  assert.equal(award(record, first, 0), 30);
  assert.equal(award(record, first, 2), 0);
  assert.equal(record[1], 3);
});

test('Diagram and results sheet are bilingual and hide verdicts until the end', () => {
  const s = initial();
  advance(s, 'start');
  const open = diagram(s, en);
  for (const key of ['dip0', 'dip1', 'dip2', 'rinse']) assert.ok(open.includes(`data-vn="${key}"`));
  assert.ok(!open.includes('1.40'), 'unmeasured values stay hidden');
  measure(s, 0);
  assert.ok(diagram(s, en).includes('5.00'));
  const early = report(s, en);
  assert.ok(early.includes('5.0') && !early.includes('✓') && !early.includes('✗'));
  for (const i of [1, 2]) measure(s, i);
  advance(s, 'decide');
  for (const key of ['p1', 'both', 'ec3', 'rinse']) advance(s, key);
  const sheet = report(s, en),
    sinhala = report(s, si);
  assert.ok(sheet.startsWith('<svg') && sheet.includes('mS/cm'));
  assert.equal(sheet.match(/✓/g).length, 4);
  assert.equal(sheet.match(/✗/g).length, 2);
  assert.match(sinhala, /[\u0d80-\u0dff]/);
  assert.match(diagram(s, si), /[\u0d80-\u0dff]/);
});
