/* BACKROOMS: NOCLIP — service worker (Pages, loader-сборка) */
var CNAME='br-pages-v61';
var ASSETS=['./','./index.html','./p1.b64','./p2.b64','./p3.b64','./p4.b64','./p5.b64','./p6.b64','./p7.b64','./p8.b64','./p9.b64','./p10.b64','./p11.b64','./p12.b64','./p13.b64','./backrooms_icon.svg','./backrooms_manifest.webmanifest'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CNAME).then(function(c){return c.addAll(ASSETS);}));self.skipWaiting();});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CNAME;}).map(function(k){return caches.delete(k);}));}));self.clients.claim();});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    return fetch(e.request).then(function(res){
      if(!res.ok&&e.request.mode==='navigate'){return caches.match('./');}
      return res;
    }).catch(function(){return caches.match('./');});
  }));});
