// The realistic 3D stage for a Biosystems workshop: a lit scene the learner can drag to look around.
// Each world is driven by the same demo position f (0 to 1) as the diagrams.
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { poultryWorld } from './real-poultry.js';
import { soilWorld } from './real-soil.js';
import { surveyWorld } from './real-survey.js';
import { waterWorld } from './real-water.js';
import { plantWorld } from './real-plant.js';
import { aquaWorld } from './real-aqua.js';
import { foodWorld } from './real-food.js';
import { cropWorld } from './real-crops.js';
import { pumpWorld } from './real-pumps.js';
import { machineWorld } from './real-machines.js';
import { smartWorld } from './real-smart.js';
import { gardenWorld } from './real-garden.js';

// A soft darkening toward the corners and slightly richer colour, like a camera lens.
const lens = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      c.rgb *= 0.7 + 0.3 * smoothstep(0.85, 0.3, distance(vUv, vec2(0.5)));
      c.rgb = mix(vec3(dot(c.rgb, vec3(0.299, 0.587, 0.114))), c.rgb, 1.1);
      gl_FragColor = c;
    }`,
};
const worlds = { 1: soilWorld, 2: surveyWorld, 3: waterWorld, 4: plantWorld, 5: aquaWorld, 7: foodWorld, 8: cropWorld, 9: pumpWorld, 10: machineWorld, 11: smartWorld, 12: gardenWorld, 6: poultryWorld };
export const hasWorld = (zone) => zone in worlds;

export function realStage(host, zone, job, t) {
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  const scene = new T.Scene(),
    pmrem = new T.PMREMGenerator(renderer),
    light = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = light.texture;
  scene.environmentIntensity = 0.3;
  const world = worlds[zone](job, t),
    sky = world.sky || '#1c2b33';
  scene.background = new T.Color(sky);
  scene.fog = new T.Fog(sky, world.sky ? 16 : 7, world.sky ? 60 : 14);
  if (world.sky) renderer.toneMappingExposure = 0.5;
  scene.add(world.group);
  const camera = new T.PerspectiveCamera(36, 1, 0.05, world.sky ? 2000000 : 40);
  camera.position.set(...world.view.from);
  // Guide lines sit on layer 1, so the telescope view does not show them.
  camera.layers.enable(1);
  const scopeCamera = new T.PerspectiveCamera(5, 1, 0.12, camera.far),
    composer = new EffectComposer(renderer, new T.WebGLRenderTarget(1, 1, { samples: 4, type: T.HalfFloatType })),
    bloom = new UnrealBloomPass(new T.Vector2(256, 256), world.sky ? 0.05 : 0.25, 0.6, world.sky ? 3 : 1.2);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  composer.addPass(new ShaderPass(lens));
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...world.view.at);
  Object.assign(controls, { enableDamping: true, enablePan: false, minDistance: 0.9, maxDistance: world.view.max || 5, maxPolarAngle: 1.5, minPolarAngle: 0.15 });
  const hud = document.createElement('div'),
    tags = document.createElement('div'),
    hint = document.createElement('small'),
    scope = document.createElement('div');
  hud.className = 'btHud';
  tags.className = 'btTags';
  hint.className = 'btHint';
  hint.textContent = t('Drag to look around · scroll to zoom', 'වටපිට බැලීමට අදින්න · විශාලනයට scroll කරන්න');
  scope.className = 'btScope';
  scope.hidden = true;
  scope.innerHTML = `<i></i><span>${t('Through the telescope', 'දුරේක්ෂය තුළින්')}</span>`;
  host.append(renderer.domElement, tags, hud, hint, scope);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  let f = 0,
    frame,
    alive = true;
  const spot = new T.Vector3();
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  function render() {
    controls.update();
    const time = performance.now() / 1000;
    world.update(f, time);
    world.group.userData.tick?.(time);
    composer.render();
    // What the surveyor sees: a magnified view along the line of sight.
    const sightline = world.scope?.(f),
      size = Math.round(Math.min(210, host.clientHeight * 0.36));
    scope.hidden = !sightline;
    if (sightline && size > 60) {
      scope.style.width = scope.style.height = size + 'px';
      spot.set(...sightline.at);
      scopeCamera.position.set(...sightline.from);
      scopeCamera.lookAt(spot);
      renderer.setScissorTest(true);
      renderer.setViewport(14, 14, size, size);
      renderer.setScissor(14, 14, size, size);
      renderer.render(scene, scopeCamera);
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, host.clientWidth, host.clientHeight);
    }
    // Name tags follow their place in the scene.
    const list = world.labels(f),
      w = host.clientWidth,
      h = host.clientHeight;
    while (tags.children.length < list.length) tags.append(document.createElement('span'));
    [...tags.children].forEach((tag, i) => {
      const item = list[i];
      spot.set(...(item?.at || [0, 0, 0])).project(camera);
      const seen = item && item.show > 0.02 && spot.z < 1;
      tag.hidden = !seen;
      if (!seen) return;
      if (tag.textContent !== item.text) tag.textContent = item.text;
      tag.style.cssText = `left:${(((spot.x + 1) / 2) * w).toFixed(1)}px;top:${(((1 - spot.y) / 2) * h).toFixed(1)}px;opacity:${Math.min(1, item.show).toFixed(2)};--tone:${item.tone || '#ffffff'}`;
    });
  }
  const watcher = new ResizeObserver(() => {
    resize();
    render();
  });
  watcher.observe(host);
  // On slower devices, draw fewer pixels rather than drop frames.
  let last = 0,
    slow = 0,
    counted = 0;
  const loop = (now = 0) => {
    if (!alive) return;
    const gap = now - last;
    last = now;
    if (gap > 0 && gap < 250) {
      counted++;
      if (gap > 40) slow++;
      if (counted >= 45) {
        const ratio = renderer.getPixelRatio();
        if (slow > 30 && ratio > 1) {
          renderer.setPixelRatio(Math.max(1, ratio * 0.75));
          resize();
        }
        slow = counted = 0;
      }
    }
    render();
    frame = requestAnimationFrame(loop);
  };
  resize();
  loop();
  return {
    set(value) {
      f = value;
      const text = world.hud(f);
      if (hud.innerHTML !== text) hud.innerHTML = text;
    },
    dispose() {
      alive = false;
      cancelAnimationFrame(frame);
      watcher.disconnect();
      controls.dispose();
      scene.traverse((item) => {
        item.geometry?.dispose();
        for (const material of [].concat(item.material || [])) {
          material.map?.dispose();
          material.dispose();
        }
      });
      composer.dispose();
      light.dispose();
      pmrem.dispose();
      renderer.dispose();
      host.replaceChildren();
    },
  };
}

// Step captions a 3D world carries for a practical that has no flat diagram.
export const worldSteps = (zone, job) => worlds[zone]?.steps?.[job] || null;
