/* Lawatan kilang 360° dalam app (tab terakhir dalam bar atas karusel).
   - Skrin 1 "Senarai": 8 bahagian kilang, latar 360° berpusing perlahan.
   - Skrin 2 "Berjalan": pandangan orang pertama. ◀ ▶ pusing, ▲ maju ke stesen seterusnya, ▼ undur,
     OK info, Back balik ke senarai. Panduan butang di bawah (butang ditekan menyala) + peta bulat.
   - Gambar 360° sebenar: letak fail 2:1 (equirectangular) dalam folder kilang/ sebagai 1.jpg … 8.jpg.
     Selagi fail belum ada, app guna gambar contoh yang dilukis sendiri (tertulis "Gambar contoh").
   - Kedudukan stesen di peta (x,y 0-100) dan arah mula (h) boleh diubah dalam senarai STN di bawah.
   - Link versi online (Settings → Lanjutan → "Link lawatan kilang 360°") jadi QR di TV dan butang "Versi online".
     Kosongkan link untuk sorok tab.
   Skrip ni dimuat SEBELUM app.js supaya kekunci remote ditangkap dulu bila halaman ni terbuka. */
(()=>{
const $=id=>document.getElementById(id);
const A=()=>window.MYRApp||{};
const CO=()=>(A().COMPANY)||{};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---- Stesen (ubah di sini). x,y = kedudukan di peta (0-100), h = arah kompas (darjah) bila mula masuk ---- */
const STN_K=[
 {n:'Gambaran keseluruhan',s:'Keseluruhan',d:'Pandangan atas kilang MYR Furniture. Kabinet anda dibuat di sini, dari papan mentah sampai siap dipasang.',air:1,c:'#3b4a63'},
 {n:'Pejabat admin',s:'Admin',d:'Tempahan, sebut harga dan jadual pemasangan diuruskan di sini.',x:20,y:78,h:0,c:'#4a5568'},
 {n:'Pejabat design',s:'Design',d:'Pereka sediakan lukisan dan 3D ikut ukuran rumah anda sebelum pengeluaran bermula.',x:20,y:52,h:45,c:'#41506b'},
 {n:'Potong & tekan',s:'Potong',d:'Papan dipotong ikut saiz tepat, kemudian lapisan permukaan ditekan.',x:42,y:28,h:90,c:'#6b4f3a'},
 {n:'Mortiser, tenoner & edging',s:'Edging',d:'Tepi papan dikemaskan (edging) dan sambungan disediakan supaya kabinet kukuh.',x:64,y:28,h:90,c:'#5f5a3c'},
 {n:'Sanding',s:'Sanding',d:'Permukaan dilicinkan sebelum masuk ke bilik sembur.',x:82,y:42,h:180,c:'#6a5b48'},
 {n:'Sembur & kemasan',s:'Sembur',d:'Cat dan lapisan kemasan disembur dalam bilik khas.',x:82,y:70,h:180,c:'#3e5c5a'},
 {n:'Pemasangan',s:'Pasang',d:'Komponen dipasang dan disemak (QC) sebelum dihantar ke rumah pelanggan.',x:56,y:74,h:270,c:'#5a4660'}];
/* ---- Showroom: 19 ruang (gambar dalam folder showroom/). Tiada peta sebab pelan belum ada. ---- */
const STN_S=[
 {n:'Luar bangunan',s:'Luar',d:'Showroom MYR Furniture dari luar. Mari masuk dan tengok sendiri hasil kerja kami.'},
 {n:'Pintu masuk',s:'Pintu masuk',d:'Ruang masuk showroom.'},
 {n:'Pintu masuk & display',s:'Display',d:'Display pertama sebaik masuk showroom.'},
 {n:'Display sampel material',s:'Sampel',d:'Sampel material, warna dan kemasan yang boleh dipilih untuk kabinet anda.'},
 {n:'Ruang santai & display',s:'Santai',d:'Ruang santai dengan kabinet display.'},
 {n:'Kabinet TV',s:'Kabinet TV',d:'Contoh kabinet TV built-in.'},
 {n:'Kabinet biru & TV',s:'Biru & TV',d:'Kabinet TV dengan kemasan biru.'},
 {n:'Display kabinet biru',s:'Kabinet biru',d:'Kabinet biru dari dekat: pintu, handle dan kemasan.'},
 {n:'Pintu arch kaca',s:'Arch kaca',d:'Pintu kaca berbentuk arch.'},
 {n:'Wall panel pink',s:'Panel pink',d:'Wall panel warna pink.'},
 {n:'Wardrobe & ruang meja',s:'Wardrobe',d:'Wardrobe built-in dan ruang meja kerja.'},
 {n:'Ruang santai & makan',s:'Santai & makan',d:'Ruang santai bersambung dengan ruang makan.'},
 {n:'Tall unit putih & wall panel',s:'Tall unit',d:'Tall unit putih dengan wall panel.'},
 {n:'Wall panel hijau & pink',s:'Panel hijau',d:'Gabungan wall panel hijau dan pink.'},
 {n:'Kabinet dapur & peti sejuk',s:'Dapur',d:'Kabinet dapur dengan ruang peti sejuk.'},
 {n:'Kabinet dapur & island',s:'Island',d:'Kabinet dapur dengan island di tengah.'},
 {n:'Dapur display & island',s:'Dapur display',d:'Dapur display dan island dari sudut lain.'},
 {n:'Dapur hob',s:'Hob',d:'Bahagian hob dapur.'},
 {n:'Tall unit oven',s:'Oven',d:'Tall unit dengan oven built-in.'}];
/* lawatan: k = kilang, s = showroom. u = link versi online (QR di TV), on = tab dipaparkan? */
const str=v=>String(v||'').trim();
const TOURS={
 k:{t:'Lawatan kilang 360°',tab:'Kilang 360°',tabS:'Kilang',sub:'LAWATAN KILANG',lab:'BAHAGIAN KILANG',dir:'kilang',stn:STN_K,map:0,u:()=>str(CO().vr),on:()=>!!str(CO().vr)},
 s:{t:'Showroom 360°',tab:'Showroom 360°',tabS:'Showroom',sub:'SHOWROOM MYR FURNITURE',lab:'RUANG SHOWROOM',dir:'showroom',stn:STN_S,map:0,u:()=>str(CO().vrShow),on:()=>CO().vrShowOff!==true}};
let TK='k',TR=TOURS.k,STN=TR.stn,N=STN.length;
const url=()=>TR.u();
/* arah mula: -90 = tengah gambar panorama; tambah s.y (darjah) dalam senarai untuk ubah ikut stesen */
const y0=i=>-90+(STN[i].y||0);
const FILE=i=>`${TR.dir}/${i+1}.jpg`,ENT={x:8,y:92};

let pushed=false,skip=0,last=null,mode='list',cur=0,foc=0,zone='cards',raf=0,lastT=0;
let yaw=0,tyaw=0,pitch=0,fov=75,tfov=75,busy=false,note=false,turnT=0;
let drag=null;const drag0=()=>!!drag;
let idleT=0,auto=false,autoT=0,prevT=0;
/* FPS: butang ditahan, laju pusing, masa input terakhir */
const HOLD={up:0,down:0,left:0,right:0},HREP={};let spin=0,spT=0,dirty=0,sig='',lastIn=0,sway=0,lastPD=0;
/* kepala vs badan: tekan sekali = toleh kepala, tekan lagi = badan ikut pusing */
let head=0,thead=0,TS=null;const HEADA=40,BODYA=50;
const seen=new Set();
/* 3D */
let VV=180,BGR=2,GEO={},gl=0,R=null,SC=null,CAM=null,MESH=null,MESH2=null,MV=null,roll=0,TX={},real={},maxTex=4096;

/* ---------- gambar contoh: dilukis ikut saiz (equirectangular 2:1) ---------- */
function paint(c,w,h,i){const x=c.getContext('2d'),s=STN[i],hz=h*.56;
 let g=x.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#2a2d34');g.addColorStop(1,'#6b6f78');x.fillStyle=g;x.fillRect(0,0,w,hz);
 g=x.createLinearGradient(0,hz,0,h);g.addColorStop(0,'#8a8177');g.addColorStop(1,'#3d3934');x.fillStyle=g;x.fillRect(0,hz,w,h-hz);
 x.strokeStyle='#ffffff14';x.lineWidth=Math.max(1,w/1024);
 for(let k=0;k<=16;k++){const px=k*w/16;x.beginPath();x.moveTo(px,0);x.lineTo(px,hz);x.stroke()} /* tiang & rasuk */
 for(let k=1;k<6;k++){const py=hz+(h-hz)*Math.pow(k/6,1.6);x.beginPath();x.moveTo(0,py);x.lineTo(w,py);x.stroke()} /* lantai */
 x.fillStyle='#fff8e0';for(let r=0;r<2;r++)for(let k=0;k<12;k++){x.globalAlpha=.55-r*.2;x.fillRect((k+.25+r*.5)*w/12,h*(.12+r*.1),w/40,h/120)}
 x.globalAlpha=1;
 /* mesin / meja dalam warna stesen */
 const rnd=(a=>()=>(a=(a*9301+49297)%233280)/233280)(i*97+13);
 for(let k=0;k<10;k++){const bw=w*(.03+rnd()*.05),bh=h*(.05+rnd()*.12),bx=rnd()*w;x.fillStyle=s.c||'#5a5f6a';x.fillRect(bx,hz-bh,bw,bh+h*.02);
  x.fillStyle='#ffffff22';x.fillRect(bx,hz-bh,bw,h/200)}
 /* tulisan di 4 arah */
 x.textAlign='center';x.textBaseline='middle';
 for(let k=0;k<4;k++){const cx=(k+.5)*w/4;x.fillStyle='#000000a0';x.fillRect(cx-w*.07,hz-h*.215,w*.14,h*.075);x.fillStyle='#e11d2a';x.fillRect(cx-w*.07,hz-h*.215,w*.14,h*.005);
  x.fillStyle='#fff';x.font=`700 ${Math.round(h*.026)}px Inter,system-ui,sans-serif`;x.fillText(s.n,cx,hz-h*.19);
  x.fillStyle='#ffffffc0';x.font=`500 ${Math.round(h*.013)}px Inter,system-ui,sans-serif`;x.fillText('GAMBAR CONTOH · 360° sebenar belum masuk',cx,hz-h*.158)}
 return c}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let thumbs={};
function thumb(i){return thumbs[i]||(thumbs[i]=paint(mk(320,160),320,160,i).toDataURL('image/jpeg',.8))}

/* gambar sebenar kalau ada, kalau tak ada guna contoh. Pulangkan kanvas (dikecilkan ikut had GPU). */
let pano={};const PG={};const MU=()=>window.MYRMuat;
function getPano(i){return pano[i]||(pano[i]=new Promise((ok,no)=>{const g=PG[i]={d:0,s:0,f:null},contoh=()=>{real[i]=0;const c=paint(mk(2048,1024),2048,1024,i);c.v=180;ok(c)};
 MU().ambil(FILE(i),{on:(d,s)=>{g.d=d;g.s=s;if(g.f)g.f(d,s)}}).then(b=>{const im=new Image(),u=URL.createObjectURL(b);
  im.onload=()=>{const nw=im.naturalWidth,nh=im.naturalHeight,W=Math.min(nw,maxTex),H=Math.round(W*nh/nw),c=mk(W,H);c.v=Math.min(180,360*nh/nw);c.getContext('2d').drawImage(im,0,0,W,H);URL.revokeObjectURL(u);real[i]=1;realThumb(i,c);ok(c)};
  im.onerror=()=>{URL.revokeObjectURL(u);contoh()};im.src=u},
  er=>{if(er.status)return contoh();/* fail memang tiada: lukisan contoh */delete pano[i];no(er)/* internet: boleh cuba lagi */})}))}
/* tunggu gambar bahagian i. Semasa berjalan: peratus besar di tengah; terputus: cuba lagi sendiri setiap 8 saat, atau tekan butang */
let tgN=0,tgB=null;
function batal(){tgN++;if(tgB){tgB.siap();tgB=null}}
function dapat(i,f){batal();const my=tgN;return new Promise((ok,no)=>{let t=0;
 const cuba=()=>{clearTimeout(t);if(my!==tgN)return no();const q=f(i),g=PG[i];if(mode==='walk'||auto){if(!tgB)tgB=MU().besar($('vrx'),'Gambar 360');if(g){tgB.p(g.d,g.s);g.f=(d,s)=>{if(my===tgN&&tgB)tgB.p(d,s)}}}
  q.then(x=>{if(my!==tgN)return no();if(tgB){tgB.siap();tgB=null}ok(x)},()=>{if(my!==tgN||!isOpen())return no();if(tgB)tgB.gagal(cuba);t=setTimeout(cuba,8000)})};cuba()})}

/* ---------- three.js (dimuat bila perlu, sama macam halaman Material) ---------- */
function need3(cb){if(window.THREE)return cb();const L=$('vrload'),B=L&&MU().besar(L,'Fail 3D');if(B)L.classList.add('nb');MU().ambil('lib/three.min.js',{size:608081,on:(d,s)=>B&&B.p(d,s)}).catch(()=>{}).then(()=>{if(B)B.siap();need3b(cb)})}
function need3b(cb){const s=document.createElement('script');s.src='lib/three.min.js';s.onload=cb;s.onerror=()=>{s.remove();cb()};document.head.appendChild(s)}
function init3(){if(gl)return;const T=window.THREE;if(!T){gl=-1;return}
 try{R=new T.WebGLRenderer({canvas:$('vrc'),antialias:false,powerPreference:'low-power'})}catch(er){gl=-1;return}
 maxTex=Math.min(4096,R.capabilities.maxTextureSize||4096);
 if(T.sRGBEncoding)R.outputEncoding=T.sRGBEncoding;
 R.setPixelRatio(Math.min(devicePixelRatio||1,A().DEV==='tv'?1:1.5));
 SC=new T.Scene();CAM=new T.PerspectiveCamera(75,1,.1,1100);CAM.rotation.order='YXZ';
 MESH=new T.Mesh(geo(180),new T.MeshBasicMaterial({color:0x111111}));SC.add(MESH);
 MESH2=new T.Mesh(geo(180),new T.MeshBasicMaterial({transparent:true,opacity:0,depthTest:false,depthWrite:false}));MESH2.renderOrder=1;MESH2.visible=false;SC.add(MESH2);gl=1;
 $('vrc').addEventListener('webglcontextlost',e=>{e.preventDefault();gl=-1;$('vrx').classList.add('nogl');show(cur,true)});
 size()}
/* panorama jalur (cth 4096x1024 = 360° x 90°) dipasang pada sebahagian sfera; 2:1 = sfera penuh */
function geo(v){v=Math.round(v);if(GEO[v])return GEO[v];const T=window.THREE,r=v*Math.PI/180,g=new T.SphereGeometry(500,64,Math.max(8,Math.round(32*v/180)),0,Math.PI*2,Math.PI/2-r/2,r);g.scale(-1,1,1);return GEO[v]=g}
function tex(i){if(TX[i])return Promise.resolve(TX[i]);return getPano(i).then(c=>{const T=window.THREE,t=new T.CanvasTexture(c);t.userData.v=c.v||180;
 if(T.sRGBEncoding)t.encoding=T.sRGBEncoding;t.minFilter=T.LinearFilter;t.generateMipmaps=false;return TX[i]=t})}
function size(){dirty=performance.now()+400;if(gl!==1)return;const r=$('vrx');R.setSize(r.clientWidth,r.clientHeight,false);CAM.aspect=r.clientWidth/Math.max(1,r.clientHeight);CAM.updateProjectionMatrix()}
/* TV: UI direka untuk 1920 lebar; skrin TV lebih kecil (cth 960 / 1280) dikecilkan sama rata */
function zoom(){const r=$('vrx'),z=r.classList.contains('tv')?Math.max(.72,Math.min(1,innerWidth/1920)):1;r.querySelectorAll('.vrl,.vrw').forEach(e=>e.style.zoom=z===1?'':z)}
addEventListener('resize',()=>{if(isOpen()){size();zoom()}});

/* tunjuk panorama stesen i (latar) */
let showN=0;
function show(i,now){const my=++showN;
 if(gl===1)return dapat(i,tex).catch(()=>{}).then(t=>{if(!t||my!==showN)return;VV=t.userData.v;MESH.geometry=geo(VV);MESH.material.map=t;MESH.material.color.set(0xffffff);MESH.material.needsUpdate=true;dirty=performance.now()+400});
 return dapat(i,getPano).catch(()=>{}).then(c=>{if(!c||my!==showN)return;VV=c.v||180;BGR=c.width/c.height;$('vrbg').style.backgroundImage=`url(${c.toDataURL('image/jpeg',.85)})`})}

/* ---------- DOM ---------- */
const PADL={up:'▲',left:'◀',ok:'OK',right:'▶',down:'▼'};
function el(){let r=$('vrx');if(r)return r;r=document.createElement('section');r.id='vrx';r.className='vrx';r.hidden=true;
 r.setAttribute('role','dialog');r.setAttribute('aria-modal','true');
 r.innerHTML=`<canvas id="vrc" class="vrc" aria-hidden="true"></canvas><div id="vrbg" class="vrbg" aria-hidden="true"></div><div id="vrbg2" class="vrbg vrbg2" aria-hidden="true"></div><div class="vrshade" aria-hidden="true"></div>
 <div class="vrfade" id="vrfade" aria-hidden="true"></div>
 <div class="vrl" id="vrl">
  <header class="vrhd"><button type="button" class="vrb" data-vrx aria-label="Kembali ke katalog">‹ <span>Kembali</span></button>
   <div class="vrt"><b id="vrtt"></b><span id="vrsb"></span></div>
   <div class="vrsw" id="vrsw" role="tablist" aria-label="Pilih lawatan"></div>
   <button type="button" class="vrb" data-vrfull>Versi online ›</button></header>
  <div class="vrmid"><div class="vrinfo"><small id="vrno"></small><h2 id="vrname"></h2><p id="vrdesc"></p><span class="vrbadge" id="vrbadge" hidden>Gambar contoh</span>
    <button type="button" class="vrgo" data-vrgo>Mula berjalan</button></div>
   <div class="vrside"><div class="vrhint" id="vrhint"></div>
    <div class="vrqr" id="vrqr" hidden></div></div></div>
  <div class="vrrow"><div class="vrlab" id="vrlb"></div><div class="vrcards" id="vrcards" role="listbox"></div></div>
 </div>
 <div class="vrw" id="vrw">
  <div class="vrwt"><small id="vrws"></small><b id="vrwn"></b></div>
  <div class="vrarea" id="vrarea" aria-live="polite"><small id="vrars"></small><b id="vrarn"></b></div>
  <div class="vrwbtn"><button type="button" class="vrb" data-vrlist aria-label="Balik ke senarai bahagian">‹ <span>Senarai</span></button><button type="button" class="vrb vrbx" data-vrx aria-label="Tutup lawatan">✕</button></div>
  <div class="vrdrag" aria-hidden="true">Seret untuk tengok sekeliling</div>
  <div class="vrmob"><button type="button" class="vrk vrk-down vrm" data-vrk="down" aria-label="Bahagian sebelum">‹ <span id="vrmp"></span></button><button type="button" class="vrk vrk-ok vrm vrmi" data-vrk="ok" aria-label="Info bahagian">i</button><button type="button" class="vrk vrk-up vrm" data-vrk="up" aria-label="Bahagian seterusnya"><span id="vrmn"></span> ›</button></div>
  <i class="vrcross" aria-hidden="true"></i>
  <div class="vrnote" id="vrnote" hidden></div>
  <div class="vrmap" aria-hidden="true"><div class="vrmapin" id="vrmapin"><svg viewBox="0 0 100 100" id="vrmap"></svg></div><b class="vrmapair" id="vrmapair">Pandangan udara</b></div>
  <div class="vrpad"><div class="vrpill" id="vrpill"></div>
   <div class="vrkeys">${Object.keys(PADL).map(k=>`<button type="button" class="vrk vrk-${k}" data-vrk="${k}" aria-label="${k}">${PADL[k]}</button><span class="vrkl vrkl-${k}" id="vrkl-${k}"></span>`).join('')}</div>
   <div class="vrbackh"><kbd>Back</kbd>Senarai bahagian</div></div>
 </div>
 <div class="vrload" id="vrload" role="status" hidden><i></i><span>Memuatkan…</span></div>`;
 document.body.appendChild(r);
 r.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;wake();
  if(b.hasAttribute('data-vrx'))close();else if(b.hasAttribute('data-vrfull'))full();
  else if(b.hasAttribute('data-vrgo'))walk(cur);
  else if(b.hasAttribute('data-vrlist'))toList();
  else if(b.dataset.vrt)switchTour(b.dataset.vrt);
  else if(b.dataset.vri!=null){const i=+b.dataset.vri;if(foc===i&&cur===i)walk(i);else{foc=i;pick(i,true)}}
  else if(b.dataset.vrk){if(b.dataset.vrk!=='ok'&&Date.now()-lastPD<900)return;key(b.dataset.vrk)}});
 /* seret untuk tengok sekeliling (phone / tetikus) */
 drag=null;
 r.addEventListener('pointerdown',e=>{if(e.target.closest('button,.vrcards'))return;yaw+=head;tyaw+=head;head=thead=0;drag={x:e.clientX,y:e.clientY,yw:tyaw,p:pitch};wake()});
 addEventListener('pointermove',e=>{if(!drag||!isOpen())return;const k=fov/Math.max(300,r.clientHeight);tyaw=drag.yw-(e.clientX-drag.x)*k;yaw=tyaw;pitch=Math.max(-60,Math.min(60,drag.p+(e.clientY-drag.y)*k))});
 addEventListener('pointerup',()=>{drag=null});
 /* tahan butang di skrin (phone / web): sama macam tahan butang remote */
 r.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-vrk]');if(!b||b.dataset.vrk==='ok'||mode!=='walk')return;lastPD=Date.now();const k=b.dataset.vrk;holdOn(k);key(k);
  const off=()=>{holdOff(k);removeEventListener('pointerup',off);removeEventListener('pointercancel',off)};addEventListener('pointerup',off);addEventListener('pointercancel',off)});
 let mvT=0;r.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||Date.now()-mvT<400)return;mvT=Date.now();if(mode==='walk')quietReset()});
 /* web: roda tetikus skrol kad ke tepi */
 $('vrcards').addEventListener('wheel',e=>{const c=e.currentTarget;if(c.scrollWidth<=c.clientWidth||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();e.stopPropagation();c.scrollLeft+=e.deltaY},{passive:false});
 r.addEventListener('wheel',e=>{if(mode!=='walk')return;tfov=Math.max(40,Math.min(Math.min(90,VV-6),tfov+e.deltaY*.04))},{passive:true});
 fill();return r}
