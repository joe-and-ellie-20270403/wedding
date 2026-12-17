const NAME='je-handbook-v1',ROOT=self.registration.scope
const files=['./','index.html','manifest.webmanifest','apple-touch-icon.png'].map(x=>new URL(x,ROOT).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.includes(e.request.url))return
 const opened=caches.open(NAME),fresh=fetch(e.request)
 e.waitUntil(fresh.then(async r=>{if(r.ok&&!r.redirected)await (await opened).put(e.request,r.clone())}).catch(()=>{}))
 e.respondWith(opened.then(async c=>(await c.match(e.request))||fresh))
})