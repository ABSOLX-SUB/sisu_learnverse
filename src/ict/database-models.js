import { produceBench } from '../ag/produce-bench.js';
import { ink, steel, white, sky, teal, gold, red } from '../ag/field.js';
import { number, screen, mint, violet, dark, shell } from './bench.js';
import { databaseCourse } from './database.js';
const lessons = databaseCourse((x) => x);
const bits = (v, len) => Array.from({ length: len }, (_, i) => !!(v & (1 << (len - 1 - i))));
const count = (mask) => mask.filter(Boolean).length;
export const links = [
  [1, 10],
  [1, 20],
  [2, 10],
  [2, 20],
];
export function groupBookings(left, rows = links.slice(0, 3)) {
  return [1, 2, 3]
    .map((sid) => rows.filter(([id]) => id === sid).length)
    .map((n) => (n || left ? n : null));
}
export function databaseState(id, n, v, p = 1) {
  const q = lessons[id].steps[n],
    d = q.dial,
    k = d || q.answer === v ? p : 0;
  let x = d ? Math.round(d.start + (v - d.start) * p) : Math.round(k);
  if (q.switchOnly) {
    const mask = bits(v, q.bitLabels.length);
    let remaining = Math.round(count(mask) * p);
    x = mask.reduce((a, b) => a * 2 + Number(b && remaining-- > 0), 0);
  }
  const s = { id, n, x, k };
  switch (id) {
    case 'flatRepair': {
      const names = bits(n === 1 ? x : n === 0 ? 0 : 2, 2).map((changed) =>
        changed ? 'Amali' : 'Ama',
      );
      return { ...s, names, split: n > 2 || (n === 2 && !!x), rows: n === 0 || n === 3 ? x : 2 };
    }
    case 'enrolGraph': {
      const connected = n === 0 ? x * 4 : n === 1 ? 12 + x : 14;
      return { ...s, active: bits(connected, 4), min: n === 2 ? x : 0 };
    }
    case 'keyFinder':
      return { ...s, keys: bits([x, x, x ? 5 : 4, [6, 4, 0][x]][n], 3) };
    case 'enrolBridge':
      return {
        ...s,
        active: bits(n === 0 ? x : 14, 4),
        key: bits(n === 1 ? x : n === 0 ? 0 : 6, 3),
        references: n === 2 ? x : 2,
      };
    case 'rowGate':
      return {
        ...s,
        attempts: bits(n === 0 ? x : n === 1 ? 2 : 0, 3),
        selected: bits(n === 2 ? x : 0, 4),
      };
    case 'seatQuery': {
      const flags = bits(n === 1 ? x : 6, 3);
      const rows =
        n === 0
          ? []
          : n === 1
            ? [
                [10, 12],
                [20, 8],
                [10, 8],
              ].filter((_, i) => flags[i])
            : [
                [10, 12],
                [20, 8],
              ].map(([wid, seats], i) => [wid, seats - Number(n === 2 ? bits(x, 2)[i] : i < x)]);
      return { ...s, rows, conflict: n === 1 && flags[0] && flags[2] };
    }
    case 'joinCounts': {
      const totals = groupBookings(n !== 0);
      const preview = n === 1 ? [1, 1, 2, 3].slice(0, x) : [];
      const visible =
        n === 1
          ? totals.map((_, i) => preview.includes(i + 1))
          : n === 2
            ? [true, true, true]
            : bits(x, 3);
      return { ...s, totals, visible, preview };
    }
    case 'normalForms':
      return { ...s, fields: bits(n === 1 ? x : 13, 4), tables: [1, 3, x ? 4 : 3, x][n] };
  }
}
const names = ['Ama', 'Ravi', 'Mala'];
const ids = ['sid', 'name', 'email'];
function view(s, t) {
  const { id, n, x } = s;
  const yes = t('Yes', 'ඔව්'),
    no = t('No', 'නැත');
  const total = t('Rows', 'පේළි'),
    selected = t('Selected', 'තේරූ');
  // All values below are fixed lesson data or numbers. Editable SQL uses separate text nodes.
  const table = (head, rows, active = [], warn = []) =>
    '<table><thead><tr>' +
    head.map((h) => '<th>' + h + '</th>').join('') +
    '</tr></thead><tbody>' +
    rows
      .map(
        (r, i) =>
          '<tr' +
          (warn[i] ? ' class="dbWarn"' : active[i] ? ' data-on' : '') +
          '>' +
          r.map((c) => '<td>' + c + '</td>').join('') +
          '</tr>',
      )
      .join('') +
    '</tbody></table>';
  const code = (text) => '<code>' + text + '</code>';
  const marks = (mask) => mask.map((b) => (b ? '✓' : '–'));
  switch (id) {
    case 'flatRepair': {
      const conflict = !s.split && s.rows === 2 && s.names[0] !== s.names[1];
      const rows = [
        [1, 10],
        [1, 20],
      ].slice(0, s.rows);
      return [
        [
          ['Student', 1],
          ['Enrol', s.rows],
          [t('Conflict', 'ගැටුම'), conflict ? yes : no],
        ],
        s.split
          ? table(['sid', 'name'], [[1, 'Amali']], [true]) + table(['sid', 'wid'], rows)
          : table(
              ['sid', 'name', 'wid'],
              rows.map(([sid, wid], i) => [sid, s.names[i], wid]),
              [],
              [conflict, conflict],
            ),
      ];
    }
    case 'enrolGraph': {
      const [a, b, c, d] = marks(s.active);
      return [
        [
          ['Student', 3],
          ['Enrol', count(s.active)],
          ['Workshop', 2],
        ],
        table(
          ['sid', 'Web · 10', 'Logic · 20'],
          [
            ['1 · Ama', a, b],
            ['2 · Ravi', c, d],
            ['3 · Mala', '–', '–'],
          ],
          [],
          [false, s.min > 1, s.min > 0],
        ) +
          code(
            n === 2
              ? 'min = ' + x
              : 'Student — ' + (n === 3 && x ? 'M : N' : 'Enrol') + ' — Workshop',
          ),
      ];
    }
    case 'keyFinder':
      return [
        [...ids.map((label, i) => [label, s.keys[i] ? '✓' : '–'])],
        table(ids, [
          [1, 'Ama', 'a@example.org'],
          [4, 'Ama', 'new@example.org'],
        ]) +
          code(
            n === 2 && x
              ? 'PK · sid     /     AK · email'
              : ids.filter((_, i) => s.keys[i]).join(n === 0 ? ' / ' : ' + ') || '—',
          ),
      ];
    case 'enrolBridge':
      return [
        [
          [total, count(s.active)],
          [
            'PK',
            n === 3 && x
              ? 'sid + sessionID'
              : ['sid', 'wid', 'date'].filter((_, i) => s.key[i]).join('+') || '–',
          ],
          ['FK', n === 2 ? x : '–'],
        ],
        table(
          ['sid', n === 3 && x ? 'sessionID' : 'wid'],
          links.filter((_, i) => s.active[i]),
        ) + code(n === 3 && x ? 'Student → Attendance ← Session' : 'Student → Enrol ← Workshop'),
      ];
    case 'rowGate': {
      if (n < 2)
        return [
          [
            ['PK', '1/10'],
            ['sid', '1, 2'],
            [t('Added', 'එක් කළ'), Number(s.attempts[2])],
          ],
          table(
            ['sid', 'wid', t('Result', 'ප්‍රතිඵලය')],
            [
              [1, 10],
              [3, 10],
              [2, 10],
            ].map((r, i) => [...r, s.attempts[i] ? ['PK ×', 'FK ×', '✓'][i] : '–']),
            s.attempts,
            [s.attempts[0], s.attempts[1], false],
          ),
        ];
      if (n === 2)
        return [
          [
            [selected, count(s.selected)],
            ['CHECK', '≥ 0'],
            ['NULL', no],
          ],
          table(['−1', '0', '8', 'NULL'], [marks(s.selected)]) +
            code('seats INTEGER NOT NULL CHECK(seats >= 0)'),
        ];
      return [
        [
          ['sid', 1],
          ['email', 'NULL'],
          [t('Match', 'ගැළපේ'), x ? yes : '–'],
        ],
        code(x ? 'WHERE email IS NULL' : 'WHERE …'),
      ];
    }
    case 'seatQuery':
      return [
        [
          [total, s.rows.length],
          ['10', s.rows.find(([id]) => id === 10)?.[1] ?? '–'],
          ['20', s.rows.find(([id]) => id === 20)?.[1] ?? '–'],
        ],
        table(['wid', 'seats'], s.rows, [], [false, false, s.conflict]) +
          code(
            s.conflict
              ? '10 · ' + t('Duplicate key', 'යතුර නැවත යෙදී ඇත')
              : [
                  'CREATE TABLE Demo (wid INTEGER PRIMARY KEY, seats INTEGER)',
                  'INSERT INTO Demo VALUES …',
                  'UPDATE Demo SET seats = seats - 1 WHERE wid = 10',
                  'UPDATE Demo SET seats = seats - 1',
                ][n],
          ),
      ];
    case 'joinCounts': {
      const counts =
        n === 1 ? names.map((_, i) => s.preview.filter((j) => j === i + 1).length) : s.totals;
      const rows =
        n === 1
          ? s.preview.map((sid, i) => [sid, names[sid - 1], [10, 20, 10, 'NULL'][i]])
          : names
              .map((name, i) => [i + 1, name, n === 2 && i === 2 ? x : (counts[i] ?? '–')])
              .filter((_, i) => s.visible[i]);
      return [
        names.map((name, i) => [
          name,
          s.visible[i] ? (n === 2 && i === 2 ? x : (counts[i] ?? '–')) : '–',
        ]),
        table(
          ['sid', 'name', n === 1 ? 'wid' : 'total'],
          rows,
          [],
          rows.map(
            ([sid]) =>
              (n === 0 && sid === 3) || (n === 2 && sid === 3 && x !== 0) || (n === 3 && sid !== 1),
          ),
        ) +
          code(
            [
              'INNER JOIN',
              'LEFT JOIN · COUNT(*)',
              'GROUP BY sid · COUNT(e.wid)',
              'HAVING COUNT(e.wid) >= 2',
            ][n],
          ),
      ];
    }
    case 'normalForms':
      return [
        [
          [t('Tables', 'වගු'), s.tables],
          ['1NF', n === 0 && x !== 2 ? '–' : '✓'],
          ['3NF', s.tables === 4 ? '✓' : '–'],
        ],
        n === 0
          ? table(
              ['sid', 'wid', 'mark'],
              x === 1
                ? [[1, '10, 20', '82, 91']]
                : [
                    [1, 10, 82],
                    [1, 20, 91],
                    [1, '–', '–'],
                  ].slice(0, x),
            )
          : n === 1
            ? table(['sid', 'wid', 'name', 'mark'], [marks(s.fields)]) + code('(sid, wid) → mark')
            : table(
                [t('Table', 'වගුව'), t('Fields', 'ක්ෂේත්‍ර')],
                [
                  ['Student', 'sid, name'],
                  ['Result', 'sid, wid, mark'],
                  [
                    'Workshop',
                    s.tables === 3 && n === 2 ? 'wid, tutorID, tutorName' : 'wid, tutorID',
                  ],
                  ['Tutor', 'tutorID, tutorName'],
                  [t('Extra', 'අමතර'), '—'],
                ].slice(0, s.tables),
              ),
      ];
  }
}

