import { activity, answerDaily, badges, dailySet, dailySize } from './activity.js';

const paths = {
  tools: 'M5 4l3 1 1 3-2 2-3-1-1-3M8 9l11 11 2-2L10 7M14 8l5-5 2 2-5 5M8 14l-5 5 2 2 5-5',
  star: 'M12 2l3 6.5 7 .9-5.1 5 1.3 7-6.2-3.3-6.2 3.3 1.3-7-5.1-5 7-.9Z',
  code: 'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  target: 'M20 10a9 9 0 1 1-6-6M16 11a5 5 0 1 1-4-3M12 12l9-9M17 3v4h4',
  layers: 'M2 8l10-5 10 5-10 5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  flame:
    'M13 2c1 5-3 7-4 10-2-1-3-3-3-4-7 13 8 18 13 10 3-5-1-12-6-16ZM10 20c-2-3 1-4 3-7 1 3 4 5 1 8',
  award: 'M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v5M7 21h10',
  week: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4M17 3v4M3 10h18M9 15l2 2 4-4',
};
const symbol = (key) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;

function medal(item) {
  return `<div class="iaMedal" aria-hidden="true">
  <svg viewBox="0 0 76 84" fill="none">
   <path fill="var(--shadow)" d="M20 48h36l10 31-14-4-7 8-7-22-8 22-7-8-14 4Z"/>
   <path fill="var(--hue)" d="M38 1 66 12 74 38 57 64 38 71 19 64 2 38 10 12Z"/>
   <path fill="#fff" opacity=".18" d="M38 1 66 12 10 48 2 38 10 12Z"/>
   <circle cx="38" cy="36" r="27" stroke="var(--edge)" stroke-width="3.5"/>
   <circle cx="38" cy="36" r="23" fill="var(--shadow)" opacity=".45"/>
   <g transform="translate(20 18) scale(1.5)" stroke="var(--ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[item.icon]}"/></g>
  </svg></div>`;
}

