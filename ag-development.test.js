import test from 'node:test';
import assert from 'node:assert/strict';
import { agIndex, agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  developmentCourse,
  plots,
  productivity,
  land,
  increase,
  use,
  rice,
} from './src/ag/development.js';
import {
  landState,
  developmentModel,
  developmentCampus,
  developmentView,
} from './src/ag/development-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { contents } from './src/sft/guide.js';
const en = (a) => a,
  si = (_, b) => b;
const course = developmentCourse(en);
const answers = (id) => course[id].steps.map((q) => q.answer);

test('AG has its own 19-unit guide and five development stations covering 1.1–1.7', () => {
  assert.equal(agIndex.length, 19);
  assert.equal(agIndex.filter((x) => x.grade === 12).length, 11);
  assert.equal(agIndex[11].first, 48);
  assert.equal(agIndex.at(-1).last, 85);
  assert.equal(
    agIndex.reduce((sum, u) => sum + 1 + u.last - u.first, 0),
    82,
  );
  for (let i = 1; i < 19; i++) assert.equal(agIndex[i - 1].last + 1, agIndex[i].first);
  assert.match(contents(en, agIndex, 'AG'), /Soil quality/);
  assert.doesNotMatch(contents(si, agIndex, 'AG'), /SFT/);
  const labs = subjectWorkshops('agriculture', en);
  assert.equal(labs[0].jobs, jobs);
  assert.equal(agCount, labs.slice(0, agUnits.length).flatMap((l) => l.jobs).length);
  assert.deepEqual(
    jobs.map((j) => j.page),
    [4, 5, 6, 7, 8],
  );
  assert.deepEqual(
    jobs.map((j) => j.topic),
    ['1.1', '1.2', '1.3', '1.4–1.5', '1.6–1.7'],
  );
  assert.ok(jobs.every((j) => j.grade === 12 && !allJobs.some((s) => s.id === j.id)));
});

test('the farm with the larger harvest has lower productivity per litre', () => {
  assert.deepEqual(plots.map(productivity), [50, 45]);
  const [harvest, rateA, rateB, efficient] = answers('waterHarvest');
  assert.deepEqual([rateA, rateB], [50, 45]);
  assert.ok(plots[harvest].kg > plots[efficient].kg);
  assert.ok(productivity(plots[harvest]) < productivity(plots[efficient]));
});
test('the Yala comparison uses percentage points for the gap and original area for growth', () => {
  const [before, after, idx, growth] = answers('canalSurvey');
  assert.equal(before, use(land.before));
  assert.equal(after, use(land.after));
  assert.deepEqual(landState(0, before), { ha: 60, share: 50 });
  assert.deepEqual(landState(1, after, 0), { ha: 60, share: 50 });
  assert.deepEqual(landState(1, after), { ha: 90, share: 75 });
  assert.equal(+course.canalSurvey.steps[2].choices[idx], after - before);
  assert.equal(growth, increase(land.after, land.before));
  assert.equal(growth, 50);
  for (let v = 0; v <= 100; v += 5) {
    assert.equal(landState(1, v).share, v);
    assert.equal(landState(1, v).ha, 1.2 * v);
  }
});
test('the price paid between farm and mill is counted only once', () => {
  const [, farm, mill, total] = answers('riceChain');
  assert.deepEqual([farm, mill, total], [50, 40, 90]);
  assert.equal(farm + mill, rice.output - rice.inputs);
});
test('old extra-practice scores do not unlock AG stations or dilute their rewards', () => {
  const scores = { runoff: 3 };
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const j of jobs) {
    assert.ok(unlocked(j, scores, jobs));
    assert.equal(award(j, scores, 1, jobs).gain, 70);
    assert.equal(award(j, scores, 0, jobs).gain, 30);
    assert.equal(award(j, scores, 3, jobs).gain, 0);
  }
  assert.equal(scores.runoff, 3);
  assert.deepEqual(totals(scores, jobs), { count: 5, stars: 15, xp: 500 });
});
test('five unique quizzes and translated corrections in both languages', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[0],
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
          assert.ok(q.answer >= q.dial.min && q.answer <= q.dial.max);
          assert.equal((q.answer - q.dial.min) % q.dial.step, 0);
          assert.notEqual(q.answer, q.dial.start);
        } else assert.ok(q.choices[q.answer]);
        if (t === si) for (const v of [q.prompt, q.why]) assert.match(v, /[අ-ෆ]/);
      }
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.ok(q.type.endsWith(job.code));
        if (t === si) for (const v of [q.prompt, q.reason]) assert.match(v, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 25);
  }
});
test('AG stations animate, show matching pins and render bilingual displays at every rotation', () => {
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const { pins } = developmentCampus(angle);
    assert.equal(pins.length, 5);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs) {
      for (const [n, v] of course[id].demo) {
        const q = course[id].steps[n];
        const frame = (p) => developmentModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' step ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          assert.equal(f.pins.length, q.marked ? q.choices.length : 0);
          for (const part of f.parts)
            assert.ok(
              part.every((x, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = [];
            const ctx = {
              save() {},
              restore() {},
              scale() {},
              beginPath() {},
              roundRect() {},
              fill() {},
              fillText(x) {
                labels.push(x);
              },
            };
            f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
            assert.ok(labels.length);
            const { content } = developmentView(id, n, v, t, developmentCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
    }
  }
});
