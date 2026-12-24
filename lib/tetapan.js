/* Settings (phone, tablet, web; ringkas di TV), simpan sendiri, upload dan Google Drive.
   Guna pemboleh ubah app.js (M, SET, LOCAL, post, toast ...). Dimuat selepas app.js. */
const RUPA=[['flat','Rata (laminate)'],['gloss','Rata berkilat'],['shkpaint','Shaker bercat'],['shk','Shaker kayu'],['glass','Kaca frame aluminium'],['alu','Aluminium rata'],['alushk','Aluminium Shaker']];
const PAL=[['lam','Laminate'],['paint','Cat'],['wood','Kayu'],['alu','Aluminium'],['glass','Kaca']];
const HK=[['hl','Handleless / J-profile'],['bar','Batang (bar)'],['knob','Tombol (knob)'],['edge','Edge pull']];
let draft=null,stab='',dcat='dapur',dsty=0,desOpen='',styForm=0,NSF=null;
let seg='mat',openMat='',wcur=0,openH=-1,openA=-1,advMed=0,openDD='',SQ=null;
/* id fail Drive dalam link lagu */
const musId=u=>{const m=/[?&]id=([\w-]{20,})|\/file\/d\/([\w-]{20,})/.exec(String(u||''));return m?(m[1]||m[2]):''};
const setOn=()=>!$('setdlg').hidden;
const jam=()=>{const d=new Date();return `${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`};

/* ---------- kotak tanya ---------- */
/* o: {h,p,img,ya,tidak,merah}. Pulangkan 'ya' | 'tidak' | '' (ditutup) */
let ASK=null;
function ask(o){if(ASK)ASK.tutup('');return new Promise(res=>{const back=document.activeElement,d=document.createElement('div');d.className='pindlg askdlg';
 d.innerHTML=`<div class="pincard" role="alertdialog" aria-modal="true" aria-labelledby="askh">${o.img?`<img class="askim" src="${esc(o.img)}" alt="">`:''}<h2 id="askh">${esc(o.h)}</h2>${o.p?`<p class="pinsub">${o.p}</p>`:''}
  <div class="pinact"><button type="button" class="btn ghost" data-a="tidak">${esc(o.tidak||'Batal')}</button><button type="button" class="btn ${o.merah===0?'dark':'red'}" data-a="ya">${esc(o.ya||'Padam')}</button></div></div>`;
 document.body.appendChild(d);
 const tutup=v=>{if(ASK!==me)return;ASK=null;removeEventListener('keydown',kd,true);d.remove();if(back&&back.isConnected)try{back.focus({preventScroll:true})}catch(er){}res(v)};
 const kd=e=>{e.stopImmediatePropagation();const b=[...d.querySelectorAll('button')],i=b.indexOf(document.activeElement);if(e.key==='Escape'||e.key==='GoBack'||e.key==='BrowserBack'){e.preventDefault();tutup('')}
  else if(['Tab','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();b[(i+1)%b.length].focus()}};
 const me=ASK={tutup};addEventListener('keydown',kd,true);
 d.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(b)tutup(b.dataset.a);else if(e.target===d)tutup('')});
 d.querySelector('[data-a=tidak]').focus()})}

/* ---------- data: bentuk penuh, banding, gabung ---------- */
const SKEY=['mats','avail','warna','handles','addons','company','styleText','exText','customEx','customSty','customOpt','hideTv','cover','exCfg','pos','tv'];
const sama=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* settings dari server / peranti → bentuk penuh (nilai asal diisi), supaya boleh dibanding sama rata */
function norm(s){s=s||{};const own=s.mats||{},nn=x=>String(x||'').toLowerCase().replace(/[^a-z0-9]/g,''),mats={...clone(DEF.M),...clone(own)};
 for(const k of Object.keys(DEF.M))if(!own[k]&&Object.keys(own).some(j=>j!==k&&nn(own[j]&&own[j].n)===nn(DEF.M[k].n)))delete mats[k];
 const o={mats,avail:Object.fromEntries(CATS.map(c=>[c,s.avail&&s.avail[c]?[...s.avail[c]]:Object.keys(mats)])),warna:clone(s.warna||DEF.WARNA),handles:clone(s.handles||DEF.HANDLE),addons:clone(s.addons||DEF.ADDON),company:{...DEF.COMPANY,...(s.company||{})}};
 for(const k of ['styleText','exText','customEx','customSty','customOpt','hideTv','cover','exCfg','pos'])o[k]=clone(s[k]||{});
 o.tv={...TVDEF,...(s.tv||{})};return clone(o)}
const kongsi=d=>clone(Object.fromEntries(SKEY.map(k=>[k,d[k]])));
const objek=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
/* senarai pendek yang susunannya tak penting: gabung ikut tambah / buang */
const SETP=/^avail\/|\/wx$|^exCfg\/.*\/[mh]$|\/for$|^customOpt\//;
/* gabung 3 hala: asal (sebelum aku ubah), aku, dia. Bahagian berbeza digabung; tempat yang sama → conf */
function gabung(b,m,t,p,conf,pilih){
 if(sama(m,t)||sama(t,b))return m;if(sama(m,b))return t;
 if(objek(m)&&objek(t)){b=objek(b)?b:{};const o={};for(const k of [...new Set([...Object.keys(m),...Object.keys(t)])]){const B=k in b,A=k in m,T=k in t;
   if(A&&T)o[k]=gabung(b[k],m[k],t[k],p?p+'/'+k:k,conf,pilih);
   else if(A){if(!B||!sama(m[k],b[k]))o[k]=m[k]}   /* dia padam: ikut, kecuali aku ubah */
   else if(!B||!sama(t[k],b[k]))o[k]=t[k]}          /* aku padam: ikut, kecuali dia ubah */
  return o}
 if(Array.isArray(m)&&Array.isArray(t)){b=Array.isArray(b)?b:[];
  if(SETP.test(p)){const o=m.filter(x=>t.includes(x)||!b.includes(x));for(const x of t)if(!o.includes(x)&&!b.includes(x))o.push(x);return o.length?o:m}
  const all=[...b,...m,...t];if(all.length&&all.every(objek)){const peta=L=>{const n={},o={};for(const x of L){let k='='+(x.id||x.key||x.n||'');n[k]=(n[k]||0)+1;if(n[k]>1)k+='#'+n[k];o[k]=x}return o};
   return Object.values(gabung(peta(b),peta(m),peta(t),p,conf,pilih))}}
 conf.push({p,m,t});return pilih==='dia'?t:m}
const NMK={company:'Maklumat syarikat',tv:'Paparan TV / muzik',warna:'Warna',handles:'Handle',addons:'Item tambahan',styleText:'Keterangan gaya',customSty:'Gaya',exText:'Teks design',customEx:'Design baru',cover:'Gambar utama',pos:'Kedudukan gambar',exCfg:'Material design',mats:'Material',avail:'Material',hideTv:'Tunjuk di TV',customOpt:'Pilihan gaya'};

/* ---------- simpan sendiri ---------- */
/* PEND: perubahan yang belum sampai ke Google. Disimpan dalam peranti serta-merta, jadi app ditutup / internet putus pun tak hilang */
let PEND=ls.get('myr-draf',null),BASE=null,MUSOLD=ls.get('myr-lagu-lama','');
const SV={s:PEND?'e':'',msg:'',at:'',run:null,tm:0,conf:null};
function setPend(p){PEND=p;if(p)ls.set('myr-draf',p);else try{localStorage.removeItem('myr-draf')}catch(er){}}
/* logo MYR ikut musim: lib/musim.js */
function logoSet(d,t){const r=MYRMusim.ubah(draft.tv,d,t);if(typeof r==='string'){toast(r);setRender();return}if(!r)return;TV=tvEf(draft.tv);touch(400);setRender();if(window.MYRNK&&MYRNK.logo)MYRNK.logo()}
function touch(ms){if(!draft)return;clearTimeout(touch.t);SV.s='e';stat();touch.t=setTimeout(catat,200);clearTimeout(SV.tm);SV.tm=setTimeout(simpan,ms||1200)}
/* tulis draf ke peranti */
function catat(){clearTimeout(touch.t);if(!draft)return;const mine=kongsi(draft);if(sama(mine,BASE)){setPend(null);if(!SV.run&&SV.s==='e')SV.s='';stat();return}
 setPend({api:API(),base:BASE,mine});SET={...SET,v:1,...mine};ls.set('myr-set',SET)}
async function kirim(action,body){const r=await fetch(API(),{method:'POST',body:JSON.stringify({...body,action,pin:LOCAL.pin,by:LOCAL.sales.n||'-'})});return r.json()}
/* hantar perubahan. true = semua dah sampai */
function simpan(){clearTimeout(SV.tm);if(draft)catat();if(!PEND)return Promise.resolve(true);if(SV.run)return SV.run.then(()=>PEND?simpan():true);
 if(!API()||!LOCAL.pin){SV.s='';/* peranti ini sahaja */if(!API()){if(draft)BASE=kongsi(draft);setPend(null)}pakai();stat();return Promise.resolve(false)}
 if((PEND.api||'')!==API())return Promise.resolve(false);
 SV.s='s';stat();const job=simpan0().catch(er=>{SV.s='x';SV.msg=er.message==='pin'?'PIN salah. Perubahan masih ada di sini.':navigator.onLine===false?'Tiada internet. Perubahan masih ada di sini.':'Tak dapat simpan. Perubahan masih ada di sini.';SV.pin=er.message==='pin';return false}).then(ok=>{SV.run=null;stat();return ok});
 return SV.run=job}
async function simpan0(){const{base,mine}=PEND;let j=await (await fetch(API()+'?action=settings',{cache:'no-store'})).json(),pilih='';if(!j.ok)throw new Error(j.error||'ralat');
 /* Code.gs lama boleh pulangkan kosong sekejap semasa staff lain menyimpan: tunggu dan baca semula */
 const kosong=()=>!(j.settings||{}).v&&!sama(base,norm({}));if(kosong()){await new Promise(z=>setTimeout(z,1800));j=await (await fetch(API()+'?action=settings',{cache:'no-store'})).json();if(!j.ok)throw new Error(j.error||'ralat')}
 for(let k=0;k<5;k++){const raw=j.settings||{},dia=kosong()?clone(base):norm(raw);let conf=[],out=gabung(base,mine,dia,'',conf,pilih);
  if(conf.length&&!pilih){if(!setOn()){SV.s='c';SV.conf=conf;toast('Staff lain ubah Settings yang sama. Buka Settings untuk pilih.',5000);return false}
   const a=await ask({h:'Staff lain ubah benda yang sama',p:confTxt(conf),ya:'Guna yang aku',tidak:'Guna yang dia',merah:0});if(!a){SV.s='c';SV.conf=conf;return false}
   pilih=a==='ya'?'aku':'dia';conf=[];out=gabung(base,mine,dia,'',conf,pilih)}
  for(const c of CATS)if(!out.avail[c]||!out.avail[c].filter(id=>out.mats[id]).length)out.avail[c]=[...mine.avail[c]];
  const send={...raw,v:1,...out};
  if(!sama(out,dia)||!raw.v){const r=await kirim('saveSettings',{settings:send,rev:j.rev});if(!r.ok){if(r.error==='rev'){j=r;continue}throw new Error(r.error||'ralat')}}
  siap(send,out,mine);return true}
 throw new Error('sibuk')}
function confTxt(L){const t=v=>typeof v==='string'||typeof v==='number'?`"${esc(String(v).slice(0,60))}"`:'';
 return L.slice(0,3).map(c=>`<b>${esc(NMK[c.p.split('/')[0]]||'Settings')}</b>${t(c.m)||t(c.t)?`<br>Aku: ${t(c.m)||'(kosong)'}<br>Dia: ${t(c.t)||'(kosong)'}`:''}`).join('<br>')+(L.length>3?`<br>dan ${L.length-3} lagi`:'')+'<br>Perubahan lain tetap digabung.'}
/* server dah terima: SET baru, dan sambung apa-apa yang ditaip semasa menghantar */
function siap(send,out,mine){SET=send;SYNC.sig=JSON.stringify(send);SYNC.state='ok';SYNC.at=Date.now();
 if(draft){const kini=kongsi(draft),baru=gabung(mine,kini,out,'',[],'aku'),beza=!sama(baru,kini);BASE=out;
  if(beza){Object.assign(draft,clone(baru));TV=tvEf(draft.tv)}
  if(sama(baru,out))setPend(null);else{setPend({api:API(),base:out,mine:baru});SV.tm=setTimeout(simpan,1200)}
  if(beza)setRender()}
 else setPend(null);
 ls.set('myr-set',PEND?{...SET,...PEND.mine}:SET);SV.s=PEND?'e':'ok';SV.at=jam();SV.conf=null;pakai();syncBadge();
 /* lagu lama dipadam HANYA selepas lagu baru yang diupload memang dah disimpan */
 if(MUSOLD&&MUSOLD!==musId(out.tv.music)&&musId(out.tv.music)){const id=MUSOLD;MUSOLD='';ls.set('myr-lagu-lama','');post('delete',{id}).then(()=>toast('Lagu lama dipadam dari Google Drive.',3500)).catch(()=>{})}}
/* guna settings baru dalam app. Lukis karusel hanya bila Settings ditutup (ringan) */
let KOTOR=0;
function pakai(){KOTOR=1;apply();if(draft)applySty(draft.customSty);if(!setOn())lukis()}
function lukis(){if(!KOTOR)return;KOTOR=0;apply();render();musicSync();try{if(window.MYRNK)MYRNK.refresh()}catch(er){}}
/* ubah settings dari mana-mana (cth upload siap selepas Settings ditutup) */
function ubah(fn){const buka=!!draft;if(!buka)mulaDraf();fn(draft);TV=tvEf(draft.tv);catat();if(buka){touch(50);setRender()}else{draft=null;simpan().then(()=>{if(!setOn())lukis()})}}
function mulaDraf(){BASE=PEND?PEND.base:norm(SET);draft={...clone(PEND?PEND.mine:BASE),local:clone(LOCAL)};TV=tvEf(draft.tv)}
/* settings dari server (pull). false = jangan guna sekarang, sebab ada perubahan yang sedang ditaip */
let URLBARU=0;
function terima(raw){if(!raw.v&&SET.v&&!URLBARU)return false;URLBARU=0;if(draft){if(PEND||!sama(kongsi(draft),BASE))return false;SET=raw;ls.set('myr-set',SET);const b=norm(raw),beza=!sama(b,BASE);BASE=b;if(beza){Object.assign(draft,clone(b));pakai();TV=tvEf(draft.tv);setRender()}return true}
 SET=PEND?{...raw,...gabung(PEND.base,PEND.mine,norm(raw),'',[],'aku')}:raw;ls.set('myr-set',SET);apply();musicSync();render();if(window.MYRNK)MYRNK.refresh();return true}
addEventListener('online',()=>{if(PEND&&!SV.run)simpan()});
addEventListener('pagehide',()=>{if(draft)catat()});
addEventListener('beforeunload',e=>{if(draft)catat();if(UP.on){e.preventDefault();e.returnValue=''}});

function stat(){const e=$('setst');if(!e)return;const api=!!API();let c='',t='',b='';
 if(!api){c='off';t='Belum disambung. Simpan dalam peranti ni sahaja';b=['go','Sambung']}
 else if(!LOCAL.pin){c='b';t='PIN belum diisi. Simpan dalam peranti ni sahaja';b=['go','Isi PIN']}
 else if(SV.s==='e'){c='b';t='Belum simpan…'}else if(SV.s==='s'){c='b';t='Menyimpan…'}
 else if(SV.s==='x'){c='x';t=SV.msg;b=SV.pin?['go','Isi PIN']:['cuba','Cuba lagi']}
 else if(SV.s==='c'){c='x';t='Staff lain ubah benda yang sama';b=['cuba','Pilih']}
 else t=SV.s==='ok'?'Sudah simpan '+SV.at:'Semua perubahan sudah disimpan';
 const k=c+t;if(e.dataset.k===k)return;e.dataset.k=k;e.className='sst '+c;e.innerHTML=`<i aria-hidden="true"></i><span>${esc(t)}</span>${b?`<button type="button" data-st="${b[0]}">${b[1]}</button>`:''}`}
$('setst').addEventListener('click',ev=>{const b=ev.target.closest('[data-st]');if(!b)return;ev.stopPropagation();if(b.dataset.st==='cuba')simpan();else pergi({g:'goo',f:API()?'[data-sp="local.pin"]':'[data-sp="local.api"]'})});

/* ---------- buka, tutup, kembali ---------- */
function openSet(){if(DEV!=='tv'&&API()&&!LOCAL.pin){pinGate();return}openSet0()}
let SPUSH=false;
function openSet0(){if(setOn())return;SQ=null;openH=openA=-1;advMed=0;openMat='';mulaDraf();
 if(DEV==='tv'&&!['tv','goo','app','adv'].includes(stab))stab='goo';if(DEV!=='phone'&&!stab)stab='des';
 $('setdlg').hidden=false;document.body.style.overflow='hidden';setRender();sheetFocus('setdlg');
 if(DEV!=='tv')try{history.pushState({set:1},'');SPUSH=true}catch(er){SPUSH=false}
 if(PEND)simpan()}
function closeSet(fromPop){if(!setOn())return;if(ASK)ASK.tutup('');if($('setbody').contains(document.activeElement))document.activeElement.blur();
 catat();const ada=!!PEND;draft=null;TV=tvEf(SET.tv);
 if(MED.au)MED.au.pause();closeSheets();desOpen='';styForm=0;openMat='';if(DEV==='phone')stab='';KOTOR=1;lukis();
 if(ada)simpan().then(ok=>{if(!ok&&API()&&LOCAL.pin&&SV.s==='x')toast(SV.pin?'PIN salah. Perubahan belum dihantar: buka Settings → Sambungan Google.':'Perubahan belum sampai ke Google. App cuba lagi sendiri.',6000)});
 if(SPUSH&&!fromPop){SPUSH=false;SKIPPOP++;try{history.back()}catch(er){SKIPPOP--}}SPUSH=false}
/* satu langkah ke belakang dalam Settings. false = dah di luar sekali */
function langkah(){if(ASK){ASK.tutup('');return true}const pd=document.querySelector('.posdlg,.fotodlg');if(pd){(pd.querySelector('[data-pc]')||pd).click();return true}
 if(SQ!==null){SQ=null;setRender();$('setcr').focus();return true}
 let f='';if(openH>=0){f=`[data-uh="${openH}"]`;openH=-1}else if(openA>=0){f=`[data-ua="${openA}"]`;openA=-1}
 else if(stab==='mat'&&openMat){f=`[data-om="${openMat}"]`;openMat=''}else if(stab==='des'&&styForm){styForm=0;NSF=null;f='[data-addsty]'}
 else if(stab==='des'&&desOpen){f=`[data-dopen="${CSS.escape(desOpen)}"]`;desOpen=''}else if(stab==='adv'&&advMed){advMed=0;f='[data-med]'}
 else if(DEV==='phone'&&stab){f=`[data-g="${stab}"]`;stab=''}else return false;
 setRender();fokus(f,1);return true}
function setBack(fromPop){if(!setOn())return;if(!langkah())closeSet(fromPop);else if(fromPop){try{history.pushState({set:1},'');SPUSH=true}catch(er){}}}
function fokus(sel,tengah){requestAnimationFrame(()=>{const e=sel&&$('setdlg').querySelector(sel);if(!e)return;try{e.focus({preventScroll:true})}catch(er){}if(tengah)e.scrollIntoView({block:'center'})})}
$('setbk').addEventListener('click',ev=>{ev.stopPropagation();setBack()});
$('setdlg').querySelector('[data-setx]').addEventListener('click',ev=>{ev.stopPropagation();closeSet()});
$('setdlg').addEventListener('click',ev=>{if(ev.target.id==='setdlg')closeSet()});
$('setcr').addEventListener('click',ev=>{ev.stopPropagation();SQ=SQ===null?'':null;setRender();if(SQ!==null)$('setq').focus()});
$('setq').addEventListener('input',ev=>{SQ=ev.target.value;setRender()});

/* PIN */
let pinBack=null;
function pinGate(){let d=$('pindlg');pinBack=document.activeElement;
 if(!d){d=document.createElement('div');d.id='pindlg';d.className='pindlg';d.hidden=true;d.innerHTML=`<form class="pincard" role="dialog" aria-modal="true" aria-labelledby="pint" novalidate>
  <span class="pinic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" fill="none" stroke="currentColor" stroke-width="1.9"/></svg></span>
  <h2 id="pint">Masuk Settings</h2><p class="pinsub">Masukkan PIN pasukan. Peranti ni akan ingat PIN, jadi lepas ni terus masuk tanpa PIN.</p>
  <label class="fld">PIN pasukan<input id="pinin" type="password" autocomplete="current-password" required></label>
  <p class="pinerr" id="pinerr" role="alert"></p>
  <div class="pinact"><button type="button" class="btn ghost" data-pinx>Batal</button><button type="submit" class="btn dark" id="pingo">Masuk</button></div></form>`;
  document.body.appendChild(d);
  d.addEventListener('click',ev=>{if(ev.target===d||ev.target.closest('[data-pinx]'))pinClose()});
  d.querySelector('form').addEventListener('submit',async ev=>{ev.preventDefault();const inp=$('pinin'),er=$('pinerr'),go=$('pingo'),v=inp.value.trim();
   if(!v){er.textContent='Isi PIN dulu.';inp.focus();return}
   go.disabled=true;go.textContent='Menyemak…';er.textContent='';
   try{const r=await fetch(API(),{method:'POST',body:JSON.stringify({action:'check',pin:v,by:LOCAL.sales.n||'-'})});const j=await r.json();
    if(j.ok){LOCAL={...LOCAL,pin:v};ls.set('myr-local',LOCAL);try{syncBadge();setTimeout(pull,50)}catch(e){}pinClose(true);openSet0();toast('PIN betul. Peranti ni dah diingat.')}
    else{er.textContent=j.error==='pin'?'PIN salah. Cuba lagi.':'Tak dapat semak PIN: '+(j.error||'ralat');inp.select()}}
   catch(e){er.textContent='Tak dapat semak PIN. Semak internet dan cuba lagi.'}
   go.disabled=false;go.textContent='Masuk'})}
 $('pinerr').textContent='';$('pinin').value='';d.hidden=false;requestAnimationFrame(()=>$('pinin').focus())}
function pinClose(ok){const d=$('pindlg');if(d)d.hidden=true;if(!ok&&pinBack&&pinBack.focus)pinBack.focus()}
/* ===== Laras gambar: seret untuk alih, zum, atau tunjuk penuh. Bingkai ikut bentuk kad karusel ===== */
function posEdit(id,back){draft.pos=draft.pos||{};const P0=draft.pos[id]||{};let x=pnum(P0.x),y=pnum(P0.y),z=+P0.z||1,f=P0.f?1:0;
 const ar=SH.w&&SH.h&&innerWidth>=700?SH.w/SH.h:1/.6;
 const d=document.createElement('div');d.className='pindlg posdlg';d.innerHTML=`<div class="pincard poscard" role="dialog" aria-modal="true" aria-labelledby="post">
  <h2 id="post">Laras gambar</h2><p class="pinsub">Seret gambar untuk pilih bahagian yang nak ditunjuk. Bingkai ni sama bentuk dengan kad karusel.</p>
  <div class="posfr" style="aspect-ratio:${ar.toFixed(3)}" tabindex="0" aria-label="Kawasan gambar. Anak panah untuk alih, + dan - untuk zum"><img src="${esc(img(id,1600))}" alt="" draggable="false"><span class="posgrid" aria-hidden="true"></span></div>
  <div class="posctl"><label class="poszm">Zum<input type="range" min="100" max="250" step="1" value="${Math.round(z*100)}" aria-label="Zum"><output>${Math.round(z*100)}%</output></label>
   <label class="ad sm"><input type="checkbox" ${f?'checked':''}><span>Tunjuk penuh (tak potong)</span></label></div>
  <div class="pinact"><button type="button" class="btn ghost" data-pr>Set semula</button><span style="flex:1"></span><button type="button" class="btn ghost" data-pc>Batal</button><button type="button" class="btn dark" data-ps>Siap</button></div></div>`;
 document.body.appendChild(d);const fr=d.querySelector('.posfr'),im=fr.querySelector('img'),rg=d.querySelector('input[type=range]'),out=d.querySelector('output'),ck=d.querySelector('input[type=checkbox]');
 const paint=()=>{fr.classList.toggle('fit',!!f);im.style.cssText=`--ox:${x}%;--oy:${y}%;--z:${z}`;rg.disabled=!!f;out.textContent=Math.round(z*100)+'%'};paint();
 const ovr=()=>{const W=fr.clientWidth,H=fr.clientHeight,nw=im.naturalWidth||W,nh=im.naturalHeight||H,s=Math.max(W/nw,H/nh)*z;return [Math.max(1,nw*s-W),Math.max(1,nh*s-H)]};
 let dr=null;fr.addEventListener('pointerdown',e=>{if(f)return;dr={px:e.clientX,py:e.clientY,x,y};fr.setPointerCapture(e.pointerId);fr.classList.add('drag')});
 fr.addEventListener('pointermove',e=>{if(!dr)return;const[ox,oy]=ovr();x=Math.max(0,Math.min(100,dr.x-(e.clientX-dr.px)/ox*100));y=Math.max(0,Math.min(100,dr.y-(e.clientY-dr.py)/oy*100));paint()});
 const up=()=>{dr=null;fr.classList.remove('drag')};fr.addEventListener('pointerup',up);fr.addEventListener('pointercancel',up);
 fr.addEventListener('wheel',e=>{if(f)return;e.preventDefault();z=Math.max(1,Math.min(2.5,z-e.deltaY*.0015));rg.value=Math.round(z*100);paint()},{passive:false});
 rg.addEventListener('input',()=>{z=rg.value/100;paint()});ck.addEventListener('change',()=>{f=ck.checked?1:0;paint()});
 const close=save=>{if(save){if(x===50&&y===50&&z===1&&!f)delete draft.pos[id];else draft.pos[id]={x:Math.round(x),y:Math.round(y),z:+z.toFixed(2),f};touch();setRender()}
  d.remove();removeEventListener('keydown',kd,true);const t=$('setbody').querySelector(`[data-foto="${CSS.escape(id)}"]`)||back;if(t&&t.focus)t.focus()};
 const kd=e=>{e.stopImmediatePropagation();const k=e.key;if(k==='Escape'){e.preventDefault();close(false);return}
  if(document.activeElement===fr&&!f){const st=e.shiftKey?10:2;if(k==='ArrowLeft')x=Math.max(0,x-st);else if(k==='ArrowRight')x=Math.min(100,x+st);else if(k==='ArrowUp')y=Math.max(0,y-st);else if(k==='ArrowDown')y=Math.min(100,y+st);else if(k==='+'||k==='=')z=Math.min(2.5,z+.05);else if(k==='-')z=Math.max(1,z-.05);else return;e.preventDefault();rg.value=Math.round(z*100);paint()}};
 addEventListener('keydown',kd,true);
 d.addEventListener('click',e=>{if(e.target===d)close(false);else if(e.target.closest('[data-pc]'))close(false);else if(e.target.closest('[data-ps]'))close(true);else if(e.target.closest('[data-pr]')){x=50;y=50;z=1;f=0;ck.checked=false;rg.value=100;paint()}});
 requestAnimationFrame(()=>fr.focus())}
/* tab "Settings" di bar kategori muka hadapan (web/telefon), selepas Material */
function addSetTab(nav){if(!nav||DEV==='tv')return;let b=nav.querySelector('[data-settab]');
 if(!b){b=document.createElement('button');b.type='button';b.dataset.settab='';b.className='settab';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Settings');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 2.8v2.6M12 18.6v2.6M21.2 12h-2.6M5.4 12H2.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8M18.5 18.5l-1.8-1.8M7.3 7.3L5.5 5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg><span>Settings</span>'}
 if(nav.lastElementChild!==b)nav.appendChild(b)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-settab]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();openSet()},true);
