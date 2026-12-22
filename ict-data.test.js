import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, dataCourse } from './src/ict/data.js';
import { dataModel, dataView } from './src/ict/data-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
function display(id, n, v) {
  const values = [];
  const ctx = new Proxy(
    { fillText: (text) => values.push(text) },
    { get: (o, k) => o[k] ?? (() => {}) },
  );
  dataModel(id, n, v).lettering({ width: 840, height: 640, getContext: () => ctx }, en);
  return values.filter((_, i) => i % 2);
}
test('Data representation stations agree with the guide examples and handle the switch limits', () => {
  assert.deepEqual(display('radixDesk', 0, 63), ['63', '111111.000', '0/8']);
  assert.deepEqual(display('radixDesk', 1, 5), ['45.625', '101101.101', '5/8']);
  assert.equal(display('radixDesk', 2, 1)[2], '55.5');
  assert.equal(display('radixDesk', 3, 2)[2], '2D.A');
  for (const [n, v, bits] of [
    [1, 2, '1000 1101'],
    [2, 1, '1111 0010'],
    [3, 243, '1111 0011'],
  ])
    assert.deepEqual(display('signedByte', n, v), [
      bits,
      String(parseInt(bits.replace(' ', ''), 2)),
      '-13 °C',
    ]);
  assert.deepEqual(display('badgeCodec', 1, 2), ['0101 1001', 'BCD', '59']);
  assert.deepEqual(display('badgeCodec', 2, 1), ['0011 0001', 'ASCII', '1']);
  assert.equal(dataCourse(en).badgeCodec.steps[3].answer, new TextEncoder().encode('Aක').length);
  assert.equal(display('byteALU', 1, 14)[2], '00001110');
  assert.equal(display('byteALU', 2, 1)[2], '1000');
  assert.match(dataView('byteALU', 2, 1, en, dataCourse(en).byteALU).content, /−8/);
  assert.equal(display('byteALU', 3, 6)[2], '00000110');
  assert.equal(dataCourse(en).byteALU.steps[3].answer, 182 & 15);
  assert.equal(display('rasterSize', 0, 5)[1], '32');
  for (const [n, bpp] of [
    [2, 8],
    [3, 24],
  ])
    assert.equal(dataCourse(en).rasterSize.steps[n].answer, (640 * 480 * bpp) / 8 / 1024);
});
test('ICT 03 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[2],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      [16, 17, 18, 19, 20],
    );
    for (const job of lab.jobs) {
      const lesson = dataCourse(t)[job.id];
      assert.equal(lesson.steps.length, 4);
      for (const [n, v, why] of lesson.demo) {
        const q = lesson.steps[n];
        if (t === si) for (const text of [q.prompt, why]) assert.match(text, /[අ-ෆ]/);
        if (q.dial) {
          const { min, max, start, step } = q.dial;
          assert.ok(v !== start && v >= min && v <= max && (v - min) % step === 0);
          if (q.bitLabels) assert.equal(max - min + 1, 2 ** q.bitLabels.length);
        } else assert.ok(q.choices[v]);
        for (let i = 0; i < 8; i++) {
          const frame = (p) => dataModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(dataView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 25);
  }
});
test('Data representation awards 500 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 15, count: 5, xp: 500 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});
