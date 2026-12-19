import { builds, bank, best, earned, attempt } from './construction.js';
import { model, sockets } from './yard-model.js';
import { drawer, project } from './projection.js';
import { island } from './island.js';
import { coach } from './tutor.js';
import { shuffled } from './course.js';
import './yard.css';

const hardhat = `<svg width="29" height="26" viewBox="0 0 32 26" aria-hidden="true"><path fill="#ffbd37" d="M3 19V16a13 13 0 0 1 26 0v3H3Z"/><rect x="12" y="1" width="8" height="16" rx="2" fill="#ffda73"/><path stroke="#d48621" stroke-width="2" d="M7 14v5m18-5v5"/><rect x="1" y="18" width="30" height="5" rx="2" fill="#ffcf55"/></svg>`;
const num = (x) => String(x).padStart(2, '0');
const rating = (n) =>
  `<span class="cyStars" aria-label="${n}/3">${'★'.repeat(n)}<span>${'★'.repeat(3 - n)}</span></span>`;
export function yard(host, { learner, t, si, persist, still, storage, tone, onOpen, practice }) {
  const dialog = document.createElement('dialog');
  const find = (s) => dialog.querySelector(s);
  const name = (item) => t(item.title, item.si);
  const text = (str) => {
    const [en, s] = str.split(' / ');
    return t(en, s || en);
  };
  const label = t('Construction Yard', 'ඉදිකිරීම් වැඩබිම');
  const launcher = host.querySelector('.cyLaunch');
  const points = (item) => best(learner, item);
  const sum = () => builds.reduce((total, item) => total + points(item), 0);
  const count = () => builds.filter(points).length;
  const next = () => builds.findIndex((item) => !points(item));
  const kinds = {
    core: t('Build', 'ඉදිකිරීම'),
    skill: t('Extra skill', 'අමතර පුහුණුව'),
    exam: t('Mock exam', 'ආදර්ශ විභාගය'),
  };
  let scene, teacher, index, item, step, action, value, done, errors, paint;
  const title = () => {
    launcher.innerHTML = `${hardhat} ${t('Play Construction', 'ඉදිකිරීම් ක්‍රීඩාව')} <span>★ ${sum()}/42</span>`;
  };
  const progress = () => {
    find('.cyScore').innerHTML =
      `<span>${count()}/14</span><b>★ ${sum()}/42</b>${storage() ? '' : '<small>' + t('Session only', 'මෙම සැසියට පමණි') + '</small>'}`;
  };
  dialog.className = 'cyGame';
  dialog.setAttribute('aria-label', label);
  host.append(dialog);
  title();
  function open() {
    onOpen();
    dialog.innerHTML = `<div class="cyBar"><button data-leave aria-label="${t('Exit game', 'ඉවත් වන්න')}">←</button>${hardhat}<b>${label}</b><div class="cyScore"></div></div><div class="cyMain"></div>`;
    dialog.showModal();
    progress();
    menu();
  }
  launcher.onclick = () => open();
  function clean() {
    scene?.dispose();
    scene = null;
    teacher?.dispose();
    teacher = null;
  }
  function close() {
    clean();
    dialog.close();
    dialog.replaceChildren();
    title();
  }
  function menu() {
    clean();
    paint = null;
    item = null;
    dialog.scrollTop = 0;
    const first = next();
    find('.cyMain').innerHTML =
      `<div class="cyWelcome"><div class="cyEyebrow">01 &nbsp; / &nbsp; ${t('Construction', 'ඉදිකිරීම්')}</div>
 <h2>${first < 0 ? t('Site complete!', 'වැඩබිම සම්පූර්ණයි!') : t('Build from the ground up.', 'අත්තිවාරමේ සිට ගොඩනගමු.')}</h2>
 <p>${t('Test materials, build a brick corner and fit the roof. Earn three stars by finishing a job without mistakes.', 'ද්‍රව්‍ය පරීක්ෂා කර බිත්ති මුල්ලක් බැඳ වහලය සවි කරන්න. වැරදි නැතිව වැඩක් නිම කර තරු තුනක් දිනාගන්න.')}</p>
 <img src="et/zone0.webp" alt="">
 <button class="cyAction" data-build="${first < 0 ? 0 : first}">${first < 0 ? t('Play again', 'යළි ක්‍රීඩා කරන්න') : count() ? t('Continue', 'ඉදිරියට') : t('Start building', 'ආරම්භ කරන්න')} <span>→</span></button></div>
 <div class="cyList"><div class="cyListTitle"><b>${t('Site jobs', 'වැඩ ලැයිස්තුව')}</b><span>${count()}/14</span></div>${builds.map((j, i) => `<button data-build="${i}"><i>${num(i + 1)}</i><span><small>${kinds[j.kind]} · ${j.code}</small>${name(j)}</span>${rating(points(j))}</button>`).join('')}</div>`;
    find('[data-build]').focus({ preventScroll: true });
  }
  function context() {
    const hint = action
      ? text(action.hint)
      : t('Try the related practical for more detail.', 'වැඩි විස්තර සඳහා අදාළ ක්‍රියාකාරකම බලන්න.');
    const description = action
      ? [
          item.title,
          text(action.prompt),
          action.kind === 'dial' ? value + ' ' + action.unit : done.length + ' actions completed',
          hint,
        ].join(' · ')
      : item.title;
    return { repair: { description, hint, why: si ? item.theorySi : item.why || item.steps.at(-1) } };
  }
  function begin(i) {
    index = i;
    item = builds[i];
    step = errors = 0;
    if (scene) return render();
    find('.cyMain').innerHTML =
      `<div class="cyWork"><div class="cyTools"><button data-menu>← ${t('Site jobs', 'වැඩ ලැයිස්තුව')}</button><button data-restart>↻ ${t('Restart', 'යළි අරඹන්න')}</button></div>
 <div class="cyScene"></div><div class="cyTrack"></div></div>
 <div class="cyDesk"><div class="cyTask"></div><div class="etCoach"></div></div>`;
    scene = island(find('.cyScene'), t, still, {
      visit() {},
      start() {},
      adjust: (delta) => adjust(delta),
      markers: (positions) => {
        if (!action || action.kind !== 'place') return;
        positions.forEach(([x, y], i) => {
          const b = find('.cyLiveTargets [data-choice="' + i + '"]');
          if (b) {
            b.style.left = x * 100 + '%';
            b.style.top = y * 100 + '%';
          }
        });
      },
    });
    scene.update(0, null, 0, '');
    find('.cyScene .etDrawing').insertAdjacentHTML(
      'beforeend',
      '<div class="cyLite"><canvas width="1008" height="768"></canvas></div>',
    );
    const canvas = find('.cyLite canvas');
    find('.cyLite').insertAdjacentHTML('beforeend', '<div class="cyLiteTargets"></div>');
    find('.cyScene .etViewport').insertAdjacentHTML('beforeend', '<div class="cyLiveTargets"></div>');
    paint = drawer(canvas);
    canvas.onpointerdown = (e) => {
      if (action?.kind !== 'dial') return;
      canvas.setPointerCapture(e.pointerId);
      const start = e.clientX,
        initial = value;
      canvas.onpointermove = (event) => {
        if (!canvas.hasPointerCapture(event.pointerId) || action?.kind !== 'dial') return;
        const diff = ((event.clientX - start) / canvas.clientWidth) * (action.max - action.min);
        value = initial;
        adjust(Math.round(diff / action.step));
      };
    };
    teacher = coach(find('.etCoach'), learner, si, still, context);
    render();
  }
  function draw() {
    const parts = model(item.id, step, done, value);
    paint(parts);
    find('.cyLite').classList.toggle('draggable', action?.kind === 'dial');
    const anchors = action?.kind === 'place' ? sockets(item.id) : [];
    for (const live of [false, true]) {
      const layer = find(live ? '.cyLiveTargets' : '.cyLiteTargets');
      layer.innerHTML = anchors
        .map((v, i) => {
          const [x, y] = project(v);
          return done.includes(i)
            ? ''
            : `<button data-choice="${i}" aria-label="${t('Place part', 'කොටස තබන්න')} ${i + 1}" style="left:${x / 8.4}%;top:${y / 6.4}%">+</button>`;
        })
        .join('');
    }
    scene.workbench(parts, anchors);
    find('.etCaption').textContent =
      action?.kind === 'dial'
        ? value + ' ' + action.unit
        : action?.count > 1
          ? done.length + ' / ' + action.count
          : name(item);
    if (action?.kind === 'dial') {
      find('.cyRead').textContent = value + ' ' + action.unit;
      find('.cyRange').value = value;
      find('[data-adjust="-1"]').disabled = value <= action.min;
      find('[data-adjust="1"]').disabled = value >= action.max;
    }
  }
  function adjust(delta) {
    if (action?.kind !== 'dial') return;
    value = Math.max(action.min, Math.min(action.max, +(value + delta * action.step).toFixed(2)));
    find('.cyFeedback').textContent = '';
    draw();
  }
  function controls(a) {
    if (a.kind === 'dial')
      return `<div class="cyDial"><button data-adjust="-1" aria-label="${t('Decrease', 'අඩු කරන්න')}">−</button><output class="cyRead"></output><button data-adjust="1" aria-label="${t('Increase', 'වැඩි කරන්න')}">+</button></div>
 <input class="cyRange" aria-label="${text(a.prompt)}" type="range" min="${a.min}" max="${a.max}" step="${a.step}">
 <button class="cyAction" data-check>${t('Check measurement', 'මිනුම පරීක්ෂා කරන්න')} <span>→</span></button>`;
    if (a.kind === 'place')
      return `<div class="cyPlace" style="--cols:${a.count === 6 ? 3 : 2}">${Array.from({ length: a.count }, (_, i) => `<button data-choice="${i}">+ ${num(i + 1)}</button>`).join('')}</div>`;
    return `<div class="cyOptions">${shuffled([0, 1, 2])
      .map((i) => `<button data-choice="${i}">${text(a.options[i])}<span>›</span></button>`)
      .join('')}</div>`;
  }
  function render() {
    teacher.clear();
    done = [];
    action = item.actions[step];
    value = action?.min ?? 0;
    find('.cyTrack').innerHTML =
      `<div>${item.actions.map((_, i) => `<b class="${i < step ? 'built' : i === step ? 'current' : ''}"></b>`).join('')}</div>${rating(earned(errors))}`;
    const task = find('.cyTask');
    if (action) {
      task.innerHTML = `<div class="cyEyebrow">${num(index + 1)} / 14 &nbsp; · &nbsp; ${kinds[item.kind]} ${item.code} &nbsp; · &nbsp; p. ${item.page}</div>
 <h2>${name(item)}</h2><div class="cyStep">${t('Step', 'පියවර')} ${step + 1} / ${item.actions.length}</div>
 <p>${text(action.prompt)}</p>${controls(action)}<div class="cyFeedback" role="status"></div>`;
      const range = find('.cyRange');
      if (range)
        range.oninput = () => {
          value = Number(range.value);
          find('.cyFeedback').textContent = '';
          draw();
        };
    } else {
      const score = earned(errors);
      bank(learner, item, score);
      persist();
      progress();
      tone(2);
      const remaining = builds.findIndex((j, i) => i > index && !points(j));
      const dest = remaining < 0 ? next() : remaining;
      task.innerHTML = `<div class="cyWin" role="status">${rating(score)}<h2>${dest < 0 ? t('Site complete!', 'වැඩබිම සම්පූර්ණයි!') : t('Job complete!', 'කාර්යය සම්පූර්ණයි!')}</h2><p>${name(item)} · ${t('Best', 'හොඳම')} ${points(item)}/3</p></div>
 <button class="cyAction" ${dest < 0 ? 'data-menu' : 'data-build="' + dest + '"'}>${dest < 0 ? t('Site jobs', 'වැඩ ලැයිස්තුව') : t('Next job', 'ඊළඟ වැඩය')} →</button>
 <button class="cyExtra" data-practice>${t('Open handbook practical', 'අදාළ ක්‍රියාකාරකම විවෘත කරන්න')} ↗</button>`;
    }
    draw();
    dialog.scrollTop = 0;
    task.querySelector('input, [data-choice], .cyAction')?.focus({ preventScroll: true });
  }
  function tryStep(choice) {
    if (!action) return;
    if (!attempt(action, done, choice)) {
      errors++;
      find('.cyTrack .cyStars').outerHTML = rating(earned(errors));
      find('.cyFeedback').textContent = t('Try again. ', 'යළි උත්සාහ කරන්න. ') + text(action.hint);
      if (action.kind === 'tool') find('[data-choice="' + choice + '"]').disabled = true;
      return;
    }
    done.push(choice);
    tone(1);
    if (done.length < (action.count || 1)) {
      if (action.kind === 'place') {
        const b = find('.cyPlace [data-choice="' + choice + '"]');
        b.disabled = true;
        b.textContent = '✓';
      }
      find('.cyFeedback').textContent = done.length + ' / ' + action.count;
      draw();
      return;
    }
    step++;
    render();
  }
  dialog.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if ('leave' in d) close();
    else if ('menu' in d) menu();
    else if ('build' in d) begin(+d.build);
    else if ('restart' in d) begin(index);
    else if ('check' in d) tryStep(value);
    else if ('choice' in d) tryStep(+d.choice);
    else if ('adjust' in d) adjust(+d.adjust);
    else if ('practice' in d) {
      close();
      practice(item);
    }
  };
  dialog.onkeydown = (e) => e.stopPropagation();
  dialog.oncancel = (e) => {
    e.preventDefault();
    if (item) menu();
    else close();
  };
  return {
    open,
    dispose() {
      close();
      dialog.remove();
    },
  };
}
