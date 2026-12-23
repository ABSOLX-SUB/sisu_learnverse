import { recordStudy } from '../ict/activity.js';
import { openDashboard } from '../ict/dashboard.js';
import '../ict/dashboard.css';
import '../ict/rewards.css';
import { openPaperOne } from '../ict/paper-one.js';
import '../ict/paper-one.css';
import { openMock } from '../ict/mock.js';
import '../ict/mock.css';
import { openRevision } from '../ict/revision.js';
import '../ict/revision.css';
import { openReport } from '../ict/report.js';
import { openPaper } from '../ict/exam-paper.js';
import '../ict/exam.css';
import '../ict/bits.css';
import '../ict/iot.css';
import { webLab } from '../ict/web-lab.js';
import '../ict/web.css';
import { codeLab } from '../ict/code-lab.js';
import { ictUnits, pythonUnits } from '../ict/guide.js';
import { agIndex, agUnits } from '../ag/guide.js';
import { fieldLab } from '../bst/field-lab.js';
import { drawer } from '../et/projection.js';
import { practicalQuiz } from '../et/quiz.js';
import { guide, tourButton } from '../et/tour.js';
import { campusModel } from './models.js';
import { subjectWorkshops } from './library.js';
import { town, exhibit, roofs } from './campus.js';
import { shuffled } from '../et/course.js';
import { questions } from './quiz.js';
import { allJobs, unlocked, totals, award } from './progress.js';
import { index, contents, pad } from './guide.js';
import './game.css';

