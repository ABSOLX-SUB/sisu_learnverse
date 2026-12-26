import test from 'node:test';
import assert from 'node:assert/strict';
import {
  catalog,
  questions,
  readings,
  modelFor,
  saveQuiz,
  stationIndex,
  btCatalog,
} from './src/bst/mcq.js';
import { jobs, stations, unlocked, xp } from './src/bst/course.js';
import { measurements } from './src/bst/measurements.js';
import groups from './src/bst/revision.json' with { type: 'json' };

const en = (e) => e;
const si = (_, s) => s;
test('BT guide practicals, bonus and revision stations link to distinct bilingual sets', () => {
  assert.equal(catalog.length, 148);
  assert.equal(new Set(catalog.map((m) => m.key)).size, 148);
  assert.deepEqual(
    groups.flatMap((row) => row[0]).sort((a, b) => a - b),
    stations.map((s) => s.id),
  );
  for (const job of jobs) assert.equal(catalog[job.id - 1].entry, job);
  for (const station of stations) assert.equal(catalog[stationIndex(station.id)].entry, station);
  for (const t of [en, si]) {
    const { districts, missions } = btCatalog(t);
    assert.equal(districts.length, 12);
    for (const m of missions) {
      assert.ok(districts[m.zone] && m.title && m.si && m.code);
      const set = questions(m.id, t);
      assert.equal(set.length, 5);
      assert.equal(new Set(set.map((q) => q.prompt)).size, 5);
      for (const q of set) {
        assert.ok(q.reason && q.type && q.prompt);
        assert.ok(q.options.length >= 3 && q.options.includes(q.answer));
        assert.equal(new Set(q.options).size, q.options.length);
        assert.doesNotMatch(JSON.stringify(q), /undefined|NaN|~|\{x\}/);
        if (t === si) assert.match(q.prompt, /[\u0d80-\u0dff]/);
      }
    }
  }
});
test('BT measurements have unique inverse readings and exactly one incorrect log row', () => {
  for (const m of catalog) {
    const a = readings(modelFor(m));
    const out = a.values.map(a.read);
    assert.ok(out.length >= 5 && out.every(Number.isFinite));
    assert.equal(new Set(out).size, out.length);
    if (a.output.endsWith('· %')) assert.ok(out.every((n) => n >= 0 && n <= 100));
    for (let run = 0; run < 8; run++) {
      const [, predict, inverse, , audit] = questions(m.id, en);
      assert.equal(+predict.answer, a.read(predict.rows[0][1]));
      assert.equal(a.read(+inverse.answer), inverse.rows[1][1]);
      const wrong = audit.rows.slice(1).filter(([x, y]) => a.read(+x.slice(4)) !== y);
      assert.deepEqual(
        wrong.map(([x]) => x[0]),
        [audit.answer],
      );
    }
  }
});
test('BT numeric examples match the campus exercises and rainwater efficiency', () => {
  for (const [id, x, y] of [
    [4, 54, 2.7],
    [5, 2, 5],
    [6, 8, 80],
    [10, 20, 75],
    [32, 12, 12],
    [35, 6, 12],
    [39, 9, 3.5],
    [47, 10, 160],
  ]) {
    assert.equal(readings(id).read(x), y);
  }
  for (const m of measurements.slice(1)) assert.ok(m[6].includes('{x}'));
});
test('BT best marks do not change station status, locked jobs, stars, ET marks or exams', () => {
  const user = { bst: { scores: {}, revised: {}, best: { 12: 7 } }, etMcq: { a: 4 } };
  saveQuiz(user, catalog[0], 4);
  saveQuiz(user, catalog[0], 1);
  saveQuiz(user, catalog[stationIndex(1)], 0);
  assert.deepEqual(user.bst.mcq, { 'practical-1': 4, 'station-1': 0 });
  assert.equal(xp(user.bst.scores), 0);
  assert.equal(unlocked(jobs[1], user.bst.scores), false);
  assert.deepEqual(user.bst.best, { 12: 7 });
  assert.deepEqual(user.bst.revised, {});
  assert.deepEqual(user.etMcq, { a: 4 });
});
