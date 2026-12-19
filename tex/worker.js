/* doctex in-browser XeLaTeX worker
   Engine: BusyTeX (TeX Live 2026, WebAssembly) — https://github.com/busytex/busytex , TeXlyre build
   TeX files are kept in gzip packs (tl/*.dat) and handed to kpathsea on demand. */
'use strict';
const BASE = self.location.href.replace(/[^/]*$/, '');
importScripts(BASE + 'fflate.js', BASE + 'busytex_pipeline.js');

const CACHE = 'dtx-engine-1';
const EXT = { 41: ['.tec'], 26: ['.tex'], 47: ['.otf'], 36: ['.ttf', '.ttc'], 32: ['.pfb', '.pfa'], 3: ['.tfm'], 33: ['.vf'], 44: ['.enc'], 11: ['.map'], 4: ['.afm'], 51: ['.lua'], 45: [], 39: [] };
const TL = { idx: null, ver: '', gz: new Map(), raw: new Map(), fresh: new Set(), hits: 0, bytes: 0 };
let P = null, ready = null, cache = null;
const say = (o) => postMessage(o);

async function openCache() { try { cache = await caches.open(CACHE) } catch (e) { cache = null } }
async function getBytes(url, label, size) {
  if (cache) { try { const r = await cache.match(url); if (r) return new Uint8Array(await r.arrayBuffer()) } catch (e) { } }
  const r = await fetch(url); if (!r.ok) throw new Error('下載失敗 ' + r.status + '：' + url.split('/').pop());
  const total = +r.headers.get('content-length') || size || 0; const rd = r.body.getReader(); const parts = []; let got = 0;
  for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; say({ dl: label, got, total }) }
  const u = new Uint8Array(got); let o = 0; for (const p of parts) { u.set(p, o); o += p.length }
  if (cache) { try { await cache.put(url, new Response(u)) } catch (e) { } }
  return u;
}
const gunzip = (u) => (u[0] === 0x1f && u[1] === 0x8b) ? fflate.gunzipSync(u) : u;

function packURL(i) { return BASE + 'tl/' + TL.idx.packs[i][0] + '?v=' + TL.ver }
function packSync(i) {
  let raw = TL.raw.get(i); if (raw) return raw;
  let gz = TL.gz.get(i);
  if (!gz) {
    const x = new XMLHttpRequest0(); x.open('GET', packURL(i), false); x.responseType = 'arraybuffer'; x.send();
    if (x.status !== 200) return null;
    gz = new Uint8Array(x.response); TL.fresh.add(i); TL.bytes += gz.length;
  }
  raw = gunzip(gz); TL.raw.set(i, raw); TL.gz.delete(i); return raw;
}
function lookup(fmt, name) {
  const f = TL.idx.f; if (f[name]) return [f[name], ''];
  for (const e of (EXT[fmt] || [])) if (f[name + e]) return [f[name + e], e];
  return null;
}
/* kpathsea asks for files with a synchronous XHR to TEXLIVE_REMOTE_ENDPOINT (dtx:/<format>/<name>) */
const XMLHttpRequest0 = self.XMLHttpRequest;
class DTXHR {
  constructor() { this.status = 0; this.response = null; this.ext = ''; this.real = null; this.responseType = '' }
  open(m, url, async) { if (String(url).startsWith('dtx:/')) { this.url = String(url) } else { this.real = new XMLHttpRequest0(); this.real.open(m, url, async) } }
  send(b) {
    if (this.real) { this.real.responseType = this.responseType; this.real.send(b); this.status = this.real.status; this.response = this.real.response; return }
    const m = this.url.match(/^dtx:\/(\d+)\/(.*)$/); if (!m) { this.status = 404; return }
    const fmt = +m[1], name = decodeURIComponent(m[2]); const hit = lookup(fmt, name);
    if (!hit) { this.status = 404; return }
    const [[pi, off, len], ext] = hit; const raw = packSync(pi); if (!raw) { this.status = 404; return }
    this.response = raw.slice(off, off + len).buffer; this.ext = ext; this.status = 200; TL.hits++; if (TL.names) TL.names.add(pi + ':' + name + ext);
  }
  getResponseHeader(h) { if (this.real) return this.real.getResponseHeader(h); return /x-kpse-ext/i.test(h) ? this.ext : null }
  set timeout(v) { if (this.real) this.real.timeout = v } get timeout() { return 0 }
}
self.XMLHttpRequest = DTXHR;

