// Keeps a copy of the app on the device so it opens without a connection.
const C='squad-lite-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('./')).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  const net=fetch('./',{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected)await(await caches.open(C)).put('./',r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match('./').then(hit=>hit||net));
});
