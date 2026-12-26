import test from 'node:test';
import assert from 'node:assert/strict';
import { placement } from './src/et/tour.js';
import { campusTour, workshopTour, stationTour } from './src/et/tour-steps.js';

test('Practical tooltip stays on screen and points to the control when space permits', () => {
  for (const [width, height, w, h] of [
    [1440, 900, 342, 206],
    [375, 812, 342, 220],
    [320, 568, 296, 246],
    [812, 375, 342, 200],
  ]) {
    for (const x of [10, width / 2 - 40, width - 90])
      for (const y of [10, height / 2 - 20, height - 50]) {
        const box = { left: x, top: y, right: x + 80, bottom: y + 40 };
        const p = placement(box, width, height, w, h);
        assert.ok(p.left >= 12 && p.left + w <= width - 12);
        assert.ok(p.top >= 12 && p.top + h <= height - 12);
        if (p.arrow === 'left') assert.ok(p.left > box.right);
        if (p.arrow === 'right') assert.ok(p.left + w < box.left);
        if (p.arrow === 'top') assert.ok(p.top > box.bottom);
        if (p.arrow === 'bottom') assert.ok(p.top + h < box.top);
        if (p.arrow === 'none') assert.ok(height < 2 * (h + 30) + 40 && width < 2 * (w + 30) + 80);
      }
  }
});

test('Campus tour opens an example lesson before the controls and ends with unlocking', () => {
  const steps = campusTour((en) => en);
  assert.deepEqual(
    [...new Set(steps.map((s) => s.screen))],
    [undefined, 'menu', 'lesson', 'bench'],
  );
  assert.equal(steps.at(-1).selector, '.cyTrack');
  assert.ok(steps.some((s) => s.selector === '.cyMeasure'));
  assert.ok(steps.some((s) => s.selector === '.cyHint'));
});

test('English and Sinhala tours cover all practical controls and station stages', () => {
  const paths = [
    campusTour,
    ...[null, 0, 1, 2, 3].map((stage) => (t) => stationTour(t, stage)),
    ...[
      { menu: true },
      { menu: true, challenge: true },
      { lesson: true },
      { won: true },
      ...['dial', 'tool', 'switches', 'reading', 'place'].map((kind) => ({ kind })),
    ].map((options) => (t) => workshopTour(t, options)),
  ];
  for (const path of paths) {
    const english = path((en) => en),
      sinhala = path((_, si) => si);
    assert.ok(english.length >= 2);
    assert.deepEqual(
      english.map((s) => s.selector),
      sinhala.map((s) => s.selector),
    );
    for (const [i, s] of sinhala.entries()) {
      assert.doesNotMatch(s.selector, /etCoach|etHelp/);
      assert.doesNotMatch(english[i].body, /ask your teacher|type a question/i);
      assert.ok(english[i].body && english[i].title && s.selector);
      assert.match(s.title, /[\u0D80-\u0DFF]/u);
      assert.match(s.body, /[\u0D80-\u0DFF]/u);
    }
  }
});
