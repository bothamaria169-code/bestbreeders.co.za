/* Gives the admin tools their database, uploads and downloads from this server. */
(() => {
  const H = { 'X-BB': '1' }, listeners = new Map(), cache = {};
  if (!location.hash) history.replaceState(null, '', '#admin');
  const call = async (url, o = {}) => {
    let r; try { r = await fetch(url, { ...o, headers: { ...H, ...o.headers } }); } catch { throw { code: 'unavailable', message: 'No connection to the server.' }; }
    if (r.status === 401) { location.reload(); throw { code: 'revoked', message: 'Sign in again.' }; }
    if (!r.ok) throw { code: 'unavailable', message: (await r.json().catch(() => ({}))).error || 'The server could not do that.' };
    return r.json();
  };
  const copy = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x)), meta = { fromCache: false };
  const one = (c, id) => ({ id, exists: id in (cache[c] || {}), data: () => copy(cache[c]?.[id]), metadata: meta });
  const all = c => { const docs = Object.keys(cache[c]).sort().map(id => one(c, id)); return { docs, size: docs.length, empty: !docs.length, metadata: meta }; };
  const load = async (c, force) => {
    const next = await call('/api/db/' + c), changed = JSON.stringify(next) !== JSON.stringify(cache[c]);
    cache[c] = next; if (changed || force) for (const l of listeners.get(c) || []) l.ok(l.id ? one(c, l.id) : all(c));
  };
  const listen = (c, id, ok, bad) => {
    const l = { id, ok }; if (!listeners.has(c)) listeners.set(c, new Set()); listeners.get(c).add(l);
    (cache[c] ? Promise.resolve() : load(c)).then(() => { if (listeners.get(c).has(l)) ok(id ? one(c, id) : all(c)); }).catch(e => bad?.(e));
    return () => listeners.get(c).delete(l);
  };
  const doc = p => {
    const [c, id] = p.split('/'), url = `/api/db/${c}/${id}`, put = async d => { await call(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }); await load(c); };
    return { id, get: async () => { await load(c); return one(c, id); }, set: put, update: async d => { await load(c); if (!(id in cache[c])) throw { code: 'invalid_argument' }; await put({ ...cache[c][id], ...d }); }, delete: async () => { await call(url, { method: 'DELETE' }); await load(c); }, onSnapshot: (ok, bad) => listen(c, id, ok, bad) };
  };
  setInterval(() => { if (!document.hidden) for (const c of ['inbox', 'orders']) if (listeners.get(c)?.size) load(c).catch(() => {}); }, 20000);
  const caps = {
    db: { doc, collection: c => ({ onSnapshot: (ok, bad) => listen(c, '', ok, bad) }) },
    user: { canEdit: async () => true },
    assets: { upload: async b => { const { id } = await call('/api/assets', { method: 'POST', body: b }); return { id, url: '/_blob/' + id }; } },
    downloads: { save: async ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data])); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return { status: 'saved' }; } },
  };
  window.BB_SERVER = true; window.claude = { use: async n => caps[n] || null };
})();
