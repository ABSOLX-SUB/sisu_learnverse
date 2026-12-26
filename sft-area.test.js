import test from 'node:test';
import assert from 'node:assert/strict';
import {
  jobs,
  areaCourse,
  tiles,
  netArea,
  order,
  volume,
  base,
  wall,
  rim,
} from './src/sft/area.js';
import { areaModel, areaView, campusModel } from './src/sft/models.js';
import { index } from './src/sft/guide.js';
import { questions } from './src/sft/quiz.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (x) => x,
  si = (_, s) => s;
test('SFT index follows the Grade 12 and 13 contents and separates page references from activities', () => {
  assert.equal(index.length, 25);
  assert.deepEqual(
    index.filter((x) => x.grade === 12).map((x) => x.unit),
    Array.from({ length: 13 }, (_, i) => i + 1),
  );
  assert.equal(index[13].first, 46);
  assert.equal(index.at(-1).last, 82);
  assert.deepEqual(
    jobs.map((x) => [x.code, x.page, x.topic]),
    [
      ['01', 4, '1.1'],
      ['02', 5, '1.1'],
      ['03', 6, '1.2'],
    ],
  );
});
test('SFT 01 allows retries but only pays for improvements', () => {
  const scores = {};
  for (const [i, job] of jobs.entries()) {
    assert.ok(unlocked(job, scores));
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(job, scores, 4).gain, 40);
    assert.equal(award(job, scores, 1).gain, 30);
    assert.equal(award(job, scores, 0).gain, 30);
    assert.equal(award(job, scores, 2).gain, 0);
  }
  assert.deepEqual(totals(scores), { count: 3, xp: 300, stars: 9 });
});
test('SFT examples match the guide, including cuts, dome, depth and units', () => {
  assert.deepEqual([netArea, tiles, order], [22, 88, 96]);
  assert.deepEqual([rim, wall, base, wall + base, wall + 3 * base], [22, 220, 38.5, 258.5, 335.5]);
  assert.equal(volume(6), 1200);
  assert.equal(volume(6) / 200, 6);
  assert.equal(areaModel('tiles', 4, 96).parts.filter((r) => r[6] === 'ffaf35').length, 8);
  assert.equal(
    areaModel('tiles', 3, 88).parts.filter((r) => ['16887f', '40b6aa'].includes(r[6])).length,
    88,
  );
  assert.equal(areaModel('tank', 1, 0).parts.length + 2, areaModel('tank', 1, 6).parts.length);
  assert.equal(areaModel('tank', 4, 2).parts.filter((r) => r[6] === '3676c9').length, 144);
});
test('Each practical includes three demo scenes, five tasks, one knowledge check and five bilingual MCQs', () => {
  const a = areaCourse(en),
    b = areaCourse(si);
  for (const [i, j] of jobs.entries()) {
    assert.equal(a[j.id].demo.length, 3);
    assert.equal(a[j.id].steps.length, 5);
    assert.match(j.check.reason, /[\u0D80-\u0DFF]/);
    for (const [n, q] of a[j.id].steps.entries()) {
      const other = b[j.id].steps[n];
      assert.equal(q.answer, other.answer);
      assert.match(other.why, /[\u0D80-\u0DFF]/);
      assert.match(other.prompt, /[\u0D80-\u0DFF]/);
      if (q.dial) {
        const { min, max, step } = q.dial;
        assert.ok(q.answer >= min && q.answer <= max && Number.isInteger((q.answer - min) / step));
      } else assert.ok(other.choices[q.answer] && q.choices[q.answer]);
    }
    for (const lang of [en, si]) {
      const quiz = questions(i, lang);
      assert.equal(quiz.length, 5);
      for (const q of quiz) {
        assert.ok(q.prompt && q.reason && q.options.includes(q.answer));
        assert.equal(new Set(q.options).size, 3);
        if (lang === si) assert.match(q.prompt, /[\u0D80-\u0DFF]/);
      }
    }
  }
});
test('SFT map and practicals render across all rotations and slider limits', () => {
  function check({ parts, pins }) {
    assert.ok(parts.length > 7);
    for (const row of parts) {
      assert.ok(row.slice(3, 6).every((a) => a > 0));
      assert.ok(row.every((a, i) => (i === 6 ? /^[0-9a-f]{6}$/i.test(a) : Number.isFinite(a))));
    }
    for (const [i, [x, y]] of pins.entries()) {
      assert.ok(x > 50 && x < 790 && y > 50 && y < 590);
      for (const [u, w] of pins.slice(i + 1)) assert.ok(Math.hypot(x - u, y - w) > 112);
    }
  }
  for (let k = 0; k < 4; k++) check(campusModel((k * Math.PI) / 2));
  for (const t of [en, si])
    for (const j of jobs) {
      const lesson = areaCourse(t)[j.id];
      for (const [n, q] of lesson.steps.entries()) {
        for (const v of q.dial
          ? [q.dial.min, q.answer, q.dial.max]
          : [q.marked ? -1 : 0, q.answer]) {
          const view = areaView(j.id, n, v, t, lesson);
          assert.doesNotMatch(view.title + view.content, /NaN|undefined/);
          for (const p of [0, 0.5, 1])
            for (let k = 0; k < 8; k++) check(areaModel(j.id, n, v, (k * Math.PI) / 4, p));
        }
      }
    }
});
