import { hazards, stages, newAudit, auditAction } from './audit-state.js';
import { auditView } from './audit-view.js';
import { auditPlan } from './audit-plan.js';
import { auditCopy } from './audit-copy.js';
import { earned } from './workshop.js';
import './audit.css';

export function openAudit({ t, back, saveScore, storage, locked }) {
  const s = newAudit(),
    copy = auditCopy(t),
    d = document.createElement('dialog');
  const $ = (q) => d.querySelector(q);
  const title = t('Workshop inspection', 'වැඩපොළ පරීක්ෂාව');
  const button = (id, label, cls = '', extra = '') =>
    `<button type="button" data-act="${id}" class="${cls}" ${extra}>${label}</button>`;
  const letter = (h) => 'ABCD'[hazards.indexOf(h)];
  const disabled = (b) => (b ? 'disabled' : '');
  const pressed = (b) => 'aria-pressed="' + b + '"';
  const viewNames = {
    home: t('Bench', 'වැඩපොළ'),
    top: t('Top', 'ඉහළින්'),
    plan: t('Diagram', 'රූපය'),
  };
  d.className = 'mtLab auditLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${button('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; S2</span>${button('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><section class="mtViewport">
 <div class="mtStage"><div class="auPaper"></div>${hazards.map((h) => button(h, letter(h), 'auPin', 'data-port="' + h + '" aria-label="' + copy[h].zone + '"')).join('')}</div>
 <div class="auStatus"></div>
 <div class="auZoom">${button('out', '−', '', 'aria-label="' + t('Zoom out', 'කුඩා කරන්න') + '"')}${button('in', '+', '', 'aria-label="' + t('Zoom in', 'විශාල කරන්න') + '"')}</div>
 <div class="auDock">${Object.entries(viewNames)
   .map(([id, n]) => button(id, n))
   .join('')}${button('labels', t('Labels', 'ලකුණු'))}</div>
 </section>
 <section class="mtPanel"><div class="auMeta"></div><div class="auTitle" tabindex="-1"></div><div class="auForm"></div><div class="auNote" role="status"></div><div class="auActions"></div><div class="mtBase"></div></section></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage'),
    model = auditView(stage, act, s);
  let view = model ? 'home' : 'plan',
    labels = true;
  const preview = locked
    ? t('Finish S1 to save stars.', 'තරු සුරැකීමට S1 අවසන් කරන්න.')
    : t('Practice only. Stars are not saved.', 'පුහුණුවට පමණි. තරු සුරැකෙන්නේ නැත.');
  function scene(move = true) {
    const flat = view === 'plan';
    stage.classList.toggle('auFlat', flat);
    $('.auZoom').hidden = flat;
    $('.auDock').hidden = !model;
    for (const id of Object.keys(viewNames))
      $('[data-act="' + id + '"]').setAttribute('aria-pressed', view === id);
    const lab = $('[data-act="labels"]');
    lab.setAttribute('aria-pressed', labels);
    lab.hidden = flat || !!s.focus || !['demo', 'scan', 'compare', 'won'].includes(s.stage);
    const pins = ['demo', 'scan', 'compare', 'won'].includes(s.stage);
    for (const h of hazards) {
      const p = $('[data-port="' + h + '"]');
      p.hidden = flat || !labels || !pins || !!s.focus;
      p.classList.toggle('auMarked', s.flags.includes(h));
      p.innerHTML = '<span aria-hidden="true"></span>' + (s.flags.includes(h) ? '✓' : letter(h));
    }
    $('.auStatus').textContent =
      (s.after ? t('Proposed', 'යෝජිත') : t('Inspection', 'පරීක්ෂාව')) +
      '  ·  ' +
      t('Power off', 'විදුලිය අක්‍රියයි');
    if (flat) $('.auPaper').innerHTML = auditPlan(s);
    else {
      model.update();
      if (move) model.view(view);
    }
  }
  function report() {
    return (
      '<div class="auReport">' +
      hazards
        .map(
          (h) =>
            `<div><b>${letter(h)} &nbsp; ${copy[h].name}</b><span>${copy[h].options[0]}</span><small>${copy.owners[s.records[h].owner]}</small></div>`,
        )
        .join('') +
      '</div>'
    );
  }
  function saveReport() {
    const columns = [t('Hazard', 'අවදානම'), t('Action', 'ක්‍රියාමාර්ගය'), t('Follow-up', 'වගකීම')];
    const figure = (after, caption) =>
      `<figure>${auditPlan({ after, flags: [], focus: null })}<figcaption>${caption}</figcaption></figure>`;
    const body = `<!doctype html><html lang="${d.lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · ET S2</title>
 <style>
 *{box-sizing:border-box}body{margin:0 auto;padding:4vw;max-width:960px;font:15px/1.5 system-ui;color:#142f35}b,figcaption{color:#086858}h1{margin:.24em 0;line-height:1.3}p{margin:.5em 0}main{display:flex;gap:1em;margin:1.4em 0}figure{flex:1;min-width:0;margin:0;padding:12px;background:#eff5f4;text-align:center;border-radius:10px}svg{display:block;width:100%;max-height:205px}table{width:100%;border-collapse:collapse;text-align:left;overflow-wrap:anywhere}td,th{padding:10px;border-bottom:1px solid #c5d3d1;vertical-align:top}th{color:#075e53;border-top:2px solid}td:first-child{width:27%}td:last-child{width:23%}small{display:block;color:#456060;margin-top:4px}footer{margin-top:2em;min-height:4em;border-bottom:1px solid #bfcfce} @media(max-width:560px){body{font-size:12px}td,th{padding:6px}main{gap:4px}figure{padding:4px}}@media print{body{padding:0;font-size:11pt}svg{max-height:154px}tr{break-inside:avoid}}
 </style><body><b>SISU LEARNVERSE &nbsp; / &nbsp; ET · S2</b><h1>${title}</h1><p>${copy.notice}</p>
 <main>${figure(false, t('Original', 'මුල් තත්ත්වය'))}${figure(true, t('Proposed for review', 'පරීක්ෂාවට යෝජිත'))}</main>
 <table><thead><tr>${columns.map((c) => '<th>' + c + '</th>').join('')}</tr></thead><tbody>
 ${hazards.map((h) => `<tr><td><b>${letter(h)}  ${copy[h].name}</b></td><td>${copy[h].options[0]}<small>${copy[h].change}</small></td><td>${copy.owners[s.records[h].owner]}</td></tr>`).join('')}
 </tbody></table><footer>${t('Second review · Notes and questions', 'දෙවන පරීක්ෂාව · සටහන් හා ප්‍රශ්න')}</footer></body></html>`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/html;charset=utf-8' }));
    a.download = 'Sisu-S2-' + d.lang + '.html';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  function list() {
    return (
      '<div class="auList">' +
      hazards
        .map((h) =>
          button(
            h,
            '<i>' +
              letter(h) +
              '</i><span>' +
              copy[h].zone +
              '</span><b>' +
              (s.flags.includes(h) ? '✓' : '›') +
              '</b>',
            '',
            pressed(s.focus === h),
          ),
        )
        .join('') +
      '</div>'
    );
  }
  function choices(q, order) {
    return (
      '<div class="auChoices">' +
      order
        .map((n, i) =>
          button(
            'ans' + n,
            '<i>' + (i + 1) + '</i><span>' + q.options[n] + '</span>',
            s.choice === n && n !== 0 ? 'auWrong' : '',
            pressed(s.choice === n),
          ),
        )
        .join('') +
      '</div>'
    );
  }
  function compare() {
    return (
      '<div class="auPair">' +
      button(
        'before',
        t('Original', 'මුල් තත්ත්වය') + (s.seen.includes('before') ? ' ✓' : ''),
        '',
        pressed(!s.after),
      ) +
      button(
        'after',
        t('Proposed', 'යෝජිත') + (s.seen.includes('after') ? ' ✓' : ''),
        '',
        pressed(s.after),
      ) +
      '</div>'
    );
  }
  const main = (key, label, off = false) => button(key, label + ' →', 'auPrimary', disabled(off));
  function render() {
    const k = s.stage,
      focus = copy[s.focus],
      n = stages.indexOf(k) + 1;
    let heading,
      body = '',
      form = '',
      actions = '',
      note = '';
    const badge =
      k === 'demo'
        ? t('Explore', 'ගවේෂණය')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : n + ' / ' + stages.length;
    $('.auMeta').innerHTML =
      `<span>${t('Manufacturing', 'නිෂ්පාදන තාක්ෂණය')} &nbsp; / &nbsp; S2</span><b class="mtStep">${badge}</b>`;
    if (k === 'demo' || k === 'scan') {
      const demo = k === 'demo';
      heading = demo
        ? t('Inspect the bench', 'වැඩ මේසය බලන්න')
        : t('Find four hazards', 'අවදානම් හතර සොයන්න');
      body =
        demo && !model
          ? t(
              'Choose a letter in the drawing or the list to examine that area.',
              'ප්‍රදේශය පරීක්ෂා කිරීමට රූපයෙන් හෝ ලැයිස්තුවෙන් අකුරක් තෝරන්න.',
            )
          : demo
            ? t(
                'Select a letter to inspect a detail. Drag to orbit the drill press or use the diagram.',
                'කොටසක් පරීක්ෂා කිරීමට අකුරක් තෝරන්න. දර්ශනය හැරවීමට අදින්න හෝ රූපය භාවිත කරන්න.',
              )
            : copy.scan.prompt;
      form = list();
      if (!demo)
        form +=
          '<div class="auCount">' +
          t('Flagged', 'ලකුණු කළා') +
          ' <b>' +
          s.flags.length +
          ' / 4</b></div>';
      if (focus) {
        note = focus.detail;
        if (!demo)
          actions = main(
            'flag',
            s.flags.includes(s.focus)
              ? t('Flagged', 'ලකුණු කළා')
              : t('Flag hazard', 'අවදානම ලකුණු කරන්න'),
            s.flags.includes(s.focus),
          );
        actions += button('overview', t('All areas', 'සියලු ප්‍රදේශ'), 'auLight');
      } else
        note = demo
          ? saveScore
            ? t(
                'A flag records a hazard. Your next task is to decide who should follow it up.',
                'ලකුණකින් අවදානමක් සටහන් වේ. පසුව ඒ ගැන සොයා බලන්නේ කවුදැයි තීරණය කරන්න.',
              )
            : preview
          : s.flags.length === hazards.length
            ? copy.scan.why
            : t('Inspect an area, then flag what you see.', 'ප්‍රදේශයක් බලා අවදානම ලකුණු කරන්න.');
      if (demo) actions += main('start', t('Start inspection', 'පරීක්ෂාව අරඹන්න'));
      else if (s.flags.length === 4)
        actions += main('check', t('Record actions', 'ක්‍රියාමාර්ග සටහන් කරන්න'));
    } else if (hazards.includes(k)) {
      const q = copy[k];
      heading = q.name;
      body = q.prompt;
      form = choices(
        q,
        [
          [1, 0, 2],
          [2, 1, 0],
          [0, 2, 1],
          [2, 0, 1],
        ][hazards.indexOf(k)],
      );
      form +=
        '<div class="auOwner">' +
        t('Who will follow up?', 'පසු විපරම කරන්නේ කවුද?') +
        '</div><div class="auPair">' +
        copy.owners.map((v, i) => button('owner' + i, v, '', pressed(s.owner === i))).join('') +
        '</div>';
      note =
        s.note === 'owner'
          ? t('Assign a staff member to follow up.', 'පසු විපරමට නිලධාරියෙක් තෝරන්න.')
          : s.choice === null
            ? q.detail
            : q.why;
      actions = main('check', t('Save entry', 'සටහන සුරකින්න'), s.choice !== 0);
    } else if (k === 'compare') {
      heading = t('Check the changes', 'වෙනස්කම් බලන්න');
      body = t(
        'Switch to Proposed and compare it with the original. Select a letter to inspect a change.',
        'දර්ශන දෙකම තෝරන්න. මිතුරෙකුට වාර්තාව පෙන්වීමට පෙර යෝජිත පියවර බලන්න.',
      );
      form = compare() + list();
      note = focus ? (s.after ? focus.change : focus.detail) : copy.notice;
      actions = main('check', t('Review report', 'වාර්තාව බලන්න'), s.seen.length < 2);
    } else if (k === 'review') {
      heading = t('Second review', 'දෙවන පරීක්ෂාව');
      body = copy.review.prompt;
      form = choices(copy.review, [2, 0, 1]);
      note = s.note ? copy.review.why : copy.review.hint;
      actions =
        '<details><summary>' +
        t('View four entries', 'සටහන් හතර බලන්න') +
        '</summary>' +
        report() +
        '</details>';
    } else {
      heading = t('Report ready', 'වාර්තාව සූදානම්');
      body = t(
        'Four hazards recorded. Share the report with a partner for a second check.',
        'අවදානම් හතර සටහන් කළා. නැවත පරීක්ෂාවට මිතුරෙකු සමඟ වාර්තාව බෙදා ගන්න.',
      );
      form = compare() + report();
      note = focus
        ? s.after
          ? focus.change
          : focus.detail
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : preview;
      actions =
        button('download', t('Download printable report', 'වාර්තාව බාගන්න'), 'auLight') +
        main('jobs', t('Finish', 'අවසන් කරන්න'));
    }
    $('.auTitle').innerHTML = '<h2>' + heading + '</h2><p>' + body + '</p>';
    $('.auForm').innerHTML = form;
    $('.auNote').classList.toggle('auWarn', !!s.note);
    $('.auNote').textContent = note;
    $('.auActions').innerHTML = actions;
    $('.mtBase').textContent = copy.notice;
  }

  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (key === 'download' && s.stage === 'won') return saveReport();
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'labels') {
      labels = !labels;
      return scene(false);
    }
    if (key === 'top' || key === 'home' || key === 'plan') {
      view = model ? key : 'plan';
      if (!hazards.includes(s.stage)) auditAction(s, 'overview');
      render();
      return scene();
    }
    const before = s.stage,
      old = s.focus,
      origin = d.ownerDocument.activeElement?.dataset?.act;
    if (hazards.includes(key) && hazards.includes(before)) return;
    auditAction(s, key);
    const changed = before !== s.stage || key === 'reset';
    if (changed && s.stage === 'won') saveScore?.(earned(s.errors));
    if (key === 'reset') {
      view = model ? 'home' : 'plan';
      labels = true;
    }
    if (view !== 'plan' && (changed || old !== s.focus)) view = s.focus || 'home';
    render();
    scene(changed || old !== s.focus);
    if (changed) {
      $('.mtPanel').scrollTop = 0;
      $('.auTitle').focus({ preventScroll: true });
    } else if (origin) $('.mtPanel [data-act="' + origin + '"]')?.focus({ preventScroll: true });
    if (s.note || (s.focus && ['compare', 'won'].includes(s.stage)))
      $('.auNote').scrollIntoView({ block: 'nearest' });
    else if (key === 'flag' || (s.focus && s.stage === 'scan') || key.startsWith('owner'))
      $('.auActions').scrollIntoView({ block: 'nearest' });
  }
  function close(jobs = false) {
    if (!d.isConnected) return;
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.onclick = (e) => {
    const key = e.target.closest('[data-act]')?.dataset.act;
    if (key) act(key);
  };
  d.onkeydown = (e) => e.stopPropagation();
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  scene(false);
  render();
  return close;
}
