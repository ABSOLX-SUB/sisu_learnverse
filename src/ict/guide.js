// Local A/L ICT, Grade 12 teacher guide, printed pp. 1–11, Sinhala reference notes and ICT Theory & Practice.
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
  {
    unit: 2,
    grade: 12,
    first: 12,
    last: 15,
    source: 'ICT Theory & Practice',
    en: 'Evolution of Computing Devices',
    si: 'පරිගණක උපකරණවල පරිණාමය',
    stations: [
      ['chipTrail', 12, 'From beads to microprocessors~පබළුවල සිට ක්ෂුද්‍ර සකසනය දක්වා'],
      ['ticketDesk', 13, 'Build a museum ticket desk~කෞතුකාගාරයට ටිකට් කවුළුවක් සකසමු'],
      ['cpuTrace', 14, 'Follow one CPU instruction~සකසනයේ එක් උපදෙසක් හඹා යමු'],
      ['memoryVault', 15, 'Rescue a file before power loss~විදුලිය බිඳ වැටීමට පෙර ගොනුව සුරකිමු'],
    ],
  },
  {
    unit: 3,
    grade: 12,
    first: 16,
    last: 20,
    source: 'ICT Theory & Practice',
    en: 'Data Representation',
    si: 'දත්ත නිරූපණය',
    stations: [
      ['radixDesk', 16, 'Convert a fractional reading~භාගයක් සහිත අගයක පාදය මාරු කරමු', '3.1'],
      ['signedByte', 17, 'Encode a negative temperature~ඍණ උෂ්ණත්වයක් කේතනය කරමු', '3.1'],
      ['badgeCodec', 18, 'Encode a digital badge~ඩිජිටල් ලාංඡනයක් කේතනය කරමු', '3.2'],
      ['byteALU', 19, 'Subtract and mask bits~අඩු කිරීම සහ බිටු ආවරණය', '3.3'],
      ['rasterSize', 20, 'Size an image for storage~රූපයක් ගබඩා කිරීමට අවශ්‍ය ඉඩ සොයමු', '3.1'],
    ],
  },
];
export const ictCount = ictUnits.reduce((total, u) => total + u.stations.length, 0);
