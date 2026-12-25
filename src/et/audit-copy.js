import { job } from './audit-state.js';
export function auditCopy(t) {
  const tr = (v) => t(...v.split(' / '));
  const q = (i) => {
    const a = job.actions[i];
    return { prompt: tr(a.prompt), options: a.options?.map(tr), why: tr(a.reason) };
  };
  return {
    spill: {
      ...q(1),
      name: t('Spill near outlet', 'කෙවෙනිය අසල දියරය'),
      zone: t('Power strip', 'කෙවෙනි පුවරුව'),
      detail: t(
        'Liquid has spread beside the sockets. Keep everyone clear and tell the teacher immediately.',
        'කෙවෙනි අසල දියරයක් පැතිරී ඇත. සියලු දෙනා ඈත් කර වහාම ගුරුවරයාට දන්වන්න.',
      ),
      change: t(
        'Area restricted for a qualified electrical assessment.',
        'සුදුසුකම් ලත් අයෙකු විදුලි පරීක්ෂාව කරන තෙක් ප්‍රදේශයට ඇතුළු වීම සීමා කර ඇත.',
      ),
    },
    guard: {
      ...q(2),
      name: t('Missing guard', 'ආවරණය නැත'),
      zone: t('Spindle', 'දඟර කඳ'),
      detail: t(
        'The chuck and bit are exposed. The press must stay out of use.',
        'චක් එක හා විදුම් කටුව නිරාවරණය වී ඇත. යන්ත්‍රය භාවිත නොකරන්න.',
      ),
      change: t(
        'A guard is shown for review. The press remains on hold.',
        'පරීක්ෂාව සඳහා ආවරණයක් පෙන්වයි. යන්ත්‍රය තවම භාවිතයට ගත නොහැක.',
      ),
    },
    stock: {
      name: t('Loose workpiece', 'ලිහිල් වැඩ කොටස'),
      zone: t('Drill table', 'විදුම් මේසය'),
      detail: t(
        'The brass plate rests on the table with nothing holding it in place.',
        'පිත්තල තහඩුව මේසය මත සවි නොකර තබා ඇත.',
      ),
      prompt: t(
        'What should the report request for the loose plate?',
        'ලිහිල් තහඩුව සඳහා වාර්තාවෙන් ඉල්ලා සිටිය යුත්තේ කුමක්ද?',
      ),
      options: [
        t(
          'Staff to verify suitable workholding',
          'සුදුසු සවි කිරීමක් කාර්ය මණ්ඩලය ලවා පරීක්ෂා කරවන්න',
        ),
        t('Rely on the weight of the plate', 'තහඩුවේ බර මත රඳා සිටින්න'),
        t('Hold it by hand', 'අතින් අල්ලා ගන්න'),
      ],
      why: t(
        'A loose plate can spin if the bit catches. Keep the press off and ask the supervisor to check the workholding.',
        'විදුම් කටුවට හසු වුණොත් තහඩුව කැරකෙන්න පුළුවන්. යන්ත්‍රය නවතා තබා සවි කිරීම පරීක්ෂා කරන ලෙස අධීක්ෂකයාට දන්වන්න.',
      ),
      change: t(
        'Two hold-downs illustrate workholding for staff review.',
        'කාර්ය මණ්ඩලයේ පරීක්ෂාවට සවි කිරීම් දෙකක් පෙන්වයි.',
      ),
    },
    cable: {
      name: t('Trailing cable', 'මාර්ගය හරහා කේබලය'),
      zone: t('Walkway', 'ගමන් මඟ'),
      detail: t(
        'The orange lead loops across the marked walking route.',
        'තැඹිලි පැහැති කේබලය සලකුණු කළ ගමන් මඟ හරහා ඇත.',
      ),
      prompt: t(
        'Which action addresses the trip hazard?',
        'පැටලී වැටීමේ අවදානම අඩු කිරීමට කළ යුත්තේ කුමක්ද?',
      ),
      options: [
        t('Request a clear route and cable storage', 'ගමන් මඟ නිදහස් කර කේබලය ගබඩා කිරීමට ඉල්ලන්න'),
        t('Ask everyone to step over it', 'කේබලය උඩින් පනින්න කියන්න'),
        t('Leave the loop in the walkway', 'කේබලය එලෙසම තබන්න'),
      ],
      why: t(
        'Someone could catch a foot in the loop. Ask staff to keep the lead out of the walking route.',
        'කේබලයේ පය පැටලිය හැකියි. එය ගමන් මඟෙන් ඉවත් කර තබන ලෙස කාර්ය මණ්ඩලයට කියන්න.',
      ),
      change: t('The cable is stored clear of foot traffic.', 'කේබලය ගමන් මඟෙන් ඉවත ගබඩා කර ඇත.'),
    },
    review: q(3),
    scan: q(0),
    owners: [t('Teacher', 'ගුරුවරයා'), t('Workshop lead', 'වැඩපොළ භාර නිලධාරියා')],
    notice: t(
      'Simulation only. Equipment stays off pending qualified review.',
      'ආදර්ශයක් පමණි. සුදුසුකම් ලත් අයෙකු පරීක්ෂා කරන තෙක් යන්ත්‍රය නවතා තබන්න.',
    ),
  };
}
