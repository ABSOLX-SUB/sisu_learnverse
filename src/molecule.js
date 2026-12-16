let sequence = 0;

// The drawing is made from reusable vector parts so every coefficient can be
// represented by the corresponding number of whole molecules on the board.
function artwork(id) {
  const atom = (element, r, shades, ink) => `
    <radialGradient id="${id}${element}skin" cx=".34" cy=".25" r=".77">
      ${shades.map(([at, color]) => `<stop offset="${at}" stop-color="${color}"/>`).join('')}
    </radialGradient>
    <g id="${id}${element}" transform="scale(${r / 30})">
      <circle r="30" fill="url(#${id}${element}skin)"/>
      <circle r="29.7" fill="url(#${id}rim)" stroke="#242243" stroke-opacity=".08" stroke-width=".6"/>
      <ellipse cx="-11" cy="-14" rx="13" ry="8" transform="rotate(-32 -11 -14)" fill="url(#${id}shine)"/>
      <path d="M-20,-14Q-16,-20 -9,-22" stroke="white" opacity=".84" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="-22" cy="-9.5" r="1.3" fill="white" opacity=".68"/>
      <path d="M11 25Q19 22 23 14" opacity=".4" stroke="white" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      <text y="7" x=".7" text-anchor="middle" font-family="Inter, sans-serif" font-size="19" font-weight="740" fill="${ink}">${element}</text>
    </g>`;

  const bond = (x1, y1, x2, y2, width) =>
    `<rect transform="translate(${x1} ${y1}) rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI})" y="${-width / 2}" width="${Math.hypot(x2 - x1, y2 - y1)}" height="${width}" fill="url(#${id}bond)"/>`;

  return `<svg aria-hidden="true" style="position:absolute;width:0;height:0;pointer-events:none">
    <defs>
      <linearGradient id="${id}bond" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#85829a"/><stop offset=".23" stop-color="#f7f9ff"/>
        <stop offset=".61" stop-color="#b2b4ca"/><stop offset=".92" stop-color="#6d6d82"/><stop offset="1" stop-color="#b2b3bf"/>
      </linearGradient>
      <radialGradient id="${id}rim">
        <stop offset=".69" stop-color="white" stop-opacity="0"/><stop offset=".94" stop-color="#fff5e1" stop-opacity=".03"/>
        <stop offset="1" stop-color="#fff8f3" stop-opacity=".46"/>
      </radialGradient>
      <radialGradient id="${id}shine">
        <stop stop-color="white" stop-opacity=".75"/><stop offset="1" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${id}shadow">
        <stop stop-color="#3b335d" stop-opacity=".18"/><stop offset=".6" stop-color="#423965" stop-opacity=".065"/>
        <stop offset="1" stop-color="#443957" stop-opacity="0"/>
      </radialGradient>
      ${atom(
        'H',
        21,
        [
          [0, '#ffffff'],
          [0.39, '#e1f4ff'],
          [0.64, '#9bd3ff'],
          [0.86, '#5496d6'],
          [1, '#2c6299'],
        ],
        '#174470',
      )}
      ${atom(
        'O',
        28,
        [
          [0, '#ffbbb4'],
          [0.31, '#ff6255'],
          [0.59, '#f13631'],
          [0.83, '#c31428'],
          [1, '#910f25'],
        ],
        '#fff8f5',
      )}
      <g id="${id}0">
        <ellipse cy="33" rx="51" ry="9" fill="url(#${id}shadow)"/>
        ${bond(-27, 11, 27, -11, 12)}
        <use href="#${id}H" x="-27" y="11"/><use href="#${id}H" x="27" y="-11"/>
      </g>
      <g id="${id}1">
        <ellipse cy="44" rx="63" ry="11" fill="url(#${id}shadow)"/>
        ${bond(-35, -18, 35, 4, 9)}${bond(-35, -4, 35, 18, 9)}
        <use href="#${id}O" x="-35" y="-11"/><use href="#${id}O" x="35" y="11"/>
      </g>
      <g id="${id}2">
        <ellipse cy="43" rx="68" ry="11" fill="url(#${id}shadow)"/>
        ${bond(-44, 19, 0, -15, 12)}${bond(44, 19, 0, -15, 12)}
        <use href="#${id}O" y="-15"/>
        <use href="#${id}H" x="-44" y="19"/><use href="#${id}H" x="44" y="19"/>
      </g>
    </defs>
  </svg>`;
}

const stages = [
  [1, 1, 1],
  [1, 1, 2],
  [2, 1, 2],
  [2, 1, 2],
];

export function reaction(step) {
  const [h, o, w] = stages[step];
  const coefficient = (n) => (n === 1 ? '' : n);
  return {
    counts: [h, o, w],
    atoms: [
      [2 * h, 2 * w],
      [2 * o, w],
    ],
    equation: `${coefficient(h)}H₂ + ${coefficient(o)}O₂ → ${coefficient(w)}H₂O`,
  };
}

