// All dimensions are exercise values. Each checkpoint describes an action on the virtual bench.
export const dial = (prompt, min, max, step, target, unit, hint, reason) => ({
  prompt,
  min,
  max,
  step,
  target,
  unit,
  hint,
  reason,
  kind: 'dial',
});
export const tool = (prompt, options, hint, reason, count = 1) => ({
  prompt,
  options: options.split('|'),
  hint,
  reason,
  count,
  kind: 'tool',
});
export const place = (prompt, count, hint, reason) => ({ prompt, count, hint, reason, kind: 'place' });
export function attempt(action, state, value) {
  if (action.kind === 'reading' || action.kind === 'dial' || action.kind === 'switches')
    return value === action.target;
  if (action.kind === 'place')
    return Number.isInteger(value) && value >= 0 && value < action.count && !state.includes(value);
  return value === 0;
}
export const earned = (errors) => (errors === 0 ? 3 : errors < 3 ? 2 : 1);
export function bank(student, item, score) {
  student.yard ??= {};
  student.yard[item.key] = Math.max(score, best(student, item));
}
export function best(student, item) {
  const score = student.yard?.[item.key];
  return [1, 2, 3].includes(score) ? score : 0;
}

// Older profiles may already have scores beyond the first unfinished job.
export function nextJob(student, jobs) {
  return jobs.findIndex((job) => !best(student, job));
}
export function canPlay(student, jobs, index) {
  return Boolean(jobs[index] && (best(student, jobs[index]) || index === nextJob(student, jobs)));
}
