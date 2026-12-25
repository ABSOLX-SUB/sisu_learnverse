import { text, sheet, mint, pale } from './ph-ec-diagram.js';

// Results sheet shared by the sequence benches. `rows` are [label, value, shown].
// A row's value stays hidden until the student has earned it.
export function resultSheet(job, t, name, rows) {
  const title = 'BST ' + job.code + '   /   ' + name,
    gap = Math.min(44, 300 / rows.length);
  return sheet(
    title,
    text(470, 52, title, pale, 27) +
      rows
        .map(([label, value, on], i) => {
          const y = 112 + i * gap;
          return (
            text(96, y, label, on ? mint : pale, 20, 'text-anchor="start"') +
            text(864, y, on ? value : '—', on ? mint : pale, 20, 'text-anchor="end"')
          );
        })
        .join('') +
      text(
        470,
        446,
        t(`Illustrative simulation · Grade ${job.grade} · Guide p. `, `අතථ්‍ය ආකෘතිය · ${job.grade} ශ්‍රේණිය · අත්වැල පිටුව `) + job.page,
        pale,
        16,
      ),
  );
}
