import { bank, best, earned, attempt, nextJob, canPlay } from './workshop.js';
import { builds as construction } from './construction.js';
import * as site from './yard-model.js';
import { dcJobs } from './dc.js';
import { benches } from './benches.js';
import * as bench from './dc-model.js';
import { installationJobs } from './installation.js';
import * as house from './installation-model.js';
import { caption, status, switchNames } from './installation-display.js';
import { digitalJobs } from './digital.js';
import { fluidJobs } from './fluid.js';
import { waterJobs } from './water.js';
import { model as waterModel } from './water-model.js';
import { sockets as waterSockets } from './water-state.js';
import { waterPanel } from './water-display.js';
import { surveyJobs } from './survey.js';
import { model as surveyModel } from './survey-model.js';
import { surveyPanel } from './survey-display.js';
import { model as fluidModel } from './fluid-model.js';
import { fluidPanel } from './fluid-display.js';
import * as digitalBench from './digital-model.js';
import { digitalPanel, logicCaption } from './digital-display.js';
import { analogueJobs } from './analogue.js';
import * as analogueBench from './analogue-model.js';
import { analoguePanel } from './analogue-display.js';
import { machineJobs } from './machines.js';
import * as machineBench from './machines-model.js';
import { machinePanel, direction } from './machines-display.js';
import { manufacturingJobs } from './manufacturing.js';
import * as factory from './manufacturing-model.js';
import { detail } from './manufacturing-display.js';
import { acJobs } from './ac.js';
import * as scope from './ac-model.js';
import { experiment, screen, describe, pick } from './ac-display.js';
import { autoJobs } from './automobile.js';
import * as garage from './auto-model.js';
import { drawer, project } from './projection.js';
import { showCorrection, workshopCorrection } from './feedback.js';
import { island } from './island.js';
import { shuffled } from './course.js';
import './yard.css';
import { tourButton } from './tour.js';
import { workshopTour } from './tour-steps.js';
import { openDay, openDayMap } from './open-day.js';
import { reader } from './lessons.js';

const hardhat = `<svg width="29" height="26" viewBox="0 0 32 26" aria-hidden="true"><path fill="#ffbd37" d="M3 19V16a13 13 0 0 1 26 0v3H3Z"/><rect x="12" y="1" width="8" height="16" rx="2" fill="#ffda73"/><path stroke="#d48621" stroke-width="2" d="M7 14v5m18-5v5"/><rect x="1" y="18" width="30" height="5" rx="2" fill="#ffcf55"/></svg>`;
const car =
  '<svg width="32" height="26" viewBox="0 0 32 26" aria-hidden="true"><path fill="#ff805e" d="M2 18v-6l4-2 5-6h10l5 6 4 2v6z"/><path fill="#ffecc9" d="M9 10l3-4h3v4zm8 0V6h3l3 4z"/><path stroke="#ffbe76" stroke-width="2" d="M2 14h4m20 0h4"/><g fill="#172940" stroke="#c7dbea" stroke-width="2"><circle cx="8" cy="18" r="3.5"/><circle cx="24" cy="18" r="3.5"/></g></svg>';
const battery =
  '<svg width="30" height="26" viewBox="0 0 30 26" aria-hidden="true"><rect x="1" y="5" width="25" height="17" rx="4" fill="#62e8ce"/><path fill="#62e8ce" d="M27 10h3v7h-3z"/><path fill="#132a44" d="M15 6l-8 9h6l-2 6 9-10h-6z"/></svg>';
const padlock =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 5v3"/></svg>';
const cube =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 2.8 7v10l9.2 5 9.2-5V7zM3 7l9 5 9-5m-9 5v10"/></svg>';
const num = (x) => String(x).padStart(2, '0');
const rating = (n) =>
  `<span class="cyStars" aria-label="${n}/3">${'★'.repeat(n)}<span>${'★'.repeat(3 - n)}</span></span>`;
