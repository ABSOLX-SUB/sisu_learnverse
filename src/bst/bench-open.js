import { openPhEc } from './ph-ec.js';
import { openPhMeter } from './ph-meter.js';
import { openMunsell } from './munsell.js';
import { openDensity } from './density.js';
import { openLevel } from './level.js';
import { openChain } from './chain.js';
import { openRl } from './rl.js';
import { openWq } from './wq.js';
import { openWp } from './wp.js';
import { openClear } from './clear.js';
import { openLayer } from './layer.js';
import { openTissue } from './tc.js';
import { openBud } from './bud.js';
import { openCleft } from './cleft.js';
import { openPaperPot } from './lesson-open.js';
import { openNurseryBag } from './lesson-open.js';
import { openSeedTrays } from './lesson-open.js';
import { openAquarium } from './lesson-open.js';
import { openFeedMix } from './lesson-open.js';
import { openLiveFeed } from './lesson-open.js';
import { openPlantPacks } from './lesson-open.js';
import { openIncubator } from './lesson-open.js';
import { openBrooder } from './lesson-open.js';
import { openMilkAcidity } from './lesson-open.js';
import { openMilkDensity } from './lesson-open.js';
import { openJuiceRecords } from './lesson-open.js';
import { openCabbagePh } from './lesson-open.js';
import { openBlanching } from './lesson-open.js';
import { openPasteurGraph } from './lesson-open.js';
import { openFoodLabel } from './lesson-open.js';
import { openPowderRecords } from './lesson-open.js';
import { openHarvestMaturity } from './lesson-open.js';
import { openRefractometer } from './lesson-open.js';
import { openLatexGel } from './lesson-open.js';
import { openCentrifugalPump } from './lesson-open.js';
import { openDripLine } from './lesson-open.js';
import { openKnapsackSprayer } from './lesson-open.js';
import { openPistonCrank } from './lesson-open.js';
import { openSeriesLed } from './lesson-open.js';
import { openParallelLed } from './lesson-open.js';
import { openAutoIrrigation } from './lesson-open.js';
import { openOrchidPot } from './lesson-open.js';
import { openCutFoliage } from './lesson-open.js';
import { openAnthuriumPack } from './lesson-open.js';
import { openCentrepiece } from './lesson-open.js';
import { openHomeGarden } from './lesson-open.js';
// Launchers for the benches listed in benches.js, keyed by direct-link id.
export const bstOpeners = {
  'bst-ph-ec': openPhEc,
  'bst-ph-meter': openPhMeter,
  'bst-munsell': openMunsell,
  'bst-density': openDensity,
  'bst-level': openLevel,
  'bst-chain': openChain,
  'bst-rl': openRl,
  'bst-water': openWq,
  'bst-water-ph': openWp,
  'bst-clarify': openClear,
  'bst-air-layer': openLayer,
  'bst-tissue': openTissue,
  'bst-bud-graft': openBud,
  'bst-cleft-graft': openCleft,
  'bst-paper-pot': openPaperPot,
  'bst-nursery-bag': openNurseryBag,
  'bst-seed-trays': openSeedTrays,
  'bst-aquarium': openAquarium,
  'bst-feed-mix': openFeedMix,
  'bst-live-feed': openLiveFeed,
  'bst-plant-packs': openPlantPacks,
  'bst-incubator': openIncubator,
  'bst-brooder': openBrooder,
  'bst-milk-acidity': openMilkAcidity,
  'bst-milk-density': openMilkDensity,
  'bst-juice-records': openJuiceRecords,
  'bst-cabbage-ph': openCabbagePh,
  'bst-blanching': openBlanching,
  'bst-pasteur-graph': openPasteurGraph,
  'bst-food-label': openFoodLabel,
  'bst-powder-records': openPowderRecords,
  'bst-harvest-maturity': openHarvestMaturity,
  'bst-refractometer': openRefractometer,
  'bst-latex-gel': openLatexGel,
  'bst-centrifugal-pump': openCentrifugalPump,
  'bst-drip-line': openDripLine,
  'bst-knapsack-sprayer': openKnapsackSprayer,
  'bst-piston-crank': openPistonCrank,
  'bst-series-led': openSeriesLed,
  'bst-parallel-led': openParallelLed,
  'bst-auto-irrigation': openAutoIrrigation,
  'bst-orchid-pot': openOrchidPot,
  'bst-cut-foliage': openCutFoliage,
  'bst-anthurium-pack': openAnthuriumPack,
  'bst-centrepiece': openCentrepiece,
  'bst-home-garden': openHomeGarden,
};
