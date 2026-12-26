import test from 'node:test';
import assert from 'node:assert/strict';
import { previewSteps, previewPose, moment } from './src/et/preview-steps.js';
import { views, illustration } from './src/et/demonstrations.js';
import { missions } from './src/et/course.js';

const subjects = {
  construction: 'builds',
  automobile: 'autoJobs',
  dc: 'dcJobs',
  ac: 'acJobs',
  installation: 'installationJobs',
  manufacturing: 'manufacturingJobs',
  machines: 'machineJobs',
  analogue: 'analogueJobs',
  digital: 'digitalJobs',
  fluid: 'fluidJobs',
  survey: 'surveyJobs',
  water: 'waterJobs',
};
test('The end of the player holds the final state and scrubbing restores previous steps', () => {
  assert.deepEqual(moment(1, 4), { index: 3, fraction: 1 });
  assert.deepEqual(moment(0.5, 4), { index: 2, fraction: 0 });
  assert.deepEqual(moment(0.125, 4), { index: 0, fraction: 0.5 });
});
test('All practical previews follow the workshop actions without changing the job', async () => {
  const seen = new Set();
  for (const [zone, [slug, key]] of Object.entries(subjects).entries()) {
    const jobs = (await import('./src/et/' + slug + '.js'))[key];
    const { model } = await import(
      './src/et/' + ({ construction: 'yard', automobile: 'auto' }[slug] ?? slug) + '-model.js'
    );
    for (const job of jobs) {
      assert.equal(missions[job.id].zone, zone);
      seen.add(job.id);
      const saved = JSON.stringify(job);
      for (const t of [(en) => en, (_, si) => si]) {
        const steps = previewSteps(job, t);
        assert.equal(steps.length, job.actions.length);
        for (const v of steps) {
          assert.ok(v.body && v.example && v.answer, job.id + ' ' + v.label);
          assert.doesNotMatch(v.answer, /undefined|NaN/);
          assert.deepEqual(previewPose(v, 1), v.pose);
          for (const p of [0, 0.34, 1]) {
            const parts = model(...previewPose(v, p));
            assert.ok(
              parts.length && parts.every((part) => part.slice(0, 6).every(Number.isFinite)),
              job.id + ' ' + v.label,
            );
          }
        }
      }
      assert.equal(JSON.stringify(job), saved);
    }
  }
  assert.equal(seen.size, 86);
});
test('Every cutaway can be scrubbed through in both languages', async () => {
  const tested = new Set();
  for (const slug of [
    'machines',
    'analogue',
    'digital',
    'water',
    'survey',
    'fluid',
    'manufacturing',
  ]) {
    const lessons = Object.values(await import('./src/et/' + slug + '-lessons.js')).find((f) =>
      /Lessons$/.test(f.name),
    );
    for (const t of [(en) => en, (_, si) => si]) {
      for (const page of lessons(t)) {
        if (!views[page.kind]) continue;
        tested.add(page.kind);
        page.views.forEach((v, i) => {
          const { art, tracks } = illustration(page.kind, i, t, v);
          assert.doesNotMatch(art, /undefined|NaN|Infinity/);
          if (page.kind === 'branch' && i === 2)
            assert.doesNotMatch(art, /thFlow/); // Closed supply
          else assert.ok(tracks.length, page.kind);
          for (const track of tracks)
            for (const p of [0, 0.27, 0.63, 1])
              assert.doesNotMatch(String(track.at(p)), /undefined|NaN|Infinity/);
        });
      }
    }
  }
  assert.deepEqual(tested, new Set(Object.keys(views)));
});
