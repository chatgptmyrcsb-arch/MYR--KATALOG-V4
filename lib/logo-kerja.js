/* Logo MYR hidup untuk TV, dilukis dalam Web Worker (pekerja sendiri) supaya kad karusel tak perlu tunggu logo siap dilukis.
   Lukisan sama macam di phone dan PC: guna lib/cara.js, lib/mtv.js dan lib/logo.js yang sama, tiada salinan kedua.
   lib/baru.js (mulaKerja) hantar canvas, saiz dan tetapan ke sini. Kalau fail ini gagal, app guna cara lama. */
(()=>{
const W=self;let sibuk=true,garis=false,cv=null,ukur=()=>{};
/* perkara yang ada dalam halaman tapi tiada dalam worker */
W.window=W;
if(!W.requestAnimationFrame){W.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16);W.cancelAnimationFrame=id=>clearTimeout(id)}
const fon={status:'loading'};
W.document={hidden:false,fonts:fon,createElement:()=>new OffscreenCanvas(8,8)};
W.matchMedia=()=>({matches:false});
W.ResizeObserver=class{constructor(f){ukur=f}observe(){}disconnect(){}};

/* fon Inter untuk tulisan bawah logo. Alamat lain daripada index.html supaya simpanan sw.js tak bercampur.
   Gagal atau tiada internet: guna fon biasa */
async function muatFon(){
 try{
  const css=await (await fetch('https://fonts.googleapis.com/css2?family=Inter:wght@500;800&display=swap')).text();
  const blok=css.split('@font-face').filter(b=>/U\+0000-00FF/i.test(b));
  await Promise.all(blok.map(async b=>{
   const u=/url\(([^)]+)\)/.exec(b),w=/font-weight:\s*([\d ]+)/.exec(b);if(!u)return;
   const f=new FontFace('Inter',`url(${u[1]})`,{weight:w?w[1].trim():'500'});await f.load();W.fonts.add(f)}));
 }catch(e){}
 fon.status='loaded'}

W.onmessage=e=>{const d=e.data;
 if(d.dpr)W.devicePixelRatio=d.dpr;
 if('garis' in d)garis=d.garis;
 if('sibuk' in d)sibuk=d.sibuk;
 if(d.tetapan)MYRLogo.tetap(d.tetapan);
 if(d.cv){cv=d.cv;cv.clientWidth=d.w;cv.isConnected=true;MYRLogo.pasang(cv,{sibuk:()=>sibuk,garis:()=>garis})}
 else if(d.w&&cv){cv.clientWidth=d.w;ukur()}};

if(!new OffscreenCanvas(8,8).getContext('2d'))throw new Error('tiada canvas 2d');
importScripts('cara.js','mtv.js','logo.js');
muatFon();
/* jadual tarikh musim diperlukan oleh lib/musim.js di halaman */
W.postMessage({siap:1,KAL:W.KAL});
})();
