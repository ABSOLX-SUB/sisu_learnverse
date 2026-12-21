// Animated workshop diagrams, drawn as pure functions of the demo position f (0 to 1).
// Each diagram has three steps, one per third of the demo, with its own captions.
import { defs } from './scene-kit.js';
import { soil } from './soil-scenes.js';
import { survey } from './survey-scenes.js';
import { waterQuality } from './water-scenes.js';
import { plants } from './plant-scenes.js';
import { aqua } from './aqua-scenes.js';
import { poultry } from './poultry-scenes.js';

// Zone, then job id. Entry 0 is the workshop overview.
const scenes = { 1: soil, 2: survey, 3: waterQuality, 4: plants, 5: aqua, 6: poultry };
// Returns the diagram for a workshop (job 0) or one of its practicals, or null where none is drawn yet.
export function workshopScene(zone, job, t, f = 0) {
  const entry = scenes[zone]?.[job || 0] || scenes[zone]?.[0];
  if (!entry) return null;
  return { art: defs + entry.draw(t, Math.min(1, Math.max(0, f))), steps: entry.steps };
}
export const drawn = Object.entries(scenes).flatMap(([zone, list]) => Object.keys(list).map((job) => [+zone, +job]));
