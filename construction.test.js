import test from 'node:test';
import assert from 'node:assert/strict';
import { builds } from './src/et/construction.js';
import { attempt, earned, bank, best } from './src/et/workshop.js';
import { model, sockets } from './src/et/yard-model.js';
import { blueprint, project } from './src/et/projection.js';
test('Construction includes all ten core jobs, S9 and mock A, B and D', () => {
  assert.deepEqual(
    builds.map((x) => x.id),
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 74, 78, 79, 81],
  );
  for (const item of builds) {
    assert.match(item.theorySi, /[\u0d80-\u0dff]/);
    assert.ok(item.actions.length >= 3);
    for (const a of item.actions) {
      assert.match(a.prompt, /[඀-෿]/);
      if (a.kind === 'dial') {
        const positions = Array.from(
          { length: Math.round((a.max - a.min) / a.step) + 1 },
          (_, i) => +(a.min + i * a.step).toFixed(2),
        );
        assert.deepEqual(
          positions.filter((v) => attempt(a, [], v)),
          [a.target],
          item.title,
        );
      } else if (a.kind === 'tool') {
        assert.equal(a.options.length, 3);
        assert.ok(a.options.every((x) => x.includes(' / ')));
        assert.equal(attempt(a, [], 0), true);
        assert.equal(attempt(a, [], 1), false);
      } else {
        const slots = sockets(item.id);
        assert.equal(slots.length, a.count);
        for (let i = 0; i < a.count; i++) {
          assert.ok(attempt(a, [], i));
          assert.ok(!attempt(a, [i], i));
          const [x, y] = project(slots[i]);
          assert.ok(x > 0 && x < 840 && y > 0 && y < 640);
        }
      }
    }
  }
});
test('every build stage produces renderable parts and a visible Lite bench', () => {
  const width = 210,
    depth = new Float32Array(width * 160),
    pixels = new Uint8ClampedArray(depth.length * 4);
  for (const item of builds) {
    for (let step = 0; step <= item.actions.length; step++) {
      const a = item.actions[step];
      for (let n = 0; n < (a?.count || 1); n++) {
        const parts = model(
          item.id,
          step,
          Array.from({ length: n }, (_, i) => i),
          a?.target ?? 0,
        );
        for (const p of parts) {
          assert.ok(p.slice(0, 6).every(Number.isFinite), item.title);
          assert.ok(
            p.slice(3, 6).every((v) => v > 0),
            item.title,
          );
          assert.match(p[6], /^[a-f0-9]{6}$/);
        }
        blueprint(parts, pixels, depth, width);
        assert.ok(depth.filter(Number.isFinite).length > 4000, item.title);
      }
    }
  }
});
test('the worktop cannot obscure the front of the reference cylinder', () => {
  const pixels = new Uint8ClampedArray(840 * 640 * 4);
  blueprint(model(0, 0, [], 80), pixels, new Float32Array(840 * 640), 840);
  const [x, y] = project([-1.35, 1, 0]);
  const offset = (Math.round(x) + 840 * Math.round(y)) * 4;
  assert.ok(pixels[offset] > pixels[offset + 2]);
});
test('all 42 stars persist independently from the original practical XP', () => {
  const profile = { etLab: { a: 70 } };
  for (const item of builds) {
    assert.equal(best(profile, item), 0);
    for (const e of [4, 2, 0, 1]) bank(profile, item, earned(e));
  }
  assert.deepEqual([0, 1, 2, 3, 6].map(earned), [3, 2, 2, 1, 1]);
  const saved = JSON.parse(JSON.stringify(profile));
  assert.equal(
    builds.reduce((n, item) => n + best(saved, item), 0),
    42,
  );
  assert.deepEqual(profile.etLab, { a: 70 });
});
