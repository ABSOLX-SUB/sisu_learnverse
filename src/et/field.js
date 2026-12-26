import { metrologyPanel } from './metrology-panel.js';
import { drawer } from './projection.js';
import { fieldModel } from './field-model.js';
import { newSession, frame, submit } from './field-course.js';
import { earned } from './workshop.js';
import { workshopCorrection, showCorrection } from './feedback.js';
import './field.css';

function graph(e, v, samples) {
  const n = Math.round((e.max - e.min) / e.step);
  const values = Array.from(
    { length: Math.min(n, 150) + 1 },
    (_, i) => +(e.min + Math.round((i * n) / Math.min(n, 150)) * e.step).toFixed(5),
  );
  const results = values.map(e.evaluate);
  const lo = Math.min(...results),
    hi = Math.max(...results);
  const x = (a) => 63 + (524 * (a - e.min)) / (e.max - e.min),
    y = (a) => 173 - (123 * (e.evaluate(a) - lo)) / (hi - lo || 1);
  const dot = (a, col) =>
    `<circle cx="${x(a)}" cy="${y(a)}" r="7" fill="${col}" stroke="#132a30" stroke-width="2"/>`;
  return `<svg viewBox="0 0 640 228" role="img" aria-label="${e.formula}">
 <g fill="#c7e4df" font-size="16" text-anchor="middle">
 <text x="320" y="24">${e.formula}</text>
 <text x="32" y="56">${+hi.toFixed(2)}</text><text x="32" y="179">${+lo.toFixed(2)}</text>
 <text x="68" y="207">${e.min}</text><text x="570" y="207">${e.max} ${e.unit}</text></g>
 <path d="M63 45V173H593M63 50H590M63 111H590" fill="none" stroke="#54777b"/>
 <path d="M${values.map((a) => x(a) + ' ' + y(a)).join(e.discrete ? 'M' : 'L')}" fill="none" stroke="#68edca" stroke-width="3"/>
 ${e.discrete ? values.map((a) => dot(a, '#68edca')).join('') : ''}${samples.map((a) => dot(a, 'white')).join('')}${dot(v, '#ffb849')}</svg>`;
}