/* ---------- alat ---------- */
const opt=(list,v)=>list.map(([k,n])=>`<option value="${k}" ${k===v?'selected':''}>${n}</option>`).join('');
function setPath(o,path,val){const ks=path.split('.');let x=o;for(let i=0;i<ks.length-1;i++){const k=ks[i];if(x[k]==null)x[k]=/^\d+$/.test(ks[i+1])?[]:{};x=x[k]}x[ks[ks.length-1]]=val}
function getPath(o,path){return path.split('.').reduce((x,k)=>x==null?x:x[k],o)}
const inp=(path,label,ph,type)=>`<label class="fld">${label}<input data-sp="${path}" value="${esc(getPath(draft,path)??'')}" ${ph?`placeholder="${esc(ph)}"`:''} ${type?`type="${type}"`:''}></label>`;
const withCoverD=(p,l)=>{const c=(draft&&draft.cover||{})[p];if(!c)return l;const i=l.findIndex(x=>x.id===c);return i>0?[l[i],...l.slice(0,i),...l.slice(i+1)]:l};
function cfgEff(c,y,d,path){
 const cf=draft.exCfg[path]||{},e=y.exBase[d.custom?d.base:y.exBase.findIndex(b=>b.key===d.key)]||y.exBase[0];
 const av=(draft.avail[c]||Object.keys(draft.mats)).filter(k=>draft.mats[k]);
 let dm=[...new Set(e.m||y.m||[])].filter(k=>av.includes(k));if(!dm.length)dm=av;
 const dh=(()=>{const want=e.hl?'hl':e.h==='#c9a54a'?'gold':'hitam';const h=draft.handles.find(h=>want==='hl'?h.k==='hl':h.id.includes(want))||draft.handles[0];return h?[h.id]:[]})();
 return {av,m:cf.m&&cf.m.length?cf.m:dm,h:cf.h&&cf.h.length?cf.h:dh,own:!!(cf.m&&cf.m.length||cf.h&&cf.h.length)};
}
function cfgHtml(c,y,d,path){
 const f=cfgEff(c,y,d,path),mN=f.m.map(k=>(draft.mats[k]||{}).n).filter(Boolean),hN=f.h.map(id=>(draft.handles.find(h=>h.id===id)||{}).n).filter(Boolean);
 const dd=(kind,label,names,items)=>`<details class="dd2" data-dd="${esc(path)}|${kind}"${openDD===path+'|'+kind?' open':''}><summary><span class="dl">${label}</span><span class="dv">${esc(names.join(', '))}</span><em>${names.length}</em></summary><div class="ddo">${items}</div></details>`;
 return `<div class="g2 cfg2">
  ${dd('m','Material sesuai',mN,f.av.map(k=>`<button class="opt2" data-cfm="${esc(path)}|${k}" aria-pressed="${f.m.includes(k)}"><span class="ck"></span><span><b>${esc(draft.mats[k].n)}</b><small>${esc(draft.mats[k].sub||'')}</small></span></button>`).join(''))}
  ${dd('h','Handle sesuai',hN,draft.handles.map(h=>{const p=phHandle(h);return `<button class="opt2" data-cfh="${esc(path)}|${h.id}" aria-pressed="${f.h.includes(h.id)}"><span class="ck"></span>${p?`<img src="${esc(img(p.id,120))}" alt="">`:`<i style="background:${esc(h.c||'#333')}"></i>`}<span><b>${esc(h.n)}</b><small>${esc(h.t||'')}</small></span></button>`}).join(''))}
 </div>${f.own?`<button class="lnk rst" data-cfr="${esc(path)}">Kembali ke pilihan asal</button>`:''}`;
}
/* baca borang gaya */
const nsNew=()=>({n:'',t:'',tag:'',base:'',b:[],a:[],m:[],h:'',c:'#f2f0ec'});
/* baca borang + Gaya sebelum lukis semula (supaya pilihan tak hilang) */
function nsRead(){const B=$('setbody'),f=NSF||(NSF=nsNew());if(!B||!$('nsn'))return f;const v=n=>[...B.querySelectorAll(`input[name=${n}]:checked`)].map(i=>i.value);
 f.n=$('nsn').value.trim();f.t=$('nst').value.trim();f.tag=(B.querySelector('input[name=nstag]:checked')||{}).value||'';f.base=$('nsb').value;f.b=v('nsbt');f.a=v('nsad');f.m=v('nsm');f.h=$('nsh').value;f.c=$('nsc').value;return f}
