const PREFIX = 'organizador-lite:' + self.registration.scope + ':';
const CACHE = PREFIX + '0.3.0';
const base = new URL(self.registration.scope);
const shell = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(x=>new URL(x,base).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(shell.map(x=>new Request(x,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==base.origin)return;if(req.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===new URL('index.html',base).pathname)){event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(shell[0]))||fetch(req)));return}if(shell.includes(u.href)){event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(req))||fetch(req)))}});
