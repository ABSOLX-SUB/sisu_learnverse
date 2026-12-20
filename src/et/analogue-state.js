import { regulated, threshold, bridgePeak, ripple, clip, gain } from './analogue.js';

// One instrument state drives both the physical bench and the enlarged readout.
// Waveforms use time in input cycles. Scope channels are centred on their DC level.
export function readings(id, s, v, done = []) {
  const sine = (x) => Math.sin(2 * Math.PI * x);
  switch (id) {
    case 43:
      return {
        tested: (i) => s > 1 || done.includes(i),
        low: s === 0 || s === 2 || (s === 1 && done.at(-1) === 0),
      };
    case 44: {
      const cap = s >= 3 ? (s === 3 ? v : 1000) : 0;
      const delta = cap ? ripple(cap) : bridgePeak;
      return {
        cap,
        delta,
        wave: (x) => {
          const rectified = Math.max(0, 6 * Math.SQRT2 * Math.abs(sine(x)) - 1.4);
          // First-order constant-current discharge following each crest.
          return cap ? Math.max(rectified, bridgePeak - delta * ((2 * x + 0.5) % 1)) : rectified;
        },
      };
    }
    case 45: {
      const vin = s === 1 ? v : s >= 3 ? 10.5 : 12;
      return { vin, out: regulated(vin) };
    }
    case 46:
      return { tested: (i) => s > 0 || done.includes(i) };
    case 47:
      return { on: s > 0 || v === 5 };
    case 48: {
      const input = s < 2 ? 20 : s === 2 ? 80 : s === 3 ? v : 30;
      const peak = (input * 0.001 * 40) / 2;
      return { input, output: 2 * clip(peak), clipping: peak > 1, wave: (x) => clip(-peak * sine(x)) };
    }
    case 49: {
      const sensor = s === 0 ? 4.9 : s === 1 ? 6.1 : s === 2 ? v : 5.7;
      return { sensor, on: sensor > threshold };
    }
    case 50: {
      const rf = s === 1 ? v : s >= 3 ? 47 : 100;
      return { rf, output: 20 * Math.abs(gain(rf)), wave: (x) => gain(rf) * 0.01 * sine(x) };
    }
  }
}
