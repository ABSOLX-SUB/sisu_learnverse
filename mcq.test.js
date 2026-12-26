import test from 'node:test';
import assert from 'node:assert/strict';
import { missions } from './src/et/course.js';
import { instrument } from './src/et/models.js';
import { questions, saveQuiz } from './src/et/mcq.js';

const en = (e) => e;
const si = (_, s) => s;
test('Every ET practical has a complete five-question set in both languages', () => {
  assert.equal(missions.length, 86);
  assert.equal(new Set(missions.map((m) => m.key)).size, 86);
  for (const { id } of missions)
    for (const t of [en, si]) {
      const batch = questions(id, t);
      assert.equal(batch.length, 5);
      for (const q of batch) {
        assert.ok(q.prompt && q.setup && q.reason && q.type, id + ' missing text');
        assert.ok(q.options.length >= 3 && q.options.includes(q.answer));
        assert.equal(new Set(q.options).size, q.options.length);
        assert.doesNotMatch(JSON.stringify(q), /undefined|NaN|~|\{x\}/);
        if (t === si) assert.match(q.prompt, /[\u0d80-\u0dff]/);
      }
    }
});
test('Shuffled settings, logic sequences and error logs have one valid answer in the simulation', () => {
  for (const { id } of missions) {
    const a = instrument(id);
    const read = (s) => a.read(a.values.find((v) => String(v) === s));
    for (let run = 0; run < 15; run++) {
      const [, predict, inverse, , audit] = questions(id, en);
      if (new Set(a.values.map(a.read)).size >= 5) {
        assert.equal(predict.answer, String(a.read(predict.rows[0][1])));
        assert.deepEqual(
          inverse.options.filter((v) => read(v) === inverse.rows[1][1]),
          [inverse.answer],
        );
      } else {
        const seq = (q) => q.rows[0][1].split('   /   ').map(read);
        assert.equal(predict.answer, seq(predict).join('   /   '));
        assert.equal(+inverse.answer, seq(inverse).filter((y) => y === inverse.rows[1][1]).length);
      }
      const faults = audit.rows.slice(1).filter(([label, y]) => read(label.slice(4)) !== y);
      assert.equal(faults.length, 1);
      assert.equal(faults[0][0][0], audit.answer);
    }
  }
});
test('Best quiz score is isolated per learner and station and does not change practical progress', () => {
  const a = { et: { a: 30 } },
    b = {};
  saveQuiz(a, missions[1], 4);
  saveQuiz(a, missions[1], 2);
  saveQuiz(a, missions[2], 0);
  saveQuiz(b, missions[1], 1);
  assert.deepEqual(a, { et: { a: 30 }, etMcq: { [missions[1].key]: 4, [missions[2].key]: 0 } });
  assert.equal(b.etMcq[missions[1].key], 1);
});
