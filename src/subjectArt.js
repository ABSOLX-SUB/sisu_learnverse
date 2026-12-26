// Flat technical plates, drawn around the centre so the edges can crop on narrow cards.
// The sa-* classes mark the moving parts. Their keyframes are in workspace.css.
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
const grid =
  repeat(19, (i) => `M${16 * (i + 1)} 0v128`) + repeat(7, (i) => `M0 ${16 * (i + 1)}h320`);

const chemistry = `<g transform="translate(0 3) rotate(-8 160 64)"><g class="sa-rock">
  <path d="M50 60l22-13 22 13m22-13V22m22 38 22-13 22 13m22-13V22m22 38 22-13 22 13m-44 26 22 13"/>
  ${[116, 204]
    .map(
      (x) => `<g transform="translate(${x} 73)">
    <path d="M0-26l22 13v26L0 26l-22-13v-26Z" fill="currentColor" fill-opacity=".09"/>
    <path d="M-16-10 0-19M16-10v20M0 19l-16-9" stroke-width="1.6"/>
  </g>`,
    )
    .join('')}
  <g fill="currentColor" stroke="none">
    <circle class="sa-beat" cx="72" cy="47" r="5"/><circle class="sa-beat" cx="160" cy="47" r="7"/><circle class="sa-beat" cx="248" cy="99" r="6"/>
  </g>
  <g fill="white"><circle cx="50" cy="60" r="4"/><circle cx="116" cy="22" r="6"/>
    <circle cx="204" cy="22" r="5"/><circle cx="270" cy="60" r="4"/></g>
</g></g>`;

const wave =
  'M40 64' +
  repeat(4, (i) => {
    const dy = i % 2 ? 42 : -42;
    return `c20 ${dy} 40 ${dy} 60 0`;
  });
const physics = `<g transform="translate(16 0) scale(.9 1)">
  <path d="M24 64H296M70 25v78M130 25v78M190 25v78M250 25v78" stroke-width="1" stroke-dasharray="3 4" opacity=".48"/>
  ${[-1, -0.67, -0.33, 0.33, 0.67, 1]
    .map(
      (s) => `<g${Math.abs(s) === 1 ? ' class="sa-wave"' : ''}><path d="${wave}" transform="translate(0 ${64 * (1 - s)}) scale(1 ${s})"
    stroke-width="${Math.abs(s) === 1 ? 2.6 : 1.25}" opacity="${s === 1 ? 1 : s === -1 ? 0.64 : 0.25}"/></g>`,
    )
    .join('')}
  <g fill="white">${repeat(5, (i) => `<circle cx="${40 + 60 * i}" cy="64" r="3.6"/>`)}</g>
  <path d="M190 64V33m-4 5 4-5 4 5" stroke-width="1.6"/>
</g>`;

const maths = `
  <path d="M96 92Q160-36 224 92Z" fill="currentColor" fill-opacity=".10" stroke="none"/>
  <g stroke-width="1.3" opacity=".84">
    <path d="M50 92H270l-6-4m6 4-6 4M112 112V16l-4 6m4-6 4 6"/>
    <path d="${repeat(12, (i) => `M${64 + i * 16} 89v6`)}${repeat(5, (i) => `M109 ${28 + i * 16}h6`)}"/>
    <path d="M112 28h48v64m32 0V44h-80" stroke-dasharray="3 4" opacity=".65"/>
    <path d="M166 18l84 84M192 44v24h24" opacity=".84"/>
  </g>
  <path class="sa-draw" pathLength="1" d="M88 109Q160-53 232 109" stroke-width="2.6"/>
  <g fill="white"><circle cx="96" cy="92" r="3.6"/><circle cx="224" cy="92" r="3.6"/><circle cx="192" cy="44" r="4.5"/></g>
  <circle class="sa-beat" cx="160" cy="28" r="4" fill="currentColor"/>
`;

const biology = `<g transform="translate(160 64) rotate(-13)">
  <path d="M-133 0H133" stroke-dasharray="2 5" stroke-width="1" opacity=".52"/>
  ${repeat(
    3,
    (i) => `<g transform="translate(${(i - 1) * 70} 0) scale(1 ${i === 1 ? 1 : -1})"><g class="sa-twist">
    <path d="M-35 0C-12-27 12-27 35 0C12 27-12 27-35 0" fill="currentColor" fill-opacity=".07" stroke="none"/>
    <path d="${[7, 13, 17, 19, 20, 19, 17, 13, 7].map((h, j) => `M${(j - 4) * 7} -${h}v${h * 2}`).join('')}" stroke-width="1.8" opacity=".5"/>
    <path d="M-35 0C-12 27 12 27 35 0" stroke-width="3.6" opacity=".66"/>
    <path d="M-35 0C-12-27 12-27 35 0" stroke-width="3.6"/>
  </g></g>`,
  )}
</g>`;