export function openField(lab, { t, saveScore, locked, back }) {
  const { job, experiment: e } = lab;
  const tr = (s) => {
    const [en, si] = s.split(' / ');
    return t(en, si || en);
  };
  const title = t(job.title, job.si);
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    detail: t('Detail', 'සමීප'),
    scope: t('Instrument', 'මිනුම්'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, title, views, {
    topic: 'ET  /  ' + job.code,
    page: job.page,
  });
  d.classList.add('fieldLab');
  const host = $('.mtStage'),
    note = $('.vnNote'),
    inputs = $('.vnInputs'),
    panel = $('.mtPanel');
  const base = $('.mtBase');
  if (locked)
    base.textContent = t(
      'Preview only · Complete the previous jobs to save stars.',
      'පෙරදසුන පමණි · තරු සුරැකීමට පෙර වැඩ නිම කරන්න.',
    );
  const tabs = $('.vnDock'),
    status = $('.vnStatus');
  const card = document.createElement('div');
  card.className = 'fieldDisplay';
  host.append(card);
  const lite = document.createElement('canvas');
  lite.width = 840;
  lite.height = 640;
  lite.className = 'fieldLite';
  const readout = document.createElement('div'),
    chart = document.createElement('div');
  card.append(lite, readout, chart);
  const drawLite = drawer(lite);
  let model = fieldModel(host, lab, act, adjust);
  let sweep;
  let state,
    explore,
    view = model ? 'home' : 'scope',
    timer,
    samples;
  const key = (k) => $(`[data-vn="${k}"]`);
  if (!model) tabs.hidden = true;
  const stepText = () => t('Step', 'පියවර') + ' ' + (state.index + 1) + ' / ' + job.actions.length;
  const value = () => (explore ? state.trialValue : state.value);
  const range = () =>
    explore ? e : !state.finished && state.action.kind === 'dial' ? state.action : null;
  const setting = () =>
    range() ? { min: range().min, max: range().max, step: range().step, value: value() } : null;
  const toggleLabels = (a) => a.labels ?? [t('Coil', 'දඟරය'), t('Load', 'භාරය')];
  function display(a, v) {
    if (a.kind === 'tool') return tr(a.options[v]);
    if (a.kind === 'switches')
      return (
        a.describe?.(v, t) ??
        toggleLabels(a)
          .map((label, i) => label + ' ' + ((v >> i) & 1))
          .join(' · ')
      );
    if (a.kind === 'place') return a.pads?.[v] ?? String(v + 1);
    return (a.format?.(v) ?? v) + ' ' + (a.unit || '');
  }
  function redraw() {
    const a = state.action,
      v = value(),
      f = frame(lab, state, explore, !!timer);
    const flat = view === 'scope';
    host.classList.toggle('ldFlat', flat);
    card.hidden = !flat;
    $('.vnZoom').hidden = flat;
    tabs
      .querySelectorAll('button')
      .forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.vn === view));
    const text = range()
      ? display(range(), v)
      : state.finished
        ? 'OK'
        : a.kind === 'switches'
          ? toggleLabels(a)
              .map((label, i) => (a.labels ? label : ['K', 'L'][i]) + ((v >> i) & 1))
              .join(' ')
          : a.kind === 'place'
            ? state.done.length + ' / ' + a.count
            : 'ET ' + job.code;
    status.textContent = explore
      ? tr(e.input) + ' · ' + text
      : state.finished
        ? t('Complete', 'සම්පූර්ණයි')
        : stepText();
    if (flat) {
      model?.stop();
      lite.hidden = !!lab.panel;
      if (!lab.panel) drawLite(f.parts);
      readout.innerHTML =
        lab.panel?.(
          job.id,
          f.pose,
          f.value,
          f.done,
          t,
          matchMedia('(prefers-reduced-motion: reduce)').matches,
          !!timer,
          explore,
        ) ?? '';
      chart.innerHTML = explore ? graph(e, v, samples) : '';
    }
    host.querySelectorAll('[data-port]').forEach((btn) => btn.remove());
    if (!flat) {
      f.anchors.forEach((_, i) => {
        const label = a.labels?.[i] ?? a.pads?.[i] ?? i + 1;
        host.insertAdjacentHTML(
          'beforeend',
          b('pin' + i, label, 'fieldPin', `data-port ${state.done.includes(i) ? 'disabled' : ''}`),
        );
      });
      model.draw(f, text, setting(), state.index + 1, job.actions.length);
    }
    if (range()) {
      inputs.querySelector('input').value = v;
      inputs.querySelector('output').textContent = text;
      key('less').disabled = v <= range().min;
      key('more').disabled = v >= range().max;
    }
    if (!explore && !state.finished && a.kind === 'switches') {
      const names = a.names?.(t);
      toggleLabels(a).forEach((label, i) => {
        const on = (v >> i) & 1,
          btn = inputs.querySelector(`[data-vn="pin${i}"]`);
        btn.textContent = [label, names?.[i], a.states?.[on] ?? on]
          .filter((x) => x != null)
          .join(' · ');
        btn.setAttribute('aria-pressed', !!on);
      });
    }
    $('.mtStep').textContent = '★ ' + earned(state.errors) + ' / 3';
    $('.vnMeter').hidden = !explore;
    if (explore) {
      const result = +e.evaluate(v).toFixed(3);
      $('.vnMeter').innerHTML =
        `<div>${tr(e.input)}<b>${text}</b></div><div>${tr(e.output)}<b>${result}</b></div>`;
      key('sample').disabled = samples.includes(v);
    }
  }
  function adjust(n) {
    const r = range();
    if (!r) return;
    const next = +Math.min(
      r.max,
      Math.max(r.min, r.min + Math.round((n - r.min) / r.step) * r.step),
    ).toFixed(5);
    if (explore) state.trialValue = next;
    else state.value = next;
    redraw();
  }
  function stopSweep() {
    clearInterval(sweep);
    sweep = null;
    if (key('sweep')) key('sweep').textContent = '▶ ' + t('Run', 'ධාවනය');
  }
  function stop() {
    stopSweep();
    clearTimeout(timer);
    timer = null;
  }
  function answer(choice) {
    if (explore || state.finished) return;
    const a = state.action;
    const verdict = submit(job, state, choice);
    if (verdict === 'retry') {
      note.classList.add('vnWarn');
      showCorrection(note, workshopCorrection(a, choice, state.done, t), t);
      redraw();
      return;
    }
    stop();
    if (verdict === 'complete' && !locked) saveScore?.(state.score);
    render();
    if (verdict === 'partial') note.textContent = state.done.length + ' / ' + a.count;
    else $('.vnTitle').focus({ preventScroll: true });
  }
  function render() {
    const a = state.action,
      r = range(),
      finished = state.finished && !explore;
    note.classList.remove('vnWarn');
    const heading = explore
      ? t('Experiment', 'අත්හදා බලන්න')
      : finished
        ? t('Lab complete', 'වැඩය නිමයි')
        : stepText();
    $('.vnTitle').innerHTML = `<h2>${heading}</h2><p></p>`;
    $('.vnTitle p').textContent =
      explore || finished ? t(job.why, job.theorySi || job.why) : tr(a.prompt);
    inputs.replaceChildren();
    const buttons = [];
    if (r) {
      inputs.innerHTML = `<label>${explore ? tr(e.input) : t('Setting', 'අගය')}<output></output></label><div class="vnRange">${b('less', '−')}<input aria-label="${t('Setting', 'අගය')}" type="range" min="${r.min}" max="${r.max}" step="${r.step}">${b('more', '+')}</div>`;
      inputs.querySelector('input').oninput = (ev) => adjust(ev.target.valueAsNumber);
    }
    if (explore) {
      note.textContent =
        e.formula +
        ' · ' +
        t(
          'Run to vary the input. Open Instrument to see the graph.',
          'ආදානය වෙනස් කිරීමට ධාවනය කරන්න. ප්‍රස්තාරය සඳහා මිනුම් බලන්න.',
        );
      if (!model) note.textContent = e.formula;
      buttons.push(b('sweep', '▶ ' + t('Run', 'ධාවනය'), 'vnSub'));
      buttons.push(b('sample', t('Record reading', 'පාඨාංකය සටහන් කරන්න'), 'vnMain'));
      if (samples.length) {
        inputs.insertAdjacentHTML(
          'beforeend',
          `<table><thead><tr><th>${tr(e.input)}</th><th>${tr(e.output)}</th></tr></thead><tbody>${samples.map((n) => `<tr><td>${display(e, n)}</td><td>${+e.evaluate(n).toFixed(3)}</td></tr>`).join('')}</tbody></table>`,
        );
      }
    } else if (finished) {
      note.textContent = locked
        ? base.textContent
        : t(
            'Review your measurements and explanations below.',
            'ඔබේ මිනුම් සහ පැහැදිලි කිරීම් පහතින් බලන්න.',
          );
      inputs.innerHTML = state.log
        .map(
          ({ action: a, answer }, i) =>
            `<details><summary>${i + 1} · ${a.kind === 'switches' ? display(a, answer[0]) : [...new Set(answer)].map((n) => display(a, n)).join(' · ')}</summary><p>${tr(a.reason)}</p></details>`,
        )
        .join('');
      buttons.push(b('report', t('Save report', 'වාර්තාව ගන්න'), 'vnSub'));
      buttons.push(b('exit', t('Back to jobs', 'වැඩ ලැයිස්තුවට'), 'vnMain'));
    } else {
      note.textContent = state.log.length
        ? '✓ ' + tr(state.log.at(-1).action.reason)
        : t(
            'Use the model or controls to test each step.',
            'එක් එක් පියවර පරීක්ෂා කිරීමට ආකෘතිය හෝ පාලක භාවිතා කරන්න.',
          );
      if (a.kind === 'tool') {
        const order = [...a.options.keys()];
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        inputs.innerHTML = order.map((i) => b('pick' + i, tr(a.options[i]), 'vnSub')).join('');
      } else if (a.kind === 'place' || a.kind === 'switches') {
        const labels =
          a.kind === 'place'
            ? Array.from({ length: a.count }, (_, i) => a.pads?.[i] ?? '+ ' + (i + 1))
            : toggleLabels(a);
        inputs.innerHTML = `<div class="fieldKeys">${labels.map((label, i) => b('pin' + i, label, 'vnSub', state.done.includes(i) ? 'disabled' : '')).join('')}</div>`;
      } else if (a.kind === 'reading') {
        inputs.innerHTML = `<label><input aria-label="${t('Reading', 'පාඨාංකය')}" type="number" step="any" inputmode="${a.target < 0 ? 'text' : 'decimal'}" required>${a.unit}</label>`;
        inputs.querySelector('input').onkeydown = (ev) => {
          if (ev.key === 'Enter') {
            ev.preventDefault();
            act('check');
          }
        };
      }
      if (a.pulseMs)
        buttons.push(b('pulse', '▶ ' + t('Trigger pulse', 'ස්පන්දනය ලබාගන්න'), 'vnSub'));
      if (!['place', 'tool'].includes(a.kind))
        buttons.push(b('check', t('Check', 'පරීක්ෂා කරන්න') + ' →', 'vnMain'));
      buttons.push(b('hint', t('Hint', 'ඉඟියක්'), 'vnSub'));
    }
    buttons.push(
      b(
        'explore',
        explore ? t('Return to lab', 'නැවත වැඩයට') : t('Experiment', 'අත්හදා බලන්න'),
        'vnSub',
      ),
    );
    $('.vnActions').innerHTML = buttons.join('');
    redraw();
    panel.scrollTop = 0;
  }
  function reset() {
    stop();
    explore = false;
    samples = [];
    state = newSession(job);
    state.trialValue = e.start;
    if (model) {
      view = 'home';
      model.view(view);
    }
    render();
  }
  function close() {
    stop();
    model?.dispose();
    model = null;
    d.close();
    d.remove();
  }
  function act(k) {
    if (k === 'exit') {
      close();
      back?.(true);
      return;
    }
    if (k === 'reset') return reset();
    if (k === 'explore') {
      stop();
      explore = !explore;
      view = model ? 'home' : 'scope';
      render();
      model?.view(view);
      return;
    }
    if (k in views) {
      view = k;
      redraw();
      if (k !== 'scope') model.view(k);
      return;
    }
    if (k === 'in' || k === 'out') return model?.view(k);
    if (k === 'more' || k === 'less')
      return adjust(value() + (k === 'more' ? 1 : -1) * (range()?.step || 0));
    if (explore) {
      if (k === 'sweep') {
        if (sweep) return stopSweep();
        key('sweep').textContent = 'Ⅱ ' + t('Pause', 'නවතන්න');
        adjust(e.min);
        const stride = Math.max(1, Math.ceil((e.max - e.min) / e.step / 55));
        sweep = setInterval(
          () => {
            adjust(value() + e.step * stride);
            if (value() >= e.max) stopSweep();
          },
          Math.min(620, Math.max(105, (4900 * e.step) / (e.max - e.min))),
        );
        return;
      }
      if (k === 'sample' && !samples.includes(value())) {
        stopSweep();
        samples.push(value());
        render();
      }
      return;
    }
    if (k === 'report' && state.finished) {
      const rows = [title, 'ET ' + job.code + ' · ★ ' + state.score + ' / 3', base.textContent, ''];
      for (const { action: a, answer } of state.log)
        rows.push(
          tr(a.prompt),
          [...new Set(answer)].map((n) => display(a, n)).join(' · '),
          tr(a.reason),
          '',
        );
      if (samples.length)
        rows.push(
          e.formula,
          tr(e.input) + ' → ' + tr(e.output),
          ...samples.map((n) => display(e, n) + ' → ' + +e.evaluate(n).toFixed(3)),
        );
      const url = URL.createObjectURL(
        new Blob([rows.join('\n')], { type: 'text/plain;charset=utf-8' }),
      );
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ET-' + job.code + '-' + d.lang + '.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      return;
    }
    if (state.finished) return;
    const a = state.action;
    if (k === 'hint') {
      note.classList.remove('vnWarn');
      note.textContent = tr(a.hint);
      note.scrollIntoView({ block: 'nearest' });
    }
    if (k === 'pulse' && !timer && a.pulseMs) {
      key(k).disabled = true;
      timer = setTimeout(() => {
        timer = null;
        key(k).disabled = false;
        redraw();
      }, a.pulseMs);
      redraw();
    }
    if (k.startsWith('pick')) return answer(+k.slice(4));
    if (k.startsWith('pin')) {
      const i = +k.slice(3);
      if (a.kind === 'place') return answer(i);
      state.value = a.toggle ? a.toggle(state.value, 1 << i) : state.value ^ (1 << i);
      redraw();
    }
    if (k === 'check') {
      if (a.kind === 'reading') {
        const input = inputs.querySelector('input');
        if (!input.reportValidity()) return;
        state.value = input.valueAsNumber;
      }
      answer(state.value);
    }
  }
  d.onclick = (ev) => {
    const button = ev.target.closest('[data-vn]');
    if (button && !button.disabled) act(button.dataset.vn);
  };
  d.oncancel = (ev) => {
    ev.preventDefault();
    act('exit');
  };
  reset();
  return close;
}
