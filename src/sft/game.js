import { fieldLab } from '../bst/field-lab.js';
import { drawer } from '../et/projection.js';
import { practicalQuiz } from '../et/quiz.js';
import { guide, tourButton } from '../et/tour.js';
import { jobs, areaCourse } from './area.js';
import { areaModel, areaView, campusModel } from './models.js';
import { questions } from './quiz.js';
import { unlocked, totals, award } from './progress.js';
import { index, contents } from './guide.js';
import './game.css';

export function science(page, { learner, medium, persist, tone, still, storage, safe, solar }) {
  const si = medium === 'si',
    t = (en, s = en) => (si ? s : en),
    tr = (s) => t(...s.split('~'));
  const save = (learner.sft ??= { scores: {}, mcq: {} });
  const scores = save.scores,
    tour = guide(t, si);
  const unit = t(index[0].en, index[0].si),
    title = t('Science for Technology', 'තාක්ෂණවේදය සඳහා විද්‍යාව');
  const grade = t('Grade 12', '12 ශ්‍රේණිය'),
    back = t('Back to workshop', 'වැඩමුළුවට යන්න');
  const rating = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  const guideTitle = t('Guide contents', 'පොතේ පටුන'),
    quizTitle = t('Practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න');
  const solarTitle = t('Solar array', 'සූර්ය පැනල');
  const course = areaCourse(t);
  const $ = (s) => page.querySelector(s);
  page.innerHTML = `<section class="shelf et bst sft" lang="${medium}">
 <div class="etTopLine"><a href="#game" class="etBack">← ${t('Practical World', 'ප්‍රායෝගික ලෝකය')}</a>
 <div class="etQuizLinks"><button data-index>${guideTitle}</button><button class="etMcq" data-quiz-list>${quizTitle}</button>${tourButton(t)}</div></div>
 <div class="etHead"><h1>${title}</h1><div class="etStats"></div></div>
 <div class="etLayout">
 <div class="etScene etMap">
 <div class="etViewport">
 <div class="btArt"><canvas width="1092" height="832" role="img" aria-label="${unit}"></canvas><div class="etPins"></div></div>
 <span class="etMode">${grade} · ${t('Unit 01', 'ඒකකය 01')}</span>
 <span class="etCaption">${t('Select a station', 'ස්ථානයක් තෝරන්න')}</span>
 <div class="etRotate"><button data-rotate="-1" aria-label="${t('Rotate left', 'වමට හරවන්න')}">↶</button><button data-rotate="1" aria-label="${t('Rotate right', 'දකුණට හරවන්න')}">↷</button></div></div></div>
 <section class="etPanel">
 <div class="etMenu"><div class="btKicker">${t('Workshop 01', 'වැඩමුළුව 01')} · ${grade}</div><h2>${unit}</h2>
 <p>${t('Start with the floor plan. Complete each practical to unlock the next station.', 'බිම් සැලැස්මෙන් අරඹන්න. ඊළඟ ස්ථානය විවෘත කිරීමට එක් එක් ප්‍රායෝගිකය සම්පූර්ණ කරන්න.')}</p></div>
 <div class="sfJobs"></div>
 <div class="sfActions"></div>
 <button class="sfSolar" data-solar><span>${t('Extra practice', 'අමතර පුහුණුව')}</span>${solarTitle} →</button>
 </section></div>
 <footer>SFT Theory &amp; Practice · ${t('Grade 12 · Lessons 01–03 · Pages 4–6', '12 ශ්‍රේණිය · පාඩම් 01–03 · පිටු 4–6')}</footer>
 <dialog class="cyGame btGame" aria-labelledby="sfTitle"></dialog>
 <dialog class="sfExtra" aria-labelledby="sfExtraTitle"></dialog>
 </section>`;
  const root = $('.sft'),
    modal = $('.btGame'),
    extra = $('.sfExtra');
  const paint = drawer($('.etMap canvas'));
  let angle = 0,
    stop;
  const missions = jobs.map((j, id) => {
    const [title, si] = j.name.split('~');
    return { id, entry: j, title, si, key: j.id, zone: 0, code: j.code };
  });
  const quiz = practicalQuiz(root, {
    learner,
    t,
    persist,
    safe,
    storage,
    missions,
    questions,
    districts: [[index[0].en, index[0].si]],
    best: (m) => save.mcq[m.key],
    saveQuiz(_, m, n) {
      save.mcq[m.key] = Math.max(n, save.mcq[m.key] ?? 0);
    },
    model: ({ entry }) => {
      const [n, v] = course[entry.id].demo[1];
      return areaModel(entry.id, n, v).parts;
    },
    preview: t('Practical preview', 'ප්‍රායෝගික පෙරදසුන'),
    linkText: ({ entry }) =>
      unlocked(entry, scores)
        ? t('Open practical', 'ප්‍රායෝගිකයට')
        : t('View workshop', 'වැඩමුළුවට'),
    practice({ entry }) {
      if (unlocked(entry, scores)) open(entry);
      else $('.sfActions button').focus();
    },
  });
  function map() {
    const { parts, pins } = campusModel(angle);
    paint(parts);
    $('.etPins').innerHTML = pins
      .map(
        ([x, y, label], i) =>
          `<button data-job="${jobs[i].id}" style="left:${x / 8.4}%;top:${y / 6.4}%" aria-label="${label} · ${tr(jobs[i].name)}" ${unlocked(jobs[i], scores) ? '' : 'disabled'}>${label}</button>`,
      )
      .join('');
  }
  function panel() {
    const { count, xp, stars } = totals(scores);
    const next = jobs.find((j) => !scores[j.id]);
    $('.etStats').innerHTML =
      `${count} / ${jobs.length} ${t('complete', 'සම්පූර්ණයි')} <progress value="${count}" max="${jobs.length}"></progress><b>★ ${stars}/${3 * jobs.length} · ${xp} XP</b>${storage() ? '' : t('Session only', 'මෙම සැසියට පමණි')}`;
    $('.sfJobs').innerHTML = jobs
      .map(
        (j) => `<button class="etRow" data-job="${j.id}" ${unlocked(j, scores) ? '' : 'disabled'}>
 <i>${j.code}</i><span><b>${tr(j.name)}</b><small>${j.topic} · ${t('Guide p. ', 'පිටුව ')}${j.page}</small></span>
 <small>${unlocked(j, scores) ? '<strong>' + rating(scores[j.id] || 0) + '</strong>' : t('Locked', 'අගුළු දමා ඇත')}</small><span>›</span></button>`,
      )
      .join('');
    $('.sfActions').innerHTML =
      `<button data-job="${(next ?? jobs[0]).id}">${!next ? t('Replay workshop', 'නැවත කරන්න') : count ? t('Continue', 'ඉදිරියට') : t('Start practical', 'ප්‍රායෝගිකය අරඹන්න')} →</button>`;
    map();
  }
  function close() {
    stop?.();
    stop = null;
    modal.close();
    modal.replaceChildren();
    panel();
    $('.sfActions button').focus({ preventScroll: true });
  }
  function open(job) {
    if (!unlocked(job, scores)) return;
    stop?.();
    modal.innerHTML = `<div class="cyBar"><button data-zone="0" aria-label="${back}">←</button><b id="sfTitle">${unit}</b><span class="cyScore">${rating(scores[job.id] || 0)}</span></div><div class="cyMain"></div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    stop = fieldLab(modal, {
      workshopJobs: jobs,
      job,
      t,
      tr,
      still,
      rate: rating,
      customLab: { course: areaCourse, model: areaModel, view: areaView },
      guide: grade + ' · ' + job.topic + ' · ' + t('Guide p. ', 'පිටුව ') + job.page,
      quizButton: () =>
        `<button class="btAgain" data-mcq="${jobs.indexOf(job)}">${t('5 practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න 5ක්')} →</button>`,
      award(errors) {
        const result = award(job, scores, errors);
        persist();
        tone(2);
        return result;
      },
    });
    modal.querySelector('[data-begin]').focus({ preventScroll: true });
  }
  function showExtra(isGuide) {
    extra.innerHTML = `<div class="sfHeading"><h2 id="sfExtraTitle">${isGuide ? guideTitle : solarTitle}</h2><button data-dismiss aria-label="${t('Close', 'වසන්න')}">×</button></div><div class="sfBody"></div>`;
    if (isGuide) $('.sfBody').innerHTML = contents(t);
    else solar($('.sfBody'));
    extra.showModal();
    extra.scrollTop = 0;
  }
  modal.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  root.onclick = (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;
    const a = btn.dataset;
    if ('rotate' in a) {
      angle += (+a.rotate * Math.PI) / 2;
      map();
    }
    if ('job' in a) open(jobs.find((j) => j.id === a.job));
    if ('zone' in a) close();
    if ('quizList' in a) quiz.list();
    if ('mcq' in a) quiz.open(+a.mcq);
    if ('index' in a || 'solar' in a) showExtra('index' in a);
    if ('dismiss' in a) extra.close();
    if ('tour' in a)
      tour.run(root, [
        {
          selector: '.etMap',
          title: unit,
          body: t(
            'Rotate the site with the arrows. Each numbered pin matches a practical in the list.',
            'ඊතලවලින් පරිශ්‍රය හරවන්න. එක් එක් අංකය ලැයිස්තුවේ ප්‍රායෝගිකයකට අදාළයි.',
          ),
        },
        {
          selector: '.sfJobs',
          title: t('Start at station 01', '01 ස්ථානයෙන් අරඹන්න'),
          body: t(
            'Watch the model, then start the practical. Move a slider or choose an answer. Read the explanation and retry any missed step.',
            'ආකෘතිය නරඹා ප්‍රායෝගිකය අරඹන්න. අගය සකසන්න හෝ පිළිතුරක් තෝරන්න. වැරදුණු විට පැහැදිලි කිරීම කියවා නැවත උත්සාහ කරන්න.',
          ),
        },
        {
          selector: '.etStats',
          title: t('Stars and XP', 'තරු සහ XP'),
          body: t(
            'Earn up to three stars and 100 XP per practical. A replay can improve your best score.',
            'ප්‍රායෝගිකයකට තරු තුනක් හා XP 100 ක් දක්වා ලබාගන්න. නැවත කර හොඳම ලකුණු වැඩි කරගන්න.',
          ),
        },
        {
          selector: '[data-quiz-list]',
          title: quizTitle,
          body: t(
            'Try five questions per activity. Quiz results are recorded separately.',
            'එක් ක්‍රියාකාරකමකට ප්‍රශ්න පහක් පුහුණු වන්න. ප්‍රතිඵල වෙනම සටහන් වේ.',
          ),
        },
      ]);
  };
  panel();
  return () => {
    stop?.();
    tour.dispose();
    quiz.dispose();
    modal.close();
    extra.close();
  };
}
