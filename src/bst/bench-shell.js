import { labPanel } from './lab-panel.js';
import './ph-ec.css';

// Shared controller for a 3D practical. A bench supplies its state functions, its 3D model,
// its SVG fallback and a `render(s, ui)` that describes the side panel for the current step.
//
// cfg: job, css, title, topic, views (must include `flow` and `table`), file,
//      initial, advance, done, stars, busy?, bench(stage, act, still), diagram, report,
//      render(s, ui) -> { title, prompt, cells, inputs, message, actions },
//      feedback (warn -> text, or a function of s), status(s, ui), viewFor?(s, view),
//      hidden?(id, s), pick?(key, s), key?(key, s) -> [key, value] for panel keys.
export function benchShell({ t, saveScore, storage, locked, back, still = () => false }, cfg) {
  const { job, views, initial, advance, done, stars } = cfg,
    busy = cfg.busy || (() => false);
  const { d, $, b } = labPanel(t, job, cfg.title, views, cfg.topic);
  d.classList.add('peLab', 'pmLab', 'wqLab', ...[].concat(cfg.css));
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  let s = initial(),
    view,
    timer;
  const model = cfg.bench(stage, (key) => act(cfg.pick ? cfg.pick(key, s) : key), still);
  const ui = {
    t,
    main: (key, label, extra = '') => b(key, label, 'vnMain', extra),
    sub: (key, label, extra = '') => b(key, label, 'vnSub', extra),
    off: (flag) => (flag ? 'aria-disabled="true"' : ''),
    pressed: (flag) => `aria-pressed="${!!flag}"`,
    cell: (label, value, css = '') => '<div class="' + css + '">' + label + '<b>' + value + '</b></div>',
    // A range input. `name` is passed to advance(s, 'set', value, name).
    slider: (name, label, value, unit, dial) =>
      `<label class="peRange" for="bs-${name}">${label} <output>${value}${unit ? ' ' + unit : ''}</output></label><input id="bs-${name}" data-set="${name}" type="range" min="${dial.min}" max="${dial.max}" step="${dial.step}" value="${value}">`,
    row: (html, css = 'pmPair') => '<div class="' + css + '">' + html + '</div>',
    stars: (errors) => '★'.repeat(stars(errors)),
    model: () => model,
  };
  const warning = () => (!s.warn ? '' : typeof cfg.feedback === 'function' ? cfg.feedback(s, ui) : cfg.feedback[s.warn]) || '';
  function paint(reset = false) {
    const flat = view === 'flow' || view === 'table';
    if (flat) graphic.innerHTML = view === 'table' ? cfg.report(s, t) : cfg.diagram(s, t);
    else {
      if (reset) model.view(view);
      model.update(s);
    }
  }
  const status = () =>
    ($('.vnStatus').textContent = view === 'table' ? t('Your records', 'ඔබේ සටහන්') : cfg.status(s, ui));
  function show3(key, reset = true) {
    view = model || key === 'table' ? key : 'flow';
    if (cfg.hidden?.(view, s)) view = 'home';
    if (!model && view !== 'table') view = 'flow';
    const flat = view === 'flow' || view === 'table';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    for (const id of Object.keys(views)) {
      const el = $('.vnDock [data-vn="' + id + '"]');
      el.hidden = (!model && id !== 'flow' && id !== 'table') || !!cfg.hidden?.(id, s);
      el.setAttribute('aria-pressed', id === view);
    }
    status();
    paint(reset);
  }
  function render() {
    const v = cfg.render(s, ui);
    let actions = v.actions || '';
    if (done(s))
      actions +=
        ui.sub('save', t('↓ Save results sheet', '↓ ප්‍රතිඵල පත්‍රය සුරකින්න')) +
        ui.main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
    $('.mtStep').textContent = '★ ' + stars(s.errors) + ' / 3';
    $('.vnTitle').innerHTML = '<h2>' + v.title + '</h2><p>' + v.prompt + '</p>';
    $('.vnMeter').innerHTML = v.cells || '';
    $('.vnMeter').hidden = !v.cells;
    $('.vnInputs').innerHTML = v.inputs || '';
    $('.vnActions').innerHTML = actions;
    note.textContent = warning() || v.message || '';
    note.classList.toggle('vnWarn', !!warning());
    $('.mtBase').textContent = !done(s)
      ? base
      : locked
        ? t('Finish the earlier practical to save stars.', 'තරු සුරැකීමට පෙර ප්‍රායෝගිකය අවසන් කරන්න.')
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  // Panel parts that follow a slider or a running animation without rebuilding the inputs.
  function live() {
    const v = cfg.render(s, ui);
    $('.vnMeter').innerHTML = v.cells || '';
    note.textContent = warning() || v.message || '';
    note.classList.toggle('vnWarn', !!warning());
    return v;
  }
  const keep = () => document.activeElement?.dataset.vn;
  const refocus = (key) => key && $('.mtPanel [data-vn="' + key + '"]')?.focus({ preventScroll: true });
  // Animations and settling readings run in real time.
  function watch() {
    if (timer || !busy(s)) return;
    timer = setInterval(() => {
      if (model?.moving?.()) return;
      const old = s.stage;
      advance(s, 'tick', still() ? 9 : 0.1);
      if (old !== s.stage) return settle(old, keep());
      if (!busy(s)) {
        const focus = keep();
        render();
        refocus(focus);
        clearInterval(timer);
        timer = 0;
      } else live();
      status();
      paint();
    }, 100);
  }
  // Redraw after an action or a tick, moving the view and focus when the step changed.
  function settle(old, focus, reset = false) {
    const change = old !== s.stage || reset;
    if (change && s.stage === 'won') saveScore?.(s.errors);
    render();
    if (change) {
      show3(cfg.viewFor ? cfg.viewFor(s, view) || view || 'home' : view || 'home', true);
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      show3(view, false);
      refocus(focus);
    }
    if (s.warn) note.scrollIntoView({ block: 'nearest' });
    if (!busy(s)) {
      clearInterval(timer);
      timer = 0;
    }
    watch();
  }
  function act(key) {
    if (key === undefined || key === null) return;
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show3(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'cam') return model?.view(view);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-BST-' + job.code + '-' + cfg.file + '.svg';
      link.href = URL.createObjectURL(new Blob([cfg.report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      focus = keep();
    if (key === 'reset') {
      clearInterval(timer);
      timer = 0;
      s = initial();
      view = undefined;
    } else {
      const mapped = cfg.key?.(key, s);
      if (mapped) advance(s, ...mapped);
      else advance(s, key);
    }
    settle(old, focus, key === 'reset');
  }
  d.onclick = (e) => {
    const el = e.target.closest('[data-vn]');
    if (el) act(el.dataset.vn);
  };
  d.oninput = (e) => {
    const name = e.target.dataset?.set;
    if (!name) return;
    advance(s, 'set', e.target.valueAsNumber, name);
    // Read the slider's new caption from a fresh render, leaving the slider itself in place.
    const v = live(),
      probe = document.createElement('div');
    probe.innerHTML = v.inputs || '';
    const fresh = probe.querySelector('label[for="' + e.target.id + '"] output');
    if (fresh) e.target.previousElementSibling.querySelector('output').textContent = fresh.textContent;
    const act0 = $('.vnActions .vnMain');
    probe.innerHTML = v.actions || '';
    const main = probe.querySelector('.vnMain');
    if (act0 && main && act0.dataset.vn === main.dataset.vn) act0.textContent = main.textContent;
    status();
    paint();
    watch();
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    const key = e.target.closest?.('g[data-vn]')?.dataset.vn;
    if (key && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      act(key);
    }
  };
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  function close(jobs = false) {
    if (!d.isConnected) return;
    clearInterval(timer);
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  render();
  show3('home');
  return close;
}
