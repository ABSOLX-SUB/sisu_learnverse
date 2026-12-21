import { workshop } from './manufacturing-art.js';
import { machines } from './machines-art.js';
import { analogue } from './analogue-art.js';
import { digital } from './digital-art.js';
import { fluid } from './fluid-art.js';
import { survey } from './survey-art.js';
import { waterScene } from './water-art.js';

// Every lesson diagram is a whole scene redrawn from the slider position.
const scene = (kind, draw) => (i, t, move) => move((p) => draw(kind, i, t, p), draw(kind, i, t), 'html');
export const views = {
  ...Object.fromEntries(
    ['windings', 'rotatingField', 'conversion', 'transformers'].map((kind) => [kind, scene(kind, machines)]),
  ),
  ...Object.fromEntries(['waterPath', 'clearance', 'hydraulics'].map((kind) => [kind, scene(kind, fluid)])),
  ...Object.fromEntries(['pipeFit', 'branch', 'collection'].map((kind) => [kind, scene(kind, waterScene)])),
  ...Object.fromEntries(['logicGates', 'memory', 'timer', 'counting'].map((kind) => [kind, scene(kind, digital)])),
  ...Object.fromEntries(['fieldSketch', 'triangle', 'level', 'rays'].map((kind) => [kind, scene(kind, survey)])),
  ...Object.fromEntries(
    ['fabrication', 'assembly', 'inspection', 'production'].map((kind) => [kind, scene(kind, workshop)]),
  ),
  ...Object.fromEntries(
    ['semiconductors', 'powerSupply', 'lightSwitch', 'amplifiers'].map((kind) => [kind, scene(kind, analogue)]),
  ),
};
export function illustration(kind, i, t, view) {
  const tracks = [];
  const move = (at, html, attribute = 'transform') => {
    const index = tracks.push({ at, attribute }) - 1;
    return `<g data-track="${index}">${html}</g>`;
  };
  const art = views[kind](i, t, move, view);
  return { art, tracks };
}
export function animateLesson(visual, kind, i, t, view) {
  const { art, tracks } = illustration(kind, i, t, view);
  visual.innerHTML = `<svg viewBox="0 0 640 414" aria-hidden="true">${art}</svg>`;
  for (const track of visual.querySelectorAll('[data-track]')) {
    const entry = tracks[+track.dataset.track];
    entry.node = entry.attribute === 'd' ? track.firstElementChild : track;
  }
  // Full scenes fill the frame edge to edge.
  visual.classList.toggle(
    'thScene',
    tracks.some((track) => track.attribute === 'html'),
  );
  return (p) => {
    for (const { node, at, attribute } of tracks)
      if (attribute === 'html') node.innerHTML = at(p);
      else node.setAttribute(attribute, at(p));
  };
}
