import test from 'node:test';
import assert from 'node:assert/strict';
import { openDay, openDayMap } from './src/et/open-day.js';
import { attempt, bank, best, canPlay, nextJob } from './src/et/workshop.js';
import { workshopCorrection } from './src/et/feedback.js';
import { builds as co } from './src/et/construction.js';
import { autoJobs as au } from './src/et/automobile.js';
import { dcJobs as dc } from './src/et/dc.js';
import { acJobs as ac } from './src/et/ac.js';
import { installationJobs as ins } from './src/et/installation.js';
import { manufacturingJobs as mf } from './src/et/manufacturing.js';
import { machineJobs as ma } from './src/et/machines.js';
import { analogueJobs as an } from './src/et/analogue.js';
import { digitalJobs as di } from './src/et/digital.js';
import { fluidJobs as fl } from './src/et/fluid.js';
import { surveyJobs as su } from './src/et/survey.js';
import { waterJobs as wa } from './src/et/water.js';
const workshops = Object.fromEntries(
  Object.entries({
    construction: co,
    automobile: au,
    dc,
    ac,
    installation: ins,
    manufacturing: mf,
    machines: ma,
    analogue: an,
    digital: di,
    fluid: fl,
    survey: su,
    water: wa,
  }).map(([slug, builds]) => [slug, { builds }]),
);
const en = (a) => a,
  si = (_, b) => b;
const { builds, result } = openDay(workshops, en);

test('Open Day pairs each district instrument with an applied question', () => {
  assert.deepEqual(
    builds.map((j) => j.slug),
    Object.keys(workshops),
  );
  const settings = [2, 9, 300, 1, 1, 120, 3, 5.7, 1, 20, 12, 3];
  const solutions = [
    5 * 300 + 4 * 2,
    11.5 - 10,
    4 * 10,
    250 / 1,
    0,
    ((120 * 12) / 36) * 2,
    20 / 4,
    5.9,
    0,
    32 / 4,
    12000 / 400,
    (4 * 60) / 6,
  ];
  for (const [i, j] of builds.entries()) {
    assert.equal(j.zone, i);
    assert.equal(j.actions.length, 2);
    const [instrument, question] = j.actions;
    assert.equal(instrument, j.source.actions[j.pose]);
    assert.ok(attempt(instrument, [], settings[i]));
    assert.ok(attempt(question, [], solutions[i]));
    assert.notEqual(j.key, j.source.key);
    for (const a of j.actions) {
      const wrong = a.kind === 'tool' ? 1 : 0;
      assert.ok(!attempt(a, [], wrong));
      for (const text of [a.prompt, a.reason]) assert.match(text, / \/ .*[\u0D80-\u0DFF]/u);
      // A formula alone is shared by both languages.
      assert.match(a.hint, /^(?:[\d ()+−÷]+$|.* \/ .*[\u0D80-\u0DFF])/u);
      for (const lang of [en, si]) {
        const feedback = workshopCorrection(a, wrong, [], lang);
        assert.ok(feedback.answer && feedback.retry);
        assert.equal(feedback.reason, lang(...a.reason.split(' / ')));
      }
    }
  }
});

test('Open Day unlocks in order and keeps the best independent score after reload', () => {
  const student = { xp: 45 };
  for (const j of builds) bank(student, j.source, 2);
  for (const [i, j] of builds.entries()) {
    assert.equal(nextJob(student, builds), i);
    assert.equal(canPlay(student, builds, i), true);
    assert.equal(canPlay(student, builds, i + 1), false);
    const map = openDayMap(builds, student, si);
    assert.equal((map.match(/ disabled/g) || []).length, 11 - i);
    assert.equal((map.match(/aria-current/g) || []).length, 1);
    assert.ok(map.includes(j.si));
    bank(student, j, 3);
    bank(student, j, 1);
  }
  const saved = JSON.parse(JSON.stringify(student));
  assert.equal(nextJob(saved, builds), -1);
  assert.equal(saved.xp, 45);
  assert.ok(builds.every((j) => best(saved, j) === 3 && best(saved, j.source) === 2));
  assert.match(result(35), /Replay/);
  assert.match(result(36), /Perfect score/);
  assert.doesNotMatch(openDayMap(builds, saved, en), /disabled|aria-current/);
});
