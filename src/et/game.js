import { districts, missions, award, progress, shuffled } from './course.js';
import { instrument } from './models.js';
import { island } from './island.js';
import './game.css';
import { practicalQuiz } from './quiz.js';
import { guide, tourButton } from './tour.js';
import { campusTour, stationTour } from './tour-steps.js';
import './tour.css';
import { yard } from './yard.js';
import { instrumentCorrection, planCorrection, showCorrection } from './feedback.js';

export function engineering(page, { learner, medium, persist, tone, safe, still, storage }) {
  const si = medium === 'si',
    t = (en, s) => (si ? s : en);
  const district = (id) => t(...districts[id]);
  const label = (m) => t(m.title, m.si);
  let zone = -1,
    m,
    a,
    stage = 0,
    position = 0,
    cursor = 0,
    order,
    filter = 'games';
  const find = (s) => page.querySelector(s);
  const points = (x) => progress(learner, x);
  const inZone = (i) => missions.filter((x) => x.zone === i);
  const modeName = {
    core: t('Practical', 'ප්‍රායෝගික'),
    skill: t('Extra skill', 'අමතර පුහුණුව'),
    exam: t('Mock exam', 'ආදර්ශ විභාගය'),
  };
  const pad = (n) => String(n).padStart(2, '0');
  page.innerHTML = `<section class="shelf et" lang="${medium}">
    <div class="etTopLine"><a class="etBack" href="#game">← ${t('Practical World', 'ප්‍රායෝගික ලෝකය')}</a><div class="etQuizLinks"><button class="etMcq" data-quiz-list>${t('Practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න')}</button>${tourButton(t)}</div></div>
    <div class="etHead"><h1>${t('Engineering Technology', 'ඉංජිනේරු තාක්ෂණවේදය')}</h1><div class="etStats"></div></div>
    <div class="etLayout"><div class="etScene"></div>
    <section class="etPanel"><div class="etMenu"></div><div class="etDeck"></div></section></div>
    <footer>${t('ET practical handbook · Grades 12 & 13. Virtual models only. Use real equipment only under qualified supervision.', 'උසස් පෙළ ඉංජිනේරු තාක්ෂණවේදය • සැබෑ උපකරණ භාවිතයේදී ගුරු අධීක්ෂණය අවශ්‍යයි.')}
      <a href="et/LICENSE.txt" target="_blank" rel="noopener">Godot</a> · <a href="et/COPYRIGHT.txt" target="_blank" rel="noopener">Licences</a></footer>
  </section>`;
  const launchers = document.createElement('div');
  launchers.className = 'cyLaunchers';
  launchers.setAttribute('role', 'group');
  launchers.setAttribute('aria-label', t('Workshop games', 'වැඩමුළු ක්‍රීඩා'));
  const deck = find('.etDeck'),
    menu = find('.etMenu');
  const scene = island(find('.etScene'), t, still, {
    visit: openDistrict,
    start: () => {
      if (!m && zone >= 0) begin(inZone(zone)[0]);
    },
    adjust: (delta) => {
      if (stage === 1 && m) adjust(Math.min(a.values.length - 1, Math.max(0, position + delta)));
    },
  });
  function stats() {
    const total = missions.reduce((v, x) => v + points(x), 0);
    find('.etStats').innerHTML =
      `<span>${missions.filter((x) => points(x) === 100).length} / 86 ${t('complete', 'සම්පූර්ණයි')}</span><progress value="${total}" max="8600"></progress><b>★ ${total.toLocaleString('en')} XP</b>${storage() ? '' : '<span>Session only</span>'}`;
  }
  function score(n) {
    const earned = award(learner, m, n);
    if (earned) persist();
    stats();
    tone(2);
    return earned;
  }
  function reset() {
    m = a = null;
    stage = cursor = position = 0;
    deck.scrollTop = 0;
  }
  function lift() {
    deck.scrollTop = 0;
    if (matchMedia('(max-width: 850px)').matches)
      find(stage === 1 || !m ? '.etScene' : '.etPanel').scrollIntoView({ block: 'start' });
    else if (find('.etScene').getBoundingClientRect().top < 68)
      find('.etScene').scrollIntoView({ block: 'start' });
  }
  function view() {
    const caption =
      zone < 0
        ? t('Choose a building', 'ගොඩනැගිල්ලක් තෝරන්න')
        : stage === 1
          ? `${a.output}  ·  ${a.read(a.values[position])}`
          : district(zone);
    scene.update(zone, m && stage === 1 ? a : null, position, caption);
  }
  function home() {
    reset();
    zone = -1;
    menu.innerHTML = `<h2>${t('Campus map', 'පරිශ්‍ර සිතියම')}</h2>
      <p>${filter === 'games' ? t('12 workshops · Open Day Challenge', 'වැඩමුළු 12 · විවෘත දින අභියෝගය') : t('12 districts · 66 practicals · 12 skills · 8 exam stations', 'අංශ 12 • ක්‍රියාකාරකම් 66 • අමතර පුහුණු 12 • විභාග 8')}</p>
      <div class="etFilters">${[
        ['games', t('Workshops', 'වැඩමුළු')],
        ['all', t('Districts', 'අංශ')],
        ['skill', t('Skills', 'පුහුණුව')],
        ['exam', t('Mock exam', 'විභාගය')],
      ]
        .map(
          ([id, name]) => `<button data-filter="${id}" aria-pressed="${filter === id}">${name}</button>`,
        )
        .join('')}</div>`;
    if (filter === 'games') {
      deck.replaceChildren(launchers);
    } else if (filter === 'all') {
      deck.innerHTML = districts
        .map((d, i) => {
          const items = inZone(i),
            count = items.filter((x) => points(x) === 100).length;
          return `<button class="etRow" data-zone="${i}"><i>${pad(i + 1)}</i><b>${district(i)}</b><small>${count}/${items.length}</small><span>›</span></button>`;
        })
        .join('');
    } else list(missions.filter((x) => x.kind === filter));
    view();
    stats();
  }
  function list(items) {
    deck.innerHTML = items
      .map(
        (
          x,
        ) => `<button class="etRow" data-mission="${x.id}"><i>${x.kind === 'core' ? x.grade : x.code}</i>
      <span><small>${modeName[x.kind]} ${x.code}</small><b>${safe(label(x))}</b></span>
      <small>${points(x) === 100 ? '✓' : points(x) + ' XP'}</small><span>›</span></button>`,
      )
      .join('');
  }
  function openDistrict(i) {
    visit(i);
    sites[i]?.open();
  }
  function visit(i) {
    reset();
    zone = i;
    filter = 'all';
    const items = inZone(i);
    menu.innerHTML = `<button class="etBack" data-home>← ${t('Campus map', 'සිතියම')}</button>
      <h2>${district(i)}</h2><p>${items.length} ${t('stations', 'ක්‍රියාකාරකම්')} · ${items.reduce((n, x) => n + points(x), 0)} / ${items.length * 100} XP</p>`;
    list(items);
    view();
    lift();
  }
  function begin(item, replay = false) {
    reset();
    m = item;
    zone = item.zone;
    a = instrument(item.id);
    order = shuffled([0, 1, 2, 3], true);
    position = a.start;
    stage = replay ? 0 : ({ 30: 1, 70: 2 }[points(m)] ?? 0);
    render();
  }
  function render() {
    menu.innerHTML = `<button class="etBack" data-list>← ${district(zone)}</button>
      <h2>${safe(label(m))}</h2><p>${modeName[m.kind]} ${m.code} · ${t('Handbook p.', 'පිටුව')} ${m.page} · ${points(m)} / 100 XP</p>
      <button class="etDemo" data-demo>▶ ${t('Watch demo', 'ආදර්ශනය බලන්න')}</button>
      <button class="etDemo" data-mcq="${m.id}">${t('5 MCQs', 'බහුවරණ ප්‍රශ්න 5ක්')} →</button>
      <div class="etSteps">${[t('Plan', 'සැලැස්ම'), t('Test', 'පරීක්ෂාව'), t('Predict', 'අනුමානය')].map((s, i) => `<span class="${i <= stage ? 'lit' : ''}">${i < stage ? '✓' : i + 1} ${s}</span>`).join('')}</div>`;
    let content;
    if (stage === 0) {
      content = `<h3>${t('Put the method in order', 'ක්‍රමය අනුපිළිවෙළට සකසන්න')} <small>30 XP</small></h3>
       ${m.kit ? `<details><summary>${t('Equipment & safety', 'උපකරණ හා ආරක්ෂාව')}</summary>${safe(m.kit)}</details>` : ''}
       <p>${t('Select the first step, then the next. Simulation only.', 'පළමු පියවරෙන් පටන් ගන්න. මෙය අනුකරණයක් පමණි.')}</p>
       <div class="etOrder">${order.map((i) => `<button data-step="${i}"><i>○</i><span lang="en">${safe(m.steps[i])}</span></button>`).join('')}</div>`;
    } else if (stage === 1) {
      content = `<h3>${t('Reach the target', 'ඉලක්කය සපුරන්න')} <small>40 XP</small></h3>
        <p lang="en">${safe(a.rule)}</p><div class="etBench">
        <div><span>${a.output}</span><small>${t('Target', 'ඉලක්කය')} <b>${a.target}</b></small></div>
        <output class="etValue"></output><div class="etMeter"><i></i></div>
        <label for="etDial">${a.input}<output class="etInput"></output></label>
        <div class="etControls"><button data-inc="-1" aria-label="Decrease">−</button>
        <input id="etDial" type="range" min="0" max="${a.values.length - 1}" value="${position}">
        <button data-inc="1" aria-label="Increase">+</button></div></div>
        <button class="etMain" data-measure>${t('Record reading', 'පාඨාංකය සටහන් කරන්න')}</button>`;
    } else if (stage === 2) {
      content = `<h3>${t('Predict a new reading', 'නව පාඨාංකයක් අනුමාන කරන්න')} <small>30 XP</small></h3>
        <p>${a.input} = <b>${a.probe}</b></p><h3>${a.output} = ?</h3>
        <div class="etAnswers">${shuffled(a.answers)
          .map((y) => `<button data-answer="${y}">${y}</button>`)
          .join('')}</div>`;
    } else {
      content = `<div class="etWin"><b>★ 100 / 100 XP</b><h3>${t('Station complete', 'ක්‍රියාකාරකම සම්පූර්ණයි')}</h3>
        <p>${a.input} = ${a.probe} → ${a.output} = ${a.correct}</p><p>${safe(a.rule)}</p>
        <p>${safe(m.why || m.steps[3])}</p></div>
        <button class="etMain" data-next>${t('Next station', 'ඊළඟ ක්‍රියාකාරකම')} →</button>
        <button class="etBack" data-replay>↻ ${t('Practise again', 'නැවත පුහුණු වන්න')}</button>`;
    }
    deck.innerHTML = `<div class="etTask">${content}<div role="status" aria-atomic="true" class="etMessage"></div></div>`;
    if (stage === 1) {
      find('#etDial').oninput = (e) => adjust(Number(e.target.value));
      adjust(position);
    } else view();
    lift();
  }
  function adjust(n) {
    if (n < 0 || n >= a.values.length) return;
    position = n;
    const x = a.values[n],
      y = a.read(x);
    const series = a.values.map(a.read),
      lo = Math.min(...series),
      hi = Math.max(...series);
    find('#etDial').value = n;
    find('#etDial').setAttribute('aria-valuetext', String(x));
    find('.etValue').textContent = y;
    find('.etInput').textContent = x;
    find('.etMeter i').style.width = ((y - lo) * 100) / (hi - lo) + '%';
    find('.etMeter').style.setProperty('--goal', ((a.target - lo) * 100) / (hi - lo) + '%');
    find('.etBench').classList.toggle('matched', y === a.target);
    view();
  }
  function next() {
    const batch = filter === 'all' ? inZone(zone) : missions.filter((x) => x.kind === filter);
    const i = batch.indexOf(m);
    if (i + 1 < batch.length) begin(batch[i + 1]);
    else {
      home();
      find('.et').scrollIntoView({ block: 'start' });
    }
  }
  function explain(feedback, correct) {
    showCorrection(find('.etMessage'), feedback, t, correct);
  }
  find('.etPanel').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if ('filter' in d) {
      filter = d.filter;
      home();
      menu.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    } else if ('home' in d) {
      home();
      find('.et').scrollIntoView({ block: 'start' });
    } else if ('zone' in d) openDistrict(+d.zone);
    else if ('mcq' in d) quiz.open(+d.mcq);
    else if ('demo' in d) sites[zone].demonstrate(m.id);
    else if ('mission' in d) begin(missions[+d.mission]);
    else if ('list' in d) filter === 'all' ? visit(zone) : home();
    else if ('step' in d) {
      if (+d.step !== cursor) {
        b.classList.add('miss');
        explain(planCorrection(m, cursor, +d.step, t), find('[data-step="' + cursor + '"]'));
        return;
      }
      b.disabled = true;
      b.classList.remove('etCorrectChoice');
      for (const option of deck.querySelectorAll('.miss')) option.classList.remove('miss');
      b.querySelector('i').textContent = ++cursor;
      find('.etOrder').insertBefore(b, find('.etOrder button:not(:disabled)'));
      find('.etMessage').textContent = cursor + ' / 4';
      if (cursor === 4) {
        score(30);
        stage = 1;
        render();
      }
    } else if ('inc' in d) adjust(position + Number(d.inc));
    else if ('measure' in d) {
      if (a.read(a.values[position]) !== a.target)
        return explain(instrumentCorrection(a, position, null, t));
      score(70);
      stage = 2;
      render();
    } else if ('answer' in d) {
      if (+d.answer !== a.correct) {
        b.disabled = true;
        b.classList.add('miss');
        return explain(
          instrumentCorrection(a, position, +d.answer, t),
          find('[data-answer="' + a.correct + '"]'),
        );
      }
      score(100);
      stage = 3;
      render();
    } else if ('replay' in d) begin(m, true);
    else if ('next' in d) next();
  };
  const tour = guide(t, si);
  find('[data-tour]').onclick = () => {
    const root = find('.et');
    if (zone >= 0) return tour.run(root, stationTour(t, m ? stage : null));
    const previous = filter;
    const scroll = deck.scrollTop;
    if (filter !== 'games') {
      filter = 'games';
      home();
    }
    const construction = sites[0];
    tour.run(root, campusTour(t), {
      screen: construction.preview,
      last: t('Try it →', 'අරඹන්න →'),
      finish(done) {
        if (!done) construction.preview();
        if (filter !== previous) {
          filter = previous;
          home();
        }
        deck.scrollTop = scroll;
        if (done) construction.focusTask();
      },
    });
  };
  const quiz = practicalQuiz(find('.et'), {
    learner, t, persist, storage, safe,
    model: (station) => sites[station.zone].mcqModel(station.id),
    practice(station) {
      filter = 'all';
      begin(station);
    },
  });
  find('[data-quiz-list]').onclick = () => quiz.list(Math.max(zone, 0));
  const sites = ['construction', 'automobile', 'dc', 'ac', 'installation', 'manufacturing', 'machines', 'analogue', 'digital', 'fluid', 'survey', 'water', 'challenge'].map((slug, index) =>
    yard(find('.et'), {
      launchers,
      quiz,
      tour,
      slug,
      zone: index,
      learner,
      t,
      persist,
      still,
      storage,
      tone,
      onOpen() {
        scene.stop();
      },
      practice(item) {
        filter = 'all';
        begin(missions[item.id]);
      },
    }),
  );
  home();
  const motorSite = sites.find(site => site.slug === 'dc');
  const motorButton = document.createElement('button');
  motorButton.className = 'mtLaunch';
  motorButton.textContent = t('3D motor workbench', '3D මෝටර් වැඩපොළ') + ' ↗';
  motorButton.onclick = () => motorSite.workbench('motor');
  const ohmsButton = document.createElement('button');
  ohmsButton.className = 'mtLaunch';
  ohmsButton.textContent = t('3D ohmmeter', '3D ඕම් මීටරය') + ' ↗';
  ohmsButton.onclick = () => motorSite.workbench('ohms');
  const ledButton = document.createElement('button');
  ledButton.className = 'mtLaunch';
  ledButton.textContent = t('3D LED circuit', '3D LED පරිපථය') + ' ↗';
  ledButton.onclick = () => motorSite.workbench('led');
  find('.etQuizLinks').prepend(motorButton,ohmsButton,ledButton);
  const play = new URLSearchParams(location.search).get('play');
  if (['motor','ohms','led'].includes(play)) motorSite.workbench(play);
  if (play === 'mcq') quiz.list();
  sites.find((site) => site.slug === play)?.open();
  return () => {
    quiz.dispose();
    tour.dispose();
    sites.forEach((site) => site.dispose());
    scene.dispose();
  };
}
