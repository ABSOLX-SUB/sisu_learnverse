import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  postharvestCourse,
  harvest,
  fieldLoss,
  loaded,
  transitLoss,
  delivered,
  totalLoss,
  overallRate,
  transitRate,
} from './src/ag/postharvest.js';
import {
  postharvestModel,
  postharvestCampus,
  postharvestView,
} from './src/ag/postharvest-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';

const en = (a) => a,
  si = (_, b) => b;
const course = postharvestCourse(en);

test('AG 14 covers both Grade 13 postharvest lessons', () => {
  assert.equal(subjectWorkshops('agriculture', en)[13].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => j.topic),
    ['14.1–14.2', '14.3–14.4'],
  );
  jobs.forEach((j, i) => assert.deepEqual([j.grade, j.page, j.code], [13, 58 + i, String(55 + i)]));
  assert.equal(agUnits[13].last, 59);
  assert.ok(agCount >= 56);
});

test('The banana that ripens in the demonstration is the mature green sample', () => {
  const id = 'marketRipeness';
  assert.deepEqual(
    course[id].steps.map((q) => q.answer),
    [1, 2, 2, 1, 1],
  );
  const before = postharvestModel(id, 2, 2, 0, 0),
    after = postharvestModel(id, 2, 2, 0, 1);
  assert.deepEqual(captions(before, en), ['A', 'Thin', 'B', 'Full, firm', 'C', 'Ripe']);
  assert.deepEqual(captions(after, en), ['A', 'Thin', 'B', 'Ripe', 'C', 'Ripe']);
  const ripe = (f) => f.parts.filter((a) => a[6] === 'ffdf42').length;
  assert.ok(ripe(before) > 0);
  assert.equal(ripe(after), 2 * ripe(before));
  assert.deepEqual(captions(postharvestModel(id, 3, 1), en), [
    'A',
    '10 °Bx',
    'Target',
    '≥ 12 °Bx',
    'B',
    '14 °Bx',
  ]);
});

test('Rates use the correct incoming mass and retain the decimal in both languages', () => {
  assert.deepEqual(
    [harvest, fieldLoss, loaded, transitLoss, delivered, totalLoss],
    [120, 6, 114, 12, 102, 18],
  );
  assert.equal(loaded + fieldLoss, harvest);
  assert.equal(delivered + transitLoss, loaded);
  assert.equal(delivered + totalLoss, harvest);
  assert.equal(overallRate, 15);
  assert.equal(transitRate, 10.5);
  assert.deepEqual(
    course.tomatoDelivery.steps.map((q) => q.answer),
    [114, 102, 18, 15, 10.5, 2],
  );
  for (const t of [en, si]) {
    const values = (n, v, p) =>
      captions(postharvestModel('tomatoDelivery', n, v, 0, p), t).filter((_, i) => i % 2);
    assert.deepEqual(values(3, 15, 1), ['120 kg', '18 kg', '15%']);
    assert.deepEqual(values(4, 10.5, 1), ['114 kg', '12 kg', '10.5%']);
    assert.deepEqual(values(4, 10.5, 0), ['114 kg', '12 kg', '0%']);
    assert.deepEqual(values(5, 2, 1), ['102 kg', '12 kg', '6 kg']);
  }
});

test('AG 14 opens sequentially and retains the best score', () => {
  const scores = { nurseryRecords: 3 };
  assert.equal(unlocked(jobs[1], scores, jobs), false);
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const job of jobs) {
    assert.ok(unlocked(job, scores, jobs));
    assert.equal(award(job, scores, 1, jobs).gain, 70);
    assert.equal(award(job, scores, 0, jobs).gain, 30);
    assert.equal(award(job, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 2, stars: 6, xp: 200 });
  assert.equal(scores.nurseryRecords, 3);
});

test('AG 14 has bilingual demos, corrections and 10 unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[13],
      prompts = new Set();
    for (const job of jobs) {
      const c = lab.course(t)[job.id];
      assert.equal(c.steps.length, job.id === 'marketRipeness' ? 5 : 6);
      assert.deepEqual(
        c.demo,
        c.steps.map((q, i) => [i, q.answer, q.why]),
      );
      for (const q of c.steps) {
        if (q.dial) {
          const { min, max, step, start } = q.dial;
          assert.ok(q.answer >= min && q.answer <= max && q.answer !== start);
          assert.ok(Number.isInteger((q.answer - min) / step));
        } else assert.ok(q.choices[q.answer]);
        if (t === si) for (const s of [q.prompt, q.why]) assert.match(s, /[අ-ෆ]/);
      }
      const quiz = lab.questions(job);
      assert.equal(quiz.length, 5);
      for (const q of quiz) {
        assert.ok(q.type.endsWith(job.code));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const s of [q.prompt, q.reason]) assert.match(s, /[අ-ෆ]/);
        prompts.add(q.prompt);
      }
    }
    assert.equal(prompts.size, 10);
  }
});

function captions(f, t) {
  const labels = [];
  const ctx = {
    save() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    restore() {},
    scale() {},
    beginPath() {},
    roundRect() {},
    fill() {},
    fillText(value, x, y) {
      assert.ok(x > 0 && x < 840 && y > 0 && y < 640);
      labels.push(value);
    },
  };
  f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
  return labels;
}

test('Both models animate with working labels and selection pins in all eight views', () => {
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins, parts } = postharvestCampus(angle);
    for (const part of parts) assert.match(part[6], /^[a-f0-9]{6}$/i);
    assert.equal(pins.length, 2);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => postharvestModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          const q = course[id].steps[n];
          if (q.marked)
            assert.deepEqual(
              f.pins.map((a) => a[2]),
              q.choices.map((_, i) => 'ABC'[i]),
            );
          for (const [x, y] of f.pins) assert.ok(x > 30 && x < 810 && y > 150 && y < 610);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = captions(f, t);
            const { content } = postharvestView(id, n, v, t, postharvestCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
  }
});
