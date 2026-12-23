// Calendar dates on the learner's device. UTC arithmetic keeps adjacent local
// dates one step apart even on daylight-saving transitions.
export function studyDay(date = new Date()) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}

export const dailySize = 3;

// One entry per active date. The value is 1 for study plus the number
// of completed questions in that day's challenge.
export function recordStudy(save, day = studyDay()) {
  const days = (save.ictDays ??= {});
  days[day] ??= 1;
}

export function activity(save, today = studyDay()) {
  const days = save.ictDays ?? {};
  const dates = Object.keys(days)
    .map(Number)
    .filter((day) => day <= today)
    .sort((a, b) => a - b);
  let run = 0,
    longest = 0,
    last,
    challenges = 0;
  for (const day of dates) {
    run = day === last + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    if (days[day] === dailySize + 1) challenges++;
    last = day;
  }
  return {
    today,
    longest,
    challenges,
    current: last >= today - 1 ? run : 0,
    active: !!days[today],
    solved: (days[today] ?? 1) - 1,
    week: Array.from({ length: 7 }, (_, i) => !!days[today - 6 + i]),
  };
}

// A stride coprime to 104 visits every practical. Spaced slots give three
// different workshop topics, with a new question on the next circuit.
export function dailySet(workshops, day) {
  const jobs = workshops.flatMap((w) => w.jobs.map((job) => ({ w, job })));
  return Array.from({ length: dailySize }, (_, i) => {
    const { w, job } = jobs[(day * 17 + Math.round((jobs.length * i) / dailySize)) % jobs.length];
    const questions = w.questions(job);
    return { ...questions[day % questions.length], topic: w.name, id: job.id };
  });
}

export function answerDaily(save, day, step, question, choice, today = studyDay()) {
  if (
    day !== today ||
    step >= dailySize ||
    step !== (save.ictDays?.[day] ?? 1) - 1 ||
    !Number.isInteger(choice) ||
    !question.options[choice]
  )
    return null;
  if (question.options[choice] !== question.answer) return false;
  recordStudy(save, day);
  save.ictDays[day]++;
  return true;
}

export function badges(data, study, t) {
  const items = [
    [
      'tools',
      t('First practical', 'පළමු ප්‍රායෝගිකය'),
      t('Finish a practical', 'ප්‍රායෝගිකයක් නිම කරන්න'),
      data.practical.count,
      1,
    ],
    [
      'star',
      t('Perfect five', 'සම්පූර්ණ ලකුණු'),
      t('Score 5/5 in a practical quiz', 'ප්‍රායෝගික ප්‍රශ්න පහටම නිවැරදිව පිළිතුරු දෙන්න'),
      data.quiz.top,
      5,
    ],
    [
      'code',
      t('Python starter', 'Python ආරම්භය'),
      t('Pass a Python lesson', 'Python පාඩමක් සමත් වන්න'),
      data.coding.done,
      1,
    ],
    [
      'target',
      t('Daily win', 'දවසේ ජය'),
      t('Complete a daily challenge', 'දවසේ අභියෝගය නිම කරන්න'),
      study.challenges,
      1,
    ],
    [
      'layers',
      t('Ten practicals', 'ප්‍රායෝගික දහය'),
      t('Finish 10 different practicals', 'වෙනස් ප්‍රායෝගික 10ක් නිම කරන්න'),
      data.practical.count,
      10,
    ],
    [
      'flame',
      t('Three in a row', 'දින තුනක් එක දිගට'),
      t('Study 3 days in a row', 'අඛණ්ඩව දින 3ක් ඉගෙන ගන්න'),
      study.longest,
      3,
    ],
    [
      'award',
      t('Paper I ace', 'I පත්‍රයේ දක්ෂයා'),
      t('Earn 40/50 or more on Paper I', 'I පත්‍රයට ලකුණු 40ක් හෝ වැඩි ගණනක් ගන්න'),
      data.best ?? 0,
      40,
    ],
    [
      'week',
      t('Full week', 'සම්පූර්ණ සතිය'),
      t('Study 7 days in a row', 'අඛණ්ඩව දින 7ක් ඉගෙන ගන්න'),
      study.longest,
      7,
    ],
  ];
  return items.map(([icon, title, goal, value, max]) => ({
    icon,
    title,
    goal,
    value: Math.min(value, max),
    max,
    earned: value >= max,
  }));
}
