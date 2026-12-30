import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const data = fs.mkdtempSync(path.join(os.tmpdir(), 'bb-')), port = 3900 + (process.pid % 90), U = `http://127.0.0.1:${port}`;
let child, cookie = '';
const start = async () => {
  child = spawn(process.execPath, ['server/server.js'], { env: { ...process.env, DATA_DIR: data, PORT: port, ADMIN_PASSWORD: 'correct horse', SITE_URL: 'http://shop.test', SMTP2GO_API_KEY: '' }, stdio: 'inherit' });
  for (let i = 0; i < 50; i++) { try { if ((await fetch(U + '/api/health')).ok) return; } catch {} await new Promise(r => setTimeout(r, 100)); }
  throw new Error('server did not start');
};
const stop = () => new Promise(r => { child.once('exit', r); child.kill(); });
const f = (p, o = {}) => fetch(U + p, { redirect: 'manual', ...o, headers: { 'X-BB': '1', cookie, ...o.headers } });
const put = (p, x) => f('/api/db/' + p, { method: 'PUT', body: JSON.stringify(x) });
const zip = files => Buffer.concat(files.map(([n, d]) => { const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt32LE(d.length, 18); h.writeUInt32LE(d.length, 22); h.writeUInt16LE(n.length, 26); return Buffer.concat([h, Buffer.from(n), Buffer.from(d)]); }));
before(start); after(async () => { await stop(); fs.rmSync(data, { recursive: true, force: true }); });

test('the public cannot read records, photos or admin tools', async () => {
  for (const p of ['/api/db/orders', '/api/db/accounts', '/api/db/inbox', '/admin/admin.js', '/admin/site-template.txt']) assert.equal((await f(p)).status, 401, p);
  assert.equal((await put('puppies/x', {})).status, 401);
  assert.equal((await f('/api/publish', { method: 'POST', body: 'x' })).status, 401);
  assert.match(await (await f('/admin/')).text(), /Shop admin/);
  for (const p of ['/data/orders.json', '/orders.json', '/..%2f..%2fetc/passwd', '/server/server.js', '/%2e%2e/package.json', '/admin/..%2f..%2fpackage.json']) assert.ok([401, 404].includes((await f(p)).status), p);
});
test('starter site stays out of search engines', async () => {
  const r = await f('/'); assert.equal(r.status, 200); assert.equal(r.headers.get('x-robots-tag'), 'noindex'); assert.match(await (await f('/robots.txt')).text(), /Disallow: \//);
});
test('sign-in needs the password and the right header', async () => {
  const go = (password, h = {}) => f('/api/login', { method: 'POST', body: JSON.stringify({ password }), headers: h });
  assert.equal((await go('wrong')).status, 401);
  assert.equal((await go('correct horse', { 'X-BB': '' })).status, 403);
  const r = await go('correct horse'); assert.equal(r.status, 204);
  const set = r.headers.get('set-cookie'); assert.match(set, /HttpOnly; SameSite=Strict/); cookie = set.split(';')[0];
  assert.equal((await f('/api/db/orders')).status, 200);
  assert.equal((await f('/api/db/orders', { headers: { cookie: cookie.replace(/\d/, '9') } })).status, 401);
});
test('records survive a restart', async () => {
  assert.equal((await put('puppies/a1', { name: 'Zoë' })).status, 200);
  assert.equal((await put('secret/a1', {})).status, 404);
  await stop(); await start();
  assert.deepEqual(await (await f('/api/db/puppies')).json(), { a1: { name: 'Zoë' } });
  assert.equal((await (await f('/api/db/shop')).json()).settings.url, 'http://shop.test/');
});
test('client requests arrive, bad ones do not', async () => {
  const go = x => fetch(U + '/api/request', { method: 'POST', headers: { 'X-BB': '1' }, body: x });
  assert.equal((await go(JSON.stringify({ subject: 'New order', text: 'Hi' }))).status, 201);
  assert.equal((await go('{')).status, 400); assert.equal((await go(JSON.stringify({ subject: 1, text: 'x' }))).status, 400);
  assert.equal(Object.values(await (await f('/api/db/inbox')).json())[0].text, 'Hi');
  let last; for (let i = 0; i < 12; i++) last = (await go(JSON.stringify({ subject: 'a', text: 'b' }))).status; assert.equal(last, 429);
});
test('photos must be pictures', async () => {
  assert.equal((await f('/api/assets', { method: 'POST', body: '<script>alert(1)</script>' })).status, 400);
  const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47]), Buffer.alloc(20)]), { id } = await (await f('/api/assets', { method: 'POST', body: png })).json();
  assert.equal((await f('/_blob/' + id)).status, 200); assert.equal((await f('/_blob/' + id, { headers: { cookie: '' } })).status, 404);
});
test('putting a version live', async () => {
  const pub = b => f('/api/publish', { method: 'POST', body: b });
  for (const n of ['../x.html', '/etc/x.html', 'a/b/c.html', 'x.sh', '.env.txt']) assert.equal((await pub(zip([['index.html', 'x'], [n, 'x']]))).status, 400, n);
  assert.equal((await pub(zip([['a.html', 'x']]))).status, 400);
  assert.equal((await pub(zip([['index.html', 'LIVE'], ['404.html', 'GONE'], ['advice/index.html', 'ADVICE'], ['sitemap.xml', '<x/>']]))).status, 200);
  assert.equal(await (await f('/')).text(), 'LIVE'); assert.equal(await (await f('/advice/')).text(), 'ADVICE');
  const no = await f('/nope.html'); assert.equal(no.status, 404); assert.equal(await no.text(), 'GONE');
  assert.equal((await f('/')).headers.get('x-robots-tag'), null);
});
test('www goes to the main address', async () => {
  const http = await import('node:http');
  const r = await new Promise(ok => http.get({ port, path: '/a?b=1', headers: { host: 'www.shop.test' } }, ok)); assert.equal(r.statusCode, 301); assert.equal(r.headers.location, 'http://shop.test/a?b=1'); r.resume();
});
test('guessing the password is slowed down', async () => {
  let s; for (let i = 0; i < 10; i++) s = (await f('/api/login', { method: 'POST', body: '{"password":"x"}' })).status; assert.equal(s, 429);
});