function mat3dEd(id,m,p){const B=window.MYRMaterial&&MYRMaterial.base?MYRMaterial.base(id,m.n):null;
 if(!B)return `<p class="mehint">Paparan 3D: tiada model 3D untuk material ni lagi. Kelebihan, bar penilaian dan kalis banjir tetap dipakai di halaman produk.</p>`;
 const cur=B.L.map((d,i)=>{const x=(m.lap||[])[i];return [(x&&x[0])||d[0],(x&&x[1])||d[1]]});
 return `<div class="me3d"><p class="mehint"><b>Paparan 3D Material</b> (tab Material &amp; butang "Lihat lapisan dalaman"). Nama, kalis banjir, kelebihan dan bar penilaian di atas pun keluar di sana. Model 3D: ${esc(B.n)}, ${B.L.length} lapisan.</p>
   ${inp(p+'.teras','Teras / papan (baris "+ ..." di bawah nama)',B.core)}
   <label class="fld">Lapisan 3D (format "Tajuk: penerangan", satu baris satu lapisan, ikut susunan dari lapisan 1 hingga ${B.L.length})<textarea data-spd="${p}.lap" rows="${Math.min(B.L.length+1,8)}">${esc(cur.map(r=>r.join(': ')).join('\n'))}</textarea></label></div>`}

/* ---------- kumpulan ---------- */
const iko=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const SG=[['des','Gambar & design','Upload gambar, nama design, tunjuk di TV',iko('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 17l5-5 4 4 3-3 4 4"/>')],
 ['mat','Material & warna','Material, warna, handle, item tambahan',iko('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>')],
 ['tv','Paparan TV','Tema, laju karusel, QR semua katalog',iko('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>')],
 ['mus','Muzik','Lagu latar TV dan kuat bunyi',iko('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>')],
 ['bro','Brochure','Nama dan telefon sales, maklumat syarikat',iko('<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>')],
 ['goo','Sambungan Google','PIN pasukan dan uji sambungan',iko('<path d="M7 18a4.5 4.5 0 01-.5-9A6 6 0 0118 10a4 4 0 010 8z"/>')],
 ['app','App & kemas kini','Versi, muat turun, gambar dalam peranti',iko('<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14"/>')],
 ['adv','Lanjutan','URL Google, bersihkan Drive, jenis peranti',iko('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>')]];
const sgAda=()=>DEV==='tv'?SG.filter(g=>['tv','goo','app','adv'].includes(g[0])):SG;
/* carian: [apa, perkataan lain, ke mana, fokus] */
const SIX=[['Upload gambar design','gambar video foto tambah',{g:'des'}],['Nama dan keterangan design','tajuk ubah nama',{g:'des'}],['Tunjuk design di TV','sorok papar',{g:'des'}],['Gambar utama','bintang cover muka depan',{g:'des'}],['Laras kedudukan gambar','potong zum crop',{g:'des'}],['Design baru','tambah',{g:'des',f:'[data-addex]'}],['Gaya baru','tambah minimalis japandi',{g:'des',f:'[data-addsty]'}],['Lokasi rumah, tahun siap dan tag','alamat pelanggan',{g:'des'}],
 ['Material dan kelebihan','melamine hpl spesifikasi amaran bar penilaian',{g:'mat',s:'mat'}],['Warna dan gambar swatch','cat laminate kod palet kayu',{g:'mat',s:'mat'}],['Kalis banjir','air',{g:'mat',s:'mat'}],['Lapisan 3D material','teras papan',{g:'mat',s:'mat'}],['Handle','pemegang tombol',{g:'mat',s:'han'}],['Item tambahan','addon top sinki',{g:'mat',s:'itm'}],
 ['Tema paparan','tema karusel kad banner besar kipas pentas menu penuh skrin tv',{g:'tv'}],['Latar cerah atau gelap','light dark putih hitam tema',{g:'tv',f:'[data-cerah]'}],['Laju karusel','masa berhenti saat gerak',{g:'tv',f:'[data-tvs="hold"]'}],['Google Review','ulasan bintang qr kad kembar penutup baris logo animasi',{g:'tv',f:'[data-rv]'}],['Logo MYR ikut musim','logo hidup gaya neon kabinet animasi banjir salji',{g:'tv',f:'[data-lg="on"]'}],['Tarikh musim dan cuti sekolah','raya puasa haji cina deepavali kalendar tarikh',{g:'tv',f:'[data-lgy]'}],['QR semua katalog','scan imbas kod',{g:'tv',f:'[data-qrall]'}],
 ['Lagu latar TV','muzik mp3 upload',{g:'mus'}],['Kuat bunyi','volume muzik',{g:'mus',f:'[data-tvs="vol"]'}],
 ['Nama dan telefon sales','saya brochure whatsapp',{g:'bro'}],['Alamat dan telefon syarikat','showroom kilang brochure',{g:'bro',f:'[data-sp="company.nama"]'}],
 ['PIN pasukan','kata laluan',{g:'goo',f:'[data-sp="local.pin"]'}],['Uji sambungan','internet google putus',{g:'goo',f:'[data-test]'}],['Sambung peranti lain dengan QR','phone tablet baru',{g:'goo'}],
 ['Versi app dan kemas kini','update baru',{g:'app'}],['Muat semula gambar','gambar lama dalam peranti',{g:'app',f:'[data-regal]'}],
 ['Padam video dan lagu lama','media drive ruang bersih',{g:'adv',m:1}],['URL sambungan Google','link exec apps script',{g:'adv',f:'[data-sp="local.api"]'}],['Jenis peranti','tv showroom telefon',{g:'adv',f:'[data-sp="local.tvMode"]'}],['Link lawatan 360°','kilang vr',{g:'adv',f:'[data-sp="company.vr"]'}],['Tetapan karusel asal','reset set semula',{g:'adv',f:'[data-tvr]'}]];
function cari(q){const w=q.toLowerCase().split(/\s+/).filter(Boolean),ok=t=>w.every(x=>t.toLowerCase().includes(x)),ada=sgAda().map(g=>g[0]);
 const L=SIX.filter(x=>ada.includes(x[2].g)&&ok(x[0]+' '+x[1]+' '+SG.find(g=>g[0]===x[2].g)[1])).map(x=>({n:x[0],s:SG.find(g=>g[0]===x[2].g)[1],k:SG.find(g=>g[0]===x[2].g)[3],to:x[2]}));
 if(w.length&&ada.includes('des')){const D=[];for(const id in draft.mats)if(ok(draft.mats[id].n))D.push({n:draft.mats[id].n,s:'Material',k:SG[1][3],to:{g:'mat',s:'mat',o:id}});
  draft.handles.forEach((h,i)=>{if(ok(h.n))D.push({n:h.n,s:'Handle',k:SG[1][3],to:{g:'mat',s:'han',h:i}})});
  for(const c of CATS)S[c].s.forEach((y,si)=>{for(const d of senaraiEx(c,y))if(ok(d.nv+' '+y.n))D.push({n:d.nv,s:`Design · ${S[c].n}, ${y.n}`,k:SG[0][3],to:{g:'des',c,y:si,e:d.key}})});L.push(...D.slice(0,14))}
 return L}
/* pergi ke satu tempat dalam Settings */
function pergi(t){SQ=null;openH=openA=-1;openMat='';desOpen='';styForm=0;stab=t.g;advMed=t.m?1:0;if(t.s)seg=t.s;if(t.o){openMat=t.o;wcur=0}if(t.h!==undefined)openH=t.h;if(t.c){dcat=t.c;dsty=t.y;desOpen=t.e}
 setRender();$('setbody').scrollTop=0;if(t.f){const d=$('setbody').querySelector(t.f);const D=d&&d.closest('details');if(D)D.open=true;fokus(t.f,1)}else fokus(DEV==='phone'?'#setbk':`[data-g="${t.g}"]`)}

/* ---------- lukis ---------- */
const tgl=(attr,on,nm)=>`<label class="tgl"><input type="checkbox" role="switch" ${attr} ${on?'checked':''}><i aria-hidden="true"></i><span class="sr">${esc(nm)}</span></label>`;
const ln=(b,s,act)=>`<div class="sln"><span><b>${b}</b>${s?`<small>${s}</small>`:''}</span>${act}</div>`;
const lipat=(t,h,o)=>`<div class="ed slp"><details ${o||''}><summary>${t}</summary><div class="slb">${h}</div></details></div>`;
function senaraiEx(c,y){const sk=`${c}/${y.id}`,cust=draft.customEx[sk]||[];return [...y.exBase.map(e=>({e,key:e.key,n0:e.n0,t0:e.t0,custom:0})),...cust.map((x,ci)=>({key:x.key,n0:x.n||'Design baru',t0:x.t||'',custom:1,ci,base:+x.base||0}))].map(d=>{const k=`exText.${sk}/${d.key}`;return{...d,path:`${sk}/${d.key}`,nv:d.custom?d.n0:(getPath(draft,k+'.n')||d.n0),tv:d.custom?d.t0:(getPath(draft,k+'.t')||d.t0)}})}
const fotoD=p=>withCoverD(p,G[p]||[]);
const posD=id=>{const k=POS;POS=draft.pos||{};const a=posAttr(id);POS=k;return a};
const kurang=()=>API()&&LOCAL.pin?'':`<div class="ed warnbox"><b>Upload belum boleh.</b> ${API()?'Isi PIN pasukan dulu.':'Sambung Google dulu.'} <button type="button" class="btn dark" data-g="goo">Sambungan Google</button></div>`;
const PLS=iko('<path d="M12 5v14M5 12h14"/>');

