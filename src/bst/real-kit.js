// Building blocks shared by the realistic 3D workshop scenes.
import * as T from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

export const mat = (color, options) => new T.MeshStandardMaterial({ color, roughness: 0.85, ...options });
export function mesh(geometry, material, x = 0, y = 0, z = 0, shadow = true) {
  const m = new T.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = shadow;
  return m;
}
export const box = (w, h, d, material, x, y, z) => mesh(new T.BoxGeometry(w, h, d), material, x, y, z);
// A cylinder standing on its end. `top` is the radius of the upper face.
export const tube = (r, h, material, x, y, z, top = r, open = false) =>
  mesh(new T.CylinderGeometry(top, r, h, 40, 1, open), material, x, y, z);
export const ball = (r, material, x, y, z) => mesh(new T.SphereGeometry(r, 32, 20), material, x, y, z);

// A texture painted with the 2D canvas API.
export function paint(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const pen = canvas.getContext('2d');
  draw(pen, w, h);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.redraw = (again) => {
    again(pen, w, h);
    texture.needsUpdate = true;
  };
  return texture;
}
const speckle = (pen, w, h, base, tones, count, size) => {
  pen.fillStyle = base;
  pen.fillRect(0, 0, w, h);
  for (let i = 0; i < count; i++) {
    pen.fillStyle = tones[i % tones.length];
    pen.globalAlpha = 0.25 + Math.random() * 0.5;
    pen.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * size, 1 + Math.random() * size);
  }
  pen.globalAlpha = 1;
};
export const concrete = () => {
  const texture = paint(512, 512, (pen, w, h) => speckle(pen, w, h, '#8f8c84', ['#7d7a73', '#a09d95', '#86837b'], 9000, 3));
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(5, 5);
  return texture;
};
export const wood = (base = '#9a6a3c') =>
  paint(512, 256, (pen, w, h) => {
    pen.fillStyle = base;
    pen.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      pen.strokeStyle = i % 3 ? '#00000022' : '#ffffff18';
      pen.lineWidth = 1 + Math.random() * 2;
      const y = Math.random() * h;
      pen.beginPath();
      pen.moveTo(0, y);
      pen.bezierCurveTo(w * 0.3, y + Math.random() * 10 - 5, w * 0.7, y + Math.random() * 10 - 5, w, y + Math.random() * 6 - 3);
      pen.stroke();
    }
  });
// Wood shavings for a brooder floor.
export const shavings = () =>
  paint(1024, 1024, (pen, w, h) => {
    pen.fillStyle = '#c29a5f';
    pen.fillRect(0, 0, w, h);
    const tones = ['#e6c990', '#b3854a', '#d9b577', '#a3773f', '#f0d9a8'];
    for (let i = 0; i < 9000; i++) {
      pen.save();
      pen.translate(Math.random() * w, Math.random() * h);
      pen.rotate(Math.random() * Math.PI);
      pen.fillStyle = tones[i % tones.length];
      pen.globalAlpha = 0.55 + Math.random() * 0.45;
      pen.beginPath();
      pen.ellipse(0, 0, 4 + Math.random() * 12, 1.5 + Math.random() * 3, 0, 0, Math.PI * 2);
      pen.fill();
      pen.restore();
    }
  });

// Floor, two walls and daylight. Everything else stands inside this.
export function room(group, { wall = '#d9d0bd', band = '#5f8a80' } = {}) {
  const floor = mesh(new T.PlaneGeometry(12, 12), mat('#ffffff', { map: concrete(), roughness: 0.95 }));
  floor.rotation.x = -Math.PI / 2;
  floor.castShadow = false;
  group.add(floor);
  const plaster = mat(wall, { roughness: 1 }),
    paintBand = mat(band, { roughness: 0.9 });
  for (const side of [0, 1]) {
    const upper = mesh(new T.PlaneGeometry(12, 3), plaster, 0, 1.5, 0),
      lower = mesh(new T.PlaneGeometry(12, 0.9), paintBand, 0, 0.45, 0.004);
    const face = new T.Group();
    face.add(upper, lower);
    if (side) {
      face.rotation.y = Math.PI / 2;
      face.position.x = -2.6;
    } else face.position.z = -2.6;
    group.add(face);
  }
  group.add(new T.HemisphereLight('#dfe9f5', '#5b4a38', 0.5));
  const sun = new T.DirectionalLight('#fff0d8', 1.7);
  sun.position.set(2.6, 4.2, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -2.5, right: 2.5, top: 2.5, bottom: -2.5, near: 0.5, far: 12 });
  group.add(sun);
  return sun;
}

