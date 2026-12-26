import { lessonTools } from './lesson-tools.js';

// Grade 13 Sinhala practical guide, pp. 89–90 and 92–93.
// Distances on the lateral are measured from the tee. Flow rates are simulated.
export const lateral = { margin: 45, spacing: 90, count: 3, rate: 2 };
export const emitters = Array.from(
  { length: lateral.count },
  (_, i) => lateral.margin + i * lateral.spacing,
);
export const lengthCm = emitters.at(-1) + lateral.margin;
export const head = { suction: 4, delivery: 9 };
export const catchTest = { ml: 300, seconds: 30 };
export function pumpCourse(t) {
  const { lesson, mark, pick, set } = lessonTools(t);
  const flow = (step) => ({ ...step, replay: t('Replay water flow', 'ජල ප්‍රවාහය නැවත බලන්න') });
  const fit = (...args) => ({ ...mark(...args), animateAnswer: true });
  return {
    34: lesson(
      'Connect a centrifugal pump~කේන්ද්‍රාපසාරී ජල පොම්පය සම්බන්ධ කරමු',
      'Trace the water from the lower tank to the raised outlet. Fit the virtual pipes and compare the two vertical distances.~පහළ ටැංකියේ සිට ඉහළ පිටවුම දක්වා ජලය ගමන් කරන මඟ බලන්න. ආදර්ශ නළ සවි කර සිරස් දුර දෙක සසඳන්න.',
      [
        fit(
          'Source tank~ජල මූලාශ්‍රය',
          'The pump sits on a level base. Which fitting at the submerged end keeps water from draining back?~පොම්පය සමතලා පාදමක ඇත. ජලය ආපසු ගලා යාම වළක්වන්නට ජලයේ ගිලී ඇති නළ කෙළවරට සවි කරන්නේ කුමක්ද?',
          [
            'A · Elbow~A · වැලමිට සන්ධිය',
            'B · Foot valve~B · පාදස්ථ කපාටය',
            'C · Tee~C · ටී සන්ධිය',
          ],
          1,
          'The foot valve lets water enter the suction pipe and closes against reverse flow. An elbow only turns the pipe.~පාදස්ථ කපාටයෙන් ජලය චූෂණ නළයට ඇතුළු වේ. ආපසු ගලා යන විට එය වැසේ. වැලමිට සන්ධියෙන් වෙනස් වන්නේ නළයේ දිශාව පමණයි.',
        ),
        fit(
          'Pump connections~පොම්පයේ සම්බන්ධතා',
          'The suction pipe leads to the centre of the impeller. Select the port for the delivery pipe.~චූෂණ නළය ප්‍රේරකයේ මැදට සම්බන්ධයි. ජලය පිට කරන නළය සවි කළ යුතු ස්ථානය තෝරන්න.',
          ['A · Inlet~A · ඇතුළු වන මුව', 'B · Motor~B · මෝටරය', 'C · Upper outlet~C · ඉහළ පිටවුම'],
          2,
          'Water enters at the centre. The rotating impeller sends it out towards the casing and into the delivery pipe at C.~ජලය මැදින් ඇතුළු වේ. භ්‍රමණය වන ප්‍රේරකය ජලය පිටතට තල්ලු කරයි. එය ආවරණය දිගේ C හි පිටවුම් නළයට යයි.',
        ),
        {
          ...pick(
            'Prime the model~පොම්පයට ජලය පුරවමු',
            'Air fills this non-self-priming model. What should fill the casing and suction pipe before the simulation runs?~මෙම ආදර්ශ පොම්පයට ඉබේ ජලය පිරෙන්නේ නැත. අනුකරණය ඇරඹීමට පෙර ආවරණය හා චූෂණ නළය පිරවිය යුත්තේ කුමකින්ද?',
            ['More air~තවත් වාතයෙන්', 'Water~ජලයෙන්', 'Sand~වැලිවලින්'],
            1,
            'Priming replaces air with water so the impeller can move a continuous column of liquid.~මුලින් ජලය පිරවීමෙන් වාතය ඉවත් වේ. එවිට ප්‍රේරකයට අඛණ්ඩ ජල කඳක් ගෙන යා හැකියි.',
          ),
          animateAnswer: true,
        },
        flow(
          pick(
            'Follow the flow~ජල ප්‍රවාහය බලමු',
            'Follow the blue dots. Which part transfers energy from the shaft to the water?~නිල් තිත් ගමන් කරන මඟ බලන්න. දණ්ඩෙන් ජලයට ශක්තිය ලබා දෙන්නේ කුමන කොටසද?',
            [
              'Tank wall~ටැංකි බිත්තිය',
              'Foot valve~පාදස්ථ කපාටය',
              'Rotating impeller~භ්‍රමණය වන ප්‍රේරකය',
            ],
            2,
            'The motor turns the shaft and impeller. Its blades transfer energy to water, which flows through the raised outlet.~මෝටරය දණ්ඩ හා ප්‍රේරකය කරකවයි. ප්‍රේරක තලවලින් ජලයට ශක්තිය ලැබී ජලය ඉහළ පිටවුමෙන් ගලා යයි.',
          ),
        ),
        set(
          'Static head~ස්ථිතික හිස',
          'The source is 4 m below the pump and the outlet is 9 m above it. Set the vertical rise between them, ignoring friction.~ජල මට්ටම පොම්පයට පහළින් මීටර් 4 කි. පිටවුම පොම්පයට ඉහළින් මීටර් 9 කි. ඝර්ෂණය නොසලකා මුළු සිරස් උස සකසන්න.',
          0,
          20,
          1,
          0,
          'm',
          head.suction + head.delivery,
          'The pump lies between the two levels. Add suction and delivery heights to get 4 + 9 = 13 m. Horizontal pipe length does not add static head.~පොම්පය මට්ටම් දෙක අතර ඇත. චූෂණ හා විසර්ජන උස එකතු කළ විට 4 + 9 = 13 m යි. තිරස් නළ දිග ස්ථිතික හිසට එකතු නොවේ.',
        ),
      ],
      [0, 3, 4],
    ),
    35: lesson(
      'Lay a drip line~බිංදු ජලසම්පාදන නළය සකසමු',
      'Run a lateral past three seedlings. Read each position from the tee, then test the drippers with virtual water.~පැළ තුන අසලින් පාර්ශ්වික නළයක් යොදන්න. ටී සන්ධියේ සිට දුර මැන ආදර්ශ ජලයෙන් විමෝචක පරීක්ෂා කරන්න.',
      [
        fit(
          'Join the pipes~නළ සම්බන්ධ කරමු',
          'Choose the fitting that branches from a 16 mm main to a 12 mm lateral while keeping the main open.~මි.මී. 16 ප්‍රධාන නළය අවහිර නොකර මි.මී. 12 පාර්ශ්වික නළය සම්බන්ධ කරන උපාංගය තෝරන්න.',
          [
            'A · Reducing tee~A · විෂ්කම්භය අඩු කරන ටී සන්ධිය',
            'B · End cap~B · අන්ත වැස්ම',
            'C · Elbow~C · වැලමිට සන්ධිය',
          ],
          0,
          'The tee carries water along the main and feeds a smaller branch. The end cap closes a pipe.~ටී සන්ධියෙන් ප්‍රධාන නළය දිගේත් කුඩා ශාඛාවටත් ජලය යයි. අන්ත වැස්මෙන් නළය වසා දමයි.',
        ),
        set(
          'First dripper~පළමු විමෝචකය',
          'Plants are 90 cm apart. Place the first dripper half that distance from the tee.~පැළ අතර දුර සෙ.මී. 90 කි. එම දුරෙන් අඩක් ටී සන්ධියේ සිට මැන පළමු විමෝචකය සවි කරන්න.',
          0,
          90,
          5,
          0,
          'cm',
          emitters[0],
          'The first plant is 90 ÷ 2 = 45 cm from the tee. Align the outlet with its root zone.~ටී සන්ධියේ සිට පළමු පැළයට දුර 90 ÷ 2 = 45 cm යි. ජලය පිටවන තැන පැළයේ මුල් අසලට යොදන්න.',
        ),
        set(
          'Third dripper~තුන්වන විමෝචකය',
          'The first two drippers are at 45 cm and 135 cm. Place the third another 90 cm along the same scale.~පළමු විමෝචක දෙක සෙ.මී. 45 හා 135 ස්ථානවල ඇත. එකම පරිමාණයේ තවත් සෙ.මී. 90 ක් ඉදිරියෙන් තුන්වැන්න සවි කරන්න.',
          135,
          270,
          5,
          135,
          'cm',
          emitters[2],
          'From the tee the three positions are 45, 135 and 225 cm. Each gap is 90 cm.~ටී සන්ධියේ සිට ස්ථාන තුන සෙ.මී. 45, 135 හා 225 යි. සෑම පරතරයක්ම සෙ.මී. 90 කි.',
        ),
        set(
          'End cap~අන්ත වැස්ම',
          'Leave 45 cm beyond the last dripper at 225 cm. Slide the cap to the end of the lateral, measuring from the tee.~සෙ.මී. 225 දී ඇති අවසන් විමෝචකයෙන් පසු සෙ.මී. 45 ක් තබන්න. ටී සන්ධියේ සිට මැන අන්ත වැස්ම සවි කරන්න.',
          225,
          315,
          5,
          225,
          'cm',
          lengthCm,
          '225 + 45 = 270 cm. The closed end leaves the three drippers as the outlets on this branch.~225 + 45 = 270 cm යි. කෙළවර වැසූ විට මෙම ශාඛාවේ ජලය පිට වන්නේ විමෝචක තුනෙන් පමණයි.',
        ),
        flow(
          set(
            'Flow test~ප්‍රවාහ පරීක්ෂාව',
            'Each of the three drippers delivers 2 L/h. Set the combined flow for this line.~එක් විමෝචකයකින් පැයට ලීටර් 2 ක් ලැබේ. විමෝචක තුනේ මුළු ප්‍රවාහය සකසන්න.',
            0,
            12,
            1,
            0,
            'L/h',
            lateral.count * lateral.rate,
            'All three work together. Adding 2 + 2 + 2 gives 6 L/h for one line.~තුනම එකවර ක්‍රියා කරයි. 2 + 2 + 2 එකතු කළ විට මෙම නළයෙන් පැයට ලීටර් 6 ක් ලැබේ.',
          ),
        ),
      ],
      [0, 2, 4],
    ),
    37: lesson(
      'Test a knapsack sprayer~නැප්සැක් ඉසිනය පරීක්ෂා කරමු',
      'Build a virtual sprayer and trace clean water through the pump, hose and nozzle. The collection test uses sample readings.~ආදර්ශ ඉසිනය එකලස් කර පිරිසිදු ජලය පොම්පය, බටය හා තුණ්ඩය දිගේ යන හැටි බලන්න. එකතු වන ජලය මැනීමට ආදර්ශ පාඨාංක යොදා ගනිමු.',
      [
        fit(
          'Fit the piston~පිස්ටනය සවි කරමු',
          'Which part slides inside the pump cylinder as the handle moves?~මිට චලනය වන විට පොම්ප සිලින්ඩරය තුළ ඉහළ පහළ යන්නේ කුමන කොටසද?',
          ['A · Strainer~A · පෙරහන', 'B · Piston~B · පිස්ටනය', 'C · Tank lid~C · ටැංකි පියන'],
          1,
          'The piston moves inside the cylinder. The strainer traps particles and the lid closes the filling opening.~පිස්ටනය සිලින්ඩරය තුළ චලනය වෙයි. පෙරහනෙන් අංශු රඳවා ගන්නා අතර පියනෙන් පිරවුම් මුව වැසේ.',
        ),
        flow(
          pick(
            'Pump stroke~පොම්ප පහර',
            'Watch the piston rise and fall. What stops the water from flowing backwards through the pump?~පිස්ටනය ඉහළ පහළ යන හැටි බලන්න. පොම්පය හරහා ජලය ආපසු ගැලීම වළක්වන්නේ කුමක්ද?',
            [
              'One-way valves~එක් දිශාවකට පමණක් විවෘත වන කපාට',
              'Shoulder straps~උරහිස් පටි',
              'Tank lid~ටැංකි පියන',
            ],
            0,
            'The inlet valve admits water on the intake stroke. It closes as the piston pushes water through the outlet valve.~චූෂණ පහරේදී ඇතුළු වන කපාටයෙන් ජලය එයි. පිස්ටනය පිටවුම් කපාටය හරහා ජලය තල්ලු කරන විට ඇතුළු වන කපාටය වැසේ.',
          ),
        ),
        fit(
          'Finish the lance~ඉසින බටය සම්පූර්ණ කරමු',
          'The hose leads to the trigger and lance. Which part shapes the water into droplets at the tip?~නම්‍ය බටය පාලකය හා ඉසින බටයට සම්බන්ධයි. කෙළවරේදී ජලය බිඳිති බවට පත් කරන කොටස තෝරන්න.',
          ['A · Tank~A · ටැංකිය', 'B · Trigger~B · පාලකය', 'C · Nozzle~C · තුණ්ඩය'],
          2,
          'The trigger controls flow. The nozzle at the end of the lance forms the spray pattern.~පාලකයෙන් ජල ප්‍රවාහය පාලනය කරයි. ඉසින බටයේ කෙළවර ඇති තුණ්ඩයෙන් ඉසින රටාව සැකසේ.',
        ),
        flow(
          pick(
            'Test with water~ජලයෙන් පරීක්ෂා කරමු',
            'The trigger is open. Which observation shows a working model with sealed hose joints?~පාලකය විවෘතයි. බටයේ සන්ධි හොඳින් මුද්‍රා වී ඇති බව පෙන්වන නිරීක්ෂණය කුමක්ද?',
            [
              'Water leaking at the handle~මිට අසලින් ජලය කාන්දු වීම',
              'Spray only at the nozzle~තුණ්ඩයෙන් පමණක් ජලය ඉසීම',
              'No water at the tip~කෙළවරින් ජලය නොපැමිණීම',
            ],
            1,
            'Drops leave the nozzle while the hose joints stay dry. A leak would divert some of the water before it reaches the tip.~බටයේ සන්ධි වියළිව තිබියදී තුණ්ඩයෙන් බිඳිති පිටවේ. කාන්දුවක් තිබුණොත් ජලයෙන් කොටසක් තුණ්ඩයට පෙර පිටවේ.',
          ),
        ),
        set(
          'Collection test~ජලය එකතු කර මනිමු',
          'The model collects 300 mL of water in 30 seconds. At the same steady rate, how much would it collect in one minute?~ආදර්ශයට තත්පර 30 කදී ජලය මි.ලී. 300 ක් එකතු වේ. එම ඒකාකාර වේගයෙන් මිනිත්තුවකදී ලැබෙන පරිමාව කීයද?',
          0,
          900,
          50,
          0,
          'mL',
          (catchTest.ml * 60) / catchTest.seconds,
          'A minute contains two 30-second intervals. The one-minute volume is 2 × 300 = 600 mL.~මිනිත්තුවක තත්පර 30 ක කාල කොටස් දෙකක් ඇත. මිනිත්තුවක පරිමාව 2 × 300 = 600 mL යි.',
        ),
      ],
      [1, 3, 4],
    ),
  };
}