/* isi teks, kad dan peta ikut lawatan semasa */
function fill(){const r=$('vrx');r.setAttribute('aria-label','360 View · '+TR.t);$('vrtt').textContent='360 View';
 const sw=$('vrsw');if(!sw.children.length)sw.innerHTML=Object.keys(TOURS).filter(k=>TOURS[k].on()).map(k=>`<button type="button" role="tab" data-vrt="${k}">${TOURS[k].tabS}</button>`).join('');
 sw.hidden=sw.children.length<2;[...sw.children].forEach(b=>b.setAttribute('aria-selected',b.dataset.vrt===TK));$('vrsb').textContent=`${TR.sub} · ${N} BAHAGIAN`;$('vrlb').textContent=TR.lab;
 const cs=$('vrcards');cs.setAttribute('aria-label',TR.lab.toLowerCase());cs.classList.toggle('many',N>8);
 cs.innerHTML=STN.map((s,i)=>`<button type="button" class="vrcard" role="option" data-vri="${i}"><img alt="" src="${TR.dir}/t${i+1}.jpg" data-ti="${i}"><i>${i+1}</i><span>${esc(s.n)}</span><em>Sedang dilihat</em></button>`).join('');
 cs.querySelectorAll('img[data-ti]').forEach(im=>im.addEventListener('error',()=>{im.style.visibility='';im.src=thumb(+im.dataset.ti)},{once:true}));
 r.classList.toggle('nomap',!TR.map);if(TR.map)drawMap();
 r.querySelector('[data-vrfull]').hidden=!url();qr()}
