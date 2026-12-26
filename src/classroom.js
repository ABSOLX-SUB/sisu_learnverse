import { mark, button, studioTools } from './boardTools.js';
import { keyboardInset } from './device.js';
import { hostedPreview } from './hosting.js';
import { lessonBoard } from './lessonMap.js';
import { attachments } from './attachments.js';
import { downloadBoard } from './material.js';
import { approaches, learningPreferences, sizeSelect, focusOptions } from './learning.js';
import { companion } from './companion.js';
import { preferences, choices } from './subjects.js';
import { streamField, streamPreview, streamPicker } from './streamPicker.js';
import { localized } from './medium.js';
import { balanceButton } from './membership.js';
import { teachers, settings, levels } from './faculty.js';
import { notebook, writeAnswer } from './board.js';
import { modulesFor, moduleCount, standardParts } from './modules.js';
import { browserTeacher } from './browserTeacher.js';
import { presenter } from './presenter.js';

const sound =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10v4m4-8v12m5-16v20m5-15v10m4-8v6"/></svg>';
const mic =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6a3 3 0 1 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v4m-3 0h6"/></svg>';
const stage = '<div class="teacherStage"><img alt=""></div>';
const guide = [
  'Use simple language and introduce one idea at a time.',
  'Build on the basics with more detailed reasoning.',
  'Explore technical details and follow the full derivation.',
];
export function personalize(page, ui, wizard) {
  const learner = wizard?.draft ?? ui.student(),
    pref = preferences(learner),
    config = settings(learner);
  const { focus, fontSize } = learningPreferences(learner);
  const who = teachers[config.teacher];
  page.innerHTML = `<section class="shelf studentPane">
   <div class="studentTools">
     <button class="catalogBack" type="button" id="backProfile">${ui.icon('left')} ${wizard ? 'Profile details' : 'Profile'}</button>
     <span>${wizard ? 'Step 2 of 2 · Class settings' : ui.safe(learner.name)}</span>
   </div>
   <h1>Personalize your class</h1>
   <p class="studentIntro">${choices.level[pref.level]} · ${choices.syllabus[pref.syllabus]} · ${choices.medium[pref.medium]}</p>
   <form class="studentPreferences">
     <section class="studentCard">
       <h2>Choose your teacher</h2>
       <div class="mentorPreview">
         ${stage}
         <div class="teacherDescription" aria-live="polite"><h3></h3><p></p><button class="sample" type="button"></button></div>
       </div>
       <fieldset class="teacherRoster" aria-label="Teacher">
         ${teachers.map((t) => `<label title="${t.style}"><input type="radio" name="teacher" value="${t.id}" ${t.id === who.id ? 'checked' : ''}><span>${t.name}</span></label>`).join('')}
       </fieldset>
       <div class="studentDetails classStream">${streamField}${streamPreview}</div>
     </section>
     <section class="studentCard studentDetails">
       <h2>Learning preferences</h2>
       <div class="studentPair">
         <label>Preferred name<input type="text" name="nickname" maxlength="24" autocomplete="nickname" placeholder="Your nickname" value="${ui.safe(config.name)}"></label>
         <div>Board text${sizeSelect(fontSize)}</div>
       </div>
       <fieldset><legend>Difficulty</legend>
         <div class="studentChoice">${levels.map((level) => `<label><input type="radio" name="level" value="${level}" ${level === config.difficulty ? 'checked' : ''}><span>${level}</span></label>`).join('')}</div>
         <p id="difficultyInfo" aria-live="polite"></p>
       </fieldset>
       <fieldset><legend>Learning focus</legend>
         <div class="studentChoice">${Object.entries(approaches)
           .map(
             ([key, item]) =>
               `<label><input type="radio" name="focus" value="${key}" ${key === focus ? 'checked' : ''}><span>${item.label}</span></label>`,
           )
           .join('')}</div>
         <p id="focusInfo" aria-live="polite"></p>
       </fieldset>
       <div class="studentActions">
         <button type="button" class="studentButton cancelEdit">${wizard ? 'Back' : 'Cancel'}</button>
         <button class="studentButton saveStudent">${wizard ? 'Create profile' : 'Save preferences'}</button>
       </div>
     </section>
   </form></section>`;
  const find = (s) => page.querySelector(s),
    form = find('form'),
    sample = find('.sample');
  const readCatalog = streamPicker(form, pref);
  const player = presenter(find('.teacherStage'), ui.still, (playing, error) => {
    sample.innerHTML = sound + (error ? 'Retry audio' : playing ? 'Stop preview' : 'Preview voice');
    sample.setAttribute('aria-pressed', playing);
  });
  function change() {
    const t = teachers[Number(form.elements.teacher.value)];
    find('.teacherDescription h3').textContent = t.name;
    find('.teacherDescription p').textContent = t.style;
    player.select(t);
    sample.onclick = () => player.play('intro' + t.id);
  }
  function update() {
    find('#focusInfo').textContent = approaches[form.elements.namedItem('focus').value].detail;
    find('#difficultyInfo').textContent = guide[levels.indexOf(form.elements.level.value)];
  }
  find('#backProfile').onclick = wizard
    ? () => {
        savePreferences();
        wizard.back();
      }
    : ui.back;
  find('.cancelEdit').onclick = find('#backProfile').onclick;
  form.onchange = (e) => (e.target.name === 'teacher' ? change() : update());
  function savePreferences() {
    learner.catalog = readCatalog();
    learner.classroom = {
      teacher: Number(form.elements.teacher.value),
      difficulty: form.elements.level.value,
      name: form.elements.nickname.value.trim(),
      focus: form.elements.namedItem('focus').value,
      fontSize: Number(form.elements.fontSize.value),
    };
  }
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!wizard && learner !== ui.student()) return;
    player.stop();
    savePreferences();
    if (wizard) return wizard.finish();
    ui.persist();
    ui.back();
  };
  change();
  update();
  return player.dispose;
}
export function classroom(page, subject, ui, module = null) {
  const learner = ui.student(),
    { medium } = preferences(learner),
    si = medium === 'si';
  const { teacher, difficulty } = settings(learner),
    t = teachers[teacher];
  const preferencesForBoard = learningPreferences(learner);
  const book = notebook(learner, subject.id, medium, module?.number ?? null);
  const listed = !!modulesFor(subject);
  const device = hostedPreview ? browserTeacher() : null;
  const text = (en, sinhala) => (si ? sinhala : en);
  const safe = ui.safe;
  const tools = document.createElement('div');
  tools.className = 'boardTools';
  tools.innerHTML = `<button class="past">${ui.icon('folder')}<span>My Work</span></button>${balanceButton(learner)}`;
  const header = document.querySelector('header');
  header.querySelector('.right').prepend(tools);
  const breadcrumb = document.createElement('div');
  breadcrumb.className = 'boardCrumb';
  breadcrumb.innerHTML = listed
    ? `<a href="#lesson/${subject.id}" aria-label="Contents" title="${safe(localized(subject, medium).name)} contents">${ui.icon('left')}<b>${module ? module.number + '. ' + safe(module.title) : localized(subject, medium).name}</b></a><span>${module ? safe(localized(subject, medium).name) + ' · ' : ''}${choices.medium[medium]}</span>`
    : `<a href="#lesson" aria-label="All subjects" title="All subjects">${ui.icon('left')}<b>${localized(subject, medium).name}</b></a><span>${subject.level === 'al' ? 'A/L' : 'O/L'} · ${choices.medium[medium]}</span>`;
  header.querySelector('.logo').after(breadcrumb);
  page.innerHTML = `<section class="studio">
    <article class="whiteboard" aria-label="AI teacher whiteboard">
      <div class="boardBar floating">
        <button type="button" id="showTeacher" hidden aria-label="Show teacher" title="Show teacher"><img src="${t.portrait}" alt=""></button>
        <button type="button" id="saveLesson"></button>
        <button type="button" id="downloadNotes" title="Download lesson (.txt)" aria-label="Download notes">${ui.icon('download')}</button>
        ${button('settings', 'Class settings', 'id="boardSettings" aria-expanded="false"')}
        ${button('expand', 'Expand board', 'id="expandBoard" aria-pressed="false"')}
        <div class="boardPrefs floating" hidden>
          <a href="#profile" data-act="profile" title="Personalize your class in Profile"><img src="${t.portrait}" alt=""><span>${t.name}<small>${difficulty} · Change in Profile</small></span>${mark('next')}</a>
          <label>Learning focus<select class="focusSelect" aria-label="Learning focus">${focusOptions(preferencesForBoard.focus)}</select></label>
          <div>Text size ${sizeSelect(preferencesForBoard.fontSize)}</div>
          <label>Teacher voice<input type="checkbox" class="autoRead"></label>
          <label>Show transcript<input type="checkbox" class="showTranscript"></label>
          <label>Idle animation<input type="checkbox" class="idleMotion"></label>
          ${device ? '<button hidden type="button" class="removeDownload">Remove AI download (397 MB)</button>' : ''}
        </div>
      </div>
      <div class="boardSurface">
        <div class="lessonStage" role="region" aria-label="Teacher’s board, view only" lang="${medium}" tabindex="0"></div>
        ${studioTools}
      </div>
      <div class="companionArea">
        <div class="companion" style="--tint:${t.tint}" role="group" aria-label="Animated teacher">
          ${stage}
          <div class="petActions">
            <button class="moveTeacher" aria-label="Move teacher" title="Drag or use arrow keys to move. Click to switch sides."></button>
            <button type="button" class="explainLesson"></button>
            <button type="button" class="teacherVoice"></button>
            <button class="hideTeacher" aria-label="Hide teacher" title="Hide teacher"></button>
          </div>
        </div>
      </div>
    </article>
    <div class="desk">
      <input hidden type="file" class="studyFile" aria-label="Attach file">
      <div class="studyChip" hidden></div>
      <div class="classTools" id="classTools" hidden></div>
      <div class="moduleBar" hidden></div>
      <form class="askTeacher">
        <button type="button" class="newTool" ${hostedPreview ? 'hidden' : ''} title="Attach file" aria-label="Attach file" aria-controls="classTools" aria-expanded="false">${ui.icon('plus')}</button>
        <textarea maxlength="1400" rows="1" aria-label="Ask your teacher" placeholder="${text('Ask ' + t.name.split(' ')[0] + ' about ' + subject.name.toLowerCase() + '…', 'ප්‍රශ්නයක් අසන්න…')}"></textarea>
        <button type="button" class="dictate" aria-label="Speak a question">${mic}</button>
        <button class="sendAnswer" aria-label="Send question">${mark('send')}</button>
      </form>
      <div class="boardFoot"><small class="classStatus" role="status"></small>
        ${hostedPreview ? `<button type="button" class="readScript">${text('Transcript', 'පැහැදිලි කිරීම')}</button>` : ''}
      </div>
    </div></section>`;
  const find = (q) => page.querySelector(q),
    input = find('.askTeacher textarea'),
    status = find('.classStatus'),
    send = find('.sendAnswer'),
    auto = find('.autoRead');
  const compact = matchMedia('(max-width: 430px)');
  const prompt = input.placeholder;
  function fitPrompt() {
    input.placeholder = compact.matches ? text('Ask your teacher…', 'ප්‍රශ්නයක් අසන්න…') : prompt;
  }
  const expand = find('#expandBoard');
  function focusBoard(value) {
    document.body.classList.toggle('focusBoard', value);
    expand.innerHTML = mark(value ? 'shrink' : 'expand');
    expand.title = value ? 'Exit expanded board' : 'Expand board';
    expand.setAttribute('aria-label', expand.title);
    expand.setAttribute('aria-pressed', String(value));
  }
  expand.onclick = () => focusBoard(!document.body.classList.contains('focusBoard'));
  const settingsBtn = find('#boardSettings'),
    prefs = find('.boardPrefs');
  const removeDownload = find('.removeDownload');
  if (device) {
    removeDownload.onclick = async () => {
      if (pending) return;
      removeDownload.disabled = true;
      try {
        await device.removeDownload();
        removeDownload.hidden = true;
        status.textContent = text(
          'AI download removed. Your lessons are saved.',
          'AI බාගත කිරීම ඉවත් කළා. පාඩම් සුරැකී ඇත.',
        );
      } catch {
        status.textContent = text(
          'Close other lessons and try again.',
          'අනෙක් පාඩම් වසා නැවත උත්සාහ කරන්න.',
        );
      } finally {
        removeDownload.disabled = false;
      }
    };
  }
  function togglePrefs(visible) {
    prefs.hidden = !visible;
    settingsBtn.setAttribute('aria-expanded', visible);
    if (visible && device) {
      device
        .cached()
        .catch(() => false)
        .then((cached) => {
          removeDownload.hidden = !cached;
        });
    }
  }
  settingsBtn.onclick = () => togglePrefs(prefs.hidden);
  const life = new AbortController();
  const studio = find('.studio');
  const viewport = window.visualViewport;
  function fitKeyboard() {
    const inset = document.activeElement === input ? keyboardInset(innerHeight, viewport) : 0;
    studio.style.setProperty('--keyboard', inset + 'px');
  }
  for (const event of ['resize', 'scroll'])
    viewport?.addEventListener(event, fitKeyboard, { signal: life.signal });
  input.addEventListener('focus', fitKeyboard, { signal: life.signal });
  input.addEventListener('blur', fitKeyboard, { signal: life.signal });
  fitPrompt();
  compact.addEventListener('change', fitPrompt, { signal: life.signal });
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!prefs.hidden && !e.target.closest('.boardPrefs,#boardSettings')) togglePrefs(false);
    },
    { signal: life.signal },
  );
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && !prefs.hidden) {
        togglePrefs(false);
        settingsBtn.focus();
      } else if (e.key === 'Escape' && !ui.panel.open) focusBoard(false);
    },
    { signal: life.signal },
  );
  const size = find('select[name=fontSize]');
  const focus = find('.focusSelect');
  function applySize() {
    find('.studio').style.setProperty('--board-font', preferencesForBoard.fontSize + 'pt');
  }
  size.onchange = focus.onchange = () => {
    preferencesForBoard.focus = focus.value;
    preferencesForBoard.fontSize = Number(size.value);
    learner.classroom = { ...settings(learner), ...preferencesForBoard };
    applySize();
    ui.persist();
  };
  applySize();
  const defaultStatus = () => {
    if (!ui.storage()) return 'Storage unavailable. Your work will only last until you reload.';
    if (hostedPreview)
      return text(
        'Try “Explain this” or “Give me an example”.',
        '“මේක පැහැදිලි කරන්න” හෝ “උදාහරණයක් දෙන්න” අසන්න.',
      );
    return si
      ? 'Sinhala is experimental. Check important details.'
      : 'AI explanations can contain mistakes.';
  };
  let pending,
    recognition,
    disposed = false;
  const player = presenter(find('.teacherStage'), ui.still, (_, error) => {
    if (error)
      status.textContent = si
        ? 'No Sinhala voice available on this device.'
        : 'Audio unavailable on this device.';
  });
  player.select(t);
  auto.checked = learner.readAloud ?? !si;
  const playbackState = companion(find, learner, ui, player);
  const options = () => ({
    subject: subject.name,
    style: t.style,
    focus: preferencesForBoard.focus,
    medium,
    level: difficulty,
  });
  auto.onchange = () => {
    learner.readAloud = auto.checked;
    ui.persist();
    lesson.voiceChanged();
  };
  find('.teacherVoice').onclick = () => auto.click();
  find('.explainLesson').onclick = () => {
    if (!auto.checked) auto.click();
    else lesson.explain();
  };
  const lesson = lessonBoard({
    find,
    ui,
    subject,
    book,
    si,
    player,
    playbackState,
    options,
    voice: () => auto.checked,
    paint,
    persist: () => {
      ui.persist();
      updateDownload(false);
      status.textContent = defaultStatus();
    },
  });
  function paint(node, raw) {
    const clean = raw
      .trim()
      .replace(/^(whiteboard notes|whiteboard)\s*[:\n]+/i, '')
      .replace(/^#{1,5}\s+/gm, '')
      .replace(/\n{3,}/g, '\n\n');
    const formatted = safe(clean).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    // Keep the teacher's original text and emphasize short equations on the board.
    node.innerHTML = formatted.replace(/^[^\n]{1,85}$/gm, (line) =>
      /[→⇌]|(?:[₀-₉\d]|\s)\s*=\s*\S/.test(line) && !/[?!.]$/.test(line.trim())
        ? '<span class="equationLine">' + line + '</span>'
        : line,
    );
  }
  function restore(topic) {
    updateDownload(false);
    status.textContent = defaultStatus();
    lesson.restore(topic);
  }
  function busy(value) {
    send.setAttribute('aria-label', value ? 'Stop writing' : 'Send question');
    send.innerHTML = value ? '<i></i>' : mark('send');
    input.readOnly = value;
    find('.newTool').disabled = value;
    if (removeDownload) removeDownload.disabled = value;
    const remove = find('.studyChip button');
    if (remove) remove.disabled = value;
    updateDownload(value);
    player.thinking(value);
    lesson.loading(value);
    find('.dictate').disabled = value;
  }
  function cancel() {
    pending?.abort();
    pending = null;
    recognition?.abort();
    lesson.stop();
    busy(false);
  }
  function open(board, topic) {
    cancel();
    book.open(board);
    files?.clear();
    input.value = '';
    input.style.height = '';
    ui.panel.close();
    restore(topic);
    if (module) plan() ? showBar() : planModule();
    if (!matchMedia('(pointer:coarse)').matches) input.focus({ preventScroll: true });
  }
  find('#newBoard').onclick = () => open(null);
  function download(board = lesson.exportBoard()) {
    if (board) downloadBoard(board, subject.name, choices.medium[medium]);
  }
  const files = !hostedPreview
    ? attachments({
        find,
        ui,
        input,
        medium,
        status,
        defaultStatus,
      })
    : null;
  if (hostedPreview) {
    find('.readScript').onclick = () => find('.showTranscript').click();
  }
  find('#downloadNotes').onclick = () => download();
  function updateDownload(waiting) {
    find('#downloadNotes').disabled = waiting;
  }
  function myWork() {
    if (lesson.pause())
      ui.panel.addEventListener('close', lesson.resume, { once: true, signal: life.signal });
    const list = book.list,
      saved = book.bookmarks;
    const lessonName = (board, i) => (i ? board.turns[i - 1]?.q : board.canvas?.model?.title);
    const time = (board) => new Date(board.time).toLocaleString();
    ui.show(`<div class="notebook"><h2>My Work</h2><p>${subject.name} · ${choices.medium[medium]} · This browser</p>
      <h3>${mark('bookmark')} Saved lessons</h3>
      ${
        saved
          .map(
            ({ board, topic, time: when }, i) =>
              `<div><button data-bookmark="${i}"><b>${safe(lessonName(board, topic) || subject.name)}</b><small>${new Date(when).toLocaleString()}</small></button>
           <button data-export="${list.indexOf(board)}" aria-label="Download notes" title="Download lesson (.txt)">${ui.icon('download')}</button></div>`,
          )
          .join('') || '<p>Select Save on a lesson to find it here.</p>'
      }
      <h3>Recent boards</h3>
      ${list.map((item, i) => `<div><button data-board="${i}"><b>${safe(item.turns[0]?.source || item.turns[0]?.q || item.canvas?.model?.title || subject.name + ' board')}</b><small>${time(item)} · ${item.turns.length ? item.turns.length + (item.turns.length === 1 ? ' question' : ' questions') : 'Guided lesson'}</small></button><button data-export="${i}" aria-label="Download notes" title="Download lesson (.txt)">${ui.icon('download')}</button><button data-del="${i}">Delete</button></div>`).join('') || '<p>Your recent lessons will appear here.</p>'}
      <button class="primary" id="freshBoard">New board</button></div>`);
    ui.panel.querySelector('.notebook').onclick = (e) => {
      const button = e.target.closest('button');
      if (!button) return;
      if (button.id === 'freshBoard') return open(null);
      if (button.dataset.bookmark !== undefined) {
        const { board, topic } = saved[button.dataset.bookmark];
        return open(board, topic);
      }
      if (button.dataset.export !== undefined) return download(list[button.dataset.export]);
      if (button.dataset.board !== undefined) return open(list[button.dataset.board]);
      if (button.dataset.del !== undefined) {
        if (button.textContent === 'Delete') {
          button.textContent = list[button.dataset.del].saved ? 'Delete with saves?' : 'Confirm';
          return;
        }
        const board = list[button.dataset.del];
        if (board === book.current) {
          cancel();
          book.open(null);
          restore();
        }
        book.delete(board);
        ui.persist();
        myWork();
      }
    };
  }
  tools.querySelector('.past').onclick = myWork;
  tools.querySelector('.past').setAttribute('aria-label', 'My Work');
  input.oninput = () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 106) + 'px';
  };
  input.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (!pending) find('form').requestSubmit();
    }
  };
  function confirmModel(signal) {
    return new Promise((resolve) => {
      let accepted = false;
      ui.show(`<div class="deviceTeacher" lang="${medium}">
        <h2>${text('Ask beyond this lesson', 'පාඩමෙන් ඔබ්බට ප්‍රශ්න අසන්න')}</h2>
        <p>${text('This question needs the optional AI teacher. Download about 407 MB from Hugging Face and Sisu to run it in this browser. Your typed questions stay on this device.', 'මේ ප්‍රශ්නයට පිළිතුරු දීමට AI ගුරුවරයා අවශ්‍යයි. මේ බ්‍රවුසරයේ භාවිතයට Hugging Face සහ Sisu වෙතින් 407 MB පමණ බාගන්න. ඔබ ටයිප් කරන ප්‍රශ්න මේ උපාංගයේම රැඳේ.')}</p>
        <p>${text('Answers may be slow or inaccurate, especially in Sinhala. For instant help without a download, try “Give me an example”.', 'පිළිතුරු ලැබීමට කාලයක් ගත විය හැකි අතර, විශේෂයෙන් සිංහලෙන් වැරදි විය හැකියි. බාගත නොකර “උදාහරණයක් දෙන්න” යැයි අසන්න.')}</p>
        <div><button class="primary" id="enableTeacher">${text('Download and answer', 'බාගත කර පිළිතුර ලබාගන්න')}</button>
        <button class="studentButton" id="keepTyping">${text('Keep typing', 'නැවත ටයිප් කරන්න')}</button></div></div>`);
      const close = () => ui.panel.close();
      ui.panel.querySelector('#enableTeacher').onclick = () => {
        accepted = true;
        close();
      };
      ui.panel.querySelector('#keepTyping').onclick = close;
      signal.addEventListener('abort', close, { once: true });
      ui.panel.addEventListener(
        'close',
        () => {
          signal.removeEventListener('abort', close);
          resolve(accepted && !signal.aborted);
        },
        { once: true },
      );
    });
  }
  find('form').onsubmit = async (e) => {
    e.preventDefault();
    if (pending) {
      cancel();
      lesson.returnToStep();
      status.textContent = defaultStatus();
      input.focus();
      return;
    }
    const q = files ? files.question() : input.value.trim();
    if (!q) return input.focus();
    if (location.protocol === 'file:') {
      status.innerHTML =
        'AI needs the local server. <a href="http://127.0.0.1:4217/#lesson/' +
        subject.id +
        '"><u>Open the classroom</u></a>';
      return;
    }
    await ask(q, (signal) => (files ? files.prepare(q, signal) : {}));
  };
  // Writes one answer from the teacher on the board. A module part sends its own
  // request (part.prompt) under a short heading (q) and asks for the longer lesson format.
  async function ask(q, prepare, part = null) {
    cancel();
    if (matchMedia('(pointer:coarse)').matches) input.blur();
    const req = (pending = new AbortController());
    busy(true);
    const report = (message) => {
      if (req === pending) status.textContent = message;
    };
    report(text('Preparing your explanation…', 'පැහැදිලි කිරීම සකසමින්…'));
    try {
      const { material, label } = await prepare(req.signal);
      if (req !== pending) return;
      lesson.stream(q, text('Thinking…', 'සිතමින්…'));
      const history = lesson
        .context()
        .slice(-4)
        .map(({ q, a }) => ({ q: q.slice(0, 480), a: a.slice(0, 900) }));
      const stream = (partial) => {
        if (req !== pending) return;
        report(text(t.name.split(' ')[0] + ' is writing…', 'පිළිතුර ලියමින්…'));
        lesson.stream(q, partial);
      };
      const steps = device
        ? await device.answer(
            part ? part.prompt : q,
            {
              ...options(),
              subject,
              si,
              frames: lesson.guided,
              history,
              afterGenerated: book.turns[lesson.parent() - 1]?.steps?.[0]?.generated,
            },
            { signal: req.signal, stream, report, confirmModel },
          )
        : await writeAnswer(
            part ? part.prompt : q,
            { ...options(), material, ...(part ? { part: true } : {}), history },
            req.signal,
            stream,
          );
      if (req !== pending || learner !== ui.student()) return;
      if (!steps) {
        lesson.returnToStep();
        report(defaultStatus());
        return;
      }
      book.append(q, steps.map((s) => s.note).join('\n\n'), label, lesson.parent(), steps);
      part?.done();
      lesson.done();
      ui.persist();
      if (!part) {
        input.value = '';
        input.oninput();
      }
      report(
        hostedPreview
          ? text(
              'Check important details. Answers can contain mistakes.',
              'පිළිතුරේ වැරදි තිබිය හැකියි. කරුණු පරීක්ෂා කරන්න.',
            )
          : defaultStatus(),
      );
    } catch (error) {
      if (req !== pending) return;
      lesson.returnToStep();
      status.textContent = hostedPreview
        ? text(
            'On-device AI unavailable. Retry or ask “Explain this”.',
            'AI ගුරුවරයා ලබා ගත නොහැකියි. “මේක පැහැදිලි කරන්න” යැයි අසන්න.',
          )
        : error instanceof TypeError
          ? 'Cannot reach the local teacher. Check the server and retry.'
          : error.message;
    } finally {
      if (req === pending) {
        pending = null;
        busy(false);
        showBar();
        if (!part && !ui.panel.open && !matchMedia('(pointer:coarse)').matches)
          input.focus({ preventScroll: true });
      }
    }
  }

  // A module is planned into parts once, then taught one part at a time, in order.
  const bar = find('.moduleBar');
  const plan = () => book.current?.plan;
  function showBar() {
    if (!module || disposed) return;
    bar.hidden = false;
    const p = plan();
    if (!p) {
      bar.innerHTML = `<span class="partLabel"><b>${text('Planning this module…', 'මොඩියුලය සැලසුම් කරමින්…')}</b>${safe(module.title)}</span>`;
      return;
    }
    const n = p.parts.length,
      k = Math.min(p.taught ?? 0, n);
    const following = module.number < moduleCount(subject) ? module.number + 1 : 0;
    bar.innerHTML = `<ol class="partList" aria-label="${k} of ${n} parts taught">${p.parts
      .map((title, i) => `<li class="${i < k ? 'done' : i === k ? 'next' : ''}" title="${i + 1}. ${safe(title)}"></li>`)
      .join('')}</ol>
      <span class="partLabel"><b>${k < n ? text(`Part ${k + 1} of ${n}`, `${n} න් ${k + 1} වන කොටස`) : text('Module complete', 'මොඩියුලය අවසන්')}</b>${k < n ? safe(p.parts[k]) : text(`All ${n} parts taught. Ask anything below.`, 'කොටස් සියල්ල උගන්වා ඇත.')}</span>
      ${
        k < n
          ? `<button type="button" class="primary" data-part="${k}">${k ? text('Teach next part', 'ඊළඟ කොටස') : text('Start the lesson', 'පාඩම අරඹන්න')} ${ui.icon('right')}</button>`
          : following
            ? `<a class="primary" href="#lesson/${subject.id}/${following}">${text('Next module', 'ඊළඟ මොඩියුලය')} ${ui.icon('right')}</a>`
            : `<a class="primary" href="#lesson/${subject.id}">${text('Contents', 'පටුන')}</a>`
      }`;
    for (const b of bar.querySelectorAll('[data-part]')) b.disabled = !!pending;
  }
  bar.onclick = (e) => {
    const b = e.target.closest('[data-part]');
    if (b && !pending) teachPart(Number(b.dataset.part));
  };
  function teachPart(i) {
    const p = plan(),
      n = p.parts.length,
      title = p.parts[i];
    return ask(
      text(`Part ${i + 1} of ${n}: `, `කොටස ${i + 1}/${n}: `) + title,
      async () => ({}),
      {
        prompt:
          `Teach part ${i + 1} of ${n} of the A/L ${subject.name} module "${module.title}": ${title}. ` +
          (i ? `Earlier parts covered: ${p.parts.slice(0, i).join('; ')}. ` : '') +
          'Teach this part completely, from its first idea to a worked example.',
        done() {
          p.taught = Math.max(p.taught ?? 0, i + 1);
        },
      },
    );
  }
  async function planModule() {
    showBar();
    // Ask the teacher for a plan; try again once (the model may be busy), then use the standard parts.
    let parts = null;
    for (let tries = 0; tries < 2 && !parts && !disposed; tries++) {
      if (tries) await new Promise((r) => setTimeout(r, 1500));
      try {
        const r = await fetch('/api/outline', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subject: subject.name, text: module.title, medium }),
          signal: life.signal,
        });
        if (r.ok) parts = (await r.json()).parts;
      } catch {}
    }
    parts ??= standardParts;
    if (disposed || plan()) return showBar();
    book.open(null);
    book.setPlan({ parts, taught: 0 });
    ui.persist();
    showBar();
    teachPart(0);
  }

  const micButton = find('.dictate');
  micButton.onclick = () => {
    if (recognition) {
      recognition.stop();
      return;
    }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const fail = () => {
      status.textContent = text(
        'Voice input is unavailable. Type your question instead.',
        'හඬ භාවිත කළ නොහැකියි. ඔබේ ප්‍රශ්නය ටයිප් කරන්න.',
      );
      input.focus();
    };
    if (!Recognition) return fail();
    lesson.stop();
    try {
      recognition = new Recognition();
      recognition.lang = si ? 'si-LK' : 'en-US';
      recognition.onresult = (e) => {
        if (!disposed) {
          input.value = e.results[0][0].transcript;
          input.oninput();
          status.textContent = 'Check your words before sending.';
          input.focus();
        }
      };
      recognition.onerror = () => {
        if (!disposed) fail();
      };
      recognition.onend = () => {
        recognition = null;
        micButton.setAttribute('aria-pressed', false);
      };
      recognition.start();
      micButton.setAttribute('aria-pressed', true);
      status.textContent = 'Listening…';
    } catch {
      recognition = null;
      fail();
    }
  };
  restore();
  // A module opens on its own board; a new one is planned and its first part taught.
  if (module) plan() ? showBar() : planModule();
  return () => {
    disposed = true;
    cancel();
    document.body.classList.remove('focusBoard');
    files?.dispose();
    device?.dispose();
    life.abort();
    lesson.dispose();
    tools.remove();
    breadcrumb.remove();
    player.dispose();
  };
}
