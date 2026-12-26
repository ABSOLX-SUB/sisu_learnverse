import { gardenModel } from './garden-model.js';
import { gardenCourse } from './garden-course.js';
import { gardenView } from './garden-view.js';
import { smartCourse } from './smart-course.js';
import { smartModel } from './smart-model.js';
import { smartView } from './smart-view.js';
import { farmCourse } from './farm-course.js';
import { farmModel } from './farm-model.js';
import { farmView } from './farm-view.js';
import { pumpCourse } from './pump-course.js';
import { pumpModel } from './pump-model.js';
import { pumpView } from './pump-view.js';
import { cropCourse } from './crop-course.js';
import { cropModel } from './crop-model.js';
import { cropView } from './crop-view.js';
import { foodCourse } from './food-course.js';
import { foodModel } from './food-model.js';
import { foodView } from './food-view.js';
import { poultryCourse } from './poultry-course.js';
import { poultryModel } from './poultry-model.js';
import { poultryView } from './poultry-view.js';
import { aquaCourse } from './aqua-course.js';
import { aquaModel } from './aqua-model.js';
import { aquaView } from './aqua-view.js';
import { plantCourse } from './plant-course.js';
import { plantModel } from './plant-model.js';
import { plantView } from './plant-view.js';
import { fieldCourse, plots, chips } from './soil-course.js';
import { fieldModel } from './soil-model.js';
import { drawer } from '../et/projection.js';
import { shuffled } from '../et/course.js';
import { showCorrection } from '../et/feedback.js';
import { waterCourse } from './water-course.js';
import { waterModel } from './water-model.js';
import { waterView, observationGrid } from './water-view.js';
import './water.css';
import './soil.css';
import './survey.css';
import { surveyCourse } from './survey-course.js';
import { surveyModel } from './survey-model.js';
import { surveyView, fieldNotes } from './survey-view.js';

