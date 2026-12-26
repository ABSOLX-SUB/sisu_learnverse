// Solve the two external gears shown on the engineering board. Leave other
// mechanisms and ambiguous quantities to the general teacher.
const board = { input: 120, driver: 12, driven: 24 };
const format = (n) => String(Number(n.toPrecision(6)));
const equals = (n) => (Number(format(n)) === n ? '=' : '≈');

function example(q, history) {
  const setup = { ...board };
  // A short follow-up can reuse the last worked speed calculation.
  const last = history.at(-1)?.a?.match(/(\d+) × (\d+) ÷ (\d+) [=≈] [\d.]+ rpm/);
  if (last && !/original|on the board|මුල්/.test(q))
    [setup.input, setup.driver, setup.driven] = last.slice(1).map(Number);

  const teeth = [];
  const rpm = [];
  const rest = q
    .replace(/(\d+) (?:and|to) (\d+) teeth/, '$1 teeth $2 teeth')
    .replace(/turns (\d+|three) times|(?:තුන්|\d+) වරක්/, (text, n) => {
      setup.turns = n === 'three' || text.includes('තුන්') ? 3 : parseInt(n ?? text, 10);
      return ' ';
    })
    .replace(/(\d+)\s*-?\s*(?:teeth|tooth)\b|දැති\s*(\d+)/g, (_, n, si) => {
      teeth.push(Number(n || si));
      return ' ';
    })
    .replace(/(\d+)\s*rpm\b|මිනිත්තුවකට\s*වට\s*(\d+)/g, (_, n, si) => {
      rpm.push(Number(n || si));
      return ' ';
    });
  if (/\d/.test(rest) || teeth.length > 2 || rpm.length > 1) return null;
  if (
    setup.turns !== undefined &&
    (rpm.length || !/small gear turns|driver turns|first gear turns|කුඩා රෝදය|පළමු රෝදය/.test(q))
  )
    return null;
  if ([...teeth, ...rpm, ...Object.values(setup)].some((n) => n < 1 || n > 100000)) return null;
  if (teeth.length === 2) [setup.driver, setup.driven] = teeth;
  else if (teeth.length === 1) {
    if (
      /\b(driver|first|input|small)\b[^\d]{0,25}\d+\s*(-?tooth|teeth)|(?:පළමු|කුඩා).{0,15}දැති\s*\d/.test(
        q,
      )
    )
      setup.driver = teeth[0];
    else setup.driven = teeth[0];
  }
  if (rpm.length) {
    if (/how many teeth|teeth.*(?:need|want)|target|slow down to|දැති කී|අඩු කිරීමට/.test(q))
      setup.target = rpm[0];
    else if (
      /\b(driver|input|first|small)\b|පළමු|කුඩා|\d+\s*-?\s*tooth gear (turns|spins)/.test(q) ||
      teeth.length === 2
    )
      setup.input = rpm[0];
    else if (rpm[0] !== setup.input && rpm[0] !== (setup.input * setup.driver) / setup.driven)
      return null;
  }
  return setup;
}