/* QR versi online (TV sahaja) */
function qr(){const q=$('vrqr'),tv=$('vrx').classList.contains('tv');q.hidden=!tv||!url();if(!q.hidden&&A().qrSvg)q.innerHTML=`${A().qrSvg(url())}<span>Imbas untuk lawatan<br>di phone sendiri</span>`}
/* tukar Kilang / Showroom dari bar tajuk */
function switchTour(k){if(k===TK||!TOURS[k]||!TOURS[k].on())return;if(mode==='walk')toList();setTour(k);foc=cur=0;
 document.querySelectorAll('#vrcards .vrcard').forEach((c,i)=>c.classList.toggle('foc',i===0&&zone==='cards'));sel(0);$('vrcards').scrollLeft=0}
/* tukar lawatan: kosongkan simpanan gambar lawatan lama */
function setTour(k){if(!TOURS[k])k='k';if(k===TK)return;TK=k;TR=TOURS[k];STN=TR.stn;N=STN.length;
 pano={};thumbs={};real={};Object.keys(TX).forEach(j=>{try{TX[j].dispose()}catch(er){}});TX={};seen.clear();cur=foc=0;showN++;
 if($('vrx'))fill()}

/* gambar sebenar dah ada: tukar gambar kecil kad ke potongan gambar sebenar */
function realThumb(i,c){const t=mk(320,160);t.getContext('2d').drawImage(c,c.width*.375,c.height*.25,c.width*.25,c.height*.5,0,0,320,160);
 thumbs[i]=t.toDataURL('image/jpeg',.8);const im=document.querySelector(`#vrcards [data-vri="${i}"] img`);if(im)im.src=thumbs[i]}

