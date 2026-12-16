// Original oscillator score. All voices, including the airy room sound, are
// synthesized locally, with no recordings, streams or downloaded loops.
export function ambience(button, caption) {
  let ctx,
    master,
    timer,
    next,
    bar = 0,
    enabled = false,
    suspendTimer;
  const chords = [
    [50, 57, 61, 64],
    [45, 52, 59, 61],
    [47, 54, 57, 62],
    [43, 50, 57, 59],
  ];
  const notes = [69, 76, 71, 66, 73, 69, 64, 66, 71, 74, 69, 66, 67, 71, 62, 69];
  const hz = (n) => 440 * 2 ** ((n - 69) / 12);
  function voice(midi, at, peak, attack, length, pan = 0, detune = 0) {
    const wave = ctx.createOscillator(),
      env = ctx.createGain(),
      pos = ctx.createStereoPanner();
    wave.frequency.value = hz(midi);
    wave.detune.value = detune;
    pos.pan.value = pan;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(peak, at + attack);
    env.gain.exponentialRampToValueAtTime(0.00001, at + length);
    wave.connect(env).connect(pos).connect(master);
    wave.start(at);
    wave.stop(at + length + 0.02);
  }
  function air() {
    const n = ctx.sampleRate * 7,
      buffer = ctx.createBuffer(1, n, ctx.sampleRate),
      data = buffer.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(),
      cut = ctx.createBiquadFilter(),
      amp = ctx.createGain();
    src.buffer = buffer;
    src.loop = true;
    cut.type = 'bandpass';
    cut.frequency.value = 650;
    cut.Q.value = 0.72;
    amp.gain.value = 0.024;
    const wind = ctx.createOscillator(),
      swell = ctx.createGain();
    wind.frequency.value = 0.073;
    swell.gain.value = 192;
    wind.connect(swell).connect(cut.frequency);
    src.connect(cut).connect(amp).connect(master);
    wind.start();
    src.start();
  }
  function schedule() {
    if (ctx.currentTime - next > 0.3) next = ctx.currentTime + 0.04;
    if (next > ctx.currentTime + 0.4) return;
    const chord = chords[bar % 4];
    chord.forEach((m, i) => {
      voice(m, next + i * 0.08, 0.036 / (1 + 0.22 * i), 1.7, 11.2, (i - 1.5) * 0.29);
      voice(m, next + i * 0.08, 0.009, 2.3, 10.4, (1.5 - i) * 0.27, i % 2 ? 4 : -4);
    });
    const melody = notes[(3 * bar) % notes.length];
    voice(melody, next + 0.9, 0.027, 0.12, 4.8, -0.3);
    voice(notes[(3 * bar + 1) % notes.length], next + 2.46, 0.018, 0.16, 4.5, 0.28);
    if (bar % 2) voice(notes[(3 * bar + 2) % notes.length], next + 3.24, 0.015, 0.13, 4, 0.08);
    next += 6.24;
    bar++;
  }
  function volume() {
    if (!ctx) return;
    master.gain.setTargetAtTime(enabled ? 0.83 : 0, ctx.currentTime, enabled ? 0.23 : 0.055);
  }
  function tone(level) {
    if (!enabled || !ctx || document.hidden) return;
    const t = ctx.currentTime;
    const pitches = level === 2 ? [62, 69, 74] : level === 1 ? [62, 69] : [57];
    pitches.forEach((note, i) =>
      voice(note, t + 0.17 * i, 0.037 / (1 + i * 0.4), 0.07, 1.66, 0.12 * i),
    );
  }
  const pause = () => {
    clearInterval(timer);
    ctx?.suspend();
  };
  function resume() {
    clearTimeout(suspendTimer);
    ctx.resume();
    volume();
    clearInterval(timer);
    schedule();
    timer = setInterval(schedule, 200);
  }
  function toggle() {
    if (!ctx) {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      next = ctx.currentTime + 0.02;
      air();
    }
    enabled = !enabled;
    if (enabled) resume();
    else {
      volume();
      suspendTimer = setTimeout(pause, 450);
    }
    caption.textContent = enabled ? 'Sound on' : 'Sound off';
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', caption.textContent);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pause();
    } else if (enabled) resume();
  });
  return { tone, toggle };
}
