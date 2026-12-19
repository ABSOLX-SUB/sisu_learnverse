import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import continents from './earth.json';
export const V = (...p) => new T.Vector3(...p);
export const pi = Math.PI;
let seed = 912;
export const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
export const pick = (a) => a[Math.floor(rand() * a.length)];
const cache = new Map();
export function material(color, params) {
  if (typeof color === 'object') return color;
  if (params) return new T.MeshStandardMaterial({ color, ...params });
  if (!cache.has(color)) cache.set(color, new T.MeshStandardMaterial({ color, roughness: 0.72 }));
  return cache.get(color);
}
export function mesh(parent, geo, m, x = 0, y = 0, z = 0) {
  const obj = new T.Mesh(geo, material(m));
  obj.position.set(x, y, z);
  parent.add(obj);
  obj.castShadow = obj.receiveShadow = !obj.material.isMeshBasicMaterial;
  return obj;
}
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
export const box = (p, m, x, y, z, w, h, d, r = 0) =>
  mesh(p, r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), m, x, y, z);
export function ball(p, m, x, y, z, w, h = w, d = w, res = 24) {
  const o = mesh(p, new T.SphereGeometry(1, res, Math.max(8, res / 1.5)), m, x, y, z);
  o.scale.set(w, h, d);
  return o;
}
export function cyl(p, m, x, y, z, r, h, r2 = r, seg = 32) {
  return mesh(p, new T.CylinderGeometry(r, r2, h, seg), m, x, y, z);
}
export function rod(p, m, a, b, r, r2 = r) {
  const A = V(...a),
    B = V(...b),
    center = A.clone().lerp(B, 0.5);
  const o = cyl(p, m, ...center.toArray(), r2, A.distanceTo(B), r, 10);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), B.sub(A).normalize());
  return o;
}
export function line(p, m, list, r = 0.02) {
  const c = new T.CatmullRomCurve3(list.map((pt) => V(...pt)));
  return mesh(p, new T.TubeGeometry(c, 22, r, 8, false), m);
}
export const ring = (p, m, x, y, z, r, t, arc = 2 * pi) =>
  mesh(p, new T.TorusGeometry(r, t, 9, 52, arc), m, x, y, z);
export function texture(w, h, f) {
  const a = document.createElement('canvas');
  a.width = w;
  a.height = h;
  f(a.getContext('2d'), w, h);
  const tex = new T.CanvasTexture(a);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
function grain(c, w, h, opacity) {
  const data = c.getImageData(0, 0, w, h);
  for (let i = 0; i < data.data.length; i += 4) {
    let v = (rand() - 0.5) * opacity;
    for (let j = 0; j < 3; j++) data.data[i + j] += v;
  }
  c.putImageData(data, 0, 0);
}
function painted(c, w, h, bg, n, strokes) {
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    c.strokeStyle = rand() < 0.5 ? 'rgba(50,25,5,.045)' : 'rgba(255,255,225,.05)';
    c.lineWidth = 0.4 + rand() * strokes;
    const y = rand() * h,
      x = rand() * w - w * 0.42;
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x + w * 0.28, y + rand() * 7, x + w * 0.38, y - 4, x + w * 0.84, y + rand() * 3);
    c.stroke();
  }
}
export function surfaces() {
  const top = texture(768, 256, (c, w, h) => {
    painted(c, w, h, '#bf9b75', 1600, 1.3);
    grain(c, w, h, 14);
  });
  const wall = texture(1024, 512, (c, w, h) => {
    painted(c, w, h, '#ddc3a5', 70, 6);
    grain(c, w, h, 15);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#352316b3');
    g.addColorStop(0.24, '#52352200');
    g.addColorStop(0.55, '#fffae500');
    g.addColorStop(1, '#63310755');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  const green = texture(1600, 800, (c, w, h) => {
    painted(c, w, h, '#2a342e', 410, 3);
    for (let i = 0; i < 330; i++) {
      c.save();
      c.translate(rand() * w, rand() * h);
      c.rotate(rand() * 0.8 - 0.4);
      c.scale(3, 0.6);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 115);
      g.addColorStop(0, '#dde7ce05');
      g.addColorStop(1, '#e4edda00');
      c.fillStyle = g;
      c.fillRect(-116, -116, 232, 232);
      c.restore();
    }
    const v = c.createRadialGradient(580, 350, 100, 760, 390, 900);
    v.addColorStop(0, '#fff0');
    v.addColorStop(1, '#18160fa1');
    c.fillStyle = v;
    c.fillRect(0, 0, w, h);
    grain(c, w, h, 13);
  });
  const floor = texture(1024, 1024, (c, w, h) => {
    for (let i = 0; i < 36; i++)
      for (let j = -1; j < 5; j++) {
        c.save();
        c.translate(j * 256 + (i % 3) * 85, i * 29);
        const k = rand();
        painted(c, 256, 29, 'hsl(' + (26 + k * 7) + ',27%,' + (40 + k * 16) + '%)', 65, 1);
        c.strokeStyle = '#6938189e';
        c.lineWidth = 1.4;
        c.strokeRect(0, 0, 256, 29);
        c.restore();
      }
    grain(c, w, h, 14);
  });
  floor.wrapS = floor.wrapT = T.RepeatWrapping;
  floor.repeat.set(1.8, 2);
  const earth = texture(1536, 768, (c, w, h) => {
    c.fillStyle = '#627678';
    c.fillRect(0, 0, w, h);
    for (const shape of continents) {
      c.beginPath();
      for (const [lng, lat] of shape) c.lineTo(((lng + 180) / 360) * w, ((90 - lat) / 180) * h);
      c.closePath();
      c.fillStyle = pick(['#e4c49c', '#dabb90', '#c6bb98']);
      c.strokeStyle = '#85684a';
      c.lineWidth = 1.4;
      c.stroke();
      c.fill();
    }
    c.fillStyle = '#ecdbb266';
    for (let i = 0; i < w; i += w / 24) {
      c.fillRect(i, 0, 1.6, h);
      c.fillRect(0, i, w, 1.6);
    }
    grain(c, w, h, 21);
  });
  return {
    wood: material(0xffffff, { map: top }),
    wall: material(0xffffff, { map: wall }),
    floor: material(0xffffff, { map: floor, roughness: 0.65 }),
    board: material(0xffffff, { map: green, roughness: 1 }),
    earth: material(0xffffff, { map: earth, roughness: 0.48 }),
  };
}
const shadowMap = texture(128, 128, (c, w, h) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(42,12,3,1)');
  g.addColorStop(0.46, 'rgba(42,12,3,.64)');
  g.addColorStop(1, 'rgba(42,12,3,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
});
const shadowMaterials = new Map();
export function shade(parent, x, y, z, w, d, opacity = 0.45) {
  if (!shadowMaterials.has(opacity))
    shadowMaterials.set(
      opacity,
      new T.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false, opacity }),
    );
  const o = mesh(parent, new T.PlaneGeometry(w, d), shadowMaterials.get(opacity), x, y + 0.004, z);
  o.rotation.x = -pi / 2;
  return o;
}
export function consolidate(g) {
  const parts = new Map();
  g.updateWorldMatrix(true, true);
  const inv = g.matrixWorld.clone().invert();
  g.traverse((o) => {
    if (!o.isMesh) return;
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    geo.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    if (!parts.has(o.material)) parts.set(o.material, []);
    parts.get(o.material).push(geo);
    o.geometry.dispose();
  });
  g.clear();
  for (const [m, gs] of parts) {
    const combined = mergeGeometries(gs);
    if (combined) mesh(g, combined, m);
    gs.forEach((x) => x.dispose());
  }
}
