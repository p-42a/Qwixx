const CACHE="qwixx-v101";
const FILES=["./","config.js","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","icon-maskable-512.png"];
const LIB="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/dist/umd/supabase.js";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).then(()=>c.add(new Request(LIB,{mode:"cors",credentials:"omit"})).catch(()=>{}))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 // Nur eigene App-Dateien und die Supabase-Bibliothek speichern, alles andere (z. B. Raumdaten) direkt aus dem Netz
 if(u.origin!==self.location.origin&&r.url!==LIB)return;
 e.respondWith(caches.match(r,{ignoreSearch:u.origin===self.location.origin}).then(hit=>hit||fetch(r).then(res=>{if(res.ok&&(res.type==="basic"||res.type==="cors")){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res}).catch(()=>r.mode==="navigate"?caches.match("index.html"):Response.error())))});
