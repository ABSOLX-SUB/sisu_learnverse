export const phases = ['demo', 'peak', 'heat', 'mode', 'tune', 'compare', 'won'];
export function initialRms() {
  return { stage: 'demo', vpp: 8, ac: true, meter: 'A', errors: 0, note: '' };
}

// A 1 kHz zero-centred sine across an ideal 100 ohm resistor. The scope
// calculates the reference independently of the selected voltmeter.
export function rmsValues(s) {
  const peak = s.vpp / 2,
    rms = peak / Math.SQRT2,
    meanMW = 10 * rms * rms;
  const reading = !s.ac ? 0 : s.meter === 'B' ? 4.2 : rms;
  return { peak, rms, meanMW, reading };
}
export function instant(peak, ms) {
  const volts = peak * Math.sin(2 * Math.PI * ms);
  return { volts, mW: 10 * volts * volts };
}
export function rmsAction(s, key, value) {
  if (key === 'reset') return Object.assign(s, initialRms());
  if (s.stage === 'demo' && key === 'start')
    return Object.assign(s, initialRms(), { stage: 'peak', ac: false });
  if (
    (s.stage === 'demo' || s.stage === 'tune') &&
    key === 'vpp' &&
    Number.isInteger(value) &&
    value >= 2 &&
    value <= 12
  ) {
    s.vpp = value;
    s.note = '';
    return;
  }
  if ((s.stage === 'demo' || s.stage === 'mode') && key === 'mode') {
    s.ac = !s.ac;
    s.note = '';
    return;
  }
  if ((s.stage === 'compare' || s.stage === 'won') && key === 'swap') {
    s.meter = s.meter === 'A' ? 'B' : 'A';
    s.note = '';
    return;
  }
  if (key !== 'check' || s.stage === 'demo' || s.stage === 'won') return;
  s.note = '';
  const { peak, rms, reading } = rmsValues(s);
  switch (s.stage) {
    case 'peak':
      if (value !== peak) s.note = 'peak';
      break;
    case 'heat':
      if (value !== Number(rms.toFixed(2))) s.note = value === 4 ? 'constant' : 'twice';
      break;
    case 'mode':
      if (!s.ac) s.note = 'dc';
      break;
    case 'tune':
      if (rms.toFixed(2) !== '4.24') s.note = 'tune';
      break;
    case 'compare': {
      if (s.meter !== 'B') {
        s.note = 'swap';
        return;
      }
      // The question uses the displayed reference, not the unrounded sine RMS.
      const ref = Number(rms.toFixed(2));
      if (value !== Number(((100 * Math.abs(ref - reading)) / ref).toFixed(2))) s.note = 'compare';
      break;
    }
  }
  if (s.note) s.errors++;
  else s.stage = phases[phases.indexOf(s.stage) + 1];
}
