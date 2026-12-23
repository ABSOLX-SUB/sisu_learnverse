import { ictWorkshops } from '../ict/workshops.js';
import { agricultureWorkshops } from '../ag/workshops.js';
import { jobs as environmentJobs, environmentCourse } from './environment.js';
import { environmentModel, environmentView, environmentCampus } from './environment-models.js';
import { jobs as internetJobs, internetCourse } from './internet.js';
import { internetModel, internetView, internetCampus } from './internet-models.js';
import { jobs as applicationsJobs, applicationsCourse } from './applications.js';
import { applicationsModel, applicationsView, applicationsCampus } from './applications-models.js';
import { jobs as osJobs, osCourse } from './os.js';
import { osModel, osView, osCampus } from './os-models.js';
import { jobs as hardwareJobs, hardwareCourse } from './hardware.js';
import { hardwareModel, hardwareView, hardwareCampus } from './hardware-models.js';
import { jobs as statisticsJobs, statisticsCourse } from './statistics.js';
import { statisticsModel, statisticsView, statisticsCampus } from './statistics-models.js';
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
import { areaModel, areaView } from './models.js';
import { paths } from './subject-paths.js';
import { index } from './guide.js';
import { outcomeWorkshop } from './outcome-lab.js';
import { digitalWorkshops } from './digital.js';

export function subjectWorkshops(source, t, openPython, openWeb) {
  const extra = outcomeWorkshop(source, t);
  if (source === 'it') return [...ictWorkshops(t, openPython, openWeb), ...digitalWorkshops(t), extra];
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
    {
      jobs: statisticsJobs,
      course: statisticsCourse,
      model: statisticsModel,
      view: statisticsView,
      campus: statisticsCampus,
      scrub: true,
      timing: { duration: 3, frame: 48 },
      intro: t(
        'Change one machine time and watch the mean move. Group 20 cycles, plot cumulative percentages and measure the spread of the middle half.',
        'යන්ත්‍රයේ එක් කාලයක් වෙනස් කර මධ්‍යන්‍යය වෙනස් වන හැටි බලමු. වාර 20 ක් කාණ්ඩ කර සමුච්චිත ප්‍රතිශත ප්‍රස්තාරයෙන් මැද 50% හි විසිරීම මනිමු.',
      ),
    },
    {
      jobs: hardwareJobs,
      course: hardwareCourse,
      model: hardwareModel,
      view: hardwareView,
      campus: hardwareCampus,
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Fit the parts of a computer, trace a mark from the keyboard to a file and choose devices for a ticket counter.',
        'පරිගණකයේ කොටස් සවි කර ලකුණක් යතුරු පුවරුවෙන් ගොනුවකට යන හැටි බලමු. ප්‍රවේශපත් කවුළුවකට උපකරණ තෝරමු.',
      ),
    },
    {
      jobs: osJobs,
      course: osCourse,
      model: osModel,
      view: osView,
      campus: osCampus,
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Start a Linux desktop, watch apps share memory and organise lab files with folders and commands.',
        'Linux වැඩතලය අරඹා යෙදුම් මතකය බෙදාගන්නා හැටි බලමු. ෆෝල්ඩර හා විධාන භාවිතයෙන් පරීක්ෂණ ගොනු සකසමු.',
      ),
    },
    {
      jobs: applicationsJobs,
      course: applicationsCourse,
      model: applicationsModel,
      view: applicationsView,
      campus: applicationsCampus,
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Turn 20 timing measurements into a report, a spreadsheet, a graph and a three-slide presentation.',
        'කාල මිනුම් 20 ක් ඇසුරෙන් වාර්තාවක්, පැතුරුම්පතක්, ප්‍රස්තාරයක් හා කදා තුනක ඉදිරිපත් කිරීමක් සාදමු.',
      ),
    },
    {
      jobs: internetJobs,
      course: internetCourse,
      model: internetModel,
      view: internetView,
      campus: internetCampus,
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Trace a web request, verify a pump measurement and prepare a class email. All addresses and messages are simulated.',
        'වෙබ් ඉල්ලීමක් ගමන් කරන හැටි බලමු. පොම්පයේ මිනුම පරීක්ෂා කර පන්තියට විද්‍යුත් ලිපියක් සකසමු. ලිපින හා පණිවිඩ සියල්ල ආදර්ශ පමණි.',
      ),
    },
    {
      jobs: environmentJobs,
      course: environmentCourse,
      model: environmentModel,
      view: environmentView,
      campus: environmentCampus,
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Follow water through a forest, compare samples and investigate air and soil. Read rain gauges and measure how much waste a school can prevent.',
        'වනාන්තරයේ ජල චක්‍රය බලමු. ජලය, වාතය හා පස විමසා වැසි මාන කියවමු. පාසලේ අපද්‍රව්‍ය අඩු කළ හැකි ප්‍රමාණය ගණනය කරමු.',
      ),
    },
  ];

  if (source === 'science')
    return workshops.map((lab, i) => ({ ...lab, name: index[i].en + '~' + index[i].si }));
  const lessons = new Map(
    workshops.flatMap((lab) => lab.jobs.map((job) => [job.id, { job, lab }])),
  );
  const groups = paths[source].map(([name, ...ids]) => ({
    name,
    jobs: ids.map((id) => lessons.get(id).job),
    labFor: (job) => lessons.get(job.id).lab,
  }));
  if (extra) groups.push(extra);
  if (source === 'agriculture') return [...agricultureWorkshops(t), ...groups];
  return groups;
}
