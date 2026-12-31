const cacheName='englishmaster-v4';
const paths=['./','./index.html','./app2.css','./app2.js','./tap.js','./runtime-config.json','./manifest.webmanifest','./englishmaster-192.png','./englishmaster-512.png','./vocabulary.json','./reading.json'];
const root=new URL(self.registration.scope);
const urls=new Set(paths.map(p=>new URL(p,root).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll([...urls])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('englishmaster-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==root.origin)return;if(!urls.has(u.href)&&!(r.mode==='navigate'&&u.pathname===root.pathname))return;e.respondWith(fetch(r).then(async x=>{if(x.ok&&x.type==='basic'){const c=await caches.open(cacheName);await c.put(r,x.clone());}return x;}).catch(async()=>await caches.match(r)||(r.mode==='navigate'?await caches.match(root.href):null)||Response.error()));});
