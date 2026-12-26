import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  propagationCourse,
  trays,
  normal,
  perTray,
  percent,
  sampleMass,
  survival,
} from './src/ag/propagation.js';
import {
  propagationModel,
  propagationCampus,
  propagationView,
} from './src/ag/propagation-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = propagationCourse(en);
const answers = (id) => course[id].steps.map((q) => q.answer);
test('AG 08 covers seven source lessons in sequence', () => {
  assert.equal(subjectWorkshops('agriculture', en)[7].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => j.page),
    [36, 37, 38, 39, 40, 41, 42],
  );
  assert.deepEqual(
    jobs.map((j) => j.code),
    ['33', '34', '35', '36', '37', '38', '39'],
  );
  assert.equal(agUnits[7].last, 42);
  assert.ok(agCount >= 39);
});
test('count normal seedlings across all four trays', () => {
  assert.deepEqual(trays, [23, 21, 24, 22]);
  assert.equal(normal, 90);
  assert.equal(percent(normal, trays.length * perTray), 90);
  assert.deepEqual(answers('seedTrays'), [2, 90, 90, 1]);
});
test('sample mass and germination give the usable fraction', () => {
  assert.equal(sampleMass, 100);
  assert.deepEqual(answers('pureSeed'), [5, 95, 76, 2]);
  assert.deepEqual(answers('seedLabels'), [1, 0, 1, 2]);
});
test('seed anatomy and plant organs refer to the correct illustrated parts', () => {
  assert.deepEqual(answers('seedParts'), [1, 0, 0, 1]);
  assert.deepEqual(answers('plantOrgans'), [0, 1, 2, 1]);
  assert.deepEqual(answers('graftJoin'), [0, 1, 3, 1]);
});
test('compare survival with the correct starting group', () => {
  assert.deepEqual(survival, [86, 90]);
  assert.deepEqual(answers('nurseryRecords'), [35, 86, 90, 1]);
});
test('Earlier scores do not unlock AG 08 stations or dilute their rewards', () => {
  const scores = { cropCurve: 3 };
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const j of jobs) {
    assert.ok(unlocked(j, scores, jobs));
    assert.equal(award(j, scores, 1, jobs).gain, 70);
    assert.equal(award(j, scores, 0, jobs).gain, 30);
    assert.equal(award(j, scores, 3, jobs).gain, 0);
  }
  assert.equal(scores.cropCurve, 3);
  assert.deepEqual(totals(scores, jobs), { count: 7, stars: 21, xp: 700 });
});
test('AG 08 has five questions per station and translated corrections in both languages', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[7],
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
          const units = (q.answer - q.dial.min) / q.dial.step;
          assert.ok(Math.abs(units - Math.round(units)) < 1e-8);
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
    assert.equal(prompts.size, 35);
  }
});
test('Propagation stations animate, show matching pins and render bilingual displays at every rotation', () => {
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const { pins } = propagationCampus(angle);
    assert.equal(pins.length, 7);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs) {
      for (const [n, v] of course[id].demo) {
        const q = course[id].steps[n];
        const frame = (p) => propagationModel(id, n, v, angle, p);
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
              translate() {},
              rotate() {},
              beginPath() {},
              roundRect() {},
              fill() {},
              fillText(x) {
                labels.push(x);
              },
            };
            f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
            assert.ok(labels.length);
            if (id === 'nurseryRecords' || (id === 'seedParts' && n >= 2))
              assert.deepEqual(labels.slice(-2), ['A', 'B']);
            const { content } = propagationView(id, n, v, t, propagationCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
    }
  }
});