/* ---------- peta bulat (macam game) ---------- */
function drawMap(){const s=STN.filter(x=>!x.air),pts=s.map(x=>`${x.x},${x.y}`).join(' ');
 $('vrmap').innerHTML=`<rect x="6" y="14" width="88" height="76" rx="3" class="mb"/>
  <rect x="10" y="40" width="20" height="46" class="mz"/><rect x="34" y="18" width="40" height="22" class="mz"/><rect x="74" y="30" width="16" height="52" class="mz"/><rect x="40" y="62" width="30" height="22" class="mz"/>
  <polyline points="${ENT.x},${ENT.y} ${pts}" class="mr"/>
  <g class="ment"><rect x="${ENT.x-4}" y="${ENT.y-1}" width="8" height="2"/><text x="${ENT.x}" y="${ENT.y+6}">Masuk</text></g>
  ${STN.map((x,i)=>x.air?'':`<g class="ms" id="vrms${i}"><circle cx="${x.x}" cy="${x.y}" r="4.2"/><text x="${x.x}" y="${x.y+.2}">${i+1}</text></g>`).join('')}
  <g id="vrme"><path d="M0,0 L-13,-24 A27,27 0 0 1 13,-24 Z" class="mcone"/><path d="M0,-11 L4.6,-3.2 L-4.6,-3.2 Z" class="marr"/><circle r="4.2" class="mdot"/></g>`}
