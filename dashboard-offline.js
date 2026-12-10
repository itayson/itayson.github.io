/* Offline cache for the dashboard only. No payload or host resources are cached. */
"use strict";
var CACHE="tayson-dashboard-shell-v1";
function isDashboardRequest(request, origin){return request.method==="GET"&&request.mode==="navigate"&&(request.url===origin+"/"||request.url===origin+"/index.html");}
self.addEventListener("install",function(e){
 e.waitUntil(caches.open(CACHE).then(function(cache){return cache.add(new Request("/index.html",{cache:"reload"}));}));
});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(key){return key.indexOf("tayson-dashboard-shell-")===0&&key!==CACHE;}).map(function(key){return caches.delete(key);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
 if(!isDashboardRequest(e.request,self.location.origin))return;
 e.respondWith(fetch(e.request).then(function(response){
  if(!response.ok||response.redirected||!/^text\/html/i.test(response.headers.get("content-type")||""))return response;
  var copy=response.clone();
  return caches.open(CACHE).then(function(cache){return cache.put("/index.html",copy);}).catch(function(){}).then(function(){return response;});
 }).catch(function(){return caches.open(CACHE).then(function(cache){return cache.match("/index.html");}).then(function(response){return response||new Response("Painel offline indisponível.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});});}));
});
