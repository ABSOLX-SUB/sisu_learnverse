import { ictUnits, ictCount } from '../ict/guide.js';
import { agUnits, agCount } from '../ag/guide.js';
import { outcomes } from './outcomes.js';
// Choose activities by concept, independent of their order in the SFT handbook.
// Each row is a workshop. Its practicals unlock in the order shown here.
export const paths = {
  chemistry: [
    ['States of matter~පදාර්ථයේ අවස්ථා', 'phaseChamber', 'coldBottle'],
    ['Heat of reaction~ප්‍රතික්‍රියා තාපය', 'reactionCup', 'insulatedCups'],
    ['Reaction rates~ප්‍රතික්‍රියා ශීඝ්‍රතාව', 'tabletRace', 'gasSyringe', 'energyBarrier'],
    ['Organic chemistry~කාබනික රසායනය', 'groupLens', 'oilLayers'],
    ['Biomolecules~ජෛව අණු', 'sugarClues', 'peptideLinks', 'rateChart'],
    ['Polymers~බහුඅවයවික', 'peChain', 'flexBench', 'floatSort'],
    ['Separation techniques~වෙන් කිරීමේ ක්‍රම', 'inkTrail', 'teaYield'],
    ['Industrial chemistry~කාර්මික රසායනය', 'processLog', 'soapSamples', 'paperMill'],
  ],
  physics: [
    ['Measurement~මිනුම්', 'calipers', 'paper', 'pendulum'],
    ['Motion and friction~චලිතය හා ඝර්ෂණය', 'trolley', 'friction'],
    ['Forces and equilibrium~බලය හා සමතුලිතතාව', 'balance', 'vectors', 'hinge'],
    ['Work and energy~කාර්යය හා ශක්තිය', 'bookLift', 'twinHoists', 'bookDrop'],
    ['Rotation~භ්‍රමණය', 'flywheelDrive', 'wheelTimer', 'slidingMasses'],
    ['Electric circuits~විද්‍යුත් පරිපථ', 'ohmBench', 'splitCurrent', 'energyBill'],
    ['Electromagnetism~විද්‍යුත් චුම්බකත්වය', 'magneticDrive', 'turnsRatio'],
    ['Heat~තාපය', 'iceLab', 'bridgeJoint', 'insulatedCups'],
    ['Elasticity~ප්‍රත්‍යාස්ථතාව', 'springWork', 'tensileTest', 'wirePair'],
    ['Fluids~තරල', 'hydraulicLift', 'buoyantLoad', 'depthProbes', 'venturiFlow'],
  ],
  maths: [
    ['Plane geometry~තල ජ්‍යාමිතිය', 'squares', 'rope', 'frame'],
    ['Mensuration~මිතිකරණය', 'sheet', 'tank', 'tiles'],
    ['Trigonometry~ත්‍රිකෝණමිතිය', 'treeSurvey', 'angleBoard', 'sectorWheel'],
    ['Coordinates and lines~ඛණ්ඩාංක හා සරල රේඛා', 'pipeRoute', 'bridgeCentre', 'sensorLine'],
    ['Optimisation~ප්‍රශස්තකරණය', 'fencePlot'],
    ['Vectors and moments~දෛශික හා ඝූර්ණ', 'vectors', 'hinge', 'balance'],
    ['Applied mechanics~ව්‍යවහාරික යාන්ත්‍ර විද්‍යාව', 'trolley', 'friction', 'bookDrop'],
    ['Statistics~සංඛ්‍යානය', 'cycleTimes', 'timeBins', 'quartileGauge'],
  ],
  biology: [
    ['Cell structure~සෛල ව්‍යුහය', 'cells', 'sources'],
    ['Plant transport~ශාකවල පරිවහනය', 'stems', 'plantlets'],
    ['Biological molecules~ජෛව අණු', 'peptideLinks', 'sugarClues', 'oilLayers'],
    ['Enzyme activity~එන්සයිම ක්‍රියාකාරිත්වය', 'rateChart'],
    ['Ecology~පරිසර විද්‍යාව', 'runoff', 'animals'],
    ['Plant products~ශාක නිෂ්පාදන', 'plantGallery', 'teaYield'],
  ],
  agriculture: [
    ['Soil conservation~පාංශු සංරක්ෂණය', 'runoff'],
    ['Plant growth~ශාක වර්ධනය', 'stems', 'plantlets'],
    ['Farm animals~ගොවිපළ සතුන්', 'animals'],
    ['Crop products~බෝග නිෂ්පාදන', 'plantGallery', 'teaYield'],
    ['Farm surveying~ගොවිපළ මැනීම', 'treeSurvey', 'rope', 'fencePlot'],
    ['Water storage~ජල ගබඩා කිරීම', 'tank', 'depthProbes'],
    ['Irrigation systems~වාරිමාර්ග පද්ධති', 'pipeRoute', 'venturiFlow'],
    ['Farm records~ගොවිපළ වාර්තා', 'cycleTimes', 'timeBins', 'quartileGauge'],
  ],
  'ol-science': [
    ['Measurements~මිනුම්', 'paper', 'calipers'],
    ['Life processes~ජීව ක්‍රියාවලි', 'cells', 'stems'],
    ['Matter~පදාර්ථය', 'phaseChamber', 'coldBottle', 'floatSort'],
    ['Forces and motion~බලය හා චලිතය', 'trolley', 'friction', 'balance'],
    ['Heat transfer~තාප හුවමාරුව', 'insulatedCups', 'bridgeJoint'],
    ['Electricity~විදුලිය', 'ohmBench', 'energyBill'],
    ['Mixtures~මිශ්‍රණ', 'inkTrail', 'oilLayers'],
    ['Environment~පරිසරය', 'runoff', 'animals'],
  ],
  'ol-maths': [
    ['Area and volume~වර්ගඵලය හා පරිමාව', 'tiles', 'tank', 'sheet'],
    ['Right triangles~සෘජුකෝණී ත්‍රිකෝණ', 'rope', 'squares', 'frame'],
    ['Angles and arcs~කෝණ හා චාප', 'angleBoard', 'sectorWheel'],
    ['Heights and distances~උස හා දුර', 'treeSurvey', 'pipeRoute'],
    ['Graphs~ප්‍රස්තාර', 'sensorLine', 'fencePlot'],
    ['Data handling~දත්ත හැසිරවීම', 'cycleTimes', 'timeBins'],
  ],
};

export function campusLabel(source, medium) {
  const path = paths[source];
  if (!path && source !== 'it') return;
  const extra = outcomes[source] ? 1 : 0;
  const ag = source === 'agriculture';
  const count = (path?.length ?? 6 + ictUnits.length) + extra + (ag ? agUnits.length : 0);
  const practicals = path
    ? path.reduce((n, group) => n + group.length - 1, extra + (ag ? agCount : 0))
    : count - ictUnits.length + ictCount;
  return medium === 'si'
    ? 'වැඩමුළු ' + count + ' · ප්‍රායෝගික ' + practicals
    : count + ' workshops · ' + practicals + ' practicals';
}
