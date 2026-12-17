const CACHE = 'zana-global-v2';
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k!==CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var url = e.request.url;
  if(url.indexOf('supabase')!==-1 || url.indexOf('open.er-api')!==-1 || e.request.method!=='GET'){ return; }
  e.respondWith(fetch(e.request).catch(function(){ return caches.match('./index.html'); }));
});
