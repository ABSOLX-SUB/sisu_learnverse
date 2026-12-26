import test from 'node:test';
import assert from 'node:assert/strict';
import { autoJobs } from './src/et/automobile.js';
import { builds } from './src/et/construction.js';
import { dcJobs } from './src/et/dc.js';
import { acJobs } from './src/et/ac.js';
import { installationJobs } from './src/et/installation.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import { machineJobs } from './src/et/machines.js';
import { analogueJobs } from './src/et/analogue.js';
import { digitalJobs } from './src/et/digital.js';
import { fluidJobs } from './src/et/fluid.js';
import { waterJobs } from './src/et/water.js';
import { surveyJobs } from './src/et/survey.js';
import { missions } from './src/et/course.js';
import { attempt } from './src/et/workshop.js';
import { instrument } from './src/et/models.js';
import { workshopCorrection, planCorrection, instrumentCorrection } from './src/et/feedback.js';

const en = (english) => english;
const si = (_, sinhala) => sinhala;
const jobs = [
  ...autoJobs,
  ...builds,
  ...dcJobs,
  ...acJobs,
  ...installationJobs,
  ...manufacturingJobs,
  ...machineJobs,
  ...analogueJobs,
  ...digitalJobs,
  ...fluidJobs,
  ...surveyJobs,
  ...waterJobs,
];

test('each workshop action explains the accepted retry in both languages', () => {
  for (const job of jobs) {
    for (const action of job.actions) {
      const { kind, target, options, min, max } = action;
      const done = kind === 'place' ? [0] : [];
      const wrong =
        kind === 'reading'
          ? target + 1
          : kind === 'tool'
            ? 2
            : kind === 'place'
              ? 0
              : kind === 'switches'
                ? target ^ 1
                : min === target
                  ? max
                  : min;
      const right = kind === 'tool' ? 0 : kind === 'place' ? 1 : target;
      assert.equal(attempt(action, done, wrong), false);
      for (const t of [en, si]) {
        const f = workshopCorrection(action, wrong, done, t);
        assert.notEqual(f.given, f.answer);
        assert.ok(f.reason && f.retry && f.answer);
        assert.match(f.reason, t === si ? /[඀-෿]/ : /[a-z]/);
        if (kind === 'tool') assert.equal(f.answer, t(...options[0].split(' / ')) ?? options[0]);
        if (kind === 'dial') assert.equal(parseFloat(f.answer), target);
        if (kind === 'place') assert.equal(f.answer, action.pads?.[right] ?? String(right + 1));
        assert.doesNotMatch(JSON.stringify(f), /NaN|undefined|Infinity/);
      }
      assert.equal(attempt(action, done, right), true);
    }
  }
});

test('a wrong switch combination explains only the paths that need changing', () => {
  const relay = autoJobs.find((j) => j.id === 15);
  const on = relay.actions[2],
    off = relay.actions[3];
  assert.match(workshopCorrection(on, 0, [], en).retry, /both switches/);
  assert.match(workshopCorrection(on, 1, [], en).retry, /just the load/);
  assert.match(workshopCorrection(on, 3, [], en).retry, /Check the circuit/);
  assert.match(workshopCorrection(off, 3, [], en).retry, /just the coil/);
  assert.match(workshopCorrection(off, 3, [], en).answer, /Coil open · load closed/);
});

test('every station corrects just the missed plan step, measurement or prediction', () => {
  for (const m of missions) {
    const a = instrument(m.id);
    for (let k = 0; k < 3; k++) {
      const f = planCorrection(m, k, k + 1, en);
      assert.ok(f.answer.endsWith(m.steps[k]));
      assert.equal(f.given, m.steps[k + 1]);
      assert.ok(f.reason);
    }
    const measurement = instrumentCorrection(a, a.start, null, en);
    assert.equal(a.read(a.goal), a.target);
    assert.equal(measurement.answer, a.input + ' = ' + a.goal);
    assert.ok(measurement.working.endsWith(' ' + a.target));
    for (const wrong of a.answers.filter((x) => x !== a.correct)) {
      const prediction = instrumentCorrection(a, a.start, wrong, en);
      assert.equal(prediction.given, String(wrong));
      assert.equal(prediction.answer, a.output + ' = ' + a.correct);
      assert.ok(prediction.working.includes(String(a.probe)));
      assert.doesNotMatch(prediction.working, /\{x\}|undefined|NaN/);
    }
  }
});

test('the worked example uses the requested reading and keeps zero and decimal values', () => {
  const a = instrument(0);
  assert.equal(instrumentCorrection(a, a.start, 0, en).working, '100 × (150 − 100) ÷ 100 → 50');
  const action = autoJobs.find((j) => j.id === 11).actions[1];
  assert.match(workshopCorrection(action, 0.35, [], en).retry, /0\.05 mm/);
  assert.match(workshopCorrection(action, 0.4, [], en).retry, /Check your measurement/);
  assert.match(workshopCorrection(action, 0.45, [], en).retry, /Decrease/);
});
