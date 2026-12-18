const CACHE='cuentos-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./stories/stories.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin){return;}
  e.respondWith(
    caches.match(e.request).then(hit=>{
      if(hit){ // refresh stories.json in background
        if(u.pathname.endsWith('stories.json')){fetch(e.request).then(r=>{if(r.ok)caches.open(CACHE).then(c=>c.put(e.request,r.clone()));}).catch(()=>{});}
        return hit;
      }
      return fetch(e.request).then(r=>{
        if(r.ok&&(e.request.method==='GET')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}
        return r;
      }).catch(()=>hit);
    })
  );
});
