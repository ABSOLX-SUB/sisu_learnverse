let sequence = 0;

// The drawing is made from reusable vector parts so every coefficient can be
// represented by the corresponding number of whole molecules on the board.
function artwork(id) {
  const atom = (element, radius, fill, stroke, ink) => `
    <g id="${id}${element}">
      <circle r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
      <text y="6" text-anchor="middle" font-family="Inter, sans-serif" font-size="17" font-weight="650" fill="${ink}">${element}</text>
    </g>`;
  const bond = (x1, y1, x2, y2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#626b82" stroke-width="3.2"/>`;

  return `<svg aria-hidden="true" style="position:absolute;width:0;height:0;pointer-events:none">
    <defs>
      ${atom('H', 20, '#e1f1ff', '#659fd7', '#16548d')}
      ${atom('O', 25, '#ffebe9', '#df796e', '#ad2934')}
      <g id="${id}0">
        ${bond(-27, 11, 27, -11)}
        <use href="#${id}H" x="-27" y="11"/><use href="#${id}H" x="27" y="-11"/>
      </g>
      <g id="${id}1">
        ${bond(-35, -18, 35, 4)}${bond(-35, -4, 35, 18)}
        <use href="#${id}O" x="-35" y="-11"/><use href="#${id}O" x="35" y="11"/>
      </g>
      <g id="${id}2">
        ${bond(-44, 19, 0, -15)}${bond(44, 19, 0, -15)}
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
  '<svg viewBox="0 0 74 52" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="37" cy="26" rx="32" ry="23"/></svg>';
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
      <div class="inkFeedback"><span>${frame.note}</span></div>
    </div></div>`;
}
