/* Service worker: app boleh buka tanpa internet, gambar disimpan bila dah pernah dibuka. */
const V='myr-v1';
const SHELL=['./','index.html','styles.css','data.js','draw.js','app.js','lib/material.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','lib/qrcode.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==V+'-img').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.pathname.endsWith('/version.txt'))return;
 /* gambar Google Drive: ambil dari simpanan dulu, supaya boleh tengok tanpa internet */
 if(u.hostname==='drive.google.com'&&u.pathname.startsWith('/thumbnail')){e.respondWith(caches.open(V+'-img').then(c=>c.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));return}
 /* sambungan Google (settings, senarai gambar): sentiasa dari internet */
 if(u.hostname.endsWith('google.com')||u.hostname.endsWith('googleusercontent.com'))return;
 /* fail lain: cuba internet dulu (tanpa cache browser) supaya sentiasa terkini */
 e.respondWith((u.origin===location.origin?fetch(r,{cache:'no-cache'}):fetch(r)).then(res=>{if(res.ok&&(u.origin===location.origin||u.hostname.includes('fonts.')))caches.open(V).then(c=>c.put(r,res.clone()));return res}).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));
});
