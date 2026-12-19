import * as T from 'three';
import { graphicsBudget } from './device.js';
import { hostedPreview } from './hosting.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import clips from './voices.json';

let rig, renderer;
export function sinhalaVoice() {
  return window.speechSynthesis?.getVoices().find((v) => /^si(-|$)/i.test(v.lang));
}
import { acting, articulation, browserSpeechTrack, speechTrack } from './performance.js';
import shapes from './visemes.json';
export function presenter(host, still, onPlay) {
  const { limited } = graphicsBudget(navigator);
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
    deferred,
    onComplete,
    pausedAt = null,
    playAttempt = 0,
    lips = [],
    arms = [],
    alive = true,
    animated = true,
    actor,
    profile,
    frame,
    audio,
    utterance,
    spokenAt = null;
  let last = 0,
    track,
    ready = false;
  const fallback = host.querySelector('img');
  function pose(t) {
    if (pausedAt !== null) return shapes[0];
    if (audio && !audio.paused && audio.currentTime > 0)
      return articulation(track, audio.currentTime * 1000);
    if (utterance && spokenAt !== null) return articulation(track, t - spokenAt);
    return shapes[0];
  }
  function draw(t) {
    if (!alive || !animated) return;
    frame = requestAnimationFrame(draw);
    const interval = audio || utterance ? (limited ? 30 : 14) : (limited ? 62 : 32);
    if (!ready || document.hidden || t - last < interval || !host.clientWidth || !host.clientHeight)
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
      compact ? 1.76 : host.closest('.mentorPreview') ? 2.92 : 2.14,
      (1.39 * h) / w,
    );
    const top = compact ? 3.77 : 3.78 + height * 0.027;
    cam.position.set(0, top - height / 2, 8);
    cam.left = -(cam.right = (height * w) / h / 2);
    cam.bottom = -(cam.top = height / 2);
    cam.updateProjectionMatrix();
    const reduced = still();
    const sec = reduced ? 0 : t / 1000;
    const mouth = pose(t);
    const speaking = !reduced && mouth.some((v) => v > 0);
    const m = acting(sec, profile.id, mouth, speaking, thinking, reduced);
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
    cancelAnimationFrame(frame);
    ready = false;
    if (actor) scene.remove(actor);
    actor = null;
    profile = p;
    fallback.src = p.portrait;
    fallback.hidden = false;
    if (renderer) renderer.domElement.hidden = true;
    load(p);
  }
  function bindTeacher(p) {
    actor = rig;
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
    onComplete = deferred = null;
    pending?.abort();
    pending = null;
    if (audio) {
      audio.onended = audio.onerror = null;
      audio.pause();
      audio = null;
    }
    if (utterance) {
      utterance.onstart = utterance.onboundary = utterance.onend = utterance.onerror = null;
      window.speechSynthesis.cancel();
      if (pausedAt !== null) window.speechSynthesis.resume();
      utterance = null;
    }
    pausedAt = null;
    spokenAt = null;
    track = null;
    onPlay(false, error);
  }
  // Only the end of a narration may advance a lesson. Navigation and manual
  // stops discard the callback, including any queued speech from a slow fetch.
  function finish(error = false) {
    const done = onComplete;
    stop(error);
    done?.(error);
  }
  function playAudio() {
    const current = audio;
    const attempt = ++playAttempt;
    current.play().catch(() => {
      // Pausing before playback starts also rejects the original play promise.
      if (current === audio && attempt === playAttempt && pausedAt === null) finish(true);
    });
  }
  function start(clip, text, voice) {
    if (pausedAt !== null) {
      deferred = () => start(clip, text, voice);
      return;
    }
    try {
      if (clip?.src && clip.marks?.some(([, id]) => id > 0)) {
        track = speechTrack(clip.marks);
        const current = (audio = new Audio(clip.src));
        current.playbackRate = profile.speed;
        current.preservesPitch = false;
        current.onended = () => current === audio && finish();
        current.onerror = () => current === audio && finish(true);
        playAudio();
        return;
      }
      if (!text || !window.speechSynthesis) return finish(true);
      const current = (utterance = new SpeechSynthesisUtterance(text));
      if (voice) current.voice = voice;
      current.lang = voice?.lang || 'en-US';
      current.rate = profile.speed;
      const estimated = browserSpeechTrack(text, current.rate);
      track = estimated.track;
      current.onstart = () => {
        spokenAt = pausedAt ?? performance.now();
      };
      current.onboundary = (e) => {
        const offset = estimated.offsets[e.charIndex];
        if (offset !== undefined) spokenAt = (pausedAt ?? performance.now()) - offset;
      };
      current.onend = () => current === utterance && finish();
      current.onerror = () => current === utterance && finish(true);
      window.speechSynthesis.speak(current);
    } catch {
      finish(true);
    }
  }
  function pause() {
    if (pausedAt !== null || !(pending || audio || utterance)) return false;
    pausedAt = performance.now();
    if (audio) audio.pause();
    if (utterance) window.speechSynthesis.pause();
    onPlay(false, false);
    return true;
  }
  function resume() {
    if (pausedAt === null) return false;
    if (spokenAt !== null) spokenAt += performance.now() - pausedAt;
    pausedAt = null;
    onPlay(true);
    if (deferred) {
      const begin = deferred;
      deferred = null;
      begin();
    } else if (audio) playAudio();
    else if (utterance) window.speechSynthesis.resume();
    return true;
  }
  function play(key, text, voice) {
    if (!alive) return;
    if (pending || deferred || audio || utterance) return stop();
    onPlay(true);
    start(typeof key === 'string' ? clips[key] : key, text, voice);
  }
  async function prepare(text, signal) {
    if (hostedPreview || location.protocol === 'file:') return;
    try {
      const res = await fetch('/api/say', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice: profile.voice }),
        signal,
      });
      if (res.ok) return await res.json();
    } catch {
      // Fall back to the browser voice when local synthesis is unavailable.
    }
  }
  async function read(text, si, done, prepared) {
    if (!alive) return;
    if (pending || deferred || audio || utterance) {
      stop();
      if (!done) return;
    }
    onComplete = done;
    if (si) {
      const local = sinhalaVoice();
      if (!local) return finish(true);
      return play(null, text, local);
    }
    const request = (pending = new AbortController());
    onPlay(true);
    const spoken = await (prepared ?? prepare(text, request.signal));
    if (request !== pending) return;
    pending = null;
    start(spoken, text);
  }
  let requestId = 0;
  async function load(p) {
    const id = ++requestId;
    try {
      renderer ??= new T.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, limited ? 1.25 : 1.75));
      host.append(renderer.domElement);
      const name = 'Faculty' + p.id;
      if (rig?.name !== name) {
        // The single-file export still carries the combined Blender scene.
        const url = location.protocol === 'file:' ? 'assets/faculty.glb' : p.portrait.replace(/\.png$/, '.glb');
        const model = await new GLTFLoader().loadAsync(url);
        if (!alive || requestId !== id) return;
        const next = model.scene.getObjectByName(name);
        if (!next) throw Error('Teacher unavailable');
        // Keep only the selected teacher in GPU memory across lessons.
        rig?.traverse((m) => {
          if (!m.isMesh) return;
          m.geometry.dispose();
          m.material.dispose();
        });
        rig = next;
        rig.traverse((m) => {
          if (m.isMesh) m.frustumCulled = false;
        });
      }
      bindTeacher(p);
      renderer.domElement.hidden = !animated;
      if (animated) frame = requestAnimationFrame(draw);
    } catch (err) {
      console.warn('Using the Blender portrait', err);
    }
  }
  return {
    select,
    prepare,
    read,
    pause,
    resume,
    animate(enabled) {
      if (enabled === animated) return;
      animated = enabled;
      cancelAnimationFrame(frame);
      if (enabled) {
        if (ready) frame = requestAnimationFrame(draw);
      } else {
        fallback.hidden = false;
      }
      if (renderer) renderer.domElement.hidden = !enabled || !ready;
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
      if (actor) scene.remove(actor);
      renderer?.domElement.remove();
    },
  };
}
