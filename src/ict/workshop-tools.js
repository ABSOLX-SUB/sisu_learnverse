import { lessonTools } from '../bst/lesson-tools.js';
export function workshopJobs(unit, bank) {
  return unit.stations.map(([id, page, name, topic]) => {
    const [prompt, a, b, c, reason] = bank[id].check;
    return {
      id,
      page,
      name,
      topic,
      code: topic,
      grade: unit.grade,
      zone: unit.unit - 1,
      check: { prompt, options: [a, b, c], reason },
    };
  });
}
export function workshopTools(jobs, t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
  const lab = (i, intro, ...steps) => lesson(jobs[i].name, intro, steps, [0, 1, 2, 3]);
  const choice = (label, prompt, choices, answer, why) => {
    // The shared player starts at value zero, before the learner chooses.
    if (answer === 0) {
      choices.push(choices.shift());
      answer = 2;
    }
    return { ...pick(label, prompt, choices, answer, why), animateAnswer: true };
  };
  const dial = (label, prompt, min, max, start, answer, why, step = 1) =>
    set(label, prompt, min, max, step, start, '', answer, why);
  const select = (label, prompt, bitLabels, answer, why) => {
    const q = dial(label, prompt, 0, 2 ** bitLabels.length - 1, 0, answer, why);
    q.dial.format = (v) =>
      bitLabels.filter((_, i) => v & (1 << (bitLabels.length - i - 1))).join(' + ') || '—';
    return { ...q, bitLabels, switchOnly: true };
  };
  return { lab, choice, dial, select };
}