const HAL={
des(){applySty(draft.customSty);if(!S[dcat].s[dsty])dsty=0;const y=S[dcat].s[dsty],sk=`${dcat}/${y.id}`,list=senaraiEx(dcat,y),d=desOpen&&!styForm&&list.find(x=>x.key===desOpen);
 if(d)return desSatu(y,sk,d);
 let h=`<div class="spills" role="group" aria-label="Kategori">${CATS.map(c=>`<button type="button" class="spl" data-dcatp="${c}" aria-pressed="${c===dcat}">${esc(S[c].n)}</button>`).join('')}</div>
 <div class="spills" role="group" aria-label="Gaya">${S[dcat].s.map((x,i)=>`<button type="button" class="spl" data-dstyp="${i}" aria-pressed="${i===dsty&&!styForm}">${esc(x.n)}</button>`).join('')}<button type="button" class="spl add" data-addsty aria-pressed="${!!styForm}">+ Gaya</button></div>`;
 if(styForm)return h+gayaBaru(y);
 h+=kurang()+`<div class="sgr">${list.map(x=>{const f=fotoD(x.path),m=f.find(z=>!z.v)||f[0],on=!draft.hideTv[x.path];
  return `<div class="sgc" data-drop="${esc(x.path)}" data-lbl="${esc(x.nv)}"><button type="button" class="sgb" data-dopen="${esc(x.key)}" aria-label="Ubah ${esc(x.nv)}"><span class="sgi">${m?`<img src="${esc(img(m.id,500))}" alt="" loading="lazy"${posD(m.id)}>`:`<em>Belum ada gambar</em>`}</span><span class="sgt"><b>${esc(x.nv)}</b><small>${f.length?f.length+' gambar':'Tiada gambar'}${x.custom?' · design baru':''}</small></span></button>
   <div class="sgq"><span aria-hidden="true">Di TV</span>${tgl(`data-tv="${esc(x.path)}"`,on,`Tunjuk ${x.nv} di TV`)}</div><button type="button" class="btn ghost" data-upex="${esc(x.path)}" data-lbl="${esc(x.nv)}" aria-label="Tambah gambar ${esc(x.nv)}">${PLS}Gambar</button></div>`}).join('')}</div>
 <button type="button" class="btn dark" data-addex="${sk}">${PLS}Design baru</button>`;
 const ci=(draft.customSty[dcat]||[]).findIndex(x=>x.id===y.id);
 return h+lipat(`Gaya ${esc(y.n)}`,`${ci>=0?`<div class="g2"><label class="fld">Nama gaya<input data-sp="customSty.${dcat}.${ci}.n" data-styn value="${esc(y.n)}"></label><label class="fld">Label kecil<select data-sp="customSty.${dcat}.${ci}.tag">${['','Baru','Trend 2026','Popular','Paling laku'].map(t=>`<option value="${t}" ${t===(y.tag||'')?'selected':''}>${t||'Tiada'}</option>`).join('')}</select></label></div>`:''}<label class="fld">Keterangan gaya<textarea data-sp="styleText.${sk}" rows="2">${esc(draft.styleText[sk]||y.t0)}</textarea></label>${ci>=0?`<button type="button" class="btn ghost" data-delsty="${ci}">Padam gaya ini</button>`:''}`)},
mat(){const sg=[['mat','Material'],['han','Handle'],['itm','Item']];
 if(seg==='mat'&&openMat&&(draft.mats[openMat]||openMat[0]==='@'))return matSatu(openMat);openMat='';
 let h=`<div class="spills" role="group" aria-label="Bahagian">${sg.map(([k,n])=>`<button type="button" class="spl" data-seg="${k}" aria-pressed="${k===seg}">${n}</button>`).join('')}</div>`;
 if(seg==='han')return h+`<div class="ed sls">${draft.handles.map((x,i)=>`<div class="sln"><span class="shi">${hIcon(x)}</span><span><b>${esc(x.n)}</b>${x.t?`<small>${esc(x.t)}</small>`:''}</span><button type="button" class="btn ghost" data-uh="${i}" aria-expanded="${openH===i}" aria-label="Ubah ${esc(x.n)}">${openH===i?'Tutup':'Ubah'}</button><button type="button" class="btn ghost" data-delh="${i}" aria-label="Padam ${esc(x.n)}">Padam</button></div>${openH===i?`<div class="sin"><div class="g2">${inp(`handles.${i}.n`,'Nama')}${inp(`handles.${i}.t`,'Keterangan')}<label class="fld">Rupa<select data-sp="handles.${i}.k">${opt(HK,x.k)}</select></label><label class="fld">Warna<input type="color" data-sp="handles.${i}.c" value="${esc(x.c||'#3a3530')}"></label></div><button type="button" class="btn ghost" data-uph="${i}">Upload gambar handle</button></div>`:''}`).join('')||'<p class="mut">Belum ada handle.</p>'}</div><button type="button" class="btn dark" data-addh>${PLS}Tambah handle</button>`;
 if(seg==='itm')return h+`<div class="ed sls">${draft.addons.map((a,i)=>`<div class="sln"><span><b>${esc(a.n)}</b><small>${CATS.filter(c=>(a.for||[]).includes(c)).map(c=>esc(S[c].k)).join(', ')||'Tiada kategori'}</small></span><button type="button" class="btn ghost" data-ua="${i}" aria-expanded="${openA===i}" aria-label="Ubah ${esc(a.n)}">${openA===i?'Tutup':'Ubah'}</button><button type="button" class="btn ghost" data-dela="${i}" aria-label="Padam ${esc(a.n)}">Padam</button></div>${openA===i?`<div class="sin">${inp(`addons.${i}.n`,'Nama item')}<div class="fld">Ada untuk<div class="spills wrap">${CATS.map(c=>`<label class="spl rad"><input type="checkbox" data-afor="${i}|${c}" ${(a.for||[]).includes(c)?'checked':''}><span>${esc(S[c].k)}</span></label>`).join('')}</div></div>${ln('Ada ruang nota','Staff boleh taip nota untuk item ini',tgl(`data-spb="addons.${i}.note"`,a.note,'Ada ruang nota'))}</div>`:''}`).join('')||'<p class="mut">Belum ada item.</p>'}</div><button type="button" class="btn dark" data-adda>${PLS}Tambah item</button>`;
 const yatim=PAL.filter(([k])=>(draft.warna[k]||[]).length&&!Object.values(draft.mats).some(m=>m.col===k));
 return h+`<div class="ed sls">${Object.keys(draft.mats).map(id=>{const m=draft.mats[id],P=palFrom(id);return `<button type="button" class="sln" data-om="${id}"><span class="smt" style="${P[0]?swStyle(P[0])+';background-size:cover':''}"></span><span><b>${esc(m.n)}</b><small>${esc(m.sub||'')}${m.sub?' · ':''}${P.length} warna</small></span><i class="sgo" aria-hidden="true">›</i></button>`}).join('')}</div><button type="button" class="btn dark" data-addmat>${PLS}Tambah material</button>${yatim.length?`<div class="ed sls"><h3>Palet yang tidak dipakai</h3>${yatim.map(([k,n])=>`<button type="button" class="sln" data-om="@${k}"><span><b>${n}</b><small>${draft.warna[k].length} warna</small></span><i class="sgo" aria-hidden="true">›</i></button>`).join('')}</div>`:''}`},
tv(){const v=draft.tv,rad=(nm,k,val,t)=>`<label class="spl rad"><input type="radio" name="${nm}" data-sp="tv.${k}" value="${val}" ${v[k]===val?'checked':''}><span>${t}</span></label>`;
 return DEV==='tv'?MYRTema.halaman(TV,1):`${MYRTema.halaman(v)}
  ${v.theme!=='asal'?'':`<div class="ed"><p class="flab">Saiz kad</p><div class="spills wrap" role="radiogroup" aria-label="Saiz kad">${rad('tv-card','card','biasa','Biasa')}${rad('tv-card','card','besar','Besar')}</div>${v.card==='besar'?gelang('cardSz','Saiz kad besar',60,100,5,'%','Kecilkan kalau kad terlalu besar untuk TV.'):''}</div>`}
 <div class="ed"><h3>Laju karusel</h3>${gelang('hold','Berhenti pada setiap design',2,30,.5,' saat','')}${gelang('slide','Tukar gambar dalam satu kad',2,15,.5,' saat','')}${ln('Tunjuk semua gambar dulu','Baru bergerak ke design seterusnya',tgl('data-spb="tv.allPics"',v.allPics!==0,'Tunjuk semua gambar dulu'))}</div>
 ${MYRMusim.halaman(v)}
 ${MYRReview.tetapan(v)}
 <div class="ed"><h3>QR semua katalog</h3><p class="mut">Untuk customer yang nak tengok semua design di phone sendiri. QR biasa hanya buka design yang di tengah.</p><button type="button" class="btn ghost" data-qrall>Tunjuk QR</button></div>`},
mus(){const v=draft.tv,gd=/drive\.(usercontent\.)?google/.test(v.music||'');return `<div class="ed">${ln('Main lagu di TV showroom','Phone, tablet dan web tidak main lagu',tgl('data-spb="tv.musicOn"',v.musicOn,'Main lagu di TV showroom'))}${gelang('vol','Kuat bunyi',0,100,5,'%','')}</div>
 <div class="ed"><h3>Lagu sekarang</h3><p class="mut">${gd?'Lagu yang diupload, dalam Google Drive (folder lagu).':v.music==='lagu.mp3'?'Lagu asal app (lagu.mp3).':v.music?'Guna link di bawah.':'Belum ada lagu.'}</p>${kurang()}<button type="button" class="btn dark" data-upmus>Upload lagu baru</button><p class="mut">MP3, M4A, AAC, WAV, OGG, OPUS atau FLAC, maksimum 35 MB. Lagu lama yang diupload dipadam selepas lagu baru disimpan.</p></div>
 ${lipat('Guna link lagu',`<label class="fld">Link fail MP3<input data-sp="tv.music" data-lewat value="${esc(v.music||'')}" placeholder="lagu.mp3 atau https://…/lagu.mp3" inputmode="url" autocomplete="off"></label><p class="mut">Taip lagu.mp3 untuk guna lagu asal app. Link YouTube tidak boleh.</p>`)}`},
bro(){return `<div class="ed"><h3>Saya</h3><p class="mut">Disimpan dalam peranti ini sahaja. Keluar dalam brochure dan link customer.</p><div class="g2">${inp('local.sales.n','Nama sales')}${inp('local.sales.p','No telefon sales','Contoh: 012-345 6789','tel')}</div></div>
 <div class="ed"><h3>Syarikat</h3><p class="mut">Dikongsi dengan semua staff.</p><div class="g2">${inp('company.nama','Nama syarikat')}${inp('company.tel','No telefon syarikat','','tel')}</div>${inp('company.alamat','Alamat showroom')}${inp('company.kilang','Alamat kilang')}</div>`},
goo(){const api=draft.local.api||D.CONFIG.api,url=!api?inpUrl():'';return `<div class="ed">${ln(API()&&LOCAL.pin?'Disambung':API()?'PIN belum diisi':'Belum disambung',API()&&LOCAL.pin?'Perubahan dikongsi dengan semua staff':'Perubahan disimpan dalam peranti ini sahaja','<button type="button" class="btn ghost" data-test>Uji</button>')}<p class="mut" id="conmsg" role="status"></p>${url}<label class="fld">PIN pasukan<input data-sp="local.pin" data-lewat type="password" autocomplete="off" value="${esc(draft.local.pin||'')}"></label><p class="mut">Perlu untuk simpan dan upload. Tekan Uji selepas isi.</p></div>
 ${api&&DEV!=='tv'?lipat('Sambung peranti lain dengan QR',`<div class="sqr">${qrSvg(location.origin+location.pathname+'?sambung='+encodeURIComponent(api))}</div><p class="mut">Scan dengan phone atau tablet lain. Dia terus tersambung, kemudian isi PIN.</p>`):''}`},
app(){return `<div class="ed" id="appv">${appV()}</div><div class="ed" id="appg">${appG()}</div>`},
adv(){if(advMed)return medHtml();const tv=DEV==='tv';return `${tv?'':`<div class="ed">${ln('Bersihkan Drive','Padam video dan lagu yang tidak digunakan','<button type="button" class="btn ghost" data-med>Semak fail</button>')}</div>`}
 <div class="ed"><h3>Peranti ini</h3><p class="mut">Dikesan sebagai ${DEV==='tv'?'TV':DEV==='phone'?'phone':'tablet / web'}.</p><label class="fld">Jenis peranti<select data-sp="local.tvMode">${opt([['auto','Kesan sendiri'],['on','TV showroom (main sahaja)'],['off','Phone / tablet / PC']],draft.local.tvMode||'auto')}</select></label>${inpUrl()}</div>
 ${tv?'':`<div class="ed"><h3>Lain</h3>${inp('company.vr','Link lawatan kilang 360° (kosongkan untuk sorok)','https://…')}${ln('Tetapan karusel asal','Tema, saiz kad dan laju. Lagu tidak disentuh','<button type="button" class="btn ghost" data-tvr>Guna</button>')}</div>`}`}};
const inpUrl=()=>`<label class="fld">URL sambungan Google<input data-sp="local.api" data-lewat value="${esc(draft.local.api||'')}" placeholder="${D.CONFIG.api?'Sudah diisi dalam app. Kosongkan kalau tak pasti':'https://script.google.com/…/exec'}" inputmode="url" autocomplete="off"></label>`;
const gelang=(k,label,min,max,step,unit,hint)=>`<label class="fld rng">${label}<span class="rv"><input type="range" data-tvs="${k}" min="${min}" max="${max}" step="${step}" value="${draft.tv[k]}"><b id="tvv-${k}">${draft.tv[k]}${unit}</b></span>${hint?`<small class="mut">${hint}</small>`:''}</label>`;
const palFrom=id=>{const m=draft.mats[id],P=draft.warna[m.col]||[],x=wxOf(id,m,P);return P.filter(c=>!x.includes(c.n))};
function appV(){const m=window.MYRMuat&&MYRMuat.akhir;return `<h3>Versi app</h3><p class="mut">${esc(APPV)}</p><p id="appm" class="mut" role="status">${m?esc(MYRMuat.teks(m)):''}</p><button type="button" class="btn dark" data-semak>Semak kemas kini</button>`}
function appG(){const n=Object.values(G).reduce((a,l)=>a+l.length,0);return `<h3>Gambar dalam peranti</h3>${DEV==='phone'?'<p class="mut">Phone simpan gambar bila gambar dibuka, supaya jimat data.</p>':PRE.total?`<p class="mut">${PRE.done} / ${PRE.total} gambar${PRE.done>=PRE.total?'. App boleh dibuka tanpa internet.':' sedang dimuat turun.'}</p><span class="mpb${PRE.done>=PRE.total?' ok':''}" style="--p:${PRE.done/PRE.total}"><i></i></span>`:`<p class="mut">${n?n+' gambar dalam senarai.':'Belum ada gambar.'}</p>`}<button type="button" class="btn ghost" data-regal>Muat semula gambar</button>`}
setInterval(()=>{if(!setOn()||stab!=='app'||SQ)return;const e=$('appg');if(e){const h=appG();if(e.dataset.h!==h&&!e.contains(document.activeElement)){e.dataset.h=h;e.innerHTML=h}else if(e.contains(document.activeElement)){const p=e.querySelector('.mpb'),t=e.querySelector('p');if(p&&PRE.total){p.style.setProperty('--p',PRE.done/PRE.total);t.textContent=`${PRE.done} / ${PRE.total} gambar`}}}},1000);
addEventListener('myr-kini',e=>{const m=$('appm');if(m)m.textContent=MYRMuat.teks(e.detail)});

function desSatu(y,sk,d){const path=d.path,k=`exText.${path}`,cx=(draft.customEx[sk]||[])[d.ci],a=x=>d.custom?`customEx.${sk}.${d.ci}.${x}`:`${k}.${x}`,v=x=>d.custom?(cx[x]||''):(getPath(draft,k+'.'+x)??''),F=fotoD(path);
 return `${kurang()}<div class="ed" data-drop="${esc(path)}" data-lbl="${esc(d.nv)}" id="ed-${esc(d.key)}"><h3>Gambar</h3><p class="mut">Tekan satu gambar untuk jadikan gambar utama, laras atau padam.</p><div class="sfo">${F.map((m,i)=>`<button type="button" data-foto="${esc(m.id)}" data-path="${esc(path)}" aria-label="${m.v?'Video':'Gambar'} ${i+1}${i?'':', gambar utama'}"><img src="${esc(img(m.id,300))}" alt="" loading="lazy"${posD(m.id)}>${m.v?'<span class="vb">▶</span>':''}${i?'':'<em>Utama</em>'}</button>`).join('')}<button type="button" class="ad1" data-upex="${esc(path)}" data-lbl="${esc(d.nv)}">+ Gambar<br>/ video</button></div></div>
 <div class="ed"><label class="fld">Nama design<input data-sp="${a('n')}" value="${esc(d.nv)}"></label><label class="fld">Keterangan<input data-sp="${a('t')}" value="${esc(d.tv)}"></label>${ln('Tunjuk di TV','Keluar dalam karusel TV showroom',tgl(`data-tv="${esc(path)}"`,!draft.hideTv[path],'Tunjuk di TV'))}</div>
 ${lipat('Butiran lagi',`<div class="g2"><label class="fld">Lokasi rumah pelanggan<input data-sp="${a('lok')}" value="${esc(v('lok'))}" placeholder="Contoh: Pasir Mas, Kelantan" autocomplete="off"></label><label class="fld">Tahun siap<input data-sp="${a('thn')}" value="${esc(v('thn'))}" placeholder="Contoh: 2025" inputmode="numeric" maxlength="4" autocomplete="off"></label></div><label class="fld">Tag lain (asingkan dengan koma)<input data-sp="${a('tags')}" value="${esc(v('tags'))}" placeholder="Contoh: Rumah teres, Shaker Ply"></label>${cfgHtml(dcat,y,d,path)}${d.custom?`<label class="fld">Lukisan ikut design<select data-sp="${a('base')}">${y.exBase.map((b,bi)=>`<option value="${bi}" ${bi===d.base?'selected':''}>${esc(b.n0)}</option>`).join('')}</select></label>`:''}`,`data-lp="ex"${lipat.ex?' open':''}`)}
 ${d.custom?`<button type="button" class="btn ghost" data-delex="${sk}|${d.ci}">Padam design ini</button>`:''}`}

