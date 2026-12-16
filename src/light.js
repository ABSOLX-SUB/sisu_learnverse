// Reflection of axis-aligned rays across mirrors at +45 or -45 degrees.
// Cells use [column, row]. A zero mirror is / and a one mirror is backslash.
export const levels = [
  {
    title: 'First light',
    source: [-1, 3, 1, 0],
    goal: [3, 0],
    pieces: [[3, 3, 1]],
    walls: [],
    tip: 'Light coming from the left turns up when it hits a forward slash.',
    learn: 'A mirror at 45° to an incoming ray turns the light through 90°.',
  },
  {
    title: 'Around the corner',
    source: [-1, 4, 1, 0],
    goal: [4, 1],
    pieces: [
      [1, 4, 1],
      [1, 1, 1],
    ],
    walls: [
      [3, 4],
      [3, 3],
      [3, 2],
    ],
    tip: 'Turn the light up first. Then use a parallel mirror to send it right.',
    learn:
      'Two parallel mirrors can shift the path of a beam while keeping its original direction.',
  },
  {
    title: 'The return trip',
    source: [-1, 0, 1, 0],
    goal: [0, 4],
    pieces: [
      [3, 0, 0],
      [1, 4, 0],
      [1, 2, 1],
      [3, 2, 1],
    ],
    walls: [
      [3, 3],
      [2, 4],
      [1, 1],
    ],
    tip: 'Aim down from the top mirror, then left across the middle row.',
    learn:
      'The angle of incidence equals the angle of reflection, measured from the line perpendicular to the mirror.',
  },
  {
    title: 'Wrong turns',
    source: [2, 5, 0, -1],
    goal: [4, 0],
    pieces: [
      [0, 1, 1],
      [3, 0, 1],
      [2, 3, 0],
      [4, 3, 0],
      [3, 1, 0],
      [0, 3, 0],
    ],
    walls: [
      [2, 2],
      [4, 2],
      [4, 1],
    ],
    tip: 'Visit the two mirrors on the left. The mirror on the far right is a decoy.',
    learn: 'You can predict a light path backwards by tracing it from the target to the source.',
  },
  {
    title: 'Crossing beams',
    source: [-1, 2, 1, 0],
    goal: [4, 4],
    pieces: [
      [1, 4, 0],
      [0, 0, 1],
      [3, 0, 0],
      [3, 2, 1],
      [4, 1, 0],
      [1, 0, 1],
    ],
    walls: [
      [2, 3],
      [4, 2],
      [0, 3],
    ],
    tip: 'Find a path up, left and then down across your original beam.',
    learn:
      'Crossing beams travel through one another. A beam only changes direction when it interacts with something.',
  },
];
export function trace(l, bits) {
  let [x, y, dx, dy] = l.source;
  const seen = new Set(),
    path = [[x + dx * 0.5, y + dy * 0.5]],
    used = [];
  for (;;) {
    x += dx;
    y += dy;
    const key = [x, y, dx, dy].join(',');
    if (
      seen.has(key) ||
      x < 0 ||
      y < 0 ||
      x > 4 ||
      y > 4 ||
      l.walls.some(([u, v]) => u === x && v === y)
    )
      break;
    if (x === l.goal[0] && y === l.goal[1]) return { path: [...path, [x, y]], win: true, used };
    seen.add(key);
    const i = l.pieces.findIndex(([u, v]) => u === x && v === y);
    if (i !== -1) {
      used.push(i);
      path.push([x, y]);
      const s = bits[i] ? 1 : -1;
      [dx, dy] = [s * dy, s * dx];
    }
  }
  return { path: [...path, [x - dx * 0.5, y - dy * 0.5]], win: false, used };
}
const siLevels = [
  [
    'පළමු ආලෝකය',
    'වමේ සිට එන ආලෝකය / හැඩයේ දර්පණයක ගැටුණු විට ඉහළට හැරේ.',
    'ආලෝක කිරණයට 45° කින් පිහිටි දර්පණයක් එය 90° කින් හරවයි.',
  ],
  [
    'කෙළවර වටා',
    'පළමුව ආලෝකය ඉහළට හරවන්න. ඊළඟට සමාන්තර දර්පණයකින් එය දකුණට හරවන්න.',
    'සමාන්තර දර්පණ දෙකක් භාවිතයෙන් කිරණයේ දිශාව නොවෙනස්ව තබා එහි මාර්ගය වෙනස් කළ හැක.',
  ],
  [
    'ආපසු ගමන',
    'ඉහළ දර්පණයෙන් පහළටත් මැද දර්පණයෙන් වමටත් හරවන්න.',
    'අභිලම්බය ඇසුරින් මනින පතන කෝණය හා පරාවර්තන කෝණය සමාන වේ.',
  ],
  [
    'වැරදි හැරීම්',
    'වම් පැත්තේ දර්පණ දෙක භාවිත කරන්න. දකුණු කෙළවරේ දර්පණය අවශ්‍ය නැත.',
    'ඉලක්කයේ සිට ප්‍රභවය වෙත ආපස්සට යමින් ආලෝක මාර්ගය සොයාගත හැක.',
  ],
  [
    'හරස් වන කිරණ',
    'වමටත් ඉහළටත් ගොස් මුල් කිරණය හරහා පහළට යන මාර්ගයක් සොයන්න.',
    'ආලෝක කිරණ එකිනෙක හරහා යන විට ඒවායේ දිශාව වෙනස් නොවේ.',
  ],
];
export function play(el, student, persist, tone, icon, medium = 'en') {
  const si = medium === 'si';
  let index = Math.min(student.solved.length, levels.length - 1),
    win = false,
    l,
    bits,
    moves = 0,
    hints = 0;
  const get = (s) => el.querySelector(s);
  function load(n) {
    window.scrollTo(0, 0);
    index = n;
    l = levels[n];
    if (si) {
      const [title, tip, learn] = siLevels[n];
      l = { ...l, title, tip, learn };
    }
    bits = l.pieces.map((a) => a[2]);
    moves = 0;
    win = false;
    hints = 0;
    el.innerHTML = `<section class="labbox" lang="${medium}">
    <div class="puzzle">
     <div class="gamelabel"><b>Light Lab</b><span id="points"></span></div>
     <div class="grid">
     <svg viewBox="-50 -50 500 500" aria-hidden="true" class="ray">
     <defs><filter id="glow"><feGaussianBlur stdDeviation="8"/></filter><radialGradient id="crystal"><stop stop-color="#fff"/><stop offset="1" stop-color="#af88ff"/></radialGradient></defs>
     ${l.walls.map(([x, y]) => '<rect x="' + (100 * x - 40) + '" y="' + (100 * y - 40) + '" width="80" height="80" rx="12" fill="#696584" stroke="#aca6c6" stroke-width="3"/>').join('')}
     <g id="beam" stroke-linejoin="round" fill="none"></g>
     <g transform="translate(${l.goal[0] * 100} ${l.goal[1] * 100})"><circle r="39" fill="#ac78ff" opacity=".4" filter="url(#glow)"/><path d="M0-34 28 0 0 34 -28 0Z" fill="url(#crystal)"/><path d="M0-34 0 34 -28 0Z" fill="#9268ed"/><path d="M0 34 28 0H-28Z" fill="#642acc" opacity=".6"/></g>
     </svg>
     <span class="source" style="left:${l.source[0] === -1 ? 0 : l.source[0] * 20 + 10}%;top:${l.source[1] === 5 ? 100 : l.source[1] * 20 + 10}%"></span>
     ${l.pieces.map(([x, y], i) => '<button class="mirror" data-piece="' + i + '" style="left:' + (x * 20 + 10) + '%;top:' + (y * 20 + 10) + '%"><i></i></button>').join('')}
     </div>
     <div class="legend"><span><i></i>${si ? 'ප්‍රභවය' : 'Light source'}</span><span><i></i>${si ? 'දර්පණය' : 'Mirror'}</span><span><i></i>${si ? 'ස්ඵටිකය' : 'Crystal'}</span></div>
    </div>
    <div class="instructions">
     <a href="#game" class="return">${icon('left')} ${si ? 'සියලු විෂයයන්' : 'All subjects'}</a>
     <div class="levelsteps">${levels.map((a, i) => '<button data-level="' + i + '" aria-label="Level ' + (i + 1) + ': ' + a.title + '" ' + (i > student.solved.length ? 'disabled' : '') + ' class="' + (i === n ? 'on' : student.solved.includes(i) ? 'done' : '') + '">' + (i + 1) + '</button>').join('')}</div>
     <h2>${l.title}</h2><p>${si ? 'දර්පණයක් හැරවීමට එය තට්ටු කරන්න. රන් පැහැති කිරණය දම් පැහැති ස්ඵටිකය වෙත යොමු කරන්න.' : 'Tap a mirror to rotate it. Guide the gold beam to the purple crystal.'}${l.walls.length ? (si ? ' අළු පැහැති බාධක ආලෝකය නවතයි.' : ' Grey blocks stop light.') : ''}</p>
     <div class="gameActions"><button data-do="hint">${icon('bulb')} ${si ? 'ඉඟිය' : 'Hint'}</button><button data-do="reset">${icon('reset')} ${si ? 'නැවත සකසන්න' : 'Reset'}</button><span id="moves"></span></div>
     <div id="result" aria-live="polite"></div>
    </div></section>`;
    render();
  }
  function render() {
    const state = trace(l, bits);
    win = state.win;
    get('#moves').textContent = si ? 'පියවර ' + moves : moves + ' move' + (moves === 1 ? '' : 's');
    get('.grid').classList.toggle('win', win);
    const line = state.path.map(([x, y]) => x * 100 + ',' + y * 100).join(' ');
    get('#beam').innerHTML =
      '<polyline points="' +
      line +
      '" stroke="#ff9508" stroke-width="19" filter="url(#glow)"/><polyline points="' +
      line +
      '" stroke="#ffbc37" stroke-width="7"/><polyline points="' +
      line +
      '" stroke="#fff8b2" stroke-width="2.5"/>';
    l.pieces.forEach(([x, y], i) => {
      const b = get('[data-piece="' + i + '"]');
      b.classList.toggle('tilt', !!bits[i]);
      b.classList.toggle('lit', state.used.includes(i));
      b.setAttribute(
        'aria-label',
        'Mirror ' +
          (i + 1) +
          ', column ' +
          (x + 1) +
          ', row ' +
          (y + 1) +
          ', ' +
          (bits[i] ? 'backslash' : 'forward slash'),
      );
      b.disabled = win;
    });
    get('#result').innerHTML = '';
    get('[data-do="hint"]').disabled = win;
    if (win) {
      const first = !student.solved.includes(index);
      if (first) student.solved.push(index);
      if (!student.best[index] || moves < student.best[index]) student.best[index] = moves;
      persist();
      tone(2);
      if (index < levels.length - 1) get('[data-level="' + (index + 1) + '"]').disabled = false;
      get('#result').innerHTML =
        `<strong>${first ? '+100 XP · ' : ''}${index === 4 ? (si ? 'විශිෂ්ටයි!' : 'Light Master!') : si ? 'ස්ඵටිකය දැල්වුණා!' : 'Crystal lit!'}</strong><p>${l.learn}</p><button class="primary" data-do="advance">${index === 4 ? (si ? 'ත්‍යාග බලන්න' : 'See rewards') : si ? 'ඊළඟ මට්ටම' : 'Next level'} ${icon('right')}</button>`;
    }
    if (win && get('#result').getBoundingClientRect().bottom > innerHeight)
      get('#result').scrollIntoView({ block: 'end' });
    get('#points').textContent = student.solved.length * 100 + ' XP';
  }
  el.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.piece !== undefined && !win) {
      bits[d.piece] ^= 1;
      moves++;
      tone(0);
      render();
    }
    if (d.level !== undefined) load(+d.level);
    if (d.do === 'reset') load(index);
    if (d.do === 'advance') {
      if (index === 4) document.querySelector('.profile').click();
      else load(index + 1);
    }
    if (d.do === 'hint' && !win) {
      let tip = l.tip;
      if (hints++ > 0) {
        let best = 99,
          solution = [];
        for (let mask = 0; mask < 2 ** bits.length; mask++) {
          const trial = bits.map((_, k) => (mask >> k) & 1),
            changes = bits.filter((v, k) => v !== trial[k]).length;
          if (changes < best && trace(l, trial).win) {
            solution = trial;
            best = changes;
          }
        }
        const order = trace(l, solution).used;
        const i = order.find((i) => solution[i] !== bits[i]);
        if (i !== undefined) {
          const [x, y] = l.pieces[i];
          tip = si
            ? `තීරුව ${x + 1}, පේළිය ${y + 1} හි දර්පණය හරවන්න. ඉහළ වම් කෙළවරේ සිට ගණන් කරන්න.`
            : 'Rotate the mirror in column ' +
              (x + 1) +
              ', row ' +
              (y + 1) +
              ' (count from the top left).';
          get('[data-piece="' + i + '"]').focus();
        }
      }
      get('#result').textContent = tip;
      tone(1);
    }
  };
  load(index);
}
