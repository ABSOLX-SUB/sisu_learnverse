import test from 'node:test';
import assert from 'node:assert/strict';
import {
  reportCatalog,
  labels,
  example,
  newReport,
  progress,
  outcome,
  sheet,
  exportReport,
} from './src/ict/report-data.js';
import { paperStyle } from './src/ict/report-style.js';
import { pythonUnits, ictCount } from './src/ict/guide.js';
import { codingLessons } from './src/ict/coding-lessons.js';
import { subjectWorkshops } from './src/sft/library.js';
const { activities } = reportCatalog(subjectWorkshops('it', (s) => s));
const en = (a) => a,
  si = (_, b) => b;
test('Report IDs match every ICT practical and every Python exercise resolves to one report', () => {
  const jobs = subjectWorkshops('it', en).flatMap((w) => w.jobs);
  assert.equal(new Set(activities.map((a) => a.id)).size, jobs.length);
  assert.equal(activities.filter((a) => a.page).length, ictCount);
  assert.deepEqual(
    jobs.map((j) => j.id),
    activities.map((j) => j.id),
  );
  for (const u of pythonUnits)
    for (const file of codingLessons(en, u.unit)) {
      const candidates = activities.filter((a) => a.group === u.unit - 1 && a.page === file.page);
      assert.equal(candidates.length, 1, file.name);
    }
});
test('Local date and evidence stay separate for each report and each test case', () => {
  const draft = newReport(new Date(2026, 0, 2, 0, 1)),
    other = newReport();
  assert.equal(draft.date, '2026-01-02');
  assert.equal(progress(draft).total, 1);
  const row = draft.tests[0];
  row.expected = '12';
  row.actual = '12.0';
  assert.equal(outcome(row), 'pending');
  row.input = '0';
  assert.equal(outcome(row), 'pass');
  row.actual = '13';
  assert.equal(outcome(row), 'fail');
  assert.equal(progress(draft).counts[1], 1);
  assert.equal(draft.tests[4].actual, '');
  assert.equal(other.tests[0].input, '');
});
test('Both examples retain first mismatches and a passing retest, with translated printable columns', () => {
  for (const t of [en, si]) {
    const d = example(t);
    assert.deepEqual(progress(d), { counts: [6, 5, 3], passed: 3, total: 14 });
    assert.equal(outcome(d.tests[2]), 'fail');
    assert.equal(outcome(d.tests[4]), 'pass');
    const html = sheet(d, activities[0], t, true);
    assert.equal((html.match(/scope="row"/g) || []).length, 5);
    for (const key of ['sample', 'expected', 'actual', 'reason', 'fix', 'conclusion'])
      assert.ok(html.includes(labels(t)[key]));
    assert.doesNotMatch(html, /undefined|NaN/);
  }
});
test('Downloaded reports preserve typed Sinhala and treat student text as inert content', () => {
  const d = newReport();
  d.student = 'අමා & A';
  d.steps = '<script>alert(1)</script>';
  d.tests[0].actual = '<img src=x onerror=alert(1)>';
  const html = exportReport(d, activities[0], si, paperStyle);
  assert.match(html, /lang="si"/);
  assert.match(html, /අමා &amp; A/);
  assert.match(html, /&lt;script&gt;/);
  assert.doesNotMatch(html, /<img|<script/);
  assert.match(html, /@media print/);
});
