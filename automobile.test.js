import test from 'node:test';
import assert from 'node:assert/strict';
import { builds } from './src/et/construction.js';
import { autoJobs } from './src/et/automobile.js';
import { nextJob, canPlay, best, bank, attempt } from './src/et/workshop.js';
import { model, sockets } from './src/et/auto-model.js';
import { blueprint, project } from './src/et/projection.js';

for (const jobs of [builds, autoJobs]) {
  test(jobs[0].title + ' — each completion unlocks one new job and replays preserve progress', () => {
    let profile = {};
    for (let i = 0; i < jobs.length; i++) {
      assert.equal(nextJob(profile, jobs), i);
      jobs.forEach((_, k) => assert.equal(canPlay(profile, jobs, k), k <= i));
      bank(profile, jobs[i], 1);
      bank(profile, jobs[0], 3);
      bank(profile, jobs[0], 1);
      assert.equal(best(profile, jobs[0]), 3);
      profile = JSON.parse(JSON.stringify(profile));
    }
    assert.equal(nextJob(profile, jobs), -1);
    assert.ok(jobs.every((_, k) => canPlay(profile, jobs, k)));
    assert.ok(!canPlay(profile, jobs, -1) && !canPlay(profile, jobs, jobs.length));
  });
}
test('old out-of-order scores stay playable, and the two district paths are independent', () => {
  const profile = { etLab: { a: 70 } };
  bank(profile, builds[2], 2);
  assert.deepEqual(
    builds.slice(0, 4).map((_, i) => canPlay(profile, builds, i)),
    [true, false, true, false],
  );
  bank(profile, builds[0], 2);
  bank(profile, builds[1], 3);
  assert.equal(nextJob(profile, builds), 3);
  assert.equal(nextJob(profile, autoJobs), 0);
  autoJobs.forEach((item) => bank(profile, item, 3));
  assert.equal(
    autoJobs.reduce((n, item) => n + best(profile, item), 0),
    27,
  );
  assert.equal(nextJob(profile, builds), 3);
  assert.deepEqual(profile.etLab, { a: 70 });
});
test('district 02 covers all nine handbook jobs and each action can be completed in either language', () => {
  assert.deepEqual(
    autoJobs.map((m) => m.id),
    [10, 11, 12, 13, 14, 15, 72, 73, 80],
  );
  for (const job of autoJobs) {
    assert.match(job.theorySi, /[඀-෿]/);
    assert.ok(job.why && job.actions.length >= 3);
    for (const a of job.actions) {
      assert.match(a.prompt, /[඀-෿]/);
      if (a.kind === 'dial' || a.kind === 'switches') {
        const values =
          a.kind === 'switches'
            ? [0, 1, 2, 3]
            : Array.from(
                { length: 1 + Math.round((a.max - a.min) / a.step) },
                (_, i) => +(a.min + i * a.step).toFixed(2),
              );
        assert.deepEqual(
          values.filter((v) => attempt(a, [], v)),
          [a.target],
        );
        assert.ok(!attempt(a, [], a.min));
      } else if (a.kind === 'tool') {
        assert.equal(a.options.length, 3);
        assert.ok(a.options.every((o) => o.includes(' / ')));
        assert.deepEqual(
          [0, 1, 2].map((v) => attempt(a, [], v)),
          [true, false, false],
        );
      } else {
        assert.equal(sockets(job.id).length, a.count);
        sockets(job.id).forEach((p, i) => {
          const [x, y] = project(p);
          assert.ok(x > 35 && x < 805 && y > 35 && y < 605);
          assert.ok(attempt(a, [], i) && !attempt(a, [i], i));
        });
      }
    }
  }
});
test('each automobile stage renders on the Lite workbench and responds to physical inputs', () => {
  const pixels = new Uint8ClampedArray(210 * 160 * 4),
    depth = new Float32Array(210 * 160);
  for (const m of autoJobs) {
    for (let i = 0; i <= m.actions.length; i++) {
      const a = m.actions[i];
      const parts = model(m.id, i, [], a?.min ?? 0);
      for (const p of parts) {
        assert.ok(p.slice(0, 6).every(Number.isFinite) && p.slice(3, 6).every((d) => d > 0));
        assert.ok(p.slice(7).every(Number.isFinite));
        assert.match(p[6], /^[a-f0-9]{6}$/);
      }
      blueprint(parts, pixels, depth, 210);
      assert.ok(depth.filter(Number.isFinite).length > 4000);
      if (a?.target != null || a?.kind === 'place') {
        const before = pixels.slice();
        blueprint(model(m.id, i, [0], a.target ?? 0), pixels, depth, 210);
        assert.ok(
          pixels.some((v, k) => v !== before[k]),
          m.title + ' step ' + i,
        );
      }
    }
  }
});
