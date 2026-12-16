import { ancestry, branchMap } from './branches.js';
import { waterModel } from './molecule.js';
import { exploration } from './explorations.js';
import { canvas } from './canvas.js';
import { button, mark, setupScenes } from './boardTools.js';

export function sections(answer) {
  const result = [];
  for (const line of answer
    .trim()
    .replace(/^#{1,5}\s+/gm, '')
    .split(/\n\s*\n/)) {
    const prev = result.at(-1);
    if (prev && (prev.length < 65 || prev.length + line.length < 225)) {
      result[result.length - 1] = prev + '\n\n' + line;
    } else if (line) result.push(line);
  }
  return result.length ? result : [''];
}
const plain = (s) => s.replace(/[*#_]/g, '').trim();
function short(s, n) {
  s = plain(s).replace(/\s+/g, ' ');
  return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S{0,15}$/, '') + '…';
}
function water(si) {
  return si
    ? {
        title: 'සමීකරණ තුලනය',
        question: 'ජලය සෑදෙන විට පරමාණු ගණන වෙනස් නොවන්නේ ඇයි?',
        idea: 'ප්‍රතික්‍රියාවකදී පරමාණු යළි සකස් වේ. දෙපසම එක් එක් වර්ගයේ පරමාණු ගණන සමාන විය යුතුයි.',
        challenge: 'O₂ ගණන 2 කරන්න. දැන් සමීකරණය තුලනය කරන්නේ කෙසේද?',
        answer:
          'හයිඩ්‍රජන් අණු දෙකක් ඔක්සිජන් අණුවක් සමඟ එක් වී ජල අණු දෙකක් සාදයි. දෙපසම H පරමාණු හතරක් සහ O පරමාණු දෙකක් ඇත.',
        element: waterModel({ si }),
      }
    : {
        title: 'Balancing equations',
        question: 'Why do we need two water molecules for every oxygen molecule?',
        idea: 'Atoms rearrange in a reaction. You need the same number of each kind on both sides.',
        challenge: 'Double the oxygen. How many water molecules do you need now?',
        answer:
          'Each oxygen molecule has two oxygen atoms. Each water molecule contains just one. Two water molecules use both oxygen atoms and four hydrogen atoms. Change the numbers in front of the formulas to keep every atom accounted for.',
        element: waterModel(),
      };
}
const lines = `<svg class="ideaLines" viewBox="0 0 1230 520" aria-hidden="true">
<path d="M232 116C253 57 353 49 323 94C301 122 278 81 381 78m-18-13 19 13-19 12"/>
<path d="M873 407c45 28 93 26 111-48m-18 16 18-18 8 23"/>
</svg>`;
const ink = `<svg class="inkLine" viewBox="0 0 360 17" preserveAspectRatio="none" aria-hidden="true"><path fill="#9968ee" d="M1 13Q100 -3 286 4L359 10Q292 6 189 10Q114 12 11 17Z"/><path fill="none" stroke="#8156e9" stroke-width="2" d="M19 10Q101 2 305 6"/></svg>`;
const tape = `<span class="tape"></span>`;
const accent = `<svg viewBox="0 0 54 44" aria-hidden="true" class="inkRays"><path d="M7 23Q10 13 13 4M20 28 35 11M27 38 49 33" fill="none" stroke="#8751de" stroke-width="5" stroke-linecap="round"/></svg>`;
export function lessonMap({ find, ui, subject, book, si, teacher, paint, ask, persist, stop }) {
  let lab;
  const txt = (en, local) => (si ? local : en);
  const root = find('.mapContent'),
    recall = find('.recallSheet'),
    notes = find('.writing');
  let state,
    index,
    view = 'board',
    before = 'board',
    waiting = false;
  const title = (i) => (i ? book.turns[i - 1]?.q : lab.title);
  const answer = (i) => (i ? book.turns[i - 1]?.a : lab.answer || lab.idea);
  const page = (i) => (state.pages[i] ??= { items: [] });
  const save = () => {
    state.active = index;
    if (!index)
      state.model = {
        title: lab.title,
        idea: lab.idea,
        challenge: lab.challenge,
        text: lab.element.snapshot().text,
      };
    book.saveCanvas(state);
    persist();
  };
  function setExperiment(snapshot) {
    const slider = lab.element.querySelector('input[type=range]');
    if (slider) {
      if (snapshot.value !== undefined) {
        slider.value = snapshot.value;
        slider.dispatchEvent(new Event('input'));
      }
    } else if (snapshot.coefficients) lab.element.setCounts(snapshot.coefficients);
  }
  const board = canvas(find, save, {
    txt,
    restorePin: (item) => {
      setExperiment(item);
      if (item.coefficients) state.coefficients = item.coefficients.slice();
      else state.value = item.value;
      save();
      board.fit();
      board.message(txt('Restored your experiment', 'ආකෘතිය නැවත සකසා ඇත'));
    },
    comparePin: (item) => {
      const current = lab.element.snapshot();
      if (current.text === item.text) {
        board.fit();
        return board.message(
          txt('Change the model first, then compare.', 'සැසඳීමට පෙර ආකෘතිය වෙනස් කරන්න.'),
        );
      }
      ask(
        lab.title +
          '\n' +
          txt(
            'Compare these two results. What changed and why?',
            'මෙම ප්‍රතිඵල දෙක සසඳන්න. වෙනස් වූයේ කුමක්ද? ඇයි?',
          ) +
          '\n1. ' +
          item.text +
          '\n2. ' +
          current.text,
      );
    },
  });
  const nav = setupScenes(find, {
    choose: (i) => show(i, view === 'map' ? 'board' : view),
    saveView: (v) => show(index, v),
  });
  function overview() {
    const items = [lab.title, ...book.turns.map((turn) => short(turn.q, 54))];
    nav.update(items, index, view);
  }
  function show(i, v = 'board') {
    if (waiting) return;
    stop();
    if (v !== 'recall') reviewOnly = false;
    view = v;
    index = i;
    if (book.current && state.active !== index) {
      state.active = index;
      book.current.canvas = state;
      persist();
    }
    overview();
    if (v === 'map') {
      const tree = branchMap(root, { book, lab, index, state, show, txt, short });
      board.load({ items: [] }, tree);
    } else if (v === 'board') {
      paintBoard();
      board.load(page(index));
    } else if (v === 'notes') {
      const current = i ? find('.notes').children[i - 1] : find('.startBoard');
      notes.scrollTop = current?.offsetTop ? current.offsetTop - 12 : 0;
    } else paintRecall();
  }
  function stepper(el, turn, scene) {
    const parts = sections(turn.a);
    const body = el.querySelector('.stepText'),
      bar = el.querySelector('.stepControls');
    let step = clampStep(scene.step || 0);
    function clampStep(n) {
      return Math.max(0, Math.min(n, parts.length - 1));
    }
    function render() {
      paint(body, parts[step]);
      body.scrollTop = 0;
      bar.querySelector('.stepNumber').textContent =
        txt('Part ', 'කොටස ') + (step + 1) + ' / ' + parts.length;
      bar.querySelector('[data-step="-1"]').disabled = !step;
      bar.querySelector('[data-step="1"]').disabled = step === parts.length - 1;
    }
    bar.innerHTML = `${button('back', 'Previous part', 'data-step="-1"')}<span class="stepNumber"></span>${button('next', 'Next part', 'data-step="1"')}<button class="viewFull">${txt('Full notes', 'සටහන්')} ${mark('arrow')}</button>`;
    if (parts.length === 1) {
      for (const el of bar.querySelectorAll('[data-step],.stepNumber')) el.hidden = true;
      if (parts[0].length < 105) body.classList.add('brief');
    }
    bar.onclick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (!btn.dataset.step) return show(index, 'notes');
      step = clampStep(step + Number(btn.dataset.step));
      scene.step = step;
      render();
      save();
    };
    render();
  }
  function layout({ title, idea, challenge, model, turn, scene }) {
    const label = model
      ? subject.source === 'chemistry'
        ? txt('Molecule lab', 'අණු ආකෘතිය')
        : txt('Interactive model', 'ආකෘතිය')
      : txt('Explanation', 'පැහැදිලි කිරීම');
    const full = short(title, si ? 48 : 62);
    root.innerHTML = `${lines}
    <h1 class="mapTitle ${full.length > 33 ? 'long' : ''}"><span>${ui.safe(full)}${ink}${accent}</span></h1>
    <section class="ideaPaper">${tape}<h2>${txt('Key idea', 'මූලික අදහස')}</h2><p></p>
      <svg viewBox="0 0 68 27" aria-hidden="true"><path d="M4 19Q19 8 44 5Q10 21 21 22L57 12 45 21 64 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </section>
    <section class="lessonTile">
      <div class="tileBar"><b>${mark(model ? 'lab' : 'notes')}${label}</b>
        ${model ? `<button class="pinResult" title="Save the current experiment on your board">${mark('pin')}${txt('Pin result', 'සටහන් කරන්න')}</button>` : ''}
        <button class="mapRecall">${mark('recall')}${txt('Test myself', 'මතකය බලමු')}</button>
      </div>
      <div class="modelHost"></div>
    </section>
    <section class="tryPaper">${tape}<h2>${txt('Try this', 'උත්සාහ කරමු')}</h2><p></p>
    <button class="tryAsk">${txt('Ask ' + teacher, 'අසන්න')} ${mark('arrow')}</button>
    </section>`;
    const heading = root.querySelector('.mapTitle span');
    if (heading.offsetHeight > 100) heading.parentElement.classList.add('long');
    if (heading.offsetHeight > 100) heading.parentElement.classList.add('extraLong');
    root.querySelector('.ideaPaper p').textContent = idea;
    root.querySelector('.tryPaper p').textContent = challenge;
    root.querySelector('.mapRecall').onclick = () => show(index, 'recall');
    const host = root.querySelector('.modelHost');
    if (model) {
      root.querySelector('.tryAsk').onclick = () =>
        ask(lab.title + ' — ' + lab.challenge + '\n' + lab.element.snapshot().text);
      host.append(lab.element);
      root.querySelector('.pinResult').onclick = () => board.pin(lab.element.snapshot());
    } else {
      host.innerHTML = '<div class="stepText" tabindex="0"></div><div class="stepControls"></div>';
      stepper(host, turn, scene);
    }
  }
  function paintBoard() {
    const turn = book.turns[index - 1];
    if (!turn) {
      layout({ ...lab, model: true });
      return;
    }
    const sentences = plain(turn.a)
      .split(/(?<=[.!?])\s+|\n+/)
      .filter((s) => s.length > 28 && !/^(great|hello|of course|sure|hi\b)/i.test(s));
    const first =
      sentences.find(
        (s) =>
          s.length <= 113 &&
          /\b(?:means|law|always|called|principle|because|rule|key|therefore|remember|so,|formula)\b/i.test(
            s,
          ),
      ) || sentences.find((s) => s.length <= 113);
    const fallback = txt(
      'In one sentence, what would you tell a friend about this?',
      'මෙම අදහස මිතුරෙකුට එක් වාක්‍යයකින් පැහැදිලි කරන්න.',
    );
    const isShort = !first || turn.a.length < 70;
    const challenge = [
      txt(
        'Where could you see this idea at work outside the classroom?',
        'මේ අදහස එදිනෙදා ජීවිතයට යොදා ගන්නේ කොහොමද?',
      ),
      txt(
        'What might someone get wrong about this? How would you correct them?',
        'මෙහිදී සිදු විය හැකි පොදු වරද කුමක්ද?',
      ),
      txt(
        'Can you sketch this idea? Compare your drawing with an analogy.',
        'මෙම අදහස රූපයකින් පෙන්වා උපමාවක් සමඟ සසඳන්න.',
      ),
    ];
    const prompts = [
      txt('Show me a real-world example of this idea. ', 'මෙම අදහසට නිදසුනක් දෙන්න. '),
      txt('Explain a common mistake about this. ', 'පොදු වරදක් පැහැදිලි කරන්න. '),
      txt(
        'Give me an analogy I could draw to explain this. ',
        'රූපයකින් පෙන්විය හැකි උපමාවක් දෙන්න. ',
      ),
    ];
    const which = (index - 1) % challenge.length;
    layout({
      title: turn.q,
      idea: isShort ? fallback : first,
      challenge: challenge[which],
      turn,
      scene: page(index),
    });
    if (isShort) root.querySelector('.ideaPaper h2').textContent = txt('Think about it', 'සිතන්න');
    root.querySelector('.tryAsk').onclick = () => ask(prompts[which] + short(turn.q, 350));
  }
  let reviewOnly = false;
  function flagged() {
    return Object.keys(state.pages)
      .filter((k) => state.pages[k].rating === 'again')
      .map(Number);
  }
  function paintRecall() {
    const scene = page(index);
    const count = book.turns.length + 1;
    const review = flagged();
    reviewOnly = reviewOnly && review.includes(index);
    const cards = reviewOnly ? review : Array.from({ length: count }, (_, i) => i);
    const cursor = cards.indexOf(index);
    const q = index ? title(index) : lab.question;
    recall.innerHTML = `<div class="recallTop">${button('back', 'Previous card', 'data-prev')}<span>${cursor + 1} / ${cards.length}</span>${button('next', 'Next card', 'data-next')}
    <button class="reviewList" aria-pressed="${reviewOnly}">${reviewOnly ? txt('All cards', 'සියල්ල') : txt('Review again', 'නැවත බලන්න') + ' (' + review.length + ')'}</button></div>
    <section><div class="recallMeta">${mark('recall')} ${txt('In your own words', 'ඔබේ වචනවලින්')}<span></span></div>
    <h2></h2>
    <textarea rows="3" aria-label="Your explanation" maxlength="950" placeholder="${txt('Explain it like you’re teaching a friend…', 'යහළුවෙකුට කියා දෙන ලෙස පැහැදිලි කරන්න…')}"></textarea>
    <div class="recallActions"><button class="reveal">${txt('Reveal explanation', 'පිළිතුර බලන්න')}</button><button class="coach">${txt('Ask for feedback', 'අදහස් විමසන්න')} ${mark('arrow')}</button></div>
    <div class="comparison" hidden><div></div><div class="recallActions"><button class="again">${txt('Review again', 'නැවත බලන්න')}</button><button class="got">${mark('check')} ${txt('Got it', 'තේරුණා')}</button></div></div>
    </section>`;
    const filter = recall.querySelector('.reviewList');
    filter.hidden = !review.length || count === 1;
    filter.onclick = () => {
      reviewOnly = !reviewOnly;
      show(reviewOnly ? review[0] : index, 'recall');
    };
    recall.querySelector('h2').textContent = q;
    const field = recall.querySelector('textarea'),
      coach = recall.querySelector('.coach');
    field.value = scene.reply || '';
    coach.disabled = !field.value.trim();
    const rating = recall.querySelector('.recallMeta span');
    const refresh = () => {
      rating.textContent =
        scene.rating === 'got'
          ? txt('Got it', 'තේරුණා')
          : scene.rating === 'again'
            ? txt('Review again', 'නැවත බලන්න')
            : '';
    };
    refresh();
    field.oninput = () => {
      scene.reply = field.value;
      coach.disabled = !field.value.trim();
      save();
    };
    coach.onclick = () =>
      ask(
        txt(
          'Check my explanation. Tell me what is correct and give one improvement. Topic — ',
          'මගේ පැහැදිලි කිරීම නිවැරදි දැයි බලන්න. ',
        ) +
          short(q, 300) +
          '\n' +
          field.value,
      );
    for (const [key, d] of [
      ['prev', -1],
      ['next', 1],
    ]) {
      const b = recall.querySelector('[data-' + key + ']');
      b.hidden = cards.length < 2;
      b.onclick = () => show(cards[(cursor + d + cards.length) % cards.length], 'recall');
    }
    const compare = recall.querySelector('.comparison');
    paint(compare.firstElementChild, answer(index));
    recall.querySelector('.reveal').onclick = (e) => {
      compare.hidden = false;
      e.currentTarget.hidden = true;
      compare.scrollIntoView({ block: 'nearest' });
    };
    for (const key of ['again', 'got'])
      recall.querySelector('.' + key).onclick = () => {
        scene.rating = key;
        save();
        if (reviewOnly && key === 'got' && cards.length === 1) {
          reviewOnly = false;
          show(index, 'recall');
        } else if (count > 1) show(cards[(cursor + 1) % cards.length], 'recall');
        else {
          refresh();
          compare.hidden = true;
          recall.querySelector('.reveal').hidden = false;
        }
      };
    recall.scrollTop = 0;
  }
  function restore() {
    waiting = false;
    state = book.current?.canvas || { pages: {} };
    lab = subject.source === 'chemistry' ? water(si) : exploration(subject, si);
    setExperiment(state);
    // Older boards have no saved viewport. Open the interactive activity and keep
    // their whole transcript available in Notes and Map.
    const initial = state.active ?? 0;
    const intro = find('.startBoard');
    const slider = lab.element.querySelector('input[type=range]');
    if (slider) {
      slider.addEventListener('change', () => {
        state.value = slider.value;
        save();
      });
    } else if (lab.element.setCounts) {
      lab.element.addEventListener('balancechange', (e) => {
        state.coefficients = e.detail;
        save();
      });
    }
    intro.innerHTML = `<h2></h2><p></p><button>${mark('lab')} ${txt('Open model', 'ආකෘතිය බලන්න')}</button>`;
    intro.querySelector('h2').textContent = lab.title;
    intro.querySelector('p').textContent = answer(0);
    intro.querySelector('button').onclick = () => show(0);
    show(Math.min(initial, book.turns.length));
  }
  function loading(value) {
    waiting = value;
    for (const btn of document.querySelectorAll(
      '.studyModes button,#sceneMenu,.notes button,.startBoard button',
    ))
      btn.disabled = value;
    if (value) {
      before = view;
      view = 'notes';
      overview();
    }
  }
  function done() {
    waiting = false;
    state.active = book.turns.length;
    book.saveCanvas(state);
    show(state.active, before === 'notes' ? 'notes' : 'board');
  }
  return {
    restore,
    loading,
    done,
    show,
    read: () => answer(index),
    parent: () => index,
    context: () =>
      index
        ? ancestry(book.turns, index)
        : [
            {
              q: lab.title,
              a: [
                lab.idea,
                subject.source === 'chemistry' ? '2H₂ + O₂ → 2H₂O' : lab.answer,
                txt('Current model', 'වත්මන් ආකෘතිය') + ' — ' + lab.element.snapshot().text,
              ]
                .filter(Boolean)
                .join(' '),
            },
          ],
    dispose() {
      nav.dispose();
      board.dispose();
    },
  };
}
