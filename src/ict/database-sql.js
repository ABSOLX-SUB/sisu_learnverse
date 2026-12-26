import { runner } from './runtime.js';
const student = `CREATE TABLE Student (
  sid INTEGER PRIMARY KEY, name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL
);
INSERT INTO Student VALUES
  (1, 'Ama', 'a@example.org'),
  (2, 'Ravi', 'r@example.org'),
  (3, 'Mala', 'm@example.org');`;
const workshop = `CREATE TABLE Workshop (
  wid INTEGER PRIMARY KEY, title TEXT NOT NULL
);
INSERT INTO Workshop VALUES (10,'Web'), (20,'Logic');`;
const enrol = `CREATE TABLE Enrol (
  sid INTEGER NOT NULL REFERENCES Student(sid),
  wid INTEGER NOT NULL REFERENCES Workshop(wid),
  PRIMARY KEY (sid, wid)
);`;
const data = [student, workshop, enrol, 'INSERT INTO Enrol VALUES (1,10), (1,20), (2,10);'].join(
  '\n',
);
export const examples = {
  flatRepair: [
    data,
    `UPDATE Student SET name = 'Amali' WHERE sid = 1;
SELECT name, wid FROM Student
JOIN Enrol USING (sid)
WHERE sid = 1 ORDER BY wid;`,
  ],
  enrolGraph: [
    data,
    `SELECT name, title FROM Student
JOIN Enrol USING (sid)
JOIN Workshop USING (wid)
ORDER BY sid, wid;`,
  ],
  keyFinder: [
    student,
    `INSERT INTO Student VALUES
  (4, 'Ama', 'new@example.org');
SELECT * FROM Student ORDER BY sid;`,
  ],
  enrolBridge: [
    data,
    `INSERT INTO Enrol VALUES (2,20);
SELECT * FROM Enrol ORDER BY sid, wid;`,
  ],
  rowGate: [
    `CREATE TABLE Student(sid INTEGER PRIMARY KEY);
INSERT INTO Student VALUES (1),(2);
CREATE TABLE Workshop(wid INTEGER PRIMARY KEY);
INSERT INTO Workshop VALUES (10);
${enrol}
INSERT INTO Enrol VALUES (1,10);`,
    `INSERT INTO Enrol VALUES (2,10);
SELECT * FROM Enrol ORDER BY sid;`,
  ],
  seatQuery: [
    '',
    `CREATE TABLE Demo (
  wid INTEGER PRIMARY KEY,
  seats INTEGER NOT NULL CHECK(seats >= 0)
);
INSERT INTO Demo VALUES (10,12),(20,8);
UPDATE Demo SET seats = seats - 1 WHERE wid = 10;
SELECT * FROM Demo ORDER BY wid;`,
  ],
  joinCounts: [
    data,
    `SELECT s.sid, s.name, COUNT(e.wid) AS total
FROM Student AS s
LEFT JOIN Enrol AS e ON s.sid = e.sid
GROUP BY s.sid, s.name
ORDER BY s.sid;`,
  ],
  normalForms: [
    `CREATE TABLE Student(sid INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE Tutor(tutorID INTEGER PRIMARY KEY, tutorName TEXT);
CREATE TABLE Workshop(wid INTEGER PRIMARY KEY, tutorID INTEGER REFERENCES Tutor);
CREATE TABLE Result(sid INTEGER NOT NULL REFERENCES Student,
  wid INTEGER NOT NULL REFERENCES Workshop, mark INTEGER, PRIMARY KEY(sid,wid));
INSERT INTO Student VALUES (1,'Ama');
INSERT INTO Tutor VALUES (5,'Nila');
INSERT INTO Workshop VALUES (10,5),(20,5);
INSERT INTO Result VALUES (1,10,82),(1,20,91);`,
    `SELECT name, wid, mark, tutorName
FROM Result JOIN Student USING (sid)
JOIN Workshop USING (wid)
JOIN Tutor USING (tutorID)
ORDER BY wid;`,
  ],
};
const ideas = {
  flatRepair: [
    'Change Amali to another name. Which rows change?',
    'අමාලි වෙනුවට වෙනත් නමක් යොදන්න. වෙනස් වන පේළි මොනවාද?',
  ],
  enrolGraph: [
    'Filter for Web with WHERE wid = 10 before ORDER BY.',
    'ORDER BY ට පෙර WHERE wid = 10 යොදා Web පමණක් බලන්න.',
  ],
  keyFinder: [
    'Try an existing email instead of new@example.org.',
    'new@example.org වෙනුවට පවතින ලිපිනයක් යොදන්න.',
  ],
  enrolBridge: [
    'Change (2,20) to (2,10). Why is the second booking blocked?',
    '(2,20) වෙනුවට (2,10) යොදන්න. දෙවන වෙන් කිරීම නවතන්නේ ඇයි?',
  ],
  rowGate: [
    'Try (1,10) and (3,10) separately. Compare the errors.',
    '(1,10) හා (3,10) වෙන වෙනම යොදා දෝෂ සසඳන්න.',
  ],
  seatQuery: [
    'Remove WHERE wid = 10. Which seat counts change?',
    'WHERE wid = 10 ඉවත් කරන්න. වෙනස් වන ආසන ගණන් මොනවාද?',
  ],
  joinCounts: [
    'Replace LEFT JOIN with INNER JOIN. Then restore and try COUNT(*).',
    'LEFT JOIN වෙනුවට INNER JOIN යොදන්න. යළි සකසා COUNT(*) බලන්න.',
  ],
  normalForms: [
    "Add UPDATE Tutor SET tutorName = 'Devi' WHERE tutorID = 5; before SELECT.",
    "SELECT ට පෙර UPDATE Tutor SET tutorName = 'Devi' WHERE tutorID = 5; යොදන්න.",
  ],
};
// The runner executes fixed Python. Student SQL arrives as data and only touches a temporary database.
export const sqliteProgram = String.raw`import sys, json, sqlite3
setup, script = json.loads(sys.stdin.read())
conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")
conn.executescript(setup)
def execute(script):
    start = 0
    cur = None
    for i, ch in enumerate(script):
        if ch == ";" and sqlite3.complete_statement(script[start:i+1]):
            cur = conn.execute(script[start:i+1])
            start = i+1
    tail = script[start:].strip()
    if any(line.strip() and not line.lstrip().startswith("--") for line in tail.splitlines()):
        cur = conn.execute(tail)
    if cur is None:
        raise ValueError("Enter a SQL statement")
    if cur.description is None:
        return {"changed": max(0,cur.rowcount)}
    rows = cur.fetchmany(51)
    return {"columns":[c[0] for c in cur.description],"rows":rows[:50],"more":len(rows)>50}
print(json.dumps(execute(script), ensure_ascii=False, default=str))`;
export function openSql(id, t) {
  const [setup, sample] = examples[id];
  const dialog = document.createElement('dialog');
  dialog.className = 'dbSql';
  dialog.setAttribute('aria-labelledby', 'dbSqlTitle');
  dialog.innerHTML = `<div class="dbHead"><strong id="dbSqlTitle">SQLite · ${t('Practice', 'පුහුණුව')}</strong><button data-close aria-label="${t('Close', 'වසන්න')}">×</button></div>
 <div class="dbBody"><p>${t(...ideas[id])}</p>
 <small>${t('Each run starts fresh and shows the last statement’s result.', 'සෑම වරකම මුල සිට ධාවනය වේ. අවසාන ප්‍රකාශයේ ප්‍රතිඵලය පෙන්වයි.')}</small>
 ${setup ? '<details><summary>' + t('Starting tables and data', 'මුල් වගු හා දත්ත') + '</summary><pre></pre></details>' : ''}
 <label for="dbQuery">workshop.sql</label>
 <textarea id="dbQuery" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="4000"></textarea>
 <div class="dbButtons"><button data-run>▶ ${t('Run SQL', 'SQL ධාවනය')}</button><button data-restore>${t('Restore example', 'යළි සකසන්න')}</button></div>
 <div class="dbOutput" role="status"></div></div>`;
  document.body.append(dialog);
  const $ = (s) => dialog.querySelector(s),
    editor = $('textarea'),
    result = $('.dbOutput'),
    run = $('[data-run]');
  if (setup) $('pre').textContent = setup;
  let runtime;
  const reset = () => {
    editor.value = sample;
    result.textContent = t('Ready', 'සූදානම්');
  };
  reset();
  editor.oninput = () => {
    result.textContent = '';
    run.disabled = !editor.value.trim();
  };
  $('[data-restore]').onclick = () => {
    reset();
    run.disabled = false;
    editor.focus();
  };
  function output({ columns, rows, changed, more }) {
    if (!columns) {
      result.textContent = t('Rows changed', 'වෙනස් වූ පේළි') + ' · ' + changed;
      return;
    }
    const table = document.createElement('table');
    for (const [i, cells] of [columns, ...rows].entries()) {
      const row = table.insertRow();
      for (const value of cells) {
        const el = document.createElement(i ? 'td' : 'th');
        el.textContent = value ?? 'NULL';
        row.append(el);
      }
    }
    result.textContent = t('Rows', 'පේළි') + ' · ' + rows.length + (more ? '+' : '');
    result.append(table);
  }
  run.onclick = async () => {
    run.disabled = editor.readOnly = $('[data-restore]').disabled = true;
    result.textContent = t('Loading SQLite…', 'SQLite පූරණය වෙමින්…');
    try {
      runtime ??= runner();
      const [r] = await runtime.run(
        sqliteProgram,
        [JSON.stringify([setup, editor.value])],
        'sql',
        () => {
          result.textContent = t('Running…', 'ධාවනය වෙමින්…');
        },
      );
      if (r.error) {
        const help = [
          [
            'UNIQUE constraint',
            t(
              'That key already exists. Check the existing rows before inserting.',
              'එම යතුර දැනටමත් ඇත. ඇතුළත් කිරීමට පෙර පවතින පේළි බලන්න.',
            ),
          ],
          [
            'FOREIGN KEY constraint',
            t(
              'Check that each referenced ID exists in the parent table.',
              'යොමු කරන සෑම අංකයක්ම මව් වගුවේ තිබේදැයි බලන්න.',
            ),
          ],
          [
            'NOT NULL constraint',
            t(
              'A required field has no value. Supply it and run again.',
              'අනිවාර්ය ක්ෂේත්‍රයක අගයක් නැත. අගය දී නැවත ධාවනය කරන්න.',
            ),
          ],
          [
            'CHECK constraint',
            t(
              'Compare the value with the CHECK rule in the table definition.',
              'වගුවේ CHECK නීතිය සමඟ අගය සසඳන්න.',
            ),
          ],
          [
            'no such column',
            t(
              'Check the column names and table aliases.',
              'තීරු නම් හා වගුවල කෙටි නම් පරීක්ෂා කරන්න.',
            ),
          ],
          [
            'syntax error',
            t(
              'Check spelling, commas and brackets near the reported token.',
              'දෝෂය අසල අක්ෂර, කොමා හා වරහන් පරීක්ෂා කරන්න.',
            ),
          ],
        ].find(([msg]) => r.error.includes(msg));
        result.textContent = r.error + (help ? '\n' + help[1] : '');
      } else output(JSON.parse(r.output));
    } catch (e) {
      if (e.message !== 'stopped')
        result.textContent =
          e.message === 'timeout'
            ? t('Time limit reached. Try a smaller query.', 'කාලය අවසන්. කුඩා විමසුමක් යොදන්න.')
            : t(
                'Unable to run. Check the connection and retry.',
                'ධාවනය කළ නොහැකියි. සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න.',
              );
    } finally {
      run.disabled = editor.readOnly = $('[data-restore]').disabled = false;
      if (dialog.open) result.scrollIntoView({ block: 'nearest' });
    }
  };
  editor.onkeydown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      run.click();
    }
  };
  dialog.onclose = () => {
    runtime?.destroy();
    dialog.remove();
  };
  $('[data-close]').onclick = () => dialog.close();
  dialog.showModal();
  return () => dialog.close();
}
