const base=self.registration.scope, cacheName='sam-agenda-shell-31';
const assets=new Set(['','index.html','sam.webmanifest','sam-180.png','sam-192.png','sam-512.png'].map(p=>new URL(p,base).href));
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.searchParams.has('check'))return;
 url.search='';
 if(!assets.has(url.href))return;
 event.respondWith((async()=>{
  let response;
  try{response=await fetch(event.request,{cache:'no-store'})}
  catch(error){return (await (await caches.open(cacheName)).match(url.href))||Response.error()}
  if(response.ok&&!response.redirected){
   try{await (await caches.open(cacheName)).put(url.href,response.clone())}catch{}
  }
  return response
 })())
});
