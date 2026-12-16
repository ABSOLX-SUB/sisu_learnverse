import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { V, group, texture, consolidate } from './studio.js';
import railBytes from '../model/transom.glb';

// Use the Blender sheet pivots for the real paper motion and the accessible link targets.
export function noticeRail(scene, wood, invalidate) {
  const root = group(scene);
  const nav = document.querySelector('header nav');
  const links = [...nav.querySelectorAll('a')];
  const sheets = [];
  const normal = new T.Color(0x000000);
  const lit = new T.Color(0x302112);
  const corner = V();
  const end = V();
  const bytes = railBytes.buffer.slice(
    railBytes.byteOffset,
    railBytes.byteOffset + railBytes.byteLength,
  );
  Promise.all([new GLTFLoader().parseAsync(bytes, ''), document.fonts.load('700 48px Caveat')])
    .then(([{ scene: frame }]) => {
      frame.traverse((obj) => {
        if (!obj.isMesh) return;
        if (obj.material.name === 'Material_16') obj.material = wood;
        obj.castShadow = obj.receiveShadow = true;
      });
      for (const [i, a] of links.entries()) {
        const sheet = frame.getObjectByName('Notice' + i);
        const { width, height } = sheet.userData;
        const map = texture(Math.round((384 * width) / height), 384, (c, w, h) => {
          const edge = c.createLinearGradient(0, 0, 0, h);
          edge.addColorStop(0, '#cabba8');
          edge.addColorStop(0.13, '#fffcf5');
          edge.addColorStop(0.8, '#fff');
          edge.addColorStop(1, '#f1decb');
          c.fillStyle = edge;
          c.fillRect(0, 0, w, h);
          const shade = c.createRadialGradient(w / 2 + 6, 57, 0, w / 2 + 6, 57, 54);
          shade.addColorStop(0, '#451a0ae0');
          shade.addColorStop(1, '#451a0a00');
          c.fillStyle = shade;
          c.fillRect(0, 0, w, h);
          c.fillStyle = '#2c2131';
          c.textAlign = 'center';
          c.font = '700 207px Caveat, cursive';
          c.fillText(a.textContent, w / 2, 278, w - 103);
        });
        map.flipY = false;
        sheet.material.map = map;
        sheet.material.roughness = 1;
        sheet.material.color.multiplyScalar(1.16);
        sheet.rotation.order = 'ZXY';
        root.add(sheet);
        sheets.push({ a, sheet, width, height });
        for (const type of ['pointerenter', 'pointerleave', 'focus', 'blur'])
          a.addEventListener(type, invalidate);
      }
      consolidate(frame);
      root.add(frame);
      nav.classList.add('mounted');
      invalidate();
    })
    .catch((err) => console.warn('Using the HTML notice menu.', err));

  return function updateRail(camera, home, mobile, dt, still) {
    root.visible = !mobile;
    if (!home || mobile) return;
    root.updateMatrixWorld();
    for (const { a, sheet, width, height } of sheets) {
      const active = a.matches(':hover,:focus-visible');
      const target = active && !still ? -0.28 : 0;
      sheet.rotation.x = T.MathUtils.damp(sheet.rotation.x, target, 16, dt);
      sheet.material.emissive.copy(active ? lit : normal);
      sheet.localToWorld(corner.set(-width / 2, height / 2 - 0.163, 0)).project(camera);
      sheet.localToWorld(end.set(width / 2, -height / 2 - 0.163, 0)).project(camera);
      const w = ((end.x - corner.x) * innerWidth) / 2;
      const h = Math.max(38, ((corner.y - end.y) * innerHeight) / 2);
      a.style.setProperty('--x', ((1 + corner.x) * innerWidth) / 2 + 'px');
      a.style.setProperty('--y', ((2 - corner.y - end.y) * innerHeight) / 4 - h / 2 + 'px');
      a.style.setProperty('--w', w + 'px');
      a.style.setProperty('--h', h + 'px');
    }
  };
}