export function subjectCampus(
  page,
  { subject, learner, medium, persist, tone, still, storage, safe, bonus },
) {
  const si = medium === 'si',
    t = (a, b = a) => (si ? b : a),
    tr = (s) => t(...s.split('~'));
  const sft = subject.source === 'science';
  const agriculture = subject.source === 'agriculture';
  const ict = subject.source === 'it' && subject.syllabus === 'local';
  const book = sft ? 'sft' : agriculture ? 'ag' : ict ? 'ict' : null;
  const guideUnit = (i) =>
    sft ? index[i] : agriculture ? agUnits[i] : ict ? ictUnits[i] : undefined;
  const save = sft ? (learner.sft ??= {}) : ((learner.practicalCampuses ??= {})[subject.id] ??= {});
  const scores = (save.scores ??= {});
  save.mcq ??= {};
  const workshops = subjectWorkshops(subject.source, t, (page) =>
    codeLab({
      t, save, persist, storage, page, workshops,
      back: () => modal.querySelector('[data-lab-tool]')?.focus({ preventScroll: true }),
    }),
    (id) => webLab({ id, t, save, persist, storage }),
  );
  const groups = workshops.map((w) => w.jobs);
  const jobs = groups.flat();
  const labFor = (i, j) => workshops[i].labFor?.(j) ?? workshops[i];
  const reference = (job) =>
    job.outcome && subject.syllabus === 'local'
      ? t('Learning outcome ', 'ඉගෙනුම් ඵලය ') + job.outcome
      : '';
  const unitTitle = (i) => tr(workshops[i].name);
  const timedLabel = t('Timed Paper I', 'I පත්‍රය · පැය 2');
  const revisionLabel = t('2025 Paper II', '2025 II පත්‍රය');
  const reportLabel = t('Practical report', 'ප්‍රායෝගික වාර්තාව');
  const campusTitle = t('Campus map', 'පරිශ්‍ර සිතියම'),
    guideTitle = t('Guide contents', 'පොතේ පටුන'),
    quizTitle = t('Practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න');
  const tabs = [t('Workshops', 'වැඩමුළු'), t('Practicals', 'ප්‍රායෝගික'), t('Completed', 'නිම කළ')];
  const challenge = t('Campus challenge', 'පරිශ්‍ර අභියෝගය');
  const rating = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  const $ = (selector) => page.querySelector(selector),
    tour = guide(t, si);
  const back = t('Back to workshop', 'වැඩමුළුවට යන්න');
  let selected = -1,
    angle = 0,
    tab = 0,
    stop;
  const missions = jobs.map((entry, id) => {
    const [title, si] = entry.name.split('~');
    const zone = groups.findIndex((group) => group.includes(entry));
    return {
      id,
      title,
      si,
      entry,
      key: entry.id,
      zone,
      code: guideUnit(zone) ? entry.code : pad(id + 1),
    };
  });
  const isOpen = ({ zone, entry }) => unlocked(entry, scores, groups[zone]);
  const mixed = {
    id: jobs.length,
    title: 'Campus challenge',
    si: 'පරිශ්‍ර අභියෝගය',
    key: 'challenge',
    zone: groups.length,
    code: '★',
  };
  const setFor = ({ entry, zone }) =>
    workshops[zone].questions?.(entry) ?? questions(allJobs.indexOf(entry), t);
  const gradeLabel = (g) => t('Grade ' + g, g + ' ශ්‍රේණිය');
  page.innerHTML = `<section class="shelf et bst sft" lang="${medium}">
 <div class="etTopLine"><a href="#game" class="etBack">← ${t('Practical World', 'ප්‍රායෝගික ලෝකය')}</a>
 <div class="etQuizLinks">${subject.source === 'it' ? '<button class="icLaunch" data-code><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21"/></svg> Python Code Lab</button>' : ''}${ict ? '<button data-report-job=""><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 2h10l5 5v15H5zM14 2v6h6M9 12h7M9 16h5"/></svg>' + reportLabel + '</button>' : ''}${ict ? '<button data-timed>' + timedLabel + '</button><button data-revision>' + revisionLabel + '</button>' : ''}${book ? '<button data-index>' + guideTitle + '</button>' : ''}<button class="etMcq" data-quiz-list>${quizTitle}</button>${tourButton(t)}</div></div>
 <div class="etHead"><h1>${subject.name}</h1><div class="etStats"></div></div>
 <div class="etLayout"><div class="etScene etMap"><div class="etViewport">
 <div class="btArt"><canvas width="1092" height="832" role="img"></canvas><div class="etPins"></div></div>
 <span class="etMode"></span><span class="etCaption"></span>
 <div class="etRotate"><button data-rotate="-1" aria-label="${t('Rotate left', 'වමට හරවන්න')}">↶</button><button data-rotate="1" aria-label="${t('Rotate right', 'දකුණට හරවන්න')}">↷</button></div>
 </div></div><section class="etPanel"></section></div>
 <footer></footer><dialog class="cyGame btGame" aria-labelledby="sfTitle"></dialog></section>
 <dialog class="sfExtra" aria-labelledby="sfExtraTitle"><div class="sfHeading"><h2 id="sfExtraTitle"></h2><button data-dismiss aria-label="${t('Close', 'වසන්න')}">×</button></div><div class="sfBody"></div></dialog>`;
  const root = $('.sft'),
    modal = $('.btGame'),
    extra = $('.sfExtra'),
    panel = $('.etPanel');
  const paint = drawer($('.etMap canvas'));
  const quiz = practicalQuiz(root, {
    learner,
    t,
    persist,
    storage,
    safe,
    missions: [...missions, mixed],
    districts: [...workshops.map((w) => w.name.split('~')), [mixed.title, mixed.si]],
    questions: (id) =>
      id === mixed.id
        ? shuffled(missions)
            .slice(0, 5)
            .map((m) => ({ ...shuffled(setFor(m))[0], type: tr(m.entry.name) }))
        : setFor(missions[id]),
    best: (m) => save.mcq[m.key],
    saveQuiz(_, m, n) {
      if (ict) recordStudy(save);
      save.mcq[m.key] = Math.max(n, save.mcq[m.key] ?? 0);
      if (m === mixed && selected === -1)
        $('[data-challenge] strong').textContent = save.mcq[m.key] + '/5';
    },
    model: (m) => (m === mixed ? town(0, previews()).parts : preview(m.zone, m.entry)),
    preview: t('Practical preview', 'ප්‍රායෝගික පෙරදසුන'),
    linkText: (m) =>
      m === mixed
        ? campusTitle
        : isOpen(m)
          ? t('Open practical', 'ප්‍රායෝගිකයට')
          : t('View workshop', 'වැඩමුළුවට'),
    practice(m) {
      if (m === mixed) return select(-1);
      select(m.zone);
      if (isOpen(m)) open(m.entry);
    },
  });
  const cache = new Map();
  function preview(zone, job) {
    if (!cache.has(job)) cache.set(job, exhibit(labFor(zone, job), job, t));
    return cache.get(job);
  }
  function previews() {
    return groups.map((group, i) => preview(i, group[0]));
  }
  function map() {
    const home = selected === -1;
    const lab = workshops[selected];
    const scene = home
      ? town(angle, previews())
      : guideUnit(selected) && !ict
        ? (lab.campus ?? campusModel)(angle, lab.exhibits)
        : town(
            angle,
            lab.jobs.map((job) => preview(selected, job)),
          );
    paint(scene.parts, scene.camera);
    $('.etMap canvas').setAttribute('aria-label', home ? campusTitle : unitTitle(selected));
    $('.etPins').innerHTML = scene.pins
      .map(([x, y, label], i) => {
        const job = lab?.jobs[i],
          name = safe(home ? unitTitle(i) : tr(job.name));
        return `<button ${home ? 'data-unit="' + i + '"' : 'data-job="' + job.id + '"'} style="left:${x / 8.4}%;top:${y / 6.4}%" title="${name}" aria-label="${label} · ${name}" ${home || unlocked(job, scores, lab.jobs) ? '' : 'disabled'}>${label}</button>`;
      })
      .join('');
  }
  function stats(list) {
    const { count, xp, stars } = totals(scores, list);
    $('.etStats').innerHTML =
      `${count} / ${list.length} ${t('complete', 'සම්පූර්ණයි')} <progress value="${count}" max="${list.length}"></progress><b>★ ${stars}/${list.length * 3} · ${xp} XP</b>${storage() ? '' : t('Session only', 'මෙම සැසියට පමණි')}`;
    if (ict) $('.etStats').insertAdjacentHTML('beforeend',
      `<button data-mock-exam>${t('Mock exam','ආදර්ශ විභාගය')} · I + II</button><button data-dashboard><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13V9M8 13V3M13 13V6" stroke="currentColor" fill="none" stroke-width="2.5" stroke-linecap="round"/></svg>${t('My progress','මගේ ප්‍රගතිය')}</button>`);
  }
  const badge = (i) =>
    `<i class="sfBadge" style="--roof:#${roofs[i % roofs.length]}">${pad(i + 1)}</i>`;
  function workshopLabel(i) {
    const title = '<b>' + unitTitle(i) + '</b>';
    if (!agriculture && !ict) return title;
    const unit = guideUnit(i);
    const label = unit?.exam ? t('4 questions · 40 marks', 'ප්‍රශ්න 4 · ලකුණු 40') : unit
      ? gradeLabel(unit.grade) + ' · ' + t('Unit ', 'ඒකකය ') + pad(unit.unit)
      : t('Extra practice', 'අමතර පුහුණුව');
    return '<span>' + title + '<small>' + label + '</small></span>';
  }
  function deck() {
    for (const btn of panel.querySelectorAll('[data-tab]'))
      btn.setAttribute('aria-pressed', String(+btn.dataset.tab === tab));
    const list = $('.etDeck');
    if (!tab)
      list.innerHTML = groups
        .map(
          (group, i) =>
            `<button class="etRow" data-unit="${i}">${badge(i)}${workshopLabel(i)}<small><strong>★ ${totals(scores, group).stars}/${3 * group.length}</strong></small><span>›</span></button>`,
        )
        .join('');
    else
      list.innerHTML =
        missions
          .filter((m) => tab === 1 || scores[m.key])
          .map(
            (m) =>
              `<button class="etRow" data-mission="${m.id}" ${isOpen(m) ? '' : 'disabled'}>${badge(m.zone)}<span><b>${tr(m.entry.name)}</b><small>${unitTitle(m.zone)}</small></span><small>${isOpen(m) ? rating(scores[m.key] || 0) : t('Locked', 'අගුළු දමා ඇත')}</small><span>›</span></button>`,
          )
          .join('') ||
        `<p class="sfEmpty">${t('Complete a practical to see it here.', 'නිම කළ ප්‍රායෝගික මෙහි දැක්වේ.')}</p>`;
    list.scrollTop = 0;
  }
  function homePanel() {
    panel.classList.remove('agWorkshop');
    stats(jobs);
    $('.etMode').textContent = t('◇ 3D campus', '◇ 3D පරිශ්‍රය');
    $('.etCaption').textContent = t('Choose a building', 'ගොඩනැගිල්ලක් තෝරන්න');
    panel.innerHTML = `<div class="etMenu"><h2>${campusTitle}</h2><p>${groups.length} ${t('workshops', 'වැඩමුළු')} · ${jobs.length} ${t('practicals', 'ප්‍රායෝගික')} · ${jobs.length * 5} ${t('MCQs', 'බහුවරණ ප්‍රශ්න')}</p>
  <div class="etFilters">${tabs.map((label, i) => '<button data-tab="' + i + '">' + label + '</button>').join('')}</div></div>
  <div class="etDeck"></div>
  <div class="sfFoot"><button data-challenge><span>🏆　${challenge}</span><strong>${save.mcq.challenge ?? 0}/5</strong></button>
  <button data-bonus><span>${t('Extra practice', 'අමතර පුහුණුව')}</span> ${subject.lab.name} →</button></div>`;
    deck();
    $('footer').textContent = t(
      'Choose a workshop. Complete its practicals in order to unlock the next activity.',
      'වැඩමුළුවක් තෝරන්න. ඊළඟ ක්‍රියාකාරකම විවෘත කිරීමට අනුපිළිවෙළින් ප්‍රායෝගික නිම කරන්න.',
    );
  }
  function detail() {
    const { jobs: list, intro } = workshops[selected],
      next = list.find((j) => !scores[j.id]);
    stats(list);
    const ref = guideUnit(selected);
    const number = pad(selected + 1);
    panel.classList.toggle('agWorkshop', (agriculture || ict) && !!ref);
    $('.etMode').textContent =
      (ref ? gradeLabel(ref.grade) + ' · ' : '') + t('Workshop ', 'වැඩමුළුව ') + number;
    $('.etCaption').textContent = t('Select a station', 'ස්ථානයක් තෝරන්න');
    panel.innerHTML = `<div class="etMenu"><button class="etBack" data-home>← ${campusTitle}</button><h2>${unitTitle(selected)}</h2>${intro ? '<p>' + intro + '</p>' : ''}
  ${ref?.exam ? '<button class="ictTakePaper" data-paper>' + t('Open practice paper', 'පුහුණු ප්‍රශ්න පත්‍රය විවෘත කරන්න') + ' →</button>' : ''}</div>
  <div class="sfJobs etDeck">${list
    .map(
      (
        j,
        i,
      ) => `<button class="etRow" data-job="${j.id}" ${unlocked(j, scores, list) ? '' : 'disabled'}>
  <i>${pad(i + 1)}</i><span><b>${tr(j.name)}</b>${ref ? '<small>' + (ref.exam ? '' : t('Lesson ', 'පාඩම ')) + j.code + ' · ' + t('Guide p. ', 'පිටුව ') + j.page + '</small>' : reference(j) ? '<small>' + reference(j) + '</small>' : ''}</span>
  <small>${unlocked(j, scores, list) ? '<strong>' + rating(scores[j.id] || 0) + '</strong>' : t('Locked', 'අගුළු දමා ඇත')}</small><span>›</span></button>`,
    )
    .join('')}</div>
  <div class="sfActions"><button data-job="${(next ?? list[0]).id}">${!next ? t('Replay workshop', 'නැවත කරන්න') : next !== list[0] ? t('Continue', 'ඉදිරියට') : t('Start practical', 'ප්‍රායෝගිකය අරඹන්න')} →</button></div>`;
    if (ict && ref) {
      $('footer').textContent =
        (ref.source ?? t('ICT teacher guide', 'තොරතුරු තාක්ෂණ ගුරු මාර්ගෝපදේශය')) +
        ' · ' +
        gradeLabel(ref.grade) +
        ' · ' +
        t('Pages ', 'පිටු ') +
        ref.first +
        '–' +
        ref.last;
      return;
    }
    $('footer').textContent = ref
      ? book.toUpperCase() +
        ' Theory & Practice · ' +
        gradeLabel(ref.grade) +
        ' · ' +
        (ref.first === ref.last
          ? t('Lesson ', 'පාඩම ') +
            list[0].code.slice(0, 2) +
            ' · ' +
            t('Page ', 'පිටුව ') +
            ref.first
          : t('Lessons ', 'පාඩම් ') +
            list[0].code.replace(/[A-Z]$/, '') +
            '–' +
            list.at(-1).code +
            ' · ' +
            t('Pages ', 'පිටු ') +
            ref.first +
            '–' +
            ref.last)
      : subject.name + ' · ' + unitTitle(selected);
  }
  function select(i, remember = true) {
    if (book && remember) {
      const url = new URL(location.href);
      if (i === -1) url.searchParams.delete(book);
      else url.searchParams.set(book, String(i + 1));
      history.replaceState(history.state, '', url);
    }
    selected = i;
    angle = 0;
    root.classList.toggle('sfCampus', i === -1);
    if (i < 0) homePanel();
    else detail();
    map();
    if (remember) root.scrollIntoView({ block: 'start' });
  }
  function close() {
    stop?.();
    stop = null;
    modal.close();
    modal.replaceChildren();
    detail();
    map();
    $('.sfActions button').focus({ preventScroll: true });
  }
  function open(job) {
    const group = groups[selected];
    if (!job || !unlocked(job, scores, group)) return;
    stop?.();
    modal.innerHTML = `<div class="cyBar"><button data-zone="0" aria-label="${back}">←</button><b id="sfTitle">${unitTitle(selected)}</b><span class="cyScore">${rating(scores[job.id] || 0)}</span></div><div class="cyMain"></div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    stop = fieldLab(modal, {
      workshopJobs: group,
      job,
      t,
      tr,
      still,
      rate: rating,
      customLab: labFor(selected, job),
      guide: guideUnit(selected)
        ? gradeLabel(job.grade) + ' · ' + job.topic + ' · ' + t('Guide p. ', 'පිටුව ') + job.page
        : reference(job) || subject.name + ' · ' + pad(selected + 1),
      quizButton: () =>
        `<button class="btAgain" data-mcq="${jobs.indexOf(job)}">${t('5 practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න 5ක්')} →</button>` +
        (ict ? '<button class="btAgain" data-report-job="' + job.id + '">' + reportLabel + '</button>' : ''),
      award(errors) {
        const result = award(job, scores, errors, group);
        if (ict && result) recordStudy(save);
        persist();
        tone(2);
        return result;
      },
    });
    modal.querySelector('[data-begin]').focus({ preventScroll: true });
    modal.scrollTop = 0;
  }
  function showExtra(isGuide) {
    $('#sfExtraTitle').textContent = isGuide ? guideTitle : subject.lab.name;
    const host = $('.sfBody');
    extra.classList.toggle('sfBonus', !isGuide);
    extra.showModal();
    if (isGuide) {
      if (ict) {
        host.innerHTML =
          '<p>' +
          t('ICT · Printed pages by source', 'ICT · මූලාශ්‍ර අනුව මුද්‍රිත පිටු') +
          '</p><div class="sfIndex">' +
          ictUnits
            .map(
              (u, i) =>
                '<section><h3>' +
                t(u.en, u.si) +
                ' · ' +
                (u.source ?? t('Teacher guide', 'ගුරු මාර්ගෝපදේශය')) +
                '</h3>' +
                groups[i]
                  .map(
                    (j) =>
                      '<div><small>' +
                      j.topic +
                      '</small>' +
                      tr(j.name) +
                      '<b>' +
                      j.page +
                      '</b></div>',
                  )
                  .join('') +
                '</section>',
            )
            .join('') +
          '</div>';
        const report = document.createElement('button');
        report.className = 'etMcq';
        report.textContent = reportLabel + ' · ICT Theory & Practice · 102 →';
        report.onclick = () => {
          extra.close();
          launchReport();
        };
        host.append(report);
        const timed = document.createElement('button');
        timed.className = 'etMcq';
        timed.textContent = timedLabel + ' · 50 MCQ →';
        timed.onclick = () => {
          extra.close();
          launchTimed();
        };
        host.append(timed);
        const revision = document.createElement('button');
        revision.className = 'etMcq';
        revision.textContent = revisionLabel + ' · ICT Theory & Practice · 103 →';
        revision.onclick = () => {
          extra.close();
          launchRevision();
        };
        host.append(revision);
        for (const unit of pythonUnits) {
          const button = document.createElement('button');
          button.className = 'etMcq';
          button.dataset.lab = unit.unit;
          button.textContent = `${pad(unit.unit)} · Python Code Lab · ${unit.source} · ${unit.first}–${unit.last} →`;
          button.onclick = () => {
            extra.close();
            launchCode(unit.unit);
          };
          host.append(button);
        }
        extra.scrollTop = 0;
        return;
      }
      host.innerHTML = agriculture
        ? contents(
            t,
            agIndex,
            t(
              'Agricultural Science · All 19 units and 82 lessons are playable. Page numbers match your guide.',
              'කෘෂි විද්‍යාව · ඒකක 19 ම සහ පාඩම් 82 ම මෙහි කළ හැකියි. පිටු අංක ඔබේ පොතට අදාළයි.',
            ),
          )
        : contents(t);
    } else bonus(host);
    extra.scrollTop = 0;
  }
  extra.querySelector('[data-dismiss]').onclick = () => extra.close();
  extra.onclose = () => {
    const host = extra.querySelector('.sfBody');
    host.onclick = null;
    host.replaceChildren();
  };
  modal.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  let closeCode, closePaper, closeReport, closeRevision, closeTimed, closeDashboard, closeMock;
  function launchMock() {
    const link = (show) => {
      const url = new URL(location.href);
      if (show) url.searchParams.set('mock', 'ict');
      else url.searchParams.delete('mock');
      history.replaceState(history.state, '', url);
    };
    link(true);
    closeMock = openMock({ t, save, persist, storage, safe, back() {
      closeMock = null;
      link(false);
      $('[data-mock-exam]')?.focus({ preventScroll: true });
    }});
  }
  function practice(m) {
    select(m.zone);
    if (isOpen(m)) open(m.entry);
    else $('.sfActions button').focus();
  }
  function launchDashboard(initial = 'ict') {
    function setLink(tab) {
      const url = new URL(location.href);
      if (tab) url.searchParams.set('progress', tab);
      else url.searchParams.delete('progress');
      history.replaceState(history.state, '', url);
    }
    setLink(initial);
    closeDashboard = openDashboard({
      save, workshops, t, persist, storage, safe, initial, setLink,
      launch(action, target) {
        switch (action) {
          case 'unit': return select(target);
          case 'job': return practice(missions.find(m => m.entry === target));
          case 'quiz': return quiz.open(jobs.indexOf(target));
          case 'coding': return launchCode(target);
          case 'revision': return launchRevision(target);
          case 'paper': return launchTimed();
          case 'mock': return launchMock();
          case 'plan': return launchTimed(true);
          case 'integrated': closePaper = openPaper(t, save, persist, storage); break;
        }
      },
      back() {
        closeDashboard = null;
        setLink(false);
        $('[data-dashboard]')?.focus({ preventScroll: true });
      },
    });
  }
  function launchTimed(showPlan = false) {
    function setLink(open) {
      const url = new URL(location.href);
      if (open) url.searchParams.set('paper1', '1');
      else url.searchParams.delete('paper1');
      history.replaceState(history.state, '', url);
    }
    setLink(true);
    closeTimed = openPaperOne({
      t, save, persist, storage, missions, isOpen, practice, showPlan,
      back() {
        closeTimed = null;
        setLink(false);
        $('[data-timed]')?.focus({ preventScroll: true });
      },
    });
  }
  function launchRevision(initial) {
    function onSelect(q) {
      const url = new URL(location.href);
      if (q) url.searchParams.set('revision', q);
      else url.searchParams.delete('revision');
      history.replaceState(history.state, '', url);
    }
    closeRevision = openRevision({
      t, save, persist, storage, initial, onSelect, missions, isOpen,
      practice,
      back() {
        closeRevision = null;
        onSelect(null);
      },
    });
  }
  function launchReport(id) {
    const group = groups[selected] ?? jobs;
    const current = group.find(j => !scores[j.id]) ?? group[0];
    const target = jobs.find(j => j.id === id) ?? current;
    function onSelect(key) {
      const url = new URL(location.href);
      if (key) url.searchParams.set('report', key);
      else url.searchParams.delete('report');
      history.replaceState(history.state, '', url);
    }
    onSelect(target.id);
    closeReport = openReport({
      t, save, persist, storage, id: target.id, onSelect, workshops,
      back() {
        closeReport = null;
        onSelect(null);
      },
    });
  }
  function launchCode(unitNumber = 9) {
    if (subject.source !== 'it' || closeCode) return;
    const url = new URL(location.href);
    url.searchParams.set('coding', String(unitNumber));
    history.replaceState(history.state, '', url);
    closeCode = codeLab({
      unitNumber,
      workshops,
      t,
      save,
      persist,
      storage,
      back() {
        closeCode = null;
        const url = new URL(location.href);
        url.searchParams.delete('coding');
        history.replaceState(history.state, '', url);
        $('[data-code]').focus();
      },
    });
  }
  root.onclick = (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;
    const a = btn.dataset;
    if ('dashboard' in a && ict) launchDashboard();
    if ('mockExam' in a && ict) launchMock();
    if ('timed' in a && ict) launchTimed();
    if ('revision' in a && ict) launchRevision();
    if ('reportJob' in a && ict) launchReport(a.reportJob);
    if ('paper' in a && ict) closePaper = openPaper(t, save, persist, storage);
    if ('code' in a) launchCode(pythonUnits.find((u) => u === guideUnit(selected))?.unit);
    if ('unit' in a) select(+a.unit);
    if ('home' in a) select(-1);
    if ('tab' in a) {
      tab = +a.tab;
      deck();
    }
    if ('mission' in a) {
      const m = missions[+a.mission];
      select(m.zone);
      open(m.entry);
    }
    if ('rotate' in a) {
      angle += (+a.rotate * Math.PI) / 2;
      map();
    }
    if ('job' in a) open(groups[selected].find((j) => j.id === a.job));
    if ('zone' in a) close();
    if ('quizList' in a) quiz.list(Math.max(0, selected));
    if ('mcq' in a) quiz.open(+a.mcq);
    if ('challenge' in a) quiz.open(mixed.id);
    if ('index' in a || 'bonus' in a) showExtra('index' in a);
    if ('tour' in a)
      tour.run(root, [
        {
          selector: '.etMap',
          title: campusTitle,
          body: t(
            'Turn the map with the arrows. Each number matches a row in the list.',
            'ඊතලවලින් සිතියම හරවන්න. එක් එක් අංකය ලැයිස්තුවේ පේළියකට අදාළයි.',
          ),
        },
        {
          selector: selected < 0 ? '.etFilters' : '.sfJobs',
          title: tabs[0],
          body: t(
            'Choose a workshop, watch the demonstration and start the practical. Complete each task to unlock the next.',
            'වැඩමුළුවක් තෝරා ආදර්ශනය නරඹා ප්‍රායෝගිකය අරඹන්න. ඊළඟ කාර්යය විවෘත කිරීමට පෙර කාර්යය නිම කරන්න.',
          ),
        },
        {
          selector: '.etStats',
          title: t('Stars and XP', 'තරු සහ XP'),
          body: t(
            'Earn up to three stars and 100 XP per practical. Replay to improve your best score.',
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
  const requested = book ? Number(new URLSearchParams(location.search).get(book)) - 1 : -1;
  select(workshops[requested] ? requested : -1, false);
  const coding = Number(new URLSearchParams(location.search).get('coding'));
  if (pythonUnits.some((u) => u.unit === coding)) launchCode(coding);
  const report = new URLSearchParams(location.search).get('report');
  if (ict && report !== null && !closeCode) launchReport(report);
  const revision = new URLSearchParams(location.search).get('revision');
  if (ict && revision !== null && !closeCode && !closeReport) launchRevision(revision);
  if (ict && new URLSearchParams(location.search).has('paper1') && !closeCode && !closeReport && !closeRevision) launchTimed();
  const progress = new URLSearchParams(location.search).get('progress');
  if (ict && ['ict','daily','badges'].includes(progress) && !closeCode && !closeReport && !closeRevision && !closeTimed) launchDashboard(progress);
  if (ict && new URLSearchParams(location.search).get('mock') === 'ict' && !closeCode && !closeReport && !closeRevision && !closeTimed && !closeDashboard) launchMock();
  return () => {
    closeMock?.();
    closeDashboard?.();
    closeTimed?.();
    closeRevision?.();
    closeReport?.();
    closePaper?.();
    closeCode?.();
    // Avoid carrying a workshop deep link across hash navigation.
    if ((book || closeCode) && location.hash !== '#game/' + subject.id) {
      const url = new URL(location.href);
      if (book) url.searchParams.delete(book);
      if (closeCode) url.searchParams.delete('coding');
      history.replaceState(history.state, '', url);
    }
    stop?.();
    tour.dispose();
    quiz.dispose();
    modal.close();
    extra.close();
  };
}
