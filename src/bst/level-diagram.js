import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { job, sight, span, length, baseRise, past, done, gradient } from './level-state.js';

export const metres = (cm) => (cm / 100).toFixed(2);
// What the telescope shows, centred on (cx, cy). The staff fills a 30 cm window and
// carries the three stadia wires. Wire values are printed only when `labels` is set.
// `view` gives the wire readings when another practical supplies its own staff.
export function eyepiece(s, t, cx, cy, r, labels, id = 'lv', view) {
  const clip = `<clipPath id="${id}Clip"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><filter id="${id}Blur"><feGaussianBlur stdDeviation="${r / 22}"/></filter>`;
  const rim = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#06171b" stroke-width="${r / 9}"/><circle cx="${cx}" cy="${cy}" r="${r + r / 18}" fill="none" stroke="#5f7d86" stroke-width="3"/>`;
  const field = `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="#a9d3e6"/><rect x="${cx - r}" y="${cy + r * 0.25}" width="${2 * r}" height="${r}" fill="#6f9d55"/>`;
  if (!s.aim)
    return `${clip}<g clip-path="url(#${id}Clip)"><g filter="url(#${id}Blur)">${field}</g></g>${rim}${text(cx, cy + 6, t('No staff in view', 'යෂ්ටියක් නොපෙනේ'), '#12303a', r / 8)}`;
  const v = view || sight(s, s.aim),
    k = (r * 0.95) / 15,
    w = r * 0.52,
    y = (cm) => cy - (cm - v.middle) * k;
  let marks = '';
  for (let cm = Math.floor(v.middle) - 17; cm <= v.middle + 17; cm++) {
    const top = y(cm + 1);
    // Alternate centimetre blocks. Each decimetre starts with a red line and its value.
    if (cm % 2 === 0) marks += `<rect x="${cx - w / 2}" y="${top}" width="${w * 0.42}" height="${k}" fill="#15191c"/>`;
    if (cm % 10 === 5) marks += `<rect x="${cx - w / 2}" y="${y(cm) - 1}" width="${w * 0.6}" height="2" fill="#15191c"/>`;
    if (cm % 10 === 0)
      marks +=
        `<rect x="${cx - w / 2}" y="${y(cm) - 1.5}" width="${w}" height="3" fill="#c42618"/>` +
        text(cx + w * 0.22, y(cm) - k * 0.9, (cm / 100).toFixed(1), '#c42618', k * 2.6, 'font-weight="800"');
  }
  const wire = (cm, half) =>
    `<line x1="${cx - half}" x2="${cx + half}" y1="${y(cm)}" y2="${y(cm)}" stroke="#0a0f12" stroke-width="1.6"/>`;
  const tag = (cm, name) =>
    labels
      ? `<rect x="${cx + r * 0.36}" y="${y(cm) - r / 11}" width="${r * 0.52}" height="${r / 6.5}" rx="5" fill="#06171bd9"/>${text(cx + r * 0.62, y(cm) + r / 26, metres(cm), name === 'm' ? mint : gold, r / 8.5)}`
      : '';
  return `${clip}<g clip-path="url(#${id}Clip)">
 <g ${s.sharp ? '' : `filter="url(#${id}Blur)"`}>${field}<rect x="${cx - w / 2}" y="${cy - r}" width="${w}" height="${2 * r}" fill="#f6f2e1" stroke="#8a8f86" stroke-width="2"/>${marks}</g>
 ${wire(v.middle, r)}${wire(v.upper, r * 0.42)}${wire(v.lower, r * 0.42)}<line x1="${cx}" x2="${cx}" y1="${cy - r}" y2="${cy + r}" stroke="#0a0f12" stroke-width="1.2"/>
 ${tag(v.upper, 'u')}${tag(v.middle, 'm')}${tag(v.lower, 'l')}</g>${rim}`;
}
const labelled = (s) => s.stage === 'free' || (s.aim && !!s.log[s.aim]);
// Stand-alone telescope view for the side panel.
export const scope = (s, t) =>
  `<svg class="lvScope" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${t('Telescope view', 'දුරේක්ෂ දර්ශනය')}" font-family="system-ui,sans-serif" text-anchor="middle" font-weight="650">${eyepiece(s, t, 160, 160, 142, labelled(s), 'lvp')}</svg>`;
