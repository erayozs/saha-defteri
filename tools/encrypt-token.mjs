// Creates config.js: the data-repo access token encrypted with the group password.
// Usage: node tools/encrypt-token.mjs <password-file> <token-file> <owner> <data-repo> [branch] > config.js
import {readFileSync} from 'node:fs';
import {webcrypto as c} from 'node:crypto';

const [pwFile, tokFile, owner, repo, branch = 'main'] = process.argv.slice(2);
if (!pwFile || !tokFile || !owner || !repo) {
  console.error('Usage: node tools/encrypt-token.mjs <password-file> <token-file> <owner> <data-repo> [branch]');
  process.exit(2);
}
const pw = readFileSync(pwFile, 'utf8').replace(/[\r\n]+$/, '');
const tok = readFileSync(tokFile, 'utf8').trim();
if (pw.length < 10) { console.error('Password must be at least 10 characters.'); process.exit(3); }

const iter = 600000;
const salt = c.getRandomValues(new Uint8Array(16));
const iv = c.getRandomValues(new Uint8Array(12));
const km = await c.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await c.subtle.deriveKey({name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256'}, km, {name: 'AES-GCM', length: 256}, false, ['encrypt']);
const ct = new Uint8Array(await c.subtle.encrypt({name: 'AES-GCM', iv}, key, new TextEncoder().encode(tok)));
const b = u => Buffer.from(u).toString('base64');
process.stdout.write(`window.SD_CONFIG=${JSON.stringify({owner, repo, branch, iter, salt: b(salt), iv: b(iv), ct: b(ct)}, null, 1)};\n`);