const science = `<g transform="translate(-6 6)">
  <circle class="sa-glow" cx="115" cy="44" r="18" fill="currentColor" fill-opacity=".16"/>
  <g class="sa-rays">${repeat(12, (i) => `<path transform="rotate(${i * 30} 115 44)" d="M115 20v-7"/>`)}</g>
  <g stroke-width="1.45">
    <path class="sa-flow" d="M147 27h72v18" stroke-dasharray="3 5" opacity=".54"/>
    <path d="M141 50l10 10m-5 0h5v-5m-18 10 10 10m-5 0h5v-5M108 94h140M86 94h15"/>
  </g>
  <path d="M181 94v10h26V94m-37 10h48"/>
  <path class="sa-charge" d="M146 94l13-49h71l12 49Z" fill="currentColor" fill-opacity=".13"/>
  <path d="M155 59h78M151 75h86M177 45l-7 49m25-49v49m17-49 6 49" stroke-width="1.5"/>
</g>`;

function gear(teeth, x) {
  const radius = teeth * 2.5;
  function point(tooth, offset) {
    const t = (tooth * 2 * Math.PI) / teeth;
    return [(radius + offset) * Math.cos(t), (radius + offset) * Math.sin(t)]
      .map((n) => n.toFixed(1))
      .join(' ');
  }
  const rim = repeat(
    teeth,
    (i) =>
      [
        point(i - 0.265, -3.5),
        point(i - 0.125, 2.6),
        point(i + 0.125, 2.6),
        point(i + 0.265, -3.5),
      ].join(' ') + ' ',
  );
  return `<g transform="translate(${x} 0) rotate(${x > 0 ? 180 / teeth : 0})">
    <g class="sa-gear${x > 0 ? ' sa-back' : ''}" style="animation-duration:${teeth * 1.2}s">
    <path d="M${rim}Z" fill="currentColor" fill-opacity=".13"/>
    <circle r="${radius - 10}" fill="white" fill-opacity=".65" stroke-width="1.3"/>
    <path d="M0 ${-radius / 4}V${10 - radius}" stroke-width="1.3" opacity=".6"/>
    <circle r="${radius / 4}" fill="currentColor" fill-opacity=".18"/>
    </g>
  </g>`;
}
const engineering = `<g transform="translate(166 64) rotate(-14)">
  <g stroke-width="1.1" opacity=".6">
    <path d="M-118 0H106M-31-49v97M31-37v76M31-48v9" stroke-dasharray="7 3 1 3"/>
    <path d="M-35-45h70m-69 3 6-6m56 6 6-6"/>
  </g>
  ${gear(14, -31)}${gear(10, 31)}
  <path d="M-75 0a44 44 0 0 1 33-43l-4 6m4-6-7-2M63 0a32 32 0 0 1-32 32l5-4m-5 4 5 4" stroke-width="1.6"/>
</g>`;

const it = `<g transform="translate(160 64)">
  ${[0, 180]
    .map(
      (a) => `<g transform="rotate(${a})" stroke-width="1.8">
    <path d="M29-19h16l19-19h18M29-10h35l10-10h24M29 0h80M29 10h40l19 19h11M29 19h16l18 18"/>
    <path class="sa-signal" d="M29-19h16l19-19h18M29-10h35l10-10h24M29 0h80M29 10h40l19 19h11M29 19h16l18 18" stroke-width="3.8" stroke-dasharray="7 113"/>
    <g fill="white"><circle cx="82" cy="-38" r="3.5"/><circle cx="98" cy="-20" r="3.5"/>
    <circle class="sa-blink" cx="109" cy="0" r="3.5" fill="currentColor"/><circle cx="99" cy="29" r="3.5"/><circle class="sa-blink" cx="63" cy="37" r="3.5" fill="currentColor"/></g>
    <path d="M-20 29v9m10-9v9m10-9v9m10-9v9m10-9v9" stroke-width="3"/>
  </g>`,
    )
    .join('')}
  <rect x="-29" y="-29" width="58" height="58" rx="5" fill="currentColor" fill-opacity=".12"/>
  <rect x="-18" y="-18" width="36" height="36" rx="2" fill="white" fill-opacity=".78"/>
  <path d="M-7-5l-6 5 6 5m14-10 6 5-6 5" stroke-width="2.4"/><path class="sa-cursor" d="M3-10l-6 20" stroke-width="2.4"/>
</g>`;

const agriculture = `
  <g class="sa-sway"><path d="M76 101Q133 68 200 53" stroke-width="2.8"/>
  ${[
    [115, 81, -116, 0.82],
    [123, 77, 20, 0.84],
    [148, 69, -92, 0.9],
    [162, 64, 18, 1.05],
    [182, 58, -78, 0.72],
    [197, 54, -19, 1.1],
  ]
    .map(
      ([x, y, a, s]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">
      <path d="M0 0Q18-25 53 0Q18 26 0 0Z" fill="currentColor" fill-opacity=".11"/>
      <path d="M0 0H49M11 0l7-10m4 10 8-11m2 11 6-7M11 0l7 10m4-10 8 11m2-11 6 7" stroke-width="1.3"/>
    </g>`,
    )
    .join('')}</g>
  <g class="sa-drop"><path d="M71 42c-5 8-9 12-9 17a9 9 0 1 0 18 0c0-5-4-9-9-17Z" fill="currentColor" fill-opacity=".12"/>
  <path d="M67 58q0 4 4 5" stroke-width="1.4"/></g>