// Spirit level vial. The bubble moves away from centre as the instrument tilts.
export const vial = (s, x, y, w) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${w / 6}" rx="${w / 12}" fill="#cfe9a8" stroke="#22363d" stroke-width="3"/>
 <line x1="${x + w * 0.4}" x2="${x + w * 0.4}" y1="${y}" y2="${y + w / 6}" stroke="#22363d" stroke-width="2"/><line x1="${x + w * 0.6}" x2="${x + w * 0.6}" y1="${y}" y2="${y + w / 6}" stroke="#22363d" stroke-width="2"/>
 <ellipse cx="${x + w / 2 + s.tilt * w * 0.075}" cy="${y + w / 12}" rx="${w * 0.085}" ry="${w / 17}" fill="#f7ffe9" stroke="#5c7a3a" stroke-width="2"/>`;

export function diagram(s, t) {
  const xA = 70,
    xB = 510,
    xC = xA + ((xB - xA) * span.A) / length,
    k = 0.4,
    gA = 350,
    gB = gA - s.rise * k,
    gC = gA + ((gB - gA) * span.A) / length,
    hi = gA - sight(s, 'A').middle * k;
  const staff = (x, g, name) =>
    `<g data-vn="aim${name}" tabindex="0" role="button" aria-label="${t('Aim at staff', 'යෂ්ටිය දෙස හරවන්න')} ${name}">
 <rect x="${x - 34}" y="${g - 174}" width="68" height="204" rx="12" fill="${s.aim === name ? '#14404a' : 'transparent'}"/>
 <rect x="${x - 7}" y="${g - 160}" width="14" height="160" fill="#f6f2e1" stroke="#22363d" stroke-width="2"/>
 ${[0, 1, 2, 3].map((i) => `<rect x="${x - 7}" y="${g - 40 - i * 40}" width="14" height="20" fill="${i % 2 ? '#15191c' : '#c42618'}"/>`).join('')}
 ${text(x, g + 22, name, s.aim === name ? mint : pale, 22)}</g>`;
  const key = (x, id, label, name) =>
    `<g data-vn="${id}" tabindex="0" role="button" aria-label="${name}"><rect x="${x}" y="52" width="58" height="42" rx="9" fill="#12746c"/>${text(x + 29, 81, label, '#fff', 20)}</g>`;
  const to = s.aim === 'A' ? xA : s.aim === 'B' ? xB : null;
  return sheet(
    t('Level at C between staffs A and B', 'A හා B යෂ්ටි අතර C හි ලෙවලය'),
    `${key(40, 'left', '◀', t('Turn the levelling screw left', 'මට්ටම් ඉස්කුරුප්පුව වමට'))}${vial(s, 112, 58, 180)}${key(306, 'right', '▶', t('Turn the levelling screw right', 'මට්ටම් ඉස්කුරුප්පුව දකුණට'))}
 ${key(400, 'focus', '◉', t('Focus the telescope', 'දුරේක්ෂය නාභිගත කරන්න'))}${text(500, 80, t('focus', 'නාභිය'), pale, 16)}
 <path d="M30 ${gA + (gA - gB) * 0.09}L${xA} ${gA}L${xB} ${gB}L560 ${gB - (gA - gB) * 0.11}V452H30z" fill="#3f6b38"/>
 ${to === null ? '' : `<line x1="${xC}" x2="${to}" y1="${hi}" y2="${hi}" stroke="${gold}" stroke-width="3" stroke-dasharray="9 7"/>`}
 ${staff(xA, gA, 'A')}${staff(xB, gB, 'B')}
 <path d="M${xC} ${hi + 8}L${xC - 26} ${gC}M${xC} ${hi + 8}L${xC + 26} ${gC}M${xC} ${hi + 8}V${gC}" stroke="#c9a15a" stroke-width="5" stroke-linecap="round"/>
 <rect x="${xC - 30}" y="${hi - 9}" width="60" height="18" rx="6" fill="#e9eef0" stroke="#22363d" stroke-width="3"/><circle cx="${xC}" cy="${hi + 12}" r="7" fill="#12746c"/>
 ${text(xC, gC + 24, 'C', pale, 22)}
 ${eyepiece(s, t, 760, 250, 150, labelled(s), 'lvd')}
 ${text(760, 446, t('Telescope view', 'දුරේක්ෂ දර්ශනය'), pale, 17)}
 ${text(300, 468, t('Not to scale · illustrative simulation', 'පරිමාණයට නොවේ · අතථ්‍ය ආකෘතිය'), pale, 14)}`,
  );
}

// Field book. Each calculated line appears only after the student has worked it out.
export function report(s, t) {
  const title = 'BST ' + job.code + '   /   ' + t('Gradient with a level', 'ලෙවලයෙන් බෑවුම මැනීම');
  const cols = [120, 330, 520, 710];
  const head = [t('Staff', 'යෂ්ටිය'), t('Upper', 'ඉහළ'), t('Middle', 'මැද'), t('Lower', 'පහළ')];
  const rows = ['A', 'B']
    .map((n, i) => {
      const r = s.log[n],
        y = 172 + i * 50;
      return (
        text(cols[0], y, n, gold, 25) +
        ['upper', 'middle', 'lower'].map((key, c) => text(cols[c + 1], y, r ? metres(r[key]) + ' m' : '—', pale, 23)).join('')
      );
    })
    .join('');
  const calc = [
    ['distA', 'CA', '100 × (' + t('upper − lower', 'ඉහළ − පහළ') + ')', span.A + ' m'],
    ['distB', 'CB', '100 × (' + t('upper − lower', 'ඉහළ − පහළ') + ')', span.B + ' m'],
    ['total', 'AB', 'CA + CB', length + ' m'],
    ['rise', t('Rise A → B', 'නැග්ම A → B'), t('middle A − middle B', 'මැද A − මැද B'), metres(baseRise) + ' m'],
    ['gradient', t('Gradient', 'බෑවුම'), t('rise ÷ AB × 100', 'නැග්ම ÷ AB × 100'), gradientText(baseRise / length)],
  ]
    .map(([stage, name, rule, value], i) => {
      const y = 262 + i * 36,
        ok = past(s, stage) || done(s);
      return (
        text(90, y, name, ok ? mint : pale, 20, 'text-anchor="start"') +
        text(500, y, ok ? rule : '', pale, 17) +
        text(800, y, ok ? value : '—', ok ? mint : pale, 22)
      );
    })
    .join('');
  return sheet(
    title,
    text(470, 52, title, pale, 29) +
      head.map((h, i) => text(cols[i], 118, h, mint, 20)).join('') +
      rows +
      '<rect x="54" y="232" width="832" height="2" fill="#3d5a63"/>' +
      calc +
      text(
        470,
        458,
        t('Illustrative simulation', 'අතථ්‍ය ආකෘතිය') +
          ' · ' +
          t('Grade ', '') +
          job.grade +
          t('', ' ශ්‍රේණිය') +
          ' · ' +
          t('Guide p. ', 'අත්වැල පිටුව ') +
          job.page,
        pale,
        15,
      ),
  );
}
export const gradientText = (g) => (Number.isInteger(g) ? g : g.toFixed(1)) + '%';
export { gradient };
