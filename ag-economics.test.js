import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import { jobs, economicsCourse } from './src/ag/economics.js';
import {
  market,
  harvest,
  packs,
  economicsModel,
  economicsView,
  economicsCampus,
} from './src/ag/economics-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = economicsCourse(en);

test('AG 16 follows lessons 71–76 on pages 74–79', () => {
  assert.equal(subjectWorkshops('agriculture', en)[15].jobs, jobs);
  assert.equal(jobs.length, 6);
  assert.equal(new Set(jobs.map((j) => j.id)).size, 6);
  jobs.forEach((j, i) => assert.deepEqual([j.grade, j.page, j.code], [13, 74 + i, String(71 + i)]));
  assert.equal(agUnits[15].last, 79);
  assert.ok(agCount >= 76);
});

test('Dial answers use the correct basis for costs, quantities and sales', () => {
  const values = (id) => course[id].steps.filter((q) => q.dial).map((q) => q.answer);
  assert.deepEqual(values('cropChoice'), [45000]);
  assert.deepEqual(values('marketCurves'), [100, 200, 170]);
  assert.deepEqual(values('priceGap'), [150, 90]);
  assert.deepEqual(values('batchCosts'), [12000 + 28000, 48000 / 600, (48000 - 40000) / 200]);
  assert.deepEqual(values('inputReturn'), [18 - 10, 5 * 100, 3]);
  assert.deepEqual(values('fruitPacks'), [150 - 100, 6000 / 50, 160 * 50 - 6000]);
});
test('Markets clear at the guide price and move after a supply shock', () => {
  assert.equal(market(150).gap, 0);
  assert.equal(market(120).gap, 90);
  assert.equal(market(180).gap, -90);
  assert.deepEqual(market(170, 60), { demand: 160, supply: 160, gap: 0 });
  for (let p = 80; p <= 220; p += 5) assert.equal(market(p, 60).gap, market(p).gap + 60);
});
test('Highest yield differs from highest return and the fruit stand breaks even', () => {
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((u) => harvest(u).net),
    [0, 600, 1000, 1100, 900],
  );
  assert.deepEqual(packs(120), { revenue: 18000, cost: 18000, profit: 0 });
  assert.equal(packs(160).profit, 2000);
  assert.ok(packs(115).profit < 0);
});
test('AG 16 opens sequentially and retains the best score', () => {
  const scores = { nurseryRecords: 3 };
  assert.equal(unlocked(jobs[1], scores, jobs), false);
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const job of jobs) {
    assert.ok(unlocked(job, scores, jobs));
    assert.equal(award(job, scores, 1, jobs).gain, 70);
    assert.equal(award(job, scores, 0, jobs).gain, 30);
    assert.equal(award(job, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 6, stars: 18, xp: 600 });
  assert.equal(scores.nurseryRecords, 3);
});

test('AG 16 has bilingual demos, corrections and 30 unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[15],
      prompts = new Set();
    for (const job of jobs) {
      const c = lab.course(t)[job.id];
      assert.ok(c.steps.length >= 3);
      assert.deepEqual(
        c.demo,
        c.steps.map((q, i) => [i, q.answer, q.why]),
      );
      for (const q of c.steps) {
        if (q.dial) {
          const { min, max, step, start } = q.dial;
          assert.ok(q.answer >= min && q.answer <= max && q.answer !== start);
          assert.ok(Math.abs((q.answer - min) / step - Math.round((q.answer - min) / step)) < 1e-9);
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
    assert.equal(prompts.size, 30);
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
      assert.ok(value);
      labels.push(value);
    },
  };
  f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
  return labels;
}

test('All six models animate with working labels and selection pins in all eight views', () => {
  const translated = economicsCourse(si);
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins, parts } = economicsCampus(angle);
    for (const part of parts) assert.match(part[6], /^[a-f0-9]{6}$/i);
    assert.equal(pins.length, 6);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => economicsModel(id, n, v, angle, p);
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
            const { content } = economicsView(
              id,
              n,
              v,
              t,
              t === en ? course[id] : translated[id],
              p,
            );
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
  }
});

test('Graph markers meet at equilibrium and break-even, but separate for a shortage', () => {
  function markers(id, n, v) {
    const { content } = economicsView(id, n, v, en, course[id]);
    return [...content.matchAll(/translate\(([^)]+)\)/g)].map((m) => m[1]);
  }
  for (const [id, n, v] of [
    ['priceGap', 0, 150],
    ['marketCurves', 3, 170],
    ['fruitPacks', 2, 120],
  ]) {
    const points = markers(id, n, v);
    assert.equal(points.length, 2);
    assert.equal(points[0], points[1]);
  }
  const gap = markers('priceGap', 1, 90);
  assert.notEqual(gap[0], gap[1]);
});
