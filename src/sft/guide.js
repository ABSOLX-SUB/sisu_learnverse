// Unit titles and first pages from the two contents pages of the supplied guide.
export const index = [
  [4, 'Area and volume', 'වර්ගඵලය හා පරිමාව'],
  [7, 'Measurement', 'මිනුම් ඒකක හා උපකරණ'],
  [10, 'Pythagoras', 'පයිතගරස් සම්බන්ධය'],
  [11, 'Living systems', 'ජීවීන් හා තාක්ෂණය'],
  [18, 'Forces and equilibrium', 'බලය හා සමතුලිතතාව'],
  [23, 'Work, energy and power', 'කාර්යය, ශක්තිය හා ජවය'],
  [24, 'Trigonometry', 'ත්‍රිකෝණමිතිය'],
  [27, 'Rotation', 'භ්‍රමණ චලිතය'],
  [29, 'Electricity and magnetism', 'විදුලිය හා චුම්බකත්වය'],
  [34, 'Thermal physics', 'තාපය'],
  [37, 'Thermochemistry', 'තාප රසායනය'],
  [39, 'Reaction kinetics', 'චාලක රසායනය'],
  [41, 'Organic compounds and biomolecules', 'කාබනික සංයෝග හා ජෛව අණු'],
  [46, 'Polymers', 'බහුඅවයවික'],
  [48, 'Mechanical properties of matter', 'පදාර්ථයේ යාන්ත්‍රික ගුණ'],
  [50, 'Fluids', 'නිශ්චල හා චලිත තරල'],
  [54, 'Chemical industry in Sri Lanka', 'ශ්‍රී ලංකාවේ රසායනික කර්මාන්ත'],
  [58, 'Natural products', 'ස්වාභාවික නිෂ්පාදන'],
  [61, 'Coordinates and graphs', 'ඛණ්ඩාංක ජ්‍යාමිතිය හා ප්‍රස්තාර'],
  [65, 'Descriptive statistics', 'විස්තරාත්මක සංඛ්‍යානය'],
  [68, 'Computer hardware', 'පරිගණක දෘඩාංග'],
  [69, 'Operating systems', 'මෙහෙයුම් පද්ධති'],
  [71, 'Applications', 'යෙදුම් මෘදුකාංග'],
  [75, 'Internet and communication', 'අන්තර්ජාලය හා සන්නිවේදනය'],
  [77, 'Environment and technology', 'පරිසරය හා තාක්ෂණය'],
].map(([first, en, si], i, all) => ({
  first,
  last: (all[i + 1]?.[0] ?? 83) - 1,
  en,
  si,
  grade: i < 13 ? 12 : 13,
  unit: i + 1,
}));
export const pad = (i) => String(i).padStart(2, '0');
export function contents(t, entries = index, intro) {
  return (
    '<p>' +
    (intro ??
      t(
        'SFT Theory & Practice · All 25 units are playable. Find the guide pages for each of the 79 lessons below.',
        'SFT Theory & Practice · ඒකක 25 ටම ක්‍රියාකාරකම් ඇත. පාඩම් 79 ට අදාළ පොතේ පිටු අංක පහත දැක්වේ.',
      )) +
    '</p><div class="sfIndex">' +
    [12, 13]
      .map(
        (g) =>
          '<section><h3>' +
          t('Grade ' + g, g + ' ශ්‍රේණිය') +
          '</h3>' +
          entries
            .filter((x) => x.grade === g)
            .map(
              (x) =>
                '<div><small>' +
                pad(x.unit) +
                '</small>' +
                t(x.en, x.si) +
                '<b>' +
                x.first +
                (x.first === x.last ? '' : '–' + x.last) +
                '</b></div>',
            )
            .join('') +
          '</section>',
      )
      .join('') +
    '</div>'
  );
}
