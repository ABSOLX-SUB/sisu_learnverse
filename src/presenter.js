import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import clips from './voices.json';

let rig, renderer;
export function sinhalaVoice() {
  return window.speechSynthesis?.getVoices().find((v) => /^si(-|$)/i.test(v.lang));
}
import { acting, articulation, speechTrack } from './performance.js';
import shapes from './visemes.json';
export function presenter(host, still, onPlay) {
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 25);
  const light = (hex, power, x, y, z) => {
    const l = new T.DirectionalLight(hex, power);
    l.position.set(x, y, z);
    scene.add(l);
  };
  scene.add(new T.HemisphereLight(0xfff9fa, 0xffe5df, 1.55));
  light(0xfff6df, 2.04, -3, 5, 4);
  light(0xdce9ff, 0.83, 3, 2, 3);
  light(0xfff4ed, 2.92, 1, 4, -4);
  let head,
    brows,
    gaze,
    thinking = false,
    pending,
    lips = [],
    arms = [],
    alive = true,
    animated = true,
    actor,
    profile,
    frame,
    clip,
    audio,
    utterance,
    word = 0,
    spokenAt = 0;
  let last = 0,
    track,
    ready = false;
  const fallback = host.querySelector('img');
  function pose(t) {
    if (audio) return articulation(track, audio.currentTime * 1000);
    if (utterance && spokenAt) {
      const i = word + Math.floor((t - spokenAt) / 87);
      const c = utterance.text[Math.min(i, utterance.text.length - 1)].toLowerCase();
      return shapes[
        /[පබමmbp\s]/.test(c)
          ? 21
          : /[ුූොෝඔඕuow]/.test(c)
            ? 7
            : /[ඉිීෙේie]/.test(c)
              ? 6
              : /[fv]/.test(c)
                ? 18
                : /[aආා]/.test(c)
                  ? 2
                  : i % 2
                    ? 1
                    : 14
      ];
    }
    return shapes[0];
  }
  function draw(t) {
    if (!alive || !animated) return;
    frame = requestAnimationFrame(draw);
    if (!ready || document.hidden || t - last < (audio || utterance ? 14 : 30) || !host.clientWidth)
      return;
    last = t;
    const w = host.clientWidth,
      h = host.clientHeight;
    if (
      renderer.domElement.width !== Math.floor(w * renderer.getPixelRatio()) ||
      renderer.domElement.height !== Math.floor(h * renderer.getPixelRatio())
    )
      renderer.setSize(w, h, false);
    const compact = h < 220;
    const height = Math.max(
      compact ? 1.87 : host.closest('.mentorPreview') ? 2.92 : 2.14,
      (1.39 * h) / w,
    );
    const top = 3.78 + height * 0.027;
    cam.position.set(0, top - height / 2, 8);
    cam.left = -(cam.right = (height * w) / h / 2);
    cam.bottom = -(cam.top = height / 2);
    cam.updateProjectionMatrix();
    const sec = still() ? 0 : t / 1000;
    const speaking = !!(audio || utterance) && !still();
    const m = acting(sec, profile.id, pose(t), speaking, thinking, still());
    head.rotation.set(m.pitch, m.yaw, m.roll, 'YXZ');
    gaze.position.x = m.gaze;
    for (const [i, amount] of [m.left, m.right].entries()) {
      brows[i].position.y = 0.653 + amount;
      brows[i].rotation.z = amount * (i ? -2.2 : 2.2);
    }
    for (const { mesh, index, key } of lips) mesh.morphTargetInfluences[index] = m.values[key];
    actor.scale.y = 1 + 0.003 * Math.sin(2.4 * sec);
    arms.forEach((a, i) => {
      a.rotation.x =
        -0.025 -
        0.02 * Math.cos(sec * 2 + i) -
        (speaking ? 0.075 * (1 + Math.sin(sec * 2.3 + i * 3)) : 0);
    });
    renderer.render(scene, cam);
    fallback.hidden = true;
  }
  function select(p) {
    if (profile !== p) stop();
    profile = p;
    fallback.src = p.portrait;
    fallback.hidden = false;
    if (!rig) return;
    if (actor) rig.add(actor);
    actor = rig.getObjectByName('Faculty' + p.id);
    actor.position.x = 0;
    scene.add(actor);
    const part = (name) => actor.getObjectByName(name + p.id);
    head = part('Head');
    brows = [part('BrowL'), part('BrowR')];
    gaze = part('Gaze');
    arms = [part('ArmL'), part('ArmR')];
    lips = [];
    actor.traverse((mesh) => {
      for (const [key, index] of Object.entries(mesh.morphTargetDictionary || {}))
        lips.push({ mesh, key, index });
    });
    ready = true;
  }
  function stop(error = false) {
    pending?.abort();
    pending = null;
    if (audio) {
      audio.onended = audio.onerror = null;
      audio.pause();
      audio = null;
    }
    if (utterance) {
      utterance.onend = utterance.onerror = null;
      window.speechSynthesis.cancel();
      utterance = null;
    }
    spokenAt = word = 0;
    onPlay(false, error);
  }
  function play(key, text, voice) {
    if (audio || utterance) {
      stop();
      return;
    }
    onPlay(true);
    if (voice || (!key && text)) {
      utterance = new SpeechSynthesisUtterance(text);
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || 'en-US';
      utterance.rate = profile.speed;
      utterance.onstart = () => {
        spokenAt = performance.now();
      };
      utterance.onboundary = (e) => {
        word = e.charIndex;
        spokenAt = performance.now();
      };
      utterance.onend = () => stop();
      utterance.onerror = () => stop(true);
      window.speechSynthesis.speak(utterance);
    } else {
      clip = typeof key === 'string' ? clips[key] : key;
      track = speechTrack(clip.marks);
      const current = (audio = new Audio(clip.src));
      audio.playbackRate = profile.speed;
      audio.preservesPitch = false;
      audio.onended = () => stop();
      audio.onerror = () => stop(true);
      audio.play().catch(() => {
        if (current === audio) stop(true);
      });
    }
  }
  async function read(text, si) {
    if (pending || audio || utterance) return stop();
    if (si) {
      const local = sinhalaVoice();
      if (!local) return stop(true);
      return play(null, text, local);
    }
    const request = (pending = new AbortController());
    onPlay(true);
    try {
      const res = await fetch('/api/say', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice: profile.voice }),
        signal: request.signal,
      });
      if (!res.ok) throw Error();
      const spoken = await res.json();
      if (request === pending) play(spoken);
    } catch {
      if (request === pending) {
        if (window.speechSynthesis) play(null, text, null);
        else stop(true);
      }
    } finally {
      if (request === pending) pending = null;
    }
  }
  async function load() {
    try {
      renderer ??= new T.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.domElement.hidden = !animated;
      host.append(renderer.domElement);
      if (!rig) {
        const model = await new GLTFLoader().loadAsync('assets/faculty.glb');
        if (!alive) return;
        rig = model.scene;
        rig.traverse((m) => {
          if (m.isMesh) m.frustumCulled = false;
        });
      }
      if (profile) select(profile);
      draw(0);
    } catch (err) {
      console.warn('Using the Blender portrait', err);
    }
  }
  load();
  return {
    select,
    read,
    animate(enabled) {
      if (enabled === animated) return;
      animated = enabled;
      cancelAnimationFrame(frame);
      if (enabled) {
        if (ready) frame = requestAnimationFrame(draw);
      } else {
        fallback.hidden = false;
      }
      if (renderer) renderer.domElement.hidden = !enabled;
    },
    thinking(value) {
      thinking = value;
    },
    play,
    stop,
    dispose() {
      alive = false;
      stop();
      cancelAnimationFrame(frame);
      if (actor) rig.add(actor);
      renderer?.domElement.remove();
    },
  };
}