function matSatu(id){const cp=id[0]==='@',m=cp?null:draft.mats[id],pk=cp?id.slice(1):m.col,p=`mats.${id}`,P=draft.warna[pk]=draft.warna[pk]||[];if(wcur>=P.length)wcur=Math.max(0,P.length-1);
 const x=cp?[]:wxOf(id,m,P),c=P[wcur],lain=Object.keys(draft.mats).filter(k=>k!==id&&draft.mats[k].col===pk).map(k=>esc(draft.mats[k].n));
 const W=`<div class="ed"><h3>Warna</h3><p class="mut">${lain.length?`Palet ini dikongsi dengan ${lain.join(', ')}.`:'Tekan satu warna untuk ubah.'}</p><div class="wgrid">${P.map((w,i)=>`<button type="button" class="wcard${i===wcur?' on':''}${x.includes(w.n)?' tup':''}" data-wpick="${i}" aria-pressed="${i===wcur}"><span class="wtile" id="wt-${i}" style="${swStyle(w)};background-size:cover">${x.includes(w.n)?'<em>Ditutup</em>':w.w?'<em>Kayu</em>':''}</span><b id="wn-${i}">${esc(w.n)}</b>${w.kod?`<small>${esc(w.kod)}</small>`:''}</button>`).join('')}<button type="button" class="wcard wadd" data-addw="${pk}"><span class="wtile">+</span><b>Tambah</b></button></div>
  ${c?`<div class="wedit"><div class="wbig" style="${swStyle(c)};background-size:cover" id="wbig"></div><div class="wform">${cp?'':ln('Ada untuk material ini','',tgl(`data-wx="${id}|${wcur}"`,!x.includes(c.n),'Ada untuk material ini'))}<div class="g2"><label class="fld">Nama warna<input data-sp="warna.${pk}.${wcur}.n" value="${esc(c.n)}"></label><label class="fld">Kod (kalau ada)<input data-sp="warna.${pk}.${wcur}.kod" value="${esc(c.kod||'')}" placeholder="Contoh: W1000 ST9"></label></div>
   <label class="fld">${c.img?'Warna asas (semasa gambar dimuat)':'Warna'}<input type="color" data-sp="warna.${pk}.${wcur}.c" value="${esc(c.c)}"></label>${ln('Corak kayu','',tgl(`data-spb="warna.${pk}.${wcur}.w"`,c.w,'Corak kayu'))}
   <div class="acts l"><button type="button" class="btn ghost" data-upw="${pk}|${wcur}">${c.img?'Tukar gambar swatch':'Upload gambar swatch'}</button>${c.img?`<button type="button" class="btn ghost" data-nowimg="${pk}|${wcur}">Buang gambar</button>`:''}<button type="button" class="btn ghost" data-delw="${pk}|${wcur}">Padam warna</button></div></div></div>`:''}</div>`;
 if(cp)return W;
 const keep=window.MYR.M;window.MYR.M=draft.mats;let pic='';try{pic=art(S.dapur.s[0].ex[0],id,'klasik','ME')}catch(er){}finally{window.MYR.M=keep}
 return `<div class="ed"><div class="g2">${inp(p+'.n','Nama')}${inp(p+'.sub','Penerangan ringkas')}</div><div class="fld">Ada untuk<div class="spills wrap">${CATS.map(k=>`<label class="spl rad"><input type="checkbox" data-av="${k}|${id}" ${draft.avail[k].includes(id)?'checked':''}><span>${esc(S[k].k)}</span></label>`).join('')}</div></div>${ln('Kalis banjir','Sesuai untuk rumah kawasan banjir',tgl(`data-spb="${p}.banjir"`,m.banjir,'Kalis banjir'))}</div>${W}
 ${lipat('Kelebihan dan penilaian',`<label class="fld">Kelebihan (satu baris satu)<textarea data-spl="${p}.plus" rows="4">${esc((m.plus||[]).join('\n'))}</textarea></label><div class="g4">${RL.map((l,i)=>`<label class="fld">${l} (1-5)<input type="number" min="0" max="5" inputmode="numeric" data-spn="${p}.r.${i}" value="${esc((m.r||[])[i]??0)}"></label>`).join('')}</div>`)}
 ${lipat('Spesifikasi dan amaran',`<label class="fld">Spesifikasi (Label: nilai, satu baris satu)<textarea data-spd="${p}.det" rows="4">${esc((m.det||[]).map(r=>r.join(': ')).join('\n'))}</textarea></label>${inp(p+'.fit','Sesuai untuk')}${inp(p+'.warn','Amaran (kosongkan kalau tiada)')}${inp(p+'.body','Badan kabinet (kosong = standard)')}`)}
 ${lipat('Lukisan dan lapisan 3D',`<div class="spv">${pic}</div><div class="g2"><label class="fld">Rupa lukisan<select data-sp="${p}.rupa">${opt(RUPA,m.rupa)}</select></label><label class="fld">Palet warna<select data-sp="${p}.col">${opt(PAL,m.col)}</select></label></div>${mat3dEd(id,m,p)}`,`data-lp="m3"${lipat.m3?' open':''}`)}
 ${DEF.M[id]?'':`<button type="button" class="btn ghost" data-delmat="${id}">Padam material ini</button>`}`}
function gayaBaru(y){let h='';const base=S[dcat].s.filter(x=>!x.cs),f=NSF||(NSF=nsNew());
   const chips=(nm,k)=>`<div class="spills" role="group">${soptFor(dcat,k,draft.customOpt).map(([n])=>`<label class="spl rad"><input type="checkbox" name="${nm}" value="${esc(n)}" ${f[k].includes(n)?'checked':''}><span>${esc(n)}</span></label>`).join('')}<span class="nsadd"><input id="nsx-${k}" placeholder="+ ${k==='b'?'Bentuk':'Tambahan'} lain" aria-label="Tambah ${k==='b'?'bentuk':'tambahan'} lain" autocomplete="off"><button type="button" class="spl add" data-nsopt="${k}">Tambah</button></span></div>`;
   h+=`<div class="ed nsty"><h3>Gaya baru dalam ${esc(S[dcat].n)}</h3>
    <label class="fld">Nama gaya<input id="nsn" value="${esc(f.n)}" placeholder="Contoh: Scandinavian" autocomplete="off"></label>
    <label class="fld">Keterangan (keluar di karusel dan brochure)<textarea id="nst" rows="2" placeholder="Contoh: Kayu cerah, putih, ringkas">${esc(f.t)}</textarea></label>
    <p class="flab">Label kecil (pilihan)</p><div class="spills" role="radiogroup" aria-label="Label kecil">${['','Baru','Trend 2026','Popular','Paling laku'].map(t=>`<label class="spl rad"><input type="radio" name="nstag" value="${t}" ${t===f.tag?'checked':''}><span>${t||'Tiada'}</span></label>`).join('')}</div>
    <p class="sgrp">Bentuk</p><p class="mut nsh">Satu design dibuat untuk setiap bentuk yang ditanda.</p>${chips('nsbt','b')}
    <p class="sgrp">Tambahan</p>${chips('nsad','a')}
    <p class="sgrp">Rupa</p>
    <p class="flab">Pintu (material)</p><div class="spills" role="group" aria-label="Material pintu">${Object.keys(draft.mats).map(k=>`<label class="spl rad"><input type="checkbox" name="nsm" value="${k}" ${f.m.includes(k)?'checked':''}><span>${esc(draft.mats[k].n)}</span></label>`).join('')}</div>
    <div class="g2"><label class="fld">Handle<select id="nsh">${draft.handles.map(h=>`<option value="${esc(h.id)}" ${h.id===f.h?'selected':''}>${esc(h.n)}</option>`).join('')}</select></label>
    <label class="fld">Warna utama<span class="nscw"><input type="color" id="nsc" value="${esc(f.c)}" aria-label="Warna utama"><span class="nscs">${['#f2f0ec','#efe9df','#cfc6b8','#c8a27a','#8c8f93','#2b2b2e'].map(c=>`<button type="button" class="nssw" data-nsc="${c}" style="background:${c}" aria-label="Warna ${c}"></button>`).join('')}</span></span></label></div>
    <label class="fld">Lukisan & material asal disalin dari gaya<select id="nsb">${base.map(x=>`<option value="${x.id}" ${x.id===(f.base||y.id)?'selected':''}>${esc(x.n)}</option>`).join('')}</select></label>
    <div class="acts"><button type="button" class="btn ghost" data-nstyx>Batal</button><button type="button" class="btn red" data-nstyok>Tambah gaya</button></div>
    <p class="mut">Semua ni boleh diubah kemudian: nama dan keterangan setiap design, gambar, atau "+ Design baru". Kalau tiada bentuk ditanda, gaya mula dengan satu design ("Design 1").</p></div>`;return h}
/* jangan lukis semula semasa jari / tetikus sedang menekan: butang yang ditekan akan hilang dan tekanan tak kira */
let TEKAN=0,TUNDA=0;
const lepas=()=>{if(TEKAN)setTimeout(()=>{TEKAN=0;if(TUNDA)setRender()},80)};
$('setdlg').addEventListener('pointerdown',()=>{TEKAN=1;clearTimeout(lepas.t);lepas.t=setTimeout(lepas,1500)},true);addEventListener('pointerup',lepas,true);addEventListener('pointercancel',lepas,true);
$('setdlg').addEventListener('click',()=>{TEKAN=0},true);
function setRender(){if(!draft)return;if(TEKAN){TUNDA=1;return}TUNDA=0;const B=$('setbody'),a=document.activeElement,di=$('setdlg').contains(a)&&a!==$('setq');
 /* kekal di tempat sama: skrol, fokus dan kursor */
 let sel='';if(di&&a.id)sel='#'+a.id;else if(di){const t=[...a.attributes].find(x=>/^data-/.test(x.name)&&x.value)||[...a.attributes].find(x=>/^data-/.test(x.name));if(t)sel=t.value?`[${t.name}="${CSS.escape(t.value)}"]`:`[${t.name}]`}
 let ss=null;try{ss=di&&a.selectionStart!=null?[a.selectionStart,a.selectionEnd]:null}catch(er){}
 const ph=DEV==='phone',cr=SQ!==null&&SQ.trim(),g=SG.find(x=>x[0]===stab),kunci=[stab,seg,openMat,desOpen,dcat,dsty,styForm,advMed,cr?1:0].join('|');
 const G1=(x)=>`<button type="button" class="sg" data-g="${x[0]}"${x[0]===stab&&!ph?' aria-current="true"':''}><span class="ic">${x[3]}</span><span><b>${x[1]}</b><small>${DEV==='tv'&&x[0]==='adv'?'URL Google dan jenis peranti':x[2]}</small></span><i class="sgo" aria-hidden="true">›</i></button>`;
 const A=sgAda(),akar=A.map((x,i)=>(DEV!=='tv'&&i===0?'<p class="ssep">Selalu guna</p>':DEV!=='tv'&&i===4?'<p class="ssep">Sekali-sekala</p>':'')+G1(x)).join('');
 $('setcr').hidden=DEV==='tv';$('setcx').hidden=SQ===null;$('setcr').setAttribute('aria-expanded',SQ!==null);if(SQ!==null&&$('setq').value!==SQ)$('setq').value=SQ;
 const n=$('settabs');n.hidden=ph||!!cr;const nk=stab+DEV;if(!ph&&n.dataset.k!==nk){n.dataset.k=nk;n.innerHTML=akar}
 let h,tj='';
 if(cr){const L=cari(SQ);SRES=L;h=L.length?`<p class="ssep" role="status">${L.length} jumpa</p>`+L.map((x,i)=>`<button type="button" class="sg" data-sr="${i}"><span class="ic">${x.k}</span><span><b>${esc(x.n)}</b><small>${esc(x.s)}</small></span><i class="sgo" aria-hidden="true">›</i></button>`).join(''):`<p class="mut" role="status">Tiada "${esc(SQ.trim())}". Cuba perkataan lain, contoh gambar, lagu atau PIN.</p>`}
 else if(!g)h=akar;
 else{h=HAL[stab]();tj=g[1];if(stab==='mat'&&openMat)tj=openMat[0]==='@'?'Palet '+PAL.find(p=>p[0]===openMat.slice(1))[1]:draft.mats[openMat].n;else if(stab==='des'&&styForm)tj='Gaya baru';else if(stab==='des'&&desOpen){const d=senaraiEx(dcat,S[dcat].s[dsty]).find(x=>x.key===desOpen);tj=d?d.nv:tj}else if(stab==='adv'&&advMed)tj='Bersihkan Drive'}
 const dalam=!cr&&(stab==='mat'&&openMat||stab==='des'&&(desOpen||styForm)||stab==='adv'&&advMed);
 $('sett').textContent=ph&&!cr&&g?tj:'Settings';$('setbk').hidden=!(dalam||ph&&g||cr);
 B.innerHTML=(ph||cr||!g?'':`<h3 class="stj">${esc(tj)}</h3>`)+h;if(B.dataset.k!==kunci){B.dataset.k=kunci;B.scrollTop=0}
 stat();if(sel){const e=$('setdlg').querySelector(sel);if(e&&e!==document.activeElement){try{e.focus({preventScroll:true});if(ss)e.setSelectionRange(ss[0],ss[1])}catch(er){}}}
 if(stab==='adv'&&advMed&&!MED.list&&!MED.busy&&!MED.err&&API()&&LOCAL.pin)setTimeout(medLoad,0)}
let SRES=[];

/* ---------- ubah nilai ---------- */
function tukarLocal(){/* api / pin / jenis peranti: hanya peranti ini */
 const l=draft.local,api=(LOCAL.api||'')!==(l.api||'').trim();l.api=(l.api||'').trim();l.pin=(l.pin||'').trim();LOCAL=clone(l);ls.set('myr-local',LOCAL);SV.pin=0;syncBadge();
 if(api){URLBARU=1;SYNC.sig='';SYNC.at=0;MED.list=null;pull()}else if(PEND)simpan();setRender()}
