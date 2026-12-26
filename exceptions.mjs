// Well-known exceptions in the Sri Lankan A/L syllabus, written out exactly.
// The small model often knows a trend but not where it breaks, and holds to the trend even
// when the book says otherwise. When a question names one of these cases, its rule is given
// to the teacher as a settled fact. Each entry matches only when every one of its tests
// passes, so an unrelated question never picks it up.

// Words for the quantity in English, Sinhala and Tamil.
const IE = /ioni[sz]ation|ionising|ionizing|\bIE\d?\b|අයනීකරණ|அயனாக்க/i;
const GAIN = /electron (gain|affinity)|ඉලෙක්ට්‍රෝන ලබා ගැනීම|ඉලෙක්ට්‍රෝන බන්ධුතා|இலத்திரன் (நாட்டம்|ஏற்பு)/i;
const CONFIG = /config|arrangement|electronic structure|subshell|orbital|ඉලෙක්ට්‍රෝන වින්‍යාස|இலத்திரன் நிலையமைப்பு/i;

// An element by symbol (case-sensitive, so "O" is oxygen but "o" is not) or by name (any case).
const el = (symbol, names) => {
  const bySymbol = new RegExp(`(^|[^A-Za-z])${symbol}(?![a-z])`);
  const byName = new RegExp(`\\b(${names})\\b`, 'i');
  return (text) => bySymbol.test(text) || byName.test(text);
};
const Li = el('Li', 'lithium');
const Be = el('Be', 'beryllium');
const B = el('B', 'boron');
const N = el('N', 'nitrogen');
const O = el('O', 'oxygen');
const F = el('F', 'fluorine');
const Mg = el('Mg', 'magnesium');
const Al = el('Al', 'alumini?um');
const P = el('P', 'phosphorus');
const S = el('S', 'sulph?ur|sulfur');
const Cl = el('Cl', 'chlorine');
const Cr = el('Cr', 'chromium');
const Cu = el('Cu', 'copper');
const Zn = el('Zn', 'zinc');
const Sc = el('Sc', 'scandium');
const Fe = el('Fe', 'iron');
const has = (element) => element;
const word = (pattern) => (text) => pattern.test(text);

