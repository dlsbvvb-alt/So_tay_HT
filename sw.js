const CACHE='sotay-v21';
const FILES=['./','./index.html','./style.css?v=21','./app.js?v=21','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('sotay-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const response=await fetch(r,{cache:'no-cache'});if(response.ok)await c.put(r,response.clone());return response}catch(err){return await c.match(r)||(r.mode==='navigate'?await c.match('./index.html'):undefined)||Response.error()}})())});
