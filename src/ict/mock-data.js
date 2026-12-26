import { beginPaper, finishAttempt, summary } from './paper-one.js';
import { topics, completed } from './revision-data.js';
import { shuffled } from '../et/course.js';
import { revisionPlan } from './paper-one-plan.js';

// Sisu practice format. Each written task has five one-point criteria.
export const criteria = {
  6: [
    'Allocate D3, D1, D2, D4, D5 in descending size.~ප්‍රමාණය අනුව D3, D1, D2, D4, D5 ලෙස වෙන් කර ඇත.',
    'Use prefixes /26, /27, /28, /29 and /30 in order.~පිළිවෙළින් /26, /27, /28, /29 හා /30 යොදා ඇත.',
    'Give the correct network and broadcast addresses for all five.~ජාල පහේම ජාල හා විකාශන ලිපින නිවැරදියි.',
    'Exclude both reserved addresses from each usable range.~භාවිත කළ හැකි සෑම පරාසයකින්ම වෙන් කළ ලිපින දෙක ඉවත් කර ඇත.',
    'Explain how placing larger blocks first keeps addresses aligned.~විශාල කොටස් මුලින් වෙන් කළ විට සීමා ගැළපෙන ආකාරය පැහැදිලි කර ඇත.',
  ],
  7: [
    'Show the customer asking the help agent.~පාරිභෝගිකයා උපකාරක ඒජන්තයාගෙන් විමසයි.',
    'Route the quote request to the delivery agent.~මිල විමසුම බෙදාහැරීමේ ඒජන්තයා වෙත යවයි.',
    'Show the courier returning a fee to the delivery agent.~බෙදාහැරීමේ සේවය ගාස්තුව ඒජන්තයාට දන්වයි.',
    'Return the quote through the help agent to the buyer.~උපකාරක ඒජන්තයා හරහා ගාස්තුව ගැනුම්කරුට දන්වයි.',
    'Explain a specific advantage of separate agents.~වෙනම ඒජන්තයන්ගේ එක් නිශ්චිත වාසියක් පැහැදිලි කර ඇත.',
  ],
  8: [
    'Accept the records and a student ID as inputs.~වාර්තා හා ශිෂ්‍ය අංකය ආදාන ලෙස ගනී.',
    'Iterate over the records.~වාර්තා හරහා පුනරාවර්තනය කරයි.',
    'Compare the requested ID with the ID field.~ලබා දුන් අංකය වාර්තාවේ අංකය සමඟ සසඳයි.',
    'Print all three marks for the match.~ගැළපෙන විට ලකුණු තුනම මුද්‍රණය කරයි.',
    'Report a missing ID only after the entire search fails.~සියලු වාර්තා පරීක්ෂා කර ගැළපීමක් නැති විට පමණක් ඒ බව දන්වයි.',
  ],
  9: [
    'Store Name with StudentID in Student.~Student වගුවේ StudentID සමඟ Name ඇත.',
    'Store Fee with EventID in Event.~Event වගුවේ EventID සමඟ Fee ඇත.',
    'Mark each parent ID as its primary key.~මව් වගු දෙකෙහිම අංක ප්‍රාථමික යතුරු ලෙස දක්වා ඇත.',
    'Store Role with both IDs in Participation.~Participation වගුවේ අංක දෙක සමඟ Role ඇත.',
    'Mark the pair of IDs as the composite primary key.~අංක යුගලය සංයුක්ත ප්‍රාථමික යතුර ලෙස දක්වා ඇත.',
  ],
  10: [
    'Check all four slots for the selected day.~තෝරාගත් දවසේ වේලා හතරම පරීක්ෂා කරයි.',
    'Use zero to mean booked.~වෙන් කළ වේලාවට බිංදුව යොදයි.',
    'Choose the full-day branch only if every slot is booked.~සියලු වේලා වෙන් කර ඇත්නම් පමණක් දවස පිරී ඇති බව හඳුනා ගනී.',
    'Display a clear no-slots message in that branch.~එම විට හිස් වේලා නැති බව පැහැදිලිව දක්වයි.',
    'Otherwise show the free times for the requested date.~එසේ නැතිනම් අදාළ දිනට හිස් වේලා පෙන්වයි.',
  ],
};

export function newMock(now, previous) {
  const one = {};
  beginPaper(one, now);
  const { rows, best, count } = mockHistory(previous);
  return { one, history: rows, best, count };
}
export function startSecond(mock, now) {
  if (!mock.one.attempt.done || mock.two) return false;
  mock.two = {
    deadline: now + 90 * 60000,
    index: 0,
    cases: topics.map((topic) => ({
      order: topic.checks.map(() => shuffled([0, 1, 2])),
      answers: {},
      text: '',
      marks: [],
      flagged: false,
    })),
  };
  return true;
}

export function closeDue(mock, now, submit = false) {
  if (!mock.two) return finishAttempt(mock.one, now);
  const paper = mock.two;
  if (paper.done || (!submit && now < paper.deadline)) return false;
  paper.done = true;
  paper.submitted = Math.min(now, paper.deadline);
  paper.expired = now >= paper.deadline;
  return true;
}

export function answered(c) {
  return Object.values(c.answers).filter((v) => v != null && String(v).trim()).length;
}
export function marksFor(c) {
  return c.text.trim() && c.marked ? c.marks.filter(Boolean).length : 0;
}
export function mockScore(mock) {
  if (!mock?.two?.done) return null;
  const cases = mock.two.cases;
  const first = summary(mock.one.attempt).right;
  const checks = cases.map((c, i) => completed(topics[i], c.answers));
  const second = checks.reduce((a, b) => a + b, 0);
  const written = cases.reduce((s, c) => s + marksFor(c), 0);
  const pending = cases.findIndex((c) => c.text.trim() && !c.marked);
  return {
    first,
    checks,
    second,
    written,
    pending,
    total: pending < 0 ? first + second + written : null,
  };
}

// Recompute the latest score while self-marking is editable. Archive just the
// breakdown when a new paper starts, never an answer sheet or an unfinished total.
export function mockHistory(mock) {
  const rows = [...(mock?.history ?? [])];
  const current = mockScore(mock);
  let count = mock?.count ?? 0;
  if (current?.total != null) {
    const { first, second, written, total } = current;
    rows.unshift({ first, second, written, total, number: ++count, date: mock.two.submitted });
  }
  return {
    rows: rows.slice(0, 8),
    count,
    best: Math.max(mock?.best ?? 0, ...rows.map((r) => r.total)),
    delta: rows.length > 1 ? rows[0].total - rows[1].total : null,
  };
}

export function mockFocus(mock) {
  const score = mockScore(mock);
  if (score?.total == null) return null;
  const question = revisionPlan(mock.one.attempt).queue.find(
    (i) => mock.one.attempt.answers[i] !== 0,
  );
  const cases = score.checks.map((short, i) => short + marksFor(mock.two.cases[i]));
  const low = Math.min(...cases);
  const topic = low < 10 ? cases.indexOf(low) : null;
  return { question, topic, low };
}
