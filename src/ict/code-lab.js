import { recordStudy } from './activity.js';
import { openReport } from './report.js';
import { codingLessons, matches } from './coding-lessons.js';
import { pythonUnits } from './guide.js';
import { runner } from './runtime.js';
import './coding.css';
const paths = {
  prompt: 'M4 5L11 12L4 19M12 19H21',
  left: 'M3 4H21V20H3ZM9 4V20',
  right: 'M3 4H21V20H3ZM15 4V20',
  lock: 'M6 10H18V20H6ZM8 10V7A4 4 0 0 1 16 7V10',
  down: 'M5 9L12 16L19 9',
  run: 'M6 4L19 12L6 20Z',
  stop: 'M5 5H19V19H5Z',
  folder: 'M3 6H10L12 8H21V19H3ZM3 6V4H9L11 6',
  file: 'M6 3H14L19 8V21H6ZM14 3V9H19M9 13H16M9 17H14',
  save: 'M12 3V16M6 10L12 16L18 10M4 16V21H20V16',
  reset: 'M4 10A8 8 0 1 1 6 18M4 4V10H10',
  code: 'M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21',
  back: 'M20 12H4M11 5L4 12L11 19',
  check: 'M4 12L10 18L20 6',
};
const icon = (k) =>
  `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const pad = (i) => String(i).padStart(2, '0');
export function codeLab({ t, save, persist, storage, back, page, unitNumber, workshops }) {
  const unit = pythonUnits.find((u) =>
    unitNumber ? u.unit === unitNumber : u.stations.some(([, p]) => p === page),
  ) ?? pythonUnits[0];
  const list = codingLessons(t, unit.unit);
  const topic = (file) => unit.stations.find(([, p]) => p === file.page)[3];
  const scratch = {
    name: 'playground.py',
    page: 0,
    title: t('Python playground', 'Python පුහුණු පිටිය'),
    goal: t(
      'Try your own program. Enter one line of input for each input() call. Files are temporary and reset on every run.',
      'ඔබේම වැඩසටහනක් ලියන්න. එක් input() සඳහා එක් පේළියක් යොදන්න. සෑම ධාවනයකදීම තාවකාලික ගොනු මැකේ.',
    ),
    code: 'name = input()\nprint("Hello,", name)',
    cases: [['Sisu', '']],
  };
  const state = (save.coding ??= { drafts: {}, done: {} });
  const done = (lesson) => !!state.done[lesson.name];
  const count = () => list.filter(done).length;
  const current = () => {
    const i = list.findIndex((l) => !done(l));
    return i < 0 ? 0 : i;
  };
  let evidence, closeReport;
  let lesson,
    index,
    editor,
    editorApi,
    timer,
    resetTimer,
    busy = false,
    disposed = false,
    revision = 0;
  const dialog = document.createElement('dialog');
  dialog.className = 'ictLab';
  dialog.lang = t('en', 'si');
  dialog.setAttribute('aria-label', 'Sisu Code Lab');
  dialog.innerHTML = `
 <div class="icGrid">
 <div class="icHeader"><button data-act="exit" aria-label="${t('Return to IT', 'IT වෙත යන්න')}">${icon('back')}</button>
 <b><i>${icon('prompt')}</i> Code Lab</b><span>ICT <em>/</em> ${t(unit.en, unit.si)} <em>/</em> Python</span>
 <strong class="icScore"></strong>
 <button data-act="tree" aria-label="${t('Toggle explorer', 'ගොනු පෙන්වන්න හෝ සඟවන්න')}" aria-pressed="true" title="${t('Toggle explorer', 'ගොනු')}">${icon('left')}</button>
 <button data-act="task" aria-label="${t('Toggle lesson panel', 'පාඩම පෙන්වන්න හෝ සඟවන්න')}" aria-pressed="true" title="${t('Toggle lesson panel', 'පාඩම')}">${icon('right')}</button></div>
 <div role="navigation" class="icTree" aria-label="${t('Files', 'ගොනු')}">
 <h3>${t('Explorer', 'ගොනු')}</h3>
 <button data-lesson="-1">${icon('code')} playground.py</button>
 <button data-act="folder" aria-expanded="true">${icon('down')}${icon('folder')}${(unit.exam?t('Exam','විභාගය'):t('Unit ', 'ඒකකය ') + pad(unit.unit)) + ' · Python'}</button><div></div>
 </div>
 <section class="icWork">
 <div class="icBar"><b>${icon('file')} <span></span></b>
 <button data-act="reset" title="${t('Restore starter', 'මුල් කේතය ගන්න')}">${icon('reset')}<span>${t('Reset', 'යළි අරඹන්න')}</span></button>
 <button data-act="download" aria-label="${t('Download code', 'කේතය බාගන්න')}" title="Download .py">${icon('save')}</button>
 <button data-act="run" title="Ctrl + Enter"></button></div>
 <div class="icEditor"></div>
 <section class="icTerminal"><div><strong>${icon('prompt')} ${t('Terminal', 'ප්‍රතිදානය')}</strong><span class="icStatus"></span></div>
 <pre tabindex="0" aria-live="polite"></pre></section>
 </section>
 <aside class="icSide">
 <select aria-label="${t('Choose lesson', 'පාඩම තෝරන්න')}"></select>
 <div class="icTag"></div><h2></h2><p></p>
 <details><summary>${t('Show hint', 'ඉඟියක් බලන්න')}</summary><div></div></details>
 <label for="icInput"></label><textarea spellcheck="false" id="icInput" rows="2"></textarea>
 <section class="icTest"><label>${t('Expected output for sample', 'උදාහරණයේ අපේක්ෂිත ප්‍රතිදානය')}</label><pre></pre>
 <button data-act="test">${icon('check')}${t('Check solution', 'විසඳුම පරීක්ෂා කරන්න')}</button>
 <button data-act="report" hidden>${icon('file')}${t('Record results','ප්‍රතිඵල සටහන් කරන්න')}</button>
 <button data-act="next" hidden></button></section>
 </aside>
 <div class="icFooter"><b>Python 3.12</b><span></span><span class="icPosition"></span><span class="icEncoding">UTF-8</span><a href="assets/ict/licenses.txt" target="_blank" rel="noopener">${t('Licences', 'බලපත්‍ර')}</a></div>
 </div>`;
  document.body.append(dialog);
  const $ = (s) => dialog.querySelector(s),
    action = (k) => $('[data-act="' + k + '"]');
  const terminal = $('.icTerminal pre'),
    input = $('#icInput'),
    select = $('select');
  const runtime = runner();
  function write(text, status = '', kind = '') {
    action('report').hidden = true;
    terminal.textContent = text;
    terminal.scrollTop = 0;
    $('.icStatus').textContent = status;
    $('.icStatus').dataset.kind = kind;
  }
  function flush() {
    clearTimeout(timer);
    persist();
    $('.icFooter span').textContent = storage()
      ? t('Saved on this device', 'මෙම උපාංගයේ සුරැකිණි')
      : t('Session only', 'මෙම සැසියට පමණි');
  }
  const source = () => state.drafts[lesson.name] ?? lesson.code;
  function edit(value) {
    action('report').hidden = true;
    state.drafts[lesson.name] = value;
    clearTimeout(timer);
    $('.icFooter span').textContent = t('Editing…', 'සංස්කරණය වෙමින්…');
    timer = setTimeout(flush, 400);
  }
  function showEditor() {
    if (!editorApi || disposed) return;
    editor?.destroy();
    editor = editorApi.mount($('.icEditor'), source(), edit, (line, column) => {
      $('.icPosition').textContent = 'Ln ' + line + ', Col ' + column;
    });
  }
  function refresh() {
    $('.icScore').textContent = count() + ' / ' + list.length + '　★ ' + count() * 100 + ' XP';
    const last = current();
    // A station also opens its own file for practice. Keep other locks intact.
    const locked = (i) => i > last && list[i].page !== page && !done(list[i]);
    $('.icTree div').innerHTML = list
      .map(
        (l, i) =>
          `<button data-lesson="${i}" ${locked(i) ? 'disabled' : ''} title="${l.title}">${icon('file')}<span>${l.name}</span><small>${done(l) ? icon('check') : locked(i) ? icon('lock') : pad(i + 1)}</small></button>`,
      )
      .join('');
    $('.icTree [data-lesson="-1"]').setAttribute('aria-current', String(index === -1));
    $('.icTree [data-lesson="' + index + '"]').setAttribute('aria-current', 'true');
    select.innerHTML =
      '<option value="-1">playground.py</option>' +
      list
        .map(
          (l, i) =>
            `<option value="${i}" ${locked(i) ? 'disabled' : ''}>${done(l) ? '✓ ' : locked(i) ? '🔒 ' : ''}${topic(l)} · ${l.title}</option>`,
        )
        .join('');
    select.value = String(index);
    action('next').hidden = index < 0 || !done(lesson) || (index + 1 < list.length && locked(index + 1));
    action('next').textContent =
      index === list.length - 1
        ? t('Open playground', 'පුහුණු පිටියට')
        : t('Next lesson →', 'ඊළඟ පාඩම →');
  }
  function running(value) {
    busy = value;
    action('run').innerHTML = value
      ? icon('stop') + t('Stop', 'නවතන්න')
      : icon('run') + t('Run', 'ධාවනය');
    action('run').classList.toggle('icStop', value);
    action('test').disabled = action('reset').disabled = value;
  }
  function clearReset() {
    clearTimeout(resetTimer);
    resetTimer = null;
    action('reset').innerHTML = icon('reset') + '<span>' + t('Reset', 'යළි අරඹන්න') + '</span>';
  }
  function open(i) {
    revision++;
    runtime.stop();
    running(false);
    clearReset();
    index = i;
    lesson = list[i] ?? scratch;
    $('.icTag').textContent =
      i < 0
        ? t('Free practice', 'නිදහස් පුහුණුව')
        : topic(lesson) +
          '　·　' +
          t('Grade 13', '13 ශ්‍රේණිය') +
          '　·　' +
          t('Page ', 'පිටුව ') +
          lesson.page;
    $('.icBar b span').textContent = lesson.name;
    $('.icSide h2').textContent = lesson.title;
    $('.icSide p').textContent = lesson.goal;
    $('details').open = false;
    $('details').hidden = i < 0;
    $('details div').textContent = lesson.hint ?? '';
    $('.icSide>label').textContent =
      lesson.page === 74 ? 'marks.csv' : t('Program input', 'වැඩසටහන් ආදානය');
    input.value = lesson.cases[0][0];
    $('.icTest').hidden = i < 0;
    $('.icTest pre').textContent = lesson.cases[0][1];
    showEditor();
    refresh();
    flush();
    write(
      i < 0
        ? t('Run your code to see the output here.', 'ප්‍රතිදානය බැලීමට කේතය ධාවනය කරන්න.')
        : t(
            'Run to see the output. Use Check solution to unlock the next file.',
            'ප්‍රතිදානය බැලීමට කේතය ධාවනය කරන්න. ඊළඟ ගොනුව විවෘත කිරීමට විසඳුම පරීක්ෂා කරන්න.',
          ),
      'Ctrl + Enter',
    );
    $('.icSide').scrollTop = 0;
    $('.icGrid').scrollTop = 0;
    if (i >= 0) {
      $('.icTree div').hidden = false;
      action('folder').setAttribute('aria-expanded', 'true');
    }
    $('.icTree [aria-current=true]').scrollIntoView({ block: 'nearest' });
  }
  function debugHint(error) {
    const hints = {
      SyntaxError: t(
        'Check the marked line and the line above for missing brackets, quotes or a colon.',
        'අදාළ පේළිය හා පෙර පේළියේ වරහන්, උද්ධෘත ලකුණු සහ දෙතිත බලන්න.',
      ),
      IndentationError: t(
        'Indent the body of a loop, function or condition by four spaces.',
        'ලූපය, ශ්‍රිතය හෝ කොන්දේසිය තුළ පේළි හිස්තැන් හතරකින් ඇතුළට ගන්න.',
      ),
      ValueError: t(
        'Check the input format before converting values.',
        'අගයන් පරිවර්තනයට පෙර ආදානයේ ආකෘතිය බලන්න.',
      ),
      NameError: t(
        'Check the spelling and define the variable before using it.',
        'නම පරීක්ෂා කර භාවිතයට පෙර විචල්‍යය නිර්වචනය කරන්න.',
      ),
      ZeroDivisionError: t(
        'Check that the divisor is non-zero before dividing.',
        'බෙදීමට පෙර භාජකය බිංදුව නොවන බව පරීක්ෂා කරන්න.',
      ),
      EOFError: t(
        'Add one line to Program input for each input() call.',
        'එක් input() සඳහා ආදාන කොටුවේ එක් පේළියක් යොදන්න.',
      ),
      IndexError: t(
        'For a list of length n, positions run from 0 to n − 1.',
        'දිග n වූ ලැයිස්තුවක දර්ශක 0 සිට n − 1 දක්වා වේ.',
      ),
    };
    return hints[error.split(':')[0]];
  }
  async function execute(test) {
    if (busy) {
      runtime.stop();
      return;
    }
    const token = revision,
      code = source(),
      cases = test ? lesson.cases : [[input.value]];
    const empty = t('(no output)', '(ප්‍රතිදානයක් නැත)');
    running(true);
    write(t('Preparing Python on this device…', 'Python සූදානම් වෙමින්…'));
    if (matchMedia('(max-width: 760px)').matches) terminal.scrollIntoView({ block: 'center' });
    try {
      const results = await runtime.run(
        code,
        cases.map((c) => c[0]),
        lesson.page,
        () => write(t('Running…', 'ධාවනය වෙමින්…')),
      );
      if (token !== revision) return;
      if (source() !== code) {
        write(t('Code changed. Run again.', 'කේතය වෙනස් වී ඇත. නැවත ධාවනය කරන්න.'));
        return;
      }
      if (!Array.isArray(results) || results.length !== cases.length) throw Error('run');
      const wrong = results.findIndex(
        ({ error, output }, i) => error || (test && !matches(output, cases[i][1])),
      );
      if (wrong >= 0) {
        const { error, output, line } = results[wrong];
        const head = test ? t('Input', 'ආදානය') + '  ' + cases[wrong][0] + '\n' : '';
        const explanation = error
          ? (line ? t('Line ', 'පේළිය ') + line + ' · ' : '') + error
          : t('Expected', 'අපේක්ෂිත') +
            '  ' +
            (cases[wrong][1] || empty) +
            '\n' +
            t('Received', 'ලැබුණු') +
            '  ' +
            (output || empty);
        const help = test ? lesson.hint : debugHint(error);
        write(
          head + explanation + (help ? '\n\n' + help : ''),
          t('Try again', 'නැවත උත්සාහ කරන්න'),
          'error',
        );
      } else if (test) {
        const gained = !done(lesson);
        state.done[lesson.name] = true;
        recordStudy(save);
        refresh();
        flush();
        write(
          t('All checks passed.', 'සියලු පරීක්ෂණ සාර්ථකයි.') +
            (gained ? '  +100 XP' : '') +
            '\n' +
            results
              .map(
                (r, i) =>
                  '✓  ' + cases[i][0].replaceAll('\n', ' / ') + '  →  ' + (r.output || empty),
              )
              .join('\n'),
          results.length + ' / ' + results.length,
          'ok',
        );
      } else write(results[0].output || empty, t('Finished', 'අවසන්'), 'ok');
      if (index >= 0) {
        const [id] = unit.stations.find(([, p]) => p === lesson.page);
        const rows = results.slice(0, wrong < 0 ? results.length : wrong + 1).map(({error,output},i)=>{
          const value = cases[i][0];
          const expected = lesson.cases.find(([x]) => x === value)?.[1];
          return {
            input: value || t('(empty input)', '(හිස් ආදානය)'),
            expected: expected == null ? '' : expected || empty,
            actual: error || output || empty,
          };
        });
        evidence = { id, file: lesson.name, rows };
        action('report').hidden = false;
      }
    } catch (e) {
      if (token === revision)
        write(
          e.message === 'timeout'
            ? t(
                'Time limit reached. Check whether your loop ends.',
                'කාලය අවසන්. ලූපය අවසන් වේදැයි බලන්න.',
              )
            : e.message === 'stopped'
              ? t('Stopped.', 'නැවැත්වූවා.')
              : t(
                  'Python could not start. Check the connection and try again.',
                  'Python ආරම්භ කළ නොහැක. සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න.',
                ),
          '',
          'error',
        );
    } finally {
      if (token === revision) running(false);
    }
  }
  function destroy() {
    if (disposed) return;
    closeReport?.();
    disposed = true;
    revision++;
    clearTimeout(resetTimer);
    runtime.destroy();
    editor?.destroy();
    flush();
    dialog.close();
    dialog.remove();
  }
  function exit() {
    destroy();
    back();
  }
  dialog.oncancel = (e) => {
    e.preventDefault();
    exit();
  };
  select.onchange = () => open(+select.value);
  dialog.onkeydown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!busy) execute(false);
    }
  };
  dialog.onclick = (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;
    if (btn.dataset.lesson !== undefined) return open(+btn.dataset.lesson);
    switch (btn.dataset.act) {
      case 'tree':
      case 'task': {
        const hidden = $('.icGrid').classList.toggle('icHide-' + btn.dataset.act);
        btn.setAttribute('aria-pressed', String(!hidden));
        break;
      }
      case 'folder': {
        const files = $('.icTree div');
        files.hidden = !files.hidden;
        btn.setAttribute('aria-expanded', String(!files.hidden));
        break;
      }
      case 'exit':
        exit();
        break;
      case 'run':
        execute(false);
        break;
      case 'test':
        execute(true);
        break;
      case 'report':
        closeReport = openReport({ t, save, persist, storage, id: evidence.id, evidence, workshops });
        break;
      case 'next':
        open(index === list.length - 1 ? -1 : index + 1);
        break;
      case 'reset':
        if (!resetTimer) {
          btn.textContent = t('Confirm reset', 'තහවුරු කරන්න');
          resetTimer = setTimeout(clearReset, 3500);
        } else {
          clearReset();
          editor?.replace(lesson.code);
          input.value = lesson.cases[0][0];
          write(t('Starter restored.', 'මුල් කේතය යළි ලබා ගත්තා.'));
        }
        break;
      case 'download': {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([source()], { type: 'text/plain;charset=utf-8' }));
        a.download = lesson.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      }
    }
  };
  dialog.showModal();
  dialog.focus();
  const target = list.findIndex((file) => file.page === page);
  open(target >= 0 ? target : current());
  import(new URL('assets/ict/editor.js?v=2', location.href).href)
    .then((api) => {
      editorApi = api;
      showEditor();
    })
    .catch(() => {
      editorApi = {
        mount: (parent, doc, change) => {
          const area = document.createElement('textarea');
          area.className = 'icFallback';
          area.value = doc;
          area.spellcheck = false;
          area.setAttribute('aria-label', 'Python editor');
          area.oninput = () => change(area.value);
          parent.append(area);
          return {
            destroy: () => area.remove(),
            replace: (v) => {
              area.value = v;
              change(v);
            },
          };
        },
      };
      showEditor();
    });
  return destroy;
}