$('setbody').addEventListener('input',ev=>{const t=ev.target,d=t.dataset;if(!draft||d.lewat!==undefined)return;/* link, URL, PIN: tunggu siap ditaip */
 if(d.tvs){draft.tv[d.tvs]=+t.value;const o=$('tvv-'+d.tvs);if(o)o.textContent=t.value+(d.tvs==='hold'||d.tvs==='slide'?' saat':'%');TV=tvEf(draft.tv);musicVol();if(d.tvs==='cardSz'&&window.MYRNK)MYRNK.refresh();touch();return}
 if(d.sp&&/^local\.sales/.test(d.sp)){setPath(draft,d.sp,t.value);LOCAL.sales={...draft.local.sales};ls.set('myr-local',LOCAL);return}
 if(d.sp==='local.tvMode'||t.type==='checkbox')return;
 if(d.sp){const w=/^warna\.(\w+)\.(\d+)\.n$/.exec(d.sp);if(w){/* nama warna ditukar: senarai warna yang ditutup ikut sekali */const lama=draft.warna[w[1]][+w[2]].n;for(const m of Object.values(draft.mats))if(m.col===w[1]&&Array.isArray(m.wx)&&m.wx.includes(lama))m.wx=m.wx.map(x=>x===lama?t.value:x)}
  setPath(draft,d.sp,t.value)}
 else if(d.spn)setPath(draft,d.spn,Math.max(0,Math.min(5,+t.value||0)));
 else if(d.spl)setPath(draft,d.spl,t.value.split('\n').map(s=>s.trim()).filter(Boolean));
 else if(d.spd)setPath(draft,d.spd,t.value.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const i=s.indexOf(':');return i>0?[s.slice(0,i).trim(),s.slice(i+1).trim()]:[s,'']}));
 else return; /* borang gaya baru */
 touch();
 if(d.sp==='tv.card'){TV=tvEf(draft.tv);try{if(window.MYRNK)MYRNK.refresh()}catch(er){}setRender();return}
 if(d.sp&&/^warna\./.test(d.sp)){const c=(draft.warna[d.sp.split('.')[1]]||[])[wcur];if(c){const sw=swStyle(c)+';background-size:cover';for(const id of ['wt-'+wcur,'wbig']){const e=$(id);if(e)e.style.cssText=sw}const n=$('wn-'+wcur);if(n)n.textContent=c.n}}
 if(openMat&&d.sp===`mats.${openMat}.n`){const h=DEV==='phone'?$('sett'):$('setbody').querySelector('.stj');if(h)h.textContent=t.value||'Material'}
});
/* remote TV / papan kekunci: Enter tanda kotak semak dan pilihan */
addEventListener('keydown',e=>{const t=e.target;if((e.key==='Enter'||e.keyCode===23)&&!e.repeat&&t&&t.matches&&t.matches('input[type=checkbox],input[type=radio]')){e.preventDefault();t.click()}},true);
$('setbody').addEventListener('change',async ev=>{const t=ev.target,d=t.dataset;if(!draft)return;
 if(d.lewat!==undefined){if(d.sp==='tv.music'){draft.tv.music=t.value.trim();TV=tvEf(draft.tv);touch(50);setRender();return}
  setPath(draft,d.sp,t.value.trim());tukarLocal();return}
 if(d.sp==='local.tvMode'){const lama=LOCAL.tvMode||'auto',v=t.value;if(v===lama)return;
  if(v==='on'&&await ask({h:'Jadikan peranti ini TV showroom?',p:'Butang Settings hilang dari skrin. Untuk buka semula: tekan lama logo MYR 3 saat.',ya:'Jadikan TV',merah:0})!=='ya'){t.value=lama;return}
  if(!draft)return;draft.local.tvMode=v;LOCAL=clone(draft.local);ls.set('myr-local',LOCAL);catat();toast('Jenis peranti ditukar. Memuat semula…');simpan().finally(()=>setTimeout(()=>location.reload(),700));return}
 if(d.spb!==undefined){setPath(draft,d.spb,t.checked?1:0);if(/^tv\./.test(d.spb)){TV=tvEf(draft.tv);musicSync()}touch(400);if(/^warna\./.test(d.spb))setRender();return}
 if(d.lg||d.lgd||d.lgq||d.lgm){logoSet(d,t);return}
 if(d.tv){if(t.checked)delete draft.hideTv[d.tv];else draft.hideTv[d.tv]=1;touch(400);return}
 if(d.av){const[c,id]=d.av.split('|'),a=draft.avail[c];if(t.checked){if(!a.includes(id))a.push(id)}else{if(a.filter(x=>draft.mats[x]).length<=1){t.checked=true;toast(`Mesti ada sekurang-kurangnya satu material untuk ${S[c].n}.`,3500);return}draft.avail[c]=a.filter(x=>x!==id)}touch(400);return}
 if(d.wx){const i=d.wx.indexOf('|'),id=d.wx.slice(0,i),m=draft.mats[id],P=draft.warna[m.col]||[],n=(P[+d.wx.slice(i+1)]||{}).n;let x=wxOf(id,m,P).slice();if(t.checked)x=x.filter(v=>v!==n);else{if(P.filter(c=>!x.includes(c.n)).length<=1){t.checked=true;toast('Mesti ada sekurang-kurangnya satu warna untuk material ini.');return}x.push(n)}m.wx=x;touch(400);setRender();return}
 if(d.afor){const[i,c]=d.afor.split('|'),a=draft.addons[+i];a.for=(a.for||[]).filter(x=>x!==c);if(t.checked)a.for.push(c);touch(400);return}
 if(d.sp&&t.tagName==='SELECT'){setPath(draft,d.sp,t.value);touch(400);if(/^(mats|handles|customSty)\./.test(d.sp))setRender();return}
 if(d.sp&&/\.n$/.test(d.sp)&&(openH>=0||openA>=0))setRender()
});
$('setbody').addEventListener('toggle',ev=>{const t=ev.target;if(t.matches&&t.matches('details[data-lp]')){lipat[t.dataset.lp]=t.open;return}if(!t.matches||!t.matches('details.dd2'))return;
 if(t.open){openDD=t.dataset.dd;for(const o of $('setbody').querySelectorAll('details.dd2[open]'))if(o!==t)o.open=false}else if(openDD===t.dataset.dd)openDD=''},true);
$('settabs').addEventListener('click',ev=>{const b=ev.target.closest('[data-g]');if(!b)return;ev.stopPropagation();pergi({g:b.dataset.g})});

/* ---------- butang ---------- */
$('setbody').addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b||!draft)return;const d=b.dataset,has=x=>b.hasAttribute(x);
 if(d.g){pergi({g:d.g});return}
 if(d.sr!==undefined){pergi(SRES[+d.sr].to);return}
 if(d.seg){seg=d.seg;openH=openA=-1;setRender();return}
 if(d.medload!==undefined){MED.err='';setRender();medLoad();return}
 if(d.medchk!==undefined){MED.list=null;MED.chk={};setRender();return}
 if(has('data-med')){advMed=1;setRender();fokus('#setbk');return}
 if(d.medplay){const m=(MED.list||[]).find(x=>x.id===d.medplay);if(!m)return;if(medUse(m).aud){const a=MED.au||(MED.au=new Audio());if(!a.paused&&a.dataset.id===m.id){a.pause();b.textContent='Cuba';return}a.src=vurl(m.id);a.dataset.id=m.id;b.textContent='Henti';a.play().catch(()=>{toast('Lagu ini tak dapat dimainkan sekarang.',4000);b.textContent='Cuba'});return}
  openGal([{id:m.id,n:m.n,v:1}],medUse(m).lbl);return}
 if(d.meddel){const m=MED.list.find(x=>x.id===d.meddel),u=m&&medUse(m);if(m&&await ask({h:`Padam ${u.aud?'lagu':'video'} ini?`,p:`<b>${esc(m.n)}</b>${m.size?' ('+mb(m.size)+')':''}<br>${esc(u.lbl)}${u.used?'<br><b>Fail ini sedang digunakan.</b>':''}`})==='ya')medDel([m.id]);return}
 if(d.medall!==undefined){const L=medBuang();if(await ask({h:`Padam ${L.length} fail yang tidak digunakan?`,p:L.slice(0,8).map(m=>esc(m.n)).join('<br>')+(L.length>8?`<br>dan ${L.length-8} lagi`:'')})==='ya')medDel(L.map(m=>m.id));return}
 if(has('data-qrall')){const u=new URL(location.href);u.hash='';u.search='';if(LOCAL.sales&&LOCAL.sales.n)u.searchParams.set('s',LOCAL.sales.n);if(LOCAL.sales&&LOCAL.sales.p)u.searchParams.set('p',LOCAL.sales.p);closeSet();$('qrn').textContent='Semua katalog '+COMPANY.nama;$('qrbig').innerHTML=qrSvg(u.toString());$('qrl').textContent=u.toString();$('qrdlg').hidden=false;document.body.style.overflow='hidden';const x=$('qrdlg').querySelector('[data-close]');if(x)x.focus();return}
 if(d.foto){fotoSheet(d.path,d.foto);return}
 if(d.wpick!==undefined){wcur=+d.wpick;setRender();return}
 if(d.om){openMat=d.om;wcur=0;setRender();fokus('#setbk');return}
 if(d.addmat!==undefined){const id='m'+Date.now().toString(36);draft.mats[id]={n:'Material baru',sub:'',rupa:'flat',col:'lam',r:[3,3,3,3],plus:[],det:[],fit:'',warn:''};CATS.forEach(c=>draft.avail[c].push(id));openMat=id;wcur=0;touch();setRender();pilihTeks(`[data-sp="mats.${id}.n"]`);return}
 if(d.delmat){const id=d.delmat,m=draft.mats[id];if(await ask({h:'Padam material ini?',p:`<b>${esc(m.n)}</b><br>Design yang guna material ini akan ikut pilihan asal. Warna tidak dipadam.`})!=='ya'||!draft)return;
  if(CATS.some(c=>!draft.avail[c].some(x=>x!==id&&draft.mats[x]))){toast('Tak boleh padam: ini material terakhir untuk satu kategori.',4000);return}delete draft.mats[id];CATS.forEach(c=>{draft.avail[c]=draft.avail[c].filter(x=>x!==id)});openMat='';touch(50);setRender();return}
 if(d.uh!==undefined){openH=openH===+d.uh?-1:+d.uh;setRender();return}
 if(d.ua!==undefined){openA=openA===+d.ua?-1:+d.ua;setRender();return}
 if(d.addh!==undefined){draft.handles.push({id:'h'+Date.now().toString(36),n:'Handle baru',t:'',k:'bar',c:'#1e1e1e'});openH=draft.handles.length-1;touch();setRender();pilihTeks(`[data-sp="handles.${openH}.n"]`);return}
 if(d.delh!==undefined){const h=draft.handles[+d.delh],p=phHandle(h);if(draft.handles.length<2){toast('Mesti ada sekurang-kurangnya satu handle.');return}if(await ask({h:'Padam handle ini?',p:`<b>${esc(h.n)}</b>`,img:p&&img(p.id,300)})!=='ya'||!draft)return;draft.handles=draft.handles.filter(x=>x.id!==h.id);openH=-1;touch(50);setRender();return}
 if(d.uph!==undefined){const h=draft.handles[+d.uph],hid=h.id;pickUpload(`handle/${hid}`,h.n,id=>ubah(f=>{const x=f.handles.find(z=>z.id===hid);if(x)x.img=id}),{satu:1});return}
 if(d.upex){pickUpload(d.upex,d.lbl);return}
 if(has('data-upmus')){pickUpload('lagu','lagu latar',id=>{const lama=musId((draft||{tv:SET.tv||{}}).tv.music);if(lama&&!MUSOLD){MUSOLD=lama;ls.set('myr-lagu-lama',lama)}ubah(f=>{f.tv.music=vurl(id);f.tv.musicOn=1});musicSync()},{satu:1,accept:'audio/*,.mp3,.m4a,.aac,.wav,.ogg,.opus,.flac'});return}
 if(d.dcatp){dcat=d.dcatp;dsty=0;styForm=0;setRender();return}
 if(d.dstyp!==undefined){dsty=+d.dstyp;styForm=0;setRender();return}
 if(has('data-addsty')){styForm=1;NSF=nsNew();setRender();fokus('#nsn');return}
 if(has('data-nstyx')){styForm=0;NSF=null;setRender();return}
 if(d.nsc){const c=$('nsc');if(c)c.value=d.nsc;return}
 if(d.nsopt){const f=nsRead(),i=$('nsx-'+d.nsopt),n=(i&&i.value||'').trim();if(!n){toast('Taip nama dulu.');if(i)i.focus();return}
  const o=draft.customOpt[dcat]=draft.customOpt[dcat]||{},L=o[d.nsopt]=o[d.nsopt]||[];if(!soptFor(dcat,d.nsopt,draft.customOpt).some(x=>x[0].toLowerCase()===n.toLowerCase()))L.push(n);
  if(!f[d.nsopt].includes(n))f[d.nsopt].push(n);touch();setRender();fokus('#nsx-'+d.nsopt);return}
 if(has('data-nstyok')){const n=($('nsn').value||'').trim();if(!n){toast('Isi nama gaya dulu.');$('nsn').focus();return}
  const L=draft.customSty[dcat]=draft.customSty[dcat]||[],f=nsRead(),ex=nsDesigns(dcat,f),x={id:'g'+Date.now().toString(36),n,t:f.t,tag:f.tag,base:f.base};if(ex)x.ex=ex;if(f.m.length)x.m=f.m;
  L.push(x);applySty(draft.customSty);dsty=S[dcat].s.length-1;styForm=0;NSF=null;touch(50);setRender();toast('Gaya ditambah.');return}
 if(d.delsty!==undefined){const L=draft.customSty[dcat]||[],x=L[+d.delsty];if(!x)return;const y=S[dcat].s.find(z=>z.id===x.id),n=y?senaraiEx(dcat,y).length:0,c=dcat;if(await ask({h:'Padam gaya ini?',p:`<b>${esc(x.n)}</b> dan ${n} design di dalamnya. Gambar dalam Google Drive tidak dipadam.`})!=='ya'||!draft)return;
  draft.customSty[c]=(draft.customSty[c]||[]).filter(z=>z.id!==x.id);delete draft.customEx[`${c}/${x.id}`];applySty(draft.customSty);dsty=0;desOpen='';touch(50);setRender();return}
 if(d.dopen){desOpen=d.dopen;setRender();fokus('#setbk');return}
 if(d.tema!==undefined||d.cerah!==undefined){if(d.tema!==undefined)draft.tv.theme=d.tema;else draft.tv.cerah=+d.cerah;TV=tvEf(draft.tv);touch(50);setRender();try{if(window.MYRNK)MYRNK.refresh()}catch(er){}return}
 if(d.lgy){MYRMusim.pilihTahun(d.lgy);setRender();return}
 if(d.lgn!==undefined||d.lgx!==undefined||d.lgr!==undefined){logoSet(d,b);return}
 if(d.rvcuba!==undefined){MYRReview.open(b,d.rvcuba);return}
 if(d.rv!==undefined){draft.tv.rv=d.rv;TV=tvEf(draft.tv);touch(50);setRender();try{if(window.MYRNK)MYRNK.refresh()}catch(er){}return}
 if(d.temapilih!==undefined){closeSet();setTimeout(()=>MYRTema.buka(),250);return}
 if(d.tvr!==undefined){if(await ask({h:'Guna tetapan karusel asal?',p:'Tema, saiz kad dan laju karusel kembali asal. Lagu dan kuat bunyi tidak disentuh.',ya:'Guna',merah:0})!=='ya'||!draft)return;const v=draft.tv;draft.tv={...TVDEF,...(v.logo?{logo:v.logo}:{}),music:v.music,musicOn:v.musicOn,vol:v.vol};TV=tvEf(draft.tv);touch(50);setRender();toast('Karusel guna tetapan asal.');return}
 if(d.cfr){delete draft.exCfg[d.cfr];touch(400);setRender();return}
 if(d.cfm||d.cfh){const[path,id]=(d.cfm||d.cfh).split('|'),[c,sid,key]=path.split('/'),y=S[c].s.find(x=>x.id===sid),cust=(draft.customEx[`${c}/${sid}`]||[]).findIndex(x=>x.key===key);
  const dd=cust>=0?{custom:1,base:+draft.customEx[`${c}/${sid}`][cust].base||0,key}:{custom:0,key},f=cfgEff(c,y,dd,path),cf={m:[...f.m],h:[...f.h]},arr=d.cfm?cf.m:cf.h,i=arr.indexOf(id);
  if(i>=0){if(arr.length===1){toast('Mesti ada sekurang-kurangnya satu.');return}arr.splice(i,1)}else arr.push(id);draft.exCfg[path]=cf;openDD=path+'|'+(d.cfm?'m':'h');touch(400);setRender();return}
 if(d.addex){const sk=d.addex,nk='d'+Date.now().toString(36);(draft.customEx[sk]=draft.customEx[sk]||[]).push({key:nk,n:'Design baru',t:'',base:0});desOpen=nk;touch();setRender();pilihTeks(`[data-sp="customEx.${sk}.${draft.customEx[sk].length-1}.n"]`);return}
 if(d.delex){const[sk,i]=d.delex.split('|'),x=draft.customEx[sk][+i],n=(G[`${sk}/${x.key}`]||[]).length;if(await ask({h:'Padam design ini?',p:`<b>${esc(x.n||'Design baru')}</b>${n?`<br>${n} gambar dalam Google Drive tidak dipadam.`:''}`})!=='ya'||!draft)return;draft.customEx[sk]=draft.customEx[sk].filter(z=>z.key!==x.key);desOpen='';touch(50);setRender();return}
 if(d.upw){const[k,i]=d.upw.split('|'),w=draft.warna[k][+i],nm=w.n;let cl=null;pickUpload(`warna/${k}`,nm,id=>ubah(f=>{const L=f.warna[k]||[],x=(L[+i]&&L[+i].n===nm?L[+i]:0)||L.find(z=>z.n===nm)||L[+i];if(x){x.img=id;if(cl)x.c=cl}}),{satu:1,onFile:async f=>{cl=await avgColor(f)}});return}
 if(d.nowimg){const[k,i]=d.nowimg.split('|');delete draft.warna[k][+i].img;touch(400);setRender();return}
 if(d.addw){const L=draft.warna[d.addw]=draft.warna[d.addw]||[];L.push({n:'Warna baru',c:'#cccccc'});wcur=L.length-1;touch();setRender();pilihTeks(`[data-sp="warna.${d.addw}.${wcur}.n"]`);return}
 if(d.delw){const[k,i]=d.delw.split('|'),w=draft.warna[k][+i],u=Object.values(draft.mats).filter(m=>m.col===k).map(m=>esc(m.n));if(await ask({h:'Padam warna ini?',p:`<b>${esc(w.n)}</b>${u.length?`<br>Warna ini hilang dari ${u.join(', ')}.`:''}`,img:w.img&&img(w.img,300)})!=='ya'||!draft)return;const L=draft.warna[k],j=L.findIndex(z=>sama(z,w));if(j>=0)L.splice(j,1);wcur=Math.max(0,+i-1);touch(50);setRender();return}
 if(d.adda!==undefined){draft.addons.push({id:'a'+Date.now().toString(36),n:'Item baru',for:[...CATS]});openA=draft.addons.length-1;touch();setRender();pilihTeks(`[data-sp="addons.${openA}.n"]`);return}
 if(d.dela!==undefined){const a=draft.addons[+d.dela];if(await ask({h:'Padam item ini?',p:`<b>${esc(a.n)}</b>`})!=='ya'||!draft)return;draft.addons=draft.addons.filter(x=>x.id!==a.id);openA=-1;touch(50);setRender();return}
 if(d.test!==undefined){const say=t=>{const m=$('conmsg');if(m)m.textContent=t};say('Menguji…');try{if(!API())throw new Error('URL belum diisi.');const j=await (await fetch(API()+'?action=ping',{cache:'no-store'})).json();if(!j.ok)throw new Error('Google tak jawab.');if(LOCAL.pin){await post('check',{});say('Sambungan OK, PIN betul.');if(PEND)simpan()}else say('Sambungan OK. Isi PIN untuk simpan dan upload.')}catch(er){say('Gagal: '+(er instanceof TypeError?'tiada internet atau URL salah.':er.message))}return}
 if(d.regal!==undefined){b.disabled=true;const ok=await loadGallery(true);b.disabled=false;toast(ok===false?'Tak dapat ambil senarai gambar. Semak internet.':'Senarai gambar dikemas kini.');return}
 if(has('data-semak')){b.disabled=true;$('appm').textContent='Menyemak…';const r=await MYRSemak();b.disabled=false;const m=$('appm');if(m&&r)m.textContent=r;return}
});
function pilihTeks(s){requestAnimationFrame(()=>{const i=$('setbody').querySelector(s);if(i){i.focus();i.select();i.scrollIntoView({block:'center'})}})}
$('setbody').addEventListener('dragover',ev=>{const z=ev.target.closest('[data-drop]');if(!z)return;ev.preventDefault();z.classList.add('over')});
$('setbody').addEventListener('dragleave',ev=>{const z=ev.target.closest('[data-drop]');if(z&&!z.contains(ev.relatedTarget))z.classList.remove('over')});
$('setbody').addEventListener('drop',ev=>{const z=ev.target.closest('[data-drop]');if(!z)return;ev.preventDefault();z.classList.remove('over');if(!canUpload())return;uploadFiles([...(ev.dataTransfer.files||[])],{path:z.dataset.drop,label:z.dataset.lbl})});

