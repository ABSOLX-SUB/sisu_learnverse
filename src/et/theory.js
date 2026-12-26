// A chapter has selectable views. Each view pairs an explanation with a concrete example.
export function foundations(auto, t) {
  const page = (kind, title, ...views) => ({ kind, title, views });
  const view = (label, body, example) => ({ label, body, example });
  return auto
    ? [
        page(
          'drive',
          t('How does a vehicle move?', 'වාහනයක් ගමන් කරන්නේ කෙසේද?'),
          view(
            t('Petrol', 'පෙට්‍රල්'),
            t(
              'Fuel burns inside the engine. Expanding gas pushes a piston down. A rod turns the crankshaft, and gears transmit that turning force to the driven wheels. The tyres push backwards on the road and the road pushes the vehicle forwards.',
              'එන්ජිම තුළ ඉන්ධන දහනයෙන් ප්‍රසාරණය වන වායුව පිස්ටනය පහළට තල්ලු කරයි. සබැඳුම් දණ්ඩ දඟර අක්ෂය කරකවයි. ගියර මඟින් එම ව්‍යාවර්තය රෝදවලට ලැබේ. ටයරය මාර්ගය පිටුපසට තල්ලු කරන විට මාර්ගයෙන් වාහනයට ඉදිරියට බලයක් ලැබේ.',
            ),
            t(
              'Think of cycling uphill. A low gear gives more turning force at the wheel for the same pedal effort, but you travel less distance per turn.',
              'බයිසිකලයකින් කන්දක් නගින විට අඩු ගියරයකදී එකම පාද බලයෙන් රෝදයට වැඩි ව්‍යාවර්තයක් ලැබේ. එහෙත් එක් පැඩල් වටයකින් ගමන් කරන දුර අඩුය.',
            ),
          ),
          view(
            t('Electric', 'විදුලි'),
            t(
              'In a battery electric vehicle (EV), a controller regulates the electrical power flowing from the battery to a motor. The motor turns a shaft. A reduction gear slows that rotation and increases wheel torque.',
              'බැටරි විදුලි වාහනයක (EV) පාලකයක් බැටරියෙන් මෝටරයට ලැබෙන විදුලි බලය පාලනය කරයි. මෝටරය අක්ෂයක් කරකවයි. වේග අඩු කිරීමේ ගියරය වේගය අඩු කර රෝදයට ලැබෙන ව්‍යාවර්තය වැඩි කරයි.',
            ),
            t(
              'An electric bus can pull away from a stop using its motor alone. Look for the battery under the floor. There is no fuel tank in this model.',
              'විදුලි බස් රථයකට මෝටරයෙන් පමණක් නැවතුමෙන් පිටත් විය හැකිය. බිම යට බැටරිය බලන්න. මෙම ආකෘතියේ ඉන්ධන ටැංකියක් නැත.',
            ),
          ),
          view(
            t('Hybrid', 'දෙමුහුන්'),
            t(
              'A hybrid combines a combustion engine with an electric motor. In the parallel hybrid shown here both can contribute torque to the same wheels. The controller decides when each source helps.',
              'දෙමුහුන් වාහනයක දහන එන්ජිමක් හා විදුලි මෝටරයක් ඇත. මෙහි දැක්වෙන සමාන්තර දෙමුහුන් පද්ධතියේ දෙකෙන්ම එකම රෝදවලට ව්‍යාවර්තය ලබා දිය හැකිය. ඒවා ක්‍රියා කරන අවස්ථා පාලකය තීරණය කරයි.',
            ),
            t(
              'On a hill, the motor can assist the engine. A conventional hybrid charges as it drives or slows down. A plug-in hybrid can also charge from an external supply.',
              'කන්දකදී මෝටරයට එන්ජිමට සහාය විය හැකිය. සාමාන්‍ය දෙමුහුන් රථයක බැටරිය ධාවනයේදී හෝ වේගය අඩු කරන විට ආරෝපණය වේ. ප්ලග් ඉන් දෙමුහුන් රථයක් බාහිර සැපයුමකින් ද ආරෝපණය කළ හැකිය.',
            ),
          ),
          view(
            t('Braking', 'තිරිංග'),
            t(
              'During regenerative braking, the moving wheels turn the motor as a generator. It resists rotation, slowing the vehicle while sending some energy back to the battery. Friction brakes can supply additional braking.',
              'පුනර්ජනන තිරිංග යෙදීමේදී රෝද මඟින් මෝටරය ජනකයක් ලෙස කරකවයි. එය භ්‍රමණයට විරුද්ධව ක්‍රියා කර වේගය අඩු කරන අතර ශක්තියෙන් කොටසක් නැවත බැටරියට යවයි. ඝර්ෂණ තිරිංග මඟින් අමතර තිරිංග බලය ලැබේ.',
            ),
            t(
              'Compare Electric and Braking. The wheels still turn forwards, but the energy arrows reverse. Heat losses mean the battery gets back only part of the energy.',
              'විදුලි හා තිරිංග දසුන් සසඳන්න. රෝද ඉදිරියට කැරකුණත් ශක්ති ඊතල ආපසු හැරේ. තාප හානි නිසා බැටරියට ලැබෙන්නේ ශක්තියෙන් කොටසකි.',
            ),
          ),
        ),
        page(
          'types',
          t('Types of vehicles', 'වාහන වර්ග'),
          view(
            t('Car', 'මෝටර් රථය'),
            t(
              'We can group vehicles by the job they do or by what powers them. A passenger car carries a small group of people. The same body shape could contain a petrol engine, an electric motor or both.',
              'වාහන ඒවායේ භාවිතය හෝ බල ප්‍රභවය අනුව වර්ග කළ හැකිය. මෝටර් රථයක් මගීන් සුළු පිරිසක් ගෙන යයි. එකම හැඩයේ රථයක පෙට්‍රල් එන්ජිමක්, විදුලි මෝටරයක් හෝ දෙකම තිබිය හැකිය.',
            ),
            t(
              '“Electric car” tells you two things. Car describes its purpose and electric describes its drive.',
              '“විදුලි මෝටර් රථය” යන්නෙන් වාහනයේ වර්ගයත් එයට බලය ලැබෙන ආකාරයත් දැනගත හැකිය.',
            ),
          ),
          view(
            t('Bus', 'බස් රථය'),
            t(
              'A bus carries many passengers. Its long cabin makes room for seats, doors and an aisle. A city bus repeatedly accelerates and slows between stops.',
              'බස් රථයක මගීන් විශාල පිරිසකට ආසන, දොරවල් හා ගමන් මඟක් සඳහා දිගු ඉඩක් ඇත. නගර බස් රථයක් නැවතුම් අතර නිතර වේගය වැඩි කර අඩු කරයි.',
            ),
            t(
              'Frequent stops give a hybrid or electric bus repeated chances to recover energy through braking.',
              'නිතර නතර කිරීම නිසා දෙමුහුන් හෝ විදුලි බස් රථයකට තිරිංග මඟින් ශක්තිය නැවත ලබාගැනීමට අවස්ථා රැසක් ලැබේ.',
            ),
          ),
          view(
            t('Truck', 'ලොරි රථය'),
            t(
              'A truck separates the driver’s cab from the space for goods. Extra axles can spread the load over more tyres. Heavy loads demand more force to achieve the same acceleration.',
              'ලොරි රථයක රියදුරු කුටිය හා භාණ්ඩ සඳහා ඉඩ වෙන්ව ඇත. අමතර අක්ෂ මඟින් භාරය වැඩි ටයර් ගණනකට බෙදිය හැකිය. වැඩි ස්කන්ධයකට එකම ත්වරණය ලබා දීමට වැඩි බලයක් අවශ්‍යය.',
            ),
            t(
              'If the total mass doubles, the net force needed for the same acceleration also doubles. Try comparing an empty truck with a loaded one.',
              'මුළු ස්කන්ධය දෙගුණ වූ විට එකම ත්වරණයට අවශ්‍ය සම්ප්‍රයුක්ත බලයත් දෙගුණ වේ. හිස් ලොරියක් හා බඩු පැටවූ ලොරියක් සසඳන්න.',
            ),
          ),
        ),
        page(
          'ignition',
          t('Petrol and diesel engines', 'පෙට්‍රල් හා ඩීසල් එන්ජින්'),
          view(
            t('Petrol', 'පෙට්‍රල්'),
            t(
              'In this spark-ignition engine the piston compresses a mixture of air and petrol vapour. A spark crosses the plug gap near the top of the stroke. The burning mixture raises the pressure above the piston.',
              'මෙම පුලිඟු ජ්වලන එන්ජිමේ පිස්ටනය වාතය හා පෙට්‍රල් වාෂ්ප මිශ්‍රණය සම්පීඩනය කරයි. ඉහළට ආසන්නයේදී පේනුවේ පරතරය හරහා පුලිඟුවක් පනී. දහනයෙන් පිස්ටනයට ඉහළ පීඩනය වැඩි වේ.',
            ),
            t(
              'The plug starts combustion. The fuel provides the energy that moves the piston.',
              'පේනුව දහනය අරඹයි. පිස්ටනය චලනය කිරීමට ශක්තිය ලබා දෙන්නේ ඉන්ධනයයි.',
            ),
          ),
          view(
            t('Diesel', 'ඩීසල්'),
            t(
              'A diesel engine compresses air until it becomes very hot. An injector sprays diesel into that hot air near the end of compression. The fuel ignites without a timed spark.',
              'ඩීසල් එන්ජිමේ වාතය සම්පීඩනයෙන් ඉතා උණුසුම් වේ. සම්පීඩනය අවසානයට ආසන්නයේ ඉන්ජෙක්ටරය ඊට ඩීසල් විදියි. නියමිත මොහොතක ඇති කරන පුලිඟුවකින් තොරව ඉන්ධනය දැල්වේ.',
            ),
            t(
              'Think of a bicycle pump warming as it compresses air. The cylinder uses a much greater compression to reach ignition conditions.',
              'බයිසිකල් පොම්පයක වාතය තද කරන විට එය උණුසුම් වන අයුරු සිතන්න. සිලින්ඩරයේ දී ජ්වලනයට අවශ්‍ය උෂ්ණත්වයට ළඟා වීමට ඊට වඩා වැඩි සම්පීඩනයක් යොදයි.',
            ),
          ),
        ),
        page(
          'cycle',
          t('How a piston turns a shaft', 'පිස්ටනයෙන් අක්ෂය කැරකෙන හැටි'),
          view(
            t('Intake', 'චූෂණය'),
            t(
              'The inlet valve opens. As the piston descends, the space above it grows and pressure falls. Air and fuel enter this petrol engine.',
              'ඇතුළු වීමේ කපාටය විවෘත වේ. පිස්ටනය පහළට යන විට එයට ඉහළ අවකාශය වැඩි වී පීඩනය අඩු වේ. මෙම පෙට්‍රල් එන්ජිමට වාතය හා ඉන්ධන ඇතුළු වේ.',
            ),
            t(
              'Pull back the plunger of an open syringe. Air enters as the space gets bigger.',
              'විවෘත සිරින්ජයක පිස්ටනය පිටුපසට අදින්නා සේ අවකාශය වැඩි වන විට වාතය ඇතුළු වේ.',
            ),
          ),
          view(
            t('Compression', 'සම්පීඩනය'),
            t(
              'Both valves close. The rotating crank pushes the connecting rod and piston up, squeezing the mixture into a smaller volume. Pressure and temperature rise.',
              'කපාට දෙකම වැසේ. කැරකෙන දඟර අක්ෂය සබැඳුම් දණ්ඩ හා පිස්ටනය ඉහළට ගෙන යයි. මිශ්‍රණය කුඩා පරිමාවකට තද වන විට පීඩනය හා උෂ්ණත්වය ඉහළ යයි.',
            ),
            t(
              'At 360° the piston is back at the top. One full turn has passed, but only half the cycle is complete.',
              '360° දී පිස්ටනය යළි ඉහළම ස්ථානයේ වේ. අක්ෂය වටයක් කැරකුණත් චක්‍රයෙන් අවසන් වී ඇත්තේ අඩකි.',
            ),
          ),
          view(
            t('Power', 'බලය'),
            t(
              'A spark near the top starts combustion. Expanding gases push the piston down. The piston pin lets the connecting rod tilt as it pushes the offset crank pin around the shaft.',
              'ඉහළම ස්ථානය අසල පුලිඟුවකින් දහනය ඇරඹේ. වායු ප්‍රසාරණය වී පිස්ටනය පහළට තල්ලු කරයි. පිස්ටන් ඇණය නිසා සබැඳුම් දණ්ඩ ඇල වී දඟර ඇණය අක්ෂය වටා කරකවයි.',
            ),
            t(
              'Watch the two pins. The top pin travels in a straight line and the lower pin traces a circle, like a bicycle pedal.',
              'ඇණ දෙක දෙස බලන්න. ඉහළ ඇණය සරල රේඛාවක ගමන් කරන අතර පහළ ඇණය බයිසිකල් පැඩලයක් මෙන් වෘත්තයක ගමන් කරයි.',
            ),
          ),
          view(
            t('Exhaust', 'පිටාරය'),
            t(
              'The exhaust valve opens. The rising piston pushes burnt gases out. Stored rotational energy and power from other cylinders help carry the crank through the strokes between power events.',
              'පිටාර කපාටය විවෘත වේ. ඉහළට යන පිස්ටනය දහනය වූ වායු පිට කරයි. ගබඩා වූ භ්‍රමණ ශක්තිය හා අනෙකුත් සිලින්ඩරවල බලය ඊළඟ බල පහර තෙක් අක්ෂය කරකවයි.',
            ),
            t(
              'Four strokes take two crankshaft revolutions. At 1,200 revolutions per minute, one cylinder completes 600 cycles per minute.',
              'පහර හතරට අක්ෂයේ වට දෙකක් ගත වේ. මිනිත්තුවකට වට 1,200 දී එක් සිලින්ඩරයක් මිනිත්තුවකට චක්‍ර 600ක් අවසන් කරයි.',
            ),
          ),
        ),
      ]
    : [
        page(
          'building',
          t('What holds a building up?', 'ගොඩනැගිල්ලක් දරා සිටින්නේ කෙසේද?'),
          view(
            t('Roof', 'වහලය'),
            t(
              'Start at the top of this simple frame. The roof supports its own weight and transfers load to the beams beneath it. A beam spans the gap between supports and bends slightly under load.',
              'මෙම සරල රාමුවේ වහලය එහි බර යට ඇති බාල්ක වෙත යවයි. ආධාරක දෙකක් අතර ඇති බාල්කයක් භාරය නිසා මඳක් නැමේ.',
            ),
            t(
              'Picture a ruler across two books. A weight at the centre makes the ruler bend while the books take the load.',
              'පොත් දෙකක් මත තැබූ අඩි රූලක් සිතන්න. මැද තැබූ බරින් රූල නැමෙන අතර භාරය පොත් දෙකට ලැබේ.',
            ),
          ),
          view(
            t('Columns', 'කණු'),
            t(
              'The ends of the beam pass the load to columns. In this simplified frame, gravity loads mainly compress the columns. In another building, load-bearing walls might carry the roof.',
              'බාල්කයේ කෙළවරවලින් භාරය කණුවලට ලැබේ. මෙහි ගුරුත්ව භාරයෙන් කණු ප්‍රධාන වශයෙන් සම්පීඩනය වේ. වෙනත් ගොඩනැගිල්ලක වහලයේ භාරය බිත්ති මඟින් දැරිය හැකිය.',
            ),
            t(
              'With a centred 10 kN load and two identical end supports, each takes 5 kN. Move the load towards one end and that support takes more.',
              'මැද පිහිටි 10 kN භාරයක් සමාන අග ආධාරක දෙකට 5 kN බැගින් බෙදේ. භාරය එක් අගයකට ළං කළොත් එම ආධාරකයට වැඩි භාරයක් ලැබේ.',
            ),
          ),
          view(
            t('Footings', 'අත්තිවාරම'),
            t(
              'A footing spreads a column’s load over an area of soil. Average pressure equals force divided by contact area. Follow the arrows from the roof down to the ground.',
              'අත්තිවාරම කණුවක භාරය පසේ යම් වර්ගඵලයක් පුරා බෙදා හරියි. සාමාන්‍ය පීඩනය සෙවීමට බලය ස්පර්ශ වර්ගඵලයෙන් බෙදන්න. වහලයේ සිට පොළොව දක්වා ඊතල බලන්න.',
            ),
            t(
              'On this model 5 kN over 1 m² gives 5 kPa. Spread the same force over 2 m² and the average pressure halves to 2.5 kPa.',
              'ආකෘතියේ 1 m² මත 5 kN බලය නිසා පීඩනය 5 kPa වේ. එම බලය 2 m² මත බෙදූ විට පීඩනය 2.5 kPa දක්වා අඩු වේ.',
            ),
          ),
        ),
        page(
          'tech',
          t('New construction technology', 'නව ඉදිකිරීම් තාක්ෂණය'),
          view(
            'BIM',
            t(
              'Building information modelling (BIM) connects the shapes of building parts to data about them. Teams can compare structural and service models before construction to find objects trying to occupy the same space.',
              'ගොඩනැගිලි තොරතුරු ආකෘතිකරණය (BIM) මඟින් කොටස්වල හැඩ හා ඒවායේ දත්ත එක් කරයි. ඉදිකිරීමට පෙර ව්‍යුහ හා සේවා ආකෘති සසඳා එකම ඉඩට යෙදෙන කොටස් හඳුනාගත හැකිය.',
            ),
            t(
              'Find the red circle. A pipe crosses a beam in the digital model. The team can review a different route before ordering parts.',
              'රතු රවුම බලන්න. ඩිජිටල් ආකෘතියේ නළය බාල්කය හරහා යයි. කොටස් ඇණවුම් කිරීමට පෙර කණ්ඩායමට වෙනත් මාර්ගයක් සලකා බැලිය හැකිය.',
            ),
          ),
          view(
            t('Modular', 'මොඩියුල'),
            t(
              'Modular construction assembles room-sized sections in a factory and brings them to the site. Factory work and site preparation can happen at the same time. The sections must match at their connections.',
              'මොඩියුල ක්‍රමයේ කාමර ප්‍රමාණයේ කොටස් කර්මාන්තශාලාවක සකසා වැඩබිමට ගෙන එයි. එම වැඩ හා බිම සකස් කිරීම එකවර කළ හැකිය. කොටස්වල සම්බන්ධක එකිනෙකට ගැළපිය යුතුය.',
            ),
            t(
              'A school can repeat one classroom module. Imagine joining two units. Do the floors line up and the door openings meet?',
              'පාසලකට එකම පන්ති කාමර මොඩියුලය නැවත භාවිත කළ හැකිය. ඒකක දෙකක් එක් කරන විට බිම් මට්ටම් හා දොර විවර ගැළපේදැයි සිතන්න.',
            ),
          ),
          view(
            t('3D printing', 'ත්‍රිමාණ මුද්‍රණය'),
            t(
              'A computer guides a nozzle along a digital path. It deposits a cement-based mix in layers. Each layer needs to hold its shape as the next one is placed.',
              'පරිගණකයක් ඩිජිටල් මාර්ගයක තුණ්ඩය ගෙන යයි. එයින් සිමෙන්ති මිශ්‍රණයක් ස්තර ලෙස තැන්පත් කරයි. ඊළඟ ස්තරය යොදන විට පෙර ස්තරය හැඩය රඳවා ගත යුතුය.',
            ),
            t(
              'A printer can follow a curved wall outline. The wall still needs a plan for openings, connections and any reinforcement.',
              'මුද්‍රකයට වක්‍ර බිත්තියක හැඩය අනුගමනය කළ හැකිය. විවර, සම්බන්ධක හා අවශ්‍ය වැරගැන්වීම් වෙනම සැලසුම් කළ යුතුය.',
            ),
          ),
        ),
      ];
}

