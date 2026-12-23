import { labDialog } from './lab-dialog.js';
import { jobs } from './project.js';
import { projectFrame, evidence, replay } from './project-models.js';

export function openProject(id, t) {
  const build = id === 'buildRegister',
    job = jobs.find((j) => j.id === id),
    heading = t(...job.name.split('~'));
  const select = (key, label, values) =>
    `<strong>${label}</strong><div class="iotPresets" role="group" aria-label="${label}">${values.map((v, i) => `<button data-${key}="${i}">${v}</button>`).join('')}</div>`;
  const role = t('My contribution', 'මගේ දායකත්වය');
  const cue = t(
    '1 min · Problem and user     2 min · Live tests     1 min · Results     1 min · Limits and next steps',
    'විනාඩි 1 · ගැටලුව හා පරිශීලකයා    විනාඩි 2 · පරීක්ෂණ    විනාඩි 1 · ප්‍රතිඵල    විනාඩි 1 · සීමා හා ඉදිරි පියවර',
  )
    .split(/ {3,}/)
    .join('\n');
  const goal = t(
    'Each student can book each workshop once. A rejected request must leave the seat count unchanged.',
    'එක් සිසුවකුට එක් වැඩමුළුවක් වෙන් කළ හැක්කේ වරක් පමණි. ප්‍රතික්ෂේප කළ විට ආසන ගණන වෙනස් නොවිය යුතුයි.',
  );
  const limitation = t(
    'Bookings are temporary. Add a database with a unique (sid, wid) key, control access and test again after restarting.',
    'වෙන්කිරීම් තාවකාලිකයි. අනන්‍ය (sid, wid) යතුරක් සහිත දත්ත සමුදායක් එක් කර ප්‍රවේශය පාලනය කරන්න. නැවත ආරම්භ කර පරීක්ෂා කරන්න.',
  );
  const modes = [t('Seats only', 'ආසන පමණි'), t('Check pair first', 'පළමුව යුගලය බලන්න')];
  const rule = select('guard', t('Booking rule', 'වෙන්කිරීමේ නීතිය'), modes);
  const controls = build
    ? `<p>${t('Each workshop has two seats. Submit S1 W1 twice. Switch on the pair check to replay the same requests. Then try S2.', 'වැඩමුළුවකට ආසන දෙකයි. S1 W1 දෙවරක් යවන්න. යුගල පරීක්ෂාව සක්‍රිය කර එම ඉල්ලීම් නැවත බලන්න. ඉන්පසු S2 යවන්න.')}</p>
 ${rule}
 ${select('sid', t('Student · sid', 'සිසුවා · sid'), ['S1', 'S2', 'S3'])}
 ${select('wid', t('Workshop · wid', 'වැඩමුළුව · wid'), ['W1', 'W2'])}
 <div class="iotPresets"><button data-link></button><button data-undo>${t('Undo', 'අහෝසි කරන්න')}</button></div>`
    : `<p>${t('W1 has one seat. Run the tests, then switch rules to compare results.', 'W1 හි එක් ආසනයකි. පරීක්ෂණ කර නීතිය වෙනස් කර ප්‍රතිඵල සසඳන්න.')}</p>
 ${rule}
 <div class="iotPresets"><button data-link></button></div>
 <details style="margin-bottom:10px"><summary style="cursor:pointer">${t('Five-minute presentation', 'විනාඩි පහක ඉදිරිපත් කිරීම')}</summary><p style="white-space:pre-line">${cue}</p></details>
 <label for="project-role">${role}</label>
 <textarea id="project-role" rows="2" maxlength="400" style="display:block;width:100%;font:inherit;border:1px solid #bacee0;border-radius:8px;padding:8px;resize:vertical" placeholder="${t('What did you build or test?', 'ඔබ සෑදුවේ හෝ පරීක්ෂා කළේ කුමක්ද?')}"></textarea>
 <div class="iotPresets"><button data-report disabled>${t('Download test report', 'පරීක්ෂණ වාර්තාව බාගන්න')} ↓</button></div>`;
  const { d, $, canvas, paint } = labDialog(
    t,
    t('Project lab', 'ව්‍යාපෘති පුහුණුව') + ' · ' + job.topic,
    heading,
    `<h2>${heading}</h2>${controls}<div class="iotNote" aria-live="polite"></div>`,
  );
  const action = $('[data-link]'),
    log = $('.iotLog'),
    note = $('.iotNote');
  const runs = [evidence(false), evidence()];
  const headers = build
    ? [t('Input', 'ආදානය'), t('Seats only', 'ආසන පමණි'), t('Pair check', 'යුගල පරීක්ෂාව')]
    : [t('Input', 'ආදානය'), t('Expected', 'අපේක්ෂිත'), t('Actual', 'සැබෑ'), t('Test', 'තීරණය')];
  const format = (r) => r.result + ' · ' + r.left;
  const rowOf = (r) => [
    r.sid + ' ' + r.wid,
    r.expected + ' · ' + r.seats,
    format(r),
    r.pass ? 'PASS' : 'FAIL',
  ];
  const key = t('Response · free seats', 'ප්‍රතිචාරය · හිස් ආසන');
  const pair = (r) => r.sid + ' · ' + r.wid;
  let angle, frame, view, requests, selected, count;
  function table(rows) {
    log.innerHTML =
      '<table><caption style="text-align:left;margin-bottom:6px">' +
      key +
      '</caption><thead><tr>' +
      headers.map((h) => '<th>' + h + '</th>').join('') +
      '</tr></thead><tbody>' +
      rows
        .map(
          (r) =>
            '<tr>' +
            r
              .map(
                (cell, i) =>
                  '<td' + (i === 0 ? ' style="font-weight:bold"' : '') + '>' + cell + '</td>',
              )
              .join('') +
            '</tr>',
        )
        .join('') +
      '</tbody></table>';
  }
  function paintFrame() {
    const scene = projectFrame(view, angle);
    paint(scene.parts);
    scene.lettering(canvas, t);
  }
  function show(animate = false) {
    cancelAnimationFrame(frame);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (
      animate &&
      canvas.getBoundingClientRect().top < $('.iotHead').getBoundingClientRect().bottom - 2
    )
      d.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
    const start = performance.now();
    function move() {
      if (!d.open) return;
      view.k = animate && !still ? Math.min(1, (performance.now() - start) / 980) : 1;
      paintFrame();
      if (view.k < 1) frame = requestAnimationFrame(move);
    }
    move();
  }
  function form(animate = false) {
    for (const field of ['guard', 'sid', 'wid'])
      for (const el of d.querySelectorAll('[data-' + field + ']'))
        el.setAttribute('aria-pressed', Number(el.dataset[field]) === selected[field]);
    const input = ['S' + (selected.sid + 1), 'W' + (selected.wid + 1)];
    const old = replay(requests, 2, false),
      fixed = replay(requests, 2);
    const active = selected.guard ? fixed : old;
    const last = active.at(-1);
    const current = active.findLast((r) => r.wid === input[1]);
    const same = last && last.sid === input[0] && last.wid === input[1];
    view = {
      id,
      rows: current?.rows ?? 0,
      left: current?.left ?? 2,
      pair: input.join(' · '),
      result: same ? last.result : '',
    };
    action.textContent = t('Submit', 'යවන්න') + ' ' + input.join(' ');
    $('[data-undo]').disabled = !requests.length;
    let message = goal;
    if (last) {
      if (!selected.guard && old.at(-1).result !== fixed.at(-1).result)
        message = t(
          'Switch on the pair check to see what changes.',
          'වෙනස බැලීමට යුගල පරීක්ෂාව සක්‍රිය කරන්න.',
        );
      else if (last.result === 'DUPLICATE')
        message = t(
          'This pair already exists. Its seat count stays the same.',
          'මේ යුගලය දැනටමත් ඇත. ඉතිරි ආසන ගණන වෙනස් නොවේ.',
        );
      else if (last.result === 'FULL') message = t('No seat was available.', 'හිස් ආසනයක් නැත.');
      else if (old.at(-1).result === 'FULL')
        message = t(
          'Rejecting the earlier repeat kept this seat free.',
          'පෙර අනුපිටපත ප්‍රතික්ෂේප කළ නිසා මේ ආසනය ඉතිරි විය.',
        );
      else message = t('Try sending the same pair again.', 'එම යුගලය නැවත යවන්න.');
    }
    note.textContent = last ? pair(last) + ' → ' + format(last) + ' · ' + message : message;
    if (requests.length)
      table(old.map((r, i) => [r.sid + ' ' + r.wid, format(r), format(fixed[i])]));
    else log.textContent = 'Registration(sid, wid) · UNIQUE (sid, wid)';
    show(animate);
  }
  function present() {
    const tests = runs[selected.guard];
    for (const el of d.querySelectorAll('[data-guard]'))
      el.setAttribute('aria-pressed', Number(el.dataset.guard) === selected.guard);
    const done = count === tests.length;
    const last = tests[count - 1],
      next = tests[count];
    view = {
      id,
      count,
      tests,
      pair: last ? pair(last) : '–',
      result: last?.result ?? '–',
      left: last?.left ?? 1,
    };
    action.textContent = done
      ? t('Replay tests', 'නැවත පරීක්ෂා කරන්න')
      : t('Test ', 'පරීක්ෂණය ') + (count + 1) + ' / 3 · ' + pair(next) + ' →';
    $('[data-report]').disabled = !done;
    note.textContent = [
      goal,
      t(
        'S1 takes the only seat. Repeat the same request now.',
        'S1 එකම ආසනය ගනී. එම ඉල්ලීම නැවත යවන්න.',
      ),
      t(
        'S1 already has a booking. Now test another student.',
        'S1 දැනටමත් වෙන් කර ඇත. දැන් වෙනත් සිසුවකු පරීක්ෂා කරන්න.',
      ),
      t(
        'S2 cannot book a full workshop. Save the evidence before closing.',
        'ඉඩ නැති නිසා S2 ට වෙන් කළ නොහැකියි. වසා දැමීමට පෙර සාක්ෂි බාගන්න.',
      ),
    ][count];
    if (count >= 2 && !tests[1].pass)
      note.textContent = t(
        'Test 2 failed. FULL hides the repeat. Check the pair before counting seats.',
        'දෙවන පරීක්ෂණය අසමත්. FULL නිසා අනුපිටපත සැඟවේ. ආසන ගණන් කිරීමට පෙර යුගලය බලන්න.',
      );
    if (count) table(tests.slice(0, count).map(rowOf));
    else log.textContent = key + ' · W1 · 1';
    show(count > 0);
  }
  function download() {
    const body = [
      heading + ' · W1',
      t('Starting state · 1 seat, 0 bookings', 'මුල් තත්ත්වය · ආසන 1, වෙන්කිරීම් 0'),
      goal,
      '',
      key,
      ...runs.flatMap((tests, i) => [
        '',
        modes[i],
        headers.join(' | '),
        ...tests.map((r) => rowOf(r).join(' | ')),
      ]),
      '',
      role,
      $('#project-role').value.trim() || '—',
      '',
      limitation,
      '',
      cue,
    ].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff', body], { type: 'text/plain;charset=utf-8' }));
    a.download = 'ICT-14-project-report.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  function reset() {
    angle = 0;
    requests = [];
    selected = { guard: 0, sid: 0, wid: 0 };
    count = 0;
    if (build) form();
    else present();
  }
  d.onclick = (e) => {
    const a = e.target.closest('button')?.dataset;
    if (!a) return;
    if ('close' in a) return d.close();
    if ('again' in a) return reset();
    if (a.turn) {
      angle += (Number(a.turn) * Math.PI) / 4;
      return paintFrame();
    }
    if ('report' in a) return download();
    if (!build) {
      if ('guard' in a) {
        selected.guard = Number(a.guard);
        present();
      }
      if ('link' in a) {
        count = (count + 1) % (runs[selected.guard].length + 1);
        present();
      }
      return;
    }
    for (const field of Object.keys(selected)) if (field in a) selected[field] = Number(a[field]);
    if ('link' in a) requests.push(['S' + (selected.sid + 1), 'W' + (selected.wid + 1)]);
    if ('undo' in a) requests.pop();
    form('link' in a || 'guard' in a);
  };
  d.onclose = () => {
    cancelAnimationFrame(frame);
    d.remove();
  };
  reset();
  return () => d.close();
}
