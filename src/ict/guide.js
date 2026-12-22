// Local A/L ICT, Grade 12 teacher guide, printed pp. 1–11, and Sinhala reference notes 1.1–2.4.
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
];
export const ictCount = ictUnits.reduce((total, u) => total + u.stations.length, 0);
