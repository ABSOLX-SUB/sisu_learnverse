import { agUnits } from './guide.js';
import { developmentCourse, jobs } from './development.js';
import { developmentModel, developmentView, developmentCampus } from './development-models.js';
import { developmentBank } from './development-quiz.js';
import { lessonQuestions } from '../sft/quiz.js';

import { climateCourse, jobs as climateJobs } from './climate.js';
import { climateBank } from './climate-quiz.js';
import { climateModel, climateView, climateCampus } from './climate-models.js';
import { soilCourse, jobs as soilJobs } from './soil.js';
import { soilBank } from './soil-quiz.js';
import { soilModel, soilCampus, soilView } from './soil-models.js';

import { nutritionCourse, jobs as nutritionJobs } from './nutrition.js';
import { nutritionBank } from './nutrition-quiz.js';
import { nutritionModel, nutritionView, nutritionCampus } from './nutrition-models.js';

import { establishmentCourse, jobs as establishmentJobs } from './establishment.js';
import { establishmentBank } from './establishment-quiz.js';
import {
  establishmentModel,
  establishmentView,
  establishmentCampus,
} from './establishment-models.js';

import { irrigationCourse, jobs as irrigationJobs } from './irrigation.js';
import { irrigationBank } from './irrigation-quiz.js';
import { irrigationModel, irrigationView, irrigationCampus } from './irrigation-models.js';

import { physiologyCourse, jobs as physiologyJobs } from './physiology.js';
import { physiologyBank } from './physiology-quiz.js';
import { physiologyModel, physiologyView, physiologyCampus } from './physiology-models.js';

import { propagationCourse, jobs as propagationJobs } from './propagation.js';
import { propagationBank } from './propagation-quiz.js';
import { propagationModel, propagationView, propagationCampus } from './propagation-models.js';

import { breedingCourse, jobs as breedingJobs } from './breeding.js';
import { breedingBank } from './breeding-quiz.js';
import { breedingModel, breedingView, breedingCampus } from './breeding-models.js';

import { greenhouseCourse, jobs as greenhouseJobs } from './greenhouse.js';
import { greenhouseBank } from './greenhouse-quiz.js';
import { greenhouseModel, greenhouseView, greenhouseCampus } from './greenhouse-models.js';

import { soillessCourse, jobs as soillessJobs } from './soilless.js';
import { soillessBank } from './soilless-quiz.js';
import { soillessModel, soillessView, soillessCampus } from './soilless-models.js';

import { protectionCourse, jobs as protectionJobs } from './protection.js';
import { protectionBank } from './protection-quiz.js';
import { protectionModel, protectionView, protectionCampus } from './protection-models.js';

import { foodCourse, jobs as foodJobs } from './food.js';
import { foodBank } from './food-quiz.js';
import { foodModel, foodView, foodCampus } from './food-models.js';

import { postharvestCourse, jobs as postharvestJobs } from './postharvest.js';
import { postharvestBank } from './postharvest-quiz.js';
import { postharvestModel, postharvestView, postharvestCampus } from './postharvest-models.js';

import { livestockCourse, jobs as livestockJobs } from './livestock.js';
import { livestockBank } from './livestock-quiz.js';
import { livestockModel, livestockView, livestockCampus } from './livestock-models.js';

import { economicsCourse, jobs as economicsJobs } from './economics.js';
import { economicsBank } from './economics-quiz.js';
import { economicsModel, economicsView, economicsCampus } from './economics-models.js';

import { sustainabilityCourse, jobs as sustainabilityJobs } from './sustainability.js';
import { sustainabilityBank } from './sustainability-quiz.js';
import {
  sustainabilityModel,
  sustainabilityView,
  sustainabilityCampus,
} from './sustainability-models.js';

import { safetyCourse, jobs as safetyJobs } from './safety.js';
import { safetyModel, safetyCampus, safetyView } from './safety-models.js';
import { safetyBank } from './safety-quiz.js';

import { challengesCourse, jobs as challengesJobs } from './challenges.js';
import { challengesModel, challengesCampus, challengesView } from './challenges-models.js';
import { challengesBank } from './challenges-quiz.js';

