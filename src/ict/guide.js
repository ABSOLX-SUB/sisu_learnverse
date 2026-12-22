// Local A/L ICT, Grade 12 teacher guide, printed pp. 1–6, and Sinhala reference notes 1.1–1.7.
export const ictUnits = [
  {
    unit: 1,
    grade: 12,
    first: 1,
    last: 6,
    en: 'Foundations of ICT',
    si: 'තොරතුරු හා සන්නිවේදන තාක්ෂණයේ මූලික සංකල්ප',
    stations: [
      ['gateCounts', 1, 'Turn counts into information~ගණන්වලින් තොරතුරු සකසමු'],
      ['noticeLink', 1, 'Send a timetable update~කාලසටහනේ වෙනසක් යවමු'],
      ['libraryFlow', 3, 'Trace a library loan~පොතක් නිකුත් කරන අයුරු බලමු'],
      ['deskParts', 3, 'Set up a computer station~පරිගණක මධ්‍යස්ථානය සකසමු'],
      ['scoreAudit', 4, 'Catch a scoring error~ලකුණු දෝෂයක් සොයමු'],
      ['gardenLink', 5, 'Read a smart garden~සුහුරු උයන නිරීක්ෂණය කරමු'],
      ['fairAccess', 6, 'Share results responsibly~වගකීමෙන් ප්‍රතිඵල බෙදමු'],
    ],
  },
];
export const ictCount = ictUnits.reduce((total, u) => total + u.stations.length, 0);
