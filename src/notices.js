import * as T from 'three';
import { group, mesh, material, texture } from './studio.js';
import { printNotice } from './print.js';

// Attach both sheets to the plaster at z=0, the camera's registration plane.
function mount(scene, lab, invalidate) {
  const sheet = group(scene);
  const geo = new T.PlaneGeometry(1, 1, 40, 40);
  const v = geo.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i),
      y = v.getY(i);
    const lift = Math.pow(Math.max(0, (lab ? -x : x) - y - 0.62) / 0.38, 2);
    v.setZ(i, 0.003 * Math.sin(9 * x + 3 * y) * (0.5 - y) + 0.028 * lift);
    v.setY(i, y + 0.003 * lift);
  }
  geo.computeVertexNormals();
  const ink = printNotice(lab, invalidate);
  const paper = mesh(
    sheet,
    geo,
    material(0xffffff, { map: ink, emissiveMap: ink, emissive: 0x818181, roughness: 1 }),
  );
  paper.castShadow = false;
  const shadow = texture(384, 512, (c, w, h) => {
    c.shadowColor = '#241403';
    c.shadowBlur = 12;
    c.fillStyle = '#241403';
    c.fillRect(20, 26, w - 40, h - 52);
  });
  mesh(
    sheet,
    new T.PlaneGeometry(1.11, 1.11),
    new T.MeshBasicMaterial({ map: shadow, transparent: true, opacity: 0.44, depthWrite: false }),
    0.009,
    -0.009,
    -0.009,
  ).castShadow = false;
  const tape = texture(256, 78, (c, w, h) => {
    c.fillStyle = '#fce6b5';
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 2) {
      c.fillStyle = 'rgba(255,255,250,' + Math.random() * 0.25 + ')';
      c.fillRect(x, 0, 1, h);
    }
    for (let i = 0; i < h; i += 2) {
      c.clearRect(0, i, Math.random() * 6, 2);
      c.clearRect(w - 6 * Math.random(), i, 6, 2);
    }
  });
  for (const dir of [-1, 1]) {
    const strip = mesh(
      sheet,
      new T.PlaneGeometry(0.18, 0.042),
      material(0xfffbe7, { map: tape, transparent: true, opacity: 0.8, depthWrite: false }),
      dir * 0.423,
      0.495,
      0.007,
    );
    strip.rotation.z = dir * 0.6;
    strip.castShadow = false;
  }
  return sheet;
}
export function notices(scene, invalidate) {
  const targets = [...document.querySelectorAll('#choices .noticeSheet')];
  const prints = [mount(scene, true, invalidate), mount(scene, false, invalidate)];
  return (span, h, px, portrait) => {
    const height = portrait ? Math.min(0.295 * h, span * 0.71) : Math.min(0.555 * h, span * 0.448);
    const width = height * 0.75;
    prints.forEach((sheet, i) => {
      const d = i * 2 - 1;
      const x = portrait ? 0 : d * width * 0.59;
      const y = portrait ? h * 0.431 + d * height * 0.539 : h * 0.421;
      sheet.position.set(x / px, (h * 0.5 - y) / px, 0);
      sheet.scale.set(width / px, height / px, 1);
      targets[i].style.cssText =
        `left:${innerWidth * 0.5 + x}px;top:${y}px;width:${width}px;height:${height}px;transform:translate(-50%,-50%)`;
    });
  };
}
