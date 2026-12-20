import { isIntake } from './pump-model.js';
import { head, emitters, lateral, catchTest } from './pump-course.js';
export function pumpView(id, n, v, t, course, p = 1) {
  const step = course.steps[n];
  const show = (...rows) => ({
    title: step.label,
    content: rows.map(([k, x]) => '<span>' + k + '<b>' + x + '</b></span>').join(''),
  });
  if (step.marked)
    return show(
      [t('Parts', 'කොටස්'), 'A · B · C'],
      [t('Selected', 'තේරීම'), v < 0 ? '—' : 'ABC'[v]],
    );
  const selected = [
    t('Your setting', 'ඔබේ අගය'),
    step.dial ? Math.round(v * (step.replay ? 1 : p)) + ' ' + step.dial.unit : '—',
  ];
  if (id === 34) {
    if (n === 4)
      return show(
        [t('Suction', 'චූෂණය'), head.suction + ' m'],
        [t('Delivery', 'විසර්ජනය'), head.delivery + ' m'],
        selected,
      );
    if (n === 2 && v !== 1)
      return show(
        [t('Suction pipe', 'චූෂණ නළය'), t('Air', 'වාතය')],
        [t('Casing', 'ආවරණය'), t('Air', 'වාතය')],
      );
    if (n === 2)
      return show(
        [t('Suction pipe', 'චූෂණ නළය'), t('Water', 'ජලය')],
        [t('Casing', 'ආවරණය'), t('Water', 'ජලය')],
      );
    return show(
      [t('Source', 'මූලාශ්‍රය'), t('Tank', 'ටැංකිය')],
      ['→', t('Impeller', 'ප්‍රේරකය')],
      ['→', t('Outlet', 'පිටවුම')],
    );
  }
  if (id === 35) {
    if (n === 4)
      return show(
        [t('Drippers', 'විමෝචක'), lateral.count],
        [t('Each', 'එකකට'), lateral.rate + ' L/h'],
        selected,
      );
    const start = n === 1 ? 0 : n === 2 ? emitters[1] : emitters[2];
    return show(
      [t('From tee', 'ටී සන්ධියේ සිට'), '0 cm'],
      [
        n === 3 ? t('Last dripper', 'අවසන් විමෝචකය') : t('Spacing', 'පරතරය'),
        (n === 3 ? emitters[2] : lateral.spacing) + ' cm',
      ],
      [step.label, Math.round(start + (v - start) * p) + ' cm'],
    );
  }
  if (n === 1)
    return show(
      [t('Piston', 'පිස්ටනය'), isIntake(p) ? t('Rising ↑', 'ඉහළට ↑') : t('Falling ↓', 'පහළට ↓')],
      [
        t('Open valve', 'විවෘත කපාටය'),
        isIntake(p) ? t('Inlet', 'ඇතුළු වන මුව') : t('Outlet', 'පිටවුම'),
      ],
    );
  if (n === 4) return show([catchTest.seconds + ' s', catchTest.ml + ' mL'], ['60 s', selected[1]]);
  return show(
    [t('Tank', 'ටැංකිය'), t('Clean water', 'පිරිසිදු ජලය')],
    [t('Trigger', 'පාලකය'), t('Open', 'විවෘතයි')],
    [t('Nozzle', 'තුණ්ඩය'), t('Spray', 'බිඳිති')],
  );
}
