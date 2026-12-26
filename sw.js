self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('player').then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open('player').then(c=>c.put('./',copy))}return r}).catch(()=>caches.match('./')))});
