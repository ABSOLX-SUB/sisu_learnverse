import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { job, width, weeks, week, past, done } from './layer-state.js';

export const bark = '#6b4a2c',
  wood = '#e8d9a8',
  coir = '#7a4e2a';
// Side view of the chosen branch. Each layer appears once the student has made it.
export function diagram(s, t) {
  const cut = past(s, 'band'),
    packed = past(s, 'medium'),
    tied = past(s, 'wrap'),
    w = (cut ? width : s.band) * 44,
    x0 = 470 - w / 2;
  const roots = Array.from({ length: 9 }, (_, i) => {
    const x = 400 + i * 17,
      len = (24 + ((i * 13) % 22)) * s.g,
      dir = i % 2 ? 1 : -1;
    return `<path d="M${x} 250q${dir * 8} ${len / 2} ${dir * 3} ${len}" fill="none" stroke="#f5f1e4" stroke-width="3"/>`;
  }).join('');
  return sheet(
    t('Air layering on an attached branch', 'ශාකයට සම්බන්ධ අත්තක වායු අතු බැඳීම'),
    `${text(470, 52, t('Rooting a branch while it is still attached', 'ශාකයට සම්බන්ධව තිබියදීම අත්තට මුල් ඇද්දවීම'), pale, 25)}
 <path d="M60 300C200 262 320 236 880 228" fill="none" stroke="${bark}" stroke-width="30" stroke-linecap="round"/>
 ${[150, 250, 700, 790].map((x, i) => `<ellipse cx="${x}" cy="${i % 2 ? 196 : 292}" rx="34" ry="13" fill="#3f8f4a" transform="rotate(${i % 2 ? -24 : 22} ${x} ${i % 2 ? 196 : 292})"/>`).join('')}
 ${s.g > 0.6 ? '<ellipse cx="850" cy="196" rx="26" ry="10" fill="#8fd16a" transform="rotate(-30 850 196)"/>' : ''}
 <rect x="${x0}" y="219" width="${w}" height="32" fill="${cut ? wood : 'none'}" stroke="${cut ? bark : gold}" stroke-width="3" ${cut ? '' : 'stroke-dasharray="7 6"'}/>
 ${past(s, 'intro') && !packed ? text(470, 200, (cut ? width : s.band) + ' cm', gold, 22) : ''}
 ${packed ? `<ellipse cx="470" cy="238" rx="96" ry="52" fill="${coir}"/>${roots}` : ''}
 ${tied ? `<ellipse cx="470" cy="238" rx="108" ry="60" fill="#dff3f7" opacity=".28" stroke="#dff3f7" stroke-width="3"/><rect x="356" y="214" width="9" height="46" rx="4" fill="${gold}"/><rect x="575" y="208" width="9" height="46" rx="4" fill="${gold}"/>` : ''}
 ${text(160, 350, t('to the parent plant', 'මව් ශාකය දෙසට'), pale, 18)}${text(790, 280, t('shoot tip', 'අත්තේ අග'), pale, 18)}
 ${past(s, 'wrap') ? text(470, 350, t('Week ', 'සතිය ') + week(s) + ' / ' + weeks, mint, 24) : ''}
 ${text(470, 448, t('Illustrative model   ·   rooting time varies with the plant', 'අතථ්‍ය ආකෘතිය   ·   මුල් ඇදීමට ගතවන කාලය ශාකය අනුව වෙනස් වේ'), pale, 18)}`,
  );
}

// Results sheet. Each line appears only after the student has decided it.
export function report(s, t) {
  const title = 'BST ' + job.code + '   /   ' + t('Air layering', 'වායු අතු බැඳීම');
  const line = (y, stage, label, value) => {
    const on = past(s, stage) || done(s);
    return text(110, y, label, on ? mint : pale, 21, 'text-anchor="start"') + text(700, y, on ? value : '—', on ? mint : pale, 21);
  };
  return sheet(
    title,
    text(470, 52, title, pale, 27) +
      line(112, 'branch', t('Branch chosen', 'තෝරාගත් අත්ත'), t('B · firm, healthy leaves', 'B · ශක්තිමත්, නිරෝගී පත්‍ර')) +
      line(156, 'band', t('Bark ring removed', 'ඉවත් කළ පොතු වළල්ල'), width + ' cm') +
      line(200, 'medium', t('Rooting medium', 'මුල් ඇදීමේ මාධ්‍යය'), t('Damp, loose coir mix', 'තෙත්, බුරුල් කොහුබත් මිශ්‍රණය')) +
      line(244, 'wrap', t('Wrap tied at', 'ආවරණය බැඳි තැන්'), t('Both ends', 'දෙකෙළවර')) +
      line(288, 'grow', t('Kept attached for', 'ශාකයට සම්බන්ධව තැබූ කාලය'), weeks + t(' weeks', ' සති')) +
      line(332, 'check', t('Sign of rooting', 'මුල් ඇදීමේ සලකුණ'), t('Root network in the wrap', 'ආවරණය තුළ මුල් ජාලය')) +
      text(470, 446, t('Illustrative simulation · Grade 12 · Guide p. ', 'අතථ්‍ය ආකෘතිය · 12 ශ්‍රේණිය · අත්වැල පිටුව ') + job.page, pale, 16),
  );
}
