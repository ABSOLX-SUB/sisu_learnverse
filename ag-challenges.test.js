import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  challengesCourse,
  calendar,
  flowers,
  trial,
  fruitSet,
  drop,
  percentDrop,
} from './src/ag/challenges.js';
import { challengesModel, challengesView, challengesCampus } from './src/ag/challenges-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = challengesCourse(en);

test('AG 19 completes all 82 guide lessons with MCQs and ordered progress in each workshop', () => {
  assert.equal(agUnits.length, 19);
  assert.equal(agCount, 82);
  assert.deepEqual(
    jobs.map((j) => [j.code, j.topic, j.page, j.grade]),
    [
      ['80', '19.1', 83, 13],
      ['81', '19.2', 84, 13],
      ['82', '19.3', 85, 13],
    ],
  );
  for (const t of [en, si]) {
    const labs = subjectWorkshops('agriculture', t).slice(0, 19);
    const ids = new Set(),
      scores = {};
    assert.equal(labs[18].jobs, jobs);
    for (const [i, lab] of labs.entries()) {
      const unit = agUnits[i];
      assert.equal(lab.jobs.length, unit.last - unit.first + 1);
      const lessons = lab.course(t);
      for (const [j, job] of lab.jobs.entries()) {
        assert.equal(job.page, unit.first + j);
        assert.equal(+job.code, ids.size + 1);
        assert.ok(!ids.has(job.id));
        ids.add(job.id);
        assert.ok(lessons[job.id]?.steps.length);
        assert.equal(lab.questions(job).length, 5);
        if (lab.jobs[j + 1]) assert.equal(unlocked(lab.jobs[j + 1], scores, lab.jobs), false);
        assert.equal(award(job, scores, 0, lab.jobs)?.gain, 100);
        assert.equal(award(job, scores, 2, lab.jobs)?.gain, 0);
      }
    }
    assert.deepEqual(
      totals(
        scores,
        labs.flatMap((l) => l.jobs),
      ),
      { count: 82, stars: 246, xp: 8200 },
    );
  }
});
test('Late rain moves the regular harvest to week 15 and an eight-week variety meets week 13', () => {
  const { rainCalendar: c } = course;
  const answers = c.steps.slice(0, 3).map((q) => q.answer);
  assert.deepEqual(answers, [5, 15, 8]);
  assert.equal(calendar.planned + calendar.delay + calendar.short, calendar.deadline);
  assert.match(challengesView('rainCalendar', 1, 15, en, c).content, /2 wk late/);
  assert.match(challengesView('rainCalendar', 2, 8, en, c).content, /On time/);
  assert.deepEqual(
    captions(challengesModel('rainCalendar', 2, 8), en).filter((_, i) => i % 2),
    ['5', '13', '13'],
  );
});
test('Pollination uses original group sizes and a percentage-point gap', () => {
  const { fruitSetTrial: c } = course;
  assert.equal(fruitSet(flowers.open), 70);
  assert.equal(fruitSet(flowers.covered), 30);
  assert.deepEqual(
    c.steps.slice(0, 3).map((q) => q.answer),
    [70, 30, 40],
  );
  assert.match(challengesView('fruitSetTrial', 2, 40, en, c).content, /40 pts/);
  assert.match(challengesView('fruitSetTrial', 2, 20, en, c).content, /20 pts/);
});
test('Machine trial distinguishes percentage reductions and absolute losses', () => {
  const { machineTrial: c } = course;
  assert.deepEqual([trial.hours, trial.infiltration].map(drop), [4, 12]);
  assert.deepEqual([trial.hours, trial.infiltration].map(percentDrop), [33.3, 40]);
  assert.equal(c.steps[1].choices[c.steps[1].answer], '33.3%');
  assert.deepEqual(
    c.steps.filter((q) => q.dial).map((q) => q.answer),
    [4, 12, 40],
  );
  assert.deepEqual(captions(challengesModel('machineTrial', 2, 12), en), [
    'Before',
    '30 mm/h',
    'After',
    '18 mm/h',
  ]);
});
test('AG 19 has bilingual demos, corrections and 15 unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[18],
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
    assert.equal(prompts.size, 15);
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

test('All three models animate with working labels and selection pins in all eight views', () => {
  const translated = challengesCourse(si);
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins, parts } = challengesCampus(angle);
    for (const part of parts) assert.match(part[6], /^[a-f0-9]{6}$/i);
    assert.equal(pins.length, 3);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => challengesModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = captions(f, t);
            const { content } = challengesView(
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
