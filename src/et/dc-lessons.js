export { circuitDrawing } from './dc-art.js';
export function circuits(t) {
  const view = (label, body, example) => ({ label, body, example });
  return [
    {
      kind: 'motor',
      title: t('What makes a motor turn?', 'මෝටරය කැරකෙන්නේ ඇයි?'),
      quiz: [
        t(
          'Does changing the viewing side reverse torque?',
          'බලන පැත්ත මාරු කළ විට ව්‍යාවර්තය මාරු වේද?',
        ),
        t(
          'No. Keep looking at the same end of the shaft to compare directions.',
          'නැත. දිශා සැසඳීමට එකම අගින් බලන්න.',
        ),
      ],
      views: [
        view(
          t('Off', 'අක්‍රිය'),
          t(
            'Follow the wire from the positive terminal. The open switch leaves a gap, so no current flows through the motor.',
            'ධන අග්‍රයේ සිට රැහැන් මඟ බලන්න. ස්විචය විවෘත නිසා මෝටරය හරහා ධාරාව නොගලයි.',
          ),
          t(
            'A battery can supply a voltage even when the rotor is still. Select Forward to close the loop.',
            'භ්‍රමකය නිසල වුවත් බැටරිය දෙපස විභව අන්තරයක් පවතී. පුඩුව වැසීමට ඉදිරිය තෝරන්න.',
          ),
        ),
        view(
          t('Forward', 'ඉදිරිය'),
          t(
            'Current in the winding interacts with the permanent magnet’s field. The resulting torque turns the shaft. The moving dashes show conventional current.',
            'දඟරයේ ධාරාව සහ ස්ථිර චුම්බක ක්ෂේත්‍රය අතර අන්තර්ක්‍රියාවෙන් ඇති වන ව්‍යාවර්තය අක්ෂය කරකවයි. චලනය වන ඉරි සම්මත ධාරා දිශාව පෙන්වයි.',
          ),
          t(
            'With M1 positive, the yellow blade turns clockwise in this model.',
            'මෙම ආකෘතියේ M1 ධන විට කහ තලය දක්ෂිණාවර්තව කැරකෙයි.',
          ),
        ),
        view(
          t('Reverse', 'ආපසු'),
          t(
            'Compare the two running states. Swapping the supply terminals reverses the current. The magnetic field stays fixed, so the torque reverses.',
            'ධාවන අවස්ථා දෙක සසඳන්න. සැපයුම් අග්‍ර මාරු කළ විට ධාරාව ආපසු හැරේ. චුම්බක ක්ෂේත්‍රය නියත නිසා ව්‍යාවර්ත දිශාව මාරු වේ.',
          ),
          t(
            'M2 is now positive. In the practical, stop the rotor before selecting reverse.',
            'දැන් M2 ධනයි. පුහුණුවේදී දිශාව මාරු කිරීමට පෙර භ්‍රමකය නවතන්න.',
          ),
        ),
      ],
    },
    {
      kind: 'loop',
      title: t('Where does the voltage drop?', 'විභව බැස්ම සිදු වන්නේ කොතැනද?'),
      quiz: [
        t('Why do two equal resistors each drop 3 V?', 'සමාන ප්‍රතිරෝධක දෙකක 3 V බැගින් බසින්නේ ඇයි?'),
        t(
          'The same current passes through both. Equal resistances give equal drops, adding up to 6 V.',
          'දෙකෙන්ම එකම ධාරාව ගලයි. සමාන ප්‍රතිරෝධවල සමාන විභව බැස්මවල එකතුව 6 V යි.',
        ),
      ],
      views: [
        view(
          t('Normal', 'සාමාන්‍ය'),
          t(
            'Trace the single path through both resistors. Add their resistances and use I = V ÷ R to find the current.',
            'ප්‍රතිරෝධක දෙක හරහා එකම මාර්ගය බලන්න. ප්‍රතිරෝධ එකතු කර I = V ÷ R මඟින් ධාරාව සොයන්න.',
          ),
          t(
            '6 V ÷ 200 Ω = 30 mA. Each resistor drops 0.030 A × 100 Ω = 3 V.',
            '6 V ÷ 200 Ω = 30 mA. එක් එක් ප්‍රතිරෝධකයේ බැස්ම 0.030 A × 100 Ω = 3 V වේ.',
          ),
        ),
        view(
          t('Open', 'විවෘත'),
          t(
            'A break at R2 stops current in the entire loop. A good resistor can read zero volts when the current is zero.',
            'R2 බිඳුණු විට මුළු පුඩුවේම ධාරාව නවතී. ධාරාව ශුන්‍ය නම් හොඳ ප්‍රතිරෝධකයකත් වෝල්ටීයතාව ශුන්‍ය වේ.',
          ),
          t(
            'R1 drops 0 V. All 6 V appears across the break.',
            'R1 හි බැස්ම 0 V වේ. බිඳීම දෙපස 6 V ම පවතී.',
          ),
        ),
        view(
          t('Bypass', 'අතුරු මඟ'),
          t(
            'A conducting path bridges R2. Both ends of R2 have the same potential, so no current flows through that resistor.',
            'R2 දෙපස සන්නායක මඟකින් සම්බන්ධයි. දෙපස විභවය සමාන නිසා එම ප්‍රතිරෝධකය හරහා ධාරාව නොගලයි.',
          ),
          t(
            'R1 alone limits current. 6 V ÷ 100 Ω = 60 mA, twice the normal value.',
            'ධාරාව සීමා කරන්නේ R1 පමණයි. 6 V ÷ 100 Ω = 60 mA, සාමාන්‍ය අගය මෙන් දෙගුණයකි.',
          ),
        ),
      ],
    },
  ];
}
