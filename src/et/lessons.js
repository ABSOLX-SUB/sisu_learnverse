import { circuits, circuitDrawing } from './dc-lessons.js';
import { acLessons, lessonDisplay, sweep } from './ac-lessons.js';
import { installationLessons, installationDrawing } from './installation-lessons.js';
import { manufacturingLessons } from './manufacturing-lessons.js';
import { digitalLessons } from './digital-lessons.js';
import { fluidLessons } from './fluid-lessons.js';
import { surveyLessons } from './survey-lessons.js';
import { surveyPanel } from './survey-display.js';
import { fluidPanel } from './fluid-display.js';
import { digitalPanel } from './digital-display.js';
import { analogueLessons } from './analogue-lessons.js';
import { analoguePanel } from './analogue-display.js';
import { machineLessons } from './machines-lessons.js';
import { foundations, check } from './theory.js';
import { diagram, position, turn } from './theory-art.js';
import { example } from './examples.js';
import { drawer } from './projection.js';
import { coach } from './tutor.js';
import './lessons.css';

export function reader(
  host,
  { slug, item, model, t, learner, si, still, review, overview, close, start },
) {
  const dc = slug === 'dc';
  const ac = slug === 'ac';
  const installation = slug === 'installation';
  const pages =
    slug === 'survey'
      ? surveyLessons(t)
      : slug === 'fluid'
        ? fluidLessons(t)
        : slug === 'digital'
          ? digitalLessons(t)
          : slug === 'analogue'
            ? analogueLessons(t)
            : slug === 'machines'
              ? machineLessons(t)
              : slug === 'manufacturing'
                ? manufacturingLessons(t)
                : installation
                  ? installationLessons(t)
                  : ac
                    ? acLessons(t)
                    : dc
                      ? circuits(t)
                      : foundations(slug === 'automobile', t);
  const concept = t(
    item.why ||
      'A bill of quantities lists the amounts of work or materials in a project. Work out the gross area first, then remove the openings.',
    item.theorySi,
  );
  const job = {
    kind: 'job',
    title: t(item.title, item.si),
    views: [t('Before', 'පෙර'), t('After', 'පසු')].map((label) => ({
      label,
      body: concept,
      example: item.example ? t(...item.example.split(' / ')) : example(item, t),
    })),
  };
  // In the exam, show the staff instead of a completed field book.
  if (slug === 'survey' && item.kind === 'exam') {
    job.views[1].label = t('Staff', 'යෂ්ටිය');
    job.views[1].pose = [item.id, 1, [], 1.1];
  }
  if (overview) pages.push(job);
  else pages.unshift(job);
  const el = document.createElement('section');
  el.className = 'cyMain thReader';
  host.append(el);
  const find = (s) => el.querySelector(s);
  const title = t('Lesson', 'පාඩම');
  const back = review ? t('Back to practical', 'යළි පුහුණුවට') : t('Jobs', 'වැඩ ලැයිස්තුව');
  const go = review ? t('Resume practical', 'පුහුණුවට යමු') : t('Start practical', 'පුහුණුව අරඹන්න');
  el.innerHTML = `<div class="cyWork"><div class="cyTools"><button data-back>← ${back}</button>
 <select aria-label="${t('Choose lesson', 'පාඩම තෝරන්න')}">${pages.map((p, i) => `<option value="${i}">${i + 1}. ${p.title}</option>`).join('')}</select></div>
 <div class="thVisual"></div><div class="thControls"></div></div>
 <div class="cyDesk"><div class="cyTask"><div class="cyEyebrow"></div><h2 tabindex="-1"></h2>
 <p class="thExplanation"></p><div class="thExample"><b>${t('Example', 'උදාහරණය')}</b><p></p></div>
 <div class="thQuiz"></div><div class="thNav"><button data-prev aria-label="${t('Previous lesson', 'පෙර පාඩම')}">←</button><button data-next></button><button data-go>${go} →</button></div>
 </div><div class="etCoach"></div></div>`;
  let n = 0,
    page,
    selected,
    angle,
    frame,
    last;
  const teacher = coach(find('.etCoach'), learner, si, still, () => {
    const v = page.views[selected];
    return {
      repair: {
        description: [page.title, v.label, v.body].join(' · '),
        why: (page.quiz ?? check(page.kind, t))?.[1] ?? v.example,
        hint: (page.quiz ?? check(page.kind, t))?.[0] ?? v.body,
      },
    };
  });
  const visual = find('.thVisual'),
    controls = find('.thControls');
  const display =
    slug === 'survey'
      ? surveyPanel
      : slug === 'fluid'
        ? fluidPanel
        : slug === 'digital'
          ? digitalPanel
          : slug === 'analogue'
            ? analoguePanel
            : null;
  const meter = display ? document.createElement('div') : null;
  if (meter) {
    meter.className = 'emPanel';
    visual.after(meter);
  }
  const reduced = still() || matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.classList.toggle('thStill', reduced);
  function stop() {
    cancelAnimationFrame(frame);
    frame = last = null;
    if (find('[data-play]')) find('[data-play]').textContent = '▶ ' + t('Play', 'ධාවනය');
  }
  function tick(now) {
    if (last != null) angle = (angle + Math.min(80, now - last) * 0.055) % 720;
    last = now;
    scrub(angle);
    frame = requestAnimationFrame(tick);
  }
  function scrub(deg) {
    angle = deg;
    if (page.kind === 'phase') {
      const ms = deg / 360;
      sweep(visual, page.views[selected].state, ms);
      find('input[type=range]').value = ms.toFixed(2);
      find('output').textContent = ms.toFixed(2) + ' ms';
      return;
    }
    const { stage } = position(angle);
    if (stage !== selected) describe(stage);
    turn(visual, angle);
    find('input[type=range]').value = Math.round(angle);
    find('output').textContent = Math.round(angle) + '°';
  }
  function describe(i) {
    if (selected !== undefined && !frame) teacher.clear();
    selected = i;
    const v = page.views[i];
    find('.thExplanation').textContent = v.body;
    find('.thExample p').textContent = v.example;
    controls.querySelectorAll('[data-view]').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  }
  function choose(i) {
    stop();
    describe(i);
    const pose = page.views[i].pose;
    if (page.kind === 'job' || pose) {
      visual.innerHTML = '<canvas width="1008" height="768"></canvas>';
      if (pose) {
        if (meter) meter.innerHTML = display(pose[0], pose[1], pose[3], pose[2], t);
        return drawer(find('canvas'))(model(...pose));
      }
      const a = item.actions[0];
      // For lighting jobs compare the first switch action with its starting state.
      const stage =
        i && !a.labels ? (slug === 'digital' && item.id === 83 ? 1 : item.actions.length) : 0;
      const value = i ? (a.labels ? a.target : 0) : (a.start ?? a.min ?? 0);
      if (meter) meter.innerHTML = display(item.id, stage, value, [], t);
      drawer(find('canvas'))(model(item.id, stage, [], value));
    } else {
      const drawing = installation
        ? installationDrawing(page.kind, i, t)
        : ac
          ? lessonDisplay(page.views[i], t)
          : dc
            ? circuitDrawing(page.kind, i)
            : diagram(page.kind, i, t);
      visual.innerHTML = `<svg viewBox="0 0 640 414" aria-hidden="true">${drawing}</svg>`;
      if (page.kind === 'cycle') scrub(90 + i * 180);
      if (page.kind === 'phase') scrub(90);
      if (page.kind === 'ignition') turn(visual, 358);
    }
  }
  function show(index) {
    stop();
    n = index;
    page = pages[n];
    const quiz = page.quiz ?? check(page.kind, t);
    find('.thQuiz').innerHTML = quiz
      ? `<details><summary>${quiz[0]}</summary><p>${quiz[1]}</p></details>`
      : '';
    if (quiz) find('summary').onclick = stop;
    find('select').value = n;
    find('.cyEyebrow').textContent = `${title} ${n + 1} / ${pages.length}`;
    find('h2').textContent = page.title;
    find('[data-prev]').disabled = !n;
    find('[data-next]').hidden = n === pages.length - 1;
    find('[data-next]').textContent = t('Next lesson', 'ඊළඟ පාඩම') + ' →';
    find('[data-go]').classList.toggle(
      'thPrimary',
      n === pages.length - 1 || review || page.kind === 'job',
    );
    visual.classList.toggle('thBench', page.kind === 'job' || Boolean(page.views[0].pose));
    controls.innerHTML =
      `<div class="thViews">${page.views.map((v, i) => `<button data-view="${i}">${v.label}</button>`).join('')}</div>` +
      (page.kind === 'phase'
        ? `<div class="thCycle"><button data-play></button><input aria-label="${t('Time in milliseconds', 'කාලය මිලිතත්පරවලින්')}" type="range" min="0" max="2" step="0.01"><output></output></div>`
        : page.kind === 'cycle'
          ? `<div class="thCycle"><button data-play></button><input aria-label="${t('Crank angle', 'දඟර කෝණය')}" type="range" min="0" max="720" step="1"><output></output></div>`
          : '');
    if (['drive', 'types', 'motor', 'loop', 'rooms', 'stairs'].includes(page.kind)) {
      controls
        .querySelector('.thViews')
        .insertAdjacentHTML(
          'beforeend',
          `<button data-motion aria-pressed="${!el.classList.contains('thStill')}">${t('Motion', 'චලනය')}</button>`,
        );
    }
    choose(0);
    host.scrollTop = 0;
    find('h2').focus({ preventScroll: true });
    if (page.kind === 'cycle' || page.kind === 'phase') {
      find('[type=range]').oninput = (e) => {
        stop();
        scrub(+e.target.value * (page.kind === 'phase' ? 360 : 1));
      };
    }
  }
  find('select').onchange = (e) => show(+e.target.value);
  el.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if ('go' in d) start();
    else if ('back' in d) close();
    else if ('view' in d) choose(+d.view);
    else if ('next' in d) show(n + 1);
    else if ('prev' in d) show(n - 1);
    else if ('motion' in d) {
      const paused = el.classList.toggle('thStill');
      b.setAttribute('aria-pressed', String(!paused));
    } else if ('play' in d) {
      if (frame) stop();
      else {
        b.textContent = 'Ⅱ ' + t('Pause', 'නවතන්න');
        teacher.clear();
        frame = requestAnimationFrame(tick);
      }
    }
  };
  // Pause the changing explanation while a student talks to the teacher.
  find('.etCoach').addEventListener('focusin', stop);
  find('.etCoach').addEventListener('click', stop);
  show(0);
  return () => {
    stop();
    teacher.dispose();
    el.remove();
  };
}
