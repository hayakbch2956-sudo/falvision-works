const CACHE='falvision-v11-10';
const assets=['./','./index.html','./manifest.json','./icon.png','./icon.png?v=116','./opening.jpg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(assets.map(x=>new Request(new URL(x,self.registration.scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();await Promise.all((await caches.keys()).filter(k=>/^falvision-v[\d-]+$/.test(k)&&k!==CACHE).map(k=>caches.delete(k)))})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;if(r.mode==='navigate'){e.respondWith((async()=>{try{const res=await fetch(r,{cache:'no-store'});if(res.ok)return res}catch{}return (await caches.open(CACHE)).match('./index.html')})());return}e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(r)||fetch(r)})())});
