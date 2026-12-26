import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  establishmentCourse,
  pass,
  plot,
  trial,
  percentage,
  areaPerHour,
  netArea,
  spacePerPlant,
  population,
  withSpares,
} from './src/ag/establishment.js';
import {
  establishmentModel,
  establishmentCampus,
  establishmentView,
} from './src/ag/establishment-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = establishmentCourse(en);
const answers = (id) => course[id].steps.map((q) => q.answer);
test('AG 05 covers establishment lessons 21–24 in order', () => {
  assert.equal(subjectWorkshops('agriculture', en)[4].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => j.page),
    [24, 25, 26, 27],
  );
  assert.deepEqual(
    jobs.map((j) => j.code),
    ['21', '22', '23', '24'],
  );
  assert.equal(agUnits[4].last, 27);
  assert.ok(agCount >= 24);
  assert.deepEqual(answers('seedbed'), [0, 1, 2, 1]);
});
test('field capacity converts kilometres to metres before comparing hectares', () => {
  assert.equal(areaPerHour(pass), 6000);
  assert.equal(areaPerHour({ widthM: 2, kmh: 3 }), 6000);
  assert.equal(percentage(0.48, 0.6), 80);
  assert.deepEqual(answers('fieldPass'), [0, 1, 6000, 75]);
});
test('planting excludes paths and reserves seedlings separately', () => {
  assert.equal(netArea(plot), 50);
  assert.equal(spacePerPlant(plot), 0.125);
  assert.equal(population(plot), 400);
  assert.equal(withSpares(plot), 420);
  assert.equal(withSpares({ ...plot, length: 8, width: 5, paths: 10 }), 252);
  assert.deepEqual(answers('plantGrid'), [50, 2, 400, 420]);
});
test('establishment uses the original count and compares percentage points', () => {
  assert.equal(percentage(trial.tray, trial.planted), 95);
  assert.equal(percentage(trial.bed, trial.planted), 85);
  assert.equal(trial.tray - trial.bed, 4);
  assert.deepEqual(answers('trayTrial'), [0, 95, 85, 10]);
});
test('Earlier scores do not unlock AG 05 stations or dilute their rewards', () => {
  const scores = { leafClues: 3 };
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const j of jobs) {
    assert.ok(unlocked(j, scores, jobs));
    assert.equal(award(j, scores, 1, jobs).gain, 70);
    assert.equal(award(j, scores, 0, jobs).gain, 30);
    assert.equal(award(j, scores, 3, jobs).gain, 0);
  }
  assert.equal(scores.leafClues, 3);
  assert.deepEqual(totals(scores, jobs), { count: 4, stars: 12, xp: 400 });
});
test('AG 05 has five questions per station and translated corrections in both languages', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[4],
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
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.ok(q.type.endsWith(job.code));
        if (t === si) for (const v of [q.prompt, q.reason]) assert.match(v, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 20);
  }
});
test('Establishment stations animate, show matching pins and render bilingual displays at every rotation', () => {
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const { pins } = establishmentCampus(angle);
    assert.equal(pins.length, 4);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs) {
      for (const [n, v] of course[id].demo) {
        const q = course[id].steps[n];
        const frame = (p) => establishmentModel(id, n, v, angle, p);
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
            const { content } = establishmentView(id, n, v, t, establishmentCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
    }
  }
});
