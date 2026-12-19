import test from 'node:test';
import assert from 'node:assert/strict';
import { foundations, check } from './src/et/theory.js';
import { position, diagram } from './src/et/theory-art.js';
import { example } from './src/et/examples.js';
import { autoJobs } from './src/et/automobile.js';
import { builds } from './src/et/construction.js';
import * as garage from './src/et/auto-model.js';
import * as site from './src/et/yard-model.js';

test('the piston pin follows the cylinder axis and both link lengths stay constant for 720 degrees', () => {
  for (let a = 0; a <= 720; a++) {
    const { x, y, pin } = position(a);
    assert.ok(Math.abs(Math.hypot(x - 320, y - 325) - 52) < 1e-8);
    assert.ok(Math.abs(Math.hypot(x - 320, y - pin) - 145) < 1e-8);
    assert.ok(pin >= 128 && pin <= 232);
  }
  assert.deepEqual(
    [0, 180, 360, 540, 720].map((a) => position(a).pin),
    [128, 232, 128, 232, 128],
  );
  assert.deepEqual(
    [90, 270, 450, 630].map((a) => position(a).stage),
    [0, 1, 2, 3],
  );
});

for (const si of [false, true]) {
  const t = (en, s) => (si ? s : en);
  const text = (s) => assert.match(s, si ? /[඀-෿]/ : /[a-z]/i);
  test(
    'every lesson has a working diagram, explanation and self-check in ' + (si ? 'Sinhala' : 'English'),
    () => {
      const pages = [...foundations(true, t), ...foundations(false, t)];
      assert.deepEqual(
        pages.map((p) => p.kind),
        ['drive', 'types', 'ignition', 'cycle', 'building', 'tech'],
      );
      for (const p of pages) {
        text(p.title);
        assert.equal(check(p.kind, t).length, 2);
        check(p.kind, t).forEach(text);
        p.views.forEach((v, i) => {
          text(v.body);
          text(v.example);
          const svg = diagram(p.kind, i, t);
          assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
          assert.match(svg, /<text /);
        });
      }
    },
  );
  test(
    'all 23 practicals have worked examples and defined preview states in ' +
      (si ? 'Sinhala' : 'English'),
    () => {
      const jobs = [...builds, ...autoJobs];
      assert.equal(jobs.length, 23);
      for (const job of jobs) {
        text(example(job, t));
        const { model } = job.zone ? garage : site;
        const a = model(job.id, 0, [], job.actions[0].min ?? 0),
          b = model(job.id, job.actions.length, [], 0);
        assert.notDeepEqual(a, b, job.title);
        for (const part of [...a, ...b]) assert.ok(part.slice(0, 6).every(Number.isFinite));
      }
    },
  );
}
