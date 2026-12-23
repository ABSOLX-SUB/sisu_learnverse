import test from 'node:test';
import assert from 'node:assert/strict';
import { topics, completed, isCorrect } from './src/ict/revision-data.js';
import { subjectWorkshops } from './src/sft/library.js';
test('2025 revision connects all five paper references to existing ICT lessons', () => {
  const jobs = subjectWorkshops('it', (a) => a).flatMap((w) => w.jobs);
  assert.deepEqual(
    topics.map((t) => t.q),
    [6, 7, 8, 9, 10],
  );
  const pages = topics.flatMap((t) => t.lessons);
  assert.equal(new Set(pages).size, 28);
  for (const p of pages) assert.equal(jobs.filter((j) => j.page === p).length, 1);
});
test('Every revision set has five distinct bilingual checks with explanations and a written solution', () => {
  const unique = new Set();
  for (const t of topics) {
    assert.equal(t.checks.length, 5);
    const bilingual = (s) => {
      assert.match(s, /^[^~]+~.*[අ-ෆ]/);
    };
    for (const text of [t.title, t.context, t.model, t.task]) bilingual(text);
    assert.ok(t.solution.trim());
    for (const [prompt, answer, b, c, why] of t.checks) {
      bilingual(prompt);
      bilingual(why);
      unique.add(prompt);
      if (b === null) {
        assert.match(answer, /^\d+$/);
        continue;
      }
      for (const language of [0, 1]) {
        const options = [answer, b, c].map((x) => x.split('~')[language] ?? x);
        assert.equal(new Set(options).size, 3);
      }
    }
  }
  assert.equal(unique.size, 25);
});
test('A correction counts once and blanks or partial answers never earn credit', () => {
  for (const t of topics) {
    const attempts = {};
    assert.equal(completed(t), 0);
    for (const [i, q] of t.checks.entries()) {
      for (const invalid of [undefined, null, '', '0', 2, '   ', q[1] + 'x'])
        assert.equal(isCorrect(q, invalid), false);
      attempts[i] = q[2] === null ? q[1] : 0;
      assert.equal(completed(t, attempts), i + 1);
      assert.equal(completed(t, JSON.parse(JSON.stringify(attempts))), i + 1);
    }
  }
});
test('Network and booking arithmetic in the review answers agree with the scenarios', () => {
  const rows = topics[0].solution.split('\n').slice(2);
  let start = 0;
  for (const line of rows) {
    const [group, base, prefix, first, last, broadcast] = line.match(/\d+/g).map(Number);
    assert.equal(base, start);
    const size = 2 ** (32 - prefix);
    assert.equal(first, base + 1);
    assert.equal(last, base + size - 2);
    assert.equal(broadcast, last + 1);
    const needed = [28, 12, 60, 6, 2][group - 1];
    assert.ok(size - 2 >= needed && size / 2 - 2 < needed);
    start += size;
  }
  assert.equal(+topics[0].checks[4][1], start - 1);
  assert.equal(+topics[4].checks[4][1], 7500 / 500);
});
