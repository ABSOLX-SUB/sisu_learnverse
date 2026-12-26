import { lessonTools } from './lesson-tools.js';

// Grade 13 practicals 07–09, guide pp. 94–97. Ideal meters and a fixed LED drop.
export const supply = 9,
  ledDrop = 2,
  limit = 750;
export const watering = (raw) => raw > limit;
const seriesDrop = supply - ledDrop;
const current = seriesDrop / 1; // V / kΩ = mA
const shunt = ledDrop / 10;
export const readings = {
  39: [
    [supply, current],
    [seriesDrop, current],
    [ledDrop, current],
  ],
  40: [
    [seriesDrop, current],
    [ledDrop, shunt],
    [ledDrop, Number((current - shunt).toFixed(1))],
  ],
};
export function smartCourse(t) {
  const { lesson, pick, mark, set } = lessonTools(t);
  const run = (q) => ({ ...q, replay: t('Replay current flow', 'ධාරා ගමන නැවත බලන්න') });
  const meter = (id) => ({
    label: t('Meter readings', 'මානයේ පාඨාංක'),
    prompt:
      id === 39
        ? t(
            'Test all six cells. A is the battery, B the 1 kΩ resistor and C the LED. Compare the three currents.',
            'කොටු හයම මනින්න. A බැටරියයි. B යනු 1 kΩ ප්‍රතිරෝධකයයි. C යනු LED එකයි. ධාරා තුන සසඳන්න.',
          )
        : t(
            'Measure both quantities for A (1 kΩ), B (10 kΩ) and C (LED). Compare A with the sum of the branch currents.',
            'A (1 kΩ), B (10 kΩ) සහ C (LED) සඳහා අගයන් දෙකම මනින්න. ශාඛා ධාරාවල එකතුව A හි ධාරාව සමඟ සසඳන්න.',
          ),
    tools: [t('Voltage (V)', 'වෝල්ටීයතාව (V)'), t('Current (mA)', 'ධාරාව (mA)')],
    rows: readings[id],
    answer: 6,
    why:
      id === 39
        ? t(
            'One path carries 7 mA throughout. The 7 V and 2 V drops add to the 9 V supply.',
            'එකම මාර්ගය පුරා ධාරාව 7 mA කි. 7 V හා 2 V එකතු කළ විට සැපයුමේ 9 V ලැබේ.',
          )
        : t(
            'B and C share 2 V. Their currents add to 0.2 + 6.8 = 7 mA, the current in A.',
            'B හා C දෙකෙහිම 2 V කි. එම ධාරාවල එකතුව 0.2 + 6.8 = 7 mA යි. එය A හි ධාරාවයි.',
          ),
  });
  return {
    39: lesson(
      'Series LED circuit~ශ්‍රේණිගත LED පරිපථය',
      'Trace the current from a 9 V battery through a 1 kΩ resistor and an LED. In this simulation the lit LED drops 2 V.~9 V බැටරියෙන් 1 kΩ ප්‍රතිරෝධකය හා LED එක හරහා ධාරාව ගමන් කරන මඟ බලන්න. මෙම ආකෘතියේ දැල්වෙන LED එකේ විභව බැස්ම 2 V කි.',
      [
        mark(
          'Current limiter~ධාරා සීමාව',
          'Select the component that limits current through the LED.~LED එක හරහා යන ධාරාව සීමා කරන උපාංගය තෝරන්න.',
          ['A · Battery~A · බැටරිය', 'B · Resistor~B · ප්‍රතිරෝධකය', 'C · LED~C · LED එක'],
          1,
          'The 1 kΩ resistor limits current. The battery supplies energy and the LED emits light.~1 kΩ ප්‍රතිරෝධකය ධාරාව සීමා කරයි. බැටරිය ශක්තිය සපයයි. LED එක ආලෝකය නිකුත් කරයි.',
        ),
        run(
          pick(
            'One path~එක මාර්ගයක්',
            'Follow the moving dots. How should the virtual ammeter connect to measure the current in this loop?~ගමන් කරන තිත් නිරීක්ෂණය කරන්න. ධාරාව මැනීමට ආදර්ශ ඇමීටරය සම්බන්ධ කළ යුත්තේ කෙසේද?',
            [
              'Across the LED~LED එකට සමාන්තරව',
              'Across the battery~බැටරියට සමාන්තරව',
              'In series in the loop~පරිපථයට ශ්‍රේණිගතව',
            ],
            2,
            'The same current passes through every part of this loop. An ammeter needs to be in that path. A voltmeter compares two points.~මෙම පරිපථයේ සෑම කොටසකින්ම එකම ධාරාවක් ගලා යයි. ඇමීටරය එම මාර්ගයේ තිබිය යුතුයි. වෝල්ට්මීටරය ලක්ෂ්‍ය දෙකක් අතර විභව වෙනස මනියි.',
          ),
        ),
        set(
          'Resistor voltage~ප්‍රතිරෝධකයේ වෝල්ටීයතාව',
          'The supply is 9 V and the LED uses 2 V. Set the voltage across the resistor.~සැපයුම 9 V යි. LED එකේ විභව බැස්ම 2 V යි. ප්‍රතිරෝධකය දෙපස වෝල්ටීයතාව සකසන්න.',
          0,
          9,
          1,
          0,
          'V',
          seriesDrop,
          'The two voltage drops add to the supply. Subtract the LED drop to get 9 − 2 = 7 V across the resistor.~විභව බැස්ම දෙක එකතු කළ විට සැපයුම් වෝල්ටීයතාව ලැබේ. ප්‍රතිරෝධකයට 9 − 2 = 7 V යි.',
        ),
        set(
          'Series current~ශ්‍රේණි ධාරාව',
          'A 1 kΩ resistor has 7 V across it. Predict the current in milliamps.~1 kΩ ප්‍රතිරෝධකය දෙපස 7 V කි. ධාරාව මිලිඇම්පියර්වලින් සකසන්න.',
          0,
          15,
          1,
          0,
          'mA',
          current,
          'Use the voltage across the resistor. I = 7 V ÷ 1,000 Ω = 0.007 A = 7 mA.~ප්‍රතිරෝධකයේ විභව බැස්ම යොදන්න. I = 7 V ÷ 1,000 Ω = 0.007 A = 7 mA.',
        ),
        meter(39),
        pick(
          'Check the readings~පාඨාංක සසඳමු',
          'Which measurement stays the same at A, B and C?~A, B හා C තුනේම සමාන මිනුම කුමක්ද?',
          ['Current~ධාරාව', 'Voltage~වෝල්ටීයතාව', 'Both~දෙකම'],
          0,
          'All three readings are 7 mA because there is no junction. The component voltages differ.~ශාඛා නැති නිසා ධාරාව ස්ථාන තුනේම 7 mA කි. උපාංග දෙපස වෝල්ටීයතා වෙනස්ය.',
        ),
      ],
      [0, 1, 3],
    ),
    40: lesson(
      'LED with parallel branches~සමාන්තර ශාඛා සහිත LED පරිපථය',
      'The 1 kΩ resistor feeds a junction. One branch contains a 10 kΩ resistor and the other a lit LED with a 2 V drop.~1 kΩ ප්‍රතිරෝධකයෙන් පසු ධාරාව බෙදේ. එක් ශාඛාවක 10 kΩ ප්‍රතිරෝධකයක් ඇත. අනෙක් ශාඛාවේ දැල්වෙන LED එකේ විභව බැස්ම 2 V කි.',
      [
        mark(
          'Shared terminals~පොදු අග්‍ර',
          'Which resistor connects between the same two junctions as the LED?~LED එක සම්බන්ධ වන සන්ධි දෙක අතරම ඇති ප්‍රතිරෝධකය තෝරන්න.',
          ['A · 1 kΩ~A · 1 kΩ', 'B · 10 kΩ~B · 10 kΩ', 'C · LED~C · LED එක'],
          1,
          'B and C share both junctions, so they are in parallel. Current passes through A before it divides.~B හා C එකම සන්ධි දෙකට සම්බන්ධ නිසා ඒවා සමාන්තරයි. ධාරාව බෙදීමට පෙර A හරහා ගලා යයි.',
        ),
        run(
          pick(
            'Junctions~සන්ධි',
            'The LED has 2 V across it. What voltage will the meter show across the parallel 10 kΩ resistor?~LED එක දෙපස 2 V කි. එයට සමාන්තර 10 kΩ ප්‍රතිරෝධකය දෙපස වෝල්ටීයතාව කීයද?',
            ['2 V~2 V', '7 V~7 V', '9 V~9 V'],
            0,
            'Both branches start and end at the same potentials. Each has a 2 V drop. The remaining 7 V is across A.~ශාඛා දෙකේම ආරම්භක හා අවසාන විභව සමානයි. ඒ නිසා දෙකෙහිම විභව බැස්ම 2 V කි. ඉතිරි 7 V ඇත්තේ A දෙපසයි.',
          ),
        ),
        set(
          'Branch B~B ශාඛාව',
          'Set the current through 10 kΩ when the voltage across it is 2 V.~10 kΩ ප්‍රතිරෝධකය දෙපස 2 V නම් එය හරහා ධාරාව සකසන්න.',
          0,
          1,
          0.1,
          0,
          'mA',
          shunt,
          '2 V ÷ 10,000 Ω = 0.0002 A. Multiply by 1,000 to obtain 0.2 mA.~2 V ÷ 10,000 Ω = 0.0002 A යි. මිලිඇම්පියර් ලබා ගැනීමට 1,000 න් ගුණ කළ විට 0.2 mA ලැබේ.',
        ),
        set(
          'LED branch C~LED ශාඛාව C',
          'The incoming current is 7 mA. Branch B takes 0.2 mA. Predict the LED current.~සන්ධියට 7 mA ලැබේ. B ශාඛාවෙන් 0.2 mA ගලා යයි. LED එකේ ධාරාව සකසන්න.',
          0,
          7,
          0.1,
          5,
          'mA',
          readings[40][2][1],
          'Current entering the junction equals current leaving it. The LED carries 7 − 0.2 = 6.8 mA.~සන්ධියට එන හා ඉන් පිටවන මුළු ධාරා සමානයි. LED එකෙන් 7 − 0.2 = 6.8 mA ගලා යයි.',
        ),
        meter(40),
        pick(
          'Check the readings~පාඨාංක සසඳමු',
          'Which relationship matches the measured currents?~මැනූ ධාරාවලට ගැළපෙන සම්බන්ධය කුමක්ද?',
          ['A = B − C~A = B − C', 'A = B + C~A = B + C', 'A = B = C~A = B = C'],
          1,
          'The incoming 7 mA divides between B and C. Adding 0.2 mA and 6.8 mA gives 7 mA again.~එන 7 mA ධාරාව B හා C අතර බෙදේ. 0.2 mA හා 6.8 mA එකතු කළ විට නැවත 7 mA ලැබේ.',
        ),
      ],
      [0, 1, 3],
    ),
    41: lesson(
      'Automatic irrigation~ස්වයංක්‍රීය ජලසම්පාදනය',
      'Use a virtual Arduino to read the soil sensor. An LED represents the watering command. The water animation shows what that command would do.~ආදර්ශ ආර්ඩුයිනෝ පුවරුවෙන් පසෙහි තෙතමන සංවේදකය කියවන්න. LED එක ජලය සපයන සංඥාව දක්වයි. එහි ප්‍රතිඵලය ජල බිඳිති මඟින් පෙන්වයි.',
      [
        mark(
          'Soil sensor~පාංශු සංවේදකය',
          'Select the part that senses moisture near the roots.~මුල් අසල තෙතමනය හඳුනා ගන්නා කොටස තෝරන්න.',
          ['A · Probe~A · සංවේදක තුඩ', 'B · Controller~B · පාලකය', 'C · Indicator~C · දර්ශකය'],
          0,
          'The probe in the soil supplies a changing signal. The Arduino reads it and controls the indicator.~පසේ ඇති සංවේදකයෙන් වෙනස් වන සංඥාවක් ලැබේ. ආර්ඩුයිනෝ පුවරුව එය කියවා දර්ශකය පාලනය කරයි.',
        ),
        pick(
          'Sensor input~සංවේදක ආදානය',
          'The program sets sensorPin = A5. Which connection carries the sensor signal into the controller?~වැඩසටහනේ sensorPin = A5 ලෙස ඇත. සංවේදක සංඥාව පාලකයට ගෙන යන සම්බන්ධය කුමක්ද?',
          ['GND~GND', 'D6~D6', 'A5~A5'],
          2,
          'A5 is the analogue input used by this program. GND is the reference and D6 is the output.~මෙම වැඩසටහනේ ප්‍රතිසම ආදානය A5 යි. GND යනු පොදු යොමුවයි. D6 ප්‍රතිදානයයි.',
        ),
        pick(
          'Output signal~ප්‍රතිදාන සංඥාව',
          'The code sets pinMode(6, OUTPUT). Which pin changes state to control the indicator?~කේතයේ pinMode(6, OUTPUT) ලෙස ඇත. දර්ශකය පාලනයට තත්ත්වය වෙනස් කරන පින් එක කුමක්ද?',
          ['A5~A5', 'D6~D6', 'GND~GND'],
          1,
          'The controller reads A5 and sets digital output D6 HIGH or LOW. The LED shows the result.~පාලකය A5 කියවා D6 ඩිජිටල් ප්‍රතිදානය HIGH හෝ LOW කරයි. LED එක එය දක්වයි.',
        ),
        {
          ...set(
            'Switching point~මාරු වන අගය',
            'The code tests whether the raw reading is greater than 750. Find the highest whole reading that keeps the LED off.~සංවේදකයේ අගය 750 ට වැඩිදැයි කේතයෙන් බලයි. LED එක නොදැල්වෙන වැඩිම පූර්ණ අගය සොයන්න.',
            730,
            770,
            1,
            740,
            '',
            limit,
            '750 equals the limit. It does not exceed it, so D6 stays LOW and watering remains off.~750 සීමාවට සමානයි. එය ඉක්මවන්නේ නැති නිසා D6 අගය LOW වී ජලය සැපයීම නවතී.',
          ),
          animateInput: true,
        },
        {
          ...set(
            'Watering test~ජල සැපයුම',
            'Move the sensor slider. Find the first whole reading that turns on the LED and the simulated water flow.~සංවේදක අගය වෙනස් කරන්න. LED එක දැල්වී ජලය ගලා යන පළමු පූර්ණ අගය සොයන්න.',
            730,
            770,
            1,
            750,
            '',
            limit + 1,
            '751 is one count above the limit. D6 goes HIGH. Move back to 750 to see the simulated flow stop.~751 සීමාවට වඩා එකකින් වැඩියි. D6 අගය HIGH වේ. 750 දී ජලය සැපයීම නවතී.',
          ),
          animateInput: true,
          animateAnswer: true,
        },
        {
          ...pick(
            'Moisture percentage~තෙතමන ප්‍රතිශතය',
            'A different controller uses moisture percentages. It waters only below 30%. Which reading starts watering?~වෙනත් පාලකයක් තෙතමන ප්‍රතිශතය 30% ට අඩු විට පමණක් ජලය සපයයි. ජලය සැපයීම අරඹන අගය කුමක්ද?',
            ['42%~42%', '30%~30%', '24%~24%'],
            2,
            '24% is below 30%. Exactly 30% does not qualify. This separate example uses a percentage, not the raw A5 reading.~24% යනු 30% ට අඩු අගයකි. 30% ම ප්‍රමාණවත් නැත. මෙම උදාහරණයට යොදා ගන්නේ ප්‍රතිශතයක් මිස A5 පාඨාංකය නොවේ.',
          ),
          animateAnswer: true,
        },
      ],
      [0, 3, 4],
    ),
  };
}