function mapAt(){const s=STN[cur],air=!!s.air,inn=$('vrmapin');$('vrx').classList.toggle('air',air);
 STN.forEach((x,i)=>{const g=$('vrms'+i);if(g){g.classList.toggle('seen',seen.has(i));g.classList.toggle('now',i===cur)}});
 if(air){inn.style.transform='scale(1)';return}
 inn.style.transform=`scale(1.7) translate(${50-s.x}%,${50-s.y}%)`}
function mapYaw(){const s=STN[cur],e=$('vrme');if(!e||s.air)return;e.setAttribute('transform',`translate(${s.x},${s.y}) rotate(${(s.h||0)+yaw-y0(cur)})`)}

/* ---------- skrin 1: senarai ---------- */
let pickT=0;
function pick(i,now){foc=i;zone='cards';const cs=[...document.querySelectorAll('#vrcards .vrcard')];
 cs.forEach((c,k)=>c.classList.toggle('foc',k===i));const c=cs[i];if(c){try{c.focus({preventScroll:true})}catch(er){}c.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})}
 clearTimeout(pickT);pickT=setTimeout(()=>sel(i),now?0:450)}
function sel(i){cur=i;spT=performance.now();const s=STN[i];$('vrno').textContent=`Bahagian ${i+1} / ${N}`;$('vrname').textContent=s.n;$('vrdesc').textContent=s.d;
 document.querySelectorAll('#vrcards .vrcard').forEach((c,k)=>{c.classList.toggle('sel',k===i);c.setAttribute('aria-selected',k===i)});
 if(mode==='list'){yaw=tyaw=y0(i);pitch=0}
 $('vrbadge').hidden=true;show(i).then(()=>{$('vrbadge').hidden=!!real[i]})}
function toList(){batal();mode='list';if(MV){MV=null;busy=false;if(MESH2){MESH2.visible=false;CAM.position.set(0,0,0)}}$('vrx').classList.remove('noteon');clearTimeout(quietT);$('vrx').classList.remove('quiet');auto=false;note=false;$('vrnote').hidden=true;$('vrx').classList.remove('walk','auto');tfov=75;pitch=0;zone='cards';pick(cur,true)}

/* ---------- skrin 2: berjalan ---------- */
function walk(i){mode='walk';note=false;$('vrx').classList.remove('noteon');$('vrnote').hidden=true;$('vrx').classList.add('walk');enter(i,true);wake();
 const b=document.activeElement;if(b&&b.blur)b.blur()}
function enter(i,first){cur=i;seen.add(i);const s=STN[i];$('vrws').textContent=`Stesen ${i+1} / ${N}`;$('vrwn').textContent=s.n;
 const nx=STN[(i+1)%N],pv=STN[(i+N-1)%N];
 $('vrkl-up').innerHTML=`Maju<small>${esc(nx.s)}</small>`;$('vrmn').textContent=nx.s;$('vrmp').textContent=pv.s;$('vrkl-down').innerHTML=`Undur<small>${esc(pv.s)}</small>`;
 $('vrkl-left').textContent='Pusing kiri';$('vrkl-right').textContent='Pusing kanan';$('vrkl-ok').textContent='Info';
 pill();$('vrnote').innerHTML=`<b>${esc(s.n)}</b><p>${esc(s.d)}</p>`;
 if(first){yaw=tyaw=y0(i);head=thead=0;TS=null}area(i);mapAt();mapYaw();sel(i)}