export function check(kind, t) {
  switch (kind) {
    case 'drive':
      return [
        t(
          'Where does the energy go when an EV slows down?',
          'විදුලි රථයක වේගය අඩු වන විට ශක්තිය යන්නේ කොතැනටද?',
        ),
        t(
          'During regeneration, motion drives the generator and some energy returns to the battery. The rest can become heat in the brakes and other components.',
          'පුනර්ජනනයේදී චලනයෙන් ජනකය කරකවා ශක්තියෙන් කොටසක් නැවත බැටරියට යවයි. ඉතිරිය තිරිංග හා අනෙක් කොටස්වල තාපය විය හැකිය.',
        ),
      ];
    case 'types':
      return [
        t('Can two buses have different power sources?', 'බස් රථ දෙකකට වෙනස් බල ප්‍රභව තිබිය හැකිද?'),
        t(
          'Yes. One can use a diesel engine and the other a battery and motor. Both are passenger vehicles.',
          'ඔව්. එකකට ඩීසල් එන්ජිමක් ද අනෙකට බැටරියක් හා මෝටරයක් ද තිබිය හැකිය. දෙකම මගී වාහන වේ.',
        ),
      ];
    case 'ignition':
      return [
        t(
          'Why does the diesel model have an injector where the plug was?',
          'ඩීසල් ආකෘතියේ පේනුව තිබූ තැන ඉන්ජෙක්ටරයක් ඇත්තේ ඇයි?',
        ),
        t(
          'The air is already hot from compression. The injector delivers fuel into it at the right moment, so combustion can begin without a spark.',
          'සම්පීඩනයෙන් වාතය උණුසුම් වී ඇත. නිසි මොහොතේ ඉන්ජෙක්ටරය ඊට ඉන්ධන විදින නිසා පුලිඟුවක් නැතිව දහනය ඇරඹේ.',
        ),
      ];
    case 'cycle':
      return [
        t(
          'The piston moves down twice. Which stroke drives the crank?',
          'පිස්ටනය දෙවරක් පහළට යයි. අක්ෂයට බලය දෙන්නේ කුමන පහරේදී ද?',
        ),
        t(
          'On the power stroke, expanding gases push the piston. On intake, the crank pulls it down to draw in a fresh charge. Compare the valve positions at 90° and 450°.',
          'බල පහරේදී ප්‍රසාරණය වන වායුව පිස්ටනය තල්ලු කරයි. චූෂණයේදී දඟර අක්ෂය පිස්ටනය පහළට ඇද මිශ්‍රණය ඇතුළට ගනී. 90° හා 450° දී කපාටවල පිහිටීම සසඳන්න.',
        ),
      ];
    case 'building':
      return [
        t(
          'What happens to average ground pressure if the footing area doubles?',
          'අත්තිවාරමේ වර්ගඵලය දෙගුණ කළොත් පසේ සාමාන්‍ය පීඩනයට කුමක් වේද?',
        ),
        t(
          'With the same load it halves. Think about the difference between standing on soft ground in narrow heels and in flat shoes.',
          'එකම භාරයේදී පීඩනය අඩකින් අඩු වේ. මෘදු පසක සිහින් අඩි හා පැතලි අඩි සහිත පාවහන් පැළඳ සිටින අවස්ථා සසඳන්න.',
        ),
      ];
    case 'tech':
      return [
        t(
          'Which technology could help identify a pipe crossing a beam?',
          'බාල්කයක් හරහා යන නළයක් හඳුනා ගැනීමට උපකාරී වන තාක්ෂණය කුමක්ද?',
        ),
        t(
          'A BIM clash check compares the two shapes in the digital design. The engineer can review the conflict before construction starts.',
          'BIM ගැටුම් පරීක්ෂාවකදී ඩිජිටල් සැලසුමේ හැඩ දෙක සසඳයි. ඉදිකිරීම ඇරඹීමට පෙර ඉංජිනේරුවාට ගැටුම පරීක්ෂා කළ හැකිය.',
        ),
      ];
  }
}
