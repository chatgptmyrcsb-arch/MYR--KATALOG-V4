/* Service worker: app buka terus dari simpanan (laju, boleh tanpa internet).
   Setiap kali katalog diterbitkan, GitHub tukar nama V di bawah. Browser nampak sw.js berubah,
   muat turun versi baru di belakang tabir, dan app muat semula sendiri bila selamat. */
const V='myr-v1';
const FONT='myr-font';
/* saiz setiap fail (bait, selepas nyahmampat): GitHub isi sendiri setiap kali katalog diterbitkan. Kalau null, app tunjuk bilangan fail sahaja */
const SAIZ=null;
const SHELL=['./','index.html','styles.css','data.js','draw.js','app.js','lib/material.js','lib/mat3d.js','lib/tema.js','lib/kad3d.js','lib/baru.js','lib/ukir.js','lib/cara.js','lib/mtv.js','lib/logo.js','lib/logo-kerja.js','lib/musim.js','lib/review.js','lib/kilang.js','lib/qrcode.js','lib/gerak.js','lib/muat.js','lib/tetapan.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{
 /* cache:'reload' supaya tak ambil salinan lama dari cache browser. Kemajuan sebenar dihantar ke app (lib/muat.js).
    Kalau satu fail gagal, pemasangan dibatalkan: versi lama yang lengkap terus dipakai, tiada fail bercampur. */
 const N=SHELL.length,S=SAIZ&&SHELL.every(u=>SAIZ[u]>0)?SHELL.reduce((a,u)=>a+SAIZ[u],0):0,dp={};let n=0,akhir=0;
 const hantar=async(st,paksa)=>{const t=Date.now();if(!paksa&&t-akhir<150)return;akhir=t;const d=Math.min(S,Object.values(dp).reduce((a,b)=>a+b,0)),m={t:'kini',st,d,s:S,n,N};
  for(const c of await self.clients.matchAll({includeUncontrolled:true,type:'window'}))c.postMessage(m)};
 const satu=async(c,u)=>{const r=await fetch(new Request(bust(u),{cache:'reload'}));if(!r.ok)throw new Error(u+' '+r.status);
  let b;if(r.body&&r.body.getReader){const rd=r.body.getReader(),L=[];dp[u]=0;for(;;){const x=await rd.read();if(x.done)break;L.push(x.value);dp[u]+=x.value.length;hantar('muat')}b=new Blob(L)}else b=await r.blob();
  await c.put(u,new Response(b,{headers:{'content-type':r.headers.get('content-type')||'application/octet-stream'}}));n++;hantar('muat')};
 e.waitUntil((async()=>{await hantar('muat',1);const c=await caches.open(V);
  const h=await Promise.allSettled(SHELL.map(u=>satu(c,u).catch(()=>new Promise(k=>setTimeout(k,2000)).then(()=>satu(c,u)))));
  const x=h.find(r=>r.status==='rejected');if(x){await hantar('gagal',1);await caches.delete(V);throw x.reason}
  await hantar('siap',1);await self.skipWaiting()})());
});
self.addEventListener('activate',e=>{
 /* buang simpanan versi lama; gambar dari simpanan lama dipindah ke 'myr-img' supaya tak perlu muat turun semula */
 e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==FONT&&x!=='myr-img'&&x!=='myr-lib'&&x!=='myr-lagu').map(async x=>{
  if(x.endsWith('-img')){try{const o=await caches.open(x),n=await caches.open('myr-img');for(const q of await o.keys()){const h=await o.match(q);if(h)await n.put(q,h)}}catch(er){}}
  return caches.delete(x)}))).then(()=>self.clients.claim()));
});
/* alamat unik setiap versi: CDN GitHub terpaksa beri fail terbaru, jadi semua fail sepadan */
const bust=u=>u+(u.includes('?')?'&':'?')+'v='+encodeURIComponent(V);
const put=(name,r,res)=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(name).then(c=>c.put(r,cp)).catch(()=>{})}return res};
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.pathname.endsWith('/version.txt')||u.pathname.endsWith('/musim.json')||u.pathname.endsWith('/sw.js'))return;
 /* lagu / video besar (cth lagu.mp3 70 MB): jangan lalu simpanan app. Browser main terus sambil muat turun
    (boleh main dalam beberapa saat), dan cache biasa browser simpan fail tu supaya tak download semula setiap kali */
 if(r.headers.has('range')||/\.(mp3|m4a|aac|ogg|wav|mp4|webm)$/i.test(u.pathname))return;
 /* gambar Google Drive: simpan selamanya, guna simpanan dulu */
 if(u.hostname==='drive.google.com'&&u.pathname.startsWith('/thumbnail')){
  e.respondWith(caches.open('myr-img').then(c=>c.match(r).then(h=>h||fetch(r).then(res=>put('myr-img',r,res)))));return}
 /* fon: jarang berubah, guna simpanan dulu */
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(caches.open(FONT).then(c=>c.match(r).then(h=>h||fetch(r).then(res=>put(FONT,r,res)))));return}
 /* fail 3D (three.js, 600KB): jarang berubah, simpan berasingan supaya tak dimuat turun semula setiap versi baru */
 if(u.origin===location.origin&&/\/lib\/three\.min\.js$/.test(u.pathname)){
  e.respondWith(caches.open('myr-lib').then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
 if(u.origin!==location.origin)return;
 /* halaman utama (termasuk ?view=… dan pautan sambung): sentiasa index.html dari simpanan */
 if(r.mode==='navigate'){
  e.respondWith(caches.open(V).then(c=>c.match('index.html').then(h=>h||fetch(r).then(res=>{if(res.ok&&!u.search)c.put('index.html',res.clone());return res}))).catch(()=>caches.match('index.html')));return}
 /* fail app: simpanan dulu (versi ni), kalau tiada ambil dari internet dan simpan */
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||fetch(bust(u.pathname+u.search),{cache:'reload'}).catch(()=>fetch(r)).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));
});
