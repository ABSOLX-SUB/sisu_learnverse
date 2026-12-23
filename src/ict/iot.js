import { ictUnits } from './guide.js';
import { workshopJobs, workshopTools } from './workshop-tools.js';

export const bank = {
  iotLamp: {
    check: [
      'The LED is on. A two-threshold controller turns off above 420. At exactly 420, what happens?~LED එක දැල්වී ඇත. 420 ඉක්මවූ විට නිවෙන ද්විත්ව සීමා පාලකයක 420 දී සිදුවන්නේ කුමක්ද?',
      'Stays on~දැල්වී පවතී',
      'Turns off~නිවේ',
      'Resets~යළි සැකසේ',
      '420 is inside the hold range. The first integer above it is 421.~420 දී පෙර තත්ත්වය පවතී. ඊට වැඩි පළමු පූර්ණ සංඛ්‍යාව 421 යි.',
    ],
    questions: [
      [
        'What converts the sensor voltage to a number?~සංවේදක වෝල්ටීයතාව සංඛ්‍යාවකට හරවන්නේ කුමක්ද?',
        'ADC',
        'LED',
        'TX',
        'An analogue-to-digital converter assigns a digital code to the input.~ප්‍රතිසම ආදානයට අංකිත කේතයක් ලබා දෙන්නේ ADC එකයි.',
      ],
      [
        'How many different codes can a 10-bit ADC produce?~බිටු 10 ක ADC එකකට වෙනස් කේත කීයක් සෑදිය හැකිද?',
        '1024',
        '1023',
        '10',
        'Two choices per bit give 2¹⁰ codes, numbered 0 through 1023.~බිටුවකට විකල්ප දෙක බැගින් කේත 2¹⁰ කි. අංක 0 සිට 1023 දක්වා වේ.',
      ],
      [
        'Which pin receives serial readings?~ශ්‍රේණිගත දත්ත ලබාගන්නා අග්‍රය කුමක්ද?',
        'RX',
        'TX',
        'GND',
        'RX receives data. TX transmits it.~RX දත්ත ලබා ගනී. TX දත්ත යවයි.',
      ],
      [
        'In this active-high model, what does the controller output to light the LED?~මෙම HIGH මට්ටමේදී දැල්වෙන LED එකට දිය යුතු ප්‍රතිදානය කුමක්ද?',
        'HIGH',
        'LOW',
        '399',
        '399 is a possible input reading. The output pin has two digital levels.~399 ආදාන කියවීමක් විය හැකියි. ප්‍රතිදාන අග්‍රයට ඇත්තේ අංකිත මට්ටම් දෙකකි.',
      ],
      [
        'Why check 399, 400 and 401?~399, 400 සහ 401 පරීක්ෂා කරන්නේ ඇයි?',
        'Test both sides and equality~දෙපස සහ සමාන අගය බැලීමට',
        'Reset the sensor~සංවේදකය යළි සැකසීමට',
        'Increase resolution~විභේදනය වැඩි කිරීමට',
        'At 400 a strict comparison and an inclusive one give different answers.~400 දී සමාන අගය ඇතුළත් කිරීම හෝ නොකිරීම අනුව පිළිතුර වෙනස් වේ.',
      ],
    ],
  },
  iotLink: {
    check: [
      'What should keep working when the school router is offline?~පාසලේ රවුටරය අක්‍රිය වුවත් දිගටම ක්‍රියා කළ යුත්තේ කුමක්ද?',
      'Local lamp control~දේශීය පහන් පාලනය',
      'Live remote updates~සජීවී දුරස්ථ යාවත්කාලීන',
      'Instant upload~ක්ෂණික උඩුගත කිරීම',
      'The light sensor and decision rule are on the device. Only delivery waits for the link.~සංවේදකය හා තීරණ නීතිය උපාංගය තුළ ඇත. ජාලය අවශ්‍ය දත්ත යැවීමටයි.',
    ],
    questions: [
      [
        'Which part measures the classroom light?~පන්ති කාමරයේ ආලෝකය මනින්නේ කුමක්ද?',
        'Sensor~සංවේදකය',
        'Router~රවුටරය',
        'Dashboard~දර්ශක පුවරුව',
        'The sensor responds to light. The dashboard displays reported readings.~සංවේදකය ආලෝකයට ප්‍රතිචාර දක්වයි. පුවරුව ලැබුණු කියවීම් පෙන්වයි.',
      ],
      [
        'A record arrives at 10:00 after sampling at 09:20. Where does it belong on the light graph?~09:20 දී මිනුමක් ගෙන 10:00 දී ලැබුණි. ප්‍රස්තාරයේ යෙදිය යුතු වේලාව කුමක්ද?',
        '09:20',
        '10:00',
        '10:20',
        'Plot by measurement time to preserve the original sequence.~නිවැරදි අනුපිළිවෙළ සඳහා මිනුම ගත් වේලාව යොදන්න.',
      ],
      [
        'Sampling starts at minute 5. How many records by minute 30 inclusive?~මිනිත්තු 5 සිට සෑම මිනිත්තු පහකටම දත්ත ගනී. මිනිත්තු 30 ද ඇතුළුව වාර්තා කීයද?',
        '6',
        '5',
        '7',
        'The samples are at minutes 5, 10, 15, 20, 25 and 30.~මිනිත්තු 5, 10, 15, 20, 25 හා 30 දී මිනුම් ගනී.',
      ],
      [
        'A queue holds eight records. Twelve arrive offline. How many more slots are needed?~පෝලිමට වාර්තා අටක් තැබිය හැකියි. ජාලය නැති විට දොළහක් ලැබුණි. තවත් ඉඩ කීයක් අවශ්‍යද?',
        '4',
        '8',
        '20',
        '12 − 8 leaves four readings without space.~12 − 8 අනුව කියවීම් හතරකට ඉඩ මදි වේ.',
      ],
      [
        'What helps distinguish simultaneous readings from two rooms?~කාමර දෙකක එකම වේලාවේ ගත් කියවීම් වෙන්කර හඳුනාගන්නේ කෙසේද?',
        'Device ID~උපාංග අංකය',
        'Same timestamp~එකම වේලාව',
        'LED colour~LED වර්ණය',
        'Include a device ID with the time and reading to identify the source.~මූලාශ්‍රය හඳුනා ගැනීමට වේලාව හා අගය සමඟ උපාංග අංකය යොදන්න.',
      ],
    ],
  },
};
export const jobs = workshopJobs(ictUnits[10], bank);
export function iotCourse(t) {
  const { lab, choice, dial, select } = workshopTools(jobs, t);
  return {
    iotLamp: lab(
      0,
      'In this model a darker room gives a lower reading. Follow the signal from the sensor to the controller and the LED. Try the Sensor lab to change the light yourself.~මෙහි කාමරය අඳුරු වන විට කියවීම අඩු වේ. සංවේදකයේ සිට පාලකය හරහා LED දක්වා සංඥාව හඹා යන්න. ආලෝකය වෙනස් කිරීමට සංවේදක විද්‍යාගාරයට යන්න.',
      choice(
        'Sensor input~සංවේදක ආදානය',
        'Which block turns a changing voltage into a 10-bit reading?~වෙනස් වන වෝල්ටීයතාව බිටු 10 ක කියවීමක් කරන්නේ කුමක්ද?',
        ['TX', 'ADC', 'LED'],
        1,
        'The ADC converts sensor voltage to a number from 0 to 1023 for the microcontroller (MCU). Here the reading falls as the room gets darker.~ADC එක සංවේදක වෝල්ටීයතාව ක්ෂුද්‍ර පාලකයට (MCU) කියවිය හැකි 0 සිට 1023 දක්වා අගයකට හරවයි. මෙහි අඳුර වැඩි වන විට අගය අඩු වේ.',
      ),
      {
        ...dial(
          'Light reading~ආලෝක කියවීම',
          'The lamp turns on below 400. Set the highest whole reading that still lights it.~400 ට අඩු විට පහන දැල්වේ. එය දල්වන වැඩිම පූර්ණ සංඛ්‍යා අගය සකසන්න.',
          395,
          405,
          405,
          399,
          'At 400 the comparison is false. Lowering the reading by one to 399 makes the output HIGH and lights this LED.~400 දී කොන්දේසිය අසත්‍යයි. 399 දක්වා එකකින් අඩු කළ විට ප්‍රතිදානය HIGH වී LED එක දැල්වේ.',
        ),
        stopOnInput: true,
      },
      select(
        'Boundary test~සීමා පරීක්ෂාව',
        'Select all readings that turn the LED on under the single rule light < 400.~light < 400 නීතියෙන් LED එක දල්වන සියලු කියවීම් තෝරන්න.',
        ['399', '400', '401'],
        4,
        'Only 399 is below 400. The three outputs in order are ON, OFF, OFF.~400 ට අඩු 399 පමණයි. පිළිවෙළින් ප්‍රතිදාන ON, OFF, OFF වේ.',
      ),
      choice(
        'Prevent flicker~නිවෙමින් දැල්වීම වළකමු',
        'Start off. Turn on below 380 and off above 420. What happens at 379, 401, 421?~මුලදී පහන නිවී ඇත. 380 ට අඩු විට දල්වා 420 ඉක්මවූ විට නිවන්න. 379, 401, 421 දී සිදුවන්නේ කුමක්ද?',
        ['ON · OFF · OFF', 'OFF · ON · OFF', 'ON · ON · OFF'],
        2,
        '379 switches on. At 401 the controller remembers ON. At 421 it switches off. This gap prevents flicker near 400.~379 දී දැල්වේ. 401 දී පාලකය පෙර ON තත්ත්වය තබා ගනී. 421 දී නිවේ. මේ පරතරය 400 අසල නැවත නැවත දැල්වීම වළකයි.',
      ),
    ),
    iotLink: lab(
      1,
      'The classroom loses its connection at 09:00. The controller keeps running and records light every five minutes. Reconnect at 10:00 after the final sample.~09:00 ට පන්ති කාමරයේ ජාල සම්බන්ධය බිඳ වැටේ. පාලකය මිනිත්තු පහකට වරක් ආලෝකය සටහන් කරයි. 10:00 අවසන් මිනුමෙන් පසු නැවත සම්බන්ධ කරන්න.',
      choice(
        'Local control~දේශීය පාලනය',
        'Which component should decide whether to light the LED during an outage?~ජාලය නැති විට LED එක දැල්වීම ගැන තීරණය ගත යුත්තේ කුමක්ද?',
        ['Dashboard~දර්ශක පුවරුව', 'Controller~පාලකය', 'Router~රවුටරය'],
        1,
        'The controller reads the sensor and drives the LED locally. It also sends readings over the network to a remote dashboard when connected.~පාලකය සංවේදකය කියවා දේශීයව LED එක පාලනය කරයි. ජාලය ඇති විට දුරස්ථ පුවරුවටද කියවීම් යවයි.',
      ),
      dial(
        'Offline queue~යැවීමට ඇති වාර්තා',
        'Set the number of records to store from 09:05 to 10:00 inclusive at five-minute intervals.~09:05 සිට 10:00 ද ඇතුළුව මිනිත්තු පහකට වරක් ගබඩා කරන වාර්තා ගණන සකසන්න.',
        0,
        15,
        0,
        12,
        '60 ÷ 5 = 12. The first sample is at 09:05. There is no extra sample at 09:00.~60 ÷ 5 = 12 යි. මුල් කියවීම 09:05 ටයි. 09:00 ට අමතර කියවීමක් නැත.',
      ),
      select(
        'Save a sample~මිනුමක් සුරකිමු',
        'A is the measurement time, B the light reading and C the router colour. Which two preserve this sensor’s history?~A මිනුම ගත් වේලාව, B ආලෝක කියවීම, C රවුටරයේ වර්ණය. ඉතිහාසය සුරැකීමට අවශ්‍ය දෙක තෝරන්න.',
        ['A', 'B', 'C'],
        6,
        'Keep the original time alongside each reading. A delayed upload can then rebuild the light graph in order.~එක් එක් කියවීම සමඟ මිනුම ගත් වේලාව තබන්න. ප්‍රමාදව ලැබුණත් ප්‍රස්තාරය පිළිවෙළට සැකසිය හැකියි.',
      ),
      choice(
        'Reconnect~යළි සම්බන්ධ කරමු',
        'A sample taken at 09:05 reaches the dashboard at 10:00. How should it appear?~09:05 මිනුම 10:00 ට පුවරුවට ලැබේ. එය පෙන්විය යුත්තේ කෙසේද?',
        [
          '10:00 · Live~10:00 · සජීවී',
          '09:05 · Delayed~09:05 · ප්‍රමාදයි',
          '09:05 · Live~09:05 · සජීවී',
        ],
        1,
        'Show both times. The first record is 55 minutes old when it arrives, even though the network is back.~වේලාවන් දෙකම පෙන්වන්න. ජාලය යළි ලැබුණත් මුල් වාර්තාව ලැබෙන විට එය මිනිත්තු 55 ක් පැරණියි.',
      ),
    ),
  };
}
