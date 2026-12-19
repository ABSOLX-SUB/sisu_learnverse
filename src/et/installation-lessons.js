import { lights } from './installation-model.js';

export function installationLessons(t) {
  const view = (label, body, example) => ({
    label: t(...label),
    body: t(...body),
    example: t(...example),
  });
  return [
    {
      kind: 'rooms',
      title: t('Two independent lights', 'වෙන වෙනම පාලනය කරන පහන් දෙකක්'),
      views: [
        view(
          ['A', 'A'],
          [
            'Each lamp has its own branch. Closing A completes the study path while the bedroom branch stays open.',
            'සෑම පහනකටම වෙනම ශාඛාවක් ඇත. A වැසූ විට පාඩම් කාමරයේ පථය සම්පූර්ණ වෙයි. අනෙක් පථය විවෘතව පවතී.',
          ],
          [
            'Read AB from left to right. 10 means only A is closed.',
            'AB වමේ සිට දකුණට කියවන්න. 10 නම් A පමණක් වසා ඇත.',
          ],
        ),
        view(
          ['A + B', 'A + B'],
          [
            'Both paths can be complete at once. In this model each lamp gets the same supply voltage.',
            'පථ දෙකම එකවර සම්පූර්ණ විය හැකියි. මෙහි පහන් දෙකටම එකම සැපයුම් වෝල්ටීයතාව ලැබේ.',
          ],
          [
            '11 lights both rooms. The outlet demand is counted separately.',
            '11 විට කාමර දෙකම ආලෝකවත් වේ. කෙවෙනියේ භාරය වෙනම ගණනය කෙරේ.',
          ],
        ),
        view(
          ['B', 'B'],
          [
            'Opening A stops current only in its own branch. B is still closed.',
            'A විවෘත කළ විට එහි ශාඛාවේ පමණක් ධාරාව නවතී. B තවමත් වසා ඇත.',
          ],
          [
            'At 01, the bedroom stays lit while the study goes dark.',
            '01 විට පාඩම් කාමරය අඳුරු වුවත් නිදන කාමරයේ පහන දැල්වේ.',
          ],
        ),
      ],
      quiz: [
        t('What does 00 do here?', 'මෙහි 00 විට සිදුවන්නේ කුමක්ද?'),
        t('Both paths are open. Both lights go out.', 'පථ දෙකම විවෘත නිසා පහන් දෙකම නිවේ.'),
      ],
    },
    {
      kind: 'stairs',
      title: t('One lamp, two routes', 'එක් පහනක් හා පථ දෙකක්'),
      views: [
        view(
          ['00', '00'],
          [
            'Each switch selects a route. Both ends select 0, so there is a continuous path to the lamp.',
            'ස්විච දෙකම 0 පථය තෝරා ඇති නිසා පහන වෙත අඛණ්ඩ පථයක් ඇත.',
          ],
          [
            'Here 0 is a route number. It can carry current.',
            'මෙහි 0 යනු පථ අංකයකි. එම පථයේ ධාරාව ගැලිය හැකියි.',
          ],
        ),
        view(
          ['10', '10'],
          [
            'A selects 1 and B selects 0. Neither route reaches both switches.',
            'A මගින් 1 ද B මගින් 0 ද තෝරා ඇත. කිසිදු පථයක් ස්විච දෙකම සම්බන්ධ නොකරයි.',
          ],
          ['Changing A downstairs turns the light off.', 'පහළ A මාරු කළ විට පහන නිවේ.'],
        ),
        view(
          ['11', '11'],
          [
            'Both switches now select 1. Switching either one again breaks the path.',
            'දැන් දෙකම 1 තෝරයි. ඉන් එකක් යළි මාරු කළ විට පථය බිඳී යයි.',
          ],
          ['At the landing, B can turn the light back on.', 'ඉහළ B මගින් පහන නැවත දැල්විය හැකියි.'],
        ),
      ],
      quiz: [
        t('Will 01 light the lamp?', '01 විට පහන දැල්වේද?'),
        t('No. The ends select different routes.', 'නැහැ. දෙකෙළවර තෝරා ඇති පථ වෙනස් වේ.'),
      ],
    },
    {
      kind: 'panel',
      title: t('Read the model panel', 'ආදර්ශ පුවරුව කියවමු'),
      views: [
        view(
          ['MCB', 'MCB'],
          [
            'The main isolator represents the common disconnect. Each miniature circuit breaker monitors overcurrent in one branch.',
            'ප්‍රධාන වෙන්කරණය පොදු විසන්ධි කිරීම නිරූපණය කරයි. එක් එක් කුඩා පරිපථ බිඳිනය එක් ශාඛාවක අධිධාරාවට ප්‍රතිචාර දක්වයි.',
          ],
          [
            'The schedule lists stairs as 02. Its tag should agree. This is a simulation only.',
            'ලැයිස්තුවේ පඩිපෙළ 02 යි. ලේබලය ඊට ගැළපිය යුතුයි. මෙය අනුකරණයක් පමණි.',
          ],
        ),
        view(
          ['RCD', 'RCD'],
          [
            'The residual current device compares outgoing and returning current. An imbalance is different from an overload.',
            'අවශේෂ ධාරා උපාංගය පිටතට යන හා ආපසු එන ධාරා සසඳයි. ධාරා අසමතුලිතතාවක් හා අධිභාරයක් වෙනස්ය.',
          ],
          [
            'The model shows an imbalance even when the branch current is small.',
            'ශාඛා ධාරාව කුඩා වුවත් ආදර්ශයේ අසමතුලිතතාවක් පෙන්විය හැකියි.',
          ],
        ),
      ],
      quiz: [
        t('What do N and PE identify?', 'N හා PE මගින් හඳුන්වන්නේ මොනවාද?'),
        t(
          'Neutral and protective earth. Read the labels in the simulator only.',
          'උදාසීන හා ආරක්ෂක භූ සම්බන්ධය. අනුකරණයේ ලේබල පමණක් කියවන්න.',
        ),
      ],
    },
    {
      kind: 'energy',
      title: t('Power and running time', 'ජවය හා භාවිත කාලය'),
      views: [
        view(
          ['20 W', '20 W'],
          [
            'Convert watts to kilowatts, then multiply by the hours of use. The result is energy in kWh.',
            'වොට් කිලෝවොට් බවට හරවා භාවිත පැය ගණනින් ගුණ කරන්න. ශක්තිය kWh වලින් ලැබේ.',
          ],
          [
            '20 W for 50 hours uses 0.020 × 50 = 1 kWh.',
            '20 W පහනක් පැය 50 ක් භාවිත කළ විට 0.020 × 50 = 1 kWh වැය වේ.',
          ],
        ),
        view(
          ['8 W LED', '8 W LED'],
          [
            'For a fair comparison, keep brightness and time the same. Subtract the second energy reading from the first.',
            'සාධාරණ සැසඳීමකට දීප්තිය හා කාලය සමානව තබන්න. පළමු ශක්ති අගයෙන් දෙවැන්න අඩු කරන්න.',
          ],
          [
            'An 8 W LED uses 0.4 kWh in 50 hours, saving 0.6 kWh.',
            '8 W LED පහනක් පැය 50 කදී 0.4 kWh භාවිත කර 0.6 kWh ඉතිරි කරයි.',
          ],
        ),
      ],
      quiz: [
        t('What if the hours double?', 'පැය ගණන දෙගුණ වුවහොත්?'),
        t('At constant power the energy doubles too.', 'ජවය නොවෙනස් නම් ශක්තියත් දෙගුණ වේ.'),
      ],
    },
  ];
}

