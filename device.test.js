import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { graphicsBudget, renderScale, keyboardInset } from './src/device.js';
import { teachers } from './src/faculty.js';

test('render buffers stay within the device budget in either orientation', () => {
  const full = graphicsBudget({}, false);
  assert.equal(renderScale(1920, 1080, 1, full), 1);
  for (const info of [{ hardwareConcurrency: 4 }, { deviceMemory: 2 }, { connection: { saveData: true } }]) {
    const budget = graphicsBudget(info, true);
    assert.ok(budget.shadow < full.shadow);
    for (const [w, h] of [[320, 568], [844, 390], [1024, 1366], [3840, 2160]]) {
      const scale = renderScale(w, h, 3, budget);
      assert.equal(scale, renderScale(h, w, 3, budget));
      assert.ok(scale > 0 && Math.floor(w * scale) * Math.floor(h * scale) <= budget.pixels);
    }
  }
});

test('the question bar clears overlay keyboards without double resizing or blocking pinch zoom', () => {
  const viewport = { height: 410, offsetTop: 30, scale: 1 };
  assert.equal(keyboardInset(800, viewport), 360);
  assert.equal(keyboardInset(410, viewport), 0);
  assert.equal(keyboardInset(800, { ...viewport, scale: 2 }), 0);
  assert.equal(keyboardInset(800), 0);
});

test('each individual avatar loads with its original lip movements', async () => {
  const load = async (file) => {
    const bytes = readFileSync('public/' + file);
    return (await new GLTFLoader().parseAsync(new Uint8Array(bytes).buffer, '')).scene;
  };
  const all = await load('assets/faculty.glb');
  for (const { id, portrait } of teachers) {
    const single = await load(portrait.replace(/\.png$/, '.glb'));
    assert.equal(single.children.length, 1);
    assert.equal(single.children[0].name, 'Faculty' + id);
    const originals = all.getObjectByName('Lips' + id).children;
    const copies = single.getObjectByName('Lips' + id).children;
    assert.ok(copies.length);
    assert.equal(copies.length, originals.length);
    for (const [index, after] of copies.entries()) {
      const before = originals[index];
      assert.deepEqual(after.morphTargetDictionary, before.morphTargetDictionary);
      assert.equal(after.geometry.morphAttributes.position.length, 8);
      after.geometry.morphAttributes.position.forEach((attribute, i) =>
        assert.deepEqual(attribute.array, before.geometry.morphAttributes.position[i].array));
    }
  }
});
