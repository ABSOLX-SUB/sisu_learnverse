const fs = require('node:fs');
const path = require('node:path');

const directory = path.join(__dirname, 'public', '.local');
const until = process.argv[2] === 'off' ? 0 : Date.now() + 24 * 60 * 60 * 1000;
fs.mkdirSync(directory, { recursive: true });
fs.writeFileSync(path.join(directory, 'preview.json'), JSON.stringify({ until }));
console.log(until ? 'Local preview ends ' + new Date(until).toString() : 'Local preview disabled');
console.log('Reload the local site to apply the change.');
