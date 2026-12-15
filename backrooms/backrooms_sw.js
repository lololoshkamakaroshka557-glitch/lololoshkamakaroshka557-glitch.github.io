/* BACKROOMS: NOCLIP — service worker (Pages, loader-сборка) */
var CNAME='br-pages-v65';
var ASSETS=['./','./index.html','./p01.b64','./p02.b64','./p03.b64','./p04.b64','./p05.b64','./p06.b64','./p07.b64','./p08.b64','./p09.b64','./p10.b64','./p11.b64','./p12.b64','./p13.b64','./p14.b64','./p15.b64','./p16.b64','./p17.b64','./p18.b64','./p19.b64','./p20.b64','./p21.b64','./p22.b64','./p23.b64','./p24.b64','./p25.b64','./p26.b64','./p27.b64','./p28.b64','./backrooms_icon.svg','./backrooms_manifest.webmanifest'];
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
