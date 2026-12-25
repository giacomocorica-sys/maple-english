const C="servus-v999999999999999999999999999999996";const F=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("servus")).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
const put=n=>{if(n&&n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));}return n;};
if(e.request.mode==="navigate"){e.respondWith(fetch(e.request,{cache:"no-store"}).then(put).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))));return;}
e.respondWith(caches.match(e.request).then(r=>{const f=fetch(e.request).then(put).catch(()=>r);return r||f;}));});
