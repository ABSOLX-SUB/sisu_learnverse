import { circuits, circuitDrawing } from './dc-lessons.js';
import { acLessons, lessonDisplay, sweep } from './ac-lessons.js';
import { installationLessons, installationDrawing } from './installation-lessons.js';
import { manufacturingLessons } from './manufacturing-lessons.js';
import { digitalLessons } from './digital-lessons.js';
import { fluidLessons } from './fluid-lessons.js';
import { waterLessons } from './water-lessons.js';
import { waterPanel } from './water-display.js';
import { surveyLessons } from './survey-lessons.js';
import { surveyPanel } from './survey-display.js';
import { fluidPanel } from './fluid-display.js';
import { digitalPanel } from './digital-display.js';
import { analogueLessons } from './analogue-lessons.js';
import { analoguePanel } from './analogue-display.js';
import { machineLessons } from './machines-lessons.js';
import { foundations, check } from './theory.js';
import { animateLesson, views } from './demonstrations.js';
import { previewSteps, previewPose, moment } from './preview-steps.js';
import { machinePanel } from './machines-display.js';
import { diagram, turn } from './theory-art.js';
import { example } from './examples.js';
import { drawer } from './projection.js';
import './lessons.css';

export function reader(
  host,
  { slug, item, model, t, still, preview, review, overview, close, start },
) {
  const dc = slug === 'dc';
  const ac = slug === 'ac';
  const installation = slug === 'installation';
  const lessons = {
    water: waterLessons,
    survey: surveyLessons,
    fluid: fluidLessons,
    digital: digitalLessons,
    analogue: analogueLessons,
    machines: machineLessons,
    manufacturing: manufacturingLessons,
    installation: installationLessons,
    ac: acLessons,
    dc: circuits,
  }[slug];
  const pages = lessons ? lessons(t) : foundations(slug === 'automobile', t);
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
  if (slug === 'water' && item.kind === 'exam') {
    job.views[1].label = t('Dry fit', 'වියළි සවිකිරීම');
    job.views[1].pose = [item.id, 5, [], 7];
  }
  job.views.splice(1, 0, ...previewSteps(item, t));
  if (overview) pages.push(job);
  else pages.unshift(job);
  const el = document.createElement('section');
  el.className = 'cyMain thReader';
  host.append(el);
  const find = (s) => el.querySelector(s);
  const title = t('Lesson', 'පාඩම');
  const back = review ? t('Back to practical', 'යළි පුහුණුවට') : t('Jobs', 'වැඩ ලැයිස්තුව');
  const go = review
    ? t('Resume practical', 'පුහුණුවට යමු')
    : t('Start practical', 'පුහුණුව අරඹන්න');
  el.innerHTML = `<div class="cyWork"><div class="cyTools"><button data-back>← ${back}</button>
 <select aria-label="${t('Choose lesson', 'පාඩම තෝරන්න')}">${pages.map((p, i) => `<option value="${i}">${i + 1}. ${p.title}</option>`).join('')}</select></div>
 <div class="thVisual"></div>
 <div class="thTimeline"><button data-play></button><input type="range" min="0" step="1" aria-label="${t('Demonstration progress', 'ආදර්ශනයේ ප්‍රගතිය')}"><output aria-live="off"></output><button data-mode hidden></button></div>
 <div class="thControls"></div></div>
 <div class="cyTask"><div class="cyEyebrow"></div><h2 tabindex="-1"></h2>
 <p class="thExplanation"></p><div class="thExample"><b>${t('Example', 'උදාහරණය')}</b><p></p></div>
 <div class="thQuiz"></div><div class="thNav"><button data-prev aria-label="${t('Previous lesson', 'පෙර පාඩම')}">←</button><button data-next></button><button data-go>${go} →</button></div>
 <button class="etMcq" data-mcq="${item.id}">${t('5 practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න 5ක්')} →</button>
 </div>`;

  let n = 0,
    page,
    selected,
    frame,
    last,
    elapsed = 0,
    modelMode = false,
    animate,
    animations = [];
  const visual = find('.thVisual'),
    controls = find('.thControls');
  const display = {
    water: waterPanel,
    survey: surveyPanel,
    fluid: fluidPanel,
    digital: digitalPanel,
    analogue: analoguePanel,
    machines: machinePanel,
  }[slug];
  const meter = document.createElement('div');
  meter.className = 'emPanel';
  visual.after(meter);
  let autoPlay = !(still() || matchMedia('(prefers-reduced-motion: reduce)').matches || preview);
  const play = find('[data-play]'),
    slider = find('.thTimeline input'),
    counter = find('.thTimeline output'),
    mode = find('[data-mode]');
  function stop() {
    cancelAnimationFrame(frame);
    last = frame = null;
    play.textContent = elapsed >= 1 ? '↻ ' + t('Replay', 'යළි බලන්න') : '▶ ' + t('Play', 'ධාවනය');
  }
  function run() {
    if (elapsed >= 1) seek(0);
    play.textContent = 'Ⅱ ' + t('Pause', 'නවතන්න');
    frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    const delta = last == null ? 0 : Math.min(now - last, 100);
    last = now;
    seek(elapsed + delta / (page.views.length * (page.kind === 'cycle' ? 3300 : 5300)));
    if (elapsed < 1) frame = requestAnimationFrame(tick);
    else stop();
  }
  function draw(i) {
    selected = i;
    const v = page.views[i];
    find('.thExplanation').textContent = v.body;
    find('.thExample b').textContent = v.answer
      ? t('Result', 'ප්‍රතිඵලය') + ' · ' + v.answer
      : t('Example', 'උදාහරණය');
    find('.thExample p').textContent = v.example;
    controls
      .querySelectorAll('[data-view]')
      .forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    function captureAnimations() {
      animations = [visual, meter].flatMap((node) => node.getAnimations?.({ subtree: true }) ?? []);
      animations.forEach((a) => a.pause());
    }
    const cutaway = views[page.kind] && !modelMode;
    const bench = !cutaway && (page.kind === 'job' || v.pose);
    visual.classList.toggle('thBench', Boolean(bench));
    meter.replaceChildren();
    animate = null;
    if (cutaway) animate = animateLesson(visual, page.kind, i, t, v);
    else if (bench) {
      const a = item.actions[0];
      const stage =
        i && !a.labels ? (slug === 'digital' && item.id === 83 ? 1 : item.actions.length) : 0;
      const value = i ? (a.labels ? a.target : 0) : (a.start ?? a.min ?? 0);
      const pose = v.pose ?? [item.id, stage, [], value];
      visual.innerHTML = '<canvas width="1008" height="768"></canvas>';

      const paint = drawer(visual.querySelector('canvas'));
      let previous;
      const update = (state) => {
        const [id, step, parts, reading] = state;
        if (previous && previous[3] === reading && previous[2].length === parts.length) return;
        previous = state;
        if (display) meter.innerHTML = display(id, step, reading, parts, t, false);
        paint(model(...state));
        if (display && v.action) captureAnimations();
        if (v.action) {
          const a = v.action;
          const status =
            a.kind === 'dial'
              ? reading + ' ' + a.unit
              : a.kind === 'place'
                ? parts.length + ' / ' + a.count
                : '';
          if (status) visual.querySelector('.thReading').textContent = status;
        }
      };
      if (v.action) {
        if (['dial', 'place'].includes(v.action.kind))
          visual.insertAdjacentHTML('beforeend', '<span class="thReading"></span>');
        animate = (p) => update(previewPose(v, p));
      } else update(pose);
    } else {
      const drawing = installation
        ? installationDrawing(page.kind, i, t)
        : ac
          ? lessonDisplay(v, t)
          : dc
            ? circuitDrawing(page.kind, i)
            : diagram(page.kind, i, t);
      visual.innerHTML = `<svg viewBox="0 0 640 414" aria-hidden="true">${drawing}</svg>`;
      if (page.kind === 'scope' || page.kind === 'phase')
        animate = (p) => sweep(visual, v.state, p * 2);
      if (page.kind === 'cycle') animate = (p) => turn(visual, (i + p) * 180);
      if (page.kind === 'ignition') animate = (p) => turn(visual, 235 + 250 * p);
      if (page.kind === 'building') {
        const arrows = visual.querySelectorAll('[data-load]');
        animate = (p) =>
          arrows.forEach((a) =>
            a.setAttribute('transform', `translate(0 ${14 * Math.sin(4 * Math.PI * p)})`),
          );
      }
    }
    // Lock the moving wires and rotating parts to the same clock as the slider.
    captureAnimations();
  }
  function seek(progress) {
    elapsed = Math.min(1, progress);
    const { index, fraction } = moment(elapsed, page.views.length);
    if (index !== selected) draw(index);
    animate?.(fraction);
    animations.forEach((a) => (a.currentTime = fraction * 5300));
    slider.value = Math.round(elapsed * slider.max);
    const count =
      page.kind === 'job'
        ? page.views[index].action
          ? index + ' / ' + item.actions.length
          : page.views[index].label
        : index + 1 + ' / ' + page.views.length;
    const value =
      page.kind === 'cycle'
        ? Math.round(elapsed * 720) + '°'
        : ['scope', 'phase'].includes(page.kind)
          ? (2 * fraction).toFixed(2) + ' ms'
          : count;
    if (counter.textContent !== value) counter.textContent = value;
    slider.setAttribute('aria-valuetext', page.views[index].label + ' · ' + value);
  }
  function show(index) {
    stop();
    n = index;
    page = pages[n];
    selected = undefined;
    modelMode = false;
    mode.hidden = !views[page.kind];
    mode.textContent = t('3D model', '3D ආකෘතිය');
    const quiz = page.quiz ?? check(page.kind, t);
    find('.thQuiz').innerHTML = quiz
      ? `<details><summary>${quiz[0]}</summary><p>${quiz[1]}</p></details>`
      : '';
    if (quiz) find('.thQuiz summary').onclick = stop;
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
    controls.innerHTML = `<div class="thViews ${page.kind === 'job' ? 'thSequence' : ''}">${page.views.map((v, i) => `<button data-view="${i}">${v.label}</button>`).join('')}</div>`;
    slider.max = page.kind === 'cycle' ? 720 : page.views.length * 200;
    seek(0);
    stop();
    if (autoPlay) run();
    host.scrollTop = 0;
    find('h2').focus({ preventScroll: true });
  }
  slider.oninput = () => {
    autoPlay = false;
    seek(+slider.value / +slider.max);
    stop();
  };
  find('select').onchange = (e) => show(+e.target.value);
  el.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if ('go' in d) start();
    else if ('back' in d) close();
    else if ('view' in d) {
      const offset = frame ? 0.001 : ['ignition', 'cycle'].includes(page.kind) ? 0.5 : 0.68;
      seek((+d.view + offset) / page.views.length);
      if (!frame) stop();
    } else if ('next' in d) show(n + 1);
    else if ('prev' in d) show(n - 1);
    else if ('mode' in d) {
      modelMode = !modelMode;
      mode.textContent = modelMode ? t('Diagram', 'සටහන') : t('3D model', '3D ආකෘතිය');
      selected = undefined;
      seek(elapsed);
    } else if ('play' in d) {
      autoPlay = !frame;
      if (frame) stop();
      else run();
    }
  };
  show(0);
  const dismiss = () => {
    stop();
    el.remove();
  };
  dismiss.pause = stop;
  return dismiss;
}
