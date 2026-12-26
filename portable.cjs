const fs = require('node:fs'),
  path = require('node:path');
const get = (name) =>
  fs.readFileSync(path.join(__dirname, 'public', name), 'utf8').replace(/^\ufeff/, '');
const target = process.argv[2] || 'Sisu Learnverse.html';
const types = {
  ttf: 'font/ttf',
  png: 'image/png',
  webp: 'image/webp',
  woff2: 'font/woff2',
  mp3: 'audio/mpeg',
  glb: 'model/gltf-binary',
};
function inline(name) {
  const bytes = fs.readFileSync(path.join(__dirname, 'public/assets', name));
  return 'data:' + types[name.split('.').pop()] + ';base64,' + bytes.toString('base64');
}
const licenses = [
  'caveat',
  'noto',
  'archivo',
  'inter',
  'firacode',
  'jakarta',
  'three',
  'world-atlas',
]
  .map((n) => get('assets/' + n + '-license.txt'))
  .join('\n\n');
const html = get('index.html')
  .replace(/<link rel="preload"[^>]*>/g, '')
  .replace(
    /<link rel="stylesheet" href="(style|sisu)\.css">/g,
    (_, name) => '<style>' + get(name + '.css') + '</style>',
  )
  .replace(
    '<script defer src="sisu.js"></script>',
    () => '<script>' + get('sisu.js').replace(/<\/script/gi, '<\\/script') + '</script>',
  )
  .replace(/(?:\.\/)?assets\/([\w-]+\.(?:glb|mp3|webp|woff2|ttf|png))/g, (_, name) => inline(name))
  .replace(
    '</body>',
    () =>
      '<template id="attribution">' +
      licenses.replaceAll('&', '&amp;').replaceAll('<', '&lt;') +
      '</template></body>',
  );
// The Pages-only runtime uses a directory URL. File previews never enable it.
if (/assets\/[\w-]|src="sisu\.js"|href="(?:style|sisu)\.css"/.test(html)) throw Error('Unpacked assets');
fs.writeFileSync(target, html);
console.log(target, Buffer.byteLength(html), 'bytes');