export function yard(
  host,
  { slug, zone, learner, t, persist, still, storage, tone, onOpen, practice, launchers, tour, quiz },
) {
  const dialog = document.createElement('dialog');
  const find = (s) => dialog.querySelector(s);
  const name = (item) => t(item.title, item.si);
  const text = (str) => {
    const [en, s] = str.split(' / ');
    return t(en, s || en);
  };
  const workshops = {
    construction: {
      builds: construction,
      ...site,
      icon: hardhat,
      label: t('Construction Yard', 'ඉදිකිරීම් වැඩබිම'),
      play: t('Play Construction', 'ඉදිකිරීම් ක්‍රීඩාව'),
      subject: t('Construction', 'ඉදිකිරීම්'),
      headline: t('Build from the ground up.', 'අත්තිවාරමේ සිට ගොඩනගමු.'),
      intro: t(
        'Test materials, build a brick corner and fit the roof. Earn three stars by finishing a job without mistakes.',
        'ද්‍රව්‍ය පරීක්ෂා කර බිත්ති මුල්ලක් බැඳ වහලය සවි කරන්න. වැරදි නැතිව වැඩක් නිම කර තරු තුනක් දිනාගන්න.',
      ),
      overviewText: t('Explore construction lessons', 'ඉදිකිරීම් පාඩම් බලන්න'),
    },
    automobile: {
      builds: autoJobs,
      ...garage,
      icon: car,
      label: t('Auto Workshop', 'මෝටර් රථ වැඩපළ'),
      play: t('Play Auto Workshop', 'මෝටර් රථ ක්‍රීඩාව'),
      subject: t('Automobile Systems', 'මෝටර් රථ පද්ධති'),
      headline: t('Bring the engine to life.', 'එන්ජිමට පණ දෙමු.'),
      intro: t(
        'Fit a piston pin, test the brakes and light up a relay circuit. Earn three stars for a faultless job.',
        'පිස්ටන් ඇණය සවි කර තිරිංග හා පිළියවන පරිපථය පරීක්ෂා කරන්න. වැරදි නැතිව වැඩක් නිම කර තරු තුනක් දිනාගන්න.',
      ),
      overviewText: t('Explore vehicle lessons', 'වාහන පාඩම් බලන්න'),
    },
    water: {
      builds: waterJobs,
      model: waterModel,
      sockets: waterSockets,
      panel: waterPanel,
      icon: '<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><path fill="#57d7ff" d="M16 1C12 7 5 14 5 20a11 11 0 0 0 22 0C27 14 20 7 16 1Z"/><path d="M10 19q0 6 6 6" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/></svg>',
      label: t('Water Supply', 'ජල සැපයුම'),
      subject: t('Water Supply', 'ජල සැපයුම'),
      play: t('Play Water Supply', 'ජල සැපයුම් ක්‍රීඩාව'),
      headline: t('Can you stop the leak?', 'කාන්දුව නවතමුද?'),
      intro: t(
        'Fit a tap and shower, trace the flow and measure how much water you can save. Complete both activities and the mock exam to earn up to 9 stars.',
        'කරාමයක් හා ජල මලක් සවි කර ජලය ගලන මඟ බලන්න. ඉතිරි කළ හැකි ජලය මනින්න. ක්‍රියාකාරකම් දෙක හා ආදර්ශ විභාගය නිම කර තරු 9 ක් දක්වා දිනාගන්න.',
      ),
      overviewText: t('Explore water supply', 'ජල සැපයුම ඉගෙන ගන්න'),
    },
    survey: {
      builds: surveyJobs,
      model: surveyModel,
      panel: surveyPanel,
      icon: '<svg viewBox="0 0 32 30" width="30" height="28" aria-hidden="true"><path d="M6 28 16 12 26 28M16 12V28" fill="none" stroke="#ffc851" stroke-width="3"/><rect x="4" y="4" width="23" height="9" rx="2" fill="#64e9d1"/><path stroke="white" stroke-width="4" d="M27 2v13M4 5v7"/></svg>',
      label: t('Land Surveying', 'බිම් මැනීම'),
      subject: t('Land Surveying', 'බිම් මැනීම'),
      play: t('Play Land Surveying', 'බිම් මැනීමේ ක්‍රීඩාව'),
      headline: t('How wide is the river?', 'ගඟේ පළල කොපමණද?'),
      intro: t(
        'Survey a site, sight a treetop and measure a river without crossing it. Complete seven field activities and a levelling exam to earn up to 24 stars.',
        'බිම මැන, ගසක මුදුනට ඉලක්ක කර, ගඟෙන් එගොඩ නොවී පළල සොයන්න. ක්ෂේත්‍ර ක්‍රියාකාරකම් හතක් හා මට්ටම් ගැනීමේ විභාගයක් නිම කර තරු 24 ක් දක්වා දිනාගන්න.',
      ),
      overviewText: t('Explore surveying', 'බිම් මැනීම ඉගෙන ගන්න'),
    },
    fluid: {
      builds: fluidJobs,
      model: fluidModel,
      panel: fluidPanel,
      icon: '<svg width="30" height="28" viewBox="0 0 30 28" aria-hidden="true"><path d="M15 1C11 7 5 12 5 17a10 10 0 0020 0c0-5-6-10-10-16" fill="#61dfed"/><path d="M10 17q0 5 5 5" fill="none" stroke="white" stroke-linecap="round" stroke-width="2.6"/></svg>',
      label: t('Fluid Machinery', 'තරල යන්ත්‍ර'),
      subject: t('Fluid Machinery', 'තරල යන්ත්‍ර'),
      play: t('Play Fluid Machinery', 'තරල යන්ත්‍ර ක්‍රීඩාව'),
      headline: t('Can water lift a load?', 'ජලයෙන් බරක් ඔසවමුද?'),
      intro: t(
        'Open a centrifugal pump and find the damaged vane. Then use two pistons to lift a load. Earn up to six stars on the virtual bench.',
        'කේන්ද්‍රාපසාරී පොම්පය විවෘත කර හානි වූ පෙත්ත සොයන්න. ඉන්පසු පිස්ටන දෙකකින් භාරයක් ඔසවන්න. අතථ්‍ය වැඩපළේ තරු හයක් දක්වා දිනාගන්න.',
      ),
      overviewText: t('Explore fluid power', 'තරල බලය ගැන ඉගෙන ගන්න'),
    },
    digital: {
      builds: digitalJobs,
      ...digitalBench,
      panel: digitalPanel,
      icon: '<svg width="32" height="26" viewBox="0 0 32 26" aria-hidden="true"><path d="M2 9h7M2 17h7m15-4h6" stroke="#ffcd63" stroke-width="3"/><path d="M8 3h7a10 10 0 010 20H8Z" fill="#65efd0"/><path d="M16 7v12" stroke="#13324b" stroke-width="3"/></svg>',
      label: t('Digital Electronics', 'අංකිත ඉලෙක්ට්‍රොනික විද්‍යාව'),
      play: t('Play Digital Electronics', 'අංකිත ඉලෙක්ට්‍රොනික ක්‍රීඩාව'),
      subject: t('Digital Electronics', 'අංකිත ඉලෙක්ට්‍රොනික විද්‍යාව'),
      headline: t('Can a circuit remember?', 'පරිපථයකට මතක තබාගත හැකිද?'),
      intro: t(
        'Build a door alarm, make a lamp remember a button press and count clock pulses. Earn up to 21 stars across six practicals and a mock exam.',
        'දොරට අනතුරු සංඥාවක් සාදන්න. බොත්තම අතහැරියත් දැල්වෙන පහනක් සකසා ඔරලෝසු ස්පන්දන ගණින්න. ක්‍රියාකාරකම් හයකින් හා ආදර්ශ විභාගයකින් තරු 21 ක් දක්වා ලබාගන්න.',
      ),
      overviewText: t('Explore digital logic', 'අංකිත තර්කය ඉගෙන ගන්න'),
    },
    analogue: {
      builds: analogueJobs,
      ...analogueBench,
      panel: analoguePanel,
      icon: '<svg width="30" height="26" viewBox="0 0 32 28" aria-hidden="true"><path d="M2 8h7m-7 12h7m15-6h7" stroke="#ffcd63" stroke-width="3"/><path fill="#69edd3" d="M7 1l21 13L7 27Z"/><path d="M10 9h5m-5 9h5m-2.5-2.5v5" stroke="#15334c" stroke-width="1.7"/></svg>',
      label: t('Analogue Electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික විද්‍යාව'),
      play: t('Play Analogue Electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික ක්‍රීඩාව'),
      subject: t('Analogue Electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික විද්‍යාව'),
      headline: t('Follow the signal.', 'සංඥාව හඹා යමු.'),
      intro: t(
        'Test a diode, smooth a wave and tune a light sensor. Watch the scope as you adjust each virtual circuit. Complete eight practicals to earn up to 24 stars.',
        'ඩයෝඩයක් පරීක්ෂා කර තරංගයක් සුමට කර ආලෝක සංවේදකයක් සකසන්න. අතථ්‍ය පරිපථය වෙනස් කරන විට තිරය බලන්න. ක්‍රියාකාරකම් අට නිම කර තරු 24 ක් දක්වා ලබාගන්න.',
      ),
      overviewText: t('Explore electronics lessons', 'ඉලෙක්ට්‍රොනික පාඩම් බලන්න'),
    },
    machines: {
      panel: machinePanel,
      builds: machineJobs,
      ...machineBench,
      icon: '<svg width="30" height="26" viewBox="0 0 32 28" aria-hidden="true"><rect x="1" y="5" width="24" height="18" rx="6" fill="#67e7cc"/><path stroke="#e3fbff" stroke-width="5" d="M25 14h6"/><path d="M15 6L7 15h5l-1 7 8-10h-5z" fill="#15334c"/></svg>',
      label: t('Electrical Machines', 'විදුලි යන්ත්‍ර'),
      play: t('Play Electrical Machines', 'විදුලි යන්ත්‍ර ක්‍රීඩාව'),
      subject: t('Electrical Machines', 'විදුලි යන්ත්‍ර'),
      headline: t('What makes a motor turn?', 'මෝටරය කැරකෙන්නේ කොහොමද?'),
      intro: t(
        'Test windings, reverse a motor and follow energy from a spinning shaft to a lamp. Earn up to 21 stars in seven simulations. Use the virtual equipment only.',
        'එතුම් පරීක්ෂා කර මෝටරයේ දිශාව හරවන්න. භ්‍රමණය වන අක්ෂයේ සිට පහන දක්වා ශක්තිය ගමන් කරන අයුරු බලන්න. අනුකරණ හතෙන් තරු 21 ක් ලබාගන්න. අතථ්‍ය උපකරණ පමණක් භාවිත කරන්න.',
      ),
      overviewText: t('Explore machine lessons', 'විදුලි යන්ත්‍ර පාඩම් බලන්න'),
    },
    manufacturing: {
      builds: manufacturingJobs,
      ...factory,
      icon: '<svg width="29" height="26" viewBox="0 0 32 28" aria-hidden="true"><path d="M2 24V11l8 4v-5l9 5V4h7l2 20Z" fill="#ffca56"/><path d="M6 19h4m3 0h4m3 0h4" stroke="#143851" stroke-width="3"/></svg>',
      label: t('Manufacturing Workshop', 'නිෂ්පාදන වැඩපළ'),
      play: t('Play Manufacturing', 'නිෂ්පාදන ක්‍රීඩාව'),
      subject: t('Manufacturing', 'නිෂ්පාදන තාක්ෂණය'),
      headline: t('Make it fit.', 'නිවැරදිව ගළපමු.'),
      intro: t(
        'Shape a bottle opener, assemble a pulley and read precision instruments. Complete five virtual builds and six skills challenges to earn 33 stars.',
        'මූඩි විවරකයක් සාදා කප්පියක් එකලස් කර සියුම් මිනුම් ගන්න. ආදර්ශ පහක් හා පුහුණු අභියෝග හයක් නිම කර තරු 33 ක් ලබාගන්න.',
      ),
      overviewText: t('Explore manufacturing lessons', 'නිෂ්පාදන පාඩම් බලන්න'),
    },
    installation: {
      builds: installationJobs,
      ...house,
      icon: '<svg width="30" height="26" viewBox="0 0 32 28" aria-hidden="true"><path fill="#ffc94d" d="M2 14 16 2l14 12h-4v12H6V14Z"/><path fill="#193755" d="m18 8-8 10h5l-1 6 8-11h-5z"/></svg>',
      label: t('Electrical Installations', 'විදුලි ස්ථාපන'),
      play: t('Play Electrical Installations', 'විදුලි ස්ථාපන ක්‍රීඩාව'),
      subject: t('Electrical Installations', 'විදුලි ස්ථාපන'),
      headline: t('Light up the house.', 'නිවස ආලෝකවත් කරමු.'),
      intro: t(
        'Control the room lights, test the stair switches, find a labelling error and compare energy use. Work only in the simulator.',
        'කාමරවල පහන් පාලනය කර පඩිපෙළේ ස්විච පරීක්ෂා කරන්න. ලේබල දෝෂයක් සොයා ශක්ති පරිභෝජනය සසඳන්න. අනුකරණය තුළ පමණක් වැඩ කරන්න.',
      ),
      overviewText: t('Explore lighting lessons', 'ආලෝකකරණ පාඩම් බලන්න'),
    },
    ac: {
      builds: acJobs,
      ...scope,
      icon: '<svg width="31" height="26" viewBox="0 0 32 26" aria-hidden="true"><rect x="1" y="2" width="30" height="22" rx="4" fill="#183655" stroke="#83baff" stroke-width="2"/><path d="M4 13Q10 0 16 13T28 13" fill="none" stroke="#5ef2cc" stroke-width="2.8"/></svg>',
      label: t('AC Measurements', 'ප්‍රත්‍යාවර්ත ධාරා මිනුම්'),
      play: t('Play AC Measurements', 'ප්‍රත්‍යාවර්ත ධාරා ක්‍රීඩාව'),
      subject: t('AC Measurements', 'ප්‍රත්‍යාවර්ත ධාරා මිනුම්'),
      headline: t('Read the waves.', 'තරංග කියවමු.'),
      intro: t(
        'Measure a signal on the oscilloscope, compare voltage and current, then build a voltage triangle. Earn up to three stars in each of seven experiments.',
        'දෝලනේක්ෂයෙන් සංඥාවක් මනින්න. වෝල්ටීයතාව හා ධාරාව සසඳා වෝල්ටීයතා ත්‍රිකෝණයක් සාදන්න. පරීක්ෂණ හතේදී එකකට තරු තුන බැගින් දිනාගන්න.',
      ),
      overviewText: t('Explore AC lessons', 'ප්‍රත්‍යාවර්ත ධාරා පාඩම් බලන්න'),
    },
    dc: {
      builds: dcJobs,
      ...bench,
      icon: battery,
      label: t('DC Circuit Lab', 'සරල ධාරා පරිපථ විද්‍යාගාරය'),
      play: t('Play DC Circuits', 'සරල ධාරා ක්‍රීඩාව'),
      subject: t('DC Circuits', 'සරල ධාරා පරිපථ'),
      headline: t('Follow the current.', 'ධාරාව ගලන අයුරු බලමු.'),
      intro: t(
        'Reverse a motor, light an LED and track down a hidden fault. Earn three stars for each job you finish without a mistake.',
        'මෝටරය ආපසු කරකවන්න. LED එක දල්වා සැඟවුණු දෝෂයක් සොයන්න. වැරදි නැතිව නිම කරන සෑම වැඩකටම තරු තුනක් ලබාගන්න.',
      ),
      overviewText: t('Explore circuit lessons', 'පරිපථ පාඩම් බලන්න'),
    },
  };
  const challenge = slug === 'challenge';
  const config = challenge ? openDay(workshops, t) : workshops[slug];
  const { builds, icon, label, play, subject, headline, intro, overviewText } = config;
  let { model, sockets, panel } = config;
  const pose = () => item.pose ?? step;
  const building = slug === 'construction';
  const jobs = challenge
    ? t('Challenge map', 'අභියෝග සිතියම')
    : building
      ? t('Site jobs', 'වැඩ ලැයිස්තුව')
      : t('Workshop jobs', 'වැඩ ලැයිස්තුව');
  const complete = challenge
    ? t('Campus ready!', 'පරිශ්‍රය සූදානම්!')
    : building
      ? t('Site complete!', 'වැඩබිම සම්පූර්ණයි!')
      : slug === 'dc' || slug === 'ac' || slug === 'installation'
        ? t('Lab complete!', 'පුහුණුව සම්පූර්ණයි!')
        : t('Workshop complete!', 'වැඩපළ සම්පූර්ණයි!');
  const launcher = document.createElement('button');
  launcher.className = 'cyLaunch';
  launcher.setAttribute('aria-haspopup', 'dialog');
  launcher.title = play;
  if (challenge) launcher.classList.add('odLaunch');
  launchers.append(launcher);
  const points = (item) => best(learner, item);
  const sum = () => builds.reduce((total, item) => total + points(item), 0);
  const count = () => builds.filter(points).length;
  const next = () => nextJob(learner, builds);
  const kinds = {
    core: !building ? t('Practical', 'ප්‍රායෝගික') : t('Build', 'ඉදිකිරීම'),
    skill: t('Extra skill', 'අමතර පුහුණුව'),
    exam: t('Mock exam', 'ආදර්ශ විභාගය'),
  };
  let scene, index, item, step, action, value, done, errors, paint;
  const title = () => {
    const stars = sum();
    const max = builds.length * 3;
    launcher.innerHTML = `<span class="cyBadge">${icon}</span><span>${challenge ? label : subject}</span>
      <span class="cyTotal" aria-label="${t('Stars', 'තරු')} ${stars}/${max}"><span aria-hidden="true">★</span> ${stars}/${max}</span>`;
  };
  const progress = () => {
    find('.cyScore').innerHTML =
      `<span>${count()}/${builds.length}</span><b>★ ${sum()}/${builds.length * 3}</b>${storage() ? '' : '<small>' + t('Session only', 'මෙම සැසියට පමණි') + '</small>'}`;
  };
  dialog.className = 'cyGame ' + slug;
  dialog.setAttribute('aria-label', label);
  host.append(dialog);
  title();
  function open(preview = false) {
    if (!preview) onOpen();
    dialog.innerHTML = `<div class="cyBar"><button data-leave aria-label="${t('Exit game', 'ඉවත් වන්න')}">←</button>${icon}<b>${label}</b><div class="cyScore"></div>${tourButton(t)}</div><div class="cyMain"></div>`;
    dialog.showModal();
    progress();
    menu();
  }
  launcher.onclick = () => open();
  let closeBench;
  const availableBenches = benches.filter(bench => bench.slug === slug);
  function benchButton(code, locked) {
    const bench = availableBenches.find(b => b.code === code);
    if (!bench) return '';
    const label = t(...bench.label) + (locked ? t(' · Preview only', ' · පෙරදසුන පමණි') : '');
    return `<button class="mtLaunch" data-${bench.id}-lab data-bench="${bench.id}" aria-haspopup="dialog" title="${label}" aria-label="${label}">${cube}3D</button>`;
  }
  function workbench(lab) {
    if (challenge || closeBench) return;
    const bench = availableBenches.find(({ id }) => id === lab);
    if (!bench) return;
    const job = builds.findIndex(item => item.code === bench.code);
    if (job < 0) return;
    const launch = bench.open;
    onOpen();
    const link = (enabled) => {
      const url = new URL(location.href);
      if (enabled) url.searchParams.set('play',lab);
      else if (url.searchParams.get('play') === lab) url.searchParams.delete('play');
      history.replaceState(history.state,'',url);
    };
    link(true);
    const locked = !canPlay(learner, builds, job);
    closeBench = launch({ t, storage, locked,
      saveScore: locked ? undefined : (score) => {
        bank(learner, builds[job], score);
        persist();
        title();
        if (dialog.open) {progress(); menu();}
      },
      back(jobs) {
        closeBench = null;
        link(false);
        if (jobs && !dialog.open) open();
        if (dialog.open) find('[data-'+lab+'-lab]')?.focus({preventScroll:true});
      }
    });
  }
  let dismiss;
  function hideLesson() {
    if (!dismiss) return;
    dismiss();
    dismiss = null;
    find('.cyMain').hidden = false;
  }
  function learn(i, review = false, overview = i === 0 && !review, preview = false) {
    if (!canPlay(learner, builds, i) || dismiss) return;
    if (challenge && !review) return begin(i);
    const origin = document.activeElement;
    const scroll = dialog.scrollTop;
    find('.cyMain').hidden = true;
    const resume = () => {
      hideLesson();
      dialog.scrollTop = scroll;
      origin?.focus({ preventScroll: true });
    };
    dismiss = reader(dialog, {
      slug,
      item: builds[i].source ?? builds[i],
      model,
      t,
      still,
      preview,
      review,
      overview,
      close: review ? resume : menu,
      start: review
        ? resume
        : () => {
            hideLesson();
            begin(i);
          },
    });
    dismiss.resume = review ? resume : menu;
  }
  let pulse;
  function endPulse() {
    clearTimeout(pulse);
    pulse = null;
  }
  function clean() {
    endPulse();
    hideLesson();
    scene?.dispose();
    scene = null;
  }
  function close() {
    clean();
    dialog.close();
    dialog.replaceChildren();
    title();
  }
  function menu() {
    clean();
    if (challenge) dialog.className = 'cyGame challenge';
    paint = null;
    item = null;
    dialog.scrollTop = 0;
    const first = next();
    const perfect = challenge && sum() === builds.length * 3;
    const replay = challenge
      ? Math.max(
          0,
          builds.findIndex((j) => points(j) < 3),
        )
      : 0;
    find('.cyMain').innerHTML =
      `<div class="cyWelcome"><div class="cyEyebrow">${challenge ? subject : num(zone + 1) + ' &nbsp; / &nbsp; ' + subject}</div>
 <h2>${first < 0 ? complete : headline}</h2>
 <p>${challenge && first < 0 ? config.result(sum()) : intro}</p>
 ${
   challenge
     ? openDayMap(builds, learner, t)
     : `<img src="et/zone${zone}.webp?v=studio3" alt="">`
 }
 <button class="cyAction" data-build="${first < 0 ? replay : first}">${first < 0 ? t('Play again', 'යළි ක්‍රීඩා කරන්න') : count() ? t('Continue', 'ඉදිරියට') : !building ? t('Start the first job', 'ආරම්භ කරන්න') : t('Start building', 'ආරම්භ කරන්න')} <span>→</span></button></div>
 <div class="cyList"><div class="cyListTitle"><div><b>${jobs}</b><small>${perfect ? t('Three stars in every district!', 'සෑම අංශයකම තරු තුනක්!') : first < 0 ? t('Replay any job to improve your stars.', 'වැඩි තරු සඳහා යළි ක්‍රීඩා කරන්න.') : t('Finish each job to unlock the next.', 'ඊළඟ වැඩය විවෘත කිරීමට වත්මන් වැඩය නිම කරන්න.')}</small>
 ${challenge ? '' : `<button class="thOverview" data-overview>${overviewText} ↗</button>`}
 </div><span>${count()}/${builds.length}</span></div>${builds
   .map((j, i) => {
     const locked = !canPlay(learner, builds, i);
     return `<div class="cyJobRow"><button class="cyJob" data-build="${i}" ${locked ? 'disabled' : i === first ? 'aria-current="step"' : ''}><i>${num(i + 1)}</i><span><small>${challenge ? workshops[j.slug].subject : kinds[j.kind] + ' · ' + j.code}</small>${name(j)}</span>${locked ? `<span class="cyLock" aria-label="${t('Locked', 'අගුළු දමා ඇත')}">${padlock}</span>` : i === first ? `<span class="cyReady">${t('Play', 'අරඹන්න')} →</span>` : rating(points(j))}</button>
       ${benchButton(j.code, locked)}</div>`;
   })
   .join('')}</div>`;
    const active = find('.cyList [aria-current="step"]')?.parentElement;
    // Keep the previous result in view when the next row is below the fold.
    const list = find('.cyList');
    if (active && active.offsetTop + active.offsetHeight > list.clientHeight)
      list.scrollTop = active.offsetTop - list.clientHeight / 2;
    find('.cyWelcome .cyAction').focus({ preventScroll: true });
  }
  function begin(i) {
    if (!canPlay(learner, builds, i)) return;
    index = i;
    item = builds[i];
    // Switching districts changes the instrument, its readouts and its 3D scene.
    if (challenge) {
      if (slug !== item.slug) clean();
      slug = item.slug;
      zone = item.zone;
      ({ model, sockets, panel } = workshops[slug]);
      dialog.className = 'cyGame ' + slug;
    }
    step = errors = 0;
    if (scene) return render();
    find('.cyMain').innerHTML =
      `<div class="cyWork"><div class="cyTools"><button data-menu>← ${jobs}</button><button data-learn>${t('Lesson', 'පාඩම')}</button><button data-restart>↻ ${t('Restart', 'යළි අරඹන්න')}</button></div>
 <div class="cyScene"></div>${slug === 'installation' ? '<div class="inStatus"></div>' : ''}<div class="cyTrack"></div></div>
 <div class="cyTask"></div>`;
    scene = island(find('.cyScene'), t, still, {
      visit() {},
      start() {},
      adjust: (delta) => adjust(delta),
      markers: (positions) => {
        if (!action || (action.kind !== 'place' && !action.labels && !action.pins)) return;
        positions.forEach(([x, y], i) => {
          const b = action.labels
            ? find('.cyLiveTargets [data-toggle="' + (1 << i) + '"]')
            : find('.cyLiveTargets [data-choice="' + i + '"]');
          if (b) {
            b.style.left = x * 100 + '%';
            b.style.top = y * 100 + '%';
          }
        });
      },
    });
    scene.update(zone, null, 0, '');
    if (panel) find('.cyScene').insertAdjacentHTML('afterend', '<div class="emPanel"></div>');
    if (slug === 'manufacturing')
      find('.cyScene').insertAdjacentHTML('afterend', '<div class="mfDetail"></div>');
    if (slug === 'ac') {
      find('.cyScene').insertAdjacentHTML(
        'afterend',
        '<div class="acDisplay"><svg role="img" viewBox="0 0 640 264"></svg></div>',
      );
      const plot = find('.acDisplay svg');
      const drag = (e) => {
        if (!plot.hasPointerCapture(e.pointerId) || action?.kind !== 'dial') return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(plot.getScreenCTM().inverse());
        const reading = pick(experiment(item.id, pose(), value), p.x, p.y);
        if (reading == null) return;
        const delta = Math.round((reading - value) / action.step);
        if (delta) adjust(delta);
      };
      plot.onpointerdown = (e) => {
        if (!plot.classList.contains('acMeasure')) return;
        plot.setPointerCapture(e.pointerId);
        drag(e);
      };
      plot.onpointermove = drag;
    }
    find('.cyScene .etDrawing').insertAdjacentHTML(
      'beforeend',
      '<div class="cyLite"><canvas width="1008" height="768"></canvas></div>',
    );
    const canvas = find('.cyLite canvas');
    find('.cyLite').insertAdjacentHTML('beforeend', '<div class="cyLiteTargets"></div>');
    find('.cyScene .etViewport').insertAdjacentHTML(
      'beforeend',
      '<div class="cyLiveTargets"></div>',
    );
    const drawBench = drawer(canvas);
    let frame;
    paint = (parts) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (canvas.isConnected) drawBench(parts);
      });
    };
    canvas.onpointerdown = (e) => {
      if (action?.kind !== 'dial') return;
      canvas.setPointerCapture(e.pointerId);
      const start = e.clientX,
        initial = value;
      canvas.onpointermove = (event) => {
        if (!canvas.hasPointerCapture(event.pointerId) || action?.kind !== 'dial') return;
        const diff = ((event.clientX - start) / canvas.clientWidth) * (action.max - action.min);
        value = initial;
        adjust(Math.round(diff / action.step));
      };
    };
    render();
  }
  function draw() {
    const parts = model(item.id, pose(), done, value, Boolean(pulse));
    paint(parts);
    find('.cyLite').classList.toggle('draggable', action?.kind === 'dial');
    const labels = action?.labels;
    const anchors =
      action?.anchors ??
      action?.pins?.map(([, ...position]) => position) ??
      (labels || action?.kind === 'place' ? sockets(item.id) : []);
    for (const live of [false, true]) {
      const layer = find(live ? '.cyLiveTargets' : '.cyLiteTargets');
      if (labels && layer.querySelector('[data-toggle]')) {
        for (const b of layer.children)
          b.setAttribute('aria-pressed', Boolean(value & Number(b.dataset.toggle)));
        continue;
      }
      layer.innerHTML = anchors
        .map((v, i) => {
          const [x, y] = project(v);
          if (action.pins)
            return `<button data-choice="${i}" aria-label="${text(action.options[i])}" style="left:${x / 8.4}%;top:${y / 6.4}%">${action.pins[i][0]}</button>`;
          if (labels)
            return `<button data-toggle="${1 << i}" aria-pressed="${Boolean(value & (1 << i))}" style="left:${x / 8.4}%;top:${y / 6.4}%">${labels[i]}</button>`;
          return done.includes(i)
            ? ''
            : `<button data-choice="${i}" aria-label="${action.pads?.[i] ?? t('Place part', 'කොටස තබන්න') + ' ' + (i + 1)}" style="left:${x / 8.4}%;top:${y / 6.4}%">${action.pads?.[i] ?? '+'}</button>`;
        })
        .join('');
    }
    scene.workbench(parts, anchors);
    find('.etCaption').textContent =
      action?.kind === 'dial'
        ? value + ' ' + action.unit
        : action?.count > 1
          ? done.length + ' / ' + action.count
          : name(item);
    if (slug === 'dc') {
      const readout = find('.etCaption');
      readout.textContent = bench.caption(item.id, pose(), value, t);
      if (item.id === 16) {
        const volts = bench.reading(item.id, pose(), value).volts;
        readout.dataset.spin = !volts || still() ? 'off' : volts > 0 ? 'forward' : 'reverse';
      } else delete readout.dataset.spin;
    }
    if (slug === 'ac') {
      const state = experiment(item.id, pose(), value);
      const label = describe(state, t);
      const plot = find('.acDisplay svg');
      plot.classList.toggle('acMeasure', action?.kind === 'dial' && pick(state, 0, 0) != null);
      plot.innerHTML = screen(state);
      plot.setAttribute('aria-label', label + ' · ' + (action ? text(action.prompt) : name(item)));
      find('.etCaption').textContent = label;
    }
    if (panel) {
      find('.emPanel').innerHTML = panel(item.id, pose(), value, done, t, still(), Boolean(pulse));
      find('.etCaption').hidden = action?.kind !== 'dial';
    }
    if (slug === 'manufacturing') {
      const panel = find('.mfDetail');
      panel.innerHTML = detail(item.id, pose(), value, t, still());
      find('.cyWork').classList.toggle('mfScale', Boolean(panel.firstChild));
      find('.etCaption').hidden = action?.kind !== 'dial';
    }
    if (slug === 'installation') {
      find('.inStatus').innerHTML = status(item.id, pose(), value, t);
      find('.etCaption').hidden = Boolean(labels);
    }
    if (action?.kind === 'switches') {
      for (const b of dialog.querySelectorAll('[data-switch]')) {
        const on = Boolean(value & Number(b.dataset.switch));
        b.setAttribute('aria-pressed', on);
        b.querySelector('span').textContent = labels
          ? (action.stateText?.(on, t) ?? action.states?.[Number(on)] ?? Number(on))
          : on
            ? t('Closed', 'වසා ඇත')
            : t('Open', 'විවෘතයි');
      }
      find('.etCaption').textContent = find('.cyLamp').textContent = action.status
        ? action.status(value, t)
        : action.describe
          ? logicCaption(item.id, value, t)
          : labels
            ? action.states
              ? direction(value, t)
              : caption(item.id, value, t)
            : value === 3
              ? t('Lamp on', 'ලාම්පුව දැල්වේ')
              : t('Lamp off', 'ලාම්පුව නිවී ඇත');
    }
    if (action?.kind === 'dial') {
      find('.cyRead').textContent = value + ' ' + action.unit;
      find('.cyRange').value = value;
      find('[data-adjust="-1"]').disabled = value <= action.min;
      find('[data-adjust="1"]').disabled = value >= action.max;
    }
    if (action?.kind === 'dial' || action?.kind === 'switches') {
      const guide = find('.cyFeedback .etCorrection b');
      if (guide) {
        const { retry } = workshopCorrection(action, value, done, t);
        if (guide.textContent !== retry) guide.textContent = retry;
      }
    }
  }
  function adjust(delta) {
    if (action?.kind !== 'dial') return;
    value = Math.max(action.min, Math.min(action.max, +(value + delta * action.step).toFixed(2)));
    draw();
  }
  function controls(a) {
    if (a.kind === 'reading')
      return `<form class="surveyReading"><label><input type="number" step="any" required inputmode="${a.target < 0 ? 'text' : 'decimal'}" aria-label="${text(a.prompt)}" placeholder="${t('Enter your reading', 'අගය ඇතුළත් කරන්න')}"><b>${a.unit}</b></label><button type="submit" class="cyAction">${t('Check reading', 'පාඨාංකය පරීක්ෂා කරන්න')} →</button></form>`;
    if (a.labels) {
      const names = a.names
        ? a.names(t)
        : a.states
          ? item.id === 37
            ? [t('Main', 'ප්‍රධාන'), t('Auxiliary', 'සහායක')]
            : [t('Field', 'ක්ෂේත්‍රය'), t('Armature', 'ආමේචරය')]
          : switchNames(item.id, t);
      return `<div class="cyOptions">${a.labels.map((label, i) => `<button data-switch="${1 << i}">${label} · ${names[i]}<span></span></button>`).join('')}<p class="cyLamp" role="status"></p></div><button class="cyAction" data-check>${slug === 'water' ? t('Check valves', 'කපාට පරීක්ෂා කරන්න') : t('Check circuit', 'පරිපථය පරීක්ෂා කරන්න')} →</button>`;
    }
    if (a.kind === 'switches')
      return `<div class="cyOptions">
    <button data-switch="1">${t('Coil button', 'දඟර බොත්තම')}<span></span></button>
    <button data-switch="2">${t('Load path', 'භාර පථය')}<span></span></button>
    <p class="cyLamp" role="status"></p></div><button class="cyAction" data-check>${t('Check circuit', 'පරිපථය පරීක්ෂා කරන්න')} →</button>`;
    if (a.kind === 'dial')
      return `${a.pulseMs ? `<button class="cyExtra" data-trigger>▶ ${t('Trigger pulse', 'ස්පන්දනය ලබාගන්න')}</button>` : ''}<div class="cyMeasure"><div class="cyDial"><button data-adjust="-1" aria-label="${t('Decrease', 'අඩු කරන්න')}">−</button><output class="cyRead"></output><button data-adjust="1" aria-label="${t('Increase', 'වැඩි කරන්න')}">+</button></div>
 <input class="cyRange" aria-label="${text(a.prompt)}" type="range" min="${a.min}" max="${a.max}" step="${a.step}"></div>
 <button class="cyAction" data-check>${t('Check measurement', 'මිනුම පරීක්ෂා කරන්න')} <span>→</span></button>`;
    if (a.kind === 'place')
      return `<div class="cyPlace" style="--cols:${a.count === 6 ? 3 : 2}">${Array.from({ length: a.count }, (_, i) => `<button data-choice="${i}">${a.pads?.[i] ?? '+ ' + num(i + 1)}</button>`).join('')}</div>`;
    return `<div class="cyOptions">${shuffled(a.options.keys())
      .map((i) => `<button data-choice="${i}">${text(a.options[i])}<span>›</span></button>`)
      .join('')}</div>`;
  }
  function render() {
    endPulse();
    done = [];
    action = item.actions[step];
    value = challenge && step > 0 ? item.actions[0].target : (action?.start ?? action?.min ?? 0);
    find('.cyTrack').innerHTML =
      `<div>${item.actions.map((_, i) => `<b class="${i < step ? 'built' : i === step ? 'current' : ''}"></b>`).join('')}</div>${rating(earned(errors))}`;
    const task = find('.cyTask');
    if (action) {
      task.innerHTML = `<div class="cyEyebrow">${num(index + 1)} / ${builds.length} &nbsp; · &nbsp; ${challenge ? workshops[slug].subject : `${kinds[item.kind]} ${item.code} &nbsp; · &nbsp; p. ${item.page}`}</div>
 <h2>${name(item)}</h2><div class="cyStep">${t('Step', 'පියවර')} ${step + 1} / ${item.actions.length}</div>
 <p>${text(action.prompt)}</p><details class="cyHint"><summary>${t('Hint', 'ඉඟියක්')}</summary></details>${controls(action)}<div class="cyFeedback" role="status" aria-atomic="false"></div>`;
      find('.cyHint').append(text(action.hint));
      const form = find('.surveyReading');
      if (form)
        form.onsubmit = (e) => {
          e.preventDefault();
          const field = form.querySelector('input');
          tryStep(field.valueAsNumber);
          if (field.isConnected) field.select();
        };
      const range = find('.cyRange');
      if (range)
        range.oninput = () => {
          value = Number(range.value);
          draw();
        };
    } else {
      const score = earned(errors);
      const newWin = !points(item);
      bank(learner, item, score);
      persist();
      progress();
      tone(2);
      const dest = next();
      const victory = challenge && dest < 0 ? `<p>${config.result(sum())}</p>` : '';
      task.innerHTML = `<div class="cyWin" role="status">${rating(score)}<h2>${dest < 0 ? complete : t('Job complete!', 'කාර්යය සම්පූර්ණයි!')}</h2><p>${name(item)} · ${t('Best', 'හොඳම')} ${points(item)}/3</p>${victory}${dest < 0 ? '' : `<p class="cyUnlock">${newWin ? t('Unlocked', 'විවෘත විය') : t('Up next', 'ඊළඟ වැඩය')} · ${num(dest + 1)} — ${name(builds[dest])}</p>`}</div>
 <button class="cyAction" ${dest < 0 ? 'data-menu' : 'data-build="' + dest + '"'}>${dest < 0 ? jobs : t('Next job', 'ඊළඟ වැඩය')} →</button>
 <button class="cyExtra" data-practice>${t('Open handbook practical', 'අදාළ ක්‍රියාකාරකම විවෘත කරන්න')} ↗</button>`;
    }
    task.insertAdjacentHTML('beforeend', `<button class="etMcq" data-mcq="${item.id}">${t('5 practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න 5ක්')} →</button>`);
    draw();
    dialog.scrollTop = 0;
    task
      .querySelector('input, [data-choice], [data-switch], .cyAction')
      ?.focus({ preventScroll: true });
  }
  function tryStep(choice) {
    if (!action) return;
    if (!attempt(action, done, choice)) {
      errors++;
      find('.cyTrack .cyStars').outerHTML = rating(earned(errors));
      const feedback = workshopCorrection(action, choice, done, t);
      let correct;
      if (action.kind === 'tool') {
        const wrong = find('.cyTask [data-choice="' + choice + '"]');
        for (const pin of dialog.querySelectorAll('.cyScene [data-choice="' + choice + '"]'))
          pin.disabled = true;
        wrong.disabled = true;
        wrong.querySelector('span').textContent = '×';
        correct = find('.cyTask [data-choice="0"]');
        correct.querySelector('span').textContent = '✓';
      }
      showCorrection(find('.cyFeedback'), feedback, t, correct);
      return;
    }
    done.push(choice);
    tone(1);
    if (done.length < (action.count || 1)) {
      if (action.kind === 'place') {
        const b = find('.cyPlace [data-choice="' + choice + '"]');
        b.disabled = true;
        b.textContent = '✓';
      }
      find('.cyFeedback').textContent = done.length + ' / ' + action.count;
      draw();
      return;
    }
    step++;
    render();
  }
  dialog.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if ('mcq' in d) {
      dismiss?.pause();
      quiz.open(+d.mcq);
      return;
    }
    if ('tour' in d) {
      dismiss?.pause();
      const steps = workshopTour(t, {
        lesson: Boolean(dismiss), menu: !item, challenge, kind: action?.kind, won: !action,
      });
      tour.run(dialog, steps);
    } else if ('leave' in d) close();
    else if ('bench' in d) workbench(d.bench);
    else if ('menu' in d) menu();
    else if ('build' in d) learn(+d.build);
    else if ('overview' in d) learn(Math.max(next(), 0), false, true);
    else if ('learn' in d) learn(index, true);
    else if ('restart' in d) begin(index);
    else if (('switch' in d || 'toggle' in d) && action?.kind === 'switches') {
      const mask = Number(d.switch ?? d.toggle);
      value = action.toggle ? action.toggle(value, mask) : value ^ mask;
      draw();
    } else if ('trigger' in d && action?.pulseMs && !pulse) {
      b.disabled = true;
      pulse = setTimeout(() => {
        pulse = null;
        b.disabled = false;
        draw();
      }, action.pulseMs);
      draw();
    } else if ('check' in d) tryStep(value);
    else if ('choice' in d) tryStep(+d.choice);
    else if ('adjust' in d) adjust(+d.adjust);
    else if ('practice' in d) {
      close();
      practice(item);
    }
  };
  dialog.onkeydown = (e) => e.stopPropagation();
  dialog.oncancel = (e) => {
    e.preventDefault();
    if (dismiss) dismiss.resume();
    else if (item) menu();
    else close();
  };
  return {
    open,
    workbench,
    slug,
    mcqModel(id) {
      const action = builds.find((job) => job.id === id).actions[0];
      return model(id, 0, [], action.start ?? action.min ?? 0, false);
    },
    // The handbook can preview a station without unlocking a workshop or starting a scored job.
    demonstrate(id) {
      const station = builds.find((job) => job.id === id);
      if (!station || dismiss) return;
      open();
      find('.cyMain').hidden = true;
      dismiss = reader(dialog, { slug, item: station, model, t, still, review: true, close, start: close });
      dismiss.resume = close;
    },
    // The campus walkthrough previews the first unlocked job without attempting any steps.
    preview(screen) {
      if (!screen) {
        if (dialog.open) close();
        return;
      }
      if (!dialog.open) open(true);
      else menu();
      if (screen === 'lesson') learn(0, false, false, true);
      if (screen === 'bench') begin(0);
      return dialog;
    },
    focusTask() {
      onOpen();
      dialog.scrollTop = 0;
      find('.cyRange')?.focus({ preventScroll: true });
    },
    dispose() {
      closeBench?.();
      close();
      dialog.remove();
    },
  };
}
