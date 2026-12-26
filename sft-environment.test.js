import test from 'node:test';
import assert from 'node:assert/strict';
import { index } from './src/sft/guide.js';
import { subjectWorkshops } from './src/sft/library.js';
import {
  environmentCourse,
  jobs,
  water,
  rainfall,
  waste,
  saved,
  reduction,
} from './src/sft/environment.js';
import {
  environmentCampus,
  environmentModel,
  environmentView,
  rainState,
  auditState,
} from './src/sft/environment-models.js';
import { allJobs, award, totals, unlocked, workshops } from './src/sft/progress.js';
import { questions } from './src/sft/quiz.js';

const en = (a) => a,
  si = (_, b) => b;
test('the SFT campus covers every guide page and lesson across both grades', () => {
  const campus = subjectWorkshops('science', en);
  assert.equal(index.length, 25);
  assert.equal(workshops.length, 25);
  assert.equal(allJobs.length, 92);
  assert.equal(new Set(allJobs.map((j) => j.id)).size, 92);
  const pages = new Set();
  for (const [i, unit] of index.entries()) {
    const group = workshops[i];
    assert.deepEqual(campus[i].jobs, group);
    assert.equal(group[0].page, unit.first);
    assert.equal(group.at(-1).page, unit.last);
    for (const j of group) {
      assert.equal(j.grade, unit.grade);
      assert.equal(parseInt(j.code, 10), j.page - 3);
      pages.add(j.page);
    }
  }
  assert.deepEqual(
    [...pages],
    Array.from({ length: 79 }, (_, i) => 4 + i),
  );
  for (const t of [en, si]) {
    assert.equal(allJobs.flatMap((_, i) => questions(i, t)).length, 460);
  }
});
test('Grade 13 unit 25 unlocks in order and replays award only improvements', () => {
  assert.equal(workshops[24], jobs);
  const scores = { mailDraft: 3 };
  assert.equal(award(jobs[1], scores, 0), null);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.topic, '25.' + (i + 1));
    assert.equal(j.page, 77 + i);
    assert.equal(unlocked(j, scores), true);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 2).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 6, stars: 18, xp: 600 });
  assert.equal(scores.mailDraft, 3);
});
function labels(id, n, v, t = en) {
  const values = [];
  const ctx = {
    save() {},
    restore() {},
    scale() {},
    beginPath() {},
    roundRect() {},
    fill() {},
    fillText(value) {
      values.push(value);
    },
  };
  environmentModel(id, n, v).lettering({ width: 840, height: 640, getContext: () => ctx }, t);
  return values;
}
test('water and soil measurements stay fixed while students vary the estimates', () => {
  const course = environmentCourse(en);
  const [a, b] = water;
  const [, ratio, gap] = course.riverSamples.steps;
  assert.equal(ratio.answer, b.bod / a.bod);
  assert.equal(gap.answer, b.cod - a.cod);
  assert.deepEqual(labels('riverSamples', 1, ratio.answer), ['A', '2 mg/L', 'B ?', '18 mg/L']);
  assert.deepEqual(labels('riverSamples', 2, gap.answer), ['A', '8 mg/L', 'B ?', '60 mg/L']);
  assert.equal(labels('riverSamples', 1, 3).at(-1), '6 mg/L');
  assert.match(environmentView('riverSamples', 1, 3, en, course.riverSamples).content, /2 \/ 18/);
  assert.deepEqual(labels('soilTerrace', 1, 2), ['Salt', '4 g', 'Scale', '2 g']);
  assert.deepEqual(labels('soilTerrace', 1, 4, si), ['ලුණු', '4 g', 'තරාදිය', '4 g']);
});
test('equal rainfall totals produce different wet-day averages', () => {
  const [, a, b] = environmentCourse(en).rainGauge.steps;
  assert.equal(a.answer * 120, rainfall);
  assert.equal(b.answer * 90, rainfall);
  assert.deepEqual(rainState(1, a.answer), [15, 0]);
  assert.deepEqual(rainState(2, b.answer, 0.5), [15, 17.5]);
  assert.deepEqual(rainState(2, b.answer), [15, 20]);
});
test('the waste audit balances daily and weekly mass throughout playback', () => {
  const [, daily, percent, week] = environmentCourse(en).wasteAudit.steps;
  assert.equal(daily.answer, saved);
  assert.equal(percent.answer, reduction);
  assert.equal(week.answer, saved * 5);
  assert.deepEqual(auditState(1, daily.answer), { ...waste, cut: 0.9, percent: 37.5 });
  assert.deepEqual(auditState(2, percent.answer), auditState(1, daily.answer));
  assert.deepEqual(auditState(3, week.answer), { before: 12, after: 7.5, cut: 4.5, percent: 37.5 });
  for (let i = 0; i <= 100; i++) {
    const { cut, after, before } = auditState(3, week.answer, i / 100);
    assert.ok(Math.abs(cut + after - before) < 1e-8);
  }
});
test('all six workbenches animate, rotate and keep their interactive targets in frame', () => {
  for (let a = 0; a < 8; a++) {
    const angle = (a * Math.PI) / 4;
    const { pins } = environmentCampus(angle);
    assert.equal(pins.length, 6);
    assert.ok(pins.every(([x, y]) => x > 0 && x < 840 && y > 0 && y < 640));
    for (const { id } of jobs) {
      const c = environmentCourse(en)[id];
      for (const [n, v] of c.demo) {
        for (const p of [0, 0.5, 1]) {
          const frame = environmentModel(id, n, v, angle, p);
          assert.ok(
            frame.parts.every((part) =>
              part.every((x, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            ),
          );
          for (const t of [en, si])
            assert.doesNotMatch(labels(id, n, v, t).join(' '), /undefined|NaN|~/);
          assert.equal(frame.pins.length, c.steps[n].marked ? c.steps[n].choices.length : 0);
          assert.doesNotMatch(environmentView(id, n, v, en, c, p).content, /undefined|NaN|~/);
        }
        assert.notDeepEqual(
          environmentModel(id, n, v, angle, 0).parts,
          environmentModel(id, n, v, angle, 0.6).parts,
        );
      }
    }
  }
});
test('each station has bilingual feedback and five distinct MCQs', () => {
  for (const t of [en, si]) {
    const seen = new Set();
    for (const job of jobs) {
      const c = environmentCourse(t)[job.id];
      assert.equal(c.demo.length, c.steps.length);
      for (const q of c.steps) {
        assert.ok(q.why && q.prompt && !q.why.includes('~'));
        if (t === si) assert.ok(/[අ-ෆ]/.test(q.why) && /[අ-ෆ]/.test(q.prompt));
        if (q.dial) assert.ok(q.answer >= q.dial.min && q.answer <= q.dial.max);
        else assert.ok(q.choices[q.answer]);
      }
      const quiz = questions(allJobs.indexOf(job), t);
      assert.equal(quiz.length, 5);
      for (const q of quiz) {
        assert.ok(q.options.includes(q.answer));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.type.includes(job.code));
        if (t === si) assert.ok(/[අ-ෆ]/.test(q.reason) && /[අ-ෆ]/.test(q.prompt));
        seen.add(q.prompt);
      }
    }
    assert.equal(seen.size, 30);
  }
});
