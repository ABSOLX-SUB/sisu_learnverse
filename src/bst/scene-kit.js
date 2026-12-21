// Shared drawing helpers for the Biosystems workshop diagrams (viewBox 640 x 488).
import { ice, teal, gold, panel, seg, ease, mix, n, repeat, path, text, chip, defs } from '../et/structure-art.js';

export const line = '#08211f',
  steel = '#b9cdd9',
  slate = '#35606a',
  coral = '#ff7a6b',
  water = '#58b8e8',
  leaf = '#6fc45a',
  earth = '#8c5a3a';
export const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
export const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
export const show = (u, html) => (u > 0 ? `<g opacity="${n(Math.min(1, u))}">${html}</g>` : '');
export const turn = (a, x, y, html) => `<g transform="rotate(${n(a)} ${n(x)} ${n(y)})">${html}</g>`;
// Progress inside step k: 0 at its start, 1 at its end.
export const at = (f, k) => Math.min(1, Math.max(0, f * 3 - k));
export const board =
  '<rect width="640" height="488" fill="#0f2d33"/>' +
  repeat(15, (i) => repeat(11, (j) => dot(24 + i * 42, 26 + j * 44, 1.3, ice, 'opacity=".13"')));
export const card = (x, y, w, h) => rect(x, y, w, h, panel, 14, `stroke="${ice}" stroke-opacity=".25"`);
export const outline = `stroke="${line}" stroke-width="3"`;
export const beaker = (x, y, w, h, fill, level = 0.7) =>
  rect(x + 3, y + h * (1 - level), w - 6, h * level - 3, fill, 3) +
  path(`M${x} ${y}V${y + h}H${x + w}V${y}`, line, 8, 'none', 'stroke-linejoin="round"') +
  path(`M${x} ${y}V${y + h}H${x + w}V${y}`, steel, 3.5, 'none', 'stroke-linejoin="round"');
export { ice, teal, gold, panel, seg, ease, mix, n, repeat, path, text, chip, defs };