export function gearAnswer(question, si, history = []) {
  let q = question
    .trim()
    .toLowerCase()
    .replace(/[?!.,]+$/, '');
  if (
    /[-−]\s*\d|\d[.,/]\d|\b(planetary|internal|worm|compound|belt|pulley|idler|third|materials?|made|types?|bike|car|dental)\b/.test(
      q,
    )
  )
    return null;
  if (/^(?:why|how|explain again|ඇයි|කොහොමද)$/.test(q) && history.at(-1)?.a?.includes(' rpm'))
    q = 'gear speed';
  if (
    /^(?:why|how|explain|ඇයි|කොහොමද)?\s*(?:is it |is that |did (?:you|we) get |do (?:you|we) get )?60(?:\s*rpm)?(?: වෙන්නේ කොහොමද| ඇයි)?$/.test(
      q,
    )
  )
    q = 'gear speed 60 rpm';
  if (/divide by 24|24න් බෙද/.test(q)) q = q.replace('24', '24 teeth');
  if (
    !/\b(gears?|teeth|tooth|rpm|torque|clockwise|anticlockwise)\b|දැති|ගියර්|ව්‍යාවර්ත|මිනිත්තුවකට වට/.test(
      q,
    )
  )
    return null;
  const pair = example(q, history);
  if (!pair) return null;
  const { input, driver, driven, target, turns } = pair;
  const rate = input * driver;
  const output = rate / driven;
  const ratio = driven / driver;
  const step = (note, voice, localNote, localVoice) =>
    si ? { note: localNote, voice: localVoice } : { note, voice };

  if (turns) {
    const result = (turns * driver) / driven;
    const equation = `${turns} × ${driver} ÷ ${driven} ${equals(result)} ${format(result)}`;
    return [
      step(
        `Turns of the second gear\n${equation}`,
        `Every turn moves ${driver} teeth, so ${turns} turns move ${turns * driver} teeth. One full turn of the second gear takes ${driven} teeth. How many groups of ${driven} can you make?`,
        `දෙවන රෝදයේ වට ගණන\n${equation}`,
        `එක වටයකට දැති ${driver} බැගින් වට ${turns}කට දැති ${turns * driver}ක් ගමන් කරනවා. දෙවන රෝදයේ වටයකට දැති ${driven}ක් අවශ්‍යයි. ඒ නිසා මුළු දැති ගණන ${driven}න් බෙදමු.`,
      ),
    ];
  }
  if (/direction|clockwise|opposite|reverse|which way|දිශා|පැත්තට/.test(q))
    return [
      step(
        'Meshing external gears turn in opposite directions.',
        'Picture the left gear turning clockwise. Its right edge moves down and pushes the left edge of the other gear down too. That makes the right gear turn anticlockwise.',
        'පිටතින් දැති සම්බන්ධ වන රෝද දෙක කැරකෙන්නේ විරුද්ධ දිශාවලටයි.',
        'වම් රෝදය ඔරලෝසු කටු යන දිශාවට කරකවන්න. එහි දකුණු දාරය පහළට යද්දී අනෙක් රෝදයේ වම් දාරයත් පහළට තල්ලු කරනවා. ඒ නිසා දකුණු රෝදය කැරකෙන්නේ විරුද්ධ දිශාවටයි.',
      ),
    ];
  if (/torque|ව්‍යාවර්ත/.test(q))
    return [
      step(
        `Ideal output torque ÷ input torque = ${driven} ÷ ${driver} ${equals(ratio)} ${format(ratio)}`,
        'Torque is the turning effect of a force. The same push at the teeth acts farther from the centre of a larger gear. That gives it more torque, but it rotates more slowly. Friction reduces the torque you actually get.',
        `ඝර්ෂණය නොසලකා ප්‍රතිදාන ව්‍යාවර්තය ÷ ආදාන ව්‍යාවර්තය = ${driven} ÷ ${driver} ${equals(ratio)} ${format(ratio)}`,
        'බලයක් නිසා ඇති වන කරකැවීමේ බලපෑමට ව්‍යාවර්තය කියනවා. විශාල රෝදයේ දැති අක්ෂයට වඩා ඈත නිසා එකම බලයෙන් වැඩි ව්‍යාවර්තයක් ලැබෙනවා. ඒත් රෝදය සෙමින් කැරකෙනවා. ඝර්ෂණය නිසා ලැබෙන ව්‍යාවර්තය ටිකක් අඩු වෙනවා.',
      ),
    ];
  if (/^(?:what (?:is|does)|define|explain)?\s*rpm(?: mean| stand for| කියන්නේ මොකක්ද)?$/.test(q))
    return [
      step(
        'RPM means revolutions per minute.',
        'Mark one tooth and count how often it returns to the top in one minute. If it comes back sixty times, the gear makes one full turn every second.',
        'RPM යනු මිනිත්තුවකට කැරකෙන වට ගණනයි.',
        'එක් දැත්තක් ලකුණු කරලා මිනිත්තුවක් තුළ ඒක මුලට එන වාර ගණන බලන්න. හැට වතාවක් ආවොත් තත්පරයකට එක වටය බැගින් කැරකෙනවා.',
      ),
    ];

  const throughput = step(
    `Teeth passing the contact point per minute\n${input} × ${driver} = ${rate}`,
    `The driving gear has ${driver} teeth. Each one pushes a matching tooth on the other gear. At ${input} turns per minute, ${rate} teeth pass the point where the gears meet.`,
    `මිනිත්තුවකට ස්පර්ශ ලක්ෂ්‍යය හරහා යන දැති ගණන\n${input} × ${driver} = ${rate}`,
    `පළමු රෝදයේ දැති ${driver}ක් තියෙනවා. එක් දැත්තක් යද්දී අනෙක් රෝදයත් එක දැත්තකින් ඉදිරියට යනවා. වට ${input}ක් කැරකෙද්දී දැති ${rate}ක් සම්බන්ධ වන තැන පසු කරනවා.`,
  );
  if (target) {
    if (rate % target) return null;
    return [
      throughput,
      step(
        `Driven gear for ${target} rpm\n${rate} ÷ ${target} = ${rate / target} teeth`,
        `Share those ${rate} teeth across ${target} full turns. Each turn needs ${rate / target} teeth, so that is the size to use for the second gear.`,
        `${target} rpm සඳහා දෙවන රෝදයේ දැති ගණන\n${rate} ÷ ${target} = ${rate / target}`,
        `දැති ${rate} වට ${target}කට සමානව බෙදමු. එක වටයකට දැති ${rate / target}ක් අවශ්‍යයි. ඒ නිසා දෙවන රෝදයේ තිබිය යුතු දැති ගණන ඒකයි.`,
      ),
    ];
  }
  const speed = step(
    `Output speed = input speed × driver teeth ÷ driven teeth\n${input} × ${driver} ÷ ${driven} ${equals(output)} ${format(output)} rpm`,
    `Mark one tooth on the second gear. It returns to the start after ${driven} teeth pass. Divide ${rate} by ${driven} to get about ${format(output)} turns per minute.`,
    `දෙවන රෝදයේ වේගය = පළමු රෝදයේ වේගය × පළමු රෝදයේ දැති ගණන ÷ දෙවන රෝදයේ දැති ගණන\n${input} × ${driver} ÷ ${driven} ${equals(output)} ${format(output)} rpm`,
    `දෙවන රෝදයේ දැත්තක් ලකුණු කරන්න. දැති ${driven}ක් පසු කළාම ඒ දැත්ත ආපහු මුලට එනවා. ඒ නිසා ${rate} බෙදන්න ඕනේ ${driven}න්. පිළිතුර මිනිත්තුවකට වට ${format(output)}ක් පමණයි.`,
  );
  if (/ratio|අනුපාත|what (?:is (?:a )?gear|are gears)|දැති රෝද(?:යක්)? (?:කියන්නේ|යනු)/.test(q)) {
    const equation = `${driven} ÷ ${driver} ${equals(ratio)} ${format(ratio)}${Number.isInteger(ratio) ? ` (${ratio}:1)` : ''}`;
    return [
      step(
        `Gear ratio = driven teeth ÷ driver teeth\n${equation}`,
        `Gears are toothed wheels that pass motion from one shaft to another. The ratio tells us how many turns the driving wheel makes while the other wheel turns once. Here that is about ${format(ratio)} turns.`,
        `දැති අනුපාතය = දෙවන රෝදයේ දැති ගණන ÷ පළමු රෝදයේ දැති ගණන\n${equation}`,
        `දැති රෝද මඟින් එක් අක්ෂයකින් තවත් අක්ෂයකට භ්‍රමණය සම්ප්‍රේෂණය කරනවා. දෙවන රෝදය එක වටයක් යන විට පළමු රෝදය වට කීයක් යනවාද කියලා අනුපාතයෙන් දැනගන්න පුළුවන්. මෙහිදී එය වට ${format(ratio)}ක් පමණ වෙනවා.`,
      ),
      speed,
    ];
  }
  if (
    !/\d|speed|spin|slow|fast|turn|rotate|formula|calculate|example|work|explain|වේග|කරක|කැරක|සෙමින්|සූත්‍ර|පැහැදිලි/.test(
      q,
    )
  )
    return null;
  return [throughput, speed];
}
