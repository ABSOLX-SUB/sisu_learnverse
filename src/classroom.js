import { mark, button, modeButtons, studioTools } from './boardTools.js';
import { lessonMap } from './lessonMap.js';
import { attachments } from './attachments.js';
import { downloadBoard } from './material.js';
import { approaches, learningPreferences, sizeSelect, focusOptions } from './learning.js';
import { companion } from './companion.js';
import { preferences, choices } from './subjects.js';
import { localized } from './medium.js';
import { reviewActivity } from './catalog.js';
import { access, available, lessonQuote } from './credits.js';
import { balanceButton } from './membership.js';
import { teachers, settings, levels } from './faculty.js';
import { notebook, writeAnswer } from './board.js';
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
const bar = (s, ui) =>
  `<div class="planTop"><a class="catalogBack" href="#lesson">${ui.icon('left')} All subjects</a><span>${s.name} · ${s.level === 'al' ? 'A/L' : 'O/L'} · ${choices.medium[preferences(ui.student()).medium]}</span>${balanceButton(ui.student())}</div>`;
export function personalize(page, subject, ui, wizard) {
  const learner = wizard?.draft ?? ui.student(),
    pref = preferences(learner),
    config = settings(learner);
  const { focus, fontSize } = learningPreferences(learner);
  const status = subject && access(learner, 'lesson', subject);
  const cost = subject && lessonQuote(subject, pref.medium).cost;
  const heading = subject
    ? bar(subject, ui)
    : `<div class="planTop">
    <button class="catalogBack" type="button" id="backProfile">${ui.icon('left')} ${wizard ? 'Profile details' : 'Back'}</button>
    <span>${wizard ? 'Step 2 of 2 · ' : ''}${ui.safe(learner.name)}</span></div>`;
  const who = teachers[config.teacher];
  page.innerHTML = `<section class="shelf classSetup">
 ${heading}
 <div class="setupGrid">
 <aside class="mentorPreview">
 ${stage}
 <div class="mentorCaption" aria-live="polite"><h2></h2><p></p><button class="sample" type="button"></button></div>
 </aside>
 <form class="lessonSettings">
 <h1>Personalize your class<span>.</span></h1>
 <div class="readingRow"><label>What should your teacher call you?<input name="nickname" maxlength="24" autocomplete="nickname" placeholder="Your nickname" value="${ui.safe(config.name)}"></label><div><b>Board text</b>${sizeSelect(fontSize)}</div></div>
 <fieldset><legend>Difficulty</legend>
 <div class="skillLevel">${levels.map((level, i) => `<label><input type="radio" name="level" value="${level}" ${level === config.difficulty ? 'checked' : ''}><span><i>${'<b></b>'.repeat(i + 1)}</i>${level}</span></label>`).join('')}</div>
 <p id="difficultyInfo" aria-live="polite"></p></fieldset>
 <fieldset><legend>Learning focus</legend>
 <div class="skillLevel focusChoices">${Object.entries(approaches)
   .map(
     ([key, item]) =>
       `<label><input type="radio" name="focus" value="${key}" ${key === focus ? 'checked' : ''}><span>${item.label}</span></label>`,
   )
   .join('')}</div>
 <p id="focusInfo" aria-live="polite"></p></fieldset>
 <fieldset><legend>Choose your teacher</legend>
 <div class="teacherGrid">${teachers.map((t) => `<label style="--tint:${t.tint}" title="${t.name} · ${t.style}"><input type="radio" name="teacher" aria-label="${t.name}" value="${t.id}" ${t.id === who.id ? 'checked' : ''}><span><img alt="" src="${t.portrait}"><i>${ui.icon('tick')}</i><b>${t.name.split(' ')[0]}</b></span></label>`).join('')}</div></fieldset>
 <div class="setupActions">${subject ? `<div><strong>${localized(subject, pref.medium).name}</strong><small>${available(status) ? 'Free replay' : cost + ' credits · ' + choices.medium[pref.medium]}</small></div><button class="classAction">${available(status) ? 'Join class' : status === 'limit' ? 'View options' : 'Review lesson'}` : `<div><strong>${choices.level[pref.level]}</strong><small>${choices.syllabus[pref.syllabus]} · ${choices.medium[pref.medium]}</small></div><button class="classAction">${wizard ? 'Create profile' : 'Save preferences'}`} ${ui.icon('right')}</button></div>
 </form></div></section>`;
  const find = (s) => page.querySelector(s),
    form = find('form'),
    sample = find('.sample');
  const player = presenter(find('.teacherStage'), ui.still, (playing, error) => {
    sample.innerHTML = sound + (error ? 'Retry audio' : playing ? 'Stop preview' : 'Preview voice');
    sample.setAttribute('aria-pressed', playing);
  });
  function change() {
    const t = teachers[Number(form.elements.teacher.value)];
    find('.mentorPreview').style.setProperty('--tint', t.tint);
    find('.mentorCaption h2').textContent = t.name;
    find('.mentorCaption p').textContent = t.style;
    player.select(t);
    sample.onclick = () => player.play('intro' + t.id);
  }
  function update() {
    find('#focusInfo').textContent = approaches[form.elements.namedItem('focus').value].detail;
    find('#difficultyInfo').textContent = guide[levels.indexOf(form.elements.level.value)];
  }
  if (!subject)
    find('#backProfile').onclick = wizard
      ? () => {
          savePreferences();
          wizard.back();
        }
      : ui.back;
  form.onchange = (e) => (e.target.name === 'teacher' ? change() : update());
  function savePreferences() {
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
    if (!subject) return ui.back();
    reviewActivity(ui, 'lesson', pref, subject);
  };
  change();
  update();
  return player.dispose;
}
export function classroom(page, subject, ui) {
  const learner = ui.student(),
    { medium } = preferences(learner),
    si = medium === 'si';
  const { teacher, difficulty, name } = settings(learner),
    t = teachers[teacher];
  const preferencesForBoard = learningPreferences(learner);
  const book = notebook(learner, subject.id, medium);
  const text = (en, sinhala) => (si ? sinhala : en);
  const safe = ui.safe;
  const tools = document.createElement('div');
  tools.className = 'boardTools';
  tools.innerHTML = `<button class="past">${ui.icon('folder')}<span>My Work</span></button>${balanceButton(learner)}`;
  const header = document.querySelector('header');
  header.querySelector('.right').prepend(tools);
  const profile = header.querySelector('.profile');
  profile.dataset.act = 'profile';
  profile.setAttribute('aria-label', 'Profile');
  const breadcrumb = document.createElement('div');
  breadcrumb.className = 'boardCrumb';
  breadcrumb.innerHTML = `<a href="#lesson" aria-label="All subjects" title="All subjects">${ui.icon('left')}<b>${localized(subject, medium).name}</b></a><span>${subject.level === 'al' ? 'A/L' : 'O/L'} · ${choices.medium[medium]}</span>`;
  header.querySelector('.logo').after(breadcrumb);
  breadcrumb.insertAdjacentHTML('afterend', modeButtons);
  page.innerHTML = `<section class="studio" data-view="board">
    <article class="whiteboard" aria-label="Whiteboard">
      <div class="boardBar floating">
        <button type="button" id="showTeacher" hidden aria-label="Show teacher" title="Show teacher"><img src="${t.portrait}" alt=""></button>
        <button type="button" id="downloadNotes" hidden title="Download notes (.txt)" aria-label="Download notes">${ui.icon('download')}</button>
        ${button('settings', 'Class settings', 'id="boardSettings" aria-expanded="false"')}
        <button type="button" id="speak">${sound} Listen</button>
        <div class="boardPrefs floating" hidden>
          <a href="#setup/${subject.id}" title="Personalize your class"><img src="${t.portrait}" alt=""><span>${t.name}<small>${difficulty} · Change teacher</small></span>${mark('next')}</a>
          <label>Learning focus<select class="focusSelect" aria-label="Learning focus">${focusOptions(preferencesForBoard.focus)}</select></label>
          <div>Text size ${sizeSelect(preferencesForBoard.fontSize)}</div>
          <label>Read aloud<input type="checkbox" class="autoRead"></label>
        </div>
      </div>
      <div class="boardSurface">
        <div class="canvasPort" tabindex="0" aria-label="Interactive board. Use arrows to pan, plus and minus to zoom, zero to fit.">
          <div class="canvasWorld" lang="${medium}"><div class="mapContent"></div><div class="annotations"></div></div>
        </div>
        ${studioTools}
        <div class="writing" tabindex="0" lang="${medium}">
          <div class="startBoard"></div>
          <div class="notes"></div>
        </div>
        <div class="recallSheet" lang="${medium}"></div>
        <div class="companionArea">
          <div class="companion" style="--tint:${t.tint}" role="group" aria-label="Animated teacher">
            ${stage}
            <div class="petActions">
              <button class="moveTeacher" aria-label="Move teacher" title="Drag or use arrow keys to move. Click to switch sides."></button>
              <button class="motion"></button>
              <button class="hideTeacher" aria-label="Hide teacher" title="Hide teacher"></button>
            </div>
          </div>
        </div>
      </div>
    </article>
    <div class="desk">
      <input hidden type="file" class="studyFile" aria-label="Attach file">
      <div class="studyChip" hidden></div>
      <div class="classTools" id="classTools" hidden></div>
      <form class="askTeacher">
        <button type="button" class="newTool" title="Attach file" aria-label="Attach file" aria-controls="classTools" aria-expanded="false">${ui.icon('plus')}</button>
        <textarea maxlength="1400" rows="1" aria-label="Ask your teacher" placeholder="${text('Ask ' + t.name.split(' ')[0] + ' about ' + subject.name.toLowerCase() + '…', 'ප්‍රශ්නයක් අසන්න…')}"></textarea>
        <button type="button" class="dictate" aria-label="Speak a question">${mic}</button>
        <button class="sendAnswer" aria-label="Send question">${mark('send')}</button>
      </form>
      <div class="boardFoot"><small class="classStatus" role="status"></small></div>
    </div></section>`;
  const find = (q) => page.querySelector(q),
    input = find('.askTeacher textarea'),
    status = find('.classStatus'),
    notes = find('.notes'),
    paper = find('.writing'),
    audioBtn = find('#speak'),
    send = find('.sendAnswer'),
    auto = find('.autoRead');
  const deskObserver = new ResizeObserver(([entry]) => {
    find('.studio').style.setProperty('--desk-height', entry.target.offsetHeight + 'px');
  });
  deskObserver.observe(find('.desk'));
  const settingsBtn = find('#boardSettings'),
    prefs = find('.boardPrefs');
  function togglePrefs(visible) {
    prefs.hidden = !visible;
    settingsBtn.setAttribute('aria-expanded', visible);
  }
  settingsBtn.onclick = () => togglePrefs(prefs.hidden);
  const life = new AbortController();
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
      }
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
  const defaultStatus = () =>
    ui.storage()
      ? si
        ? 'Sinhala is experimental. Check important details.'
        : 'AI explanations can contain mistakes.'
      : 'Storage unavailable. Your work will only last until you reload.';
  let pending,
    recognition,
    disposed = false;
  const player = presenter(find('.teacherStage'), ui.still, (playing, error) => {
    audioBtn.setAttribute('aria-pressed', playing);
    audioBtn.innerHTML = sound + (playing ? ' Stop' : ' Listen');
    if (error)
      status.textContent = si
        ? 'No Sinhala voice available on this device.'
        : 'Audio unavailable on this device.';
  });
  player.select(t);
  const releaseCompanion = companion(find, learner, ui, player);
  auto.checked = learner.readAloud ?? !si;
  auto.onchange = () => {
    learner.readAloud = auto.checked;
    ui.persist();
    if (!auto.checked) player.stop();
  };
  const map = lessonMap({
    find,
    ui,
    subject,
    book,
    si,
    teacher: t.name.split(' ')[0],
    paint,
    ask: (q) => {
      if (pending) return;
      if (input.value.trim()) input.value = (input.value + '\n' + q).slice(0, 1400);
      else input.value = q;
      input.oninput();
      input.focus({ preventScroll: true });
    },
    persist: () => {
      ui.persist();
      updateDownload(false);
      if (!ui.storage()) status.textContent = defaultStatus();
    },
    stop: () => player.stop(),
  });
  function speak() {
    player.read(map.read().replace(/[#*_\x60]/g, ''), si);
  }
  audioBtn.onclick = speak;
  function paint(node, raw) {
    const clean = raw
      .trim()
      .replace(/^(whiteboard notes|whiteboard)\s*[:\n]+/i, '')
      .replace(/^#{1,5}\s+/gm, '')
      .replace(/\n{3,}/g, '\n\n');
    node.innerHTML = safe(clean).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  }
  function add(q, a, source) {
    const el = document.createElement('section');
    el.innerHTML = '<h2></h2><div></div>';
    el.firstChild.textContent = q;
    if (source) {
      const label = document.createElement('small');
      label.className = 'noteSource';
      label.textContent = source;
      el.firstChild.after(label);
    }
    const answer = el.lastChild;
    const i = notes.childElementCount + 1;
    const jump = document.createElement('button');
    jump.innerHTML = mark('board') + 'Open on board';
    jump.onclick = () => map.show(i);
    el.append(jump);
    notes.append(el);
    paint(answer, a);
    return answer;
  }
  function restore() {
    notes.replaceChildren();
    for (const { q, a, source } of book.turns) add(q, a, source);
    updateDownload(false);

    audioBtn.hidden = false;
    status.textContent = defaultStatus();
    map.restore();
  }
  function busy(value) {
    send.setAttribute('aria-label', value ? 'Stop writing' : 'Send question');
    send.innerHTML = value ? '<i></i>' : mark('send');
    input.readOnly = value;
    find('.newTool').disabled = value;
    const remove = find('.studyChip button');
    if (remove) remove.disabled = value;
    updateDownload(value);
    player.thinking(value);
    audioBtn.hidden = value;
    map.loading(value);
    find('.dictate').disabled = value;
  }
  function cancel() {
    pending?.abort();
    pending = null;
    recognition?.abort();
    player.stop();
    busy(false);
  }
  function open(board) {
    cancel();
    book.open(board);
    files.clear();
    input.value = '';
    input.style.height = '';
    ui.panel.close();
    restore();
    if (!matchMedia('(pointer:coarse)').matches) input.focus({ preventScroll: true });
  }
  find('#newBoard').onclick = () => open(null);
  function download(board = book.current) {
    if (board) downloadBoard(board, subject.name, choices.medium[medium]);
  }
  const files = attachments({
    find,
    ui,
    input,
    medium,
    status,
    defaultStatus,
  });
  find('#downloadNotes').onclick = () => download();
  function updateDownload(waiting) {
    find('#downloadNotes').hidden = waiting || !book.current;
  }
  function myWork() {
    const list = book.list;
    ui.show(`<div class="notebook"><h2>My Work</h2><p>${subject.name} · ${choices.medium[medium]} · This browser</p>
      ${list.map((item, i) => `<div><button data-board="${i}"><b>${safe(item.turns[0]?.source || item.turns[0]?.q || item.canvas?.model?.title || subject.name + ' board')}</b><small>${new Date(item.time).toLocaleString()} · ${item.turns.length ? item.turns.length + (item.turns.length === 1 ? ' question' : ' questions') : 'Experiment'}</small></button><button data-export="${i}" aria-label="Download notes" title="Download notes (.txt)">${ui.icon('download')}</button><button data-del="${i}">Delete</button></div>`).join('') || '<p>Ask a question or add a note to save your first board.</p>'}
      <button class="primary" id="freshBoard">New board</button></div>`);
    ui.panel.querySelector('.notebook').onclick = (e) => {
      const button = e.target.closest('button');
      if (!button) return;
      if (button.id === 'freshBoard') return open(null);
      if (button.dataset.export !== undefined) return download(list[button.dataset.export]);
      if (button.dataset.board !== undefined) return open(list[button.dataset.board]);
      if (button.dataset.del !== undefined) {
        if (button.textContent === 'Delete') {
          button.textContent = 'Confirm';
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
  find('form').onsubmit = async (e) => {
    e.preventDefault();
    if (pending) {
      cancel();
      restore();
      input.focus();
      return;
    }
    const q = files.question();
    if (!q) return input.focus();
    if (location.protocol === 'file:') {
      status.innerHTML =
        'AI needs the local server. <a href="http://127.0.0.1:4217/#setup/' +
        subject.id +
        '"><u>Open the classroom</u></a>';
      return;
    }
    cancel();
    if (matchMedia('(pointer:coarse)').matches) input.blur();
    const req = (pending = new AbortController());
    busy(true);
    status.textContent = 'Preparing your explanation…';
    try {
      const { material, label } = await files.prepare(q, req.signal);
      if (req !== pending) return;
      status.textContent = 'Preparing your explanation…';

      const block = add(q, 'Thinking…', label);
      block.classList.add('working');
      block.nextElementSibling.disabled = true;
      paper.scrollTop = paper.scrollHeight;
      const a = await writeAnswer(
        q,
        {
          subject: subject.name,
          material,
          style: t.style,
          focus: preferencesForBoard.focus,
          medium,
          level: difficulty,
          history: map
            .context()
            .slice(-4)
            .map(({ q, a }) => ({ q: q.slice(0, 480), a: a.slice(0, 900) })),
        },
        req.signal,
        (partial) => {
          if (req !== pending) return;
          const follow = paper.scrollHeight - paper.clientHeight - paper.scrollTop < 55;
          block.classList.remove('working');
          status.textContent = t.name.split(' ')[0] + ' is writing…';
          paint(block, partial);
          if (follow) paper.scrollTop = paper.scrollHeight;
        },
      );
      if (req !== pending || learner !== ui.student()) return;
      book.append(q, a, label, map.parent());
      block.nextElementSibling.disabled = false;
      map.done();
      ui.persist();
      input.value = '';
      input.oninput();
      status.textContent = defaultStatus();
      if (auto.checked && !document.hidden) speak();
    } catch (error) {
      if (req !== pending) return;
      restore();
      status.textContent =
        error instanceof TypeError
          ? 'Cannot reach the local teacher. Check the server and retry.'
          : error.message;
    } finally {
      if (req === pending) {
        pending = null;
        busy(false);
        if (!ui.panel.open && !matchMedia('(pointer:coarse)').matches)
          input.focus({ preventScroll: true });
      }
    }
  };

  const micButton = find('.dictate');
  micButton.onclick = () => {
    if (recognition) {
      recognition.stop();
      return;
    }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const fail = () => {
      status.textContent = 'Voice input is unavailable. Type your answer instead.';
      input.focus();
    };
    if (!Recognition) return fail();
    player.stop();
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
  return () => {
    disposed = true;
    cancel();
    deskObserver.disconnect();
    files.dispose();
    life.abort();
    map.dispose();
    header.querySelector('.studyModes')?.remove();
    releaseCompanion();
    tools.remove();
    breadcrumb.remove();
    profile.dataset.act = 'account';
    profile.removeAttribute('aria-label');
    player.dispose();
  };
}
