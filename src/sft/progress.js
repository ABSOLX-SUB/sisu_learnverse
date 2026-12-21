import { jobs } from './area.js';
export function unlocked(job, scores) {
  const i = jobs.indexOf(job);
  return i >= 0 && jobs.slice(0, i).every((j) => scores[j.id] > 0);
}
export function totals(scores) {
  let count = 0,
    xp = 0,
    stars = 0;
  for (const j of jobs) {
    const s = scores[j.id];
    if (!s) continue;
    count++;
    stars += s;
    xp += 10 + 30 * s;
  }
  return { count, xp, stars };
}
export function award(job, scores, errors) {
  if (!unlocked(job, scores)) return null;
  const stars = Math.max(1, 3 - errors),
    before = totals(scores);
  const best = (scores[job.id] = Math.max(stars, scores[job.id] || 0));
  const { count, xp } = totals(scores);
  return { stars, best, count, gain: xp - before.xp };
}
