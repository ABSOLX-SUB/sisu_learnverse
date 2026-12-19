import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import binary from '../model/teacher.glb';

const smooth = (a, b, t) => T.MathUtils.smoothstep(t, a, b);
export function tutor(scene, invalidate) {
  const g = new T.Group();
  scene.add(g);
  g.position.set(2.39, 0, 1.21);
  g.rotation.y = -0.1;
  const anchor = new T.Object3D();
  g.add(anchor);
  anchor.position.set(0, 3.18, 0.13);
  let head,
    eyes,
    keys,
    hand,
    leaf,
    attention = 0;
  const ready = new GLTFLoader().parseAsync(
    binary.buffer.slice(binary.byteOffset, binary.byteOffset + binary.byteLength), '',
  ).then(
    ({ scene: model }) => {
      const part = (name) => model.getObjectByName(name);
      head = part('Head');
      eyes = part('Eyes');
      keys = part('KeyHand');
      hand = part('BookHand');
      leaf = part('Leaf');
      model.traverse((o) => {
        if (!o.isMesh) return;
        o.castShadow = true;
        o.receiveShadow = true;
        if (o.parent === leaf || o === leaf) o.material.side = T.DoubleSide;
      });
      g.add(model);
      invalidate();
    },
    (e) => console.error('Teacher model could not be loaded', e),
  );
  function update(time, dx, dy, engaged, dt, still) {
    if (!head) return;
    attention += ((engaged ? 1 : 0) - attention) * (still ? 1 : 1 - Math.exp(-dt * 4));
    const t = time % 16,
      reading = smooth(1.6, 2.8, t) - smooth(5.8, 7.1, t),
      typing = smooth(5.8, 7.1, t) - smooth(11.7, 13.1, t);
    const glance = 1 - reading - typing;
    const pitch = 0.035 + 0.575 * reading + 0.358 * typing + 0.022 * Math.sin(3.23 * time);
    const yaw = -0.133 * glance + (0.462 + 0.11 * Math.sin(t * 3.8)) * reading - 0.446 * typing;
    head.rotation.order = 'YXZ';
    head.rotation.set(
      T.MathUtils.lerp(pitch, -0.015 - dy * 0.08 + 0.027 * Math.sin(3.6 * time), attention),
      T.MathUtils.lerp(yaw + 0.06 * dx * glance, -0.19 + 0.162 * dx, attention),
      0.028 * Math.sin(time * 1.7) - 0.028 * reading,
    );
    head.position.y = 2.5 + 0.009 * Math.sin(time * 2.28);
    const blink = Math.min(...[1.43, 4.7, 8.36, 11.51, 14.75].map((v) => Math.abs(v - t)));
    eyes.scale.y = 0.065 + 0.935 * smooth(0.014, 0.096, blink);
    const turn = smooth(4.32, 5.45, t);
    const reverse = Math.floor(time / 16) % 2;
    const phase = reverse ? 1 - turn : turn;
    leaf.rotation.z = phase * 3.035;
    const reach = smooth(3.8, 4.3, t) - smooth(5.48, 5.94, t);
    const arc = Math.sin(turn * Math.PI);
    hand.rotation.set(
      -0.355 * arc - 0.04 * reading,
      0.13 + 0.15 * reading + (0.34 - phase * 1.02) * reach,
      0.17 * arc,
    );
    hand.position.y = 1.47 + 0.032 * arc;
    keys.rotation.set(
      0.016 + typing * (0.021 + 0.04 * Math.sin(17 * time)),
      0.036 * typing * Math.cos(4 * time),
      typing * 0.052 * Math.sin(14 * time),
    );
  }
  return { g, anchor, update, ready };
}
