import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const root = 'https://raw.githubusercontent.com/Kochan29k/spotify-anticensor-addons/main/';
async function get(path) {
  assert(/^(?:[\w-]+\/)*[\w.-]+$/.test(path) && !path.includes('..'), 'Unexpected file path');
  const response = await fetch(root + path, { redirect: 'error', signal: AbortSignal.timeout(30000) });
  assert(response.ok, path + ' HTTP ' + response.status);
  const data = Buffer.from(await response.arrayBuffer());
  assert(data.length > 0, path + ' is empty');
  return data;
}

const list = JSON.parse((await get('manifest.json')).toString().replace(/^\uFEFF/, ''));
assert(Array.isArray(list), 'Expected an array');
const matches = list.filter(entry => entry.main === 'extensions/AntiCensor.js');
assert.equal(matches.length, 1);
const { name, description, authors, tags, main, preview, readme } = matches[0];
assert(name?.trim() && description?.trim() && authors?.length && Array.isArray(tags));
const [image, guide, code] = await Promise.all([get(preview), get(readme), get(main)]);
assert(image.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')), 'Expected PNG');
assert(guide.includes('AntiCensor') && code.includes('__AC_VERSION'), 'Unexpected guide or extension');
const result = { name, description, authors, tags, main: root + main, preview: root + preview, readme: root + readme };
const output = JSON.stringify(result, null, 2) + '\n';
if (readFileSync('manifest.json', 'utf8').replaceAll('\r\n', '\n') !== output) {
  writeFileSync('manifest.json', output);
  console.log('Updated manifest.json');
} else {
  console.log('Already in sync');
}
