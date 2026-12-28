const NAME='je-handbook-v10',ROOT=self.registration.scope
const files=['./','index.html','manifest.webmanifest','apple-touch-icon.png'].map(x=>new URL(x,ROOT).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(files.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('je-handbook-v1'),caches.delete('je-handbook-v2'),caches.delete('je-handbook-v3'),caches.delete('je-handbook-v4'),caches.delete('je-handbook-v5'),caches.delete('je-handbook-v6'),caches.delete('je-handbook-v7'),caches.delete('je-handbook-v8'),caches.delete('je-handbook-v9')])))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.includes(e.request.url))return
 const opened=caches.open(NAME),fresh=fetch(e.request,{cache:"no-cache"})
 e.waitUntil(fresh.then(async r=>{if(r.ok&&!r.redirected)await (await opened).put(e.request,r.clone())}).catch(()=>{}))
 e.respondWith(opened.then(async c=>(await c.match(e.request))||fresh))
})
