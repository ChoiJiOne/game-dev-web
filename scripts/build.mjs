import { mkdir, copyFile, rm, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, '_site');
// Fixed generated directory inside this repository; never derived from CLI input.
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'app.mjs', 'crypto.mjs', 'style.css', '.nojekyll']) {
  await copyFile(path.join(root, 'site', file), path.join(output, file));
}
try {
  const encrypted = await readFile(path.join(root, 'site/content.bin'));
  if (encrypted.length < 33 || encrypted.subarray(0, 5).toString() !== 'GDEV1') {
    throw new Error('Invalid encrypted content format');
  }
  await copyFile(path.join(root, 'site/content.bin'), path.join(output, 'content.bin'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  console.log('No encrypted games yet; building the locked landing page only.');
}
console.log('Pages artifact ready: _site/');
