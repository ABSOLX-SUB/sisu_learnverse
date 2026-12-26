export { installationDrawing } from './installation-art.js';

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
