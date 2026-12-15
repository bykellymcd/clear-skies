const C='clear-skies-v1',FILES=['./','index.html','taxi.mp4','takeoff.mp4','landing.mp4'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>e.respondWith((async()=>{const url=new URL(e.request.url);if(url.origin!==location.origin)return fetch(e.request);
const hit=await caches.match(url.pathname.endsWith('/')?'index.html':e.request,{ignoreSearch:true});const range=e.request.headers.get('range');
if(!range){try{return await fetch(e.request)}catch(err){return hit||Response.error()}}
if(!hit)return fetch(e.request);const buf=await hit.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(range),a=+m[1],b=m[2]?+m[2]:buf.byteLength-1;
return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':`bytes ${a}-${b}/${buf.byteLength}`,'Content-Length':String(b-a+1)}})})()));