/* nama ruang keluar di atas bila sampai tempat baru (macam game), hilang sendiri */
let areaT=0;
function area(i){const a=$('vrarea');if(!a)return;$('vrars').textContent=TR.tabS;$('vrarn').textContent=STN[i].n;
 a.classList.remove('on');void a.offsetWidth;a.classList.add('on');clearTimeout(areaT);areaT=setTimeout(()=>a.classList.remove('on'),3200)}
function pill(t,hot){const p=$('vrpill');if(!p)return;p.classList.toggle('hot',!!hot);
 p.textContent=t||(auto?'Main sendiri… tekan mana-mana butang untuk kawal':`Seterusnya: ${STN[(cur+1)%N].n}`)}

/* pindah stesen: zum ke depan + gelap, tukar gambar, terang semula */
/* ---------- jalan kaki: maju licin ke stesen seterusnya (tiada gelap) ---------- */
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function go(d){if(busy)return;busy=true;spT=performance.now();const j=(cur+d+N)%N;pill((d>0?'Maju ke ':'Undur ke ')+STN[j].n+'…',true);
 dapat(j,gl===1?tex:getPano).catch(()=>{}).then(x=>{
  if(!x){busy=false;return}
  if(!isOpen()||mode!=='walk'&&!auto){busy=false;return}
  const yr=yaw*Math.PI/180,fx=Math.sin(yr)*d,fz=-Math.cos(yr)*d,D=170;
  MV={t0:performance.now(),dur:RM.matches?450:1250,j,fx,fz,D,st:0,d,ch:!!go.ch};go.ch=0;try{if(gl===1)tex((j+d+N)%N).catch(()=>{})}catch(er){}
  if(gl===1){MESH2.geometry=geo(x.userData.v);MESH2.material.map=x;MESH2.material.opacity=0;MESH2.material.needsUpdate=true;
   MESH2.position.set(fx*D,0,fz*D);MESH2.visible=true}
  else{const b2=$('vrbg2');b2.style.backgroundImage=`url(${x.toDataURL('image/jpeg',.85)})`;b2.style.opacity=0}})}
/* langkah: dipanggil setiap bingkai semasa bergerak */
function walkStep(now){const m=MV,p=Math.min(1,(now-m.t0)/m.dur),still=RM.matches,more=HOLD[m.d>0?'up':'down'];
 /* sambung jalan: mula laju (tiada berhenti di stesen), akhir perlahan hanya bila butang dilepas */
 const e=m.ch?(more?p:1-Math.pow(1-p,2)):(more?(p<.35?p*p/.7:p-.175)/(1-.175):(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2));
 const fade=Math.max(0,Math.min(1,(p-.3)/.5)),ph=p*Math.PI*2*2; /* 2 langkah */
 if(!still&&m.st<2&&p>(m.st?.72:.22)){m.st++;stepSnd()}
 const bob=still?0:Math.abs(Math.sin(ph));sway=still?0:Math.sin(ph/2);
 if(gl===1){const sx=-m.fz*sway*5,sz=m.fx*sway*5;CAM.position.set(m.fx*m.D*e+sx,-bob*14,m.fz*m.D*e+sz);MESH2.material.opacity=fade}
 else{const a=$('vrbg'),b=$('vrbg2');a.style.transform=`scale(${1+e*.18}) translate(${sway*8}px,${bob*14}px)`;b.style.opacity=fade}
 if(p>=1){const j=m.j;MV=null;
  if(gl===1){MESH.geometry=MESH2.geometry;MESH.material.map=MESH2.material.map;MESH.material.color.set(0xffffff);MESH.material.needsUpdate=true;
   VV=MESH2.material.map.userData.v||180;MESH2.visible=false;MESH2.material.opacity=0;CAM.position.set(0,0,0)}
  else{const a=$('vrbg'),b=$('vrbg2');a.style.backgroundImage=b.style.backgroundImage;a.style.transform='';b.style.opacity=0}
  enter(j);if(HOLD[m.d>0?'up':'down']&&mode==='walk'){busy=false;go.ch=1;go(m.d)}else setTimeout(()=>{busy=false},60)}
 return bob}

/* bunyi tapak kaki (dijana sendiri, tiada fail bunyi) */
let AC=null;
function stepSnd(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
 const t=AC.currentTime,len=.2,sr=AC.sampleRate,b=AC.createBuffer(1,Math.floor(sr*len),sr),dd=b.getChannelData(0);
 for(let k=0;k<dd.length;k++)dd[k]=(Math.random()*2-1)*Math.pow(1-k/dd.length,4);
 const s=AC.createBufferSource();s.buffer=b;s.playbackRate.value=.8+Math.random()*.35;
 const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=650+Math.random()*300;
 const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.7,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+len);
 /* hentakan rendah */
 const o=AC.createOscillator(),og=AC.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(45,t+.09);
 og.gain.setValueAtTime(.0001,t);og.gain.exponentialRampToValueAtTime(.35,t+.005);og.gain.exponentialRampToValueAtTime(.0001,t+.11);
 o.connect(og);og.connect(AC.destination);o.start(t);o.stop(t+.12)}catch(er){}}

