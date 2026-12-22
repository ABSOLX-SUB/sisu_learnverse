import test from 'node:test';
import assert from 'node:assert/strict';
import { index } from './src/sft/guide.js';
import { subjectWorkshops } from './src/sft/library.js';
import { internetCourse, jobs, addressParts, records, flow, source } from './src/sft/internet.js';
import {
  internetCampus,
  internetModel,
  internetView,
  sample,
  draft,
} from './src/sft/internet-models.js';
import { allJobs, award, totals, unlocked, workshops } from './src/sft/progress.js';
import { questions } from './src/sft/quiz.js';

const en = (a) => a,
  si = (_, b) => b;
test('SFT 24 covers lessons 72 and 73 with independent, sequential progress', () => {
  assert.equal(index[23].first, 75);
  assert.equal(index[23].last, 76);
  assert.equal(subjectWorkshops('science', en)[23].jobs, jobs);
  assert.equal(workshops[23], jobs);
  assert.deepEqual(
    jobs.map((j) => [j.grade, j.code, j.page, j.topic]),
    [
      [13, '72', 75, '24.1'],
      [13, '72', 75, '24.1'],
      [13, '73', 76, '24.2'],
    ],
  );
  const scores = { medianSlides: 3 };
  assert.equal(award(jobs[1], scores, 0), null);
  for (const j of jobs) {
    assert.equal(unlocked(j, scores), true);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 2).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 3, stars: 9, xp: 300 });
  assert.equal(scores.medianSlides, 3);
});
test('URL targets match the browser address and the simulated lookup precedes the document', () => {
  const c = internetCourse(en).webRoute;
  const url = new URL(addressParts.join(''));
  const answers = c.steps.map((q) => q.choices[q.answer]);
  assert.deepEqual(answers, [url.protocol + '//', url.hostname, 'DNS', url.pathname]);
  const read = (n, p) => internetView('webRoute', n, c.steps[n].answer, en, c, p).content;
  assert.doesNotMatch(read(2, 0), /192\.0\.2\.24/);
  assert.match(read(2, 1), /192\.0\.2\.24/);
  assert.doesNotMatch(read(3, 0.5), /flow\.pdf/);
  assert.match(read(3, 1), /flow\.pdf/);
});
test('the tank matches the selected record, including during playback', () => {
  const c = internetCourse(en).sourceDesk;
  assert.equal(c.steps[1].answer, source);
  assert.equal(c.steps[2].answer, flow);
  assert.deepEqual(records[source], { year: 2025, litres: 12, seconds: 4 });
  assert.deepEqual(sample(flow), { seconds: 4, litres: 12 });
  assert.deepEqual(sample(4), { seconds: 4, litres: 16 });
  for (let rate = 1; rate <= 5; rate++)
    for (let i = 0; i <= 100; i++) {
      const { seconds, litres } = sample(rate, i / 100);
      assert.ok(Math.abs(litres - rate * seconds) < 1e-8);
    }
});
test('the simulated email builds the addressed draft, body, then attachment', () => {
  const c = internetCourse(en).mailDraft;
  const names = ['to', 'cc', 'bcc', 'subject', 'message', 'pdf'];
  assert.equal(c.steps.length, names.length);
  c.steps.forEach((q, i) => {
    const before = draft(i, q.answer, 0),
      after = draft(i, q.answer);
    assert.equal(before[names[i]], false);
    assert.equal(draft(i, (q.answer + 1) % 3)[names[i]], false);
    for (const [j, key] of names.entries()) assert.equal(after[key], j <= i);
  });
  const chosen = c.steps.map((q) => q.choices[q.answer]);
  assert.equal(chosen[2], 'Bcc');
  assert.match(chosen[4], /3 L\/s/);
  assert.equal(chosen[5], 'P1-2025.pdf');
});
test('all three workbenches animate, rotate and keep their interactive targets in frame', () => {
  for (let a = 0; a < 8; a++) {
    const angle = (a * Math.PI) / 4;
    const { pins } = internetCampus(angle);
    assert.equal(pins.length, 3);
    assert.ok(pins.every(([x, y]) => x > 0 && x < 840 && y > 0 && y < 640));
    for (const { id } of jobs) {
      const c = internetCourse(en)[id];
      for (const [n, v] of c.demo) {
        for (const p of [0, 0.5, 1]) {
          const frame = internetModel(id, n, v, angle, p);
          assert.ok(
            frame.parts.every((part) =>
              part.every((x, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            ),
          );
          assert.equal(frame.pins.length, c.steps[n].marked ? c.steps[n].choices.length : 0);
          assert.doesNotMatch(internetView(id, n, v, en, c, p).content, /undefined|NaN|~/);
        }
        assert.notDeepEqual(
          internetModel(id, n, v, angle, 0).parts,
          internetModel(id, n, v, angle, 0.6).parts,
        );
      }
    }
  }
});
test('each station has bilingual feedback and five distinct MCQs', () => {
  for (const t of [en, si]) {
    const seen = new Set();
    for (const job of jobs) {
      const c = internetCourse(t)[job.id];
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
    assert.equal(seen.size, 15);
  }
});
