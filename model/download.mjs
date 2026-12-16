// Install the same quantized Qwen model used by the local Sisu preview.
import { createHash } from 'node:crypto';
import { mkdir, rename } from 'node:fs/promises';
import { createReadStream, createWriteStream, existsSync } from 'node:fs';
import { pipeline } from 'node:stream/promises';
const folder = new URL('../.local/', import.meta.url);
const model = new URL('tutor.gguf', folder),
  part = new URL('tutor.part', folder);
const url =
  'https://huggingface.co/unsloth/Qwen3-4B-Instruct-2507-GGUF/resolve/main/Qwen3-4B-Instruct-2507-Q4_K_M.gguf';
const hash = '3605803b982cb64aead44f6c1b2ae36e3acdb41d8e46c8a94c6533bc4c67e597';
await mkdir(folder, { recursive: true });
if (!existsSync(model)) {
  console.log('Downloading the 2.50 GB local teacher model…');
  const res = await fetch(url);
  if (!res.ok) throw Error('Download failed ' + res.status);
  await pipeline(res.body, createWriteStream(part));
}
const digest = createHash('sha256');
for await (const chunk of createReadStream(existsSync(model) ? model : part)) digest.update(chunk);
if (digest.digest('hex') !== hash) throw Error('The model did not match its expected checksum.');
if (!existsSync(model)) await rename(part, model);
console.log('Verified the local classroom model.');
