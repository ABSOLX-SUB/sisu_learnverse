import { doorway, exitPose } from './doorway.js';
import { productStudio } from './products.js';
import { classmates, rows } from './classmates.js';
import { localClock } from './clock.js';
import * as T from 'three';
import { buildRoom } from './room.js';
import { V, rand, pi } from './studio.js';
import { tutor } from './tutor.js';
export function world(canvas, onPick) {
  const r = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(42, 1, 0.065, 85);
  scene.background = new T.Color(0xfce8cc);
  scene.fog = new T.FogExp2(0xf9e6dd, 0.0045);
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;
  // A low window key and soft bounce from the timber floor.
  const hemi = new T.HemisphereLight(0xfff6e9, 0xd8b9a0, 0.83);
  scene.add(hemi);
  const sun = new T.DirectionalLight(0xffebd4, 5.9);
  sun.position.set(-11, 5.5, 9.4);
  sun.target.position.set(0, 1, 3);
  scene.add(sun, sun.target);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: 0.1, far: 38 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.012;
  sun.shadow.bias = -0.00028;
  sun.shadow.radius = 4;
  const fill = new T.DirectionalLight(0xfff4e8, 0.57);
  fill.position.set(5, 6, 6);
  scene.add(fill);
  const { globe, crystal, display, hands, courtyardBackdrop, wall, wood } = buildRoom(scene),
    teacher = tutor(scene, () => {
      dirty = true;
    });
  // Reflected window light keeps the teacher's face readable in the shade.
  const bounce = new T.PointLight(0xffefdd, 2.4, 2.9);
  bounce.position.set(-0.83, 2.95, 1.75);
  teacher.g.add(bounce);
  const updateClass = classmates(scene, () => {
    dirty = true;
  });
  const tickClock = localClock(hands, document.querySelector('#today'));
  const dust = new T.BufferGeometry(),
    pts = [];
  for (let i = 0; i < 155; i++) pts.push(rand() * 12 - 6, rand() * 6.4, rand() * 8.5);
  dust.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
  const motes = new T.Points(
    dust,
    new T.PointsMaterial({
      color: 0xfff5ca,
      size: 0.013,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    }),
  );
  motes.material.sizeAttenuation = false;
  motes.material.size = 1.4;
  scene.add(motes);
  // Trace the light back to the actual window openings through fine layers of air.
  const haze = new T.ShaderMaterial({
    uniforms: {
      sunRay: { value: sun.position.clone().sub(sun.target.position).normalize() },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `varying vec3 point;
      void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        point=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `varying vec3 point;
      uniform vec3 sunRay;
      void main(){
        float run=point.x+6.18;
        vec2 windowPoint=point.yz-run*sunRay.yz/sunRay.x;
        float h=windowPoint.x;
        float pane=mod(windowPoint.y,3.18);
        float edge=min(min(h-1.08,5.62-h),min(pane-.23,2.95-pane));
        edge=min(edge,min(abs(h-2.45),abs(h-4.36))-.055);
        edge=min(edge,abs(pane-1.59)-.058);
        float penumbra=.025+run*.034;
        float light=smoothstep(-penumbra,penumbra,edge);
        light*=smoothstep(0.,.55,run)*(1.-smoothstep(.5,7.6,run));
        gl_FragColor=vec4(1.,.86,.70,.003*light);
      }`,
  });
  const air = new T.InstancedMesh(new T.PlaneGeometry(8, 5.7), haze, 18);
  for (let j = 0; j < 18; j++)
    air.setMatrixAt(j, new T.Matrix4().makeTranslation(-2.18, 2.85, 0.5 + j * 0.36));
  scene.add(air);
  const cursor = new T.Vector2(),
    ease = new T.Vector2(),
    look = V(0, 3.12, 0);
  const board = document.querySelector('.chalk');
  let n = 0,
    focus = 0,
    mobile = false,
    t = 0,
    last = 0,
    dirty = true,
    storyFov = 42;
  // Each shot pairs a lens position and a point of focus.
  const shots = [
    [
      [0, 3.55, 12.97],
      [0, 2.66, 0],
    ],
    [
      [-4.1, 2.7, 8.61],
      [-2.12, 1.3, 4.68],
    ],
    [
      [4.42, 4.47, 3.57],
      [5.67, 3.919, 0.584],
    ],
    [
      [0.14, 3.06, 5.99],
      [1.165, 2.56, 1.4],
    ],
    [
      [-1.364, 3.232, 4.84],
      [-2.61, 2.76, 0.468],
    ],
  ];
  const mini = [
    [
      [1.315, 4.28, 7.72],
      [1.315, 1.62, 0],
    ],
    [
      [-3.9, 3.38, 8.99],
      [-3.87, 0.4, 4.74],
    ],
    [
      [4.55, 4.59, 3.86],
      [4.85, 3.032, 0.584],
    ],
    [
      [0.75, 3.03, 5.98],
      [1.62, 1.36, 1.34],
    ],
    [
      [-2.2, 3.24, 4.9],
      [-3.72, 1.89, 0.916],
    ],
  ];
  const dest = V(),
    aim = V();
  let pullback = null;
  let entry;
  function resetExit() {
    if (entry) entry.visible = false;
    board.style.removeProperty('opacity');
    root.style.removeProperty('--letterbox');
  }
  const products = productStudio(r, () => {
    dirty = true;
  });
  const choices = document.querySelector('#choices');
  const hint = document.querySelector('#scrolltext');
  const root = document.body;
  function showPosters() {
    if (n !== 5) return;
    resetExit();
    pullback = null;
    root.classList.remove('pullback');
    root.classList.add('products');
    choices.hidden = false;
    hint.textContent = 'Back to classroom';
    products.resize();
    dirty = true;
  }
  // A fresh gesture leaves the wide shot. Each following step is reversible.
  function scrub(delta) {
    if (!pullback) return;
    const max = pullback.progress < 1 ? 1 : 3;
    pullback.target = T.MathUtils.clamp(pullback.target + delta, 0, max);
    if (pullback.target === 0) location.hash = 'world';
  }
  function move(index, instant = false, step = 0) {
    resetExit();
    if (index === 5) {
      n = 5;
      if (instant || still || !step) {
        showPosters();
        return;
      }
      pullback = {
        target: step,
        progress: 0,
        from: cam.position.clone(),
        at: look.clone(),
        fov: cam.fov,
      };
      entry ??= doorway(scene, wood, wall);
      products.resize();
      root.classList.add('pullback');
      dirty = true;
      return;
    }
    if (n === 5 && !pullback) instant = true;
    root.classList.remove('pullback', 'products');
    choices.hidden = true;
    products.leave();
    pullback = null;
    cam.fov = storyFov;
    cam.updateProjectionMatrix();
    n = index;
    const [a, b] = (mobile ? mini : shots)[n];
    dest.set(...a);
    aim.set(...b);
    dirty = true;
    if (instant) {
      cam.position.copy(dest);
      look.copy(aim);
      focus = n === 0 ? 1 : 0;
    }
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    r.setPixelRatio(Math.min(devicePixelRatio, 1.55, 2160 / w));
    r.setSize(w, h, false);
    mobile = w / h < 1.03;
    cam.aspect = w / h;
    storyFov = mobile
      ? Math.min(69, Math.max(46, (2 * Math.atan(4.3 / 11.5 / cam.aspect) * 180) / pi))
      : Math.max(39.4, (2 * Math.atan(7.4 / 13 / cam.aspect) * 180) / pi);
    cam.fov = storyFov;
    cam.updateProjectionMatrix();
    if (pullback) {
      resetExit();
      pullback.fov = storyFov;
      products.resize();
      dirty = true;
    } else move(n, true);
  }
  window.addEventListener('resize', resize);
  resize();
  let still = false,
    drag = null,
    spun = false,
    intro = true;
  const spin = { 2: 0, 4: 0 };
  const desks = [];
  for (const { z, seats } of rows)
    for (const x of seats) {
      const surface = new T.Mesh(new T.BoxGeometry(1.81, 0.36, 1.12));
      surface.position.set(x, 1.07, z);
      surface.updateMatrixWorld();
      desks.push(surface);
    }
  const pointer = new T.Vector2(),
    ray = new T.Raycaster();
  function pick(e) {
    if (n === 5) return -1;
    pointer.set((e.clientX / innerWidth) * 2 - 1, 1 - (2 * e.clientY) / innerHeight);
    ray.setFromCamera(pointer, cam);
    const hit = ray.intersectObjects([globe, teacher.g, display], true)[0];
    if (!hit) return n === 0 && ray.intersectObjects(desks, false).length ? 1 : -1;
    for (let cur = hit.object; cur; cur = cur.parent) {
      if (cur === globe) return 4;
      if (cur === teacher.g) return 3;
      if (cur === display) return 2;
    }
    return -1;
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return;
    spun = false;
    const id = pick(e);
    if (id === 2 || id === 4) {
      drag = { id, x: e.clientX, y: e.clientY, angle: spin[id], pointer: e.pointerId };
      canvas.setPointerCapture(e.pointerId);
    }
  };
  canvas.onpointerup = canvas.onpointercancel = () => {
    drag = null;
  };
  window.addEventListener('pointermove', (e) => {
    if (drag && e.pointerId === drag.pointer) {
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) spun = true;
      if (spun) {
        spin[drag.id] = drag.angle + dx * 0.013;
        dirty = true;
        canvas.style.cursor = 'grabbing';
        return;
      }
    }
    if (e.pointerType !== 'mouse') return;
    cursor.set((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight);
    if (e.target === canvas) canvas.style.cursor = pick(e) > 0 ? 'pointer' : 'default';
  });
  canvas.onclick = (e) => {
    if (spun) return;
    const i = pick(e);
    if (i > 0) onPick(i);
  };
  function update(now) {
    if (now - last < 16 || document.hidden) return;
    const dt = Math.min(0.13, (now - last) / 1000);
    last = now;
    if (tickClock()) dirty = true;
    if (!still) {
      t += dt;
      ease.lerp(cursor, 1 - Math.exp(-dt * 3));
    } else if (!dirty) return;
    if (n === 5) {
      if (pullback && (still || pullback.progress === 3)) showPosters();
      if (!pullback) {
        products.draw(t, ease);
        dirty = false;
        return;
      }
      // Smooth individual wheel notches. There is no time-driven camera path.
      pullback.progress = T.MathUtils.damp(
        pullback.progress,
        pullback.target,
        pullback.target > 1 || pullback.progress > 1 ? 7 : 18,
        dt,
      );
      if (Math.abs(pullback.progress - pullback.target) < 0.002)
        pullback.progress = pullback.target;
      const p = Math.min(1, pullback.progress);
      const travel = pullback.progress - p;
      entry.visible = travel > 0;
      if (mobile)
        root.style.setProperty('--letterbox', 1 - T.MathUtils.smoothstep(travel, 1, 1.68));
      board.style.opacity = travel > 0.44 ? '0' : '1';
      const label =
        p < 1
          ? 'Scroll to zoom out'
          : travel < 0.94
            ? 'Scroll through the doors'
            : 'Scroll to the posters';
      if (hint.textContent !== label) hint.textContent = label;
      const turn = 1 - (1 - p) ** 2;
      const back = mobile ? 20.62 : 17.75;
      cam.position.copy(pullback.from).lerp(V(0, 4.4, back), p);
      cam.position.x = pullback.from.x * (1 - turn);
      look.copy(pullback.at).lerp(V(0, 2.05, 0), turn);
      const halfWidth = mobile ? 0.516 : 0.867;
      cam.fov = T.MathUtils.lerp(
        pullback.fov,
        Math.max(43, (2 * Math.atan(halfWidth / cam.aspect) * 180) / pi),
        p,
      );
      if (travel > 0) exitPose(cam, look, travel, back, cam.fov);
      cam.updateProjectionMatrix();
      focus = 0;
    } else {
      const k = still ? 1 : 1 - Math.exp(-dt * 5);
      if (intro && !still && n === 0) {
        cam.position.z += mobile ? 0.8 : 1.38;
        cam.position.y += 0.35;
      }
      intro = false;
      cam.position.lerp(dest, k);
      look.lerp(aim, k);
      focus += ((n === 0 ? 1 : 0) - focus) * k;
      if (mobile) {
        const lens = Math.max(67, (2 * Math.atan(0.296 / cam.aspect) * 180) / pi);
        cam.fov = storyFov + (lens - storyFov) * focus;
        cam.updateProjectionMatrix();
      }
    }
    const eye = cam.position.clone();
    const travel = pullback ? Math.max(0, pullback.progress - 1) : 0;
    const strength = (mobile ? 0.18 : 1) * (1 - T.MathUtils.smoothstep(travel, 0, 1));
    cam.position.x += ease.x * 0.144 * strength;
    cam.position.y += (ease.y * 0.092 + Math.sin(t * 0.73) * 0.019) * strength;
    cam.lookAt(look);
    cam.updateMatrixWorld();
    const reveal = mobile && n === 5 ? T.MathUtils.smoothstep(cam.position.z, 6, 12) : 0;
    teacher.g.position.x = mobile ? 1.62 + reveal * 0.77 : 2.39;
    motes.material.opacity = n === 5 ? 0.1 : 0.22;
    updateClass(t, mobile && n !== 5, cam.position);
    teacher.update(t, ease.x, ease.y, n === 3, dt, still);
    crystal.rotation.y = t * 0.68 + spin[2];
    crystal.position.y = 0.745 + 0.04 * Math.sin(t * 2);
    globe.rotation.y = -2.94 + spin[4] + 0.405 * Math.sin(t * 0.43);
    motes.rotation.y = Math.sin(t * 0.18) * 0.082;
    motes.position.y = 0.125 * Math.sin(t * 0.63);
    if (n === 0 || (n === 5 && travel < 0.5) || focus > 0.8) {
      if (n === 0) {
        const points = [
          [4, globe, -0.13, 0.73],
          [2, crystal, -0.315, 0.34],
          [3, teacher.anchor, 0.586, 0.258],
        ];
        for (const [idx, obj, dx, dy] of points) {
          const label = document.querySelector('.hot' + idx);
          if (!label) continue;
          const pos = obj
            .getWorldPosition(V())
            .add(V(dx, dy, 0))
            .project(cam);
          label.style.left = (pos.x + 1) * 50 + '%';
          label.style.top = (1 - pos.y) * 50 + '%';
        }
      }
      const start = V(-4.15, 5.14, 0.286).project(cam),
        end = V(4.15, 1.28, 0.286).project(cam);
      const x = ((start.x + 1) * innerWidth) / 2,
        y = ((1 - start.y) * innerHeight) / 2;
      const w = ((end.x - start.x) * innerWidth) / 2,
        h = ((start.y - end.y) * innerHeight) / 2;
      board.style.transform =
        'translate3d(' + x + 'px,' + y + 'px,0) scale(' + w / 1000 + ',' + h / 465 + ')';
    }
    // The painted view outside the right windows would cut across the real courtyard.
    courtyardBackdrop.visible = travel < 1;
    scene.background.setHex(travel > 0.39 ? 0xbde6f4 : 0xfce8cc);
    r.render(scene, cam);
    if (travel > 0.35) products.draw(t, ease, cam, travel);
    cam.position.copy(eye);
    dirty = false;
  }
  return {
    move,
    scrub,
    update,
    resize,
    didSpin: () => spun,
    setStill(v) {
      still = v;
      dirty = true;
    },
    renderer: r,
  };
}
