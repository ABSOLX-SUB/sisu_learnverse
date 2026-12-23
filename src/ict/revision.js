import { recordStudy } from './activity.js';
import { runner } from './runtime.js';
import { topics, completed, isCorrect } from './revision-data.js';
import './revision.css';

export function diagram(q, t) {
  const tile = (a, b) => '<div><b>' + a + '</b><small>' + b + '</small></div>';
  const arrow = '<span aria-hidden="true">↔</span>';
  switch (q) {
    case 6:
      return [28, 12, 60, 6, 2]
        .map((n, i) => tile('D' + (i + 1), n + t(' hosts', ' ධාරක')))
        .join('');
    case 7:
      return (
        tile(t('Buyer', 'ගැනුම්කරු'), '01') +
        arrow +
        tile(t('Shop', 'වෙළෙඳසල'), '02') +
        arrow +
        tile(t('Courier', 'බෙදාහැරීම'), '03')
      );
    case 8:
      return (
        tile('s01', '51 · 68 · 79') + tile('s02', '65 · 84 · 73') + tile('s03', '43 · 95 · 62')
      );
    case 9:
      return (
        tile('Student', 'S1 · S2') +
        arrow +
        tile('Club', 'C1 · C2') +
        arrow +
        tile('Event', 'E1 · E2')
      );
    case 10:
      return ['08:00', '08:15', '08:30', '08:45']
        .map((h, i) => tile(h, i % 2 ? t('Booked', 'වෙන් කළ') : t('Free', 'හිස්')))
        .join('');
  }
}
export function openRevision({
  t,
  save,
  persist,
  storage,
  initial,
  onSelect,
  missions,
  isOpen,
  practice,
  back,
}) {
  const tr = (s) => t(...s.split('~'));
  const state = (save.ictRevision ??= { sets: {} });
  let index = topics.findIndex((x) => x.q === Number(initial || state.last));
  if (index < 0) index = 0;
  let tab = 0,
    active,
    record,
    dirty = false,
    timer;
  const d = document.createElement('dialog');
  d.className = 'ictRevision';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', t('Past paper revision', 'පසුගිය ප්‍රශ්න පත්‍ර පුනරීක්ෂණය'));
  document.body.append(d);
  const $ = (s) => d.querySelector(s);
  const tabs = [
    t('Quick checks', 'කෙටි ප්‍රශ්න'),
    t('Written task', 'ලිඛිත ප්‍රශ්නය'),
    t('Practicals', 'ප්‍රායෝගික'),
  ];
  function flush() {
    clearTimeout(timer);
    if (dirty) {
      persist();
      dirty = false;
    }
    $('.rvSave').textContent = storage()
      ? t('Saved on this device', 'මෙම උපාංගයේ සුරැකිණි')
      : t('Session only', 'මෙම සැසියට පමණි');
  }
  function change() {
    dirty = true;
    clearTimeout(timer);
    $('.rvSave').textContent = t('Saving…', 'සුරකිමින්…');
    timer = setTimeout(flush, 300);
  }
  function close() {
    if (!d.isConnected) return;
    runtime?.stop();
    flush();
    window.removeEventListener('pagehide', flush);
    d.close();
    d.remove();
    back();
  }
  function stats() {
    let count = 0;
    topics.forEach((x, i) => {
      const n = completed(x, state.sets[x.q]?.answers);
      count += n;
      $('[data-topic="' + i + '"] small').textContent = n + '/5';
    });
    $('.rvTotal').textContent = count + '/25';
    $('progress').value = count;
  }
  function check(i) {
    const item = active.checks[i],
      parent = $('[data-item="' + i + '"]'),
      value = record.answers[i];
    const answered = value != null,
      ok = isCorrect(item, value);
    const order = [
      [2, 0, 1],
      [1, 2, 0],
      [0, 2, 1],
      [2, 1, 0],
      [0, 1, 2],
    ][(index + i) % 5];
    parent.innerHTML = `<div class="rvPrompt"><span>0${i + 1}</span><b id="rvPrompt${i}">${tr(item[0])}</b></div>
 ${
   item[2] === null
     ? `<form data-number="${i}"><input type="text" inputmode="numeric" maxlength="12" aria-labelledby="rvPrompt${i}" required pattern="[0-9]+([.][0-9]+)?" ${ok ? 'readonly' : ''}><button class="rvAction" ${ok ? 'disabled' : ''}>${t('Check', 'පරීක්ෂා කරන්න')}</button></form>`
     : `<div class="rvOptions" role="group" aria-labelledby="rvPrompt${i}">${order.map((v) => `<button data-answer="${v}" aria-pressed="${v === value}" class="${answered && v === 0 ? 'rvRight' : v === value ? 'rvWrong' : ''}" ${ok ? 'disabled' : ''}></button>`).join('')}</div>`
 }
 <div role="status" tabindex="-1" class="rvFeedback ${ok ? 'rvOK' : ''}"></div>`;
    const input = parent.querySelector('input');
    if (input) input.value = value ?? '';
    else
      parent
        .querySelectorAll('[data-answer]')
        .forEach((el) => (el.textContent = tr(item[+el.dataset.answer + 1])));
    if (answered) {
      const note = parent.querySelector('[role=status]');
      note.textContent =
        (ok
          ? t('✓ Correct', '✓ නිවැරදියි')
          : t('Try again. Correct answer', 'නැවත උත්සාහ කරන්න. නිවැරදි පිළිතුර') +
            ' · ' +
            tr(item[1])) +
        ' — ' +
        tr(item[4]);
    }
  }
  function choose(i, value) {
    if (isCorrect(active.checks[i], record.answers[i])) return;
    record.answers[i] = value;
    if (isCorrect(active.checks[i], value)) recordStudy(save);
    change();
    flush();
    check(i);
    stats();
    const el = $('[data-item="' + i + '"] [role=status]');
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'nearest' });
  }
  let runtime;
  async function runMarks(btn) {
    const output = $('.rvOutput');
    if (runtime) {
      runtime.stop();
      return;
    }
    const code = record.text;
    if (!code.trim()) {
      $('#rvText').focus();
      return;
    }
    const worker = (runtime = runner());
    const label = btn.textContent;
    btn.textContent = t('Stop', 'නවත්වන්න');
    output.textContent = t('Preparing Python…', 'Python සූදානම් වෙමින්…');
    const cases = [
      ['s02', '65 84 73'],
      ['s03', '43 95 62'],
      ['s04', 'Not found'],
    ];
    const rows = '[("s01",51,68,79),("s02",65,84,73),("s03",43,95,62)]';
    try {
      const results = await worker.run(
        code + '\nshow(' + rows + ', input())',
        cases.map((c) => c[0]),
        'revision',
        () => {
          output.textContent = t('Running…', 'ධාවනය වෙමින්…');
        },
      );
      output.textContent = results
        .map(({ error, output: actual, line }, i) => {
          const [key, expected] = cases[i];
          if (error)
            return (
              key +
              ' · ' +
              (line && line <= code.split('\n').length ? t('Line ', 'පේළිය ') + line + ' · ' : '') +
              error
            );
          return actual.trim() === expected
            ? '✓ ' + key + ' → ' + expected
            : '× ' +
                key +
                ' → ' +
                (actual || t('No output', 'ප්‍රතිදානයක් නැත')) +
                ' · ' +
                t('Expected ', 'අපේක්ෂිත ') +
                expected;
        })
        .join('\n');
    } catch (e) {
      output.textContent =
        e.message === 'stopped'
          ? t('Stopped', 'නවතා ඇත')
          : e.message === 'timeout'
            ? t('Time limit reached. Check your loop.', 'කාල සීමාව ඉක්මවා ඇත. ලූපය බලන්න.')
            : t('Could not run Python. Try again.', 'Python ධාවනය කළ නොහැක. නැවත උත්සාහ කරන්න.');
    } finally {
      if (record.text !== code) output.textContent = '';
      worker.destroy();
      if (runtime === worker) runtime = null;
      btn.textContent = label;
      if (output.isConnected && output.textContent) output.scrollIntoView({ block: 'nearest' });
    }
  }
  function written() {
    return `<div class="rvWriting"><label for="rvText">${tr(active.task)}</label>
 ${active.q === 8 ? '<p>' + t('Define show(rows, sid). Each tuple contains an ID and three marks. Print the marks separated by spaces or print "Not found".', 'show(rows, sid) අර්ථ දක්වන්න. එක් උපලැකියක අංකය හා ලකුණු තුනක් ඇත. හිස්තැන්වලින් වෙන් කළ ලකුණු හෝ "Not found" මුද්‍රණය කරන්න.') + '</p>' : ''}
 <textarea id="rvText"  rows="6" maxlength="5000" spellcheck="false" placeholder="${t('Write your answer here…', 'ඔබේ පිළිතුර මෙහි ලියන්න…')}"></textarea>
 ${active.q === 8 ? '<button data-run-marks>▷ ' + t('Run Python tests', 'Python පරීක්ෂණ ධාවනය කරන්න') + '</button><div role="status" class="rvOutput"></div>' : ''}
 <p>${t('Compare your own answer with the example. This part is self-assessed.', 'ඔබේ පිළිතුර උදාහරණය සමඟ සසඳන්න. මෙම කොටස ඔබම ඇගයීමට ලක් කරන්න.')}</p>
 <button class="rvAction" data-reveal aria-expanded="false">${t('Show worked answer', 'ආදර්ශ පිළිතුර බලන්න')}</button>
 <div class="rvSolution" hidden><p>${tr(active.model)}</p><pre></pre></div></div>`;
  }
  function links() {
    return (
      '<p>' +
      t(
        'Choose a lesson to practise. Complete earlier activities in the workshop to unlock a locked lesson.',
        'පාඩමක් තෝරන්න. අගුළු හැරීමට වැඩමුළුවේ පෙර ක්‍රියාකාරකම් නිම කරන්න.',
      ) +
      '</p>' +
      active.lessons
        .map((page) => {
          const m = missions.find((x) => x.entry.page === page);
          return `<button class="rvLink" data-lesson-id="${m.id}"><span>${page}</span><b>${tr(m.entry.name)}</b><small>${isOpen(m) ? t('Open lesson', 'පාඩමට') : t('Locked · View workshop', 'අගුළු දමා ඇත · වැඩමුළුවට')} →</small></button>`;
        })
        .join('')
    );
  }
  function draw() {
    runtime?.stop();
    active = topics[index];
    state.last = active.q;
    record = state.sets[active.q] ??= { answers: {}, text: '' };
    onSelect(active.q);
    d.innerHTML = `<div class="rvHeader"><b>ICT &nbsp; / &nbsp; 2025 &nbsp; · &nbsp; ${t('Paper II', 'II පත්‍රය')}</b><span class="rvSave"></span><button data-exit-revision aria-label="${t('Close', 'වසන්න')}">×</button></div>
 <div class="rvGrid">
 <div class="rvSide"><div class="rvStat">${tabs[0]}<strong class="rvTotal"></strong></div><progress max="25" aria-label="${tabs[0]}"></progress>
 <div class="rvTopics">${topics.map((x, i) => `<button data-topic="${i}" aria-pressed="${index === i}" aria-label="Q${x.q} · ${tr(x.title)}"><span>Q${x.q}</span><b>${tr(x.title)}</b><small></small></button>`).join('')}</div>
 <p>${t('Original revision exercises. Your practice score is separate from exam marks.', 'මේවා පුහුණුව සඳහා සැකසූ අභ්‍යාසයි. පුහුණු ලකුණු විභාග ලකුණුවලින් වෙන්ව තබා ගනී.')}</p></div>
 <div class="rvBody" tabindex="-1">
 <div class="rvIntro"><div class="rvSource">Q${active.part} &nbsp; · &nbsp; ${t('Paper PDF', 'ප්‍රශ්න පත්‍ර PDF')} ${active.paper} &nbsp; · &nbsp; ${t('Marking scheme PDF', 'ලකුණු යෝජනා PDF')} ${active.scheme}</div>
 <h2>${tr(active.title)}</h2>
 <div class="rvDiagram">${diagram(active.q, t)}</div>
 <p>${tr(active.context)}</p></div>
 <div class="rvTabs">${tabs.map((x, i) => `<button data-rv-tab="${i}" aria-pressed="${tab === i}">${x}</button>`).join('')}</div>
 <div class="rvContent">${tab === 0 ? active.checks.map((_, i) => '<div data-item="' + i + '"></div>').join('') : tab === 1 ? written() : links()}</div></div></div>
 <div class="rvBottom"><button data-prev-topic ${index === 0 ? 'disabled' : ''}>← ${t('Previous', 'පෙර')}</button>
 ${tab === 0 ? '<button data-retry-set>' + t('Retry set', 'නැවත කරන්න') + '</button>' : ''}
 <button class="rvAction" data-next-topic>${index === 4 ? t('Finish', 'අවසන් කරන්න') : t('Next', 'ඊළඟ') + ' · Q' + (active.q + 1) + ' →'}</button></div>`;
    if (tab === 0) active.checks.forEach((_, i) => check(i));
    if (tab === 1) {
      $('#rvText').value = record.text;
      if (active.q === 8) $('#rvText').placeholder = 'def show(rows, sid):';
      $('pre').textContent = active.solution;
    }
    stats();
    dirty = true;
    flush();
    if (d.open) $('.rvBody').focus({ preventScroll: true });
  }
  d.oninput = (e) => {
    if (e.target.id === 'rvText') {
      record.text = e.target.value;
      if ($('.rvOutput')) {
        $('.rvOutput').textContent = '';
        runtime?.stop();
      }
      change();
    }
  };
  d.onsubmit = (e) => {
    e.preventDefault();
    choose(+e.target.dataset.number, e.target.querySelector('input').value.trim());
  };
  d.onclick = (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;
    const a = btn.dataset;
    if ('runMarks' in a) return runMarks(btn);
    if ('exitRevision' in a) return close();
    if ('answer' in a) return choose(+btn.closest('[data-item]').dataset.item, +a.answer);
    if ('lessonId' in a) {
      const m = missions[+a.lessonId];
      close();
      practice(m);
      return;
    }
    if ('reveal' in a) {
      const box = $('.rvSolution');
      box.hidden = !box.hidden;
      btn.setAttribute('aria-expanded', String(!box.hidden));
      btn.textContent = box.hidden
        ? t('Show worked answer', 'ආදර්ශ පිළිතුර බලන්න')
        : t('Hide worked answer', 'ආදර්ශ පිළිතුර සඟවන්න');
      if (!box.hidden) box.scrollIntoView({ block: 'nearest' });
      return;
    }
    if ('retrySet' in a) {
      if (!btn.dataset.confirm) {
        btn.dataset.confirm = '1';
        btn.textContent = t('Clear these five answers?', 'පිළිතුරු පහ ඉවත් කරමුද?');
        return;
      }
      record.answers = {};
    } else if ('rvTab' in a) tab = +a.rvTab;
    else if ('topic' in a) {
      index = +a.topic;
      tab = 0;
    } else if ('nextTopic' in a) {
      if (index === 4) return close();
      index++;
      tab = 0;
    } else if ('prevTopic' in a) {
      index--;
      tab = 0;
    } else return;
    draw();
  };
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  draw();
  d.showModal();
  window.addEventListener('pagehide', flush);
  return close;
}