/* satu gambar: utama, laras, padam */
function fotoSheet(path,id){const L=fotoD(path),m=L.find(x=>x.id===id);if(!m)return;const d=document.createElement('div');d.className='pindlg fotodlg';
 d.innerHTML=`<div class="pincard" role="dialog" aria-modal="true" aria-label="Pilihan gambar"><img class="askim" src="${esc(img(id,600))}" alt=""><div class="fob">${m.v?'<button type="button" class="btn ghost" data-f="main">Main video</button>':''}${L[0].id===id?'<p class="mut">Ini gambar utama design ini.</p>':'<button type="button" class="btn ghost" data-f="cov">Jadikan gambar utama</button>'}${m.v?'':'<button type="button" class="btn ghost" data-f="pos">Laras kedudukan</button>'}<button type="button" class="btn ghost" data-f="del">Padam ${m.v?'video':'gambar'}</button><button type="button" class="btn dark" data-pc>Tutup</button></div></div>`;
 document.body.appendChild(d);const tutup=()=>{d.remove();removeEventListener('keydown',kd,true);fokus(`[data-foto="${CSS.escape(id)}"]`)};
 const kd=e=>{if(ASK)return;e.stopImmediatePropagation();const b=[...d.querySelectorAll('button')],i=b.indexOf(document.activeElement);if(e.key==='Escape'||e.key==='GoBack'||e.key==='BrowserBack'){e.preventDefault();tutup()}else if(e.key==='Tab'||e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();b[(i+(e.shiftKey||e.key==='ArrowUp'?-1:1)+b.length)%b.length].focus()}};
 addEventListener('keydown',kd,true);
 d.addEventListener('click',async e=>{e.stopPropagation();const b=e.target.closest('button');if(e.target===d||b&&b.hasAttribute('data-pc')){tutup();return}if(!b)return;const f=b.dataset.f;tutup();
  if(f==='cov'){draft.cover[path]=id;touch(400);setRender()}else if(f==='pos')posEdit(id);else if(f==='main')openGal([m],'Video');
  else if(f==='del'){if(!canUpload())return;if(await ask({h:`Padam ${m.v?'video':'gambar'} ini?`,p:'Dipadam dari Google Drive untuk semua staff.',img:img(id,600)})!=='ya')return;toast('Memadam…',0);try{await post('delete',{id});toast('Dipadam.');await loadGallery(true)}catch(er){toast('Tak dapat padam: '+er.message,4500)}}});
 d.querySelector('button').focus()}

/* ---------- Lanjutan → Bersihkan Drive: video dan lagu dalam Google Drive ---------- */
const MED={list:null,busy:0,err:'',old:0,perm:null,chk:{},run:0};
const mb=n=>n?MYRMuat.kb(n):'';
function medPaths(){const out={};for(const c of CATS)for(const y of S[c].s)for(const e of y.ex)out[pathEx(c,y,e)]=`${S[c].n}, ${y.n}: ${e.n}`;
 for(const k in (draft&&draft.customEx)||{})for(const e of draft.customEx[k]||[])if(e&&e.key&&!out[k+'/'+e.key])out[k+'/'+e.key]=e.n;return out}
function medUse(m){const aud=/^audio\//.test(m.mime||'')||/\.(mp3|m4a|aac|wav|ogg|oga|opus|flac)$/i.test(m.n);
 if(aud){const on=[SET.tv&&SET.tv.music,draft&&draft.tv&&draft.tv.music].some(u=>u&&musId(u)===m.id);return{aud,lbl:on?'Lagu latar TV, sedang digunakan':'Lagu latar, tidak digunakan',used:on}}
 const P=medPaths();return{aud,lbl:P[m.path]||`Folder ${m.path||'utama'}, tiada design guna`,used:!!P[m.path]}}
const MST={ok:['ok','Boleh dimainkan'],bad:['slow','Tak dapat dimainkan sekarang'],slow:['slow','Belum sempat disemak'],net:['slow','Tiada internet, belum disemak'],chk:['chk','Menyemak…']};
/* cadangan padam: HANYA fail yang tidak digunakan. Fail yang gagal dibuka mungkin cuma masalah internet / Drive, jadi tak pernah dicadang */
const medBuang=()=>(MED.list||[]).filter(m=>!medUse(m).used);
async function medLoad(){if(MED.busy)return;MED.busy=1;MED.err='';
 try{/* mesti ada settings terbaru dulu, kalau tidak design baru staff lain nampak macam "tidak digunakan" */
  if(!await simpan())throw new Error('Perubahan tadi belum dapat disimpan.');const s=await (await fetch(API()+'?action=settings',{cache:'no-store'})).json();if(!s.ok)throw new Error('Tak dapat baca Settings.');
  const dia=norm(s.settings);if(draft&&!PEND&&!sama(dia,BASE)){SET=s.settings;ls.set('myr-set',SET);SYNC.sig=JSON.stringify(SET);BASE=dia;Object.assign(draft,clone(dia));pakai()}
  const j=await kirim('media',{});if(j.ok){MED.list=(j.media||[]).sort((a,b)=>(b.size||0)-(a.size||0));MED.perm=!!j.perm;MED.old=0}
  else if(/action/.test(j.error)){MED.old=1;MED.list=[];for(const k in G)for(const x of G[k]||[])if(x&&x.v)MED.list.push({id:x.id,n:x.n,path:k,size:0,mime:'video/mp4'})}else throw new Error(j.error==='pin'?'PIN salah.':j.error)}
 catch(er){MED.err=er instanceof TypeError?'Tiada internet.':er.message;MED.list=null}
 MED.busy=0;if(setOn()&&stab==='adv'&&advMed)setRender();medCheck()}
async function sampai(id){try{await fetch(vurl(id),{method:'HEAD',mode:'no-cors',cache:'no-store'});return true}catch(er){return false}}
async function medCheck(){if(!MED.list)return;const run=++MED.run,q=MED.list.filter(m=>!MED.chk[m.id]);
 const one=async m=>{if(run!==MED.run||!setOn())return;MED.chk[m.id]='chk';medRow(m);let r=await playCheck(vurl(m.id),medUse(m).aud,30000);if(r==='bad'&&!await sampai(m.id))r='net';MED.chk[m.id]=r;if(run===MED.run){medRow(m);medSum()}};
 await Promise.all([0,1].map(async()=>{while(q.length)await one(q.shift())}));if(run===MED.run)medSum()}
function medRowHtml(m){const x=medUse(m),[cl,tx]=MST[MED.chk[m.id]]||['chk','Belum disemak'];
 return `<div class="sln med" id="md-${esc(m.id)}"><span class="ic" aria-hidden="true">${x.aud?SG[3][3]:iko('<path d="M8 5l11 7-11 7z"/>')}</span><span><b>${esc(m.n)}</b><small>${esc(x.lbl)}${m.size?' · '+mb(m.size):''}</small><small class="mst ${x.used?cl:'warn'}">${x.used?'':'Tidak digunakan. '}${tx}</small></span><span class="mba"><button type="button" class="btn ghost" data-medplay="${esc(m.id)}" aria-label="Cuba main ${esc(m.n)}">Cuba</button><button type="button" class="btn ghost" data-meddel="${esc(m.id)}" aria-label="Padam ${esc(m.n)}">Padam</button></span></div>`}
function medRow(m){const e=document.getElementById('md-'+m.id);if(e&&!e.contains(document.activeElement))e.outerHTML=medRowHtml(m)}
function medSumHtml(){const L=MED.list||[],v=L.filter(m=>!medUse(m).aud).length,t=a=>a.reduce((n,m)=>n+(m.size||0),0),J=medBuang(),n=L.filter(m=>MED.chk[m.id]&&MED.chk[m.id]!=='chk').length;
 return `<p><b>${v} video dan ${L.length-v} lagu</b>${t(L)?`, ${mb(t(L))} dalam Drive`:''}</p>${n<L.length?`<p class="mut">${n} / ${L.length} fail disemak</p><span class="mpb" style="--p:${n/L.length}"><i></i></span>`:''}
 <div class="acts l">${J.length?`<button type="button" class="btn red" data-medall>Padam ${J.length} fail tidak digunakan${t(J)?` (${mb(t(J))})`:''}</button>`:'<span class="mut">Semua fail sedang digunakan.</span>'}<button type="button" class="btn ghost" data-medchk>Semak semula</button></div>`}
function medSum(){const e=$('medsum');if(e&&!e.contains(document.activeElement))e.innerHTML=medSumHtml()}
function medHtml(){if(!API()||!LOCAL.pin)return kurang();
 if(MED.err)return `<div class="ed"><h3>Tak dapat baca senarai dari Drive</h3><p class="mut">${esc(MED.err)}</p><button type="button" class="btn dark" data-medload>Cuba lagi</button></div>`;
 if(!MED.list)return '<div class="ed"><p class="mut" role="status">Membaca senarai video dan lagu dari Google Drive…</p></div>';
 return `<div class="ed" id="medsum">${medSumHtml()}</div>${MED.old?'<div class="ed warnbox">Code.gs di Google masih versi lama: hanya video design disenaraikan. Ikut PASANG-GOOGLE.md untuk senarai penuh.</div>':''}
 <div class="ed sls">${MED.list.length?MED.list.map(medRowHtml).join(''):'<p class="mut">Tiada video atau lagu dalam Drive.</p>'}</div><p class="mut">${MED.perm?'Fail yang dipadam terus dibuang dari Google Drive.':'Fail yang dipadam masuk Trash Google Drive dan hilang sendiri selepas 30 hari.'}</p>`}
async function medDel(ids){if(!ids.length)return;toast(`Memadam ${ids.length} fail…`,0);let done=[],mode=MED.perm?'perm':'trash';
 try{const j=await kirim('deleteMany',{ids});if(j.ok){done=j.done||[];mode=j.mode||mode}else if(/action/.test(j.error)){for(const id of ids){try{await post('delete',{id});done.push(id)}catch(e2){}}}else throw new Error(j.error==='pin'?'PIN salah.':j.error)}
 catch(er){toast('Tak dapat padam: '+(er instanceof TypeError?'tiada internet.':er.message),5000);return}
 const gone=new Set(done);if(MED.list)MED.list=MED.list.filter(m=>!gone.has(m.id));
 toast(`${done.length} fail dipadam.${done.length<ids.length?` ${ids.length-done.length} gagal, cuba lagi.`:''}`,5000);if(setOn())setRender();loadGallery(true)}

