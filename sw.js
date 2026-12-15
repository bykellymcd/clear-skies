const C='clear-skies-v2',FILES=['./','index.html','taxi.mp4','takeoff.mp4','landing.mp4'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET'||e.request.headers.has('range'))return;
e.respondWith(fetch(e.request).catch(()=>caches.match(u.pathname.endsWith('/')?'index.html':e.request,{ignoreSearch:true})))});
