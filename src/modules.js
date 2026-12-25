// Modules of each local A/L subject, from the NIE syllabuses implemented in 2017.
// [name, periods] — periods are the teaching time the syllabus gives the module (0: not stated per topic).
const syllabus = {
  maths: [
    [
      'Combined Maths I (Pure)',
      [
        ['Real numbers', 0],
        ['Functions', 0],
        ['Angular measurement', 0],
        ['Rectangular Cartesian system and the straight line', 0],
        ['Circular functions', 0],
        ['Sine rule and cosine rule', 0],
        ['Polynomials', 0],
        ['Trigonometric identities', 0],
        ['Rational functions', 0],
        ['Index and logarithm laws', 0],
        ['Inequalities', 0],
        ['Trigonometric equations', 0],
        ['Quadratic functions and quadratic equations', 0],
        ['Inverse trigonometric functions', 0],
        ['Limits', 0],
        ['Derivatives', 0],
        ['Applications of derivatives', 0],
        ['The straight line', 0],
        ['Integration', 0],
        ['The circle', 0],
        ['Permutations and combinations', 0],
        ['Mathematical induction', 0],
        ['Series', 0],
        ['Binomial expansion', 0],
        ['Complex numbers', 0],
        ['Matrices', 0],
      ],
    ],
    [
      'Combined Maths II (Applied)',
      [
        ['Vectors', 0],
        ['Coplanar forces acting at a point', 0],
        ['Coplanar forces acting on a rigid body', 0],
        ['Equilibrium of three coplanar forces', 0],
        ['Friction', 0],
        ['Jointed rods', 0],
        ['Frameworks', 0],
        ['Centre of mass', 0],
        ['Motion in a straight line', 0],
        ['Projectiles', 0],
        ['Newton’s laws of motion', 0],
        ['Work, power and energy', 0],
        ['Impulse and collision', 0],
        ['Relative motion', 0],
        ['Circular motion', 0],
        ['Simple harmonic motion', 0],
        ['Probability', 0],
        ['Statistics', 0],
      ],
    ],
  ],
  physics: [
    [
      'Units',
      [
        ['Measurement', 30],
        ['Mechanics', 110],
        ['Oscillations and waves', 100],
        ['Thermal physics', 60],
        ['Gravitational field', 20],
        ['Electrostatic field', 60],
        ['Magnetic field', 40],
        ['Current electricity', 70],
        ['Electronics', 40],
        ['Mechanical properties of matter', 40],
        ['Matter and radiation', 30],
      ],
    ],
  ],
  chemistry: [
    [
      'Units',
      [
        ['Atomic structure', 35],
        ['Structure and bonding', 35],
        ['Chemical calculations', 37],
        ['Gaseous state of matter', 32],
        ['Energetics', 41],
        ['Chemistry of s, p and d block elements', 64],
        ['Basic concepts of organic chemistry', 17],
        ['Hydrocarbons and halohydrocarbons', 46],
        ['Oxygen-containing organic compounds', 46],
        ['Nitrogen-containing organic compounds', 14],
        ['Chemical kinetics', 41],
        ['Equilibrium', 94],
        ['Electrochemistry', 33],
        ['Industrial chemistry and environmental pollution', 65],
      ],
    ],
  ],
  biology: [
    [
      'Units',
      [
        ['Introduction to biology', 5],
        ['Chemical and cellular basis of life', 80],
        ['Evolution and diversity of organisms', 60],
        ['Plant form and function', 80],
        ['Animal form and function', 195],
        ['Genetics', 25],
        ['Molecular biology and recombinant DNA technology', 40],
        ['Environmental biology', 40],
        ['Microbiology', 50],
        ['Applied biology', 25],
      ],
    ],
  ],
  science: [
    [
      'Grade 12',
      [
        ['Area and volume: using limited space well', 17],
        ['Measuring units and measuring instruments', 12],
        ['The Pythagoras relationship', 6],
        ['Organisms with cellular organization in technology', 50],
        ['Force and its effects', 42],
        ['Work, energy and power', 14],
        ['Trigonometric ratios', 24],
        ['Rotational motion', 24],
        ['Electricity: appliances and circuits', 27],
        ['Heat', 23],
        ['Thermochemistry', 17],
        ['Rates of reaction (chemical kinetics)', 20],
        ['Organic compounds and biomolecules', 24],
      ],
    ],
    [
      'Grade 13',
      [
        ['Polymers in industry', 17],
        ['Mechanical properties of matter', 12],
        ['Fluids at rest and in motion', 26],
        ['Chemical industries in Sri Lanka', 35],
        ['Natural products and their extraction', 43],
        ['Linear and quadratic functions on the Cartesian plane', 22],
        ['Descriptive statistics', 45],
        ['Computer systems and devices', 4],
        ['Computer operating systems', 9],
        ['Application software', 36],
        ['Using the internet', 15],
        ['Technology and environmental balance', 36],
      ],
    ],
  ],
  engineering: [
    [
      'Grade 12',
      [
        ['Engineering technology for daily needs', 7],
        ['Engineering drawing', 40],
        ['A safe and healthy workplace', 10],
        ['Building construction', 49],
        ['Motion in machines and mechanisms', 36],
        ['Motor vehicle main parts and maintenance', 58],
        ['Using electric power', 46],
        ['Materials and manufacturing techniques', 36],
        ['Standard measurements and measuring instruments', 18],
      ],
    ],
    [
      'Grade 13',
      [
        ['Engineering standards and specifications', 10],
        ['Electric power generation, transmission and distribution', 44],
        ['Electronics', 74],
        ['Fluid machines', 39],
        ['Surveying and levelling', 52],
        ['Domestic water supply and waste management', 37],
        ['Bills of quantities and cost estimating', 26],
        ['Product and business development', 18],
      ],
    ],
  ],
  biosystems: [
    [
      'Grade 12',
      [
        ['Weather conditions for biological systems', 12],
        ['Soil in biological systems', 30],
        ['Surveying and levelling', 50],
        ['Water resources', 8],
        ['Water quality', 22],
        ['Commercial production of quality plants', 18],
        ['Aquaculture', 22],
        ['Animal production technology', 38],
        ['Quality food production', 65],
        ['Post-harvest techniques', 15],
        ['Controlled-environment crop production', 20],
      ],
    ],
    [
      'Grade 13',
      [
        ['Mechanization', 74],
        ['Timber and non-timber products', 26],
        ['Plantation and minor export crop products', 20],
        ['Process control and automation', 72],
        ['Occupational safety and health', 8],
        ['Horticulture', 40],
        ['Sustainable development of biological systems', 45],
        ['Enterprise and product development', 15],
      ],
    ],
  ],
  it: [
    [
      'Units',
      [
        ['Concept of ICT', 28],
        ['Introduction to the computer', 22],
        ['Data representation', 18],
        ['Fundamentals of digital circuits', 26],
        ['Computer operating systems', 22],
        ['Data communication and networking', 50],
        ['System analysis and design', 68],
        ['Database management', 50],
        ['Programming', 74],
        ['Web development', 60],
        ['Internet of Things', 15],
        ['ICT in business', 12],
        ['New trends and future directions of ICT', 12],
        ['Project', 30],
      ],
    ],
  ],
  agriculture: [
    [
      'Grade 12',
      [
        ['Agriculture and the development of Sri Lanka', 17],
        ['Climate factors and crop production', 16],
        ['Soil quality management', 39],
        ['Plant nutrient management', 27],
        ['Crop establishment', 24],
        ['Irrigation and drainage', 27],
        ['Plant physiology for high yield', 20],
        ['Plant propagation', 48],
        ['Plant breeding and genetic resources', 12],
        ['Controlled-environment cultivation', 8],
        ['Soilless culture', 12],
      ],
    ],
    [
      'Grade 13',
      [
        ['Pest management', 53],
        ['Food and nutrition for a healthy life', 24],
        ['Pre- and post-harvest techniques', 22],
        ['Animal husbandry', 69],
        ['Agricultural economics', 48],
        ['Sustainable agriculture', 19],
        ['Health problems and sustainable agriculture', 6],
        ['Challenges in agriculture', 9],
      ],
    ],
  ],
};

// Groups of numbered modules for a course, or null when it has no module list.
// Numbers run on through every group, so `lesson/<subject>/<number>` names one module.
export function modulesFor(subject) {
  const groups = subject?.syllabus === 'local' && subject.level === 'al' && syllabus[subject.source];
  if (!groups) return null;
  let number = 0;
  return groups.map(([name, list]) => ({
    name,
    modules: list.map(([title, periods]) => ({ number: ++number, title, periods })),
  }));
}

export function moduleOf(subject, number) {
  for (const group of modulesFor(subject) ?? [])
    for (const m of group.modules) if (m.number === number) return { ...m, group: group.name };
  return null;
}

export function moduleCount(subject) {
  return (modulesFor(subject) ?? []).reduce((n, g) => n + g.modules.length, 0);
}

// When the teacher can't plan a module, it still teaches it in these parts.
export const standardParts = [
  'Introduction and why this module matters',
  'Key definitions and basic ideas',
  'Main concepts explained step by step',
  'Worked examples',
  'Exam-style questions and common mistakes',
  'Summary and quick revision',
];
