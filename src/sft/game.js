import { fieldLab } from '../bst/field-lab.js';
import { drawer } from '../et/projection.js';
import { practicalQuiz } from '../et/quiz.js';
import { guide, tourButton } from '../et/tour.js';
import { jobs as coordinatesJobs, coordinatesCourse } from './coordinates.js';
import { coordinatesModel, coordinatesView, coordinatesCampus } from './coordinates-models.js';
import { jobs as naturalJobs, naturalCourse } from './natural.js';
import { naturalModel, naturalView, naturalCampus } from './natural-models.js';
import { jobs as industryJobs, industryCourse } from './industry.js';
import { industryModel, industryView, industryCampus } from './industry-models.js';
import { jobs as fluidsJobs, fluidsCourse } from './fluids.js';
import { fluidsModel, fluidsView, fluidsCampus } from './fluids-models.js';
import { jobs as elasticityJobs, elasticityCourse } from './elasticity.js';
import { elasticityModel, elasticityView, elasticityExhibits } from './elasticity-models.js';
import { jobs as polymersJobs, polymersCourse } from './polymers.js';
import { polymersModel, polymersView, polymersExhibits } from './polymers-models.js';
import { jobs as biomoleculesJobs, biomoleculesCourse } from './biomolecules.js';
import { biomoleculesModel, biomoleculesView, biomoleculesCampus } from './biomolecules-models.js';
import { jobs as kineticsJobs, kineticsCourse } from './kinetics.js';
import { kineticsModel, kineticsView, kineticsExhibits } from './kinetics-models.js';
import { jobs as thermochemistryJobs, thermochemistryCourse } from './thermochemistry.js';
import {
  thermochemistryModel,
  thermochemistryView,
  thermochemistryExhibits,
} from './thermochemistry-models.js';
import { jobs as thermalJobs, thermalCourse } from './thermal.js';
import { thermalModel, thermalView, thermalExhibits } from './thermal-models.js';
import { jobs as electricityJobs, electricityCourse } from './electricity.js';
import { electricityModel, electricityView, electricityCampus } from './electricity-models.js';
import { jobs as rotationJobs, rotationCourse } from './rotation.js';
import { rotationModel, rotationView, rotationExhibits } from './rotation-models.js';
import { jobs as trigJobs, trigCourse } from './trig.js';
import { trigModel, trigView, trigExhibits } from './trig-models.js';
import { jobs as energyJobs, energyCourse } from './energy.js';
import { energyModel, energyView, energyExhibits } from './energy-models.js';
import { jobs as forcesJobs, forcesCourse } from './forces.js';
import { forcesModel, forcesView, forcesCampus } from './forces-models.js';
import { jobs as livingJobs, livingCourse } from './living.js';
import { livingModel, livingView, livingCampus } from './living-models.js';
import { jobs as pythagorasJobs, pythagorasCourse } from './pythagoras.js';
import { pythagorasModel, pythagorasView, exhibits } from './pythagoras-models.js';
import { jobs as measurementJobs, measurementCourse } from './measurement.js';
import { measurementModel, measurementView, measurementExhibits } from './measurement-models.js';
import { jobs as areaJobs, areaCourse } from './area.js';
import { areaModel, areaView, campusModel } from './models.js';
import { questions } from './quiz.js';
import { allJobs, unlocked, totals, award } from './progress.js';
import { index, contents, pad } from './guide.js';
import './game.css';