const labs = {
  12: { course: gardenCourse, model: gardenModel, view: gardenView },
  11: { course: smartCourse, model: smartModel, view: smartView },
  10: { course: farmCourse, model: farmModel, view: farmView },
  9: { course: pumpCourse, model: pumpModel, view: pumpView },
  8: { course: cropCourse, model: cropModel, view: cropView },
  7: { course: foodCourse, model: foodModel, view: foodView },
  6: { course: poultryCourse, model: poultryModel, view: poultryView },
  5: { course: aquaCourse, model: aquaModel, view: aquaView },
  1: { course: fieldCourse, model: fieldModel },
  2: {
    course: surveyCourse,
    model: surveyModel,
    view: (id, n, v, t, course, p) => surveyView(id, n, v, t, p),
  },
  3: { course: waterCourse, model: waterModel, view: waterView },
  4: { course: plantCourse, model: plantModel, view: plantView },
};
export function fieldLab(
  modal,
  {
    workshopJobs,
    job,
    t,
    tr,
    still,
    quizButton,
    award,
    rate,
    guide,
    customLab,
    diagramButton = '',
  },
) {
  const id = job?.id ?? 0,
    zone = job?.zone ?? 1,
    survey = zone === 2,
    water = zone === 3,
    lab = customLab ?? labs[zone],
    hasStrip = !!lab.view,
    course = lab.course(t)[id];
  const gridStep = course.steps.findIndex((q) => q.tools);
  const grid = course.steps[gridStep];
  const notes = () => (grid ? observationGrid(t, grid, null, null, true) : '');
  const main = modal.querySelector('.cyMain');
  const steps = [...course.steps];
  if (job)
    steps.push({
      prompt: tr(job.check.prompt),
      choices: job.check.options.map(tr),
      answer: 0,
      why: tr(job.check.reason),
      check: true,
    });
  const $ = (s) => main.querySelector(s);
  const bar = modal.querySelector('.cyScore');
  const back = t('Workshop', 'වැඩමුළුව');
  main.classList.add('slLab');
  if (hasStrip) main.classList.add('svLab');
  if (water) main.classList.add('waLab');
  main.innerHTML = `<div class="btStage"><div class="cyTools"><button data-zone="${zone}">← ${back}</button><span>${guide}</span></div>
 <div class="slStage"><div class="slGlass"><canvas width="840" height="640" role="img" aria-label="${course.name}"></canvas><div class="slPins"></div></div>
 <div class="slReadout"></div><div class="etRotate">${[-1, 1].map((v) => `<button data-turn="${v}" aria-label="${v < 0 ? t('Rotate left', 'වමට') : t('Rotate right', 'දකුණට')}">${v < 0 ? '↶' : '↷'}</button>`).join('')}</div></div>
 ${hasStrip ? '<div class="svStrip"></div>' : ''}<div class="slFooter"></div></div><section class="cyTask"></section>`;
  const paint = drawer($('canvas')),
    task = $('.cyTask');
  let transition, move;
  let angle = 0,
    step = 0,
    mode = 'demo',
    errors = 0,
    value = 0,
    accepted = false,
    auto = null,
    animation = null,
    clock = 0,
    demoPosition = null;
  const scanned = new Set();
  const weather = t('Weather', 'කාලගුණය');
  const fmt = (v, d) =>
    d?.format ? d.format(v) : water && d?.unit === 'pH'
      ? 'pH ' + v.toFixed(1)
      : d
        ? `${d.step < 1 ? v.toFixed(survey ? 2 : String(d.step).split('.')[1].length) : v} ${d.unit}`
        : String(v);
  const current = () => steps[step];
  const pose = () => {
    if (mode === 'demo') return course.demo[step];
    const n = Math.min(step, course.steps.length - 1);
    return [n, current()?.check || mode === 'win' ? steps[n].answer : value];
  };
  function draw() {
    const [n, v] = pose();
    const duration = lab.timing?.duration ?? (auto ? 1.65 : current()?.tools ? 0.72 : 1.35);
    const progress =
      mode === 'demo' && demoPosition !== null
        ? demoPosition
        : hasStrip && (auto || animation) && !still()
          ? Math.min(1, clock / duration)
          : 1;
    const scrub = lab.scrub && mode === 'demo' && $('[data-scrub]');
    if (scrub) scrub.value = Math.round(progress * 100);
    const reveal = mode !== 'play' || accepted || !!current()?.check;
    const { parts, pins, lettering } = hasStrip
      ? lab.model(id, n, v, angle, progress, reveal)
      : lab.model(id, n, v, angle, clock, move);
    paint(parts);
    lettering?.($('canvas'), t);
    if (move) {
      $('.slReadout').textContent = t('Measuring…', 'මනිමින්…');
      return;
    }
    const marked = mode === 'play' && current().marked && !accepted;
    const interactive = mode === 'play' && current().scan && !accepted;
    $('.slPins').innerHTML = pins
      .map(([x, y, label], i) => {
        const style = `left:${x / 8.4}%;top:${y / 6.4}%`;
        if (marked)
          return `<button style="${style}" data-pick="${i}" aria-label="${current().choices[i]}">${label}</button>`;
        return interactive
          ? `<button style="${style}" data-scan="${i}" aria-pressed="${v === i}">${label}${scanned.has(i) ? ' ✓' : ''}</button>`
          : `<span style="${style}">${label}</span>`;
      })
      .join('');
    let reading = '';
    if (hasStrip) {
      const view = lab.view(id, n, v, t, course, progress, reveal);
      reading = view.title;
      $('.svStrip').innerHTML = view.content;
    }
    if (id === 0)
      reading =
        n === 0
          ? t('Anemometer', 'අනිලමානය')
          : n === 1
            ? `${v} × 0.2 mm = ${(v * 0.2).toFixed(1)} mm`
            : '32 °C  /  26 °C';
    if (id === 1)
      reading =
        v < 0
          ? t('Select A, B or C', 'A, B හෝ C තෝරන්න')
          : `${'ABC'[v]} · pH ${plots[v].ph.toFixed(1)} · EC ${plots[v].ec.toFixed(1)} mS/cm`;
    if (id === 2)
      reading =
        n < 2 ? `pH ${v.toFixed(1)}` : n === 2 ? `${v} g` : n === 3 ? `20 g  +  ${v} mL` : 'pH 5.8';
    if (id === 3) reading = steps[n].label ?? '8.5R 7/3';
    if (id === 4)
      reading = [
        t('Empty / dry soil', 'හිස් / වියළි පස්'),
        t('Trapped air', 'සිර වූ වාතය'),
        t('Soil + water / water only', 'පස් හා ජලය / ජලය පමණි'),
        'ρ = m / V',
      ][n];
    $('.slReadout').textContent = reading;
  }
  function moveProbe(from) {
    clearInterval(transition);
    move = null;
    const destination = pose()[1];
    if (still() || from === destination || from < 0) {
      draw();
      return;
    }
    move = { from, progress: 0 };
    draw();
    const start = performance.now();
    transition = setInterval(() => {
      const f = (performance.now() - start) / 850;
      if (f >= 1) {
        clearInterval(transition);
        move = null;
      } else move = { from, progress: f };
      draw();
    }, 70);
  }
  function pause() {
    if (lab.scrub && auto && mode === 'demo') demoPosition = Number($('[data-scrub]').value) / 100;
    clearInterval(transition);
    if (move) {
      move = null;
      draw();
    }
    const finishFrame = hasStrip && (auto || animation);
    clearInterval(auto);
    auto = null;
    clearInterval(animation);
    animation = null;
    if (finishFrame) draw();
    if ($('[data-watch]')) $('[data-watch]').textContent = '▶ ' + t('Watch demo', 'නරඹන්න');
  }
  function motion() {
    if (still() || animation || !(hasStrip || id === 0 || (id === 4 && pose()[0] === 1))) return;
    const frame = hasStrip ? (lab.timing?.frame ?? 90) : 160;
    animation = setInterval(() => {
      if (!document.hidden) {
        if (hasStrip && clock >= (lab.timing?.duration ?? 1.65)) {
          clearInterval(animation);
          animation = null;
          return;
        }
        clock += frame / 1000;
        draw();
      }
    }, frame);
  }
  const btn = (key, text) => `<button class="cyAction" data-${key}>${text}</button>`;
  let closeTool;
  const quiz = () => (job ? quizButton() : '') +
    (lab.explore ? `<button class="btAgain" data-lab-explore>${lab.explore.label} →</button>` : '') +
    (lab.tool ? `<button class="btAgain" data-lab-tool>${lab.tool.label} →</button>` : '');
  const tag = () =>
    `<div class="slInfo"><span>${id ? job.code + ' · ' + t('Grade ' + job.grade, job.grade + ' ශ්‍රේණිය') : weather}</span><button data-reset>↻ ${t('Restart', 'යළි අරඹන්න')}</button></div>`;
  function demo() {
    clock = 0;
    demoPosition = null;
    const timeline = lab.scrub
      ? `<input data-scrub type="range" min="0" max="100" value="100" aria-label="${t('Explore the demonstration', 'දර්ශනය ඉදිරියට හෝ පසුපසට ගෙන යන්න')}">`
      : '';
    const d = course.demo[step];
    $('.slFooter').innerHTML =
      `<button data-watch>${auto ? 'Ⅱ ' + t('Pause', 'නවතන්න') : '▶ ' + t('Watch demo', 'නරඹන්න')}</button>${timeline}${course.demo.map((_, i) => `<button data-slide="${i}" aria-pressed="${step === i}">${i + 1}</button>`).join('')}`;
    task.innerHTML = `<div class="btKicker">${t('Lesson', 'පාඩම')} · ${step + 1} / ${course.demo.length}</div><h2>${course.name}</h2><p>${course.intro}</p><div class="btNote">${d[2]}</div>
 ${btn('begin', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →')}${diagramButton}${quiz()}`;
    draw();
  }
  function controls(q) {
    if (q.formula)
      return `<div class="sfEntry sfFormula"><label>${q.label}<input data-command aria-label="${q.label}" maxlength="40" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" placeholder="="></label>
      <button class="cyAction" data-record disabled>${t('Apply', 'යොදන්න')}</button></div>`;
    if (q.command)
      return `<div class="sfEntry sfCommand"><input data-command aria-label="${q.label}" maxlength="48" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" placeholder="$">
      <button class="cyAction" data-record disabled>${t('Run', 'ක්‍රියාත්මක කරන්න')}</button></div>`;
    if (q.entry)
      return `<div class="sfEntry"><input data-entry aria-label="${q.prompt}" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="00">
      <button class="cyAction" data-record disabled>${t('Check answer', 'පිළිතුර බලන්න')}</button></div>`;
    if (q.tools)
      return (
        observationGrid(t, q, scanned, value) +
        '<div class="slCount">' +
        scanned.size +
        ' / ' +
        q.answer +
        ' · ' +
        t('Readings', 'පාඨාංක') +
        '</div>' +
        btn('record', t('Save observations', 'නිරීක්ෂණ සටහන් කරන්න'))
      );
    if (q.scan) {
      return `<div class="slSurvey">${plots.map((p, i) => `<button data-scan="${i}" aria-pressed="${i === value}"><b>${'ABC'[i]}</b>${scanned.has(i) ? `<span>pH ${p.ph.toFixed(1)}<br>EC ${p.ec.toFixed(1)}</span>` : t('Test', 'මනින්න')}</button>`).join('')}</div>
 <div class="slCount">${scanned.size}/3 · ${t('Plots tested', 'මැනූ බිම්')}</div>${btn('record', scanned.size === 3 ? t('Choose plot ', 'බිම තෝරන්න ') + 'ABC'[value] : t('Test all three plots', 'බිම් තුනම මනින්න'))}`;
    }
    if (q.dial) {
      const d = q.dial;
      const bits = q.bitLabels?.map((label, i) => {
        const mask = 2 ** (q.bitOrder?.[i] ?? q.bitLabels.length - 1 - i);
        return `<button data-bit="${mask}" aria-pressed="${!!(value & mask)}"><small>${label}</small><b>${Number(!!(value & mask))}</b></button>`;
      }).join('');
      if(q.switchOnly) {
        const grid=q.bitOrder ? '<div class="ictMapKey"><small>BC</small><b>00</b><b>01</b><b>11</b><b>10</b></div>' : '';
        return `${grid}<div class="ictBits ${grid?'ictMapBits':''}">${bits}</div>
        <output class="ictWord">${fmt(value,d)}</output>${btn('record',t('Check answer','පිළිතුර බලන්න'))}`;
      }
      return `${bits ? '<div class="ictBits">'+bits+'</div>' : ''}<div class="btDial"><div class="btControls"><button data-nudge="-1" aria-label="${t('Decrease', 'අඩු කරන්න')}">−</button><output>${fmt(value, d)}</output><button data-nudge="1" aria-label="${t('Increase', 'වැඩි කරන්න')}">+</button></div>
 <input type="range" aria-label="${q.prompt}" min="${d.min}" max="${d.max}" step="${d.step}" value="${value}"><div><span>${d.min}</span><span>${d.max}</span></div></div>${btn('record', hasStrip ? t('Check answer', 'පිළිතුර බලන්න') : t('Record reading', 'පාඨාංකය සටහන් කරන්න'))}`;
    }
    if (q.chip != null) {
      const [hue, code] = chips[q.chip][0].split(' ');
      return `<details><summary>${t('Text clues', 'ලිඛිත ඉඟි')}</summary>${t('Hue', 'පැහැය')} ${hue} · ${t('Value', 'දීප්තිය')} ${code.split('/')[0]} · ${t('Chroma', 'තීව්‍රතාව')} ${code.split('/')[1]}</details>
 <div class="slSwatches">${chips.map(([label, color], i) => `<button data-pick="${i}"><i style="background:#${color}"></i>${label}</button>`).join('')}</div>`;
    }
    return `<div class="cyOptions">${shuffled(q.choices.map((_, i) => i))
      .map((i) => `<button data-pick="${i}">${q.choices[i]}<span>›</span></button>`)
      .join('')}</div>`;
  }
  function track() {
    const score = job ? rate(Math.max(1, 3 - errors)) : '';
    bar.textContent = score || weather;
    $('.slFooter').innerHTML =
      `<div class="slTrack">${steps.map((_, i) => `<i class="${step > i || (step === i && accepted) ? 'done' : step === i ? 'now' : ''}"></i>`).join('')}</div><strong>${step + 1} / ${steps.length}</strong>`;
  }
  function start() {
    mode = 'play';
    const q = current();
    accepted = false;
    value =
      q.dial?.start ?? (q.scan || q.tools || q.marked || q.entry || q.command || q.formula ? -1 : id === 1 ? (step === 1 ? 2 : 1) : 0);
    track();
    task.innerHTML = `${tag()}<h2>${q.check ? t('Knowledge check', 'දැනුම පරීක්ෂාව') : course.name}</h2>
 ${q.scan ? `<div class="slLimit">pH 6.0 – 7.0 &nbsp; · &nbsp; EC &lt; 2 mS/cm</div>` : ''}
 ${grid && step > gridStep && !q.check ? notes() : ''}
 ${id === 7 && step > 0 && !q.check ? fieldNotes(t, step) : ''}<p>${q.prompt}</p>
 ${q.replay && !still() ? '<button class="btAgain" data-replay>▶ ' + q.replay + '</button>' : ''}<div class="slControls">${controls(q)}</div>
 <div class="btResult" role="status"></div>${quiz()}`;
    if (q.scan || q.tools) $('[data-record]').disabled = true;
    if (
      q.replay ||
      ([4, 5, 6, 7, 8].includes(zone) && !q.marked && !q.dial && !q.check) ||
      (id === 10 && (step === 1 || step === 3)) ||
      (id === 9 && step < 3) ||
      (id === 8 && step === 0)
    ) {
      clock = 0;
      motion();
    }
    modal.scrollTop = 0;
    draw();
    task.querySelector('.slControls input, .slControls button')?.focus({ preventScroll: true });
  }
  function colourLog() {
    return `<div class="slLog">${steps
      .filter((q) => q.chip != null)
      .map(
        (q) =>
          `<span><i style="background:#${chips[q.chip][1]}"></i>${q.label}<b>${chips[q.chip][0]}</b></span>`,
      )
      .join('')}</div>`;
  }
  function finish() {
    mode = 'win';
    const result = job ? award(errors) : null;
    const next = job && workshopJobs[workshopJobs.indexOf(job) + 1];
    if (job) bar.textContent = rate(result.stars);
    task.innerHTML = `<div class="btKicker">${t('Complete', 'සම්පූර්ණයි')} · ${course.name}</div>
 <h2>${job ? rate(result.stars) + ' · +' + result.gain + ' XP' : t('Weather log complete', 'කාලගුණ සටහන සම්පූර්ණයි')}</h2>
 <div class="btNote">${job ? t('Best', 'හොඳම') + ' ' + result.best + '/3 · ' + t('Workshop', 'වැඩමුළුව') + ' ' + result.count + '/' + workshopJobs.length : t('12 tips give 2.4 mm of rain. The bulb readings differ by 6 °C.', 'පෙරළීම් 12 කින් වැසි 2.4 mm යි. බල්බ අගයන් අතර වෙනස 6 °C යි.')}</div>
 ${id === 3 ? colourLog() : id === 7 ? fieldNotes(t, steps.length) : notes()}
 ${next ? btn('job="' + next.id + '"', t('Next practical', 'ඊළඟ ප්‍රායෝගිකය') + ' →') : btn('zone="' + zone + '"', back + ' →')}
 <button class="btAgain" data-reset>↻ ${t('Replay', 'නැවත කරන්න')}</button>${quiz()}`;
    modal.scrollTop = 0;
    task.querySelector('.cyAction').focus({ preventScroll: true });
  }
  function submit(v) {
    const q = current();
    if (accepted || (q.scan && scanned.size < 3) || (q.tools && scanned.size !== q.answer)) return;
    pause();
    const describe = (x) =>
      q.tools
        ? t('Observations saved', 'නිරීක්ෂණ සටහන් කළා')
        : q.choices
          ? q.choices[x]
          : fmt(x, q.dial);
    if (v !== q.answer) {
      errors++;
      track();
      showCorrection(
        $('.btResult'),
        {
          given: describe(v),
          answer: describe(q.answer),
          reason: q.why,
          retry: t('Try the corrected answer.', 'නිවැරදි පිළිතුර නැවත දෙන්න.'),
        },
        t,
        $(`.slControls [data-pick="${q.answer}"]`),
      );
      return;
    }
    if (q.marked || q.animateAnswer) value = v;
    if (q.animateAnswer) {
      clock = 0;
      motion();
    }
    accepted = true;
    track();
    draw();
    $('.slControls').replaceChildren();
    $('.btResult').innerHTML = `<div class="btNote"><b>✓ ${describe(v)}</b><p>${q.why}</p></div>
 ${btn('advance', step + 1 === steps.length ? t('Finish', 'අවසන් කරන්න') : t('Next step', 'ඊළඟ පියවර') + ' →')}`;
    $('[data-advance]').focus({ preventScroll: true });
    $('[data-advance]').scrollIntoView({ block: 'nearest' });
  }
  main.onkeydown = (e) => {
    if (e.key === 'Enter' && e.target.matches('[data-entry], [data-command]') && !e.isComposing) {
      e.preventDefault();
      $('[data-record]').click();
    }
  };
  main.oninput = (e) => {
    e.stopPropagation();
    if (e.target.matches('[data-command]')) {
      $('[data-record]').disabled = !e.target.value.trim();
      return;
    }
    if (e.target.matches('[data-entry]')) {
      e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 2);
      value = e.target.value === '' ? -1 : Number(e.target.value);
      $('[data-record]').disabled = value < 0;
      draw();
      return;
    }
    if (!e.target.matches('input[type=range]')) return;
    if (e.target.hasAttribute('data-scrub')) {
      const position = e.target.valueAsNumber / 100;
      pause();
      demoPosition = position;
      draw();
      return;
    }
    changeReading(e.target.valueAsNumber);
  };
  function changeReading(reading) {
    value = reading;
    if (current().bitLabels) for (const button of main.querySelectorAll('[data-bit]')) {
      const on = !!(value & Number(button.dataset.bit));
      button.setAttribute('aria-pressed', String(on));
      button.querySelector('b').textContent = Number(on);
    }
    if (current().stopOnInput && animation) pause();
    $('.slControls output').textContent = fmt(value, current().dial);
    if (current().animateInput) {
      clock = 0;
      motion();
    }
    draw();
  }
  main.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const a = b.dataset;
    if ('diagram' in a || 'reportJob' in a || 'mcq' in a || 'zone' in a || 'job' in a) {
      pause();
      return;
    }
    e.stopPropagation();
    const tool = 'labExplore' in a ? lab.explore : 'labTool' in a ? lab.tool : null;
    if (tool) {
      pause();
      closeTool = tool.open(id, t);
      return;
    }
    if ('replay' in a) {
      clock = 0;
      motion();
      draw();
    }
    if ('turn' in a) {
      pause();
      angle += (Number(a.turn) * Math.PI) / 4;
      draw();
    }
    if ('slide' in a) {
      pause();
      step = +a.slide;
      demo();
    }
    if ('watch' in a) {
      if (auto) return pause();
      step = 0;
      auto = setInterval(() => {
        const previous = pose()[1];
        if (step === course.demo.length - 1) return pause();
        step++;
        if (!hasStrip && step === course.demo.length - 1) pause();
        demo();
        if (id === 1) moveProbe(previous);
        if (auto) motion();
      }, 3600);
      demo();
      motion();
    }
    if ('reset' in a || 'begin' in a) {
      pause();
      errors = step = 0;
      scanned.clear();
      start();
    }
    if ('measure' in a) {
      pause();
      value = +a.measure;
      scanned.add(value);
      $('.slControls').innerHTML = controls(current());
      $('[data-record]').disabled = scanned.size !== current().answer;
      clock = 0;
      motion();
      draw();
      $('[data-measure="' + value + '"]').focus({ preventScroll: true });
    }
    if ('scan' in a) {
      pause();
      const previous = value;
      value = +a.scan;
      scanned.add(value);
      $('.slControls').innerHTML = controls(current());
      $('[data-record]').disabled = scanned.size < 3;
      moveProbe(previous);
      $(`.slSurvey [data-scan="${value}"]`).focus({ preventScroll: true });
    }
    if ('bit' in a) {
      const input = $('.slControls input[type=range]');
      const next = value ^ Number(a.bit);
      if (input) input.value = next;
      changeReading(next);
    }
    if ('nudge' in a) {
      const input = $('input');
      input.stepUp(+a.nudge);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if ('pick' in a) submit(+a.pick);
    if ('record' in a) {
      // Compare text only. Never execute a command or touch the student's files.
      const command = $('[data-command]');
      if (command) {
        const input = command.value.trim();
        submit(current().formula ? input.toUpperCase().replace(/\s*([=():/])\s*/g, '$1') : input.replace(/\s+/g, ' '));
      } else submit(current().tools ? scanned.size : value);
    }
    if ('advance' in a) {
      // Finish the current pose before interpreting its value with the next step’s model.
      pause();
      if (step === steps.length - 1) finish();
      else {
        step++;
        start();
        if (id === 2 && step === 1) moveProbe(0);
      }
    }
  };
  demo();
  return () => { pause(); closeTool?.(); };
}