async function init() {
  await openCache();
  say({ phase: 'index' });
  const IXU = BASE + 'tl/index.dat';
  let ixb = null;
  try { const r = await fetch(IXU, { cache: 'no-cache' }); if (r.ok) { ixb = new Uint8Array(await r.arrayBuffer()); if (cache) try { await cache.put(IXU, new Response(ixb)) } catch (e) { } } } catch (e) { }
  if (!ixb && cache) { const r = await cache.match(IXU); if (r) ixb = new Uint8Array(await r.arrayBuffer()) }
  if (!ixb) throw new Error('連不上排版引擎的檔案，請確認網路後再試');
  const ix = JSON.parse(new TextDecoder().decode(gunzip(ixb)));
  TL.idx = ix; TL.ver = ix.v;
  if (cache) {
    try {
      for (const req of await cache.keys()) {
        const u = req.url; if (/tl\/index\.dat$/.test(u)) continue;
        const k = u.match(/(busytex\.wasm|core)\.dat\?v=(\w+)/); if (k) { if (k[2] !== (k[1] === 'core' ? ix.core : ix.wasm)) await cache.delete(req); continue }
        const m = u.match(/tl\/p(\d+)\.dat\?v=(\w+)/); if (!m) continue;
        if (m[2] !== TL.ver) { await cache.delete(req); continue }
        const r = await cache.match(req); if (r) TL.gz.set(+m[1], new Uint8Array(await r.arrayBuffer()));
      }
    } catch (e) { }
  }
  say({ phase: 'engine' });
  const [wz, core] = await Promise.all([
    getBytes(BASE + 'busytex.wasm.dat?v=' + ix.wasm, '排版引擎', ix.wasmSize),
    getBytes(BASE + 'core.dat?v=' + ix.core, '基本檔案', ix.coreSize),
  ]);
  if (!TL.gz.has(0) && !TL.raw.has(0)) { const b = await getBytes(packURL(0), '常用套件', ix.packs[0][2]); TL.gz.set(0, b) }
  self.DT_CORE = gunzip(core);
  const wasmURL = URL.createObjectURL(new Blob([gunzip(wz)], { type: 'application/wasm' }));
  say({ phase: 'start' });
  await new Promise((res, rej) => {
    P = new BusytexPipeline(BASE + 'busytex.js', wasmURL, [BASE + 'core.js'], [BASE + 'core.js'], [], (m) => say({ status: m }), () => res(), true, BusytexPipeline.ScriptLoaderWorker);
    P.Module.catch(rej);
  });
  self.DT_CORE = null;
}

async function persistFresh() {
  if (!cache || !TL.fresh.size) return;
  for (const i of [...TL.fresh]) {
    try { const x = await fetch(packURL(i)); if (x.ok) await cache.put(packURL(i), x) } catch (e) { }
    TL.fresh.delete(i);
  }
}

onmessage = async ({ data }) => {
  try {
    if (data.init) { if (!ready) ready = init(); await ready; say({ ready: true }); return }
    if (data.compile) {
      if (!ready) ready = init(); await ready;
      say({ phase: 'compile' }); TL.hits = 0; TL.names = data.debug ? new Set() : null;
      const files = data.files.map((f) => ({ path: f.path, contents: f.text != null ? f.text : new Uint8Array(f.data) }));
      const r = await P.compile(files, data.main, false, false, false, true, 'silent', 'xetex_bibtex8_dvipdfmx', [BASE + 'core.js'], 'dtx:/', false);
      const pdf = r.pdf && r.pdf.length ? r.pdf : null;
      postMessage({ done: true, id: data.id, pdf, log: r.log, exit_code: r.exit_code, fetched: TL.bytes, names: TL.names ? [...TL.names] : null }, pdf ? [pdf.buffer] : []);
      persistFresh();
    }
  } catch (e) { ready = null; P = null; say({ done: true, id: data && data.id, error: String((e && e.message) || e) }) }
};
