import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import binary from '../model/classmates.glb';

const portraitURL = 'assets/portrait.png';
export const rows = [
  { z: 4.765, seats: [-3.7, -1.42, 1.42, 3.7], models: [0, 1, 2, 3] },
  { z: 7.18, seats: [-4.05, -1.545, 1.545, 4.05], models: [3, 2, 1, 0] },
  { z: 9.51, seats: [-4.05, -1.545, 1.545, 4.05], models: [2, 3, 0, 1] },
];

// Draw the same title as the HTML fallback, anchored to the wall as the camera moves.
function paintWordmark(model, invalidate) {
  for (const prefix of ['SignFace', 'SignBack']) {
    const mesh = model.children.find((o) => o.name.startsWith(prefix));
    if (!mesh) continue;
    model.remove(mesh);
    mesh.geometry.dispose();
  }
  const title = document.querySelector('.caption');
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  const lettering = new T.Mesh(
    new T.PlaneGeometry(6.4, 0.8),
    new T.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  lettering.name = 'PaintedWordmark';
  model.add(lettering);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = '850 208px Inter, sans-serif';
    ctx.letterSpacing = '6px';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.shadowColor = 'rgba(55, 30, 19, 0.46)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 6;
    const text = title.textContent.trim();
    const metrics = ctx.measureText(text);
    const baseline =
      (canvas.height + metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2;
    ctx.fillText(text, canvas.width / 2, baseline, canvas.width - 80);
    texture.needsUpdate = true;
    invalidate();
  }
  draw();
  if (!document.fonts.check(ctx.font)) document.fonts.load(ctx.font).then(draw, () => {});
  title.classList.add('mounted');
  return (mobile) => {
    lettering.scale.setScalar(mobile ? 0.5 : 1);
    lettering.position.set(mobile ? 1.315 : 0, mobile ? 5.49 : 5.86, 0);
  };
}

export function classmates(scene, invalidate) {
  const photo = new T.TextureLoader().load(portraitURL, invalidate);
  photo.colorSpace = T.SRGBColorSpace;
  photo.flipY = false;
  // Compose the same 3D lesson around the teacher for a tall phone viewport.
  const compact = {
    DoubleAngle: [1.22, 1.1, 0.765],
    Unit: [0.684, 0.58, 0.83],
    Identity: [0.603, 0.55, 0.75],
    Waves: [1.945, 0.73, 0.8],
    FortyFive: [0.084, 0.665, 0.83],
  };
  let placeWordmark;
  const pupils = [],
    boardDetails = [];
  new GLTFLoader().parse(
    binary.buffer.slice(binary.byteOffset, binary.byteOffset + binary.byteLength),
    '',
    ({ scene: model }) => {
      const part = (name) => model.getObjectByName(name);
      // Share the mesh data, keeping a separate hierarchy for each pupil's gestures.
      rows.forEach(({ z, seats, models }, row) =>
        models.forEach((i, column) => {
          const source = part('Student' + i);
          const body = row ? source.clone() : source;
          if (row) {
            model.add(body);
            body.name = 'Student' + (4 * row + column);
            body.position.set(seats[column], 0, z + 0.973);
            body.rotation.y = (column - 1.5) * 0.052;
          }
          const head = body.getObjectByName('Gaze' + i);
          head.scale.multiplyScalar(
            [1, 1, 1, 1, 0.95, 0.98, 0.96, 1.02, 1.025, 0.957, 0.955, 1.015][pupils.length],
          );
          pupils.push({
            head,
            body,
            torso: body.getObjectByName('Uniform' + i),
            arm: body.getObjectByName('Writing' + i),
          });
        }),
      );
      const portrait = part('EinsteinRelief');
      portrait.material = new T.MeshStandardMaterial({
        map: photo,
        color: 0xdcdcdc,
        roughness: 0.9,
        emissiveMap: photo,
        emissive: 0x343434,
      });

      for (const child of model.children) {
        if (child.name.startsWith('Sign')) continue;
        if (child.name.startsWith('Student') || child.name === 'PortraitFrame') continue;
        const key = Object.keys(compact).find((key) => child.name.startsWith(key));
        boardDetails.push({
          child,
          position: child.position.clone(),
          scale: child.scale.clone(),
          fit: compact[key],
        });
      }
      model.traverse((o) => {
        if (!o.isMesh || o.material.isMeshBasicMaterial) return;
        o.castShadow = o.receiveShadow = true;
        if (o.material.name.includes('chalk')) {
          o.material.emissive.copy(o.material.color).multiplyScalar(0.28);
          o.castShadow = false;
        }
      });
      placeWordmark = paintWordmark(model, invalidate);
      scene.add(model);
      invalidate();
    },
    (err) => console.error('Classroom model could not be loaded', err),
  );
  let layout;
  function update(time, mobile, camera) {
    if (layout !== mobile && boardDetails.length) {
      layout = mobile;
      placeWordmark(mobile);
      for (const { child, position, scale, fit } of boardDetails) {
        child.visible = !mobile || !!fit;
        child.position.copy(position);
        child.scale.copy(scale);
        if (mobile && fit) {
          const [dx, dy, k] = fit;
          child.position.x = dx + k * position.x;
          child.position.y = dy + k * position.y;
          child.scale.multiplyScalar(k);
          child.position.z += position.z === 0 ? 0.302 * (1 - k) : 0;
        }
      }
    }
    pupils.forEach(({ head, torso, arm, body }, i) => {
      body.visible = camera.z > body.position.z + 0.09;
      const a = (time * Math.PI) / 8 + (i % 4) * 1.62 + Math.floor(i / 4) * 0.67;
      const down = 0.5 + 0.5 * Math.cos(a * 2);
      torso.rotation.set(-0.02 - 0.05 * down, 0, 0.024 * Math.sin(a));
      head.rotation.set(
        -0.36 * down + 0.025 * Math.sin(7 * a),
        0.115 * Math.sin(3 * a),
        0.05 * Math.sin(2 * a),
      );
      arm.rotation.set(
        0.025 * Math.sin(29 * a) * down,
        0.106 * Math.sin(9 * a) * down,
        0.011 * Math.sin(19 * a),
      );
    });
  }
  return update;
}