export function science(page, { learner, medium, persist, tone, still, storage, safe, solar }) {
  const si = medium === 'si',
    t = (en, s = en) => (si ? s : en),
    tr = (s) => t(...s.split('~'));
  const save = (learner.sft ??= { scores: {}, mcq: {} });
  const scores = save.scores,
    tour = guide(t, si);
  const workshops = [
    {
      jobs: areaJobs,
      course: areaCourse,
      model: areaModel,
      view: areaView,
      intro: t(
        'Start with the floor plan. Complete each practical to unlock the next station.',
        'බිම් සැලැස්මෙන් අරඹන්න. ඊළඟ ස්ථානය විවෘත කිරීමට එක් එක් ප්‍රායෝගිකය සම්පූර්ණ කරන්න.',
      ),
    },
    {
      jobs: measurementJobs,
      course: measurementCourse,
      model: measurementModel,
      view: measurementView,
      exhibits: measurementExhibits,
      intro: t(
        'Start with a ruler. Complete each practical to unlock precision instruments and the pendulum lab.',
        'කෝදුවෙන් අරඹන්න. එක් එක් ප්‍රායෝගිකය නිම කර සූක්ෂ්ම මිනුම් උපකරණ හා අවලම්බ පරීක්ෂණය විවෘත කරගන්න.',
      ),
    },
    {
      jobs: pythagorasJobs,
      course: pythagorasCourse,
      model: pythagorasModel,
      view: pythagorasView,
      exhibits,
      intro: t(
        'Mark a rope, compare square areas and adjust a hinged frame. Finish each practical to unlock the next.',
        'නූලක් ලකුණු කර, වර්ගඵල සසඳා, රාමුවක මුල්ල සෘජු කරමු. එක් එක් ප්‍රායෝගිකය අවසන් කර ඊළඟ එක විවෘත කරගන්න.',
      ),
    },
    {
      jobs: livingJobs,
      course: livingCourse,
      model: livingModel,
      view: livingView,
      campus: livingCampus,
      intro: t(
        'Start at the centre with two cells. Complete each activity to unlock the next station, from food science to pollination.',
        'මැද ඇති සෛල දෙකෙන් අරඹන්න. එක් එක් ක්‍රියාකාරකම නිම කර ආහාර විද්‍යාවේ සිට පරාගණය දක්වා ඊළඟ ස්ථානය විවෘත කරගන්න.',
      ),
    },
    {
      jobs: forcesJobs,
      course: forcesCourse,
      model: forcesModel,
      view: forcesView,
      campus: forcesCampus,
      intro: t(
        'Follow a trolley through three gates, measure friction and combine forces. Then try a door hinge and balance a beam.',
        'දොරටු තුනක් හරහා කරත්තය යන අයුරු බලමු. ඝර්ෂණය මැන බල දෙකක් එකතු කරමු. ඉන්පසු දොරක ඝූර්ණය සොයා කදම්බයක් සමතුලිත කරමු.',
      ),
    },
    {
      jobs: energyJobs,
      course: energyCourse,
      model: energyModel,
      view: energyView,
      exhibits: energyExhibits,
      intro: t(
        'Lift a book onto a shelf, race two motors and follow the energy of a falling book. Finish each practical to unlock the next.',
        'පොතක් රාක්කයකට ඔසවා, මෝටර් දෙකක ජවය සසඳා, වැටෙන පොතක ශක්ති වෙනස බලමු. ඊළඟ ප්‍රායෝගිකය විවෘත කිරීමට පෙර එක නිම කරන්න.',
      ),
    },
    {
      jobs: trigJobs,
      course: trigCourse,
      model: trigModel,
      view: trigView,
      exhibits: trigExhibits,
      intro: t(
        'Turn a hinged arm to compare angles, measure a tree from two positions and use a thread to find the length of an arc.',
        'බාහුව හරවා කෝණ සසඳමු. ස්ථාන දෙකක සිට ගසක උස මැන නූලකින් චාප දිග සොයමු.',
      ),
    },
    {
      jobs: rotationJobs,
      course: rotationCourse,
      model: rotationModel,
      view: rotationView,
      exhibits: rotationExhibits,
      timing: { duration: 2.8, frame: 35 },
      intro: t(
        'Time a wheel, slide weights along a bar and power a flywheel. Complete each experiment to unlock the next.',
        'රෝදයක වට කාලය මැන, දණ්ඩක් මත ස්කන්ධ ගෙන යමින් ජව රෝදයක ශක්තියත් සොයමු. එක් පරීක්ෂණයක් නිම කර ඊළඟ එක විවෘත කරගන්න.',
      ),
    },
    {
      jobs: electricityJobs,
      course: electricityCourse,
      model: electricityModel,
      view: electricityView,
      campus: electricityCampus,
      timing: { duration: 2.4, frame: 40 },
      intro: t(
        'Trace current through a circuit, compare energy use and explore magnetic induction. Finish each experiment to unlock the next.',
        'පරිපථයක ධාරාව ගලන අයුරු බලා ශක්ති වැය සසඳමු. චුම්බක ප්‍රේරණය අධ්‍යයනය කරමු. එක් පරීක්ෂණයක් නිම කර ඊළඟ එක විවෘත කරගන්න.',
      ),
    },
    {
      jobs: thermalJobs,
      course: thermalCourse,
      model: thermalModel,
      view: thermalView,
      exhibits: thermalExhibits,
      timing: { duration: 2.4, frame: 40 },
      intro: t(
        'Test a bridge joint, melt ice and compare two cooling curves. Finish each experiment to unlock the next.',
        'පාලමක පරතරය පරීක්ෂා කර, අයිස් දිය කර, සිසිලන වක්‍ර දෙකක් සසඳමු. එක් පරීක්ෂණයක් නිම කර ඊළඟ එක විවෘත කරගන්න.',
      ),
    },
    {
      jobs: thermochemistryJobs,
      course: thermochemistryCourse,
      model: thermochemistryModel,
      view: thermochemistryView,
      exhibits: thermochemistryExhibits,
      scrub: true,
      timing: { duration: 3, frame: 40 },
      intro: t(
        'Trace the drops on a cold bottle, explore water molecules and measure the heat of a reaction. Finish each experiment to unlock the next.',
        'සීතල බෝතලයක් මත ජල බිඳු ඇති වන අයුරු බලා ජල අණු අධ්‍යයනය කරමු. ප්‍රතික්‍රියාවක තාපය මනිමු. එකක් නිම කර ඊළඟ පරීක්ෂණය විවෘත කරගන්න.',
      ),
    },
    {
      jobs: kineticsJobs,
      course: kineticsCourse,
      model: kineticsModel,
      view: kineticsView,
      exhibits: kineticsExhibits,
      scrub: true,
      timing: { duration: 3, frame: 40 },
      intro: t(
        'Compare fizzing tablets, measure gas production and test a catalyst. Finish each experiment to unlock the next.',
        'බුබුළු පිට කරන පෙති සසඳා වායු නිපදවීම මනිමු. උත්ප්‍රේරකයක බලපෑම බලමු. එකක් නිම කර ඊළඟ පරීක්ෂණය විවෘත කරගන්න.',
      ),
    },
    {
      jobs: biomoleculesJobs,
      course: biomoleculesCourse,
      model: biomoleculesModel,
      view: biomoleculesView,
      campus: biomoleculesCampus,
      scrub: true,
      timing: { duration: 3, frame: 48 },
      intro: t(
        'Explore five molecules, read food test results and build a peptide. Then compare enzyme data and watch oil droplets separate.',
        'අණු පහක් හඳුනාගෙන ආහාර පරීක්ෂණවල ප්‍රතිඵල කියවා පෙප්ටයිඩයක් සාදමු. එන්සයිම දත්ත සසඳා තෙල් බිඳිති වෙන් වන අයුරු බලමු.',
      ),
    },
    {
      jobs: polymersJobs,
      course: polymersCourse,
      model: polymersModel,
      view: polymersView,
      exhibits: polymersExhibits,
      scrub: true,
      timing: { duration: 3, frame: 48 },
      intro: t(
        'Build a chain from ethene, sort plastics in water and test how a plasticiser changes the way PVC bends.',
        'එතීන්වලින් දාමයක් සාදා ජලයේදී ප්ලාස්ටික් වෙන් කරමු. සුනම්‍යකාරකයක් නිසා PVC නැමෙන ආකාරය වෙනස් වන සැටි බලමු.',
      ),
    },
    {
      jobs: elasticityJobs,
      course: elasticityCourse,
      model: elasticityModel,
      view: elasticityView,
      exhibits: elasticityExhibits,
      scrub: true,
      timing: { duration: 3, frame: 48 },
      intro: t(
        'Stretch a wire and compare two different diameters. Then load a spring and use the area under its graph to find the energy stored.',
        'කම්බියක් ඇද විෂ්කම්භ දෙකක බලපෑම සසඳමු. ඉන්පසු දුන්නකට භාරයක් යොදා ප්‍රස්තාරය යට වර්ගඵලයෙන් ගබඩා වූ ශක්තිය සොයමු.',
      ),
    },
    {
      jobs: fluidsJobs,
      course: fluidsCourse,
      model: fluidsModel,
      view: fluidsView,
      campus: fluidsCampus,
      scrub: true,
      timing: { duration: 3, frame: 48 },
      intro: t(
        'Compare pressure in water and oil. Lift a load, float a boat and track water as it speeds up in a narrow pipe.',
        'ජලයේ හා තෙල්වල පීඩනය සසඳමු. භාරයක් ඔසවා බෝට්ටුවක් පා කරමු. නළය පටු වන විට ජලයේ වේගය වැඩි වන හැටි බලමු.',
      ),
    },
    {
      jobs: industryJobs,
      course: industryCourse,
      model: industryModel,
      view: industryView,
      campus: industryCampus,
      scrub: true,
      timing: { duration: 3, frame: 48 },
      intro: t(
        'Organise a workbench and spot a temperature outside the target range. Test soap in hard water, compare fuel blends and press a sheet of recycled paper.',
        'වැඩබිම සකසා ඉලක්ක පරාසයෙන් පිටත උෂ්ණත්වය සොයමු. තද ජලයේ සබන් පරීක්ෂා කර ඉන්ධන මිශ්‍රණ සසඳමු. පල්පය තෙරපා කඩදාසි පත්‍රයක් සාදමු.',
      ),
    },
    {
      jobs: naturalJobs,
      course: naturalCourse,
      model: naturalModel,
      view: naturalView,
      campus: naturalCampus,
      scrub: true,
      timing: { duration: 3, frame: 48 },
      intro: t(
        'Match four plants to everyday products. Compare tea samples, measure the yield from dry peel and follow two colours as they separate on paper.',
        'ශාක හතරක් එදිනෙදා නිෂ්පාදන සමඟ ගළපමු. තේ සාම්පල සසඳා වියළි පොතුවල නිස්සාරණ ප්‍රතිශතය මනිමු. කඩදාසිය මත වර්ණ දෙකක් වෙන් වන හැටි බලමු.',
      ),
    },
    {
      jobs: coordinatesJobs,
      course: coordinatesCourse,
      model: coordinatesModel,
      view: coordinatesView,
      campus: coordinatesCampus,
      scrub: true,
      timing: { duration: 3, frame: 48 },
      intro: t(
        'Compare pipe routes, find the centre of a bridge and calibrate a sensor. Change the shape of a fence and follow the area on the graph.',
        'නළ මාර්ග සසඳා පාලමක මැද ලක්ෂ්‍යය සොයමු. සංවේදකයක් ක්‍රමාංකනය කරමු. වැටක හැඩය වෙනස් කර වර්ගඵලය ප්‍රස්තාරයෙන් බලමු.',
      ),
    },
  ];

  const unitTitle = (i) => t(index[i].en, index[i].si);
  let selected = 0;
  let { jobs } = workshops[selected];
  const title = t('Science for Technology', 'තාක්ෂණවේදය සඳහා විද්‍යාව');
  const gradeLabel = (g) => t('Grade ' + g, g + ' ශ්‍රේණිය'),
    back = t('Back to workshop', 'වැඩමුළුවට යන්න');
  const rating = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  const guideTitle = t('Guide contents', 'පොතේ පටුන'),
    quizTitle = t('Practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න');
  const solarTitle = t('Solar array', 'සූර්ය පැනල');

  const $ = (s) => page.querySelector(s);
  page.innerHTML = `<section class="shelf et bst sft" lang="${medium}">
 <div class="etTopLine"><a href="#game" class="etBack">← ${t('Practical World', 'ප්‍රායෝගික ලෝකය')}</a>
 <div class="etQuizLinks"><button data-index>${guideTitle}</button><button class="etMcq" data-quiz-list>${quizTitle}</button>${tourButton(t)}</div></div>
 <div class="etHead"><h1>${title}</h1><div class="etStats"></div></div>
 <div class="sfUnits" role="group" aria-label="${t('Workshop', 'වැඩමුළුව')}">${workshops.map((_, i) => `<button data-unit="${i}"><span>${pad(i + 1)}</span>${unitTitle(i)}</button>`).join('')}</div>
 <div class="etLayout">
 <div class="etScene etMap">
 <div class="etViewport">
 <div class="btArt"><canvas width="1092" height="832" role="img"></canvas><div class="etPins"></div></div>
 <span class="etMode"></span>
 <span class="etCaption">${t('Select a station', 'ස්ථානයක් තෝරන්න')}</span>
 <div class="etRotate"><button data-rotate="-1" aria-label="${t('Rotate left', 'වමට හරවන්න')}">↶</button><button data-rotate="1" aria-label="${t('Rotate right', 'දකුණට හරවන්න')}">↷</button></div></div></div>
 <section class="etPanel">
 <div class="etMenu"><div class="btKicker"></div><h2></h2><p></p></div>
 <div class="sfJobs"></div>
 <div class="sfActions"></div>
 <button class="sfSolar" data-solar><span>${t('Extra practice', 'අමතර පුහුණුව')}</span>${solarTitle} →</button>
 </section></div>
 <footer></footer>
 <dialog class="cyGame btGame" aria-labelledby="sfTitle"></dialog>
 <dialog class="sfExtra" aria-labelledby="sfExtraTitle"></dialog>
 </section>`;
  const root = $('.sft'),
    modal = $('.btGame'),
    extra = $('.sfExtra');
  const paint = drawer($('.etMap canvas'));
  let angle = 0,
    stop;
  const missions = allJobs.map((j, id) => {
    const [title, si] = j.name.split('~');
    return {
      id,
      entry: j,
      title,
      si,
      key: j.id,
      zone: workshops.findIndex((w) => w.jobs.includes(j)),
      code: j.code,
    };
  });
  const quiz = practicalQuiz(root, {
    learner,
    t,
    persist,
    safe,
    storage,
    missions,
    questions,
    districts: workshops.map((_, i) => [index[i].en, index[i].si]),
    best: (m) => save.mcq[m.key],
    saveQuiz(_, m, n) {
      save.mcq[m.key] = Math.max(n, save.mcq[m.key] ?? 0);
    },
    model: ({ entry, zone }) => {
      const lab = workshops[zone],
        course = lab.course(t);
      const [n, v] = course[entry.id].demo[1];
      return lab.model(entry.id, n, v).parts;
    },
    preview: t('Practical preview', 'ප්‍රායෝගික පෙරදසුන'),
    linkText: ({ entry }) =>
      unlocked(entry, scores)
        ? t('Open practical', 'ප්‍රායෝගිකයට')
        : t('View workshop', 'වැඩමුළුවට'),
    practice({ entry, zone }) {
      if (selected !== zone) selectUnit(zone);
      if (unlocked(entry, scores)) open(entry);
      else $('.sfActions button').focus();
    },
  });
  function map() {
    const { campus = campusModel, exhibits } = workshops[selected];
    const { parts, pins } = campus(angle, exhibits);
    paint(parts);
    $('.etPins').innerHTML = pins
      .map(
        ([x, y, label], i) =>
          `<button data-job="${jobs[i].id}" style="left:${x / 8.4}%;top:${y / 6.4}%" aria-label="${label} · ${tr(jobs[i].name)}" ${unlocked(jobs[i], scores) ? '' : 'disabled'}>${label}</button>`,
      )
      .join('');
  }
  function selectUnit(i, remember = true) {
    if (remember) {
      const url = new URL(location.href);
      url.searchParams.set('sft', String(i + 1));
      history.replaceState(history.state, '', url);
    }
    selected = i;
    jobs = workshops[i].jobs;
    angle = 0;
    const grade = gradeLabel(index[i].grade),
      unit = unitTitle(i),
      number = pad(i + 1);
    for (const button of root.querySelectorAll('[data-unit]'))
      button.setAttribute('aria-pressed', String(+button.dataset.unit === i));
    $('.etMap canvas').setAttribute('aria-label', unit);
    $('.etMode').textContent = grade + ' · ' + t('Unit ', 'ඒකකය ') + number;
    $('.etMenu .btKicker').textContent = t('Workshop ', 'වැඩමුළුව ') + number + ' · ' + grade;
    $('.etMenu h2').textContent = unit;
    $('.etMenu p').textContent = workshops[i].intro;
    $('.etPanel').scrollTop = 0;
    $('footer').textContent =
      'SFT Theory & Practice · ' +
      grade +
      ' · ' +
      (index[i].first === index[i].last
        ? t('Lesson ', 'පාඩම ') +
          jobs[0].code.slice(0, 2) +
          ' · ' +
          t('Page ', 'පිටුව ') +
          index[i].first
        : t('Lessons ', 'පාඩම් ') +
          jobs[0].code.replace(/[A-Z]$/, '') +
          '–' +
          jobs.at(-1).code +
          ' · ' +
          t('Pages ', 'පිටු ') +
          index[i].first +
          '–' +
          index[i].last);
    panel();
  }
  function panel() {
    const { count, xp, stars } = totals(scores, jobs);
    const next = jobs.find((j) => !scores[j.id]);
    $('.etStats').innerHTML =
      `${count} / ${jobs.length} ${t('complete', 'සම්පූර්ණයි')} <progress value="${count}" max="${jobs.length}"></progress><b>★ ${stars}/${3 * jobs.length} · ${xp} XP</b>${storage() ? '' : t('Session only', 'මෙම සැසියට පමණි')}`;
    $('.sfJobs').innerHTML = jobs
      .map(
        (j) => `<button class="etRow" data-job="${j.id}" ${unlocked(j, scores) ? '' : 'disabled'}>
 <i>${pad(jobs.indexOf(j) + 1)}</i><span><b>${tr(j.name)}</b><small>${t('Lesson ', 'පාඩම ')}${j.code} · ${t('Guide p. ', 'පිටුව ')}${j.page}</small></span>
 <small>${unlocked(j, scores) ? '<strong>' + rating(scores[j.id] || 0) + '</strong>' : t('Locked', 'අගුළු දමා ඇත')}</small><span>›</span></button>`,
      )
      .join('');
    $('.sfActions').innerHTML =
      `<button data-job="${(next ?? jobs[0]).id}">${!next ? t('Replay workshop', 'නැවත කරන්න') : count ? t('Continue', 'ඉදිරියට') : t('Start practical', 'ප්‍රායෝගිකය අරඹන්න')} →</button>`;
    map();
  }
  function close() {
    stop?.();
    stop = null;
    modal.close();
    modal.replaceChildren();
    panel();
    $('.sfActions button').focus({ preventScroll: true });
  }
  function open(job) {
    if (!unlocked(job, scores)) return;
    stop?.();
    modal.innerHTML = `<div class="cyBar"><button data-zone="0" aria-label="${back}">←</button><b id="sfTitle">${unitTitle(selected)}</b><span class="cyScore">${rating(scores[job.id] || 0)}</span></div><div class="cyMain"></div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    stop = fieldLab(modal, {
      workshopJobs: jobs,
      job,
      t,
      tr,
      still,
      rate: rating,
      customLab: workshops[selected],
      guide:
        gradeLabel(job.grade) + ' · ' + job.topic + ' · ' + t('Guide p. ', 'පිටුව ') + job.page,
      quizButton: () =>
        `<button class="btAgain" data-mcq="${allJobs.indexOf(job)}">${t('5 practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න 5ක්')} →</button>`,
      award(errors) {
        const result = award(job, scores, errors);
        persist();
        tone(2);
        return result;
      },
    });
    modal.querySelector('[data-begin]').focus({ preventScroll: true });
    modal.scrollTop = 0;
  }
  function showExtra(isGuide) {
    extra.innerHTML = `<div class="sfHeading"><h2 id="sfExtraTitle">${isGuide ? guideTitle : solarTitle}</h2><button data-dismiss aria-label="${t('Close', 'වසන්න')}">×</button></div><div class="sfBody"></div>`;
    if (isGuide) $('.sfBody').innerHTML = contents(t);
    else solar($('.sfBody'));
    extra.showModal();
    extra.scrollTop = 0;
  }
  modal.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  root.onclick = (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;
    const a = btn.dataset;
    if ('unit' in a) selectUnit(+a.unit);
    if ('rotate' in a) {
      angle += (+a.rotate * Math.PI) / 2;
      map();
    }
    if ('job' in a) open(jobs.find((j) => j.id === a.job));
    if ('zone' in a) close();
    if ('quizList' in a) quiz.list(selected);
    if ('mcq' in a) quiz.open(+a.mcq);
    if ('index' in a || 'solar' in a) showExtra('index' in a);
    if ('dismiss' in a) extra.close();
    if ('tour' in a)
      tour.run(root, [
        {
          selector: '.etMap',
          title: unitTitle(selected),
          body: t(
            'Rotate the site with the arrows. Each numbered pin matches a practical in the list.',
            'ඊතලවලින් පරිශ්‍රය හරවන්න. එක් එක් අංකය ලැයිස්තුවේ ප්‍රායෝගිකයකට අදාළයි.',
          ),
        },
        {
          selector: '.sfJobs',
          title: t('Start at station 01', '01 ස්ථානයෙන් අරඹන්න'),
          body: t(
            'Watch the model, then start the practical. Move a slider or choose an answer. Read the explanation and retry any missed step.',
            'ආකෘතිය නරඹා ප්‍රායෝගිකය අරඹන්න. අගය සකසන්න හෝ පිළිතුරක් තෝරන්න. වැරදුණු විට පැහැදිලි කිරීම කියවා නැවත උත්සාහ කරන්න.',
          ),
        },
        {
          selector: '.etStats',
          title: t('Stars and XP', 'තරු සහ XP'),
          body: t(
            'Earn up to three stars and 100 XP per practical. A replay can improve your best score.',
            'ප්‍රායෝගිකයකට තරු තුනක් හා XP 100 ක් දක්වා ලබාගන්න. නැවත කර හොඳම ලකුණු වැඩි කරගන්න.',
          ),
        },
        {
          selector: '[data-quiz-list]',
          title: quizTitle,
          body: t(
            'Try five questions per activity. Quiz results are recorded separately.',
            'එක් ක්‍රියාකාරකමකට ප්‍රශ්න පහක් පුහුණු වන්න. ප්‍රතිඵල වෙනම සටහන් වේ.',
          ),
        },
      ]);
  };
  const requested = Number(new URLSearchParams(location.search).get('sft')) - 1;
  selectUnit(workshops[requested] ? requested : 0, false);
  return () => {
    stop?.();
    tour.dispose();
    quiz.dispose();
    modal.close();
    extra.close();
  };
}