/* ---------- upload: sebahagian demi sebahagian, peratus ikut bait yang Google dah terima ---------- */
let upTarget=null;
const VMAX=35*1024*1024,AUX=/\.(mp3|m4a|mp4a|aac|wav|ogg|oga|opus|flac|weba)$/i,VXT=/\.(mp4|mov|m4v|webm|3gp)$/i,NOAU=/\.(wma|amr|aiff?|ape|mid|midi|ra)$/i;
async function avgColor(f){try{const b=await createImageBitmap(f);const cv=document.createElement('canvas');cv.width=cv.height=16;const x=cv.getContext('2d');x.drawImage(b,0,0,16,16);const p=x.getImageData(0,0,16,16).data;let r=0,g=0,bl=0;for(let i=0;i<p.length;i+=4){r+=p[i];g+=p[i+1];bl+=p[i+2]}const n=p.length/4,h=v=>Math.round(v/n).toString(16).padStart(2,'0');return '#'+h(r)+h(g)+h(bl)}catch(er){return null}}
/* jenis fail lagu ikut sambungan: telefon kadang beri jenis kosong / salah, Drive perlu jenis betul supaya TV boleh main */
const AUMIME={mp3:'audio/mpeg',m4a:'audio/mp4',mp4a:'audio/mp4',aac:'audio/aac',wav:'audio/wav',ogg:'audio/ogg',oga:'audio/ogg',opus:'audio/ogg',flac:'audio/flac',weba:'audio/webm'};
const audMime=f=>{const x=(f.name.match(/\.([a-z0-9]+)$/i)||[])[1];return AUMIME[(x||'').toLowerCase()]||(/^audio\//.test(f.type)?f.type:'audio/mpeg')};
/* cuba buka video / lagu: 'ok' boleh main, 'bad' rosak / format tak disokong, 'slow' tak sempat disemak */
function playCheck(src,aud,ms){return new Promise(res=>{const m=document.createElement(aud?'audio':'video');let done=0;
 const end=r=>{if(done)return;done=1;clearTimeout(t);m.removeAttribute('src');try{m.load()}catch(er){}res(r)};
 const t=setTimeout(()=>end('slow'),ms||30000);m.muted=true;m.preload='metadata';
 m.addEventListener('loadedmetadata',()=>end(aud||m.videoWidth>0?'ok':'bad'));m.addEventListener('error',()=>end('bad'));m.src=src})}
async function playCheckRemote(id,aud){let r='bad';for(const w of [0,5000,12000]){if(w)await new Promise(x=>setTimeout(x,w));r=await playCheck(vurl(id),aud,30000);if(r==='ok')return r}return r}
/* gambar dikecilkan ke 1600 px (jenis yang browser tak kenal dihantar asal) */
async function kecil(file){const bmp=await createImageBitmap(file).catch(()=>null);if(!bmp)return file;const k=Math.min(1,1600/Math.max(bmp.width,bmp.height)),cv=document.createElement('canvas');cv.width=Math.round(bmp.width*k);cv.height=Math.round(bmp.height*k);cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);if(bmp.close)bmp.close();return new Promise((r,j)=>cv.toBlob(b=>b?r(b):j(new Error('Gambar tak dapat dibuka')),'image/jpeg',.82))}
const UP={L:[],on:0,ab:null,part:1,lipat:0,n:0};
const b64=bl=>new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]||'');fr.onerror=()=>rej(new Error('Fail tak dapat dibaca'));fr.readAsDataURL(bl)});
function canUpload(){if(API()&&LOCAL.pin)return true;toast(API()?'Isi PIN pasukan dulu: Settings → Sambungan Google.':'Upload perlukan sambungan Google: Settings → Sambungan Google.',4200);return false}
function pickUpload(path,label,after,o){if(!canUpload())return;o=o||{};upTarget={path,label,after,onFile:o.onFile};const u=$('up');u.value='';u.accept=o.accept||'image/*,video/*';u.multiple=!o.satu;u.click()}
$('up').addEventListener('change',ev=>uploadFiles([...ev.target.files],upTarget));
function uploadFiles(files,t){if(!t||!files.length)return;if(!UP.on)UP.L=UP.L.filter(x=>x.st==='x');
 for(const f of files){const aud=/^audio\//.test(f.type)||AUX.test(f.name),vid=aud||/^video\//.test(f.type)||VXT.test(f.name),it={f,t,aud,vid,n:f.name,size:f.size,sent:0,st:'p',no:++UP.n};
  if(NOAU.test(f.name)){it.st='b';it.err='Format ini tak boleh dimainkan. Tukar ke MP3 dulu'}else if(!vid&&!/^image\//.test(f.type)){it.st='b';it.err='Bukan gambar, video atau lagu'}else if(vid&&f.size>VMAX){it.st='b';it.err='Lebih 35 MB'}UP.L.push(it)}
 UP.lipat=0;jalan()}
async function jalan(){if(UP.on){lukisUp();return}UP.on=1;UP.pin=0;const ab=UP.ab=new AbortController();lukisUp();let ok=0;
 try{for(;;){const p=UP.L.find(x=>x.st==='p');if(p){try{await sedia(p)}catch(er){p.st='x';p.err=er.message}if(ab.signal.aborted)break;lukisUp();continue}
  const a=UP.L.find(x=>x.st==='q');if(!a||UP.pin)break;a.st='a';lukisUp();
  try{await hantar(a,ab.signal);if(a.st==='c'){a.st='o';a.blob=a.f=null;ok++;if(a.t.after)a.t.after(a.id)}}
  catch(er){if(ab.signal.aborted)break;a.st='x';a.err=er.message==='pin'?'PIN salah':navigator.onLine===false||er instanceof TypeError||er.name==='AbortError'?'Terputus':er.message;if(er.message==='pin')UP.pin=1}
  lukisUp()}}
 finally{UP.on=0;UP.ab=null}
 if(ab.signal.aborted)UP.L=[];if(UP.pin)for(const x of UP.L)if(x.st==='q'){x.st='x';x.err='PIN salah'}
 lukisUp();if(ok){MED.list=null;await loadGallery(true)}
 if(UP.L.length&&UP.L.every(x=>x.st==='o'))setTimeout(()=>{if(!UP.on&&UP.L.every(x=>x.st==='o')){UP.L=[];lukisUp()}},5000)}
/* sediakan fail: gambar dikecilkan, video dan lagu dicuba main dulu */
async function sedia(x){const f=x.f;if(x.vid){const u=URL.createObjectURL(f),r=await playCheck(u,x.aud,15000);URL.revokeObjectURL(u);if(r==='bad'){x.st='b';x.err='Tak boleh dimainkan. Export semula sebagai MP4 (H.264) atau MP3';return}x.lokal=r==='ok';x.blob=f;x.mime=x.aud?audMime(f):(f.type||'video/mp4');x.ext=(f.name.match(/\.[a-z0-9]+$/i)||[x.aud?'.mp3':'.mp4'])[0].toLowerCase()}
 else{if(x.t.onFile)await x.t.onFile(f);x.blob=await kecil(f);x.mime='image/jpeg';x.ext='.jpg'}
 x.size=x.blob.size;const d=new Date(),z=v=>String(v).padStart(2,'0');x.nama=`${d.getFullYear()}${z(d.getMonth()+1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}-${x.no}${x.ext}`;x.uid=Date.now().toString(36)+Math.random().toString(36).slice(2,10);x.ada=new Set();x.st='q'}
async function pos1(action,body,sig){const ab=new AbortController(),t=setTimeout(()=>ab.abort(),150000),h=()=>ab.abort();sig.addEventListener('abort',h);
 try{const r=await fetch(API(),{method:'POST',signal:ab.signal,body:JSON.stringify({...body,action,pin:LOCAL.pin,by:LOCAL.sales.n||'-'})}),j=await r.json();if(!j.ok){const e=new Error(j.error||'Ralat');e.sv=1;e.j=j;throw e}return j}finally{clearTimeout(t);sig.removeEventListener('abort',h)}}
/* cuba 3 kali bila internet terputus sekejap */
async function gigih(fn,sig){for(let k=0;;k++){try{return await fn()}catch(er){if(sig.aborted||er.sv&&!/Lock|timeout|Service/i.test(er.message)||k>=2)throw er;await new Promise(r=>setTimeout(r,1500*(k+1)*(k+1)))}}}
async function hantar(x,sig){let j=null;
 if(UP.part&&x.size>98304){const sz=Math.ceil(Math.min(1572864,Math.max(147456,x.size/8))/3)*3,n=Math.ceil(x.size/sz),q=[...Array(n).keys()].filter(i=>!x.ada.has(i));x.bhg=1;
  const kira=()=>{x.sent=[...x.ada].reduce((a,i)=>a+Math.min(sz,x.size-i*sz),0);lukisUp()};
  const satu=async (i,kuat)=>{const data=await b64(x.blob.slice(i*sz,(i+1)*sz));await gigih(()=>pos1('upPart',{uid:x.uid,i,n,data,total:x.size,drive:kuat?1:0},sig),sig);x.ada.add(i);kira()};
  try{if(q.length)await satu(q.shift());/* satu dulu: kalau Code.gs lama, terus guna cara lama */
   let gagal=null;await Promise.all([0,1,2].map(async()=>{while(q.length&&!gagal){try{await satu(q.shift())}catch(er){gagal=er}}}));if(gagal)throw gagal;
   for(let k=0;;k++)try{j=await gigih(()=>pos1('upEnd',{uid:x.uid,n,path:x.t.path,name:x.nama,mime:x.mime,size:x.size},sig),sig);break}catch(er){if(er.message!=='bahagian'||k>1)throw er;for(const i of er.j.miss||[]){x.ada.delete(i);kira();await satu(i,1)}}}
  catch(er){if(er.message!=='action')throw er;UP.part=0;x.bhg=0;x.sent=0;j=null}}
 if(!j){j=await gigih(async()=>pos1('upload',{path:x.t.path,name:x.nama,mime:x.mime,data:await b64(x.blob)},sig),{get aborted(){return true}})}/* tanpa ulang sendiri: elak fail berganda */
 x.sent=x.size;x.id=j.id;x.st='c';lukisUp();
 if(x.vid){const r=await playCheckRemote(j.id,x.aud);if(r==='bad'&&!x.lokal&&await sampai(j.id)){x.st='b';x.err='Tak boleh dimainkan, jadi tidak disimpan';post('delete',{id:j.id}).catch(()=>{});return}
  if(r!=='ok')x.nota='Siap. Drive belum sedia main, biasanya beberapa minit'}}
function lukisUp(){let e=$('upk');const L=UP.L;if(!L.length){if(e)e.remove();return}
 if(!e){e=document.createElement('div');e.id='upk';e.className='upk';e.setAttribute('role','region');e.setAttribute('aria-label','Upload');e.innerHTML='<div class="t"><b role="status"></b><span></span><button type="button" data-uplipat aria-label="Tunjuk / sorok senarai fail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></div><span class="mpb"><i></i></span><div class="ls"></div><div class="ac"></div>';
  e.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('button');if(!b)return;if(b.hasAttribute('data-uplipat')){UP.lipat^=1;lukisUp()}
   else if(b.hasAttribute('data-upbatal')){if(UP.ab)UP.ab.abort()}else if(b.hasAttribute('data-uptutup')){UP.L=[];lukisUp()}
   else if(b.hasAttribute('data-upcuba')){if(UP.pin&&!UP.on&&LOCAL.pin)UP.pin=0;for(const x of UP.L)if(x.st==='x')x.st=x.blob&&x.uid?'q':'p';jalan()}});document.body.appendChild(e)}
 const kb=MYRMuat.kb,M1=L.filter(x=>x.st!=='b'),ok=L.filter(x=>x.st==='o').length,x=L.filter(z=>z.st==='x').length,bd=L.filter(z=>z.st==='b').length,sd=L.some(z=>z.st==='p'),s=M1.reduce((a,z)=>a+z.size,0),d=M1.reduce((a,z)=>a+z.sent,0),p=s?d/s:0,mbk=UP.part,simp=UP.on&&d===s&&s>0;
 const tj=UP.on?sd?`Menyediakan fail ${M1.filter(z=>z.st!=='p').length+1} / ${M1.length}`:simp?'Menyimpan dalam Drive…':mbk?`Menghantar ${Math.floor(p*100)}%`:`Menghantar ${ok} / ${M1.length} fail`:x||bd?`${ok} siap, ${x+bd} gagal`:`${ok} fail siap`;
 e.classList.toggle('x',!UP.on&&!!(x||bd));e.classList.toggle('ok',!UP.on&&!x&&!bd);e.classList.toggle('lp',!!UP.lipat);
 const T=e.querySelector('.t b');if(T.textContent!==tj)T.textContent=tj;e.querySelector('.t span').textContent=UP.on&&!sd&&mbk?`${kb(d)} / ${kb(s)}`:'';
 e.querySelector('.mpb').style.setProperty('--p',UP.on&&sd?0:UP.on&&!mbk?ok/Math.max(1,M1.length):UP.on?p:1);
 const b=z=>z.st==='o'?z.nota||'Siap':z.st==='x'?'Gagal: '+z.err:z.st==='b'?z.err:z.st==='c'?(z.vid?'Menyemak boleh dimainkan…':'Siap'):z.st==='a'?(z.bhg?z.sent>=z.size?'Menyimpan…':`${Math.floor(z.sent/z.size*100)}% (${kb(z.sent)} / ${kb(z.size)})`:'Sedang dihantar · '+kb(z.size)):z.st==='p'?'Menunggu':'Menunggu · '+kb(z.size);
 const ls0=e.querySelector('.ls');ls0.hidden=!!UP.lipat;const sk=ls0.scrollTop;ls0.innerHTML=L.map(z=>`<div class="ufl ${z.st}"><span>${esc(z.n)}</span><span>${esc(b(z))}</span>${z.st==='a'&&z.bhg?`<span class="mpb" style="--p:${z.sent/z.size}"><i></i></span>`:''}</div>`).join('');ls0.scrollTop=sk;
 const ac=UP.on?'<button type="button" class="btn ghost" data-upbatal>Batal</button>':`<button type="button" class="btn ${x?'ghost':'dark'}" data-uptutup>Tutup</button>${x?`<button type="button" class="btn red" data-upcuba>Cuba lagi ${x} fail</button>`:''}`,A=e.querySelector('.ac');if(A.dataset.k!==ac){A.dataset.k=ac;A.innerHTML=ac}}

/* Semak versi baru sekarang. Pulangkan ayat untuk ditunjuk, atau '' bila kad kemas kini ambil alih */
window.MYRSemak=async()=>{try{const v=await getVer();if(!v)return 'Tak dapat semak. Semak internet.';if(!SWREG)return v===VER?'App sudah versi terbaru.':'Ada versi baru. Tutup dan buka semula app.';
 const ada=SWREG.waiting||SWREG.installing;await SWREG.update();if(SWREG.installing||ada)return '';if(VER&&v!==VER){location.reload();return ''}return 'App sudah versi terbaru.'}catch(er){return 'Tak dapat semak. Semak internet.'}};
window.MYRSet={tanya:()=>{if(!ASK)return false;ASK.tutup('');return true},buka:openSet,balik:setBack,ada:()=>!!PEND,simpan,sibuk:()=>!!UP.on||!!SV.run,kunci:()=>[stab,seg,openMat,desOpen,styForm,advMed,openH,openA,SQ===null?0:1,ASK?1:0,document.querySelectorAll('.pindlg:not([hidden])').length].join()};
pull();/* hantar perubahan yang tertinggal dulu (kalau ada), kemudian ambil settings dan gambar terbaru */
['cats'].forEach(id=>{const nav=$(id);if(nav){addSetTab(nav);new MutationObserver(()=>addSetTab(nav)).observe(nav,{childList:true})}});
