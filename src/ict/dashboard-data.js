import { totals } from '../sft/progress.js';
import { codingLessons } from './coding-lessons.js';
import { pythonUnits } from './guide.js';
import { recentScores } from './paper-one.js';
import { revisionPlan } from './paper-one-plan.js';
import { items } from './paper-one-data.js';
import { topics, completed } from './revision-data.js';

function quizStats(jobs, mcq, scores) {
  const attempted = jobs.filter((j) => Number.isInteger(mcq[j.id]));
  const points = attempted.reduce((n, j) => n + mcq[j.id], 0);
  const weakest = attempted.filter((j) => mcq[j.id] < 5).sort((a, b) => mcq[a.id] - mcq[b.id])[0];
  const fresh = jobs.filter((j) => mcq[j.id] == null);
  const target = weakest ?? fresh.find((j) => scores[j.id]) ?? fresh[0] ?? jobs[0];
  const top = Math.max(0, ...attempted.map(job => mcq[job.id]));
  return { count: attempted.length, points, possible: 5 * attempted.length, target, weakest, top };
}

export function dashboardData(save, workshops) {
  const { scores = {}, mcq = {}, ictPaperOne: paper } = save;
  const jobs = workshops.flatMap((w) => w.jobs);
  const units = workshops.map((w) => ({
    name: w.name,
    size: w.jobs.length,
    ...totals(scores, w.jobs),
    quiz: quizStats(w.jobs, mcq, scores),
    next: w.jobs.find((j) => !scores[j.id]),
  }));
  const practical = totals(scores, jobs);
  const quiz = quizStats(jobs, mcq, scores);
  const nextJob = units.find((u) => u.next && u.count)?.next ?? units.find((u) => u.next)?.next;
  const lessons = pythonUnits.flatMap((u) =>
    codingLessons((x) => x, u.unit).map((l) => ({ unit: u.unit, name: l.name })),
  );
  const remaining = lessons.filter((l) => !save.coding?.done?.[l.name]);
  const coding = {
    done: lessons.length - remaining.length,
    total: lessons.length,
    unit: remaining[0]?.unit ?? lessons[0].unit,
  };
  const sets = topics.map((topic) => ({
    q: topic.q,
    done: completed(topic, save.ictRevision?.sets?.[topic.q]?.answers),
    total: topic.checks.length,
  }));
  const paperTwo = {
    done: sets.reduce((s, x) => s + x.done, 0),
    total: sets.reduce((s, x) => s + x.total, 0),
    next:
      sets.find((x) => x.done && x.done < x.total)?.q ??
      sets.find((x) => x.done < x.total)?.q ??
      sets[0].q,
  };
  const running = !!paper?.attempt && !paper.attempt.done;
  const plan = revisionPlan(paper?.attempt);
  const history = recentScores(paper);
  const answered = running ? paper.attempt.answers.filter((n) => n !== null).length : 0;
  const focus = plan?.next !== undefined ? items[plan.next].unit : null;
  // Prioritise the live timer, unfinished corrections and low quiz results.
  function recommendation() {
    if (running) return 'paper';
    if (focus) return 'plan';
    if (quiz.weakest) return 'quiz';
    if (nextJob) return 'job';
    if (quiz.count < jobs.length) return 'quiz';
    if (remaining.length) return 'coding';
    if (paperTwo.done < paperTwo.total) return 'revision';
    return paper?.attempt?.done ? 'integrated' : 'paper';
  }
  return {
    units,
    practical,
    size: jobs.length,
    quiz,
    nextJob,
    coding,
    paperTwo,
    running,
    answered,
    history,
    plan,
    focus,
    next: recommendation(),
    best: Number.isInteger(paper?.best) ? paper.best : undefined,
    integrated: Number.isInteger(save.ictPaperBest) ? save.ictPaperBest : undefined,
  };
}