// A small lit screen that shows one big value and one small line.
export function screen() {
  let last = '';
  const texture = paint(256, 128, () => {});
  texture.show = (value, tone = '#7dffd0', small = '') => {
    if (last === value + tone + small) return;
    last = value + tone + small;
    texture.redraw((pen, w, h) => {
      pen.fillStyle = '#07161c';
      pen.fillRect(0, 0, w, h);
      pen.textAlign = 'center';
      pen.fillStyle = tone;
      pen.font = '800 64px system-ui, sans-serif';
      pen.fillText(value, w / 2, small ? 70 : 86);
      if (small) {
        pen.fillStyle = '#cfe6ee';
        pen.font = '600 24px system-ui, sans-serif';
        pen.fillText(small, w / 2, 108);
      }
    });
  };
  return texture;
}

// Clear glass, and a glass vessel holding a liquid whose level can change.
export const glassy = () =>
  new T.MeshPhysicalMaterial({ color: '#dff3f8', transparent: true, opacity: 0.2, roughness: 0.03, clearcoat: 1, depthWrite: false, side: T.DoubleSide });
export function vessel(r, h, color, level = 0.6, opacity = 0.82) {
  const group = new T.Group(),
    liquid = mesh(new T.CylinderGeometry(r * 0.95, r * 0.95, 1, 40), new T.MeshStandardMaterial({ color, transparent: opacity < 1, opacity, roughness: 0.08 }), 0, 0, 0, false),
    side = mesh(new T.CylinderGeometry(r, r, h, 40, 1, true), glassy(), 0, h / 2, 0, false),
    base = mesh(new T.CylinderGeometry(r, r, 0.006, 40), glassy(), 0, 0.003, 0, false);
  liquid.renderOrder = 1;
  side.renderOrder = base.renderOrder = 2;
  group.add(liquid, side, base);
  group.fill = (u) => {
    const tall = Math.max(0.0005, h * u);
    liquid.scale.y = tall;
    liquid.position.y = tall / 2 + 0.006;
  };
  group.fill(level);
  group.liquid = liquid;
  return group;
}
// A wooden work bench. Returns the height of its top.
export function bench(group, w = 1.8, d = 0.8, top = 0.75) {
  group.add(box(w, 0.05, d, mat('#ffffff', { map: wood(), roughness: 0.7 }), 0, top - 0.025, 0));
  for (const x of [-w / 2 + 0.08, w / 2 - 0.08]) for (const z of [-d / 2 + 0.07, d / 2 - 0.07]) group.add(box(0.06, top - 0.05, 0.06, mat('#7b5230'), x, (top - 0.05) / 2, z));
  return top;
}
const noise = (k, s = 1) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
// Meadow turf: soft patches of colour under fine blade strokes.
const turf = () => {
  const texture = paint(1024, 1024, (pen, w, h) => {
    pen.fillStyle = '#4f7a31';
    pen.fillRect(0, 0, w, h);
    const patches = ['#6b8f3a', '#3f6a2a', '#7d9a45', '#587f33', '#8a9a4c', '#35602a'];
    for (let i = 0; i < 700; i++) {
      const x = Math.random() * w,
        y = Math.random() * h,
        r = 20 + Math.random() * 110;
      for (const dx of [-w, 0, w])
        for (const dy of [-h, 0, h]) {
          const shade = pen.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
          shade.addColorStop(0, patches[i % patches.length] + '55');
          shade.addColorStop(1, patches[i % patches.length] + '00');
          pen.fillStyle = shade;
          pen.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
        }
    }
    const blades = ['#86a84a', '#2f5a24', '#9ab55a', '#456f2c', '#b3b96a'];
    for (let i = 0; i < 60000; i++) {
      const x = Math.random() * w,
        y = Math.random() * h;
      pen.strokeStyle = blades[i % blades.length];
      pen.globalAlpha = 0.25 + Math.random() * 0.45;
      pen.lineWidth = 1;
      pen.beginPath();
      pen.moveTo(x, y);
      pen.lineTo(x + Math.random() * 4 - 2, y - 2 - Math.random() * 6);
      pen.stroke();
    }
    pen.globalAlpha = 1;
  });
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(7, 7);
  return texture;
};
// Open ground under a real sky, for outdoor scenes.
// 'height' gives the ground level at each x, for sloping land. 'bare(x, z)' marks places with no grass.
export function field(group, height, bare) {
  const level = height || (() => 0),
    // Away from the working line the land rolls gently.
    roll = (x, z) => {
      const far = Math.min(1, Math.max(0, (Math.abs(z) - 1.6) / 3));
      return level(x) + far * (0.18 * Math.sin(x * 0.7 + z * 0.4) + 0.12 * Math.sin(z * 0.9 - x * 0.3) + 0.05 * far * Math.abs(z));
    },
    shape = new T.PlaneGeometry(60, 60, 240, 240);
  shape.rotateX(-Math.PI / 2);
  const spot = shape.attributes.position;
  for (let i = 0; i < spot.count; i++) spot.setY(i, roll(spot.getX(i), spot.getZ(i)));
  shape.computeVertexNormals();
  const ground = mesh(shape, mat('#ffffff', { map: turf(), roughness: 1 }));
  ground.castShadow = false;
  group.add(ground);
  // Grass blades around the working area.
  const blade = new T.PlaneGeometry(0.014, 1, 1, 3);
  blade.translate(0, 0.5, 0);
  const edge = blade.attributes.position;
  for (let i = 0; i < edge.count; i++) edge.setX(i, edge.getX(i) * (1 - edge.getY(i) * 0.9));
  blade.attributes.normal.array.fill(0);
  for (let i = 0; i < edge.count; i++) blade.attributes.normal.setY(i, 1);
  const count = 220000,
    lit = mat('#ffffff', { roughness: 1, side: T.DoubleSide }),
    grass = new T.InstancedMesh(blade, lit, count),
    place = new T.Object3D(),
    tone = new T.Color();
  // Both faces of a blade take the light of the ground under it.
  // Blades are darker at the root and sway in the wind.
  const wind = { value: 0 };
  lit.onBeforeCompile = (shader) => {
    shader.uniforms.wind = wind;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float wind;\nvarying float vTall;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTall = position.y;\nfloat gust = sin(wind * 1.7 + instanceMatrix[3].x * 2.3 + instanceMatrix[3].z * 1.7) + 0.5 * sin(wind * 3.1 + instanceMatrix[3].x * 5.1);\ntransformed.x += (0.006 + 0.01 * gust) * position.y * position.y;\ntransformed.z += 0.012 * position.y * position.y;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vTall;')
      .replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;', 'float faceDirection = 1.0;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(0.42, 1.25, vTall);');
  };
  group.userData.tick = (time) => (wind.value = time);
  let placed = 0;
  for (let i = 0; i < count; i++) {
    const x = (noise(i, 1) - 0.5) * 11,
      z = 4.2 - Math.pow(noise(i, 2), 0.75) * 7.5;
    if (bare?.(x, z)) continue;
    place.position.set(x, roll(x, z), z);
    place.rotation.set((noise(i, 3) - 0.5) * 0.5, noise(i, 4) * 6.28, (noise(i, 5) - 0.5) * 0.5);
    place.scale.set(1, (0.018 + noise(i, 6) * 0.034) * Math.min(1, (z + 3.3) / 1.6, (5.5 - Math.abs(x)) / 1.2) + 0.004, 1);
    place.updateMatrix();
    grass.setMatrixAt(placed, place.matrix);
    grass.setColorAt(placed++, tone.setHSL(0.22 + noise(i, 7) * 0.07, 0.42 + noise(i, 8) * 0.12, 0.31 + noise(i, 9) * 0.07));
  }
  grass.count = placed;
  // Wild flowers and small stones scattered through the grass.
  const bloom = new T.InstancedMesh(new T.IcosahedronGeometry(0.006, 1), mat('#ffffff', { roughness: 0.7 }), 500),
    stone = new T.InstancedMesh(new T.IcosahedronGeometry(0.03, 1), mat('#9a968c', { roughness: 1 }), 60),
    petals = ['#fff6d8', '#ffd84a', '#f3f0ff', '#ff9ecb'];
  let flowers = 0,
    stones = 0;
  for (let i = 0; i < 560; i++) {
    const x = (noise(i, 21) - 0.5) * 10,
      z = 3.8 - noise(i, 22) * 6.6;
    if (bare?.(x, z) || Math.abs(z) < 0.25) continue;
    place.rotation.set(noise(i, 23) * 3, noise(i, 24) * 3, 0);
    if (i < 500) {
      place.position.set(x, roll(x, z) + 0.035 + noise(i, 25) * 0.02, z);
      place.scale.set(1, 0.6, 1);
      place.updateMatrix();
      bloom.setMatrixAt(flowers, place.matrix);
      bloom.setColorAt(flowers++, tone.set(petals[i % petals.length]));
    } else {
      place.position.set(x, roll(x, z) + 0.004, z);
      place.scale.set(0.5 + noise(i, 26), 0.35 + noise(i, 27) * 0.4, 0.5 + noise(i, 28));
      place.updateMatrix();
      stone.setMatrixAt(stones++, place.matrix);
    }
  }
  bloom.count = flowers;
  stone.count = stones;
  stone.castShadow = stone.receiveShadow = true;
  group.add(bloom, stone);
  grass.receiveShadow = true;
  group.add(grass);
  // Hills on the horizon.
  const hill = new T.SphereGeometry(1, 32, 16);
  [
    [-16, -24, 13, 3.4, '#6f9470'],
    [-2, -27, 16, 4.6, '#7c9f80'],
    [14, -24, 12, 3.1, '#6a906c'],
    [24, -18, 10, 2.4, '#628a62'],
    [-25, -17, 9, 2.6, '#628a62'],
  ].forEach(([x, z, wide, tall, tint]) => {
    const m = mesh(hill, mat(tint, { roughness: 1 }), x, -0.3, z, false);
    m.scale.set(wide, tall, wide * 0.6);
    group.add(m);
  });
  // Sky with sun and clouds, and matching light.
  const sunAt = new T.Vector3(3.2, 3.6, 2.6),
    sky = new Sky();
  sky.scale.setScalar(450000);
  Object.assign(sky.material.uniforms.turbidity, { value: 5 });
  Object.assign(sky.material.uniforms.rayleigh, { value: 1.4 });
  Object.assign(sky.material.uniforms.mieCoefficient, { value: 0.004 });
  Object.assign(sky.material.uniforms.mieDirectionalG, { value: 0.8 });
  sky.material.uniforms.sunPosition.value.copy(sunAt).normalize().multiplyScalar(450000);
  group.add(sky, new T.HemisphereLight('#cfe4ff', '#55653a', 1.5));
  const sun = new T.DirectionalLight('#fff1d6', 4.2);
  sun.position.copy(sunAt);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 3;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 6, bottom: -7, near: 0.5, far: 18 });
  group.add(sun);
  return roll;
}
// A flat label board painted with the 2D canvas API.
export function sign(w, h, draw, px = 512) {
  return mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: paint(px, Math.round((px * h) / w), draw), transparent: true }), 0, 0, 0, false);
}
// A line of leafy trees and bushes behind an outdoor scene. 'ground(x, z)' gives the ground level.
export function trees(group, ground = () => 0) {
  const bark = mat('#5a4230', { roughness: 1 }),
    core = mat('#34592a', { roughness: 1 }),
    leaves = paint(256, 256, (pen, w, h) => {
      const tones = ['#3f7a2e', '#5a9638', '#2f6426', '#74a744', '#48862f'];
      for (let i = 0; i < 46; i++) {
        pen.save();
        pen.translate(30 + Math.random() * (w - 60), 30 + Math.random() * (h - 60));
        pen.rotate(Math.random() * 6.28);
        pen.fillStyle = tones[i % tones.length];
        pen.beginPath();
        pen.ellipse(0, 0, 26 + Math.random() * 12, 9 + Math.random() * 5, 0, 0, 6.28);
        pen.fill();
        pen.strokeStyle = '#1f4a1c66';
        pen.lineWidth = 1.5;
        pen.beginPath();
        pen.moveTo(-26, 0);
        pen.lineTo(26, 0);
        pen.stroke();
        pen.restore();
      }
    }),
    perTree = 170,
    spots = Array.from({ length: 15 }, (_, k) => ({ x: -8 + k * 1.15 + noise(k, 1) * 0.6, z: -3 - noise(k, 2) * 3.4, size: k % 5 === 3 ? 0.4 : 0.9 + noise(k, 3) * 0.7 })),
    card = new T.InstancedMesh(new T.PlaneGeometry(1, 1), mat('#ffffff', { map: leaves, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.9 }), spots.length * perTree),
    place = new T.Object3D(),
    tone = new T.Color(),
    centre = new T.Vector3();
  card.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: leaves, alphaTest: 0.45 });
  card.castShadow = card.receiveShadow = true;
  spots.forEach(({ x, z, size }, k) => {
    const y = ground(x, z),
      bush = size < 0.5,
      trunk = bush ? 0.1 : 0.95 * size,
      crown = (bush ? 0.5 : 0.62) * size;
    centre.set(x, y + trunk + crown * 0.75, z);
    if (!bush) {
      group.add(tube(0.07 * size, trunk + crown * 0.5, bark, x, y + (trunk + crown * 0.5) / 2, z, 0.035 * size));
      for (let j = 0; j < 3; j++) {
        const limb = tube(0.022 * size, 0.5 * size, bark, x, y + trunk + 0.05 * size, z, 0.01 * size);
        limb.rotation.set(0.7, j * 2.1 + k, 0.5, 'YXZ');
        limb.translateY(0.2 * size);
        group.add(limb);
      }
    }
    const inner = ball(1, core, centre.x, centre.y, centre.z);
    inner.scale.set(crown * 0.72, crown * 0.62, crown * 0.72);
    group.add(inner);
    for (let j = 0; j < perTree; j++) {
      const id = k * perTree + j,
        a = noise(id, 4) * 6.2832,
        lift = Math.acos(1 - 1.7 * noise(id, 5)),
        r = crown * (0.7 + 0.38 * noise(id, 6));
      place.position.set(centre.x + Math.sin(lift) * Math.cos(a) * r, centre.y + Math.cos(lift) * r * 0.85, centre.z + Math.sin(lift) * Math.sin(a) * r);
      place.lookAt(centre);
      place.rotateX((noise(id, 7) - 0.5) * 1.3);
      place.rotateY((noise(id, 8) - 0.5) * 1.3);
      place.rotateZ(noise(id, 9) * 6.28);
      place.scale.setScalar(crown * (0.55 + 0.35 * noise(id, 10)));
      place.updateMatrix();
      card.setMatrixAt(id, place.matrix);
      card.setColorAt(id, tone.setHSL(0.26 + noise(id, 11) * 0.07, 0.5, 0.42 + 0.22 * Math.cos(lift) + noise(id, 12) * 0.14));
    }
  });
  group.add(card);
}