export function waterLesson(si) {
  const title = si ? 'සමීකරණ තුලනය' : 'Balancing equations';
  const idea = si
    ? 'ප්‍රතික්‍රියාවේ දෙපසම එක් එක් වර්ගයේ පරමාණු ගණන සමාන විය යුතුයි.'
    : 'A reaction rearranges atoms. The number of atoms of each element stays the same.';
  const question = si
    ? 'ඔක්සිජන් අණුවකට ජල අණු දෙකක් අවශ්‍ය ඇයි?'
    : 'Why do we need two water molecules for each oxygen molecule?';
  const script = si
    ? [
        [
          'පරමාණු ගණන් කරමු',
          'වම් පස O₂ අණුවේ ඔක්සිජන් පරමාණු දෙකක් ඇත. දකුණු පස ජල අණුවේ ඇත්තේ එකක් පමණයි.',
          'ඔක්සිජන් පරමාණුවක් අඩුයි',
        ],
        [
          'ඔක්සිජන් තුලනය කරමු',
          'ජල අණු දෙකක් ගැනීමට H₂O ඉදිරියේ 2 ලියමු. දැන් දෙපසම ඔක්සිජන් පරමාණු දෙක බැගින් ඇත.',
          'දැන් හයිඩ්‍රජන් බලමු',
        ],
        [
          'හයිඩ්‍රජන් තුලනය කරමු',
          'ජල අණු දෙකේ හයිඩ්‍රජන් පරමාණු හතරක් ඇත. වම් පස H₂ ඉදිරියේ 2 ලියමු.',
          'දෙපසම සමානයි!',
        ],
        [
          'සමීකරණය පරීක්ෂා කරමු',
          'දෙපසම හයිඩ්‍රජන් පරමාණු හතරක් සහ ඔක්සිජන් පරමාණු දෙකක් ඇත. අපි වෙනස් කළේ අණු ගණන පමණයි.',
          'සමීකරණය තුලිතයි!',
        ],
      ]
    : [
        [
          'Count the atoms',
          'Start by counting each type of atom. Hydrogen already matches, but there are two oxygen atoms on the left and only one on the right.',
          'One oxygen atom short!',
        ],
        [
          'Balance oxygen',
          'Put a 2 in front of water. Two water molecules give us two oxygen atoms, but now we have four hydrogen atoms on the right.',
          'Now check hydrogen!',
        ],
        [
          'Balance hydrogen',
          'Put a 2 in front of hydrogen on the left. Two pairs of hydrogen atoms give us the four we need to make two water molecules.',
          'Both sides match!',
        ],
        [
          'Check the equation',
          'Both sides have four hydrogen atoms and two oxygen atoms. We changed how many molecules take part, without changing the formulas.',
          'Atoms are conserved!',
        ],
      ];
  const steps = script.map(([label, voice, note], i) => ({ label, voice, note, ...reaction(i) }));
  return {
    title,
    idea,
    challenge: question,
    steps,
  };
}

const match = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l5.5 5.5L20 6.5"/></svg>';
const highlight =
  '<svg viewBox="0 0 74 52" preserveAspectRatio="none" aria-hidden="true"><path d="M54 6C25-2 1 10 4 28C7 51 66 54 70 26C73 6 47 1 27 6"/></svg>';
const pointer =
  '<svg viewBox="0 0 62 51" aria-hidden="true"><path d="M4 45Q51 48 53 6m-11 9L53 4l6 13"/></svg>';
const bracket =
  '<svg viewBox="0 0 170 16" preserveAspectRatio="none" aria-hidden="true"><path d="M2 2q0 6 8 6h66q9 0 9 6q0-6 9-6h66q8 0 8-6"/></svg>';

export function waterDiagram(frame, si) {
  const id = 'water-' + ++sequence + '-';
  const names = si ? ['හයිඩ්‍රජන්', 'ඔක්සිජන්', 'ජලය'] : ['Hydrogen', 'Oxygen', 'Water'];
  const chemical = (i, formula) => {
    const count = frame.counts[i];
    const positions =
      count === 1
        ? [[78, 66, [1.32, 1.06, 1][i]]]
        : [
            [49, 39, 0.68],
            [107, 98, 0.68],
          ];
    return `<div class="chemical">
      <svg class="particle" viewBox="0 0 156 142" aria-hidden="true">${positions.map(([x, y, k]) => `<use href="#${id}${i}" transform="translate(${x} ${y}) scale(${k})"/>`).join('')}</svg>
      <strong>${count === 1 ? '' : '<b>2</b>'}${formula}</strong></div>`;
  };
  const mismatch = frame.atoms.findIndex(([l, r]) => l !== r);
  const rows = frame.atoms
    .map(
      ([l, r], i) => `<tr>
    <th scope="row"><span class="elementSymbol">${i ? 'O' : 'H'}</span>${names[i]}</th>
    <td>${l}</td><td><span>${r}${l === r ? match : highlight}</span></td></tr>`,
    )
    .join('');
  return `<div class="waterModel">
    <div class="reaction" role="img" aria-label="${frame.equation}">${artwork(id)}
      ${chemical(0, 'H₂')}<span class="operator">+</span>${chemical(1, 'O₂')}
      <svg aria-hidden="true" class="operator" viewBox="0 0 60 30"><path d="M3 15h53m-13-12 13 12-13 12"/></svg>
      ${chemical(2, 'H₂O')}
      <div class="reactants">${bracket}${si ? 'ප්‍රතික්‍රියක' : 'Reactants'}</div>
      <div class="product">${bracket}${si ? 'ඵල' : 'Product'}</div>
    </div>
    <div class="atomCheck" data-difference="${mismatch}">
      <table><caption>${si ? 'පරමාණු ගණන' : 'Atom count'}</caption>
      <thead><tr><th>${si ? 'මූලද්‍රව්‍යය' : 'Element'}</th><th>${si ? 'වම' : 'Left'}</th><th>${si ? 'දකුණ' : 'Right'}</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <div class="inkFeedback"><span>${frame.note}</span>${mismatch === 1 ? pointer : ''}</div>
    </div></div>`;
}
