const CACHE='game-assets-workshop-launcher-W02';
const HOME=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.add(new Request(HOME,{cache:'reload'}));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
 const root=new URL(self.registration.scope);
 if(url.pathname===root.pathname+'release.json'){event.respondWith(fetch(event.request,{cache:'no-store'}));return;}
 if(event.request.mode!=='navigate'||![root.pathname,root.pathname+'index.html'].includes(url.pathname))return;
 event.respondWith((async()=>{try{const response=await fetch(event.request,{cache:'no-store'});if(response.ok)return response;throw Error('Unavailable');}catch(e){return (await caches.open(CACHE)).match(HOME)||Response.error();}})());
});
