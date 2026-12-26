import test from 'node:test';
import assert from 'node:assert/strict';
import { index } from './src/sft/guide.js';
import { subjectWorkshops } from './src/sft/library.js';
import { osCourse, jobs } from './src/sft/os.js';
import { osCampus, osModel, osView, memoryState, fileLayout } from './src/sft/os-models.js';
import { allJobs, award, totals, unlocked, workshops } from './src/sft/progress.js';
import { questions } from './src/sft/quiz.js';

const en = (a) => a,
  si = (_, b) => b;
test('SFT 22 links three stations to both Grade 13 operating systems lessons', () => {
  assert.equal(index[21].first, 69);
  assert.equal(index[21].last, 70);
  assert.equal(subjectWorkshops('science', en)[21].jobs, jobs);
  assert.equal(workshops[21], jobs);
  assert.deepEqual(
    jobs.map((j) => j.code),
    ['66A', '66B', '67'],
  );
  assert.deepEqual(
    jobs.map((j) => [j.grade, j.page, j.topic]),
    [
      [13, 69, '22.1'],
      [13, 69, '22.1'],
      [13, 70, '22.2'],
    ],
  );
  const scores = { saveTrace: 3 };
  assert.equal(award(jobs[1], scores, 0), null);
  for (const j of jobs) {
    assert.equal(unlocked(j, scores), true);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 2).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 3, stars: 9, xp: 300 });
  assert.equal(scores.saveTrace, 3);
});
test('OS, Files, photos and editor share exactly eight GB at every frame', () => {
  for (let i = 0; i <= 5; i++) {
    assert.equal(memoryState(1, i).free, 5 - i);
    assert.equal(memoryState(2, i).photos, i);
  }
  assert.equal(memoryState(2, 3, 0).free, 0);
  assert.equal(memoryState(2, 3, 1).free, 2);
  assert.equal(memoryState(3, 1, 0.5).cpu, 80);
  assert.deepEqual(memoryState(3, 1), { cpu: 20, free: 0, photos: 3, editor: 2 });
  for (let n = 0; n <= 3; n++)
    for (let i = 0; i <= 5; i++)
      for (let k = 0; k <= 10; k++) {
        const { photos, free, editor } = memoryState(n, i, k / 10);
        assert.equal(photos + free + editor + 3, 8);
        assert.ok(free >= 0);
      }
});
test('only the exact simulated commands advance, and moving the plot preserves both CSVs', () => {
  const lessons = osCourse(en);
  assert.equal(fileLayout(0, 'mkdir reports').created, false);
  assert.equal(fileLayout(0, 'mkdir Reports').created, true);
  assert.equal(fileLayout(2, 0).copied, false);
  assert.equal(fileLayout(2, 2).copied, true);
  assert.equal(fileLayout(3, 1).renamed, true);
  const view = (n, v) => osView('reportFiles', n, v, en, lessons.reportFiles).content;
  assert.match(view(4, -1), /Reports<b>Flow-v01.csv<br>Plot.png/);
  assert.match(view(4, 2), /Data<b>Flow.csv.*Reports<b>Flow-v01.csv<.*Figures<b>Plot.png/);
  assert.doesNotMatch(osView('bootDesk', 3, 'LS', en, lessons.bootDesk).content, /CLI/);
  assert.match(osView('bootDesk', 3, 'ls', en, lessons.bootDesk).content, /CLI/);
});
test('os views have valid geometry and one pin per selectable part', () => {
  for (let a = 0; a < 8; a++) {
    const angle = (a * Math.PI) / 4;
    assert.equal(osCampus(angle).pins.length, 3);
    for (const { id } of jobs) {
      const course = osCourse(en)[id];
      for (const [n, v] of course.demo) {
        const q = course.steps[n];
        for (const p of [0, 0.5, 1]) {
          const frame = osModel(id, n, v, angle, p);
          if (q.marked)
            assert.deepEqual(
              frame.pins.map((pin) => pin[2]),
              q.choices.map((label) => label[0]),
            );
          assert.ok(frame.pins.every(([x, y]) => x > 0 && x < 840 && y > 0 && y < 640));
          assert.ok(
            frame.parts.every((part) =>
              part.every((x, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            ),
          );
          assert.doesNotMatch(osView(id, n, v, en, course, p).content, /undefined|NaN|~/);
        }
        assert.notDeepEqual(osModel(id, n, v, angle, 0).parts, osModel(id, n, v, angle, 0.6).parts);
      }
    }
  }
});
test('lessons 66 and 67 include fifteen distinct MCQs and explanations in both languages', () => {
  for (const t of [en, si]) {
    const seen = new Set();
    for (const job of jobs) {
      const course = osCourse(t)[job.id];
      assert.equal(course.demo.length, course.steps.length);
      for (const q of course.steps) {
        if (q.command) assert.ok(['ls', 'mkdir Reports'].includes(q.answer));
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
    assert.equal(seen.size, 15);
  }
});
