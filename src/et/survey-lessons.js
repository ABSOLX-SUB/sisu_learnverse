import { surveyJobs } from './survey.js';

export function surveyLessons(t) {
  const view = (id, s, v, label, example, body) => {
    const j = surveyJobs.find((item) => item.id === id);
    return {
      pose: [id, s, [], v],
      label: t(...label),
      body: body ? t(...body) : t(j.why, j.theorySi),
      example: example ? t(...example) : t(...j.example.split(' / ')),
    };
  };
  return [
    {
      kind: 'fieldSketch',
      title: t('From sketch to plan', 'දළ සටහනේ සිට සැලැස්මට'),
      views: [
        view(58, 1, 0, ['Sketch', 'දළ සටහන']),
        view(
          59,
          0,
          7,
          ['Oblique', 'ඇල දුර'],
          [
            'At 7 m along AB, the tape runs diagonally to T. Slide the foot along AB to shorten it.',
            'AB දිගේ 7 m දී ටේප් පටිය T වෙත ඇලව පිහිටයි. දුර අඩු කිරීමට ලම්බ පාදය AB දිගේ ගෙන යන්න.',
          ],
        ),
        view(
          59,
          0,
          12,
          ['Perpendicular', 'ලම්බය'],
          [
            'At the perpendicular, the tape reads 3 m. Moving either way increases the distance.',
            'ලම්බයෙහි ටේප් පටියේ දුර 3 m යි. දෙපසටම ගෙන ගිය විට දුර වැඩි වේ.',
          ],
        ),
        view(62, 2, 0, ['Triangles', 'ත්‍රිකෝණ']),
      ],
      quiz: [
        t('How does a 1 ∶ 200 scale work?', '1 ∶ 200 පරිමාණය භාවිත කරන්නේ කෙසේද?'),
        t(
          'One millimetre on paper means 200 mm on site. Convert metres to mm before dividing.',
          'කඩදාසියේ 1 mm භූමියේ 200 mm යි. බෙදීමට පෙර මීටර මිලිමීටරවලට හරවන්න.',
        ),
      ],
    },
    {
      kind: 'triangle',
      title: t('Measure beyond your reach', 'ළඟා විය නොහැකි දුර මැනීම'),
      views: [
        view(60, 0, 35, ['Treetop', 'ගස මුදුන']),
        view(
          60,
          2,
          45,
          ['Closer', 'ළඟට'],
          [
            'Move closer and the angle increases. The tree is the same height, so the new distance and angle should give a similar estimate.',
            'ළඟට එන විට කෝණය වැඩි වේ. ගසේ උස වෙනස් නොවන නිසා නව දුර හා කෝණයෙන් ද සමාන අගයක් ලැබිය යුතුයි.',
          ],
        ),
        view(61, 1, 40, ['River', 'ගඟ']),
      ],
      quiz: [
        t('Which side does the tangent ratio give?', 'ටැංජන අනුපාතයෙන් සොයන්නේ කුමන පාදයද?'),
        t(
          'Multiply the adjacent side by the tangent to find the opposite side. Use the horizontal distance, in degree mode.',
          'බද්ධ පාදය ටැංජනයෙන් ගුණ කළ විට සම්මුඛ පාදය ලැබේ. තිරස් දුර හා අංශක භාවිත කරන්න.',
        ),
      ],
    },
    {
      kind: 'level',
      title: t('Read a level book', 'මට්ටම් පොත කියවීම'),
      views: [
        view(63, 0, 0, ['Benchmark', 'මූලික ලක්ෂ්‍යය']),
        view(
          63,
          1,
          1.68,
          ['Staff', 'යෂ්ටිය'],
          [
            'Count the 10 mm divisions from the lower labelled metre reading to the horizontal crosshair.',
            'පහළින් නම් කළ අගයේ සිට තිරස් හරස් රේඛාවට 10 mm බෙදුම් ගණන් කරන්න.',
          ],
        ),
        view(
          63,
          3,
          0,
          ['Profile', 'දික්කඩ'],
          [
            'Plot distance along the route horizontally and level vertically. Here the line falls from the benchmark to P.',
            'මාර්ගය දිගේ දුර තිරස්ව හා මට්ටම සිරස්ව අඳින්න. මෙහි මූලික ලක්ෂ්‍යයේ සිට P දක්වා බැස්මකි.',
          ],
        ),
        view(
          84,
          0,
          0,
          ['Change point', 'මාරු ලක්ෂ්‍යය'],
          [
            'Read a foresight on the change point before moving. Take a backsight on the same point after moving. Its level connects the two setups.',
            'උපකරණය මාරු කිරීමට පෙර මාරු ලක්ෂ්‍යයේ පෙර දර්ශනය ගන්න. මාරු කළ පසු එම ලක්ෂ්‍යයේම පසු දර්ශනය ගන්න. එහි මට්ටමෙන් සැකසුම් දෙක සම්බන්ධ වේ.',
          ],
        ),
      ],
      quiz: [
        t(
          'Does an arithmetic check prove the survey is correct?',
          'ගණිත පරීක්ෂාවෙන් මැනුම නිවැරදි බව තහවුරු වේද?',
        ),
        t(
          'No. Compare ΣBS − ΣFS with the level change, then compare the calculated last level with an independently known one.',
          'නැත. ΣBS − ΣFS අගය මට්ටම් වෙනස සමඟ සසඳන්න. පසුව ගණනය කළ අවසන් මට්ටම දන්නා මට්ටමක් සමඟ සසඳන්න.',
        ),
      ],
    },
    {
      kind: 'rays',
      title: t('One station, many rays', 'එක් ලක්ෂ්‍යයකින් කිරණ කිහිපයක්'),
      views: [
        view(64, 0, 0, ['Reference', 'යොමුව']),
        view(
          64,
          2,
          0,
          ['Sight B', 'B බලන්න'],
          [
            'The angle fixes the direction. The scaled length places B on that ray. Repeat for each corner, keeping O fixed.',
            'කෝණයෙන් දිශාව ලැබේ. පරිමාණ දිගින් එම කිරණ මත B පිහිටයි. O නොවෙනස්ව තබා අනෙක් කොන් සඳහාද මෙය කරන්න.',
          ],
        ),
        view(
          64,
          3,
          0,
          ['Return to A', 'යළි A වෙත'],
          [
            'Sight A again and compare the closing reading with the starting reading. Record even a small discrepancy.',
            'A වෙත යළි ඉලක්ක කර අවසන් පාඨාංකය මුල් අගය සමඟ සසඳන්න. කුඩා වෙනසක් වුවත් සටහන් කරන්න.',
          ],
        ),
      ],
      quiz: [
        t('Why keep one zero direction?', 'එකම ශුන්‍ය දිශාව තබාගන්නේ ඇයි?'),
        t(
          'All rays then share a reference, so you can plot their directions on one plan.',
          'එවිට සියලු කිරණ සඳහා පොදු යොමුවක් ඇති නිසා දිශා එකම සැලැස්මක ඇඳිය හැක.',
        ),
      ],
    },
  ];
}
