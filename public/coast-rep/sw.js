const cacheName='coast-rep-offline-1';const base=new URL('./',self.location.href).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll([base,'./index.html','./manifest.webmanifest','./icon.svg'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||!event.request.url.startsWith(base))return;
event.respondWith(fetch(event.request).then(async r=>{if(r.ok){const c=await caches.open(cacheName);await c.put(event.request,r.clone())}return r}).catch(async()=>await caches.match(event.request)||(event.request.mode==='navigate'?await caches.match(base):null)||Response.error()))});