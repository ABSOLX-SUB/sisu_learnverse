// Agricultural Science Theory & Practice, contents on pp. 2–3.
export const agIndex = [
  [4, 'Agriculture and Sri Lanka’s development', 'කෘෂිකර්මය හා ශ්‍රී ලංකාවේ සංවර්ධනය'],
  [9, 'Climate and crops', 'දේශගුණය හා බෝග වගාව'],
  [13, 'Soil quality', 'පාංශු ගුණාත්මකභාවය'],
  [20, 'Plant nutrition', 'පෝෂක කළමනාකරණය'],
  [24, 'Crop establishment', 'බෝග සංස්ථාපනය'],
  [28, 'Irrigation and drainage', 'ජල සම්පාදනය හා ජලවහනය'],
  [32, 'Plant physiology', 'ශාක කායික විද්‍යාව'],
  [36, 'Plant propagation', 'ශාක ප්‍රචාරණය'],
  [43, 'Breeding and genetic resources', 'අභිජනනය හා ජාන සම්පත්'],
  [45, 'Protected cultivation', 'ආරක්ෂිත ගෘහවල වගාව'],
  [46, 'Soilless culture', 'නිර්පාංශු වගාව'],
  [48, 'Crop protection', 'පළිබෝධ කළමනාකරණය'],
  [55, 'Food and nutrition', 'ආහාර හා පෝෂණය'],
  [58, 'Postharvest technology', 'පසු අස්වනු තාක්ෂණය'],
  [60, 'Livestock', 'ගොවිපොළ සත්ත්ව පාලනය'],
  [74, 'Farm economics', 'කෘෂි ආර්ථික විද්‍යාව'],
  [80, 'Sustainable agriculture', 'තිරසර කෘෂිකර්මය'],
  [82, 'Farm safety and health', 'ගොවිපොළ ආරක්ෂාව හා සෞඛ්‍යය'],
  [83, 'New challenges', 'කෘෂිකර්මයේ අභියෝග'],
].map(([first, en, si], i, all) => ({
  first,
  last: (all[i + 1]?.[0] ?? 86) - 1,
  en,
  si,
  grade: i < 11 ? 12 : 13,
  unit: i + 1,
}));
export const agUnits = agIndex.slice(0, 17);
export const agCount = agUnits.reduce((sum, u) => sum + u.last - u.first + 1, 0);
