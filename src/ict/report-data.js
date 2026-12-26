import { matches } from './coding-lessons.js';
import { ictUnits } from './guide.js';

const guideActivities = ictUnits.flatMap((unit, i) =>
  unit.stations.map(([id, page, name]) => ({ id, page, name, group: i })),
);
export function reportCatalog(workshops) {
  if (!workshops)
    return { activities: guideActivities, titles: ictUnits.map((u) => u.en + '~' + u.si) };
  return {
    titles: workshops.map((w) => w.name),
    activities: workshops.flatMap((w, group) =>
      w.jobs.map(({ id, name, page }) => ({ id, name, page, group })),
    ),
  };
}
export const fields = [
  'student',
  'className',
  'date',
  'rule',
  'setup',
  'steps',
  'reason',
  'fix',
  'conclusion',
];
export const cases = ['normal', 'lower', 'upper', 'invalid', 'retest'];
export const columns = ['input', 'expected', 'actual'];
export function newReport(date = new Date()) {
  return {
    ...Object.fromEntries(fields.map((k) => [k, ''])),
    date: [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-'),
    tests: cases.map(() => ({ input: '', expected: '', actual: '' })),
  };
}
export function outcome(row) {
  if (columns.some((k) => !row[k].trim())) return 'pending';
  return matches(row.actual, row.expected) ? 'pass' : 'fail';
}
export function progress(d) {
  const filled = (keys) => keys.filter((k) => d[k].trim()).length;
  const counts = [
    filled(fields.slice(0, 6)),
    d.tests.filter((r) => outcome(r) !== 'pending').length,
    filled(fields.slice(6)),
  ];
  return {
    counts,
    total: counts.reduce((a, b) => a + b, 0),
    passed: d.tests.filter((r) => outcome(r) === 'pass').length,
  };
}
export function labels(t) {
  return {
    title: t('Practical report', 'ප්‍රායෝගික පරීක්ෂණ වාර්තාව'),
    student: t('Name', 'නම'),
    className: t('Class', 'පන්තිය'),
    date: t('Date', 'දිනය'),
    rule: t('Lesson and rule to test', 'පාඩම හා පරීක්ෂා කරන නියමය'),
    setup: t(
      'Files, software and starting conditions',
      'භාවිත කළ ගොනු, මෘදුකාංගය හා ආරම්භක තත්ත්වය',
    ),
    steps: t('Steps you followed', 'අනුගමනය කළ පියවර'),
    reason: t('First difference and its cause', 'වෙනසක් මුලින් දුටු පියවර හා හේතුව'),
    fix: t('Correction and retest result', 'නිවැරදි කළ ආකාරය හා නැවත පරීක්ෂණයේ ප්‍රතිඵලය'),
    conclusion: t('Conclusion and untested cases', 'නිගමනය හා තවම පරීක්ෂා නොකළ අවස්ථා'),
    normal: t('Normal', 'සාමාන්‍ය'),
    lower: t('Lower boundary', 'පහළ සීමාව'),
    upper: t('Upper boundary', 'ඉහළ සීමාව'),
    invalid: t('Invalid', 'අවලංගු'),
    retest: t('Retest', 'නැවත පරීක්ෂාව'),
    test: t('Test case', 'අවස්ථාව'),
    input: t('Input', 'ආදානය'),
    expected: t('Expected', 'අපේක්ෂිත'),
    actual: t('Actual', 'ලැබුණු අගය'),
    status: t('Result', 'ප්‍රතිඵලය'),
    pass: t('Pass', 'සමත්'),
    fail: t('Mismatch', 'නොගැළපේ'),
    pending: t('Pending', 'අසම්පූර්ණයි'),
    sample: t('Worked example', 'විසඳූ උදාහරණය'),
    draft: t('Draft', 'කෙටුම්පත'),
    ready: t('Complete', 'සම්පූර්ණයි'),
  };
}
export function example(t) {
  return {
    ...newReport(),
    student: t('Example student', 'ආදර්ශ සිසුවා'),
    className: '13 A',
    rule: t(
      'A mark of 75 or above should print High. Marks outside 0–100 should print Invalid.',
      'ලකුණු 75 හෝ ඊට වැඩි විට High ද 0–100 සීමාවෙන් පිටත විට Invalid ද පෙන්විය යුතුයි.',
    ),
    setup: t(
      'I opened grades.py in Python Code Lab and ran the starter code with one integer at a time.',
      'Python Code Lab හි grades.py විවෘත කර මුල් කේතයට වරකට එක් පූර්ණ සංඛ්‍යාවක් ඇතුළත් කළෙමි.',
    ),
    steps: t(
      '1. I predicted each output.\n2. I tested 55, 0, 100 and 101.\n3. I corrected the conditions and ran 100 again.',
      '1. ප්‍රතිදාන අනුමාන කළෙමි.\n2. 55, 0, 100 සහ 101 පරීක්ෂා කළෙමි.\n3. කොන්දේසි නිවැරදි කර 100 නැවත පරීක්ෂා කළෙමි.',
    ),
    tests: [
      ['55', 'Pass', 'Pass'],
      ['0', 'Retry', 'Retry'],
      ['100', 'High', 'Pass'],
      ['101', 'Invalid', 'Pass'],
      ['100', 'High', 'High'],
    ].map(([input, expected, actual]) => ({ input, expected, actual })),
    reason: t(
      '100 printed Pass because the first branch accepted every mark ≥ 40. There was no range check.',
      'මුල් කොන්දේසිය 40 හෝ ඊට වැඩි සියලු අගයන් පිළිගත් නිසා 100 සඳහා Pass ලැබිණි. පරාසය පරීක්ෂා කර තිබුණේ නැත.',
    ),
    fix: t(
      'I checked the valid range first, then 75 before 40. Running 100 again printed High.',
      'පළමුව වලංගු පරාසය පරීක්ෂා කර 40 ට පෙර 75 පරීක්ෂා කළෙමි. 100 නැවත යෙදූ විට High ලැබිණි.',
    ),
    conclusion: t(
      'The upper boundary now works. I still need to retest 101 and check 39, 40, 74 and 75.',
      'ඉහළ සීමාව දැන් නිවැරදියි. 101 නැවතත් 39, 40, 74 හා 75 සීමාත් පරීක්ෂා කළ යුතුයි.',
    ),
  };
}
const escape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export function sheet(d, job, t, sample = false) {
  const l = labels(t),
    name = t(...job.name.split('~')),
    p = progress(d);
  const item = (k) =>
    '<div class="irItem"><b>' + l[k] + '</b><div>' + escape(d[k] || '—') + '</div></div>';
  return `<div class="irPage"><div class="irBand">SISU &nbsp; / &nbsp; ICT &nbsp; · &nbsp; ${job.page ?? t('Extra practice', 'අමතර පුහුණුව')}<b>${sample ? l.sample : p.total === 14 ? l.ready : l.draft}</b></div>
 <h2>${l.title}</h2><div class="irTopic">${escape(name)}</div>
 <div class="irIdentity">${fields.slice(0, 3).map(item).join('')}</div>
 ${fields.slice(3, 6).map(item).join('')}
 <table><thead><tr>${['test', ...columns, 'status'].map((k) => '<th scope="col">' + l[k] + '</th>').join('')}</tr></thead>
 <tbody>${d.tests.map((r, i) => `<tr><th scope="row">${l[cases[i]]}</th>${columns.map((k) => '<td data-label="' + l[k] + '">' + escape(r[k] || '—') + '</td>').join('')}<td data-label="${l.status}" class="ir-${outcome(r)}">${l[outcome(r)]}</td></tr>`).join('')}</tbody></table>
 ${fields.slice(6).map(item).join('')}
 <div class="irSource">ICT Theory &amp; Practice · ${t('Report template, p. 102', 'වාර්තා ආකෘතිය, පිටුව 102')}</div></div>`;
}
export function exportReport(d, job, t, styles) {
  return (
    '<!doctype html><html lang="' +
    t('en', 'si') +
    '"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ICT · ' +
    labels(t).title +
    '</title><style>' +
    styles +
    '</style><body>' +
    sheet(d, job, t) +
    '</body></html>'
  );
}
