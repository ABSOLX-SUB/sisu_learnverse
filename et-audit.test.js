import test from 'node:test';
import assert from 'node:assert/strict';
import { newAudit, auditAction, job, hazards, complete } from './src/et/audit-state.js';
import { auditCopy } from './src/et/audit-copy.js';
import { auditPlan } from './src/et/audit-plan.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
function act(s, ...keys) {
  keys.forEach((k) => auditAction(s, k));
  return s;
}
const scan = () => act(newAudit(), 'start', ...hazards.flatMap((h) => [h, 'flag']), 'check');
const compare = () =>
  act(scan(), ...hazards.flatMap((_, i) => ['ans0', 'owner' + (i % 2), 'check']));
test('S2 requires separate flags and ignores early responses and repeated flags', () => {
  const s = act(
    newAudit(),
    'spill',
    'flag',
    'start',
    'ans0',
    'flag',
    'guard',
    'flag',
    'guard',
    'flag',
    'check',
  );
  assert.deepEqual(s.flags, ['guard']);
  assert.equal(s.stage, 'scan');
  act(s, 'overview', 'cable', 'flag', 'spill', 'flag', 'stock', 'flag', 'check');
  assert.equal(s.stage, 'spill');
  assert.equal(s.errors, 0);
});
test('S2 each hazard needs a valid action and an assigned follow-up', () => {
  const s = scan();
  for (const h of hazards) {
    act(s, 'ans0', 'check');
    assert.equal(s.note, 'owner');
    act(s, 'owner1', 'ans2', 'check');
    assert.equal(s.stage, h);
    assert.equal(s.note, h);
    assert.equal(s.records[h], undefined);
    act(s, 'ans0', 'check');
    assert.deepEqual(s.records[h], { action: 0, owner: 1 });
    assert.equal(s.choice, null);
    assert.equal(s.owner, null);
  }
  assert.equal(s.stage, 'compare');
  assert.equal(earned(s.errors), 1);
});
test('S2 changing views keeps the four entries intact until reset', () => {
  const s = compare();
  assert.ok(complete(s));
  const saved = JSON.stringify(s.records);
  act(s, 'before', 'check');
  assert.equal(s.stage, 'compare');
  act(s, 'after', 'spill', 'before', 'after');
  assert.equal(s.focus, 'spill');
  assert.equal(JSON.stringify(s.records), saved);
  assert.ok(s.after);
  act(s, 'check', 'ans2');
  assert.equal(s.stage, 'review');
  assert.equal(s.note, 'review');
  act(s, 'ans0');
  assert.equal(s.stage, 'won');
  act(s, 'reset');
  assert.deepEqual(s, newAudit());
});
test('S2 inspection drawings and explanations work in Sinhala and English', () => {
  for (const i of [0, 1]) {
    const copy = auditCopy((...texts) => texts[i]);
    const s = compare();
    for (const h of hazards) {
      assert.ok(copy[h].why.length > 20);
      assert.equal(copy[h].options.length, 3);
      assert.ok(copy[h].change.length > 15);
      assert.ok(auditPlan(s).includes('data-act="' + h + '"'));
    }
    assert.notEqual(auditPlan(s), auditPlan(act(s, 'after')));
    assert.equal(copy.owners.length, 2);
  }
});
test('S2 needs S1 and awards stars toward S3 only on final review', () => {
  const learner = {};
  for (const j of manufacturingJobs.slice(0, 5)) bank(learner, j, 3);
  assert.ok(!canPlay(learner, manufacturingJobs, 6));
  bank(learner, manufacturingJobs[5], 3);
  assert.ok(canPlay(learner, manufacturingJobs, 6));
  assert.ok(!canPlay(learner, manufacturingJobs, 7));
  const s = act(compare(), 'after', 'check', 'ans0');
  assert.equal(s.stage, 'won');
  bank(learner, job, earned(s.errors));
  assert.equal(learner.yard['skill--S2'], 3);
  assert.equal(manufacturingJobs[7].code, 'S3');
  assert.ok(canPlay(learner, manufacturingJobs, 7));
});
