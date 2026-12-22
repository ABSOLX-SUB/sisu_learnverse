import test from 'node:test';
import assert from 'node:assert/strict';
import { index } from './src/sft/guide.js';
import { subjectWorkshops } from './src/sft/library.js';
import { applicationsCourse, jobs } from './src/sft/applications.js';
import {
  applicationsCampus,
  applicationsModel,
  applicationsView,
  sheetState,
  pointState,
  interpolate,
} from './src/sft/applications-models.js';
import { allJobs, award, totals, unlocked, workshops } from './src/sft/progress.js';
import { questions } from './src/sft/quiz.js';

const en = (a) => a,
  si = (_, b) => b;
test('SFT 23 covers all four Grade 13 application lessons', () => {
  assert.equal(index[22].first, 71);
  assert.equal(index[22].last, 74);
  assert.equal(subjectWorkshops('science', en)[22].jobs, jobs);
  assert.equal(workshops[22], jobs);
  assert.deepEqual(
    jobs.map((j) => j.code),
    ['68', '69', '70', '71'],
  );
  assert.deepEqual(
    jobs.map((j) => [j.grade, j.page, j.topic]),
    [
      [13, 71, '23.1'],
      [13, 72, '23.2'],
      [13, 73, '23.2'],
      [13, 74, '23.3'],
    ],
  );
  const scores = { reportFiles: 3 };
  assert.equal(award(jobs[1], scores, 0), null);
  for (const j of jobs) {
    assert.equal(unlocked(j, scores), true);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 2).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 4, stars: 12, xp: 400 });
  assert.equal(scores.reportFiles, 3);
});
test('the sheet calculates the four running totals and anchors B6 across fill down', () => {
  const course = applicationsCourse(en).timeSheet;
  const [sum, count, ratio] = course.steps.map((q) => q.answer);
  assert.equal(sheetState(0, -1).sum, null);
  assert.equal(sheetState(0, sum).sum, 20);
  assert.deepEqual(
    sheetState(1, count).rows.map((row) => row[2]),
    [2, 8, 16, 20],
  );
  assert.equal(sheetState(1, count).formula, '=SUM($B$2:B5)');
  assert.ok(sheetState(2, '=C2/B6').rows.every((row) => row[3] === null));
  assert.deepEqual(
    sheetState(2, ratio).rows.map((row) => row[3]),
    [10, 40, 80, 100],
  );
  const filled = applicationsView('timeSheet', 2, ratio, en, course).content;
  assert.ok(filled.includes('D2<b>=C2/$B$6'));
  assert.ok(filled.includes('D5 · Result<b>100%'));
  for (let i = 2; i <= 5; i++) {
    const state = sheetState(3, i);
    assert.equal(state.cell, 'D' + i);
    assert.equal(state.formula, '=C' + i + '/$B$6');
  }
});
test('both time guides match the spreadsheet and the final slide', () => {
  const rows = sheetState(3, 4).rows;
  for (const [x, , , y] of rows) {
    assert.deepEqual(pointState(2, x), { x, y });
    assert.deepEqual(pointState(3, y), { x, y });
  }
  const median = applicationsCourse(en).medianSlides.steps[3].answer;
  assert.equal(interpolate(median), 50);
  assert.equal(pointState(3, 50).x, 22.5);
  for (let x = 0; x <= 40; x++) assert.ok(Math.abs(pointState(3, interpolate(x)).x - x) < 1e-8);
});
test('each application changes its 3D model and keeps the four campus markers in frame', () => {
  for (let a = 0; a < 8; a++) {
    const angle = (a * Math.PI) / 4;
    const { pins } = applicationsCampus(angle);
    assert.equal(pins.length, 4);
    assert.ok(pins.every(([x, y]) => x > 0 && x < 840 && y > 0 && y < 640));
    for (const { id } of jobs) {
      const course = applicationsCourse(en)[id];
      for (const [n, v] of course.demo) {
        for (const p of [0, 0.5, 1]) {
          const frame = applicationsModel(id, n, v, angle, p);
          assert.ok(
            frame.parts.every((part) =>
              part.every((x, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            ),
          );
          assert.doesNotMatch(applicationsView(id, n, v, en, course, p).content, /undefined|NaN|~/);
        }
        assert.notDeepEqual(
          applicationsModel(id, n, v, angle, 0).parts,
          applicationsModel(id, n, v, angle, 0.6).parts,
        );
      }
    }
  }
});
test('lessons 68–71 include twenty distinct MCQs and explanations in both languages', () => {
  for (const t of [en, si]) {
    const seen = new Set();
    for (const job of jobs) {
      const course = applicationsCourse(t)[job.id];
      assert.equal(course.demo.length, course.steps.length);
      for (const q of course.steps) {
        if (q.formula) assert.ok(q.answer.startsWith('='));
        else if (q.dial) assert.ok(q.answer >= q.dial.min && q.answer <= q.dial.max);
        else assert.ok(q.choices[q.answer]);
        assert.ok(q.why && q.prompt && !q.why.includes('~'));
      }
      for (const q of questions(allJobs.indexOf(job), t)) {
        assert.ok(q.options.includes(q.answer));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.type.includes(job.code));
        if (t === si) assert.ok(/[අ-ෆ]/.test(q.reason) && /[අ-ෆ]/.test(q.prompt));
        seen.add(q.prompt);
      }
    }
    assert.equal(seen.size, 20);
  }
});