// Conceptual paths, deliberately without physical terminals or wiring directions.
export function installationDrawing(kind, i, t) {
  const gold = '#ffca57',
    mint = '#63e1cb',
    steel = '#7693ac';
  const text = (x, y, s, c = 'white', size = 25) =>
    `<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${size}" font-weight="700">${s}</text>`;
  const box = (x, y, w, h, c) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="10"/>`;
  const path = (d, on = false) =>
    `<path d="${d}" stroke="${steel}" fill="none" stroke-width="7" stroke-linecap="round"/>` +
    (on ? `<path class="thFlow" d="${d}" stroke="${mint}" fill="none" stroke-width="6"/>` : '');
  const lamp = (x, y, on) =>
    `<g transform="translate(${x} ${y})"><circle r="52" fill="${on ? gold : steel}" opacity=".14"/><circle r="35" fill="${on ? gold : '#203850'}" stroke="${on ? gold : steel}" stroke-width="5"/><path d="M-24 -24 24 24M-24 24 24 -24" stroke="${on ? '#a75c10' : steel}" stroke-width="5"/></g>`;
  if (kind === 'energy')
    return (
      text(320, 71, 'kW × h = kWh', mint, 33) +
      [1, 0.4]
        .map(
          (n, j) =>
            text(159, 163 + j * 131, j ? '8 W × 50 h' : '20 W × 50 h') +
            text(484, 163 + j * 131, n + ' kWh', gold) +
            box(84, 187 + j * 131, 472, 24, '#28445d') +
            box(84, 187 + j * 131, 472 * n, 24, j === i ? gold : mint),
        )
        .join('')
    );
  if (kind === 'panel')
    return (
      text(320, 63, t('Model devices', 'ආදර්ශ උපාංග'), mint) +
      [t('Isolator', 'වෙන්කරණය'), 'RCD', 'MCB 01', 'MCB 02', 'MCB 03']
        .map((s, j) => {
          const x = [32, 184, 297, 405, 513][j],
            w = j === 0 ? 143 : 97;
          return (
            box(x, 106, w, 152, (i ? j === 1 : j >= 2) ? '#f3fcff' : '#afbdc7') +
            box(x + 13, 131, w - 26, 48, ['#c44f41', '#346da4', '#13786c', '#13786c', '#13786c'][j]) +
            text(x + w / 2, 228, s, '#163249', 19)
          );
        })
        .join('') +
      text(
        320,
        330,
        i
          ? t('RCD · current imbalance', 'RCD · ධාරා අසමතුලිතතාව')
          : t('MCB · overcurrent', 'MCB · අධිධාරාව'),
        gold,
      )
    );
  if (kind === 'rooms')
    return (
      path('M80 85V335M560 85V335M80 210H560') +
      '<circle cx="320" cy="210" r="31" fill="#17354c" stroke="#f4fbff" stroke-width="4"/><path d="M299 210q10-23 21 0t21 0" fill="none" stroke="#ffca57" stroke-width="4"/>' +
      '<g fill="#e3f4ff"><circle cx="80" cy="210" r="8"/><circle cx="560" cy="210" r="8"/></g>' +
      lights(28, [1, 3, 2][i])
        .map((on, j) => {
          const y = 85 + j * 250;
          return (
            path(`M80 ${y}H207l86 ${on ? 0 : -47}M293 ${y}H560`, on) +
            `<g fill="#e3f4ff"><circle cx="207" cy="${y}" r="7"/><circle cx="293" cy="${y}" r="7"/></g>` +
            lamp(428, y, on) +
            text(246, y + 54, j ? 'B' : 'A', mint) +
            text(429, y + (j ? -81 : 88), j ? t('Bedroom', 'නිදන කාමරය') : t('Study', 'පාඩම් කාමරය'))
          );
        })
        .join('')
    );
  const v = [0, 1, 3][i],
    on = lights(29, v)[0];
  return (
    [0, 1]
      .map(
        (j) => text(290, 93 + 221 * j, j, mint) + path(`M175 ${121 + j * 142}H399`, on && j === (v & 1)),
      )
      .join('') +
    path(`M45 192H96L175 ${v & 1 ? 263 : 121}M399 ${v & 2 ? 263 : 121}L478 192H555`, on) +
    lamp(558, 192, on) +
    text(96, 140, 'A') +
    text(478, 140, 'B') +
    text(320, 375, on ? t('Lamp on', 'පහන දැල්වේ') : t('Lamp off', 'පහන නිවේ'), gold)
  );
}
