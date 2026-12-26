import test from 'node:test';
import assert from 'node:assert/strict';
import { missions, districts, award, progress, shuffled } from './src/et/course.js';
import { instrument } from './src/et/models.js';

test('ET campus covers the handbook in order, with distinct progress keys', () => {
  assert.equal(districts.length, 12);
  const core = missions.filter((m) => m.kind === 'core');
  assert.deepEqual(
    [12, 13].map((g) => core.filter((m) => m.grade === g).length),
    [36, 30],
  );
  assert.equal(missions.filter((m) => m.kind === 'skill').length, 12);
  assert.equal(missions.filter((m) => m.kind === 'exam').length, 8);
  assert.equal(missions.length, 86);
  assert.equal(new Set(missions.map((m) => m.key)).size, 86);
  districts.forEach((d, i) => assert.equal(core.filter((m) => m.zone === i).length, d[2]));
  missions.forEach((m, i) => {
    assert.equal(m.id, i);
    assert.equal(m.page, i < 66 ? i + 7 : 73 + Math.floor((i - 66) / 2));
    assert.ok(districts[m.zone] && m.title && m.si, m.key);
    assert.equal(m.steps.length, 4);
    assert.equal(new Set(m.steps).size, 4);
    assert.ok(
      m.steps.every((s) => s.trim().length > 4),
      m.key,
    );
  });
});

test('every practical can be solved in Lite and rendered on the Godot bench', () => {
  const modes = new Set();
  for (const m of missions) {
    const a = instrument(m.id);
    modes.add(a.mode);
    assert.notEqual(a.read(a.values[a.start]), a.target, m.key);
    assert.ok(
      a.values.some((x) => a.read(x) === a.target),
      m.key,
    );
    assert.equal(a.read(a.probe), a.correct, m.key);
    assert.notEqual(a.target, a.correct, m.key);
    assert.ok(a.answers.length >= 2 && a.answers.includes(a.correct), m.key);
    assert.equal(a.answers.length, new Set(a.answers).size);
    a.values.forEach((x, i) => {
      const pose = a.pose(i);
      assert.ok(Number.isFinite(a.read(x)) && Object.values(pose).every(Number.isFinite), m.key);
      assert.ok(pose.ratio >= 0 && pose.ratio <= 1 && pose.reference <= 1, m.key);
      if (a.mode === 'logic') assert.equal(Math.round(pose.ratio * 15), a.read(x), m.key);
    });
  }
  assert.deepEqual([...modes].sort(), ['fit', 'level', 'logic', 'meter', 'shaft', 'survey', 'wave']);
});

test('sample results and linked 3D measurements', () => {
  const sand = instrument(0);
  assert.equal(sand.read(120), 20);
  const { ratio, reference } = sand.pose(sand.values.indexOf(120));
  assert.ok(Math.abs(ratio / reference - 1.2) < 1e-6);
  assert.equal(instrument(18).read(330), 9.09);
  const rms = instrument(22);
  const fullScale = rms.pose(rms.values.indexOf(16));
  assert.equal(rms.pose(0).frequency, fullScale.frequency);
  assert.equal(rms.pose(0).reference * 8, fullScale.reference);
  assert.equal(instrument(24).pose(10).phase, Math.PI / 2);
  assert.equal(instrument(42).read(8.1), 81);
  assert.equal(instrument(53).read('110'), 0);
  assert.equal(instrument(60).read(35), 8.5);
  assert.equal(instrument(85).read(410), 446);
});

test('planning order is shuffled while answer position is unrestricted', (t) => {
  t.mock.method(Math, 'random', () => 0.99);
  assert.deepEqual(shuffled([1, 0]), [1, 0]);
  assert.notDeepEqual(shuffled([0, 1, 2, 3], true), [0, 1, 2, 3]);
});

test('XP is per learner and persists at the highest stage, with no replay bonus', () => {
  const student = {};
  let total = 0;
  for (const m of missions) {
    assert.equal(award(student, m, 150), 0);
    const deltas = [30, 70, 30, 100, 100].map((n) => award(student, m, n));
    assert.deepEqual(deltas, [30, 40, 0, 30, 0]);
    total += deltas.reduce((a, b) => a + b);
    assert.equal(progress({}, m), 0);
  }
  const stored = JSON.parse(JSON.stringify(student));
  assert.equal(total, 8600);
  assert.ok(missions.every((m) => progress(stored, m) === 100));
});
