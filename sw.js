// doctex 離線快取：網站本身先用快取、背景更新；CDN 套件與字型快取後可離線使用
const V='doctex-91dfca33';
const SHELL=['./','index.html','assets/doctex.css','assets/doctex.js','assets/mathml2omml.js','assets/logo-32.png','assets/logo-64.png','assets/logo-180.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith('doctex-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const CDN=/^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const same=u.origin===location.origin,cdn=CDN.test(r.url);if(!same&&!cdn)return;
  if(same&&/\/tex\//.test(u.pathname))return; // 排版引擎自己管理快取
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:same});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>hit);
    return hit||net;
  }));
});
