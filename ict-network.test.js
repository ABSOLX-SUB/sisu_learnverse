import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, netCourse } from './src/ict/network.js';
import { netState, netModel, netView, subnet } from './src/ict/net-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Oscilloscope, modem and fibre link follow the selected signal', () => {
  assert.equal(netState('waveScope', 0, 4).f, 500);
  assert.equal(netState('waveScope', 2, 90).lag, 90);
  assert.deepEqual(netState('toneModem', 0, 10).tones, [4, 2, 4, 2]);
  const { bits, rate, km } = netState('fibreRun', 1, 16);
  assert.deepEqual([bits, rate, km], [64, 16, 100]);
});
test('Parity detects an odd number of flips and can miss two', () => {
  for (let v = 0; v < 256; v++) {
    const even = v.toString(2).split('1').length % 2 === 1;
    assert.equal(netState('parityRack', 2, v).even, even);
  }
  for (const [word, even] of [
    [178, true],
    [50, false],
    [114, true],
  ])
    assert.equal(netState('parityRack', 2, word).even, even);
});
test('Mesh and star link counts and Ethernet port masks', () => {
  assert.equal(netState('meshTown', 0, 5).links, 10);
  assert.equal(netState('meshTown', 2, 1).links, 4);
  assert.deepEqual(netState('frameSwitch', 1, 3).active, [2, 3]);
  assert.deepEqual(netState('frameSwitch', 2, 4).active, [1]);
  assert.deepEqual(netState('frameSwitch', 3, 6).active, [1, 2]);
});
test('IPv4 blocks reserve network and broadcast addresses at every boundary', () => {
  assert.deepEqual(subnet(26, 77), { network: 64, broadcast: 127, hosts: 62, size: 64 });
  assert.equal(subnet(26, 130).network, 128);
  for (let prefix = 24; prefix <= 28; prefix++) {
    for (let octet = 0; octet < 256; octet++) {
      const { network, broadcast, size, hosts } = subnet(prefix, octet);
      assert.ok(network <= octet && octet <= broadcast);
      assert.equal(network % size, 0);
      assert.equal(broadcast - network - 1, hosts);
    }
  }
});
test('Only retransmitting segment two fills the gap', () => {
  assert.equal(netState('streamQueue', 0, 5).received, 5);
  for (const n of [1, 2, 3]) assert.equal(netState('streamQueue', 1, n).received, n === 2 ? 7 : 5);
});
test('ICT 06 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[5],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 13 }, (_, i) => i + 31),
    );
    for (const job of lab.jobs) {
      const lesson = netCourse(t)[job.id];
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
          const frame = (p) => netModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(netView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 65);
  }
});
test('Networking awards 1300 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 39, count: 13, xp: 1300 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});
