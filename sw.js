const C='hovshot-v23';
const CORE=['./','assets/h.css?v=9','assets/h.css?v=10','assets/h.js?v=9','assets/icon-192.png','quiz/','quiz/questions.json?v=14','all/'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||/\.(pdf|pptx)$/.test(u.pathname))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:false}).then(r=>r||caches.match(e.request,{ignoreSearch:true}))));
});