const lit={};
function holdOn(k){if(!(k in HOLD))return;if(!HOLD[k])HOLD[k]=performance.now();lastIn=performance.now()}
function holdOff(k){if(k in HOLD)HOLD[k]=0;lastIn=performance.now()}
function holdNone(){for(const k in HOLD)HOLD[k]=0;spin=0}
/* remote yang tak hantar keyup: lepaskan bila ulangan kekunci berhenti */
function holdTick(now){for(const k in HOLD)if(HOLD[k]&&HREP[k]&&now-HREP[k]>320){HOLD[k]=0;HREP[k]=0}}
const moving=()=>!!MV||HOLD.left||HOLD.right||HOLD.up||HOLD.down||Math.abs(spin)>3;
function press(k){const b=document.querySelector(`.vrk-${k}`);if(!b)return;b.classList.add('on');clearTimeout(lit[k]);lit[k]=setTimeout(()=>b.classList.remove('on'),380)}
function key(k){if(mode!=='walk')return;press(k);wake();lastIn=performance.now();
 if(k==='left'||k==='right'){const d=k==='right'?1:-1;
  if(Math.abs(thead)<5)thead=d*HEADA; /* toleh kepala */
  else if(Math.sign(thead)===d){yaw+=head;tyaw=yaw+d*BODYA;head=thead=0;TS={t0:performance.now(),dur:RM.matches?1:760,st:0}} /* badan ikut pusing */
  else thead=0} /* pandang depan semula */
 else if(k==='up'){if(!MV){yaw+=head;tyaw+=head;head=thead=0;go(1)}}else if(k==='down'){if(!MV)go(-1)}
 else if(k==='ok'){note=!note;$('vrnote').hidden=!note;$('vrx').classList.toggle('noteon',note)}}

/* ---------- main sendiri bila tak disentuh 30 saat ---------- */
/* panduan butang hilang sendiri lepas 4 saat tak ditekan; muncul semula bila tekan apa-apa */
let quietT=0;
function quietReset(){const r=$('vrx');if(!r)return;clearTimeout(quietT);r.classList.remove('quiet');quietT=setTimeout(()=>{if(isOpen()&&mode==='walk')r.classList.add('quiet')},4000)}
function wake(){spT=performance.now();clearTimeout(idleT);quietReset();if(auto){auto=false;$('vrx').classList.remove('auto');pill()}
 idleT=setTimeout(()=>{if(!isOpen()||mode!=='walk')return;auto=true;autoT=Date.now();$('vrx').classList.add('auto');pill()},30000)}

/* ---------- gelung lukisan ---------- */
function loop(t){if(!isOpen()){raf=0;return}raf=requestAnimationFrame(loop);const dt=Math.min(.1,(t-(lastT||t))/1000);lastT=t;
 holdTick(t);
 const act=mode==='walk'&&(moving()||t-lastIn<2500);
 if(mode==='walk')$('vrx').classList.toggle('moving',moving());
 /* tahan ◀ ▶: pusing licin dengan laju tetap (mula & berhenti lembut) */
 const hl=HOLD.left&&t-HOLD.left>170,hr=HOLD.right&&t-HOLD.right>170,sv=(hr?1:0)-(hl?1:0);
 if(sv&&(head||thead)){yaw+=head;tyaw+=head;head=thead=0}spin+=(sv*80-spin)*Math.min(1,dt*(sv?4:6));if(Math.abs(spin)>.2){yaw+=spin*dt;tyaw=yaw}
 /* rehat: zum keluar sikit + pusing perlahan. Bergerak: pandangan lebar paras mata */
 if(mode==='walk'&&!drag0()){tfov=act?Math.min(72,VV-6):Math.min(86,VV-4);if(act)pitch+=(0-pitch)*Math.min(1,dt*3)}
 /* pusing beberapa saat, berhenti lembut, sambung bila disentuh (spT) */
 const sp=(t-spT)/1000,ev=sp<6?1:sp<9?.5+.5*Math.cos((sp-6)/3*Math.PI):0;
 if(ev&&(mode==='list'||auto||(mode==='walk'&&!act)))tyaw+=dt*ev*(auto?6:mode==='walk'?2.5:3.5);
 if(auto&&!busy&&Date.now()-autoT>12000){autoT=Date.now();go(1)}
 yaw+=(tyaw-yaw)*Math.min(1,dt*(TS?4.5:7));fov+=(tfov-fov)*Math.min(1,dt*(act?3:1.2));
 const pm=Math.max(0,(VV-fov)/2-1);pitch=Math.max(-pm,Math.min(pm,pitch));
 if(mode==='walk')mapYaw();
 const bob=MV?walkStep(performance.now()):0;
 /* senget sikit ikut arah pusing (◀ ▶) */
 const rt=RM.matches||mode!=='walk'?0:Math.max(-3.5,Math.min(3.5,(tyaw-yaw)*.12+spin*.035+(thead-head)*.1))+(MV?sway*1.2:0);roll+=(rt-roll)*Math.min(1,dt*6);
 head+=(thead-head)*Math.min(1,dt*7);
 let tb=0;if(TS){const q=Math.min(1,(t-TS.t0)/TS.dur);if(!RM.matches){tb=Math.abs(Math.sin(q*Math.PI*2))*.7;if(TS.st<2&&q>(TS.st?.6:.1)){TS.st++;stepSnd()}}if(q>=1)TS=null}
 const bp=(bob+tb)*1.4,vy=yaw+head;
 /* pandangan tak berubah: jangan lukis semula */
 const s1=`${vy.toFixed(2)},${(pitch-bp).toFixed(2)},${roll.toFixed(2)},${fov.toFixed(2)}`;if(s1===sig&&!MV&&t>dirty)return;if(MV)dirty=t+300;sig=s1;
 if(gl===1){CAM.rotation.y=-vy*Math.PI/180;CAM.rotation.x=-(pitch-bp)*Math.PI/180;CAM.rotation.z=-roll*Math.PI/180;if(Math.abs(CAM.fov-fov)>.01){CAM.fov=fov;CAM.updateProjectionMatrix()}R.render(SC,CAM)}
 else{const b=$('vrbg'),h=b.clientHeight*Math.max(1.1,VV/fov),w=h*BGR;b.style.backgroundSize=`${w}px ${h}px`;b.style.backgroundPosition=`${-((vy/360)*w)%w}px ${-(h-b.clientHeight)/2+pitch*h/VV}px`;
  const b2=$('vrbg2');b2.style.backgroundSize=b.style.backgroundSize;b2.style.backgroundPosition=b.style.backgroundPosition;
  if(!MV)b.style.transform=Math.abs(roll)>.05?`rotate(${-roll}deg) scale(1.06)`:''}}

