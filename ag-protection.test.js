import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import { jobs, protectionCourse, counts, weeks, volumes } from './src/ag/protection.js';
import { protectionModel, protectionCampus, protectionView } from './src/ag/protection-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';

const en = (a) => a,
  si = (_, b) => b;
const course = protectionCourse(en);

test('AG 12 opens Grade 13 with seven guide lessons and independent scores', () => {
  assert.equal(subjectWorkshops('agriculture', en)[11].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => j.topic),
    ['12.1–12.2', '12.3', '12.4', '12.5', '12.6–12.7', '12.8–12.9', '12.10'],
  );
  assert.equal(new Set(jobs.map((j) => j.id)).size, 7);
  jobs.forEach((j, i) => assert.deepEqual([j.grade, j.page, j.code], [13, 48 + i, String(45 + i)]));
  assert.equal(agUnits[11].last, 54);
  assert.ok(agCount >= 51);
});

test('The sample density, threshold crossings and water estimates match the observed readings', () => {
  const answers = (id) => course[id].steps.map((q) => q.answer);
  assert.deepEqual(counts, [4, 7, 5, 8]);
  const area = 0.5 ** 2 * counts.length;
  assert.deepEqual(answers('weedFrames').slice(0, 3), [
    0.25,
    area,
    counts.reduce((a, b) => a + b) / area,
  ]);
  assert.deepEqual(weeks, [2, 4, 6, 9]);
  assert.deepEqual(answers('pestTrend').slice(0, 3), [
    5,
    weeks.findIndex((x) => x > 5) + 1,
    weeks.findIndex((x) => x > 8) + 1,
  ]);
  assert.deepEqual(volumes, [490, 510, 300]);
  const mean = (volumes[0] + volumes[1]) / 2,
    shortfall = mean - volumes[2];
  assert.deepEqual(answers('waterCollectors'), [2, mean, shortfall, (shortfall / mean) * 100]);
  const read = (p) =>
    captions(protectionModel('waterCollectors', 0, 2, 0, p), en).filter((x) => x.endsWith('mL'));
  assert.deepEqual(read(0), ['0 mL', '0 mL', '0 mL']);
  assert.deepEqual(read(1), ['490 mL', '510 mL', '300 mL']);
  assert.deepEqual(read(0.5), ['245 mL', '255 mL', '150 mL']);
});

test('AG 12 opens sequentially and retains the best score', () => {
  const scores = { nurseryRecords: 3 };
  assert.equal(unlocked(jobs[1], scores, jobs), false);
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const job of jobs) {
    assert.ok(unlocked(job, scores, jobs));
    assert.equal(award(job, scores, 1, jobs).gain, 70);
    assert.equal(award(job, scores, 0, jobs).gain, 30);
    assert.equal(award(job, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 7, stars: 21, xp: 700 });
  assert.equal(scores.nurseryRecords, 3);
});

test('AG 12 has bilingual demos, corrections and 35 unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[11],
      prompts = new Set();
    for (const job of jobs) {
      const c = lab.course(t)[job.id];
      assert.equal(c.steps.length, 4);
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
    assert.equal(prompts.size, 35);
  }
});

test('The second field observation and its count remain visible before answering', () => {
  const frame = (v, p) => protectionModel('fieldPatterns', 2, v, 0, p);
  for (const [v, p, count] of [
    [1, 0, 3],
    [1, 0.5, 5],
    [1, 1, 7],
    [-1, 1, 7],
  ]) {
    const f = frame(v, p);
    assert.equal(f.parts.filter((a) => a[6] === 'f78735').length, 6 + count);
    assert.ok(captions(f, en).includes('3 → ' + count));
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

test('All seven models animate with working labels and selection pins in all eight views', () => {
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins, parts } = protectionCampus(angle);
    for (const part of parts) assert.match(part[6], /^[a-f0-9]{6}$/i);
    assert.equal(pins.length, 7);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => protectionModel(id, n, v, angle, p);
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
            const { content } = protectionView(id, n, v, t, protectionCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
  }
});
