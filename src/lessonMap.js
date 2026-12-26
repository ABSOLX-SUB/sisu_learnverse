import { ancestry } from './branches.js';
import { waterLesson, waterDiagram } from './molecule.js';
import { exploration } from './explorations.js';
import { playback } from './playback.js';
import { guidedVoice } from './guidedVoice.js';
import { explainNotes } from './board.js';
import { mark, setupScenes } from './boardTools.js';
import { visualElement } from './visuals.js';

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

// Split a note into pieces that appear one after another, like writing on the board.
// English goes letter by letter; Sinhala word by word, so its letters stay joined.
function ink(root, si) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const pieces = [];
  const letters = !si && typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
  for (const node of nodes) {
    const parts = node.data.split(/(\s+)/);
    const out = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        out.append(part);
        continue;
      }
      const units = letters ? [...letters.segment(part)].map((g) => g.segment) : [part];
      const word = document.createElement('span');
      word.className = 'inkWord';
      for (const unit of units) {
        const piece = document.createElement('span');
        piece.className = 'ink';
        piece.textContent = unit;
        word.append(piece);
        pieces.push(piece);
      }
      out.append(word);
    }
    node.replaceWith(out);
  }
  // About two seconds for a whole note, never slower than a fast hand.
  const gap = Math.min(si ? 140 : 42, 2200 / Math.max(1, pieces.length));
  pieces.forEach((p, i) => p.style.setProperty('--d', Math.round(i * gap) + 'ms'));
  (root.closest('.answerStep') ?? root).style.setProperty('--written', Math.round(pieces.length * gap) + 'ms');
}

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
    find('.readScript')?.setAttribute('aria-pressed', String(value));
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
      // A quick question on this step: wait for the student's answer, then go on.
      const quiz = board.querySelectorAll('.lessonVisual > *')[step]?.querySelector('.visualCheck:not(.solved)');
      if (quiz && index) {
        const at = step,
          shown = frames;
        announce(txt('Tap an answer to go on.', 'ඉදිරියට යාමට පිළිතුරක් තට්ටු කරන්න.'));
        quiz.classList.add('waiting');
        quiz.addEventListener(
          'solved',
          () => {
            quiz.classList.remove('waiting');
            // Time to read the answer and why, then the teacher continues.
            setTimeout(() => {
              if (step !== at || frames !== shown || !quiz.isConnected || step >= frames.length - 1) return;
              step++;
              paintStep();
              if (voice() && !document.hidden) start();
            }, 2600);
          },
          { once: true },
        );
        return false;
      }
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
    // Play from the step the student chose on the board, otherwise from the start.
    step = startAt ?? 0;
    startAt = null;
    paintStep();
    if (voice() && !document.hidden && !ui.panel.open) start();
  }
  let startAt = null;
  // The student taps a step on the board: show it, and keep playing from there if it was playing.
  function goTo(i) {
    if (waiting || i < 0 || i >= frames.length || i === step) return;
    const playing = sequence.state === 'playing';
    stop();
    step = i;
    startAt = i;
    paintStep();
    if (playing && voice()) {
      startAt = null;
      start();
    }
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
      // One step at a time on the board: the note is written out as the teacher reaches it,
      // and the notes already written stay listed beside it.
      const parts = [...body.children];
      parts.forEach((el, i) => {
        el.classList.toggle('current', i === step);
        el.classList.toggle('done', i < step);
      });
      board.querySelectorAll('.boardTrail .dot').forEach((dot, i) => {
        dot.classList.toggle('current', i === step);
        dot.classList.toggle('done', i < step);
        if (i === step) dot.setAttribute('aria-current', 'step');
        else dot.removeAttribute('aria-current');
      });
      const count = board.querySelector('.boardCount');
      if (count) count.textContent = txt('Step ', 'පියවර ') + (step + 1) + ' / ' + frames.length;
      board.querySelector('.boardPrev')?.toggleAttribute('disabled', step === 0);
      board.querySelector('.boardNext')?.toggleAttribute('disabled', step >= frames.length - 1);
      board.querySelectorAll('.boardEarlier li').forEach((li, i) => (li.hidden = i >= step));
      const current = parts[step];
      current.classList.remove('write');
      void current.offsetWidth;
      current.classList.add('write');
      // The step's graph, picture or question plays its short animation as the teacher reaches it.
      current.querySelector('.visual')?.focusStep?.();
      board.scrollTop = 0;
    }
  }
  function buildBoard() {
    board.scrollTop = 0;
    board.innerHTML =
      '<div class="lessonPaper"><h1><span></span></h1><div class="lessonVisual"></div></div>';
    const heading = board.querySelector('h1 span');
    heading.textContent = index ? short(title(index), 180) : lab.title;
    const body = board.querySelector('.lessonVisual');
    board.dataset.lesson = index ? 'answer' : chemistry ? 'water' : 'example';
    if (index) {
      const paper = board.querySelector('.lessonPaper');
      paper.classList.add('oneStep');
      // Numbered dots to move between the steps, and the notes written so far.
      const trail = document.createElement('div');
      trail.setAttribute('role', 'navigation');
      trail.className = 'boardTrail';
      trail.setAttribute('aria-label', txt('Lesson steps', 'පාඩමේ පියවර'));
      const arrow = (cls, label, glyph, move) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = cls;
        b.setAttribute('aria-label', label);
        b.textContent = glyph;
        b.onclick = () => goTo(step + move);
        return b;
      };
      trail.append(arrow('boardPrev', txt('Previous step', 'පෙර පියවර'), '‹', -1));
      const earlier = document.createElement('ol');
      earlier.className = 'boardEarlier';
      earlier.setAttribute('aria-label', txt('On the board so far', 'මෙතෙක් පුවරුවේ'));
      frames.forEach((frame, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot';
        dot.textContent = i + 1;
        dot.setAttribute('aria-label', txt('Step ', 'පියවර ') + (i + 1) + ': ' + short(frame.note, 80));
        dot.onclick = () => goTo(i);
        trail.append(dot);
        const li = document.createElement('li');
        const go = document.createElement('button');
        go.type = 'button';
        paint(go, short(frame.note, 140));
        go.onclick = () => goTo(i);
        li.append(go);
        earlier.append(li);
      });
      const count = document.createElement('span');
      count.className = 'boardCount';
      trail.append(arrow('boardNext', txt('Next step', 'ඊළඟ පියවර'), '›', 1), count);
      const split = document.createElement('div');
      split.className = 'boardSplit';
      body.before(trail, split);
      split.append(earlier, body);
      frames.forEach((frame, i) => {
        const line = document.createElement('div');
        line.className = 'answerStep';
        line.innerHTML = '<span>' + (i + 1) + '</span><div><div class="stepNote"></div></div>';
        const content = line.lastElementChild;
        const note = content.firstElementChild;
        paint(note, frame.note);
        ink(note, si);
        const visual =
          frame.visual &&
          visualElement(frame.visual, {
            subject: subject.name,
            medium: si ? 'si' : 'en',
            topic: title(index),
          });
        if (visual) content.append(visual);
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
    guided,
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
