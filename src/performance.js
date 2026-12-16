import shapes from './visemes.json' with { type: 'json' };

export const lipKeys = ['Open', 'Round', 'Wide', 'Closed', 'Bite', 'Tongue', 'Purse', 'Grin'];
const ease = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v));
const bell = (x, width) => Math.exp(-((x / width) ** 2));

// The desktop voices give both halves of a diphthong the same start time.
// Split that interval, then anticipate the next sound without losing closures.
export function speechTrack(marks) {
  const track = [];
  for (let i = 0; i < marks.length; ) {
    const ms = marks[i][0];
    let end = i + 1;
    while (marks[end]?.[0] === ms) end++;
    const length = ((marks[end]?.[0] ?? ms + 95) - ms) / (end - i);
    for (let j = i; j < end; j++) {
      const id = marks[j][1],
        at = ms + (j - i) * length;
      // Leave the short closure before a P, B or M visible even on a small
      // face. The lookup below needs strictly ordered cues at high speeds.
      const lead = id === 21 ? 36 : 24;
      const target = Math.max(
        at + Math.min(19, length * 0.23) - lead,
        (track.at(-1)?.at ?? -Infinity) + 1,
      );
      track.push({ at: target, id, duration: length });
    }
    i = end;
  }
  const last = track.at(-1);
  if (last?.id) track.push({ at: last.at + last.duration, id: 0, duration: 120 });
  return track;
}

// Device voices expose word boundaries, but no timed mouth shapes. Estimate
// within each word and re-anchor to the device's UTF-16 index as it speaks.
export function browserSpeechTrack(text, rate = 1) {
  const marks = [],
    offsets = [];
  let ms = 0;
  function cue(id, duration) {
    marks.push([ms, id]);
    ms += duration / rate;
  }
  for (const { 0: sound, index } of text.matchAll(/ph|sh|ch|th|oo|ee|ea|[.,!?;:\s…]+|./giu)) {
    offsets[index] = ms;
    const c = sound.toLowerCase();
    if (/[.!?…\n]/.test(c)) cue(0, 320);
    else if (/[,;:]/.test(c)) cue(0, 175);
    else if (/\s/.test(c)) ms += 30 / rate;
    else if (/^[mbpමබපභඵ]$/.test(c)) cue(21, 82);
    else if (/^[fvවෆ]$|^ph$/.test(c)) cue(18, 78);
    else if (/^(sh|ch)$|[ශෂචජ]/.test(c)) cue(16, 95);
    else if (c === 'th') cue(17, 72);
    else if (/^[wuඋඌුූ]$|^oo$/.test(c)) cue(7, 103);
    else if (/[oඔඕොෝ]/.test(c)) cue(8, 114);
    else if (/[eiඉඊිීඑඒෙේ]/.test(c)) cue(6, 100);
    else if (/[aඅආාඇඈැෑ]/.test(c)) cue(2, 115);
    else if (/[lලළ]/.test(c)) cue(14, 68);
    else if (/[szස]/.test(c)) cue(15, 78);
    else if (/[tdnතටදඩනණ]/.test(c)) cue(19, 68);
    else if (/[\p{L}\p{N}]/u.test(c)) cue(20, 76);
    // Sinhala consonants have an inherent short vowel unless a following
    // vowel sign or virama supplies or suppresses it.
    if (/[ක-ෆ]/.test(c) && !/[්ා-ෟ]/.test(text[index + 1])) cue(1, 70);
  }
  cue(0, 95);
  return { track: speechTrack(marks), offsets };
}

export function articulation(track, ms) {
  let lo = 0,
    hi = track.length;
  while (lo < hi) {
    const k = (lo + hi) >> 1;
    if (track[k].at <= ms) lo = k + 1;
    else hi = k;
  }
  const prev = track[lo - 1],
    next = track[lo];
  const a = shapes[prev?.id ?? 0],
    b = shapes[next?.id ?? 0];
  const shortBlend = !prev?.id || !next?.id || prev.id === 21;
  const span = next && prev ? Math.min(shortBlend ? 40 : 72, (next.at - prev.at) * 0.65) : 1;
  const t = next && prev ? ease(1 - (next.at - ms) / span) : 0;
  return a.map((x, i) => x + (b[i] - x) * t);
}

// Both the Blender bake and the browser sample the same clock-based curves.
export function acting(sec, id, weights, speaking, thinking = false, reduced = false) {
  const t = sec + id * 0.79;
  const [open, round, wide, closed, bite, tongue, purse] = weights;
  const jaw = 0.92 * open + 0.56 * round + 0.28 * wide + 0.32 * tongue + 0.12 * purse;
  const cycle = (t + 1.18) % 9.78;
  const blink = reduced
    ? 0
    : Math.max(
        ...[2.61, 6.17, 6.49, 9.3].map((b) => {
          const d = cycle - b;
          return ease(1 - Math.abs(d) / (d < 0 ? 0.077 : 0.124));
        }),
      );
  const thought = thinking && !reduced ? 1 : 0;
  const accent = speaking && !reduced ? 0.65 * bell((t % 2.17) - 0.47, 0.29) + 0.42 * jaw : 0;
  const smile = reduced
    ? 0.14
    : 0.16 + 0.47 * bell((t % 5.39) - 1.1, 0.83) + 0.09 * Math.cos(2 * t);
  const grin =
    (1 -
      Math.min(
        1,
        weights.reduce((sum, v) => sum + v, 0),
      )) *
    smile;
  const glance = reduced ? 0 : bell((t % 5.87) - 3.34, 0.23);
  return {
    values: {
      ...Object.fromEntries(lipKeys.map((name, i) => [name, weights[i] || 0])),
      Grin: grin,
      Jaw: jaw,
      Blink: blink,
      Squint: (1 - blink) * (0.22 * smile + 0.22 * thought + 0.12 * wide),
    },
    pitch: reduced ? 0 : 0.019 * Math.sin(2 * t) + 0.043 * accent - 0.045 * thought + 0.025 * jaw,
    yaw: reduced ? 0 : 0.018 + 0.048 * Math.sin(t * 1.21) + 0.132 * thought + 0.044 * glance,
    roll: reduced
      ? 0
      : (id === 3 ? -0.095 : id === 1 ? 0.048 : 0) +
        0.024 * Math.cos(t * 1.53) +
        0.028 * smile -
        0.054 * thought,
    gaze: 0.006 * glance + 0.009 * thought,
    left: 0.032 * accent + 0.017 * thought + 0.008 * smile,
    right: 0.024 * accent - 0.011 * thought + 0.006 * smile,
  };
}