`;

const biosystems = `
  <g class="sa-drift"><path d="M131 24a8 8 0 0 1 4-15 15 15 0 0 1 26 3 11 11 0 0 1 19 12Z"
    fill="white" fill-opacity=".82" transform="translate(9 11)"/></g>
  <path class="sa-rain" d="M145 41l-3 5m15-5-5 9m17-9-3 5m15-5-5 9m17-9-3 5" stroke-width="2.4"/>
  <path d="M49 105H268" stroke-width="1.3" opacity=".6"/>
  <path d="M68 105V61m80 0v44M60 58l48-30 48 30-4 6-44-27-44 27Z" fill="currentColor" fill-opacity=".16"/>
  <path d="M86 105V72h20v33m10-34h19v17h-19zm9.5 0v17m-9.5-8.5h19" stroke-width="1.7"/>
  <path d="M154 61h48q4 0 4 4v5h-7v-3h-40Z" fill="currentColor" fill-opacity=".18"/>
  <path class="sa-pour" d="M202 74v6m-4-4 4 4 4-4"/>
  <path d="M181 71v28q0 6 6 6h46q6 0 6-6V71"/>
  <path class="sa-level" d="M181 86q7-4 14 0t15 0 15 0 14 0v13q0 6-6 6h-46q-6 0-6-6Z" fill="currentColor" fill-opacity=".23"/>
  <path d="M246 68h10m-10 9h5m-5 9h10m-10 9h5m-5 10h10" stroke-width="1.5"/>
`;

const cycling = `
  <g stroke-width="1.35" opacity=".68">
    <path d="M75 105h170M49 71h17m-10-14h28M39 85h41M59 37h51M219 37h51l-6-5m6 5-6 5"/>
    <path class="sa-flow" d="M110 37h109" stroke-dasharray="3 5"/>
  </g>
  ${[118, 208]
    .map(
      (x) => `<g transform="translate(${x} 77)">
    <circle r="28" fill="currentColor" fill-opacity=".05"/>
    <path class="sa-gear" style="animation-duration:5s" d="M-28 0h56M0-28v56M-20-20l40 40M-20 20l40-40" stroke-width="1.2" opacity=".32"/>
    <circle r="3" fill="currentColor"/>
  </g>`,
    )
    .join('')}
  <path d="M118 77l25-36h49l-33 36h-41Zm41 0-22-49m-10 0h21m60 49-22-51h17q11 0 6 10" stroke-width="3"/>
  <circle cx="159" cy="77" r="7.5" fill="white"/>
  <path d="M159 77l8 13h6"/>
`;
const area = `
  <g opacity=".68" stroke-width="1.4">
    <path d="M81 96V32M75 32h15M75 96h15M96 110h128M96 105v10m128-10v10"/>
    <path d="M96 32l128 64" stroke-dasharray="4 4"/>
  </g>
  <path d="M96 32h128v64H96Z" fill="currentColor" fill-opacity=".08"/>
  <g class="sa-row"><path class="sa-cell" d="M96 32h16v16H96Z" fill="currentColor" fill-opacity=".35"/></g>
  <path d="M96 48h128M96 64h128M96 80h128${repeat(7, (i) => `M${112 + i * 16} 32v64`)}" stroke-width="1.2" opacity=".52"/>
  <path d="M214 96V86h10"/>
  <g fill="white"><circle cx="96" cy="32" r="3.5"/><circle cx="224" cy="96" r="3.5"/></g>
`;

const plates = {
  chemistry: ['#f3f0ff', '#7450c6', chemistry],
  physics: ['#edf6ff', '#2874c2', physics],
  maths: ['#fff2eb', '#c75c32', maths],
  biology: ['#e8f7f3', '#108273', biology],
  science: ['#fff7e4', '#ad7108', science],
  engineering: ['#edf3fc', '#4267ac', engineering],
  it: ['#f4effc', '#8250b6', it],
  agriculture: ['#eff7ea', '#467f41', agriculture],
  biosystems: ['#e8f6fa', '#117b95', biosystems],
  'ol-science': ['#edf6ff', '#2874c2', cycling],
  'ol-maths': ['#fff2eb', '#c75c32', area],
};

export function subjectArt(source) {
  const [paper, ink, drawing] = plates[source];
  return `<svg class="subjectArt" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 320 128" preserveAspectRatio="xMidYMid slice" color="${ink}">
    <rect width="320" height="128" fill="${paper}"/>
    <g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2">
      <path d="${grid}" opacity=".09" stroke-width=".8"/>
      <path d="M29 32h6m-3-3v6M285 32h6m-3-3v6M29 96h6m-3-3v6M285 96h6m-3-3v6" opacity=".38" stroke-width="1.1"/>
      <g transform="translate(16 6.4) scale(.9)">${drawing}</g>
    </g>
  </svg>`;
}
