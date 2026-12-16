import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localClock } from './src/clock.js';

test('clock and date follow the device zone, midnight, and daylight saving', () => {
  const original = process.env.TZ;
  const hands = Array.from({ length: 3 }, () => ({ rotation: {} })),
    date = { textContent: '' };
  const sync = localClock(hands, date);
  function check(zone, stamp, hour, min, sec, label) {
    process.env.TZ = zone;
    const now = new Date(stamp);
    assert.equal(sync(now), true);
    assert.equal(sync(now), false);
    assert.equal(date.textContent, label);
    const expected = [(hour % 12) * 30 + min / 2 + sec / 120, min * 6 + sec / 10, sec * 6];
    hands.forEach((hand, i) =>
      assert.ok(Math.abs((hand.rotation.z * 180) / Math.PI + expected[i]) < 1e-8),
    );
  }
  try {
    const stamp = '2026-12-12T18:30:00Z';
    check('Asia/Colombo', '2026-12-12T18:29:59Z', 23, 59, 59, '12 Dec 2026');
    check('Asia/Colombo', stamp, 0, 0, 0, '13 Dec 2026');
    check('UTC', stamp, 18, 30, 0, '12 Dec 2026');
    check('America/New_York', stamp, 13, 30, 0, '12 Dec 2026');
    check('America/New_York', '2026-03-08T06:59:59Z', 1, 59, 59, '08 Mar 2026');
    check('America/New_York', '2026-03-08T07:00:00Z', 3, 0, 0, '08 Mar 2026');
  } finally {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  }
});