export const exceptions = [
  {
    id: 'ie-be-b',
    when: [word(IE), has(Be), has(B)],
    rule:
      'First ionization energy DECREASES from Be to B, against the rising trend across period 2. ' +
      'B (2s2 2p1) loses its 2p electron, which is higher in energy than the 2s electrons and shielded by them, ' +
      'while Be (2s2) must lose an electron from a completely filled 2s subshell. So IE1: Be (900 kJ/mol) > B (801 kJ/mol).',
  },
  {
    id: 'ie-n-o',
    when: [word(IE), has(N), has(O)],
    rule:
      'First ionization energy DECREASES from N to O, against the rising trend across period 2. ' +
      'N (2s2 2p3) has a half-filled 2p subshell with no paired p electrons, which is extra stable. ' +
      'O (2s2 2p4) has one pair of electrons in a 2p orbital; their repulsion makes one of them easier to remove. ' +
      'So IE1: N (1402 kJ/mol) > O (1314 kJ/mol).',
  },
  {
    id: 'ie-mg-al',
    when: [word(IE), has(Mg), has(Al)],
    rule:
      'First ionization energy DECREASES from Mg to Al, against the rising trend across period 3. ' +
      'Al (3s2 3p1) loses its 3p electron, higher in energy and shielded by the 3s electrons; ' +
      'Mg (3s2) must lose one from a completely filled 3s subshell. So IE1: Mg (738 kJ/mol) > Al (578 kJ/mol).',
  },
  {
    id: 'ie-p-s',
    when: [word(IE), has(P), has(S)],
    rule:
      'First ionization energy DECREASES from P to S, against the rising trend across period 3. ' +
      'P (3s2 3p3) has a half-filled 3p subshell; S (3s2 3p4) has one paired 3p electron that repulsion makes easier to remove. ' +
      'So IE1: P (1012 kJ/mol) > S (1000 kJ/mol).',
  },
  {
    id: 'gain-f-cl',
    when: [word(GAIN), has(F), has(Cl)],
    rule:
      'Chlorine releases MORE energy than fluorine when gaining an electron, although F is more electronegative: ' +
      'electron gain enthalpy Cl (−349 kJ/mol) is more negative than F (−328 kJ/mol). ' +
      'F is very small, so the added electron is strongly repelled by the electrons already crowded in its 2p subshell.',
  },
  {
    id: 'gain-positive',
    when: [word(GAIN), (t) => has(Be)(t) || has(N)(t) || has(Mg)(t) || /noble gas|group 18|helium|neon|argon/i.test(t)],
    rule:
      'Electron gain enthalpy is POSITIVE (energy must be put in) or close to zero for Be and Mg (filled s subshell, the electron must enter a higher p subshell), ' +
      'for N (half-filled 2p subshell, the electron must pair up) and for the noble gases (full shell, the electron must enter a new shell).',
  },
  {
    id: 'config-cr',
    when: [word(CONFIG), has(Cr)],
    rule:
      'Chromium (Z = 24) is [Ar] 3d5 4s1, not [Ar] 3d4 4s2: a half-filled 3d subshell with all electrons unpaired is more stable. ' +
      'Cr3+ is [Ar] 3d3.',
  },
  {
    id: 'config-cu',
    when: [word(CONFIG), has(Cu)],
    rule:
      'Copper (Z = 29) is [Ar] 3d10 4s1, not [Ar] 3d9 4s2: a completely filled 3d subshell is more stable. ' +
      'Cu+ is [Ar] 3d10 and Cu2+ is [Ar] 3d9.',
  },
  {
    id: 'ion-4s-first',
    when: [word(/\bions?\b|cation|\d\+|\+\d|\blos(e|es|t)\b|removed|අයන|அயன்/i), (t) => has(Fe)(t) || /transition|d.block|3d/i.test(t)],
    rule:
      'When a d-block atom forms a positive ion, the 4s electrons are removed BEFORE the 3d electrons, although 4s fills first. ' +
      'Fe is [Ar] 3d6 4s2, so Fe2+ is [Ar] 3d6 and Fe3+ is [Ar] 3d5 (half-filled, which is why Fe3+ is stable).',
  },
  {
    id: 'transition-zn-sc',
    when: [word(/transition/i), (t) => has(Zn)(t) || has(Sc)(t)],
    rule:
      'Zn and Sc are d-block elements but are not usually counted as typical transition elements: a transition element forms at least one stable ion with an incomplete d subshell. ' +
      'Zn forms only Zn2+ ([Ar] 3d10, full) and Sc forms only Sc3+ ([Ar], empty d), so their compounds are usually colourless.',
  },
  {
    id: 'mp-period3-si',
    when: [word(/melting|boiling|ද්‍රවාංක|உருகு/i), word(/period 3|third period|Na to Ar|across.*period|ආවර්තය|ஆவர்த்தன/i)],
    rule:
      'Across period 3, melting point rises from Na to Si and then falls sharply: Si (about 1410 °C) is highest because it is a giant covalent lattice; ' +
      'P4, S8, Cl2 and Ar are simple molecules held by weak van der Waals forces. Among these, S8 melts higher than P4 because it is a larger molecule.',
  },
  {
    id: 'hydride-bp',
    when: [word(/boiling|hydride|තාපාංක|கொதி/i), (t) => /H2O|HF|NH3|water|ammonia|hydrogen fluoride/i.test(t)],
    rule:
      'H2O, HF and NH3 boil much HIGHER than the next hydrides in their groups (H2S, HCl, PH3), against the trend of rising boiling point with molar mass, ' +
      'because their molecules form hydrogen bonds. Water boils highest of the three: each molecule can form up to four hydrogen bonds.',
  },
  {
    id: 'water-density',
    when: [word(/densit|\bice\b|\b4 ?°C|ඝනත්ව|அடர்த்தி/i), word(/water|\bice\b|ජලය|நீர்/i)],
    rule:
      'Water is densest at 4 °C, not at 0 °C. Ice is LESS dense than liquid water because hydrogen bonds hold the molecules in an open hexagonal lattice, so ice floats.',
  },
  {
    id: 'group2-solubility',
    when: [word(/solubilit|soluble|දියවන|கரை/i), word(/group 2|group II|alkaline earth|Mg|Ca|Sr|Ba|sulph?ate|hydroxide/i)],
    rule:
      'Down group 2 the two trends go opposite ways: sulphates become LESS soluble (MgSO4 soluble, BaSO4 insoluble) ' +
      'while hydroxides become MORE soluble (Mg(OH)2 sparingly soluble, Ba(OH)2 soluble).',
  },
  {
    id: 'lithium-anomaly',
    when: [has(Li), word(/anomal|differ|unusual|diagonal|nitride|burn|carbonate|exception/i)],
    rule:
      'Lithium differs from the other group 1 metals because Li+ is very small with a high charge density, and resembles magnesium (diagonal relationship): ' +
      'Li burns in air to the normal oxide Li2O and also forms the nitride Li3N; Li2CO3 and LiNO3 decompose on heating like the Mg compounds ' +
      '(4LiNO3 → 2Li2O + 4NO2 + O2), whereas Na2CO3 does not decompose.',
  },
  {
    id: 'oxidation-number',
    when: [word(/oxidation (number|state)|ඔක්සිකරණ අංක|ஒட்சியேற்ற எண்/i), (t) => /peroxide|H2O2|Na2O2|OF2|hydride|NaH|CaH2|LiAlH4/i.test(t)],
    rule:
      'Oxidation-number exceptions: oxygen is −1 in peroxides (H2O2, Na2O2) and +2 in OF2; hydrogen is −1 in metal hydrides (NaH, CaH2). ' +
      'Otherwise oxygen is −2 and hydrogen is +1.',
  },
  {
    id: 'ohms-law',
    when: [word(/ohm'?s? law|ohmic|ඕම් නියම|ஓமின் விதி/i)],
    rule:
      "Ohm's law (V proportional to I) holds only when temperature and other physical conditions stay constant. " +
      'A metal wire heats up as current rises, so its resistance rises and the V–I graph curves; a filament lamp is the usual example. ' +
      'Diodes and thermistors are non-ohmic.',
  },
];

// The rules whose tests all pass on the question (and the question before it, for follow-ups).
export function matchExceptions(text) {
  const t = String(text ?? '');
  return exceptions.filter((entry) => entry.when.every((test) => test(t)));
}