const colors = [teal, violet, gold, sky, steel];
function tower(b, x, z, col, height = 3) {
  for (let j = 0; j < height; j++) {
    const y = 0.44 + j * 0.355;
    b.tube(x, y, z, 1.148, 0.349, ink);
    b.tube(x, y + 0.035, z, 1.177, 0.257, col);
    for (let i = 0; i < 3; i++)
      b.box(
        x - 0.178 + i * 0.151,
        y + 0.041,
        z + 0.576,
        0.087,
        0.063,
        0.038,
        i === 2 ? mint : white,
      );
  }
  b.tube(x, 0.313 + height * 0.355, z, 1.214, 0.115, shell);
  b.tube(x, 0.385 + height * 0.355, z, 0.816, 0.042, col);
}
function path(b, x, z, X, Z, on, k, col = teal) {
  const a = Math.atan2(Z - z, X - x);
  b.box(
    (x + X) / 2,
    0.322,
    (z + Z) / 2,
    Math.hypot(X - x, Z - z),
    0.053,
    on ? 0.108 : 0.045,
    on ? col : steel,
    -1,
    0,
    -a,
  );
  if (on) b.box(x + (X - x) * k, 0.435, z + (Z - z) * k, 0.236, 0.171, 0.236, gold);
}
function card(b, x, y, z, c) {
  b.box(x, y, z, 1.51, 0.85, 0.18, ink);
  b.box(x, y, z + 0.103, 1.416, 0.758, 0.061, shell);
  b.box(x - 0.421, y, z + 0.164, 0.396, 0.529, 0.059, c);
  for (let i = 0; i < 3; i++)
    b.box(
      x + 0.231,
      y + 0.162 - i * 0.16,
      z + 0.156,
      i === 2 ? 0.375 : 0.611,
      0.059,
      0.065,
      i ? steel : dark,
    );
}
function records(b, s) {
  if (s.split) tower(b, -1.884, -0.13, teal);
  else {
    b.box(-1.915, 0.419, -0.125, 1.587, 0.31, 0.982, ink);
    for (let i = 0; i < s.rows; i++)
      card(b, -1.9, 1 + i * 0.893, -0.19, s.names[i] === 'Ama' ? violet : teal);
  }
  for (let i = 0; i < 2; i++) {
    const z = i * 1.19 - 0.602,
      on = i < s.rows;
    path(b, -1.206, z, 1.075, z, on, s.k);
    b.box(1.865, 0.44, z, 1.542, 0.337, 0.97, on ? ink : steel);
    if (on) {
      b.box(1.865, 0.822, z, 1.199, 0.583, 0.738, i ? violet : teal);
      number(b, 1.865, 0.84, z + 0.386, 10 + 10 * i, white, 0.858);
    }
  }
}
function graph(b, s) {
  const z = [-0.904, 0, 0.904];
  links.forEach(([id, wid], i) =>
    path(
      b,
      -1.905,
      z[id - 1],
      1.843,
      wid === 10 ? -0.752 : 0.752,
      s.active[i],
      0.12 + 0.76 * s.k,
      id === 1 ? teal : violet,
    ),
  );
  for (let i = 0; i < 3; i++) {
    const x = -2.246,
      c = i === 2 && s.min ? red : colors[i];
    b.tube(x, 0.361, z[i], 0.802, 0.176, ink);
    b.tube(x, 0.685, z[i], 0.614, 0.502, c, 0.681);
    b.tube(x, 1.132, z[i], 0.395, 0.424, 'ffca88');
    b.tube(x, 1.332, z[i], 0.423, 0.122, dark, 0.78);
  }
  for (let i = 0; i < 2; i++) {
    const z = i * 1.504 - 0.752;
    b.box(2.154, 0.694, z, 1.143, 0.846, 1.075, white);
    b.box(2.154, 1.139, z, 1.274, 0.217, 1.203, colors[i]);
    number(b, 2.154, 0.717, z + 0.551, (i + 1) * 10, dark, 0.76);
  }
  if (s.n === 3) b.box(0, 0.532, 0.962, 0.501, 0.065, 0.501, s.x ? mint : steel, -1, 0, 0.785);
}
function keyRack(b, s) {
  for (let i = 0; i < 3; i++) {
    const on = s.keys[i],
      x = (i - 1) * 1.819;
    b.box(x, 0.348, 0, 1.611, 0.176, 2.082, ink);
    for (let j = 0; j < 3; j++)
      b.box(x, 0.583 + j * 0.286, -0.336, 1.406, 0.249, 1.021, on ? colors[i] : steel);
    const y = on ? 1.68 : 1.431,
      c = on ? gold : shell;
    b.tube(x - 0.426, y, -0.318, 0.62, 0.125, c);
    b.tube(x - 0.426, y + 0.073, -0.318, 0.265, 0.032, ink);
    b.box(x + 0.187, y, -0.318, 0.911, 0.121, 0.164, c);
    for (let j = 0; j < 2; j++) b.box(x + 0.315 * j + 0.209, y, -0.146, 0.127, 0.121, 0.255, c);
    b.tube(x, 0.55, 0.657, 0.476, 0.205, on ? mint : steel);
  }
}
function bridge(b, s) {
  for (const dir of [-1, 1]) {
    tower(b, dir * 2.165, -0.128, dir < 0 ? teal : violet);
    path(b, dir * 1.624, 0, dir * 0.877, 0, s.references >= (dir < 0 ? 1 : 2), s.k);
  }
  b.box(0, 0.349, 0, 1.711, 0.177, 1.798, ink);
  let j = 0;
  for (const [i, [a, w]] of links.entries()) {
    if (!s.active[i]) continue;
    const y = 0.64 + 0.405 * j++;
    b.box(0, y, -0.208, 1.564, 0.382, 1.14, colors[i]);
    number(b, -0.389, y, 0.383, a, white, 0.544);
    number(b, 0.359, y, 0.383, w, white, 0.544);
  }
  for (let i = 0; i < 3; i++)
    b.tube((i - 1) * 0.5, 0.509, 0.659, 0.331, 0.151, s.key[i] ? gold : steel);
  if (s.n === 3) b.box(0, 1.725, -0.209, 1.57, 0.151, 1.17, s.x ? gold : steel);
}
function gate(b, s) {
  const mask = s.n === 2 ? s.selected : s.n === 3 ? [!!s.x] : s.attempts;
  mask.forEach((active, i) => {
    const ok = s.n === 2 ? i === 1 || i === 2 : s.n === 3 || i === 2;
    const x = (i - (mask.length - 1) / 2) * 1.354;
    b.box(x, 0.341, 0, 1.173, 0.136, 2.18, ink);
    for (const d of [-1, 1]) b.box(x + d * 0.511, 0.926, -0.122, 0.119, 1.296, 0.257, steel);
    b.box(x, 1.583, -0.128, 1.157, 0.256, 0.404, active ? (ok ? teal : red) : steel);
    b.box(
      x,
      0.971 + (active && ok ? 0.446 : 0),
      -0.123,
      0.904,
      0.191,
      0.141,
      active ? (ok ? mint : red) : gold,
    );
    const y = 0.436 + (active && ok ? 0.766 * s.k : 0);
    b.box(
      x,
      0.621,
      0.798 - (active && ok ? 1.389 * s.k : 0),
      0.62,
      0.385,
      0.522,
      active ? (ok ? teal : red) : shell,
    );
    if (s.n === 1 && i === 1) b.box(x, y + 0.312, 0.899, 0.462, 0.135, 0.157, s.x ? red : steel);
  });
}
function query(b, s) {
  for (let i = 0; i < 2; i++) {
    const x = (i ? 1 : -1) * 1.52;
    const [wid, val] = s.rows.find(([w]) => w === (i ? 20 : 10)) || [i ? 20 : 10, null];
    screen(b, x, 1.379, -0.672, i ? violet : teal);
    if (val !== null) number(b, x, 1.309, -0.526, val, mint);
    b.box(x, 0.33, 0.537, 2.389, 0.135, 1.383, ink);
    for (let j = 0; j < 12; j++)
      b.box(
        x + ((j % 6) - 2.5) * 0.354,
        0.466 + Number(j < val) * 0.119,
        j < 6 ? 0.223 : 0.818,
        0.289,
        j < val ? 0.364 : 0.13,
        0.416,
        j < val ? colors[i] : steel,
      );
    b.box(x, 0.479, 1.223, 0.78, 0.379, 0.104, dark);
    number(b, x, 0.481, 1.293, wid, white, 0.58);
  }
  b.tube(0, 0.432, -0.126, 0.529, 0.341, s.conflict ? red : s.n === 0 && !s.x ? steel : mint);
}
function grouped(b, s) {
  for (let i = 0; i < 3; i++) {
    const x = 1.821 * (i - 1),
      v =
        s.n === 1
          ? s.preview.filter((id) => id === i + 1).length
          : s.n === 2 && i === 2
            ? s.x
            : s.totals[i];
    b.box(x, 0.356, 0, 1.611, 0.175, 1.912, ink);
    b.box(x, 0.843, -0.263, 1.394, 0.812, 0.974, s.visible[i] ? colors[i] : steel);
    if (s.visible[i]) {
      number(b, x, 0.827, 0.247, v ?? 0, white, 0.902);
      for (let j = 0; j < v; j++)
        b.box(x, 1.348 + j * 0.203, -0.274, 1.342, 0.167, 0.917, colors[i]);
    }
    b.tube(x, 0.509, 0.649, 0.371, 0.131, s.visible[i] ? mint : steel);
  }
}
function split(b, s) {
  for (let i = 0; i < s.tables; i++) {
    const spacing = s.tables === 5 ? 1.2 : 1.368;
    const x = (i - (s.tables - 1) / 2) * spacing;
    tower(b, x, -0.293, colors[i], s.n === 0 ? s.x + 1 : 3);
    if (i > 0) path(b, x - spacing, 0.679, x, 0.679, true, s.k);
    b.tube(x, 0.434, 0.686, 0.398, 0.301, colors[i]);
  }
  if (s.n === 1)
    s.fields.forEach((on, i) =>
      b.box((i - 1.5) * 0.498, 0.422, 1.093, 0.339, 0.163, 0.322, on ? mint : steel),
    );
}
const render = {
  flatRepair: records,
  enrolGraph: graph,
  keyFinder: keyRack,
  enrolBridge: bridge,
  rowGate: gate,
  seatQuery: query,
  joinCounts: grouped,
  normalForms: split,
};
export function databaseModel(id, n, v, angle = 0, p = 1) {
  const s = databaseState(id, n, v, p);
  return produceBench(
    angle,
    0.78,
    (b) => render[id](b, s),
    (t) => view(s, t)[0],
  );
}
export function databaseView(id, n, v, t, course, p = 1) {
  return {
    title: course.steps[n].label,
    content: '<div class="dbData">' + view(databaseState(id, n, v, p), t)[1] + '</div>',
  };
}
