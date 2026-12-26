import test from 'node:test';
import assert from 'node:assert/strict';
import { blueprint, project } from './src/et/projection.js';

function sample(parts, at) {
  const width = 420;
  const pixels = new Uint8ClampedArray(width * 320 * 4);
  const depth = new Float32Array(width * 320);
  blueprint(parts, pixels, depth, width);
  const [x, y] = project(at, width / 840);
  const offset = 4 * (Math.round(x) + width * Math.round(y));
  return pixels.slice(offset, offset + 4);
}

test('a movable part casts a shadow that follows its position on the worktop', () => {
  const bench = [0, -0.1, 0, 5, 0.2, 3, '9fbfc9', -1, 0];
  const peg = (x) => [x, 0.8, 0, 0.4, 1.6, 0.4, '91a9ba', 1, 0];
  const at = [0.67, 0, -0.44];
  const lit = sample([bench], at);
  assert.ok(sample([bench, peg(0)], at)[0] < lit[0] - 30);
  assert.deepEqual(sample([bench, peg(-1.5)], at), lit);
});

test('glass reveals the sample inside regardless of part order', () => {
  const sleeve = [0, 1.5, 0, 1.26, 3, 1.26, '6bb0c9', 1, 0, 0, 0.18];
  const sand = [0, 0.8, 0, 1.19, 1.6, 1.19, 'eca852', 1, 0];
  const at = [0, 1, 0];
  const empty = sample([sleeve], at);
  assert.ok(empty[3] > 0 && empty[3] < 180);
  const filled = sample([sleeve, sand], at);
  assert.deepEqual(filled, sample([sand, sleeve], at));
  assert.equal(filled[3], 255);
  assert.ok(filled[0] > filled[2]);
});