export function agricultureWorkshops(t) {
  return [
    {
      jobs,
      course: developmentCourse,
      model: developmentModel,
      view: developmentView,
      campus: developmentCampus,
      questions: (job) => lessonQuestions(developmentBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.2, frame: 48 },
      intro: t(
        'Follow a harvest from field to mill. Which farm decisions make the biggest difference?',
        'කුඹුරේ සිට මෝල දක්වා අස්වැන්නේ ගමන බලමු. ගොවියාගේ තීරණවලින් ප්‍රතිඵල වෙනස් වන්නේ කෙසේද?',
      ),
    },
    {
      jobs: climateJobs,
      course: climateCourse,
      model: climateModel,
      view: climateView,
      campus: climateCampus,
      questions: (job) => lessonQuestions(climateBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Compare rainfall patterns, test how wind dries a cloth, measure rain and choose land for rice and pepper.',
        'වැසි රටා සසඳමු. සුළඟින් රෙදි වියළෙන හැටි බලමු. වැසි මැන වී හා ගම්මිරිස් සඳහා සුදුසු බිම් තෝරමු.',
      ),
    },
    {
      jobs: soilJobs,
      course: soilCourse,
      model: soilModel,
      view: soilView,
      campus: soilCampus,
      questions: (job) => lessonQuestions(soilBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Look beneath the surface. Compress a soil core, refill a root zone and test how mulch protects a slope.',
        'පස තුළ බලමු. පස් නියැදියක් තද කර මුල් කලාපයට ජලය සපයමු. වසුනෙන් බෑවුම රැකෙන හැටි බලමු.',
      ),
    },
    {
      jobs: nutritionJobs,
      course: nutritionCourse,
      model: nutritionModel,
      view: nutritionView,
      campus: nutritionCampus,
      questions: (job) => lessonQuestions(nutritionBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Compare leaf symptoms, read a fertiliser label and balance the nitrogen needs of a crop.',
        'පත්‍ර ලක්ෂණ සසඳමු. පොහොර ලේබලයක් කියවා බෝගයක නයිට්‍රජන් අවශ්‍යතාව ගණනය කරමු.',
      ),
    },
    {
      jobs: establishmentJobs,
      course: establishmentCourse,
      model: establishmentModel,
      view: establishmentView,
      campus: establishmentCampus,
      questions: (job) => lessonQuestions(establishmentBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Prepare a seedbed, compare tools and plan a field. How many seedlings will you need, and how many will take root?',
        'බීජ යහනක් සකසා උපකරණ සසඳමු. බිමට අවශ්‍ය පැළ ගණන හා සිටුවීමෙන් පසු පැළ පිහිටීම ගණනය කරමු.',
      ),
    },
    {
      jobs: irrigationJobs,
      course: irrigationCourse,
      model: irrigationModel,
      view: irrigationView,
      campus: irrigationCampus,
      questions: (job) => lessonQuestions(irrigationBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Time a tap, plan irrigation for a crop, find the low-flow dripper and see what happens when water cannot drain.',
        'කරාමයක ප්‍රවාහය මැන බෝගයට ජලය සැලසුම් කරමු. ජලය අඩුවෙන් ලැබෙන බිංදු විවරය සොයා ජලය නොබසින විට සිදුවන දේ බලමු.',
      ),
    },
    {
      jobs: physiologyJobs,
      course: physiologyCourse,
      model: physiologyModel,
      view: physiologyView,
      campus: physiologyCampus,
      questions: (job) => lessonQuestions(physiologyBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Balance carbon under three lamps, trace water and sugars, compare shoot tips and read a crop growth curve.',
        'ආලෝක මට්ටම් තුනකදී කාබන් තුලනය සොයමු. ජලය හා සීනි යන මඟ බලමු. අග්‍ර අංකුර සසඳා බෝග වර්ධන වක්‍රයක් කියවමු.',
      ),
    },
    {
      jobs: propagationJobs,
      course: propagationCourse,
      model: propagationModel,
      view: propagationView,
      campus: propagationCampus,
      questions: (job) => lessonQuestions(propagationBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Open a seed, test germination and align a graft in seven nursery activities.',
        'බීජයක කොටස් බලමු. බීජ කාණ්ඩ පරීක්ෂා කර බද්ධයක් ගළපමු. ස්ථාන හතකදී ප්‍රරෝහණය හා පැවැත්ම සසඳමු.',
      ),
    },
    {
      jobs: breedingJobs,
      course: breedingCourse,
      model: breedingModel,
      view: breedingView,
      campus: breedingCampus,
      questions: (job) => lessonQuestions(breedingBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 3, frame: 48 },
      intro: t(
        'Predict flower colours in 40 draws, compare harvests across seasons and explore a seed bank.',
        'වාර 40ක මල් වර්ණ ගැන අනාවැකි කියමු. කන්න දෙකක අස්වැන්න සසඳා බීජ බැංකුවක් බලමු.',
      ),
    },
    {
      jobs: greenhouseJobs,
      course: greenhouseCourse,
      model: greenhouseModel,
      view: greenhouseView,
      campus: greenhouseCampus,
      questions: (job) => lessonQuestions(greenhouseBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Open the roof vent and compare temperatures. How much closer does the greenhouse get to the air outside?',
        'වහලයේ කවුළුව විවෘත කර උෂ්ණත්ව සසඳමු. ගෘහය ඇතුළත හා පිටත උෂ්ණත්ව වෙනස කොපමණ අඩු වේද?',
      ),
    },
    {
      jobs: soillessJobs,
      course: soillessCourse,
      model: soillessModel,
      view: soillessView,
      campus: soillessCampus,
      questions: (job) => lessonQuestions(soillessBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Follow a thin film of nutrient solution past five plants. Compare how much water two growing media hold.',
        'පැළ පහක මුල් අසලින් පෝෂක ද්‍රාවණය ගලා යන හැටි බලමු. වගා මාධ්‍ය දෙකක් රඳවා ගන්නා ජල ප්‍රමාණ සසඳමු.',
      ),
    },
    {
      jobs: protectionJobs,
      course: protectionCourse,
      model: protectionModel,
      view: protectionView,
      campus: protectionCampus,
      questions: (job) => lessonQuestions(protectionBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Inspect leaves and insects, survey weeds and compare field records. Finish with a simulated water flow check.',
        'පත්‍ර හා කෘමීන් බලමු. වල් පැළ ගණන් කර ක්ෂේත්‍ර වාර්තා සසඳමු. අවසානයේ අතථ්‍ය ජල ප්‍රවාහය පරීක්ෂා කරමු.',
      ),
    },
    {
      jobs: foodJobs,
      course: foodCourse,
      model: foodModel,
      view: foodView,
      campus: foodCampus,
      questions: (job) => lessonQuestions(foodBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Read a food label, watch two apple slices change colour and choose packaging for dried fruit and fresh tomatoes.',
        'ආහාර ලේබලයක් කියවමු. ඇපල් කොටස් දෙකක වර්ණ වෙනස බලා වියළි පලතුරු හා නැවුම් තක්කාලි සඳහා ඇසුරුම් තෝරමු.',
      ),
    },
    {
      jobs: postharvestJobs,
      course: postharvestCourse,
      model: postharvestModel,
      view: postharvestView,
      campus: postharvestCampus,
      questions: (job) => lessonQuestions(postharvestBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Choose fruit for near and distant markets. Then follow a tomato truck and measure the losses at each stage.',
        'ළඟ හා දුර වෙළෙඳපොළ සඳහා පලතුරු තෝරන්න. ඉන්පසු තක්කාලි ලොරියේ ගමන අනුව එක් එක් අදියරේ හානිය මනින්න.',
      ),
    },
    {
      jobs: livestockJobs,
      course: livestockCourse,
      model: livestockModel,
      view: livestockView,
      campus: livestockCampus,
      questions: (job) => lessonQuestions(livestockBank[job.id].questions, job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Visit the dairy and poultry farms. Compare feed, track growth and spot changes in production records.',
        'කිරි හා කුකුළු ගොවිපොළ වෙත යමු. ආහාර සසඳා වර්ධනය හා නිෂ්පාදන වාර්තාවල වෙනස්කම් බලමු.',
      ),
    },
    {
      jobs: economicsJobs,
      course: economicsCourse,
      model: economicsModel,
      view: economicsView,
      campus: economicsCampus,
      questions: (job) => lessonQuestions(economicsBank[job.id].questions, job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Run a fruit stall, compare crop returns and find the sales needed to cover your costs.',
        'පලතුරු කුටියක් පවත්වා බෝගවල ලැබීම් සසඳන්න. වියදම් පියවීමට අවශ්‍ය විකුණුම් සොයන්න.',
      ),
    },
    {
      jobs: sustainabilityJobs,
      course: sustainabilityCourse,
      model: sustainabilityModel,
      view: sustainabilityView,
      campus: sustainabilityCampus,
      questions: (job) => lessonQuestions(sustainabilityBank[job.id].questions, job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Compare two farms by the water they use. Then plan three seasons of crops, water and labour on two plots.',
        'ජල භාවිතය අනුව ගොවිපොළ දෙකක් සසඳන්න. ඉන්පසු බිම් දෙකක කන්න තුනක් සඳහා බෝග, ජලය හා ශ්‍රමය සැලසුම් කරන්න.',
      ),
    },
    {
      jobs: safetyJobs,
      course: safetyCourse,
      model: safetyModel,
      view: safetyView,
      campus: safetyCampus,
      questions: (job) => lessonQuestions(safetyBank[job.id].questions, job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Plan a school visit. Spot four hazards on a model farm and decide how the adults in charge can protect visitors and workers.',
        'පාසල් සංචාරයක් සැලසුම් කරන්න. ආදර්ශ ගොවිපොළේ අනතුරු හතරක් සොයා අමුත්තන් හා සේවකයන් රැකීමට භාරකරුවන් කළ යුතු දේ තෝරන්න.',
      ),
    },
    {
      jobs: challengesJobs,
      course: challengesCourse,
      model: challengesModel,
      view: challengesView,
      campus: challengesCampus,
      questions: (job) => lessonQuestions(challengesBank[job.id].questions, job.code, t),
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
      intro: t(
        'Replan a crop after late rain, investigate pollination and test what a faster tractor could mean for the soil.',
        'වැසි පමාවට වගාව සැලසුම් කර පරාගණය විමසන්න. වේගවත් ට්‍රැක්ටරයක් පසට කෙසේ බලපායිදැයි සොයන්න.',
      ),
    },
  ].map((lab, i) => ({ ...lab, name: agUnits[i].en + '~' + agUnits[i].si }));
}
