import { gardenCourse } from './garden-course.js';
import { gardenModel } from './garden-model.js';
import { smartModel } from './smart-model.js';
import { farmModel } from './farm-model.js';
import { pumpModel } from './pump-model.js';
import { cropModel } from './crop-model.js';
import { foodModel } from './food-model.js';
import { poultryModel } from './poultry-model.js';
import { aquaModel } from './aqua-model.js';
import { plantModel } from './plant-model.js';
import { waterModel } from './water-model.js';
import { fieldLab } from './field-lab.js';
import { surveyModel } from './survey-model.js';
import { fieldModel } from './soil-model.js';
import { jobs, inZone, stations, names, local, unlocked, award, xp } from './course.js';
import { targets } from './targets.js';
import { practicalQuiz } from '../et/quiz.js';
import { btCatalog, stationIndex } from './mcq.js';
import { scene, landscape } from './world.js';
import { guide, tourButton } from '../et/tour.js';
import { showCorrection } from '../et/feedback.js';
import { shuffled } from '../et/course.js';
import { lessons, notes } from './lessons.js';
import { drawn, workshopScene } from './scenes.js';
import { bstBenches } from './benches.js';
import { bstOpeners as openers } from './bench-open.js';
import './game.css';
const cube =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 2.8 7v10l9.2 5 9.2-5V7zM3 7l9 5 9-5m-9 5v10"/></svg>';
export function biosystems(page, { learner, medium, persist, tone, still, storage, rain, safe }) {
  const si = medium === 'si',
    t = (en, s) => (si ? s : en),
    tr = (text) => local(text, si),
    name = (id) => tr(names[id]),
    title = (j) => t(j.en, j.si);
  const $ = (s) => page.querySelector(s),
    tour = guide(t, si);
  const save = (learner.bst ??= { scores: {}, revised: {}, best: {} }),
    scores = save.scores;
  const tabs = [t('Workshops', 'වැඩමුළු'), t('Stations', 'ස්ථාන'), t('Mock exam', 'ආදර්ශ විභාගය')];
  const zones = names.slice(1).map((_, i) => i + 1);
  const pad = (n) => String(n).padStart(2, '0');
  const gradeText = (g) =>
    g ? t('Grade ' + g, g + ' ශ්‍රේණිය') : t('Both grades', 'ශ්‍රේණි දෙකම');
  const citation = (j) =>
    `${gradeText(j.grade)} · ${j.code} · ${t('Guide p.', 'පිටුව ')}${j.page}${j.answerPage ? ' / ' + j.answerPage : ''}`;
  const done = (list) => list.filter((j) => scores[j.id]).length;
  const stars = (list) => list.reduce((n, j) => n + (scores[j.id] || 0), 0);
  const buttons = `<div class="etRotate">${[-1, 1].map((d) => `<button data-rotate="${d}" aria-label="${d === 1 ? t('Rotate right', 'දකුණට හරවන්න') : t('Rotate left', 'වමට හරවන්න')}">${d === 1 ? '↷' : '↶'}</button>`).join('')}</div>`;
  const model = `<div class="etViewport"><div class="btArt"><canvas width="1092" height="832"></canvas><div class="btDiagram" hidden></div><div class="etPins"></div></div>${buttons}</div>`;
  const back = t('Back to campus', 'පරිශ්‍රයට යන්න');
  page.innerHTML = `<section class="shelf et bst" lang="${medium}">
<div class="etTopLine"><a class="etBack" href="#game">← ${t('Practical World', 'ප්‍රායෝගික ලෝකය')}</a><div class="etQuizLinks"><button class="etMcq" data-quiz-list>${t('Practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න')}</button>${tourButton(t)}</div></div>
<div class="etHead"><h1>${t('Biosystems Technology', 'ජෛව පද්ධති තාක්ෂණවේදය')}</h1><div class="etStats"></div></div>
<div class="etLayout"><div class="etScene etMap">${model}</div>
<section class="etPanel"><div class="etMenu"></div><div class="etDeck"></div></section></div>
<footer>${t('BST practical guide · Grades 12 & 13. Virtual models only. Page numbers refer to the Sinhala guide.', 'ජෛව පද්ධති ප්‍රායෝගික අත්වැල · 12 හා 13 ශ්‍රේණි. අතථ්‍ය ආකෘති පමණි. පිටු අංක සිංහල අත්වැලට අදාළ වේ.')}</footer>
<dialog class="cyGame btGame" aria-labelledby="btTitle"></dialog></section>`;
  const menu = $('.etMenu'),
    deck = $('.etDeck'),
    modal = $('.btGame'),
    map = scene($('.etMap canvas'), 0);
  let tab = 0,
    grade = 0,
    zone = 0,
    angle = 0,
    yaw = 0,
    flat = true,
    draw,
    phase = 0,
    timer,
    job,
    errors = 0,
    queue,
    index,
    exam,
    hits,
    wrong,
    question;
  const quiz = practicalQuiz($('.bst'), {
    ...btCatalog(t),
    learner,
    t,
    persist,
    storage,
    safe,
    best: (m) => save.mcq?.[m.key],
    preview: t('Workshop preview', 'වැඩමුළු පෙරදසුන'),
    model: ({ entry, station }) => {
      if (!station) {
        if (entry.zone === 12 && entry.id) {
          const { steps } = gardenCourse(t)[entry.id];
          const last = steps.length - 1;
          return gardenModel(entry.id, last, steps[last].answer).parts;
        }
        if (entry.zone === 11 && entry.id)
          return smartModel(entry.id, entry.id === 41 ? 4 : 1, entry.id === 41 ? 751 : 0).parts;
        if (entry.zone === 10) return farmModel(entry.id, 4, 0, 0, 0.19).parts;
        if (entry.zone === 9 && entry.id)
          return pumpModel(entry.id, entry.id === 35 ? 4 : 3, 0).parts;
        if (entry.zone === 8)
          return cropModel(
            entry.id,
            entry.id === 31 ? 2 : entry.id === 32 ? 3 : 4,
            entry.id === 32 ? 12 : -1,
          ).parts;
        if (entry.zone === 7)
          return foodModel(entry.id, 0, entry.id === 23 ? 2.6 : entry.id === 26 ? 3 : -1).parts;
        if (entry.zone === 6) return poultryModel(entry.id, entry.id === 21 ? 3 : 4, 2).parts;
        if (entry.zone === 5)
          return aquaModel(entry.id, 0, entry.id === 17 ? 2 : entry.id === 19 ? 6 : 0).parts;
        if (entry.zone === 4)
          return plantModel(entry.id, 0, entry.id === 15 ? 22 : entry.id === 16 ? 10 : 0).parts;
        if (entry.zone === 3) return waterModel(entry.id, 1, 0).parts;
        if (entry.zone === 2) return surveyModel(entry.id, 1, 3).parts;
        if (entry.zone === 1) return fieldModel(entry.id, 0, entry.id === 1 ? 1 : 4).parts;
      }
      return landscape(entry.zone, 0, 0.55, station ? 0 : entry.id).parts;
    },
    linkText: ({ station, entry }) =>
      station
        ? t('Open station', 'ස්ථානයට')
        : entry.id && !unlocked(entry, scores)
          ? t('View workshop', 'වැඩමුළුවට')
          : t('Open practical', 'ප්‍රායෝගිකයට'),
    practice({ station, entry }) {
      if (station) {
        tab = 1;
        grade = entry.grade;
        panel();
        review(entry.id);
      } else if (!entry.id) bonus();
      else if (unlocked(entry, scores)) lesson(entry);
      else workshop(entry.zone);
    },
  });
  function quizButton() {
    // Standalone revision has a quiz link. Exam attempts stay self-contained.
    if (queue && exam) return '';
    const id = job ? job.id - 1 : queue ? stationIndex(question.id) : jobs.length;
    return `<button class="etMcq" data-mcq="${id}">${t('5 practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න 5ක්')} →</button>`;
  }
  function mapView() {
    const pins = map(angle, 0.6);
    $('.etMap .etPins').innerHTML = pins
      .map(
        ([x, y], i) =>
          `<button data-zone="${i + 1}" style="left:${x / 8.4}%;top:${y / 6.4}%" aria-label="${i + 1} · ${name(i + 1)}" title="${name(i + 1)}">${i + 1}</button>`,
      )
      .join('');
  }
  const pool = () => stations.filter((q) => !grade || q.grade === grade);
  function stats() {
    $('.etStats').innerHTML =
      `${done(jobs)} / ${jobs.length} ${t('complete', 'සම්පූර්ණයි')} <progress value="${done(jobs)}" max="${jobs.length}"></progress><b>★ ${xp(scores)} XP</b>${storage() ? '' : t('Session only', 'මෙම වාරයට පමණි')}`;
  }
  function panel(reset = true) {
    stats();
    menu.innerHTML = `<h2>${t('Campus map', 'පරිශ්‍ර සිතියම')}</h2><p>${t('12 workshops · 46 practicals · 101 stations', 'වැඩමුළු 12 · ප්‍රායෝගික 46 · ස්ථාන 101')}</p>
<div class="etFilters">${tabs.map((v, i) => `<button data-tab="${i}" aria-pressed="${i === tab}">${v}</button>`).join('')}</div>
${!tab ? '' : `<div class="etFilters">${[0, 12, 13].map((g) => `<button data-grade="${g}" aria-pressed="${g === grade}">${gradeText(g)}</button>`).join('')}</div>`}`;
    const row = (data, i, text, meta, progress) =>
      `<button class="etRow" ${data}><i>${pad(i)}</i><span><b>${text}</b><small>${meta}</small></span><small>${progress}</small><span>›</span></button>`;
    const old = deck.scrollTop;
    if (!tab)
      deck.innerHTML =
        zones
          .map((z) => {
            const list = inZone(z);
            return row(
              `data-zone="${z}"`,
              z,
              name(z),
              `${done(list)} / ${list.length} ${t('complete', 'සම්පූර්ණයි')}`,
              `<strong>★ ${stars(list)}/${list.length * 3}</strong>`,
            );
          })
          .join('') +
        row(
          'data-rain',
          '+',
          t('Rainwater collection', 'වැසි ජල ටැංකිය'),
          t('Bonus activity', 'අමතර ක්‍රියාකාරකම'),
          '',
        );
    else if (tab === 1)
      deck.innerHTML = pool()
        .map((q) =>
          row(
            `data-review="${q.id}"`,
            q.code,
            title(q),
            citation(q),
            save.revised[q.id] ? '✓' : '',
          ),
        )
        .join('');
    else
      deck.innerHTML = `<div class="etTask"><h3>${t('12 mixed stations', 'මිශ්‍ර ස්ථාන 12')}</h3><p>${t('One point per correct first answer. Review mistakes as you go. Your workshop stars stay separate.', 'පළමු උත්සාහයේ නිවැරදි පිළිතුරකට ලකුණක්. වැරදි සමාලෝචනය කරන්න. වැඩමුළු තරු වෙනස් නොවේ.')}</p><p>${t('Personal best', 'හොඳම ලකුණු')} · ${save.best[grade] ?? 0} / 12</p><button data-exam class="etMain">${t('Start mock exam', 'විභාගය අරඹන්න')} →</button></div>`;
    deck.scrollTop = reset ? 0 : old;
  }

  let stopLab;
  function stop() {
    stopLab?.();
    stopLab = null;
    clearInterval(timer);
    timer = null;
  }
  function close() {
    stop();
    modal.close();
    modal.replaceChildren();
    panel(false);
  }
  modal.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  function frame(z, content, badge, caption, quizLink = true) {
    stop();
    zone = z;
    yaw = 0;
    phase = 0;
    modal.innerHTML = `<div class="cyBar"><button data-leave aria-label="${back}">←</button><b id="btTitle">${name(z)}</b><span class="cyScore">${badge}</span></div>
<div class="cyMain"><section class="btStage"><div class="cyTools"><button ${queue || !job ? 'data-leave' : 'data-zone="' + z + '"'}>← ${queue || !job ? t('Campus', 'පරිශ්‍රය') : tabs[0]}</button><span>${caption}</span></div>
${model}<div class="btDemo"></div></section><section class="cyTask">${content}${quizLink ? quizButton() : ''}</section></div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    draw = scene($('.btStage canvas'), z, job?.id);
    $('.btStage canvas').setAttribute('aria-label', name(z));
    $('.btGame [data-leave]').focus({ preventScroll: true });
  }
  const rating = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  function workshop(z) {
    job = null;
    queue = null;
    const list = inZone(z),
      next = list.find((j) => !scores[j.id]) || list[0];
    frame(
      z,
      `<div class="btKicker">${tabs[0]} ${pad(z)}</div><h2>${name(z)}</h2>
<p>${z === 10 ? t('Fit the piston rings, turn the crank and measure the stroke in this Grade 13 practical.', 'මෙම 13 ශ්‍රේණියේ ප්‍රායෝගිකයේදී පිස්ටන් වළලු සවි කර දඟර කඳ හරවා පහරක දුර මනින්න.') : t('Explore the model, solve the practical and answer a station question to unlock the next task.', 'ආකෘතිය නිරීක්ෂණය කර ප්‍රායෝගික ගැටලුව හා ස්ථාන ප්‍රශ්නය විසඳා ඊළඟ කාර්යය විවෘත කරන්න.')}</p>
<button class="cyAction" data-job="${next.id}">${scores[next.id] ? t('Replay', 'නැවත') : t('Start practical', 'ප්‍රායෝගිකය අරඹන්න')} →</button>
${z === 1 ? `<button class="btAgain slWeather" data-weather>☀ ${t('Weather station · extra practice', 'කාලගුණ මධ්‍යස්ථානය · අමතර පුහුණුව')} →</button>` : ''}
<div class="btJobs">${list.map((j) => `<div class="btJobRow"><button class="etRow" data-job="${j.id}" ${unlocked(j, scores) ? '' : 'disabled'}><i>${j.code}</i><span><small>${citation(j)}</small><b>${j.id === 19 ? t('Live feed · observe movement', 'සජීවී ආහාර · චලනය නිරීක්ෂණය') : j.id === 12 ? t('Plant tissue culture · identify the parts', 'ශාක පටක රෝපණය · කොටස් හඳුනාගනිමු') : title(j)}</b></span><small>${unlocked(j, scores) ? rating(scores[j.id] || 0) : t('Locked', 'අගුළු දමා ඇත')}</small><span>›</span></button>${benchButton(j)}</div>`).join('')}</div>`,
      `${done(list)}/${list.length} · ★ ${stars(list)}/${list.length * 3}`,
      t('Workshop preview', 'වැඩමුළු පෙරදසුන'),
      false,
    );
    demo();
  }
  // One compact 3D button beside a job opens its bench. A locked job opens as a preview.
  function benchButton(j) {
    const bench = bstBenches.find((b) => b.job === j.id);
    if (!bench) return '';
    const label =
      t(...bench.label) + (unlocked(j, scores) ? '' : t(' · Preview only', ' · පෙරදසුන පමණි'));
    return `<button class="mtLaunch" data-bench="${bench.id}" aria-haspopup="dialog" title="${label}" aria-label="${label}">${cube}3D</button>`;
  }
  let closeBench;
  function workbench(id) {
    const bench = bstBenches.find((b) => b.id === id);
    if (!bench || closeBench) return;
    const item = jobs[bench.job - 1];
    const link = (on) => {
      const url = new URL(location.href);
      if (on) url.searchParams.set('play', id);
      else if (url.searchParams.get('play') === id) url.searchParams.delete('play');
      history.replaceState(history.state, '', url);
    };
    link(true);
    if (timer) watch();
    const locked = !unlocked(item, scores);
    closeBench = openers[id]({
      t,
      storage,
      locked,
      still,
      // Stars go through the existing award path, which ignores locked jobs.
      saveScore: locked
        ? undefined
        : (mistakes) => {
            award(scores, item, mistakes);
            persist();
            tone(2);
            stats();
          },
      back() {
        closeBench = null;
        link(false);
        workshop(item.zone);
        $('[data-bench="' + id + '"]')?.focus({ preventScroll: true });
      },
    });
  }
  function demo() {
    const steps = lessons[zone];
    $('.btDemo').innerHTML =
      `<div class="btControls"><button data-play>▶ ${t('Watch demo', 'නරඹන්න')}</button>${steps.map((_, i) => `<button data-phase="${i}">${i + 1}</button>`).join('')}${!job && drawn.some(([z]) => z === zone) ? '<button data-flat></button>' : ''}</div><p aria-live="polite"></p>`;
    show(0);
  }
  // The animated diagram for this workshop or practical, while the diagram view is on.
  const diagram = (f) => (flat ? workshopScene(zone, job?.id, t, f) : null);
  function show(f) {
    phase = f;
    const art = diagram(f),
      board = $('.btStage .btDiagram');
    board.hidden = !art;
    $('.btStage .etRotate').hidden = !!art;
    if (art) board.innerHTML = `<svg viewBox="0 0 640 488" aria-hidden="true">${art.art}</svg>`;
    else draw(yaw, phase);
    const n = Math.min(2, Math.floor(f * 3)),
      key = n + (art ? 'd' : '');
    if ($('.btDemo p').dataset.step !== key) {
      $('.btDemo p').dataset.step = key;
      $('.btDemo p').textContent = tr((art?.steps || lessons[zone])[n]);
      modal
        .querySelectorAll('[data-phase]')
        .forEach((el, i) => el.setAttribute('aria-pressed', i === n));
    }
    $('[data-play]').textContent = timer
      ? t('Ⅱ Pause', 'Ⅱ නවතන්න')
      : t('▶ Watch demo', '▶ නරඹන්න');
    const toggle = $('[data-flat]');
    if (toggle) toggle.textContent = flat ? t('3D model', 'ත්‍රිමාන ආකෘතිය') : t('Diagram', 'රූප සටහන');
  }
  function watch() {
    if (timer) {
      stop();
      show(phase);
      return;
    }
    // Diagrams play smoothly over 12 seconds. The 3D model keeps its 24 frames.
    const frames = diagram(0) ? 240 : 24;
    let i = phase >= 1 ? 0 : Math.round(phase * frames);
    timer = setInterval(
      () => {
        i++;
        if (i >= frames) stop();
        show(still() ? Math.floor((i * 2) / frames) * 0.5 : i / frames);
      },
      frames > 24 ? 50 : 260,
    );
    show(i / frames);
  }

  function fieldLesson(j) {
    job = j;
    queue = null;
    const guide = j ? citation(j) : t('Weather · extra practice', 'කාලගුණය · අමතර පුහුණුව');
    const district = j?.zone ?? 1;
    const workshopJobs = inZone(district);
    frame(district, '', j ? rating(scores[j.id] || 0) : '', guide, false);
    stopLab = fieldLab(modal, {
      workshopJobs,
      job: j,
      t,
      tr,
      still,
      quizButton,
      diagramButton: j && drawn.some(([z, id]) => z === j.zone && id === j.id)
        ? `<button class="btAgain" data-diagram>${t('Animated diagram', 'සජීවී රූප සටහන')} →</button>` : '',
      guide,
      rate: rating,
      award(mistakes) {
        const gain = award(scores, j, mistakes);
        persist();
        tone(2);
        stats();
        return {
          gain,
          stars: Math.max(1, 3 - mistakes),
          best: scores[j.id],
          count: done(workshopJobs),
        };
      },
    });
  }
  function lesson(j) {
    if (!j || !unlocked(j, scores)) return;
    if ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].includes(j.zone)) return fieldLesson(j);
    job = j;
    errors = 0;
    queue = null;
    frame(
      j.zone,
      `<div class="btKicker">${citation(j)}</div><h2>${title(j)}</h2>
<p>${tr(notes[j.id])}</p>
<p class="btNote">${t('Watch the workshop example or rotate the model. Complete three checks for up to 100 XP.', 'වැඩමුළු උදාහරණය නරඹන්න හෝ ආකෘතිය හරවන්න. XP 100 දක්වා ලබාගැනීමට ප්‍රශ්න තුනට පිළිතුරු දෙන්න.')}</p>
<button class="cyAction" data-start>${t('Try the practical', 'ප්‍රායෝගිකය කරන්න')} →</button>`,
      rating(scores[j.id] || 0),
      t('Workshop lesson', 'වැඩමුළු පාඩම'),
    );
    demo();
  }
  function inspect() {
    const points = targets[job.zone];
    const goal = job.id === 12 ? 1 : (job.id + 1) % points.length;
    const order = shuffled([0, 1, 2]);
    const letters = ['A', 'B', 'C'];
    // Keep the correct label at index zero even after randomising marker letters.
    const choices = points.map((_, i) => letters[order.indexOf(i)]);
    const text = tr(points[goal][3]);
    const reason = order.map((i) => choices[i] + ' · ' + tr(points[i][3])).join('   /   ');
    question = {
      en: job.en,
      si: job.si,
      page: job.page,
      code: job.code,
      grade: job.grade,
      part: text,
      identify: true,
      options: choices.map((_, i) => choices[(i + goal) % 3]),
      reason,
    };
    const instruction = t(
      'Select the matching marker on the model.',
      'ආකෘතියේ ගැළපෙන සලකුණ තෝරන්න.',
    );
    frame(
      job.zone,
      `<div class="btKicker">${t('Identify', 'හඳුනාගන්න')} · 1 / 3</div><h2>${text}</h2><p>${instruction}</p>
<div class="cyOptions btLetters">${order.map((i) => `<button data-identify="${(i - goal + 3) % 3}">${choices[i]}</button>`).join('')}</div><div class="btResult" role="status"></div>`,
      rating(3),
      citation(job),
    );
    $('.btDemo').textContent = instruction;
    $('.btStage .etRotate').hidden = true;
    const pins = draw(0, 0);
    $('.btStage .etPins').innerHTML = order
      .map((i) => {
        const [x, y] = pins[i];
        const dx = zone === 10 ? (i === 1 ? 104 : -104) : 0;
        return `<button data-identify="${(i - goal + 3) % 3}" style="left:${(x + dx) / 8.4}%;top:${y / 6.4}%;"><span>${choices[i]}</span></button>`;
      })
      .join('');
    if (zone === 10) {
      $('.btStage .etPins').insertAdjacentHTML(
        'afterbegin',
        `<svg viewBox="0 0 840 640" aria-hidden="true">${pins.map(([x, y], i) => `<path d="M${x},${y}h${i === 1 ? 104 : -104}" stroke="#00776a" stroke-width="5"/><circle cx="${x}" cy="${y}" r="7" fill="#ffca55"/>`).join('')}</svg>`,
      );
    }
  }
  function bonus() {
    job = null;
    queue = null;
    frame(
      9,
      `<div class="btKicker">${t('Bonus activity', 'අමතර ක්‍රියාකාරකම')}</div><h2>${t('Rainwater collection', 'වැසි ජල ටැංකිය')}</h2><p>${rain.prompt}</p><p>${rain.rule}</p>
<div class="btDial"><label>${rain.control} <output></output><input type="range" min="1" max="${rain.max}" value="1"></label></div><p class="btNote" role="status"></p><button class="cyAction" data-leave>${back}</button>`,
      `${rain.goal} ${rain.measure}`,
      rain.output,
    );
    const slider = $('.btDial input');
    slider.oninput = (e) => {
      e.stopPropagation();
      const value = rain.value(+slider.value);
      $('.btDial output').textContent = slider.value + ' ' + rain.unit;
      $('.btDemo').textContent = rain.output + ' · ' + value + ' ' + rain.measure;
      $('.btNote').textContent =
        value === rain.goal
          ? t('Target reached!', 'ඉලක්කය සපුරා ඇත!')
          : t('Target', 'ඉලක්කය') + ' · ' + rain.goal + ' ' + rain.measure;
      phase = 1 - slider.value / rain.max;
      draw(yaw, phase);
    };
    slider.dispatchEvent(new Event('input'));
  }
  function review(id) {
    job = null;
    errors = 0;
    exam = !id;
    queue = exam ? shuffled(pool()).slice(0, 12) : pool();
    index = exam ? 0 : queue.findIndex((q) => q.id === id);
    hits = 0;
    ask(queue[index]);
  }
  function ask(q) {
    question = q;
    wrong = false;
    const d = q.dial;
    const count = queue ? `${index + 1} / ${queue.length}` : q === job ? '2 / 3' : '3 / 3';
    const label = queue
      ? tabs[exam ? 2 : 1]
      : q === job
        ? t('Practical', 'ප්‍රායෝගිකය')
        : t('Knowledge check', 'දැනුම පරීක්ෂාව');
    const controls = d
      ? `<div class="btDial"><div class="btControls"><button data-add="-1" aria-label="−">−</button><output>${d.min} ${d.unit}</output><button data-add="1" aria-label="+">+</button></div>
<input type="range" min="${d.min}" max="${d.max}" value="${d.min}" step="${d.step}" aria-label="${tr(q.prompt)}"><div><span>${d.min}</span><span>${d.max}</span></div><button class="cyAction" data-check>${t('Check reading', 'අගය බලන්න')}</button></div>`
      : `<div class="cyOptions">${shuffled([0, 1, 2])
          .map((i) => `<button data-choice="${i}">${tr(q.options[i])}</button>`)
          .join('')}</div>`;
    frame(
      q.zone,
      `<div class="btKicker">${label} · ${count}</div><h2>${tr(q.prompt)}</h2>${controls}<div class="btResult" role="status"></div>`,
      queue ? (exam ? `${hits} / 12` : count) : rating(Math.max(1, 3 - errors)),
      citation(q),
    );
    phase = d ? 0 : 0.65;
    draw(0, phase);
    $('.btDemo').textContent = d ? `${d.min} ${d.unit}` : name(q.zone);
  }
  function adjust(input) {
    const d = question.dial;
    $('.btDemo').textContent = $('output').value = `${input.value} ${d.unit}`;
    const ratio = (input.value - d.min) / (d.max - d.min);
    $('.btDemo').style.setProperty('--fill', `${100 * ratio}%`);
    if ([2, 10, 35, 36, 39, 40].includes(job?.id)) {
      phase = ratio;
      draw(yaw, phase);
    }
  }
  function answer(i) {
    const q = question,
      d = q.dial;
    const correct = d ? d.target : 0,
      format = (v) => (d ? `${v} ${d.unit}` : tr(q.options[v]));
    const host = $('.btResult');
    if (i !== correct) {
      errors++;
      wrong = true;
      if (job) $('.cyScore').textContent = rating(Math.max(1, 3 - errors));
      showCorrection(
        host,
        {
          given: format(i),
          answer: format(correct),
          reason: tr(q.reason),
          retry: t(
            'Try the corrected answer to continue.',
            'ඉදිරියට යාමට නිවැරදි පිළිතුර නැවත දෙන්න.',
          ),
        },
        t,
        q.identify ? $('.btStage [data-identify="0"]') : $('[data-choice="0"]'),
      );
      return;
    }
    let action = 'data-next',
      cta = t('Continue', 'ඉදිරියට'),
      message = t('Correct', 'නිවැරදියි');
    if (q.identify) {
      action = 'data-practical';
      $('.btStage .etPins').replaceChildren();
      $('.btDemo').textContent = format(i) + ' · ' + q.part;
      $('.btStage .etRotate').hidden = false;
    } else if (queue) {
      if (!wrong) hits++;
      save.revised[q.id] = true;
      if (index === queue.length - 1) {
        if (exam) {
          save.best[grade] = Math.max(save.best[grade] || 0, hits);
          message += ` · ${t('Result', 'ප්‍රතිඵලය')} ${hits} / 12`;
        }
        action = 'data-leave';
        cta = back;
      }
      if (exam) $('.cyScore').textContent = `${hits} / 12`;
      persist();
    } else if (q !== job) {
      const next = inZone(job.zone)[inZone(job.zone).indexOf(job) + 1];
      const gain = award(scores, job, errors);
      persist();
      tone(2);
      stats();
      message = `${t('Practical complete', 'ප්‍රායෝගිකය අවසන්')} · ${rating(Math.max(1, 3 - errors))} · +${gain} XP`;
      action = next ? `data-job="${next.id}"` : `data-zone="${job.zone}"`;
      cta = next ? t('Next practical', 'ඊළඟ ප්‍රායෝගිකය') : tabs[0];
    }
    $('.cyTask').innerHTML = `<div class="btKicker">${citation(q)}</div><h2>${message}</h2>
<p>${title(q)}</p><div class="btNote"><b>${format(i)}</b><p>${tr(q.reason)}</p></div>
<button class="cyAction" ${action}>${cta} →</button>${job && q === job.check ? `<button class="btAgain" data-job="${job.id}">${t('Replay', 'නැවත කරන්න')}</button>` : ''}${quizButton()}`;
    $('.btGame .cyAction').focus();
  }
  function startTour() {
    tour.run($('.bst'), [
      {
        selector: '.etScene',
        title: t('Explore the campus', 'පරිශ්‍රය බලන්න'),
        body: t(
          'Turn the map with the arrows. Select any numbered site to open a workshop.',
          'ඊතලවලින් සිතියම හරවන්න. අංකයක් තෝරා වැඩමුළුවක් අරඹන්න.',
        ),
      },
      {
        selector: '.etFilters',
        title: tabs.join(' · '),
        body: t(
          'Choose a workshop, revise by grade or take a 12-question exam.',
          'වැඩමුළුවක් තෝරන්න, ශ්‍රේණිය අනුව පුනරීක්ෂණය කරන්න හෝ ප්‍රශ්න 12 ක විභාගයට පිළිතුරු දෙන්න.',
        ),
      },
      {
        selector: '.etDeck',
        title: t('Learn step by step', 'පියවරෙන් පියවර'),
        body: t(
          'Watch a demo, adjust a reading or choose an answer. Correct mistakes to unlock the next practical in your workshop.',
          'නිරූපණය බලන්න. අගයක් සකසන්න හෝ පිළිතුර තෝරන්න. වැරදි නිවැරදි කර ඊළඟ ප්‍රායෝගිකය විවෘත කරන්න.',
        ),
      },
      {
        selector: '.etStats',
        title: t('Improve your best', 'ලකුණු වැඩි කරගන්න'),
        body: t(
          'Each practical is worth up to three stars and 100 XP. Replays only add the difference.',
          'ප්‍රායෝගිකයකට තරු 3 ක් හා XP 100 ක් දක්වා ලැබේ. නැවත කරන විට වැඩි වන ලකුණු පමණක් එකතු වේ.',
        ),
      },
    ]);
  }
  const root = $('.bst');
  root.oninput = (e) => {
    if (e.target.matches('input[type=range]')) adjust(e.target);
  };
  root.onclick = (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;
    const a = btn.dataset;
    if ('quizList' in a) quiz.list();
    if ('mcq' in a) {
      if (timer) watch();
      quiz.open(+a.mcq);
      return;
    }
    if ('tour' in a) startTour();
    if ('rotate' in a) {
      if (modal.open) {
        yaw += (+a.rotate * Math.PI) / 4;
        draw(yaw, phase);
      } else {
        angle += (+a.rotate * Math.PI) / 2;
        mapView();
      }
    }
    if ('tab' in a) {
      tab = +a.tab;
      panel();
    }
    if ('grade' in a) {
      grade = +a.grade;
      panel();
    }
    if ('bench' in a) return workbench(a.bench);
    if ('zone' in a) workshop(+a.zone);
    if ('weather' in a) fieldLesson(null);
    if ('job' in a) lesson(jobs[a.job - 1]);
    if ('phase' in a) {
      stop();
      show(+a.phase / 2);
    }
    if ('play' in a) watch();
    if ('diagram' in a && job) {
      flat = true;
      frame(job.zone, `<h2>${title(job)}</h2><p>${tr(notes[job.id])}</p>
        <button class="cyAction" data-job="${job.id}">← ${t('Back to lesson', 'පාඩමට ආපසු')}</button>`,
        rating(scores[job.id] || 0), citation(job));
      demo();
      if (!still()) watch();
    }
    if ('flat' in a) {
      stop();
      flat = !flat;
      show(phase);
    }
    if ('start' in a) inspect();
    if ('rain' in a) bonus();
    if ('identify' in a) answer(+a.identify);
    if ('practical' in a) ask(job);
    if ('review' in a) review(+a.review);
    if ('exam' in a) review();
    if ('add' in a) {
      const input = $('.btDial input');
      input.stepUp(+a.add);
      adjust(input);
    }
    if ('choice' in a) answer(+a.choice);
    if ('check' in a) answer(+$('.btDial input').value);
    if ('next' in a) ask(queue ? queue[++index] : job.check);
    if ('leave' in a) close();
  };
  mapView();
  panel();
  const play = new URLSearchParams(location.search).get('play');
  if (play === 'mcq') quiz.list();
  if (play === 'soil') workshop(1);
  if (play === 'survey') workshop(2);
  if (play === 'water') workshop(3);
  if (play === 'plants') workshop(4);
  if (play === 'aqua') workshop(5);
  if (play === 'poultry') workshop(6);
  if (play === 'food') workshop(7);
  if (play === 'crops') workshop(8);
  if (play === 'pumps') workshop(9);
  if (play === 'machinery') workshop(10);
  if (play === 'smart') workshop(11);
  if (play === 'garden') workshop(12);
  const linked = bstBenches.find((b) => b.id === play);
  if (linked) {
    workshop(jobs[linked.job - 1].zone);
    workbench(linked.id);
  }
  return () => {
    quiz.dispose();
    tour.dispose();
    closeBench?.();
    stop();
    modal.close();
  };
}
