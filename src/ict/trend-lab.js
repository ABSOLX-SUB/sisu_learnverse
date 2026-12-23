import { labDialog } from './lab-dialog.js';
import { jobs } from './trends.js';
import { audit, reserve, shortest, trendFrame } from './trend-models.js';

export function openTrend(id, t) {
  const job = jobs.find((j) => j.id === id),
    heading = t(...job.name.split('~'));
  const ai = id === 'auditAI',
    agents = id === 'hallAgents';
  const slider = (key, label, min, max) =>
    `<label class="iotRead" for="trend-${key}">${label}<b data-val="${key}"></b></label><input type="range" min="${min}" max="${max}" id="trend-${key}" data-key="${key}">`;
  const hours = ['09:00', '10:00', '11:00'];
  const controls = ai
    ? `<p>${t('Flag the first N requests, reading across each row. The five marked with a dark line need help. Compare 0 and 10 flags.', 'පේළි පිළිවෙළට මුල් ඉල්ලීම් N සලකුණු කරන්න. තද ඉරක් ඇති පහට උදව් අවශ්‍යයි. 0 හා 10 සසඳන්න.')}</p>
 ${slider('flags', t('Requests flagged', 'සලකුණු කළ ඉල්ලීම්'), 0, 20)}
 <div class="iotPresets">${[0, 4, 10].map((n) => `<button data-flag="${n}">${n}</button>`).join('')}</div>`
    : agents
      ? `<p>${t('Both clubs want 09:00. Choose who asks first. Block any unavailable hours, then let each agent reserve the earliest free slot.', 'දෙකටම 09:00 අවශ්‍යයි. පළමුව ඉල්ලන සංගමය තෝරන්න. ලබාගත නොහැකි වේලා වසා දමා එක් එක් කාරකයට මුල්ම හිස් පැය වෙන් කිරීමට ඉඩ දෙන්න.')}</p>
 <strong>${t('First request', 'පළමු ඉල්ලීම')}</strong><div class="iotPresets"><button data-first="A">A</button><button data-first="B">B</button></div>
 <strong>${t('Block hours', 'වේලා වසන්න')}</strong><div class="iotPresets">${hours.map((h, i) => `<button data-block="${i}">${h}</button>`).join('')}</div>
 <div class="iotPresets"><button data-link>${t('Run bookings', 'වේලා වෙන් කරන්න')} →</button></div>`
      : `<p>${t('Scouts travel at the same speed. Each shortest route wins a gold disc and attracts followers next round. Changing a distance resets the scores.', 'කුහුඹුවෝ සමාන වේගයෙන් යති. කෙටිම සෑම මාර්ගයකටම රන් තැටියක් ලැබේ. ඊළඟ වටයේ තවත් කුහුඹුවෝ එම මාර්ගයේ යති. දුර වෙනස් කළ විට ලකුණු යළි බිංදුව වේ.')}</p>
 ${['A', 'B', 'C'].map((c, i) => slider(i, c + ' (m)', 12, 30)).join('')}
 <div class="iotPresets"><button data-link></button></div>`;
  const { d, $, canvas, paint } = labDialog(
    t,
    t('Explore lab', 'අත්හදා බලන්න') + ' · ' + job.topic,
    heading,
    `<h2>${heading}</h2>${controls}<div class="iotNote" aria-live="polite"></div>`,
  );
  const note = $('.iotNote'),
    log = $('.iotLog'),
    run = $('[data-link]');
  let angle, frame, s;
  function draw() {
    const scene = trendFrame(s, angle);
    paint(scene.parts);
    scene.lettering(canvas, t);
  }
  function reset() {
    angle = 0;
    s = { id, first: 'A', closed: [false, false, false], lengths: [25, 18, 22], flags: 0 };
    refresh();
  }
  function refresh() {
    cancelAnimationFrame(frame);
    s.k = 0;
    for (const input of d.querySelectorAll('[data-key]')) {
      const key = input.dataset.key;
      input.value = ai ? s.flags : s.lengths[key];
      $('[data-val="' + key + '"]').textContent = input.value;
    }
    if (ai) {
      Object.assign(s, audit(s.flags));
      for (const el of d.querySelectorAll('[data-flag]'))
        el.setAttribute('aria-pressed', Number(el.dataset.flag) === s.flags);
      note.textContent =
        t('Accuracy', 'නිවැරදි බව') +
        ' ' +
        s.accuracy +
        '% · ' +
        t('Found', 'හඳුනාගත්') +
        ' ' +
        s.found +
        '/5 · ' +
        t('Missed', 'මඟ හැරුණු') +
        ' ' +
        s.missed;
      log.innerHTML = [
        [t('Green · found', 'කොළ · හඳුනාගත්'), s.found],
        [t('Red · missed', 'රතු · මඟ හැරුණු'), s.missed],
        [t('Gold · false alerts', 'රන් · වැරදි ඇඟවීම්'), s.extra],
        [t('Grey · correctly cleared', 'අළු · නිවැරදිව ඉවත් කළ'), 95 - s.extra],
      ]
        .map(([label, value]) => '<span>' + label + ' ' + value + '</span>')
        .join('');
      s.k = s.flags / 100;
    } else if (agents) {
      for (const el of d.querySelectorAll('[data-first]'))
        el.setAttribute('aria-pressed', s.first === el.dataset.first);
      for (const el of d.querySelectorAll('[data-block]'))
        el.setAttribute('aria-pressed', s.closed[el.dataset.block]);
      s.slots = reserve(s.first, s.closed, 0);
      run.disabled = false;
      note.textContent = t(
        'Predict which club gets the first free hour.',
        'මුල්ම හිස් පැය ලැබෙන සංගමය අනුමාන කරන්න.',
      );
      log.textContent = t(
        'A · teal    B · purple    × blocked    – free',
        'A · නිල් කොළ    B · දම්    × වසා ඇත    – හිස්',
      );
    } else {
      s.marks = [0, 0, 0];
      s.round = 0;
      run.disabled = false;
      run.textContent = t('Race', 'තරගය') + ' 1 / 5 →';
      note.textContent = t(
        'Which scout will arrive first? Can you make a tie?',
        'මුලින්ම එන්නේ කවුද? දෙදෙනකු එකවර ගෙන්විය හැකිද?',
      );
      log.textContent = t(
        'The model compares distances. The drawing is schematic.',
        'ආකෘතිය දුර සසඳයි. රූපය පරිමාණයට ඇඳ නැත.',
      );
    }
    draw();
  }
  function finish() {
    if (agents) {
      const booked = ['A', 'B'].map((c) => {
        const i = s.slots.indexOf(c);
        return c + ' → ' + (i < 0 ? t('Wait', 'රැඳී සිටින්න') : hours[i]);
      });
      note.textContent = booked.join(' · ');
      log.textContent = hours.map((h, i) => h + ' ' + s.slots[i]).join('   /   ');
      run.disabled = false;
    } else {
      const wins = shortest(s.lengths);
      s.scores = s.marks.map((v, i) => v + Number(wins[i]));
      s.round++;
      run.disabled = s.round === 5;
      run.textContent = run.disabled
        ? t('5 rounds complete', 'වට 5 අවසන්')
        : t('Race', 'තරගය') + ' ' + (s.round + 1) + ' / 5 →';
      note.textContent =
        t('Shortest', 'කෙටිම') +
        ' · ' +
        ['A', 'B', 'C'].filter((_, i) => wins[i]).join(' + ') +
        ' · ' +
        Math.min(...s.lengths) +
        ' m';
      log.textContent =
        t('Trail marks', 'මාර්ග ලකුණු') +
        '    ' +
        s.scores.map((m, i) => 'ABC'[i] + ' ' + m).join('   /   ');
    }
  }
  function play() {
    if (!agents && s.round) s.marks = s.scores;
    run.disabled = true;
    note.textContent = agents
      ? t('Checking availability…', 'හිස් වේලා පරීක්ෂා කරයි…')
      : t('Scouts are moving…', 'කුහුඹුවන් ගමන් කරයි…');
    const start = performance.now(),
      still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // On phones the controls may have scrolled the animation out of view.
    if (
      canvas.getBoundingClientRect().top <
      d.querySelector('.iotHead').getBoundingClientRect().bottom - 2
    ) {
      d.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
    }
    function move() {
      if (!d.open) return;
      s.k = still ? 1 : Math.min(1, (performance.now() - start) / 1850);
      if (agents) s.slots = reserve(s.first, s.closed, Math.floor(s.k * 2));
      draw();
      if (s.k < 1) frame = requestAnimationFrame(move);
      else finish();
    }
    move();
  }
  d.oninput = (e) => {
    const key = e.target.dataset.key;
    if (key == null) return;
    if (ai) s.flags = e.target.valueAsNumber;
    else s.lengths[key] = e.target.valueAsNumber;
    refresh();
  };
  d.onclick = (e) => {
    const a = e.target.closest('button')?.dataset;
    if (!a) return;
    if ('close' in a) return d.close();
    if ('again' in a) return reset();
    if ('link' in a) return play();
    if (a.turn) {
      angle += (Number(a.turn) * Math.PI) / 4;
      return draw();
    }
    if (a.first) s.first = a.first;
    if ('block' in a) s.closed[a.block] = !s.closed[a.block];
    if ('flag' in a) s.flags = Number(a.flag);
    refresh();
  };
  d.onclose = () => {
    cancelAnimationFrame(frame);
    d.remove();
  };
  reset();
  return () => d.close();
}
