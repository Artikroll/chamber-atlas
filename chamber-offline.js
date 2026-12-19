const KEY='chamber-atlas-mobile-v11',ROOT=new URL('./',self.location.href);
const entry=new URL('index.html',ROOT).href;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',ev=>{
 const req=ev.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 const path=u.pathname.slice(ROOT.pathname.length);
 if((path===''||path==='index.html')&&req.mode==='navigate'){
  ev.respondWith((async()=>{
   let existing=await caches.match(entry,{cacheName:KEY})||await caches.match(entry,{cacheName:'chamber-atlas-mobile-v10'});
   const remote=fetch(req).then(r=>r.ok?r:existing||r).catch(()=>existing||Response.error());
   return existing&&!u.searchParams.has('v')?Promise.race([remote,new Promise(k=>setTimeout(()=>k(existing),1700))]):remote
  })());return;
 }
 if(/^[a-z]+-(?:plan-[a-f0-9]{8}\.png|[a-f0-9]{10}\.json)$/.test(path)){
 ev.respondWith(caches.match(u.href,{cacheName:KEY}).then(async r=>r||await caches.match(u.href,{cacheName:'chamber-atlas-mobile-v10'})||fetch(req)))
 }
});