export function rewards({ save, workshops, t, safe, persist }) {
  const tr = (s) => t(...s.split('~'));
  const label = t('Daily challenge', 'දවසේ අභියෝගය');
  const collection = t('Badges', 'පදක්කම්');
  const streak = t('Study streak', 'අඛණ්ඩ අධ්‍යයනය');
  let day, questions, feedback, study, list, earned;
  function refresh(data) {
    study = activity(save);
    if (day !== study.today) {
      day = study.today;
      questions = dailySet(workshops, day);
      feedback = null;
    }
    list = badges(data, study, t);
    earned = list.filter((b) => b.earned).length;
  }
  function nav(tab) {
    const link = (name, content) =>
      `<button data-section="${name}" aria-pressed="${name === tab}">${content}</button>`;
    return `<div class="iaNav">
    ${link('ict', t('Overview', 'සාරාංශය'))}
    ${link('daily', symbol('target') + label + `<b>${study.solved === dailySize ? '✓' : study.solved + '/' + dailySize}</b>`)}
    ${link('badges', symbol('award') + collection + `<b>${earned}/${list.length}</b>`)}
    <span>${symbol('flame')} ${t(study.current === 1 ? '1 day' : study.current + ' days', 'දින ' + study.current)}</span>
   </div>`;
  }
  function tracker() {
    const fmt = new Intl.DateTimeFormat(t('en-GB', 'si-LK'), {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });
    return `<section class="iaWeek"><div class="iaTitle">${symbol('flame')}<h3>${streak}</h3></div>
   <div class="iaCount"><strong>${study.current}</strong> ${t(study.current === 1 ? 'day' : 'days', 'දින')}<b>${t('Best', 'හොඳම')} · ${study.longest}</b></div>
   <div class="iaDates">${study.week
     .map((active, i) => {
       const date = new Date((day - 6 + i) * 86400000);
       const name =
         fmt.format(date) +
         ' · ' +
         (active ? t('Studied', 'ඉගෙන ගත්තා') : t('No activity', 'ක්‍රියාකාරකමක් නැත'));
       return `<span title="${name}" aria-label="${name}" class="${active ? 'on' : ''}"><b>${active ? '✓' : '·'}</b>${date.getUTCDate()}</span>`;
     })
     .join('')}</div>
   <p>${study.active ? t('Today counts. Come back tomorrow to keep going.', 'අද දිනයට සටහන් විය. හෙටත් ඉගෙන ගන්න.') : t('Solve a question today to keep your streak going.', 'අද ප්‍රශ්නයක් විසඳා අඛණ්ඩව ඉගෙන ගන්න.')}</p></section>`;
  }
  function cabinet() {
    return `<section class="idPanel iaCabinet"><div class="idLine"><h3>${collection}</h3><b>${earned} / ${list.length}</b></div>
   <div class="iaGrid">${list
     .map(
       (b) => `<div class="iaBadge ${b.earned ? 'earned' : ''}">${medal(b)}
     <h4>${b.title}</h4><p>${b.goal}</p>
     <small>${b.earned ? '✓ ' + t('Earned', 'ලබා ගත්තා') : b.value + ' / ' + b.max}</small>
   </div>`,
     )
     .join('')}</div></section>`;
  }
  function challenge() {
    const step = feedback?.step ?? study.solved;
    const item = questions[step];
    const button = (id, text) => `<button class="iaGo" data-daily="${id}">${text} →</button>`;
    const heading = `<div class="idLine"><h3>${label}</h3><b>${study.solved} / ${dailySize}</b></div>
   <div class="iaSteps">${questions.map((_, i) => `<i class="${i < study.solved ? 'done' : i === study.solved ? 'now' : ''}"></i>`).join('')}</div>`;
    if (!item)
      return (
        heading +
        `<div class="iaFinished"><div class="iaBadge earned">${medal(list.find((b) => b.icon === 'target'))}</div>
    <h3>${t('All three solved!', 'ප්‍රශ්න තුනම විසඳුවා!')}</h3>
    <p>${t('A new set opens at local midnight.', 'මධ්‍යම රාත්‍රියේදී නව ප්‍රශ්න කට්ටලයක් ලැබේ.')}</p>
    ${button('cabinet', t('View badges', 'පදක්කම් බලන්න'))}</div>`
      );
    return (
      heading +
      `<small>${step + 1} · ${safe(tr(item.topic))}</small>
   <h3 id="iaQuestion">${safe(item.prompt)}</h3>
   <div class="iaChoices" role="group" aria-labelledby="iaQuestion">${item.options
     .map((option, i) => {
       const state = !feedback
         ? ''
         : option === item.answer
           ? 'yes'
           : feedback.choice === i
             ? 'no'
             : '';
       return `<button data-answer="${i}" class="${state}" ${feedback ? 'disabled' : ''}><b>${'ABC'[i]}</b><span>${safe(option)}</span>${state === 'yes' ? '✓' : state === 'no' ? '×' : ''}</button>`;
     })
     .join('')}</div>
   ${
     feedback
       ? `<div class="iaFeedback" tabindex="-1" role="status"><b>${feedback.ok ? '✓ ' + t('Correct', 'නිවැරදියි') : t('Correct answer', 'නිවැරදි පිළිතුර') + ' · ' + safe(item.answer)}</b><p>${safe(item.reason)}</p>
   ${button('continue', !feedback.ok ? t('Try again', 'නැවත උත්සාහ කරන්න') : study.solved === dailySize ? t('Finish', 'අවසන් කරන්න') : t('Next question', 'ඊළඟ ප්‍රශ්නය'))}</div>`
       : ''
   }`
    );
  }
  function page(tab) {
    const info = `<section class="idPanel iaInfo"><h3>${t('How to earn a day', 'දිනයක් සටහන් වන්නේ කෙසේද?')}</h3>
    <p>${t('Finish a practical or quiz, pass a Python lesson, answer an exam question or solve a revision or daily question. Each date counts once.', 'ප්‍රායෝගිකයක් හෝ ප්‍රශ්න කට්ටලයක් නිම කරන්න, Python පාඩමක් සමත් වන්න, විභාග ප්‍රශ්නයකට පිළිතුරු දෙන්න හෝ පුනරීක්ෂණ හෝ දෛනික ප්‍රශ්නයක් විසඳන්න. එක් දිනයක් ගණන් ගන්නේ වරක් පමණි.')}</p>
    <button data-section="${tab === 'daily' ? 'badges' : 'daily'}">${tab === 'daily' ? collection + ' · ' + earned + '/' + list.length : label} →</button></section>`;
    return `<div class="iaLayout">${tab === 'daily' ? `<section class="idPanel iaChallenge">${challenge()}</section>` : cabinet()}
    <div class="iaSide">${tracker()}${info}</div></div>`;
  }
  function answer(choice) {
    const step = study.solved;
    if (feedback || step >= dailySize) return;
    const ok = answerDaily(save, day, step, questions[step], choice);
    if (ok === null) return;
    feedback = { ok, choice, step };
    if (ok) persist();
  }
  return {
    refresh,
    nav,
    page,
    answer,
    clear: () => {
      feedback = null;
    },
  };
}
