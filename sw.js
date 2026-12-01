const C='lew-v3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=r.url;const same=u.startsWith(self.location.origin),lib=/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(u);if(!same&&!lib)return;
 e.respondWith(caches.match(r,{ignoreSearch:same}).then(m=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl))}return res}).catch(()=>m);return m||net}))});
