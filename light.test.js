import test from 'node:test';
import assert from 'node:assert/strict';
import { levels, trace } from './src/light.js';
const solutions = [[1], [1, 2], [1, 3, 4], [1, 2, 3, 6], [1, 3, 4, 6]];
levels.forEach((level, index) =>
  test(level.title, () => {
    const start = level.pieces.map((p) => p[2]);
    assert.equal(trace(level, start).win, false);
    const moves = solutions[index];
    const solved = start.map((b, i) => b ^ Number(moves.includes(i + 1)));
    const result = trace(level, solved);
    assert.equal(result.win, true);
    assert.deepEqual(result.path.at(-1), level.goal);
    let min = Infinity;
    for (let mask = 0; mask < 1 << start.length; mask++) {
      const state = start.map((v, i) => v ^ ((mask >> i) & 1));
      const { win, path } = trace(level, state);
      for (const [x, y] of path) assert.ok(x >= -0.5 && x <= 4.5 && y >= -0.5 && y <= 4.5);
      if (win) min = Math.min(min, state.filter((v, i) => v !== start[i]).length);
    }
    assert.equal(min, moves.length);
  }),
);
