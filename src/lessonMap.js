import { ancestry } from './branches.js';
import { waterLesson, waterDiagram } from './molecule.js';
import { exploration } from './explorations.js';
import { playback } from './playback.js';
import { guidedVoice } from './guidedVoice.js';
import { explainNotes } from './board.js';
import { mark, setupScenes } from './boardTools.js';

// Split on paragraph boundaries so equations and their context stay together.
export function sections(answer) {
  const result = [];
  for (const line of answer
    .trim()
    .replace(/^#{1,5}\s+/gm, '')
    .split(/\n\s*\n/)) {
    const prev = result.at(-1);
    if (prev && (prev.length < 65 || prev.length + line.length < 225))
      result[result.length - 1] = prev + '\n\n' + line;
    else if (line) result.push(line);
  }
  return result.length ? result : [''];
}
const plain = (s) => s.replace(/[*#_`]/g, '').trim();
// Some device voices skip subscripts and operators entirely. Expand them
// before synthesis so the generated timing cues match what the learner hears.
export function spokenLine(text, si) {
  if (si) return plain(text);
  const operators = {
    '→': 'yields',
    '×': 'times',
    '÷': 'divided by',
    '=': 'equals',
    '−': 'minus',
    '²': 'squared',
    '³': 'cubed',
    '≈': 'is about',
    '°': 'degrees',
  };
  return plain(text)
    .replace(/[₀-₉]/g, (n) => ' ' + (n.charCodeAt(0) - 0x2080) + ' ')
    .replace(/[→×÷=−²³≈°]/g, (op) => ' ' + operators[op] + ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function short(s, n) {
  s = plain(s).replace(/\s+/g, ' ');
  return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S{0,15}$/, '') + '…';
}

const ink = `<svg class="lessonInk" viewBox="0 0 380 15" preserveAspectRatio="none" aria-hidden="true">
  <path d="M2 12Q112-3 299 5L377 11Q176 5 8 15Z" fill="#9765ef"/>
  <path d="M18 10Q120 0 360 9" stroke="#8452de" stroke-width="2.4" fill="none"/></svg>
  <svg class="lessonRays" viewBox="0 0 44 38" aria-hidden="true"><path d="M6 20 10 4M17 24 30 10M23 33l17-4" stroke="#8b54e9" fill="none" stroke-width="4" stroke-linecap="round"/></svg>`;

export function lessonBoard({
  find,
  ui,
  subject,
  book,
  si,
  paint,
  player,
  voice,
  persist,
  options,
  playbackState,
}) {
  const txt = (en, local) => (si ? local : en);
  const chemistry = subject.source === 'chemistry';
  const lab = chemistry ? waterLesson(si) : exploration(subject, si);
  if (!chemistry) {
    const example = lab.element.snapshot().text;
    lab.steps = [
      { label: txt('Key idea', 'මූලික අදහස'), note: lab.idea },
      { label: txt('Worked example', 'උදාහරණය'), note: example },
      { label: txt('Think about it', 'සිතන්න'), note: lab.challenge },
    ];
  }
  const script = guidedVoice(subject, si, lab);
  const guided = lab.steps.map((frame, i) => ({ ...frame, voice: script[i] }));
  const model = {
    title: lab.title,
    idea: lab.idea,
    challenge: lab.challenge,
    text: guided.map((s) => [s.equation, s.note, s.voice].filter(Boolean).join('\n')).join('\n\n'),
  };
  const board = find('.lessonStage');
  const save = find('#saveLesson');
  const title = (i) => (i ? book.turns[i - 1].q : lab.title);
  let index = 0,
    step = 0,
    frames = guided,
    waiting = false,
    preparing,
    timer;
  const transcript = find('.showTranscript');
  const studio = find('.studio');
  function showTranscript(value) {
    transcript.checked = value;
    studio.classList.toggle('withTranscript', value);
  }
  showTranscript(!!ui.student().showTranscript);
  transcript.onchange = () => {
    showTranscript(transcript.checked);
    ui.student().showTranscript = transcript.checked;
    ui.persist();
  };
  const nav = setupScenes(find, show);
  function syncControls() {
    playbackState(waiting ? 'writing' : preparing ? 'preparing' : sequence.state);
  }
  const sequence = playback(player, {
    si,
    voice,
    changed: syncControls,
    unavailable() {
      clearClips();
      showTranscript(true);
      announce(
        txt(
          'Audio unavailable. Showing the explanation.',
          'හඬ ලබා ගත නොහැක. පැහැදිලි කිරීම පෙන්වයි.',
        ),
      );
    },
    advance() {
      if (step >= frames.length - 1) return false;
      step++;
      paintStep();
      start();
      return true;
    },
  });
  const notice = find('.canvasHint');
  function announce(message) {
    clearTimeout(timer);
    notice.textContent = message;
    timer = setTimeout(() => (notice.textContent = ''), 3200);
  }
  function saveState() {
    const saved = ui.storage() && !!book.current?.saved?.[index];
    save.innerHTML =
      mark(saved ? 'check' : 'bookmark') +
      '<span>' +
      (saved ? txt('Saved', 'සුරකින ලදී') : txt('Save', 'සුරකින්න')) +
      '</span>';
    save.dataset.saved = String(saved);
    save.title = saved ? 'Saved in My Work' : 'Save to My Work';
    save.setAttribute('aria-label', save.title);
  }
  save.onclick = () => {
    if (waiting) return;
    book.bookmark(index, step, model);
    persist();
    saveState();
    announce(
      ui.storage()
        ? txt('Saved to My Work on this device', 'මෙම උපාංගයේ සුරකින ලදී')
        : txt(
            'Couldn’t save on this device. Download your notes instead.',
            'සුරැකීමට නොහැක. සටහන් බාගන්න.',
          ),
    );
  };
  // Synthesize just one step ahead. Never play a clip until the current
  // voice finishes, even when the next clip is ready immediately.
  let clips, next;
  function clearClips() {
    clips?.abort();
    clips = next = null;
  }
  function start() {
    const spoken = spokenLine(frames[step].voice, si);
    const prepared = next?.step === step ? next.clip : undefined;
    next = null;
    sequence.start(spoken, prepared);
    if (!si && frames[step + 1] && sequence.state === 'playing') {
      clips ??= new AbortController();
      next = {
        step: step + 1,
        clip: player.prepare(spokenLine(frames[step + 1].voice, si), clips.signal),
      };
    }
  }
  function stop() {
    clearClips();
    if (preparing) notice.textContent = '';
    preparing?.abort();
    preparing = null;
    sequence.stop();
  }
  async function explain() {
    if (waiting) return;
    if (preparing) return stop();
    if (sequence.state === 'playing') return sequence.pause();
    if (sequence.state === 'paused') return sequence.resume();
    if (index && !frames[0].voice) {
      const request = (preparing = new AbortController());
      const turn = book.turns[index - 1];
      syncControls();
      announce(txt('Preparing a spoken explanation…', 'පැහැදිලි කිරීම සකසමින්…'));
      try {
        const spoken = await explainNotes(turn, frames, options(), request.signal);
        if (request.signal.aborted) return;
        frames = turn.steps = spoken;
        ui.persist();
        notice.textContent = '';
        buildBoard();
      } catch (error) {
        if (!request.signal.aborted)
          announce(
            error instanceof TypeError ? 'Cannot reach the teacher. Try again.' : error.message,
          );
        return;
      } finally {
        if (request === preparing) {
          preparing = null;
          syncControls();
        }
      }
    }
    step = 0;
    paintStep();
    if (voice() && !document.hidden && !ui.panel.open) start();
  }
  function paintStep() {
    const frame = frames[step];
    const body = board.querySelector('.lessonVisual');
    if (!index && chemistry) {
      body.innerHTML = waterDiagram(frame, si);
    } else if (!index) {
      body.innerHTML = '<div class="exampleText"><h2></h2><p></p></div>';
      body.querySelector('h2').textContent = frame.label;
      body.querySelector('p').textContent = frame.note;
      body.append(lab.element);
    } else {
      // Only the active concept changes emphasis as the teacher explains it.
      const parts = [...body.children];
      parts.forEach((el, i) => {
        el.classList.toggle('current', i === step);
      });
      const current = parts[step];
      const top = current.getBoundingClientRect().top - board.getBoundingClientRect().top;
      if (step === 0) board.scrollTop = 0;
      else if (top < 0 || top + current.offsetHeight > board.clientHeight)
        board.scrollTop += top - 20;
    }
  }
  function buildBoard() {
    board.scrollTop = 0;
    board.innerHTML =
      '<div class="lessonPaper"><h1><span></span></h1><div class="lessonVisual"></div></div>';
    const heading = board.querySelector('h1 span');
    heading.textContent = index ? short(title(index), 180) : lab.title;
    if (!index) heading.insertAdjacentHTML('beforeend', ink);
    const body = board.querySelector('.lessonVisual');
    board.dataset.lesson = index ? 'answer' : chemistry ? 'water' : 'example';
    if (index) {
      frames.forEach((frame, i) => {
        const line = document.createElement('div');
        line.className = 'answerStep';
        line.innerHTML = '<span>' + (i + 1) + '</span><div></div>';
        const content = line.lastElementChild;
        paint(content, frame.note);
        if (frame.voice) {
          const detail = document.createElement('p');
          detail.className = 'teacherTranscript';
          detail.textContent = frame.voice;
          content.append(detail);
        }
        body.append(line);
      });
    } else {
      const transcript = document.createElement('ol');
      transcript.className = 'teacherTranscript';
      for (const { voice } of frames) {
        const line = document.createElement('li');
        line.textContent = voice;
        transcript.append(line);
      }
      body.after(transcript);
    }
    paintStep();
  }
  function show(i, at) {
    if (waiting) return;
    stop();
    notice.textContent = '';
    index = i;
    const turn = book.turns[index - 1];
    frames = index ? (turn.steps ?? sections(turn.a).map((note) => ({ note }))) : guided;
    step = Math.min(frames.length - 1, Math.max(0, at ?? book.current?.saved?.[i]?.step ?? 0));
    saveState();
    nav.update([lab.title, ...book.turns.map((turn) => short(turn.q, 54))], index);
    buildBoard();
  }
  function loading(value) {
    waiting = value;
    for (const control of [find('#sceneMenu'), save, find('#newBoard')]) control.disabled = value;
    find('.studio').classList.toggle('preparing', value);
    board.setAttribute('aria-busy', String(value));
    if (value) {
      notice.textContent = '';
      stop();
      nav.close();
      board.scrollTop = 0;
      board.dataset.lesson = 'answer';
      board.innerHTML = '<div class="lessonPaper"><h1></h1><div class="liveWriting"></div></div>';
      board.querySelector('h1').textContent = txt('Preparing your lesson…', 'පාඩම සකසමින්…');
    }
    syncControls();
  }
  return {
    restore(topic) {
      loading(false);
      const i = topic ?? book.current?.canvas?.active ?? 0;
      show(i >= 0 && i <= book.turns.length ? i : 0);
    },
    loading,
    stream(question, text) {
      const follow = board.scrollHeight - board.clientHeight - board.scrollTop < 55;
      board.querySelector('h1').textContent = short(question, 180);
      paint(board.querySelector('.liveWriting'), text);
      if (follow) board.scrollTop = board.scrollHeight;
    },
    done() {
      loading(false);
      const state = book.current.canvas ?? { pages: {} };
      state.active = book.turns.length;
      state.model = model;
      book.saveCanvas(state);
      show(state.active);
      if (voice() && !document.hidden && !ui.panel.open) start();
    },
    exportBoard() {
      // Download is available even before explicitly saving a starter lesson.
      const current = book.current ?? { time: Date.now(), turns: [] };
      return { ...current, canvas: { ...current.canvas, model } };
    },
    explain,
    voiceChanged() {
      syncControls();
      if (!voice()) {
        if (preparing) stop();
        else sequence.pause();
      } else if (!waiting) explain();
    },
    pause() {
      if (sequence.state !== 'playing') return false;
      sequence.pause();
      return true;
    },
    resume() {
      if (voice()) sequence.resume();
    },
    stop,
    returnToStep() {
      loading(false);
      show(index, step);
    },
    parent: () => index,
    context() {
      const history = index ? ancestry(book.turns, index) : [{ q: lab.title, a: model.text }];
      const current = history.at(-1);
      const frame = frames[step];
      return [
        ...history.slice(0, -1),
        {
          q: current.q,
          a:
            txt('Current step', 'වත්මන් පියවර') +
            ' — ' +
            [frame.equation, frame.note, frame.voice].filter(Boolean).join(' ') +
            '\n' +
            current.a,
        },
      ];
    },
    dispose() {
      clearTimeout(timer);
      stop();
      nav.dispose();
    },
  };
}
