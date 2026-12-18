/* BACKROOMS: NOCLIP — service worker (PWA offline) */
var CNAME='br-pages-v76';
var ASSETS=['./','./backrooms.html','./backrooms_icon.svg','./backrooms_icon_512.png','./backrooms_manifest.webmanifest'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CNAME).then(function(c){return c.addAll(ASSETS);}));self.skipWaiting();});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CNAME;}).map(function(k){return caches.delete(k);}));}));self.clients.claim();});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    return fetch(e.request).then(function(res){
      var cp=res.clone();caches.open(CNAME).then(function(c){c.put(e.request,cp);});return res;
    }).catch(function(){return caches.match('./backrooms.html');});
  }));});
