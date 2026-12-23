import {
  reportCatalog,
  cases,
  columns,
  fields,
  newReport,
  progress,
  labels,
  example,
  outcome,
  sheet,
  exportReport,
} from './report-data.js';

import { paperStyle } from './report-style.js';
import './report.css';

export function openReport({ t, save, persist, storage, id, evidence, back, onSelect, workshops }) {
  const { activities, titles } = reportCatalog(workshops);
  const tr = (s) => t(...s.split('~')),
    l = labels(t);
  const steps = [
    t('Setup', 'සූදානම'),
    t('Test cases', 'පරීක්ෂණ'),
    t('Findings', 'නිරීක්ෂණ'),
    t('Preview', 'පෙරදසුන'),
  ];
  const hints = {
    rule: t('What should happen for a given input?', 'දෙන ලද ආදානයකට සිදු විය යුත්තේ කුමක්ද?'),
    setup: t(
      'List the tools, files and initial values you used.',
      'භාවිත කළ මෙවලම්, ගොනු හා මුල් අගයන් ලියන්න.',
    ),
    steps: t(
      'Describe each step so someone else can repeat it.',
      'වෙනත් අයෙකුට නැවත කළ හැකි ලෙස පියවර ලියන්න.',
    ),
    reason: t(
      'Where did the result first differ from your prediction? If all matched, explain why.',
      'අනුමානයට වඩා වෙනස් ප්‍රතිඵලයක් මුලින් ලැබුණේ කොතැනදීද? සියල්ල ගැළපුණේ නම් හේතුව ලියන්න.',
    ),
    fix: t(
      'What changed when you repeated the same input?',
      'එකම ආදානය නැවත යෙදූ විට වෙනස් වූයේ කුමක්ද?',
    ),
    conclusion: t(
      'What does the evidence support? Which cases remain untested?',
      'සාක්ෂි අනුව නිගමනය කුමක්ද? තවත් පරීක්ෂා කළ යුත්තේ මොනවාද?',
    ),
  };
  const reports = (save.ictReports ??= {});
  let job = activities.find((a) => a.id === id) ?? activities[0],
    d,
    stage = evidence ? 1 : 0,
    sample = false,
    timer;
  const dialog = document.createElement('dialog');
  dialog.className = 'ictReport';
  dialog.lang = t('en', 'si');
  dialog.setAttribute('aria-label', l.title);
  document.body.append(dialog);
  const $ = (s) => dialog.querySelector(s);
  const option = (v, name, selected) =>
    '<option value="' + v + '" ' + (selected ? 'selected' : '') + '>' + name + '</option>';
  function loadDraft() {
    d = reports[job.id] ?? newReport();
  }
  function flush() {
    clearTimeout(timer);
    if (reports[job.id] === d) persist();
    $('.irSaved').textContent = storage()
      ? reports[job.id]
        ? t('Saved on this device', 'මෙහි සුරැකිණි')
        : t('Saves on this device', 'මෙහි සුරැකේ')
      : t('Session only', 'මෙම සැසියට පමණි');
  }
  function update() {
    const { counts, total, passed } = progress(d);
    $('.irTotal').textContent = total + ' / 14';
    $('progress').value = total;
    counts.forEach(
      (n, i) => ($('[data-stage="' + i + '"] small').textContent = n + '/' + [6, 5, 3][i]),
    );
    dialog.querySelectorAll('[data-result]').forEach((el) => {
      const state = outcome(d.tests[el.dataset.result]);
      el.className = 'ir-' + state;
      el.textContent = l[state];
    });
    if ($('.irSummary'))
      $('.irSummary').textContent =
        passed +
        ' ' +
        l.pass +
        ' · ' +
        (counts[1] - passed) +
        ' ' +
        l.fail +
        ' · ' +
        (5 - counts[1]) +
        ' ' +
        l.pending;
  }
  function changed() {
    reports[job.id] = d;
    clearTimeout(timer);
    $('.irSaved').textContent = t('Saving…', 'සුරකිමින්…');
    timer = setTimeout(flush, 300);
    update();
  }
  function close() {
    if (!dialog.isConnected) return;
    flush();
    window.removeEventListener('pagehide', flush);
    dialog.close();
    dialog.remove();
    back?.();
  }
  function field(k) {
    return (
      '<label>' +
      l[k] +
      (hints[k]
        ? '<textarea data-key="' +
          k +
          '" rows="3" maxlength="3500" placeholder="' +
          hints[k] +
          '"></textarea>'
        : '<input data-key="' +
          k +
          '" type="' +
          (k === 'date' ? 'date' : 'text') +
          '" maxlength="100">') +
      '</label>'
    );
  }
  function tests() {
    return `<p>${t('Write the expected result before running the test. Matching text or equal numbers count as a pass. Keep the first result and record the new run under Retest.', 'පරීක්ෂාවට පෙර අපේක්ෂිත අගය ලියන්න. පෙළ හෝ සංඛ්‍යා සමාන නම් සමත් වේ. මුල් ප්‍රතිඵලය තබා අලුත් ප්‍රතිඵලය නැවත පරීක්ෂාව යටතේ ලියන්න.')}</p>
 ${
   evidence && evidence.id === job.id
     ? `<div class="irImport"><b>Python · ${evidence.file}</b>
 <select aria-label="${t('Run result', 'ධාවන ප්‍රතිඵලය')}" data-run>${evidence.rows.map((r, i) => option(i, t('Run ', 'ධාවනය ') + (i + 1) + ' · ' + l[outcome(r)], false)).join('')}</select>
 <select aria-label="${l.test}" data-case>${cases.map((k, i) => option(i, l[k], false)).join('')}</select>
 <button data-import>${t('Copy into empty row', 'හිස් පේළියට පිටපත් කරන්න')}</button><div class="irEvidence"></div><div role="status"></div></div>`
     : ''
 }
 <div class="irSummary" role="status"></div>
 ${cases
   .map(
     (
       k,
       i,
     ) => `<div class="irCase"><div><b>0${i + 1} &nbsp; ${l[k]}</b><strong data-result="${i}"></strong></div>
 <div class="irTriple">${columns.map((c) => `<label>${l[c]}<textarea aria-label="${l[k]} · ${l[c]}" spellcheck="false" maxlength="2000" data-row="${i}" data-key="${c}" rows="2"></textarea></label>`).join('')}</div></div>`,
   )
   .join('')}`;
  }
  function showEvidence() {
    if (!$('[data-run]')) return;
    const row = evidence.rows[+$('[data-run]').value];
    $('.irEvidence').textContent = columns
      .map((k) => l[k] + '  ' + (row[k] || '—'))
      .join('   ·   ');
  }
  function draw() {
    const demo = activities.find((a) => a.id === 'gradeBranches');
    const group = job.group;
    dialog.innerHTML = `<style>${paperStyle}</style>
 <div class="irHead"><b><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 2h10l5 5v15H5zM14 2v6h6M9 12h7M9 16h5"/></svg>${l.title}</b>
 <span class="irSaved"></span><button data-exit-report aria-label="${t('Close', 'වසන්න')}">×</button></div>
 <div class="irLayout">
 <div class="irSide">
 <div class="irSelects">
 <label>${t('Workshop', 'වැඩමුළුව')}<select data-workshop>${titles.map((u, i) => option(i, i + 1 + ' · ' + tr(u), i === group)).join('')}</select></label>
 <label>${t('Practical', 'ප්‍රායෝගිකය')}<select data-activity>${activities
   .filter((a) => a.group === group)
   .map((a) => option(a.id, tr(a.name), job.id === a.id))
   .join('')}</select></label></div>
 <div class="irMeter">${t('Fields completed', 'සම්පූර්ණ කළ කොටස්')} <b class="irTotal"></b></div><progress max="14" aria-label="${t('Report progress', 'වාර්තාවේ ප්‍රගතිය')}"></progress>
 <div class="irStages">${steps.map((s, i) => `<button data-stage="${i}" aria-pressed="${!sample && stage === i}"><span>0${i + 1}</span>${s}<small></small></button>`).join('')}</div>
 <button class="irExample" data-example>${sample ? '← ' + t('My report', 'මගේ වාර්තාව') : l.sample + ' ↗'}</button>
 <small>ICT Theory &amp; Practice · 102</small>
 </div>
 <div class="irMain" tabindex="-1">
 ${
   sample
     ? sheet(example(t), demo, t, true)
     : stage === 3
       ? sheet(d, job, t)
       : `<div class="irEyebrow">ICT &nbsp; / &nbsp; ${job.page ? t('Page ', 'පිටුව ') + job.page : t('Extra practice', 'අමතර පුහුණුව')} &nbsp; · &nbsp; ${steps[stage]}</div><h2>${tr(job.name)}</h2>
 ${stage === 0 ? '<div class="irTriple">' + fields.slice(0, 3).map(field).join('') + '</div>' + fields.slice(3, 6).map(field).join('') : stage === 1 ? tests() : '<div class="irSummary"></div>' + fields.slice(6).map(field).join('')}`
 }
 </div></div>
 <div class="irActions">
 ${
   sample
     ? `<button data-example>← ${t('Back to my report', 'මගේ වාර්තාවට')}</button>`
     : `
 ${stage ? '<button data-stage="' + (stage - 1) + '">← ' + t('Back', 'ආපසු') + '</button>' : ''}
 ${stage < 3 ? '<button data-stage="' + (stage + 1) + '">' + steps[stage + 1] + ' →</button>' : '<button data-download>' + t('Download HTML', 'HTML බාගන්න') + '</button><button data-print>' + t('Print / Save PDF', 'මුද්‍රණය / PDF') + '</button>'}`
 }
 </div>`;
    dialog.querySelectorAll('[data-key]').forEach((el) => {
      const { key, row } = el.dataset;
      el.value = (row == null ? d : d.tests[row])[key];
    });
    showEvidence();
    update();
    flush();
    if (dialog.open) $('.irMain').focus({ preventScroll: true });
  }
  dialog.oninput = (e) => {
    const { key, row } = e.target.dataset;
    if (!key) return;
    const target = row == null ? d : d.tests[row];
    target[key] = e.target.value;
    changed();
  };
  dialog.onchange = (e) => {
    const { dataset, value } = e.target;
    if ('run' in dataset) return showEvidence();
    if (!('workshop' in dataset || 'activity' in dataset)) return;
    flush();
    job =
      'activity' in dataset
        ? activities.find((a) => a.id === value)
        : activities.find((a) => a.group === +value);
    onSelect?.(job.id);
    loadDraft();
    stage = 0;
    sample = false;
    draw();
  };
  dialog.onclick = (e) => {
    const a = e.target.closest('button')?.dataset;
    if (!a) return;
    if ('exitReport' in a) return close();
    if ('import' in a) {
      const i = +$('[data-case]').value;
      const row = evidence.rows[+$('[data-run]').value];
      const note = $('.irImport [role=status]');
      if (columns.some((k) => d.tests[i][k])) {
        note.textContent = t(
          'That row already contains evidence. Choose an empty row.',
          'එම පේළියේ දත්ත ඇත. හිස් පේළියක් තෝරන්න.',
        );
        return;
      }
      if (columns.some((k) => row[k].length > 2000)) {
        note.textContent = t(
          'Result too long. Enter the relevant part manually.',
          'ප්‍රතිඵලය දිග වැඩියි. අදාළ කොටස ලියන්න.',
        );
        return;
      }
      d.tests[i] = { ...row };
      dialog
        .querySelectorAll('[data-row="' + i + '"]')
        .forEach((el) => (el.value = row[el.dataset.key]));
      changed();
      note.textContent = '✓ ' + l[cases[i]];
      return;
    }
    if ('download' in a || 'print' in a) {
      flush();
      const html = exportReport(d, job, t, paperStyle);
      if ('download' in a) {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
        link.download = 'ICT-' + job.id + '.html';
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 3000);
      } else {
        $('iframe')?.remove();
        const frame = document.createElement('iframe');
        frame.style.cssText =
          'position:fixed;left:-1000px;top:0;width:820px;height:1100px;opacity:0;pointer-events:none';
        frame.tabIndex = -1;
        frame.title = l.title;
        frame.onload = () => frame.contentWindow?.print();
        frame.srcdoc = html;
        dialog.append(frame);
      }
      return;
    }
    if ('example' in a) sample = !sample;
    if ('stage' in a) {
      stage = +a.stage;
      sample = false;
    }
    draw();
  };
  dialog.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  loadDraft();
  draw();
  dialog.showModal();
  window.addEventListener('pagehide', flush);
  return close;
}
