// Best Breeders web server. No packages needed: Node's own modules only.
// Public site: the last version the owner put live, or the starter site before that.
// Admin: /admin/, behind a password. Records and photos live in DATA_DIR.
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const APP = path.join(here, '../app');
const DATA = process.env.DATA_DIR || '/data';
const PORT = +(process.env.PORT || 3000);
const PASSWORD = process.env.ADMIN_PASSWORD || '';
const SITE = (process.env.SITE_URL || '').replace(/\/*$/, '');
const SECURE = SITE.startsWith('https:');
const HOST = SITE ? new URL(SITE).host : '';
const ID = /^[\w-]{1,80}$/;
const COLLECTIONS = new Set(['shop', 'puppies', 'products', 'breeders', 'articles', 'accounts', 'orders', 'inbox']);
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', txt: 'text/plain; charset=utf-8', xml: 'application/xml; charset=utf-8', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', ico: 'image/x-icon' };

for (const d of ['', 'blobs', 'sites', 'backups']) fs.mkdirSync(path.join(DATA, d), { recursive: true });
const writeSafe = (file, data) => { const t = `${file}.${crypto.randomBytes(4).toString('hex')}.tmp`; fs.writeFileSync(t, data, { mode: 0o600 }); fs.renameSync(t, file); };

/* ---------- records: one JSON file per collection ---------- */
const db = {};
for (const c of COLLECTIONS) {
  const f = path.join(DATA, c + '.json');
  // A damaged file must stop the server, not be replaced by an empty one.
  db[c] = new Map(fs.existsSync(f) ? Object.entries(JSON.parse(fs.readFileSync(f, 'utf8'))) : []);
}
const persist = c => writeSafe(path.join(DATA, c + '.json'), JSON.stringify(Object.fromEntries(db[c])));
if (SITE && !db.shop.has('settings')) { db.shop.set('settings', { url: SITE + '/' }); persist('shop'); }

const backup = () => {
  const f = path.join(DATA, 'backups', new Date().toISOString().slice(0, 10) + '.json');
  if (!fs.existsSync(f)) writeSafe(f, JSON.stringify(Object.fromEntries([...COLLECTIONS].map(c => [c, Object.fromEntries(db[c])]))));
  fs.readdirSync(path.join(DATA, 'backups')).filter(n => n.endsWith('.json')).sort().slice(0, -30).forEach(n => fs.unlinkSync(path.join(DATA, 'backups', n)));
};
backup();
setInterval(backup, 36e5).unref();

/* ---------- sign-in ---------- */
const secretFile = path.join(DATA, 'secret');
if (!fs.existsSync(secretFile)) writeSafe(secretFile, crypto.randomBytes(32).toString('hex'));
// The password is part of the key, so changing it signs everyone out.
const key = crypto.createHmac('sha256', fs.readFileSync(secretFile, 'utf8')).update(PASSWORD).digest();
const sign = x => crypto.createHmac('sha256', key).update(x).digest('hex');
const same = (a, b) => { const h = x => crypto.createHash('sha256').update(String(x)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };
const COOKIE = SECURE ? '__Host-bb' : 'bb';
const signedIn = req => {
  const m = (req.headers.cookie || '').split(/;\s*/).find(x => x.startsWith(COOKIE + '='));
  const [exp, sig] = m ? m.slice(COOKIE.length + 1).split('.') : [];
  return !!PASSWORD && !!sig && +exp > Date.now() && same(sig, sign(exp));
};
const cookie = (v, age) => `${COOKIE}=${v}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${age}${SECURE ? '; Secure' : ''}`;

const hits = new Map();
const tooMany = (k, max, ms) => { const now = Date.now(), l = (hits.get(k) || []).filter(t => now - t < ms); l.push(now); hits.set(k, l); return l.length > max; };
setInterval(() => { for (const [k, l] of hits) if (Date.now() - l.at(-1) > 36e5) hits.delete(k); }, 6e5).unref();
// Only Cloudflare's tunnel can reach this server, so its header is the visitor's address.
const ip = req => String(req.headers['cf-connecting-ip'] || req.socket.remoteAddress);

/* ---------- helpers ---------- */
const HEAD = { 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'strict-origin-when-cross-origin', ...(SECURE ? { 'Strict-Transport-Security': 'max-age=31536000' } : {}) };
const reply = (res, code, body = '', h = {}) => { res.writeHead(code, { ...HEAD, 'Cache-Control': 'no-store', ...h }); res.end(body); };
const json = (res, code, x) => reply(res, code, JSON.stringify(x), { 'Content-Type': 'application/json' });
const bodyOf = (req, max) => new Promise((ok, no) => {
  const parts = []; let n = 0;
  req.on('data', d => { n += d.length; if (n > max) { no(Object.assign(new Error('too large'), { code: 413 })); req.pause(); } else parts.push(d); });
  req.on('end', () => ok(Buffer.concat(parts))); req.on('error', no);
});
const file = (req, res, f, h = {}, code = 200) => {
  let s; try { s = fs.statSync(f); } catch { return false; }
  if (!s.isFile()) return false;
  const tag = `"${s.size.toString(36)}-${Math.round(s.mtimeMs).toString(36)}"`, ext = f.split('.').pop();
  const head = { ...HEAD, 'Content-Type': TYPES[ext] || 'application/octet-stream', ETag: tag, 'Cache-Control': 'no-cache', ...h };
  if (code === 200 && req.headers['if-none-match'] === tag) { res.writeHead(304, head); res.end(); return true; }
  res.writeHead(code, { ...head, 'Content-Length': s.size });
  if (req.method === 'HEAD') res.end(); else fs.createReadStream(f).on('error', () => res.destroy()).pipe(res);
  return true;
};
const imageType = b => b.length > 12 && (b.readUInt32BE(0) === 0x89504e47 ? 'png' : b[0] === 0xff && b[1] === 0xd8 ? 'jpg' : b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP' ? 'webp' : null);

/* ---------- putting a version live ---------- */
const liveFile = path.join(DATA, 'live');
let live = fs.existsSync(liveFile) ? fs.readFileSync(liveFile, 'utf8').trim() : '';
// Reads the plain, uncompressed zip that Admin builds.
const unzip = b => {
  const out = []; let i = 0;
  while (i + 30 <= b.length && b.readUInt32LE(i) === 0x04034b50) {
    const n = b.readUInt16LE(i + 26), x = b.readUInt16LE(i + 28), size = b.readUInt32LE(i + 18), at = i + 30 + n + x;
    const name = b.toString('utf8', i + 30, i + 30 + n);
    if (b.readUInt16LE(i + 8) !== 0 || at + size > b.length || !/^(?:[\w-]+\/)?[\w-][\w.-]*\.(html|js|css|txt|xml|png|jpg|webp|ico)$/.test(name)) throw Object.assign(new Error('bad file in site: ' + name), { code: 400 });
    out.push([name, b.subarray(at, at + size)]); i = at + size;
  }
  if (!out.some(([n]) => n === 'index.html')) throw Object.assign(new Error('no index.html'), { code: 400 });
  return out;
};
const publish = b => {
  const files = unzip(b), id = Date.now().toString(36) + crypto.randomBytes(3).toString('hex'), dir = path.join(DATA, 'sites', id);
  for (const [n, d] of files) { fs.mkdirSync(path.dirname(path.join(dir, n)), { recursive: true }); fs.writeFileSync(path.join(dir, n), d); }
  const old = live; writeSafe(liveFile, id); live = id;
  for (const d of fs.readdirSync(path.join(DATA, 'sites'))) if (d !== id && d !== old) fs.rmSync(path.join(DATA, 'sites', d), { recursive: true, force: true });
  return files.length;
};

/* ---------- email to the owner, optional ---------- */
const notify = async (subject, text) => {
  const { SMTP2GO_API_KEY: k, EMAIL_FROM: sender, NOTIFY_EMAIL: to } = process.env;
  if (!k || !sender || !to) return;
  try {
    const r = await fetch('https://api.smtp2go.com/v3/email/send', { method: 'POST', signal: AbortSignal.timeout(15000), headers: { 'Content-Type': 'application/json', 'X-Smtp2go-Api-Key': k }, body: JSON.stringify({ sender, to: [to], subject: 'Website: ' + subject, text_body: `${text}\n\nOpen it in Admin: ${SITE}/admin/` }) });
    if (!r.ok) console.error('Email was refused:', r.status);
  } catch (e) { console.error('Email failed:', e.message); }
};

/* ---------- pages ---------- */
const inHead = (html, x) => html.replace('<head>', () => '<head>' + x);
const appIndex = () => fs.readFileSync(path.join(APP, 'index.html'), 'utf8');
const PHOTO = /^photos\/[a-z0-9-]+\.webp$/;
const PUBLIC_APP = new Set(['shop-data.js', 'breeds.js', 'breed-info.js', 'breed-photos.js', 'faq.js', 'articles.js', 'brand.webp', 'favicon.ico', 'icon-192.png', 'icon-180.png']);
const ADMIN_APP = new Set([...PUBLIC_APP, 'admin.js', 'traffic.js']);

const api = async (req, res, p) => {
  const write = !['GET', 'HEAD'].includes(req.method);
  if (p === '/api/health') return reply(res, 200, 'ok');
  if (p === '/api/logout') return reply(res, 303, '', { Location: '/admin/', 'Set-Cookie': cookie('', 0) });
  // Other websites cannot add this header, so they cannot make a signed-in browser act.
  if (write && req.headers['x-bb'] !== '1') return json(res, 403, { error: 'forbidden' });
  if (p === '/api/login' && req.method === 'POST') {
    if (tooMany('login:' + ip(req), 8, 9e5) || tooMany('login', 60, 9e5)) return json(res, 429, { error: 'wait' });
    const { password } = JSON.parse((await bodyOf(req, 5000)).toString() || '{}');
    if (!PASSWORD || typeof password !== 'string' || !same(password, PASSWORD)) return json(res, 401, { error: 'wrong' });
    const exp = String(Date.now() + 12096e5);
    return reply(res, 204, '', { 'Set-Cookie': cookie(`${exp}.${sign(exp)}`, 1209600) });
  }
  if (p === '/api/request' && req.method === 'POST') {
    if (tooMany('req:' + ip(req), 10, 36e5) || tooMany('req', 300, 36e5) || db.inbox.size > 5000) return json(res, 429, { error: 'wait' });
    const { subject, text } = JSON.parse((await bodyOf(req, 40000)).toString() || '{}');
    if (typeof subject !== 'string' || typeof text !== 'string' || !subject.trim() || !text.trim() || text.length > 10000) return json(res, 400, { error: 'invalid' });
    const s = subject.replace(/\s+/g, ' ').trim().slice(0, 150);
    db.inbox.set('m' + Date.now().toString(36) + crypto.randomBytes(3).toString('hex'), { subject: s, text, at: new Date().toISOString() });
    persist('inbox'); notify(s, text);
    return json(res, 201, { ok: true });
  }
  if (!signedIn(req)) return json(res, 401, { error: 'signin' });
  const m = p.match(/^\/api\/db\/([a-z]+)(?:\/([\w-]+))?$/);
  if (m && COLLECTIONS.has(m[1]) && (!m[2] || ID.test(m[2]))) {
    const [, c, id] = m;
    if (!id && req.method === 'GET') return json(res, 200, Object.fromEntries(db[c]));
    if (id && req.method === 'PUT') {
      const d = JSON.parse((await bodyOf(req, 1e6)).toString());
      if (!d || typeof d !== 'object' || Array.isArray(d)) return json(res, 400, { error: 'invalid' });
      db[c].set(id, d); persist(c); return json(res, 200, { ok: true });
    }
    if (id && req.method === 'DELETE') { db[c].delete(id); persist(c); return json(res, 200, { ok: true }); }
  }
  if (p === '/api/assets' && req.method === 'POST') {
    const b = await bodyOf(req, 15e6), t = imageType(b);
    if (!t) return json(res, 400, { error: 'Use a JPG, PNG or WebP picture.' });
    const id = crypto.randomBytes(12).toString('hex') + '.' + t;
    writeSafe(path.join(DATA, 'blobs', id), b); return json(res, 201, { id });
  }
  if (p === '/api/publish' && req.method === 'POST') return json(res, 200, { files: publish(await bodyOf(req, 3e8)) });
  return json(res, 404, { error: 'not found' });
};

const page = (req, res, p) => {
  if (!['GET', 'HEAD'].includes(req.method)) return reply(res, 405);
  const hidden = { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' };
  if (p === '/admin') return reply(res, 301, '', { Location: '/admin/' });
  if (p.startsWith('/admin/')) {
    const f = p.slice(7);
    if (!signedIn(req)) return f ? reply(res, 401) : file(req, res, path.join(here, 'login.html'), hidden);
    if (!f) return reply(res, 200, inHead(appIndex(), '<script src="shim.js"></script>'), { ...hidden, 'Content-Type': TYPES.html });
    if (f === 'shim.js') return file(req, res, path.join(here, 'shim.js'), hidden);
    if (f === 'site-template.txt') return reply(res, 200, appIndex(), { ...hidden, 'Content-Type': TYPES.txt });
    if ((ADMIN_APP.has(f) || PHOTO.test(f)) && fs.existsSync(path.join(APP, f))) return file(req, res, path.join(APP, f), hidden);
    return reply(res, 404);
  }
  if (p.startsWith('/_blob/')) {
    const f = p.slice(7);
    if (signedIn(req) && /^[a-f0-9]{24}\.(png|jpg|webp)$/.test(f) && file(req, res, path.join(DATA, 'blobs', f), { 'Cache-Control': 'private, max-age=86400' })) return;
    return reply(res, 404);
  }
  if (!live) {
    // Before the owner's first "Update public site": the starter site with its samples, kept out of Google.
    if (p === '/' || p === '/index.html') return reply(res, 200, inHead(appIndex().replace(/<meta name="claude:search"[^>]*>\n?/, ''), '<script>window.BB_SEND=1</script>'), { ...hidden, 'Content-Type': TYPES.html });
    if (p === '/robots.txt') return reply(res, 200, 'User-agent: *\nDisallow: /\n', { 'Content-Type': TYPES.txt });
    if ((PUBLIC_APP.has(p.slice(1)) || PHOTO.test(p.slice(1))) && file(req, res, path.join(APP, p.slice(1)))) return;
    return reply(res, 404, 'Not found', { 'Content-Type': TYPES.txt });
  }
  const dir = path.join(DATA, 'sites', live), f = p.endsWith('/') ? p + 'index.html' : p;
  if (/^\/(?:[\w-]+\/)?[\w-][\w.-]*$/.test(f) && file(req, res, path.join(dir, f), /^\/img\//.test(f) ? { 'Cache-Control': 'public, max-age=3600' } : {})) return;
  if (!file(req, res, path.join(dir, '404.html'), {}, 404)) reply(res, 404, 'Not found', { 'Content-Type': TYPES.txt });
};

const server = http.createServer(async (req, res) => {
  try {
    let p; try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return reply(res, 400); }
    if (HOST && req.headers.host === 'www.' + HOST && p !== '/api/health') return reply(res, 301, '', { Location: SITE + req.url });
    if (p.startsWith('/api/')) await api(req, res, p); else page(req, res, p);
  } catch (e) {
    const code = e.code === 413 || e.code === 400 ? e.code : e instanceof SyntaxError ? 400 : 500;
    if (code === 500) console.error(e);
    if (!res.headersSent) reply(res, code, JSON.stringify({ error: code === 500 ? 'server' : e.message }), { 'Content-Type': 'application/json', ...(code === 413 ? { Connection: 'close' } : {}) }); else res.destroy();
  }
});
server.requestTimeout = 3e5;
server.listen(PORT, () => console.log(`Best Breeders is running on port ${PORT}${PASSWORD ? '' : '. ADMIN_PASSWORD is not set, so nobody can sign in'}`));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 5000).unref(); });
