import { dustpanView } from './dustpan-view.js';
import { job, newDustpan, steps, layout, ranges, sliders, dustpanAction } from './dustpan-state.js';
import './dustpan.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openDustpan({ t, saveScore, storage, locked, back }) {
  const s = newDustpan(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Dustpan assembly', 'දූවිලි තැටිය එකලස් කිරීම');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-dustpan="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab dustpanLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 8.5.3</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="dustpanChart"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('detail', t('Detail', 'විස්තර'))}${b('screen', t('Plan', 'සැලැස්ම'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('MANUFACTURING', 'නිෂ්පාදන තාක්ෂණය') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Sheet metal dustpan', 'තුනී තහඩු දූවිලි තැටිය')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead" aria-live="polite"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation only · Grade 12 · p. 42', 'ආකෘතියක් පමණි · 12 ශ්‍රේණිය · පි. 42')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('button[data-dustpan="' + k + '"]');
  const model = dustpanView(stage, act, s);
  const views = ['home', 'top', 'detail', 'screen'];
  let view;
  const preview = locked
    ? t('Finish 8.5.2 to save stars here.', 'මෙහි තරු සුරැකීමට 8.5.2 නිම කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const row = (html) => '<div class="rmChoices">' + html + '</div>';
  const item = (name, value) => `<div><span>${name}</span><b>${value}</b></div>`;

  const button = (key, label) => b(key, label, 'mtSecondary');

  function show(k) {
    view = model ? k : 'screen';
    stage.classList.toggle('scFlat', view === 'screen');
    $('.mtViewport > .mtTools').style.display = view === 'screen' ? 'none' : '';
    $('.mtFoot').style.display = model ? '' : 'none';
    for (const id of views) btn(id).setAttribute('aria-pressed', view === id);
    if (view !== 'screen') model.view(view);
  }

  const tr = (text) => t(...text.split(' / '));

  const a = job.actions;
  const guide = {
    demo: [
      t('From sheet to pan', 'තහඩුවෙන් තැටියක්'),
      t(
        'Slide back to unfold the pan. Watch the two gold-coloured tabs wrap around the corners as you fold it again.',
        'තැටිය දිග හැරීමට පාලකය පසුපසට ගෙන යන්න. නැවත නමන විට රන් පැහැති පටි දෙක මුලු වටා නැමෙන හැටි බලන්න.',
      ),
    ],
    width: [t('Size the blank', 'තහඩුවේ පළල සොයන්න'), tr(a[0].prompt)],
    tabs: [t('Read the pattern', 'විකසනය බලන්න'), tr(a[1].prompt)],
    trim: [
      t('Keep the two tabs', 'සම්බන්ධක පටි දෙක තබන්න'),
      t(
        'Select the two striped offcuts on the card or use the buttons. Leave the gold tabs and the dashed fold lines intact.',
        'කාඩ් ආදර්ශයේ ඉරි සහිත ඉවතලන කොටස් දෙක හෝ අදාළ බොත්තම් තෝරන්න. රන් පැහැති පටි හා නැමුම් රේඛා ඉතිරි කරන්න.',
      ),
    ],
    fold: [
      t('Form the tray', 'තැටිය නමන්න'),
      t(
        'The model now has smooth, folded rims. Move the slider to raise both sides, then the back. Finish by wrapping the tabs against the sides.',
        'ආදර්ශයේ දාර දැන් සුමටව නමා ඇත. පාලකයෙන් පැති දෙකත් පසුව පිටුපසත් ඔසවන්න. අවසානයේ පටි දෙක පැති මතට නමන්න.',
      ),
    ],
    join: [
      t('Join both corners', 'මුලු දෙක යා කරන්න'),
      tr(a[2].prompt) +
        ' ' +
        t('Tap the green targets or use the buttons.', 'කොළ ලකුණු හෝ බොත්තම් තෝරන්න.'),
    ],
    handle: [
      t('Centre the handle', 'මිට මැදට ගන්න'),
      t(
        'Line up the grip with the centre of the base. An offset of zero puts the same width on either side.',
        'මිට පතුලේ මැද රේඛාව සමඟ පෙළගස්වන්න. විස්ථාපනය ශුන්‍ය විට දෙපස පළල සමානයි.',
      ),
    ],
    sweep: [
      t('Test the front lip', 'ඉදිරි දාරය පරීක්ෂා කරන්න'),
      t(
        'Sweep once with the lip raised. Then close the gap and sweep again. Where do the grains end up?',
        'ඉදිරි දාරය ඔසවා එක් වරක් අතුගාන්න. පසුව පරතරය නැති කර නැවත අතුගාන්න. කුඩා කැට නවතින්නේ කොහේද?',
      ),
    ],
    inspect: [t('Inspect the finished pan', 'නිමි තැටිය පරීක්ෂා කරන්න'), tr(a[3].prompt)],
    won: [
      t('Dustpan complete', 'දූවිලි තැටිය නිමයි'),
      t(
        'Both tabs hold the corners together. The centred grip keeps the tray balanced and the flat front lip lets the grains slide in.',
        'සම්බන්ධක පටි දෙකෙන් මුලු සවි වේ. මැද පිහිටි මිටින් තැටිය සමබර වේ. සමතල ඉදිරි දාරය මතින් කැට ඇතුළට යයි.',
      ),
    ],
  };
  const wrong = {
    width: tr(a[0].reason),
    tabs: tr(a[1].reason),
    join: tr(a[2].reason),
    inspect: tr(a[3].reason),
    trim: t(
      'Remove both striped pieces so the tabs can turn without overlapping the waste.',
      'පටි නැමීමට ඉරි සහිත කොටස් දෙකම ඉවත් කරන්න.',
    ),
    fold: t(
      'Finish all three bends. Each tab must sit flush against a side before it can be joined.',
      'නැමුම් තුනම අවසන් කරන්න. සවි කිරීමට පෙර පටි පැතිවලට ගැළපිය යුතුයි.',
    ),
    handle: t(
      'Move the grip to 0 mm. The two edges will each be 100 mm from its centre.',
      'මිට 0 mm වෙත ගෙන යන්න. එවිට මැද සිට දාර දෙකටම 100 mm බැගින් වේ.',
    ),
    sweep: t(
      'Compare a raised lip with a flat one. Sweep at both settings and finish at 0 mm.',
      'එසවුණු හා සමතල දාර සසඳන්න. දෙවරම අතුගා අවසානයේ 0 mm තබන්න.',
    ),
  };
  const names = {
    width: t('Width', 'පළල'),
    progress: t('Fold', 'නැමුම'),
    fold: t('Fold', 'නැමුම'),
    offset: t('Offset', 'විස්ථාපනය'),
    gap: t('Lip gap', 'පරතරය'),
  };
  function slider(id) {
    const [min, max, step] = ranges[id];
    return `<label>${names[id]}<input type="range" name="${id}" min="${min}" max="${max}" step="${step}"><output></output></label>`;
  }
  function plan(f) {
    // Isometric projection of the same hinges used on the bench.
    const r = Math.PI / 180,
      x = 100,
      y = 40,
      project = ([u, v, w]) => [u - 0.38 * w, 0.65 * w - v];
    const poly = (points, fill, stroke = '#183d48') =>
      '<polygon points="' +
      points.map(project).join(' ') +
      '" fill="' +
      fill +
      '" stroke="' +
      stroke +
      '" stroke-width="1.2"/>';
    const label = (u, v, txt) =>
      `<text fill="${v > 100 ? 'white' : '#112f3b'}" x="${u}" y="${v}">${txt}</text>`;
    const dot = (p, color, size) => {
      const [u, v] = project(p);
      return `<circle cx="${u}" cy="${v}" r="${size}" fill="${color}" stroke="#173f4c"/>`;
    };
    const base = (u, z) => [u, 0, z],
      side = (d, z) => [d * (x + y * Math.cos(f.side * r)), y * Math.sin(f.side * r), z];
    const rear = (u, h = y) => [u, h * Math.sin(f.rear * r), -h * Math.cos(f.rear * r)];
    const flap = (d, h) =>
      rear(d * (x + 22 * Math.cos(f.tab * r)), h).map(
        (v, i) =>
          v +
          [
            0,
            22 * Math.sin(f.tab * r) * Math.cos(f.rear * r),
            22 * Math.sin(f.tab * r) * Math.sin(f.rear * r),
          ][i],
      );
    const lip = (u) => [u, f.gap, 150];
    let body =
      poly([base(-x, 0), base(x, 0), base(x, 130), base(-x, 130)], '#d7e4e8') +
      poly([base(-x, 130), base(x, 130), lip(x), lip(-x)], '#9fb5bf') +
      poly([base(-x, 0), base(x, 0), rear(x), rear(-x)], '#b8ccd2');
    for (const [i, d] of [-1, 1].entries()) {
      body += poly([base(d * x, 0), base(d * x, 130), side(d, 130), side(d, 0)], '#83b3c2');
      body += poly([base(d * x, 0), rear(d * x), flap(d, y), flap(d, 0)], '#f4b34e');
      if (f.pattern && !s.cut[i])
        body += poly(
          [rear(d * 122), rear(d * 140), base(d * 140, 0), base(d * 122, 0)],
          'url(#offcut)',
        );
      if (f.rivets[i] || s.stage === 'join')
        body += dot([d * 100, 20, 11], f.rivets[i] ? 'white' : '#10edbe', 6);
    }
    if (f.pattern) body += label(-29, 50, '200 mm') + label(-149, 50, '40') + label(91, 50, '40');
    if (s.stage === 'width')
      body +=
        `<path stroke="#ffbb45" stroke-width="3" fill="none" d="M${-57 - s.width / 2} 104v10h${s.width}v-10"/>` +
        label(-57, 135, s.width + ' mm');
    if (f.handle)
      body += `<path d="M${f.offset} -24l34 -83" stroke="#1ba699" stroke-width="21" stroke-linecap="round"/><path d="M${f.offset} -24l34 -83" stroke="#ffb456" stroke-width="18" stroke-dasharray="6 82"/>`;
    if (s.stage === 'sweep') {
      const inside = s.swept && f.gap === 0;
      for (let i = -5; i <= 5; i++)
        body += dot(
          [i * 12, inside ? 2 : 0, (inside ? 85 : s.swept ? 141 : 175) + 4 * Math.sin(i)],
          inside ? '#078679' : s.swept ? '#876d39' : '#ffb735',
          4,
        );
    }
    $('.dustpanChart').innerHTML =
      `<svg role="img" aria-label="${guide[s.stage][0]}" viewBox="-232 -133 420 302"><defs><pattern id="offcut" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(35)"><rect width="8" height="8" fill="#c94726"/><rect width="3" height="8" fill="#ffb58f"/></pattern></defs>${body}</svg>`;
  }

  function sync() {
    const k = s.stage,
      f = layout(s),
      id = sliders[k];
    if (id) {
      $('input').value = s[id];
      $('output').textContent = s[id] + (['progress', 'fold'].includes(id) ? '%' : ' mm');
    }
    $('.mtState').textContent = guide[k][0];
    const distance = (n) => n + ' mm';
    const pair = (first, second) => item(t('Left', 'වම'), first) + item(t('Right', 'දකුණ'), second);
    const two = (flags, key) => {
      flags.forEach((flag, i) => {
        btn(key + i).disabled = flag;
        btn(key + i).setAttribute('aria-pressed', flag);
      });
      return pair(...flags.map((flag) => (flag ? '✓' : '—')));
    };
    let read;
    if (k === 'trim') read = two(s.cut, 'waste');
    else if (k === 'join') read = two(s.rivets, 'rivet');
    else if (k === 'demo' || k === 'fold')
      read =
        item(
          t('Sides · Back', 'පැති · පිටුපස'),
          Math.round(f.side) + '° · ' + Math.round(f.rear) + '°',
        ) + item(t('Tabs', 'පටි'), Math.round(f.tab) + '°');
    else if (k === 'handle') read = pair(distance(100 + s.offset), distance(100 - s.offset));
    else if (k === 'sweep')
      read =
        item(names.gap, distance(f.gap)) +
        item(t('Collected', 'එකතු විය'), !s.swept ? '—' : s.gap ? t('No', 'නැත') : t('Yes', 'ඔව්'));
    else read = item(t('Base', 'පතුල'), '200 mm') + item(t('Two sides', 'පැති දෙක'), '2 × 40 mm');
    $('.rmRead').innerHTML = read;
    if (k === 'sweep') {
      const lift = s.gap ? 8 + 3 * s.gap : 0,
        x = !s.swept ? 236 : lift ? 135 : 60;
      const y = !s.swept || lift ? 49 : 42;
      $('.dpSection').innerHTML = `
 <path d="M10 53H310" stroke="#a0bbc4" stroke-width="2"/>
 <path d="M10 49H96L177 ${49 - lift}" stroke="#ecf2f8" stroke-width="6" fill="none" stroke-linejoin="round"/>
 <path d="M181 ${52 - lift}h19 M181 52h19 M191 ${52 - lift}V52" stroke="#53e0bd" stroke-width="2"/>
 <text x="213" y="26" fill="#7ffada">${s.gap} mm</text>
 ${[0, 1, 2, 3].map((i) => `<circle cx="${x + 8 * i}" cy="${y}" r="3" fill="#ffae33"/>`).join('')}
 `;
    }
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      wrong[s.note] ||
      {
        demo: saveScore
          ? t(
              'Explore the fold, then start with a flat card pattern.',
              'නැමුම බලා කාඩ් විකසනයෙන් අරඹන්න.',
            )
          : preview,
        width: tr(a[0].hint),
        tabs: tr(a[1].hint),
        trim: t(
          'The simulation smooths the edges and folds the rims after trimming.',
          'කපා අවසන් කළ පසු ආදර්ශයේ දාර සුමට කර නමයි.',
        ),
        join: tr(a[2].hint),
        inspect: tr(a[3].hint),
        fold: t('The target is 90° at each fold.', 'සෑම නැමුමක්ම 90° විය යුතුයි.'),
        sweep: s.swept
          ? s.gap
            ? t(
                'The grains slipped under the lip. Set the gap to 0 mm and try again.',
                'කැට දාරය යටට ගියා. පරතරය 0 mm කර නැවත අතුගාන්න.',
              )
            : s.tested
              ? t(
                  'The lip meets the surface. The grains slid into the tray.',
                  'දාරය මතුපිටට ගැළපේ. කැට තැටිය තුළට ගියා.',
                )
              : t(
                  'Now try a raised lip, then repeat at zero.',
                  'දැන් දාරය ඔසවා පරීක්ෂා කර නැවත 0 mm දී අතුගාන්න.',
                )
          : t('Compare both results before inspection.', 'පරීක්ෂාවට පෙර ප්‍රතිඵල දෙක සසඳන්න.'),
        won: saveScore && storage?.() ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.') : preview,
      }[k] ||
      '';
    if (k === 'sweep') btn('check').disabled = !(s.tested && s.swept && s.gap === 0);
    if (view === 'screen') plan(f);
    else model.update();
  }
  function render() {
    const k = s.stage;
    const badge =
      k === 'demo'
        ? t('Explore', 'ගවේෂණය')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : steps.indexOf(k) + 1 + ' / ' + steps.length;
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${guide[k][0]}</h3><p>${guide[k][1]}</p>`;
    const choices = (id, order) =>
      order.map((i) => button('ans' + i, tr(a[id].options[i]))).join('');
    const sides = (key, l, r) => row(b(key + '0', l, 'scTrigger') + b(key + '1', r, 'scTrigger'));
    $('.scControls').innerHTML =
      (sliders[k] ? slider(sliders[k]) : '') +
      ({
        tabs: choices(1, [1, 0, 2]),
        inspect: choices(3, [2, 1, 0]),
        trim: sides('waste', t('Trim left', 'වම කපන්න'), t('Trim right', 'දකුණ කපන්න')),
        join: sides('rivet', t('Left rivet', 'වම් රිවට් ඇණය'), t('Right rivet', 'දකුණු රිවට් ඇණය')),
        sweep:
          '<svg class="dpSection" viewBox="0 0 320 64" aria-hidden="true"></svg>' +
          button('brush', t('Sweep grains', 'කැට අතුගාන්න')),
      }[k] || '');
    const labels = {
      trim: t('Finish edges', 'දාර නිම කරන්න'),
      handle: t('Secure handle', 'මිට සවි කරන්න'),
      sweep: t('Inspect', 'පරීක්ෂා කරන්න'),
    };
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : ['tabs', 'inspect'].includes(k)
            ? ''
            : b('check', (labels[k] || t('Check', 'පරීක්ෂා කරන්න')) + ' →', 'mtMain');
    sync();
  }
  function act(k, value) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) {
      show(k);
      sync();
      return;
    }
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage;
    dustpanAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset') show('home');
      else if (view !== 'screen')
        show(['width', 'tabs', 'trim', 'handle'].includes(s.stage) ? 'top' : 'home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else sync();
    if (s.note) $('.mtNotice').scrollIntoView({ block: 'nearest' });
  }
  function close(jobs = false) {
    if (!d.isConnected) return;

    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.oninput = (e) => {
    if (e.target.type === 'range') act(e.target.name, Number(e.target.value));
  };
  d.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.dustpan;
    if (k) act(k);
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
