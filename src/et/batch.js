import { metrologyPanel } from './metrology-panel.js';
import { batchView } from './batch-view.js';
import { chart, downloadSheet } from './batch-chart.js';
import {
  job,
  newBatch,
  stages,
  question,
  capacity,
  limits,
  fixed,
  totals,
  operating,
  free,
  goal,
  ready,
  batchAction,
} from './batch-state.js';
import { earned } from './workshop.js';
import './batch.css';

export function openBatch({ t, saveScore, storage, locked, back }) {
  const s = newBatch(),
    tr = (v) => t(...v.split(' / '));
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළින්'),
    line: t('Line', 'පෙළ'),
    chart: t('Costs', 'පිරිවැය'),
  };
  const { d, $, b } = metrologyPanel(t, 'S10', t('Tray pricing', 'නිෂ්පාදන පිරිවැය'), views, {
    topic: t('Manufacturing', 'නිෂ්පාදනය'),
    page: job.page,
  });
  d.classList.add('btPrice');
  const stage = $('.mtStage'),
    model = batchView(stage, act, s);
  const btn = (id) => $('[data-vn="' + id + '"]');
  const sold = t('Trays sold', 'විකුණූ තැටි'),
    revenue = t('Revenue', 'ආදායම'),
    cost = t('Total cost', 'මුළු පිරිවැය');
  const unit = t('Contribution', 'දායකය'),
    balance = t('Balance', 'ශේෂය');
  const price = t('Sale price', 'විකුණුම් මිල'),
    variable = t('Unit cost', 'ඒකක වැය'),
    fixedLabel = t('Setup', 'ආරම්භය');
  const money = (n) => (n < 0 ? '−' : '') + t('Rs ', 'රු ') + Math.abs(n).toLocaleString('en-US');
  const preview = locked
    ? t('Finish S5 to save stars.', 'තරු සුරැකීමට S5 අවසන් කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const guide = {
    demo: [
      t('Price a tray order', 'තැටි මිල නියම කරන්න'),
      t(
        'Make one tray per sale. Tap +1 to send it down the line, or change the price and cost to test a different order.',
        'එක් අලෙවියකට එක් තැටියක් සාදන්න. +1 මඟින් තැටියක් යවන්න. මිල හා වැය වෙනස් කර බලන්න.',
      ),
    ],
    fixed: [t('Find the fixed cost', 'ස්ථාවර වැය තෝරන්න')],
    unit: [t('What does one sale cover?', 'එක් තැටියක දායකය')],
    predict: [t('Predict break-even', 'සමච්ඡේදනය සොයන්න')],
    recover: [
      t('Recover the setup cost', 'ආරම්භක වැය පියවන්න'),
      t(
        'Sell 12 trays. Watch the balance approach zero. Compare the two lines in Costs.',
        'තැටි 12 ක් විකුණන්න. ශේෂය බින්දුවට ළඟා වන ආකාරය බලන්න. පිරිවැය දසුනේ රේඛා දෙක සසඳන්න.',
      ),
    ],
    fill: [
      t('Complete the order', 'ඇණවුම නිම කරන්න'),
      t(
        'The first 12 trays covered setup. Send the remaining eight to complete the order of 20.',
        'පළමු තැටි 12 න් ආරම්භක වැය පියවුණා. ඉතිරි තැටි අට යවා ඇණවුම නිම කරන්න.',
      ),
    ],
    surplus: [t('Calculate the surplus', 'අතිරික්තය ගණනය කරන්න')],
    rise: [t('Material costs rise', 'ද්‍රව්‍ය වැය ඉහළ යයි')],
    verify: [
      t('Check the new target', 'නව ඉලක්කය බලන්න'),
      t(
        'Run a fresh batch at Rs 500 per tray. Sell 15 trays and verify that revenue equals total cost.',
        'තැටියකට රු 500 බැගින් නව කාණ්ඩයක් සාදන්න. තැටි 15 ක් විකුණා ආදායම හා මුළු වැය සමාන දැයි බලන්න.',
      ),
    ],
    won: [
      t('Pricing complete', 'පිරිවැය ගණනය අවසන්'),
      t(
        'The higher unit cost moved break-even from 12 to 15 sales. Try a new price or save your cost sheet.',
        'ඒකක වැය ඉහළ යාමෙන් සමච්ඡේදනය තැටි 12 සිට 15 දක්වා ඉහළ ගියා. නව මිලක් යොදා බලන්න හෝ පිරිවැය පත්‍රය සුරකින්න.',
      ),
    ],
  };
  const names = { unit, predict: sold, surplus: t('Surplus', 'අතිරික්තය'), rise: sold };
  const cell = (name, v) => '<div><span>' + name + '</span><b>' + v + '</b></div>';
  const main = (id, label) => b(id, label + ' →', 'vnMain');
  const status = $('.vnStatus'),
    panel = $('.mtPanel');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let view,
    frame = 0,
    pending = 0,
    busy = false;
  function show(id) {
    view = model ? id : 'chart';
    const flat = view === 'chart';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    $('.vnDock').hidden = !model;
    for (const id of Object.keys(views)) btn(id).setAttribute('aria-pressed', id === view);
    if (!flat) model.view(view);
  }
  function slider(id, name) {
    const { min, max, step } = limits(s, id);
    return (
      '<label for="bp-' +
      id +
      '">' +
      name +
      '<output data-for="' +
      id +
      '"></output></label><div class="vnRange">' +
      b('less-' + id, '−', '', 'aria-label="' + name + ' − ' + step + '"') +
      '<input id="bp-' +
      id +
      '" name="' +
      id +
      '" min="' +
      min +
      '" max="' +
      max +
      '" step="' +
      step +
      '" type="range">' +
      b('more-' + id, '+', '', 'aria-label="' + name + ' + ' + step + '"') +
      '</div>'
    );
  }
  function render() {
    const k = s.stage,
      a = job.actions[question[k]];
    d.dataset.step = k;
    $('.mtStep').textContent =
      k === 'demo'
        ? t('Explore', 'ගවේෂණය')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : stages.indexOf(k) + 1 + ' / ' + stages.length;
    $('.vnTitle').innerHTML =
      '<h2>' + guide[k][0] + '</h2><p>' + (a ? tr(a.prompt) : guide[k][1]) + '</p>';
    $('.vnInputs').innerHTML = operating(s)
      ? '<div class="bpTotals"></div><div class="bpButtons">' +
        b('undo', '−1', 'vnSub') +
        b('sell', t('Sell +1', 'විකුණන්න +1'), 'vnMain') +
        b('five', '+5', 'vnSub') +
        b('clear', '↺', 'vnSub', 'aria-label="' + t('Clear sales', 'අලෙවිය යළි අරඹන්න') + '"') +
        '</div>' +
        (free(s) ? slider('price', price) + slider('cost', variable) : b('auto', '', 'vnSub'))
      : k === 'fixed'
        ? [1, 0, 2].map((i) => b('ans' + i, tr(a.options[i]), 'vnSub')).join('')
        : slider('answer', names[k]);
    $('.vnActions').innerHTML =
      k === 'demo'
        ? main('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න'))
        : k === 'won'
          ? main('jobs', t('Finish', 'අවසන් කරන්න'))
          : k === 'fixed'
            ? ''
            : main('check', operating(s) ? t('Continue', 'ඉදිරියට') : t('Check', 'පරීක්ෂා කරන්න'));
    $('.mtBase').innerHTML = free(s)
      ? b('save', t('↓ Save cost sheet', '↓ පිරිවැය පත්‍රය'), 'vnSub')
      : '';
    $('.mtBase').append(
      k === 'won'
        ? saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : preview
        : t('Simulation · S10 · p. 77', 'ආදර්ශය · S10 · පි. 77'),
    );
    sync();
  }
  function sync() {
    const k = s.stage,
      r = totals(s),
      active = operating(s);
    status.textContent = sold + '   ' + s.sold + ' / ' + capacity;
    const meter = $('.vnMeter');
    meter.innerHTML = active
      ? cell(sold, s.sold + ' / ' + capacity) + cell(balance, money(r.balance))
      : k === 'fixed' || k === 'unit'
        ? cell(price, money(s.price)) + cell(variable, money(s.cost))
        : k === 'surplus'
          ? cell(unit, money(r.unit)) + cell(sold, s.sold)
          : k === 'rise'
            ? cell(price, money(s.price)) + cell(fixedLabel, money(fixed))
            : cell(unit, money(r.unit)) + cell(fixedLabel, money(fixed));
    meter.dataset.balance = !active
      ? ''
      : r.balance < 0
        ? 'loss'
        : r.balance > 0
          ? 'profit'
          : 'even';
    for (const range of d.querySelectorAll('.vnRange input')) {
      const id = range.name;
      range.value = s[id];
      const value =
        id === 'answer' && (k === 'predict' || k === 'rise') ? String(s[id]) : money(s[id]);
      range.setAttribute('aria-valuetext', value);
      $('[data-for="' + id + '"]').textContent = value;
      btn('less-' + id).disabled = range.value === range.min;
      btn('more-' + id).disabled = range.value === range.max;
    }
    const info = $('.vnNote');
    info.classList.toggle('vnWarn', !!s.note);
    if (active) {
      $('.bpTotals').innerHTML = cell(revenue, money(r.revenue)) + cell(cost, money(r.total));
      btn('undo').disabled = btn('clear').disabled = !s.sold;
      btn('sell').disabled = s.sold === capacity;
      btn('five').disabled = s.sold + 5 > capacity;
      if (free(s)) {
        const needed =
          r.needed === null
            ? t('No sales volume covers setup.', 'අලෙවියෙන් ආරම්භක වැය පියවිය නොහැක.')
            : t('Sales to cover setup', 'වැය පියවීමට අවශ්‍ය අලෙවිය') +
              ' · ' +
              r.needed +
              (r.needed > capacity ? t(' (over capacity)', ' (ධාරිතාව ඉක්මවයි)') : '');
        info.textContent =
          money(s.price) +
          ' − ' +
          money(s.cost) +
          ' = ' +
          money(r.unit) +
          ' ' +
          t('per tray.', 'තැටියකට.') +
          ' ' +
          needed;
      } else {
        const target = goal(s);
        btn('check').disabled = !ready(s);
        btn('auto').hidden = ready(s);
        btn('auto').textContent =
          s.sold < target
            ? t('Run to target', 'ඉලක්කය දක්වා යවන්න') + ' · ' + target
            : t('Return to target', 'ඉලක්කයට ආපසු') + ' · ' + target;
        info.textContent = ready(s)
          ? k === 'fill'
            ? t(
                'Each extra sale added Rs 250. Setup was already covered.',
                'සෑම අමතර අලෙවියකින්ම රු 250 එක් විය. ආරම්භක වැය දැනටමත් පියවා ඇත.',
              )
            : money(r.revenue) + ' − ' + money(r.total) + ' = ' + money(0)
          : s.sold > target
            ? t(
                'Past the target. Use −1 to remove a sale.',
                'ඉලක්කය ඉක්මවා ඇත. −1 මඟින් අලෙවියක් ඉවත් කරන්න.',
              )
            : money(s.sold * r.unit) + ' − ' + money(fixed) + ' = ' + money(r.balance);
      }
    } else {
      const a = job.actions[question[k]];
      info.textContent = tr(s.note ? a.reason : a.hint);
    }
    if (view === 'chart') $('.vnGraphic').innerHTML = chart(s, t);
    else if (!busy) model.update();
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    busy = false;
  }
  function run(n) {
    stop();
    const direction = Math.sign(n);
    const duration = direction < 0 ? 130 : n === 1 ? 820 : 355;
    if (reduced.matches || document.hidden) {
      for (let i = 0; i < Math.abs(n); i++) batchAction(s, n > 0 ? 'sell' : 'undo');
      sync();
      return;
    }
    function one() {
      const from = performance.now();
      busy = true;
      batchAction(s, direction > 0 ? 'sell' : 'undo');
      n -= direction;
      pending = n;
      sync();
      function animate(now) {
        const p = Math.max(0, Math.min(1, (now - from) / duration));
        if (view !== 'chart') model.update(direction > 0 ? p : 1);
        if (p < 1) {
          frame = requestAnimationFrame(animate);
          return;
        }
        if (n !== 0) one();
        else stop();
      }
      animate(from);
    }
    one();
  }
  function act(key, v) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');

    if (Object.hasOwn(views, key)) {
      show(key);
      sync();
      return;
    }
    if (key === 'in' || key === 'out') return model?.view(key);
    // Commit any remaining sales before a new command interrupts the animation.
    if (busy) {
      stop();
      while (pending !== 0) {
        batchAction(s, pending > 0 ? 'sell' : 'undo');
        pending -= Math.sign(pending);
      }
      sync();
    }
    if (key === 'save') return downloadSheet(s, t);
    if (/^(less|more)-/.test(key)) {
      const [dir, id] = key.split('-');
      v = s[id] + (dir === 'less' ? -1 : 1) * limits(s, id).step;
      key = id;
    }
    if (operating(s) && (key === 'five' || key === 'sell' || key === 'auto')) {
      const n = key === 'auto' ? goal(s) - s.sold : key === 'five' ? 5 : 1;
      if (n && s.sold + n <= capacity) return run(n);
      return;
    }
    stop();
    const before = s.stage;
    batchAction(s, key, v);
    if (before !== s.stage || key === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      show('home');
      render();
      panel.scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else sync();
    if (s.note) $('.vnNote').scrollIntoView({ block: 'nearest' });
  }
  function close(jobs = false) {
    if (!d.isConnected) return;
    stop();
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.onclick = (e) => {
    const el = e.target.closest('[data-vn]');
    if (el) act(el.dataset.vn);
  };
  d.oninput = (e) => {
    if (e.target.type === 'range') act(e.target.name, Number(e.target.value));
  };
  d.onkeydown = (e) => e.stopPropagation();
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  show('home');
  render();
  return close;
}
