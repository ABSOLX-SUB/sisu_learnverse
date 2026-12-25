import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { sceneKit } from './scene-kit.js';

// Shared set-up for a lesson bench scene. `build(st, kit)` creates the objects and
// returns the function that repaints them from the state. `poses` maps view ids to
// [target, offset, zoom].
export function stage(host, act, poses, build) {
  const st = benchStudio();
  if (!st) return null;
  st.scene.background = new T.Color('#27353a');
  const update = build(st, sceneKit(st));
  const camera = benchCamera(host, st, [], act, (id) => poses[id] || poses.home);
  return {
    ...camera,
    update(s) {
      update(s);
      camera.paint();
    },
    moving: () => false,
  };
}
