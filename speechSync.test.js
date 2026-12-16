import { test } from 'node:test';
import assert from 'node:assert/strict';
import { articulation, browserSpeechTrack, speechTrack } from './src/performance.js';

test('fast, overlapping speech cues stay ordered and relax during silence', () => {
  const track = speechTrack([
    [0, 0],
    [110, 2],
    [110, 6],
    [126, 21],
    [210, 0],
    [620, 2],
  ]);
  for (let i = 1; i < track.length; i++) assert.ok(track[i].at > track[i - 1].at);
  assert.equal(articulation(track, 130)[3], 1);
  for (const ms of [0, 220, 550, 810]) assert.ok(articulation(track, ms).every((n) => n === 0));
});

test('device voice cues follow word positions, speaking speed and sentence pauses', () => {
  const text = 'Meet Maya. Please follow.';
  const { track, offsets } = browserSpeechTrack(text);
  const fast = browserSpeechTrack(text, 1.5);
  for (const word of ['Meet', 'Maya', 'Please']) {
    const index = text.indexOf(word);
    assert.equal(articulation(track, offsets[index])[3], 1);
    assert.ok(Math.abs(fast.offsets[index] * 1.5 - offsets[index]) < 0.01);
  }
  assert.equal(articulation(track, offsets[text.indexOf('follow')])[4], 1);
  assert.ok(articulation(track, offsets[text.indexOf('.')] + 170).every((v) => !v));
  assert.ok(articulation(track, track.at(-1).at + 100).every((v) => !v));
});

test('Sinhala device voice cues distinguish inherent, written and suppressed vowels', () => {
  const { track } = browserSpeechTrack('ම මා ම්.');
  assert.deepEqual(
    track.filter((cue) => cue.id).map((cue) => cue.id),
    [21, 1, 21, 2, 21],
  );
});
