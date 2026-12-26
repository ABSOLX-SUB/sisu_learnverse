// Build the editor separately so other subjects never download the Python runtime.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const dest = 'public/assets/ict/',
  py = 'node_modules/pyodide/';
const read = (p) => readFileSync(p, 'utf8');
const sqlite = JSON.parse(read(py + 'pyodide-lock.json')).packages.sqlite3;
// Vendored from the matching Pyodide distribution, checked against the package lock.
if (
  createHash('sha256')
    .update(readFileSync(dest + sqlite.file_name))
    .digest('hex') !== sqlite.sha256
)
  throw Error('Wrong SQLite wheel');
for (const name of ['python_stdlib.zip', 'pyodide-lock.json', 'pyodide.asm.wasm'])
  copyFileSync(py + name, dest + name);
writeFileSync(
  dest + 'python.js',
  ['pyodide.js', 'pyodide.asm.js']
    .map((name) => read(py + name).replace(/^\/\/# sourceMappingURL=.*$/gm, ''))
    .join('\n'),
);
const bundle = await build({
  entryPoints: ['src/ict/editor.js'],
  outfile: dest + 'editor.js',
  format: 'esm',
  bundle: true,
  minify: true,
  supported: { 'template-literal': false },
  metafile: true,
});
const licenses = new Set();
for (const input of Object.keys(bundle.metafile.inputs)) {
  const name = input.match(/^node_modules\/(.*?)(?:\/dist|\/src|\/index)/)?.[1];
  if (name) licenses.add(name);
}
const notice = [
  `Pyodide 0.27.7 (MPL 2.0) and SQLite module
Source and notices: https://github.com/pyodide/pyodide/tree/0.27.7
Python 3.12 (PSF): https://docs.python.org/3.12/license.html
SQLite: https://sqlite.org/copyright.html`,
];
for (const name of licenses) notice.push(name + '\n' + read('node_modules/' + name + '/LICENSE'));
writeFileSync(dest + 'licenses.txt', notice.join('\n\n'));