/* ---------- buka / tutup ---------- */
function open(k){const ok=x=>TOURS[x]&&TOURS[x].on(),w=ok(k)?k:ok(TK)?TK:Object.keys(TOURS).find(ok);if(!w)return;
 const r0=$('vrx');if(r0){r0.classList.toggle('tv',A().DEV==='tv')}setTour(w);
 const r=el(),tv=A().DEV==='tv';last=document.activeElement;
 r.classList.toggle('tv',tv);r.classList.toggle('ph',A().DEV==='phone');r.classList.toggle('web',A().DEV!=='phone'&&!tv);
 $('vrhint').innerHTML=tv?'<span><kbd>OK</kbd>Mula berjalan</span><span><kbd>◀ ▶</kbd>Pilih bahagian</span><span><kbd>▲</kbd>Kilang / Showroom</span><span><kbd>Back</kbd>Kembali</span>'
  :'<span><kbd>Klik</kbd>Pilih bahagian</span><span><kbd>Seret</kbd>Tengok sekeliling</span><span><kbd>Esc</kbd>Kembali</span>';
 zoom();
 qr();
 r.hidden=false;document.documentElement.classList.add('vr-on');mode='list';r.classList.remove('walk','auto');
 if(!gl){$('vrload').hidden=false;need3(()=>{init3();$('vrload').hidden=true;if(gl!==1)r.classList.add('nogl');sel(cur);start()})}
 else{size();start()}
 requestAnimationFrame(()=>{r.classList.add('on');pick(cur,true)});
 if(!pushed){try{history.pushState({vr:1},'');pushed=true}catch(er){}}}
document.addEventListener('visibilitychange',()=>{dirty=performance.now()+400});
function start(){lastT=0;spT=performance.now();dirty=spT+600;if(!raf)raf=requestAnimationFrame(loop)}

function close(fromPop){const r=$('vrx');if(!r||r.hidden)return false;batal();if(MV){MV=null;busy=false;if(MESH2){MESH2.visible=false;CAM.position.set(0,0,0)}}r.classList.remove('on');r.hidden=true;document.documentElement.classList.remove('vr-on');
 clearTimeout(idleT);auto=false;mode='list';if(raf){cancelAnimationFrame(raf);raf=0}
 if(pushed&&!fromPop){pushed=false;skip++;try{history.back()}catch(er){skip--}}pushed=false;
 const t=document.querySelector('#nkcats [data-vr]')||last;if(t)try{t.focus({preventScroll:true})}catch(er){}return true}
/* Back: dari berjalan → senarai, dari senarai → tutup */
function back(){if(!isOpen())return false;if(mode==='walk'){toList();return true}return close()}

/* Versi online: APK buka dalam browser (luar app), web buka tab baru */
function full(){const u=url();if(!u)return;const w=window.open(u,'_blank','noopener');if(!w)location.href=u}

const isOpen=()=>{const r=$('vrx');return !!r&&!r.hidden};
addEventListener('popstate',()=>{if(skip){skip--;return}if(!isOpen())return;
 if(mode==='walk'){toList();try{history.pushState({vr:1},'');pushed=true}catch(er){}}else close(true)});

/* remote TV / papan kekunci. Kekunci tak sampai ke karusel di belakang. */
const KM={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'ok',' ':'ok'};
/* remote Android TV kadang-kadang hantar kod D-pad (bukan nama kekunci) */
const KC={19:'up',20:'down',21:'left',22:'right',23:'ok',66:'ok',13:'ok',37:'left',38:'up',39:'right',40:'down'};
const vis=b=>!!b&&b.offsetParent!==null&&!b.hidden;
const unfoc=()=>document.querySelectorAll('#vrcards .vrcard').forEach(c=>c.classList.remove('foc'));
/* senarai: 3 tingkat → kad (bawah) · Mula berjalan (tengah) · bar tajuk: Kembali, Kilang | Showroom, Versi online (atas) */
function toGo(){zone='go';unfoc();$('vrx').querySelector('.vrgo').focus()}
function toHead(){zone='head';unfoc();const hb=[...$('vrx').querySelectorAll('.vrhd button')].filter(vis);
 const n=$('vrsw').querySelector('[aria-selected="true"]');(vis(n)?n:hb[0]).focus()}
addEventListener('keyup',e=>{if(!isOpen())return;const m=KM[e.key]||KC[e.keyCode];if(m&&m!=='ok')holdOff(m)},true);
addEventListener('blur',()=>holdNone());
addEventListener('keydown',e=>{if(!isOpen())return;const k=e.key;e.stopImmediatePropagation();
 if(k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack'||e.keyCode===4||e.keyCode===27){e.preventDefault();back();return}
 const m=KM[k]||KC[e.keyCode];if(!m)return;e.preventDefault();wake();
 if(mode==='walk'){if(m!=='ok'){holdOn(m);if(e.repeat){HREP[m]=performance.now();if(m==='left'||m==='right'||MV)return}}else if(e.repeat)return;key(m);return}
 if(zone==='head'){const hb=[...$('vrx').querySelectorAll('.vrhd button')].filter(vis),i=Math.max(0,hb.indexOf(document.activeElement));
  if(m==='left'&&i>0)hb[i-1].focus();else if(m==='right'&&i<hb.length-1)hb[i+1].focus();
  else if(m==='down')toGo();
  else if(m==='ok'&&!e.repeat)(hb[i]||hb[0]).click();
  return}
 if(zone==='go'){if(m==='up')toHead();else if(m==='down'){zone='cards';pick(foc,true)}else if(m==='ok'&&!e.repeat)walk(cur);return}
 if(m==='left')pick(Math.max(0,foc-1));else if(m==='right')pick(Math.min(N-1,foc+1));
 else if(m==='up')toGo();
 else if(m==='ok'&&!e.repeat){clearTimeout(pickT);if(cur!==foc)sel(foc);walk(foc)}},true);

/* tab dalam bar atas */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-vr]');if(!b)return;e.preventDefault();open(b.dataset.vr)});
/* butang tab untuk bar atas karusel (baru.js) */
function tabs(ph,icon){return Object.keys(TOURS).some(k=>TOURS[k].on())?`<button type="button" class="vrtab" data-vr="" aria-haspopup="dialog">${ph?icon||'':''}<span>360 View</span></button>`:''}
window.MYRKilang={open,close,back,isOpen,url:()=>TOURS.k.u(),tabs,TOURS};
})();
