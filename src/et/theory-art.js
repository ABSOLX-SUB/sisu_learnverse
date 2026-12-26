// Foundation lesson drawings. Each scene is a pure function of the scrub position.
import { structure } from './structure-art.js';
import { motoring } from './auto-art.js';
export { position } from './auto-art.js';

export const diagram = (kind, i, t, p) =>
  kind === 'building' || kind === 'tech' ? structure(kind, i, t, p) : motoring(kind, i, t, p);
