/* App katalog MYR (untuk staff): pilihan, settings bersama, gambar Google Drive, brochure, PWA.
   Peringkat atas sengaja tidak dibungkus: lib/tetapan.js (Settings, simpan, upload) guna pemboleh ubah yang sama. */
const D=window.MYR;
const clone=o=>JSON.parse(JSON.stringify(o));
const DEF=clone({M:D.M,WARNA:D.WARNA,HANDLE:D.HANDLE,ADDON:D.ADDON,COMPANY:D.COMPANY});
const {PR,RL,S}=D;
const {art,doorSw,profFront,handleSvg}=window.MYRDraw;
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const CATS=Object.keys(S);
const CHK='<svg viewBox="0 0 24 24" width="14" height="14"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CAM='<svg viewBox="0 0 24 24"><path d="M4 7h3l2-2.5h6L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="13" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const PLUS='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
for(const c of CATS)for(const y of S[c].s){y.t0=y.t;for(const e of y.ex){e.key=slug(e.n);e.n0=e.n;e.t0=e.t}y.exBase=[...y.ex]}
/* C · gaya sendiri (Settings → Design → + Gaya): disalin dari gaya asas, mula dengan satu design */
function applySty(cs){for(const c of CATS){S[c].s=S[c].s.filter(y=>!y.cs);for(const x of ((cs||{})[c]||[])){if(!x||!x.id)continue;const b=S[c].s.find(y=>y.id===x.base)||S[c].s[0];if(!b)continue;
 let ex=[{...b.exBase[0],key:'design-1',n:'Design 1',n0:'Design 1',t:'',t0:'',tags0:''}];
 if(Array.isArray(x.ex)&&x.ex.length){const seen={};ex=x.ex.map((q,i)=>{let k=slug(q.n||'design-'+(i+1))||'design-'+(i+1);while(seen[k])k+='-2';seen[k]=1;return{...q,key:k,n0:q.n,t0:q.t||'',tags0:''}})}
 S[c].s.push({...b,id:x.id,n:x.n||'Gaya baru',tag:x.tag||'',t:x.t||'',t0:x.t||'',m:Array.isArray(x.m)&&x.m.length?x.m:b.m,cs:1,base:b.id,ex,exBase:[...ex]})}}}
/* + Gaya: senarai bentuk & tambahan asas ikut kategori (kod = lukisan yang dipakai). Staff boleh tambah label sendiri. */
const SOPT={dapur:{b:[['Lurus','str'],['L','L'],['U','L'],['Dua deretan','str']],a:[['Pulau','isl'],['Tall unit','tall'],['Rak terbuka','rak'],['Lampu gantung','pend'],['Oven built-in','oven']]},
 almari:{b:[['Pintu engsel','hng'],['Sliding','sld'],['Walk-in','walk'],['Meja solek','dress']],a:[['Cermin','mir'],['Laci','dr'],['Lampu LED','led']]},
 tv:{b:[['Terapung','flt'],['Dinding penuh','wall'],['Rendah','low'],['Display kaca','disp'],['Rak buku','book'],['Arch','tvarch']],a:[['Lampu LED','led'],['Marble','mb'],['Fluted','flu'],['Slat kayu','slat']]}};
const soptFor=(c,k,cu)=>[...((SOPT[c]||{})[k]||[]),...(((cu||{})[c]||{})[k]||[]).map(n=>[n,''])];
/* satu design untuk setiap bentuk yang dipilih */
function nsDesigns(c,f){const B=soptFor(c,'b',draft.customOpt),A=soptFor(c,'a',draft.customOpt),bs=B.filter(x=>f.b.includes(x[0]));if(!bs.length)return null;
 const as=A.filter(x=>f.a.includes(x[0])),hd=HANDLE.find(h=>h.id===f.h);
 return bs.map(([bn,bl])=>{const e={n:`${f.n} ${bn}`,t:as.length?'Termasuk: '+as.map(a=>a[0]).join(', '):'',l:bl||B[0][1],c:f.c||'#f2f0ec'};
  if(hd&&hd.k==='hl')e.hl=1;else if(hd)e.hd=hd.id;
  for(const [,k] of as){if(!k)continue;
   if(c==='dapur'){if(k==='isl'&&e.l==='str')e.l='isl';else if(k==='tall'&&e.l==='L')e.l='tall';else if(k==='rak')e.up='mix';else if(k==='pend'||k==='oven')e[k]=1}
   else if(c==='tv'){if(k==='slat'&&e.l==='wall')e.l='slat';else if(k!=='slat')e[k]=1}
   else e[k]=1}
  return e})}

/* ---------- simpanan tempatan + settings bersama ---------- */
/* kekunci dalam dialog PIN: didaftar awal supaya pengendali kekunci karusel/global tak tangkap Enter, Escape, anak panah */
addEventListener('keydown',ev=>{const d=$('pindlg');if(!d||d.hidden)return;ev.stopImmediatePropagation();
 if(ev.key==='Escape'||ev.key==='BrowserBack'||ev.key==='GoBack'){ev.preventDefault();pinClose();return}
 if(ev.key==='Enter'&&ev.target.id==='pinin'){ev.preventDefault();d.querySelector('form').requestSubmit();return}
 if(ev.key==='Tab'){const f=[...d.querySelectorAll('input,button:not([disabled])')];const i=f.indexOf(document.activeElement);ev.preventDefault();f[(i+(ev.shiftKey?-1:1)+f.length)%f.length].focus()}},true);
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(er){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(er){}}};
let LOCAL={api:'',pin:'',sales:{n:'Faris',p:''},...ls.get('myr-local',{})};
let JUSTLINKED=false;
/* TV showroom: main sahaja, tiada butang ubah. Auto kesan Android tanpa skrin sentuh. */
const APPV='23 Dis (2) · Google Review: 4 gaya buka QR yang ringan, kad ulasan bergilir gaya, QR muat penuh di TV';
/* Kenal TV: nama yang memang TV sahaja, dan jenama TV popular di Malaysia (bila skrin besar melintang) */
const TV_PASTI=/MYRTV|Android ?TV|Google ?TV|SMART-?TV|HbbTV|NetCast|NETTV|CrKey|Tizen|Web0S|webOS|VIDAA|BRAVIA|AQUOS|VIERA|MIBOX|Mi ?Box|MiTV|AFT[A-Z]|SHIELD Android TV|TV ?Box|Coocaa|Skyworth|Changhong|Devant|Amlogic|\bMXQ|\bX96|\bH96|\bT95|\bTX3|Astro ?(Ulti|TV|Box)|Unifi ?(TV|Plus)|Beyond ?TV/i;
const TV_JENAMA=/Samsung|LG|Sony|Sharp|Panasonic|Toshiba|TCL|Hisense|Philips|Haier|Xiaomi|Redmi|Realme|Acer|Polytron|Prism|Nokia|Pensonic|Akira|ISONIC/i;
const isTV=()=>{if(LOCAL.tvMode==='on')return true;if(LOCAL.tvMode==='off')return false;const ua=navigator.userAgent;
 if(TV_PASTI.test(ua))return true;
 const sw=screen.width||innerWidth,sh=screen.height||innerHeight,big=Math.min(sw,sh)>=500&&sw>sh,tab=/Tab|Pad|SM-[TXP]\d/i.test(ua);
 if(/MYRKatalogApp/.test(ua)&&big)return true;
 if(/Android/i.test(ua)&&big&&!tab&&TV_JENAMA.test(ua)&&(/\bTV\b|_TV|TV_/i.test(ua)||!/Mobile/i.test(ua)))return true;
 return /Android/i.test(ua)&&!/Mobile/i.test(ua)&&(navigator.maxTouchPoints||0)===0};
function tvClass(){document.documentElement.classList.toggle('tv',isTV())}
/* Tiga paparan: TV (karusel + detail produk), phone (terus ke katalog), web (karusel + katalog dua lajur) */
const DEV=isTV()?'tv':(Math.min(innerWidth,screen.width||innerWidth)<760?'phone':'web');
document.documentElement.classList.add('dev-'+DEV);
{const q=new URLSearchParams(location.search),sb=q.get('sambung');if(sb&&/^https:\/\/script\.google(usercontent)?\.com\//.test(sb)){LOCAL.api=sb;ls.set('myr-local',LOCAL);JUSTLINKED=true;q.delete('sambung');try{history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash)}catch(er){}}}
let SET=ls.get('myr-set',{});
const API=()=>(LOCAL.api||D.CONFIG.api||new URLSearchParams(location.search).get('a')||'').trim();
let M,WARNA,HANDLE,ADDON,COMPANY,AVAIL,POS={};
const TVDEF={hold:6,glide:3,side:58,big:64,slide:4,allPics:1,musicOn:1,music:'lagu.mp3',vol:60,theme:'asal',cerah:0,rv:'semua',card:'biasa',cardSz:100};
let TV={...TVDEF};
/* tema yang dipilih dengan remote disimpan dalam TV itu sahaja (tak perlu PIN). Bila staff tukar tema dari phone, pilihan TV dibuang */
const tmKod=o=>o.theme+'|'+(+o.cerah?1:0);
function tvEf(t){const o={...TVDEF,...(t||{})},p=DEV==='tv'&&LOCAL.tema;if(p){if(p.asas===tmKod(o)){o.theme=p.t;o.cerah=p.c}else if(SET.v){delete LOCAL.tema;ls.set('myr-local',LOCAL)}}return o}
const cubaTema=(t,c)=>{TV={...TV,theme:t,cerah:c};if(window.MYRNK)MYRNK.refresh()};
function simpanTema(t,c){const o={...TVDEF,...(SET.tv||{})};if(t===o.theme&&!!c===!!+o.cerah)delete LOCAL.tema;else LOCAL.tema={t,c,asas:tmKod(o)};ls.set('myr-local',LOCAL);cubaTema(t,c);toast('Tema TV ini ditukar.')}
function apply(){
 TV=tvEf(SET.tv);
 M={...clone(DEF.M),...clone(SET.mats||{})};
 /* material asal baru (cth. Kaca 4G/5G) tak diduplikasi kalau staff dah buat material sendiri dengan nama sama */
 {const nn=x=>String(x||'').toLowerCase().replace(/[^a-z0-9]/g,''),own=SET.mats||{};for(const k of Object.keys(DEF.M))if(!own[k]&&Object.keys(own).some(j=>j!==k&&nn(own[j]&&own[j].n)===nn(DEF.M[k].n)))delete M[k]}
 window.MYR.M=M;
 WARNA=clone(SET.warna||DEF.WARNA);window.MYR.W=WARNA;HANDLE=clone(SET.handles||DEF.HANDLE);ADDON=clone(SET.addons||DEF.ADDON);
 COMPANY={...DEF.COMPANY,...(SET.company||{})};AVAIL=SET.avail||{};POS=SET.pos||{};applySty(SET.customSty);
 for(const c of CATS)for(const y of S[c].s){
  const cu=((SET.customEx||{})[`${c}/${y.id}`]||[]).filter(x=>x&&x.key);
  y.ex=[...y.exBase,...cu.map(x=>{const b=y.exBase[+x.base||0]||y.exBase[0];return {...b,key:x.key,n0:x.n||'Design baru',t0:x.t||'',tags0:x.tags||'',lok0:x.lok||'',thn0:x.thn||'',custom:1,base:+x.base||0}})];
  y.t=(SET.styleText||{})[`${c}/${y.id}`]||y.t0;for(const e of y.ex){const x=(SET.exText||{})[`${c}/${y.id}/${e.key}`]||{};e.n=x.n||e.n0;e.t=x.t||e.t0;e.tags=String(x.tags!=null?x.tags:(e.tags0||'')).split(',').map(s=>s.trim()).filter(Boolean);e.lok=String(x.lok!=null?x.lok:(e.lok0||'')).trim();e.thn=String(x.thn!=null?x.thn:(e.thn0||'')).trim()}}
}
apply();

/* ---------- gambar (Google Drive) ---------- */
let G={};
const img=(id,w)=>`https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w||1600}`;
const pathEx=(c,y,e)=>`${c}/${y.id}/${e.key}`;
const vurl=id=>`https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t`;
const withCover=(p,l)=>{const c=(SET.cover||{})[p];if(!c)return l;const i=l.findIndex(x=>x.id===c);return i>0?[l[i],...l.slice(0,i),...l.slice(i+1)]:l};
const phEx=(c,y,e)=>withCover(pathEx(c,y,e),G[pathEx(c,y,e)]||[]);
const phSty=(c,y)=>[...(G[`${c}/${y.id}`]||[]),...y.ex.flatMap(e=>phEx(c,y,e))];
const phHandle=h=>(G[`handle/${h.id}`]||[])[0]||(h.img?{id:h.img}:null);

/* ---------- QR + pautan customer ---------- */
const VIEWQ=new URLSearchParams(location.search);const VIEW=VIEWQ.get('lihat');const VMATK=VIEW?'':VIEWQ.get('material');
const NK=!VIEW&&!VMATK; /* karusel (lib/baru.js) untuk semua peranti, kecuali halaman customer */
const viewUrl=(c,y,e)=>{const u=new URL(location.href);u.hash='';u.search='';u.searchParams.set('lihat',`${c}/${y.id}/${e.key}`);if(LOCAL.sales&&LOCAL.sales.n)u.searchParams.set('s',LOCAL.sales.n);if(LOCAL.sales&&LOCAL.sales.p)u.searchParams.set('p',LOCAL.sales.p);if(!D.CONFIG.api&&LOCAL.api)u.searchParams.set('a',LOCAL.api);return u.toString()};
const salesQ=u=>{if(LOCAL.sales&&LOCAL.sales.n)u.searchParams.set('s',LOCAL.sales.n);if(LOCAL.sales&&LOCAL.sales.p)u.searchParams.set('p',LOCAL.sales.p);if(!D.CONFIG.api&&LOCAL.api)u.searchParams.set('a',LOCAL.api);return u.toString()};
/* link keterangan material untuk customer (?material=mel) */
const matUrl=k=>{const u=new URL(location.href);u.hash='';u.search='';u.searchParams.set('material',k);return salesQ(u)};
window.MYRMatLink=matUrl;window.MYRqr=t=>qrSvg(t);
window.MYRMatShare=k=>{const u=matUrl(k),n=((M[k]||{}).n)||'Material';
 if(navigator.share){navigator.share({title:`${n} · ${COMPANY.nama}`,text:`Keterangan material ${n}`,url:u}).catch(()=>{});return}
 const done=()=>toast('Link disalin. Tampal dalam WhatsApp untuk hantar kepada customer.',4000);
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(done,()=>prompt('Salin link ni:',u));else prompt('Salin link ni:',u)};
function qrSvg(text){try{const q=qrcode(0,'M');q.addData(text);q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c} ${r}h1v1h-1z`;return `<svg viewBox="-3 -3 ${n+6} ${n+6}" shape-rendering="crispEdges" role="img" aria-label="Kod QR"><rect x="-3" y="-3" width="${n+6}" height="${n+6}" rx="2" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}catch(er){return ''}}
/* kedudukan gambar (Settings → Design → Laras): x,y = titik fokus %, z = zum, f = 1 tunjuk penuh tanpa potong */
const pnum=v=>{v=parseFloat(v);return isFinite(v)?Math.max(0,Math.min(100,v)):50};
const posAttr=id=>{const p=POS[id];if(!p)return '';return ` style="--ox:${pnum(p.x)}%;--oy:${pnum(p.y)}%;--z:${Math.max(1,Math.min(3,+p.z||1))}"${p.f?' data-fit="1"':''}`};
const slidesHtml=(list,w,cover)=>{const ims=list.filter(m=>!m.v).slice(0,6);if(!ims.length)return '';const s=cover?0:Math.floor(Math.random()*ims.length);return `<div class="slides">${ims.map((m,i)=>`<img class="${i===s?'on':''}" src="${esc(img(m.id,w))}" alt="" draggable="false" decoding="async" ${i===s?'':'loading="lazy"'}${posAttr(m.id)}>`).join('')}</div>`};
function stepSlides(root){const ims=root&&root.querySelectorAll('.slides img');if(!ims||ims.length<2)return;let i=[...ims].findIndex(x=>x.classList.contains('on'));ims[i<0?0:i].classList.remove('on');ims[(i+1)%ims.length].classList.add('on')}
const projT=e=>[e.lok,e.thn?'Siap '+e.thn:'',...(e.tags||[])].filter(Boolean);
const tagsHtml=(t,cls)=>t&&t.length?`<span class="${cls||'tags'}">${t.map(x=>`<i>${esc(x)}</i>`).join('')}</span>`:'';

/* ---------- state ---------- */
const st={cat:'dapur',s:0,e:0,mat:null,prof:null,col:-1,hids:[],px:'',flood:false,adds:new Set(),note:'',cust:'',size:'',priceOn:false,price:'',priceNote:'',dd:false};
const cur=()=>{const C=S[st.cat],y=C.s[st.s],e=y.ex[st.e];return{C,y,e,ms:matsFor(st.cat,y,e)}};
function matsFor(c,y,e){
 const cf=(SET.exCfg||{})[`${c}/${y.id}/${e.key}`];
 if(cf&&cf.m&&cf.m.length){const l=cf.m.filter(k=>M[k]);if(l.length)return l}
 const custom=Object.keys(M).filter(k=>!DEF.M[k]);
 let list=[...new Set([...(e.m||y.m),...custom])].filter(k=>M[k]);
 if(AVAIL[c])list=list.filter(k=>AVAIL[c].includes(k));
 if(!list.length)list=(AVAIL[c]||Object.keys(M)).filter(k=>M[k]);
 if(!list.length)list=Object.keys(M).slice(0,1);
 return list;
}
const isShk=m=>(M[m]||{}).rupa==='shk'||(M[m]||{}).rupa==='shkpaint';
const defHandle=e=>{if(e.hd&&HANDLE.some(h=>h.id===e.hd))return [e.hd];const want=e.hl?'hl':e.h==='#c9a54a'?'gold':'hitam';const h=HANDLE.find(h=>want==='hl'?h.k==='hl':h.id.includes(want))||HANDLE[0];return h?[h.id]:[]};
function fix(){
 const{y,e,ms}=cur();
 if(!ms.includes(st.mat)){st.mat=st.flood?(ms.find(k=>M[k].banjir)||ms[0]):ms[0];st.col=-1}
 const px=st.cat+y.id+st.e;
 if(st.px!==px){st.prof=e.prof||y.prof||'klasik';{const cf=(SET.exCfg||{})[`${st.cat}/${y.id}/${e.key}`];st.hids=cf&&cf.h&&cf.h.length?cf.h.filter(id=>HANDLE.some(h=>h.id===id)):defHandle(e);if(!st.hids.length)st.hids=defHandle(e)}st.col=-1;st.px=px;st.pv=phEx(st.cat,y,e).length?'g':'l';st.pvAuto=true}
 st.hids=st.hids.filter(id=>HANDLE.some(h=>h.id===id));
 if(st.col>=pal().length)st.col=-1;
}
/* warna yang ada untuk satu material: palet dia tolak yang ditutup (wx). Shaker Aluminium asal: tiada corak kayu */
function wxOf(k,m,P){return Array.isArray(m.wx)?m.wx:(k==='sal'?P.filter(c=>c.w).map(c=>c.n):[])}
function palFor(k){const m=M[k]||{},P=WARNA[m.col]||[],x=wxOf(k,m,P),L=P.filter(c=>!x.includes(c.n));return L.length?L:P}
window.MYR.palFor=palFor;
const pal=()=>palFor(st.mat);
const colObj=()=>st.col>=0?pal()[st.col]:null;
const hds=()=>st.hids.map(id=>HANDLE.find(h=>h.id===id)).filter(Boolean);
const hdMain=()=>hds()[0]||{k:'bar',c:'#3a3530',n:'Ikut design'};
const opts=()=>{const c=colObj();return {col:c?{...c,tex:c.img?img(c.img,400):''}:null,hd:hdMain()}};
const swStyle=c=>`background-color:${esc(c.c)}${c.img?`;background-image:url('${esc(img(c.img,200))}')`:''}`;
const colName=()=>{const c=colObj();return c?(c.n+(c.kod?` (${c.kod})`:'')):'Warna asal design'};
const colHex=()=>{const c=colObj(),{e}=cur();return c?c.c:((M[st.mat]||{}).rupa==='shkpaint'&&e.w?(e.p||'#e6dccd'):e.c)};
const addsFor=()=>ADDON.filter(a=>(a.for||[]).includes(st.cat));
const hNames=()=>hds().map(h=>h.n).join(' + ')||'Ikut design';
function save(){try{const h='#'+[st.cat,cur().y.id,st.e,st.mat].join('-');if(location.hash!==h)history.replaceState(null,'',h)}catch(er){}}
function load(){const p=location.hash.slice(1).split('-');if(!S[p[0]])return;st.cat=p[0];const i=S[p[0]].s.findIndex(x=>x.id===p[1]);if(i<0)return;st.s=i;if(S[p[0]].s[i].ex[+p[2]])st.e=+p[2];if(M[p[3]])st.mat=p[3]}

const thumb=(c,y,e,mat,prof,u,o)=>{const ph=e?phEx(c,y,e):phSty(c,y);return ph.length?`<img src="${esc(img(ph[0].id,600))}" alt="" loading="lazy"${posAttr(ph[0].id)}>`:art(e||y.ex[0],mat,prof,u,o)};
const hIcon=(h,big)=>{const p=h&&h.id?phHandle(h):null;if(p)return `<img src="${esc(img(p.id,big?800:200))}" alt="" loading="lazy">`;return `<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="8" y="3" width="28" height="38" rx="2" fill="#f4f1ec" stroke="#0003"/>${handleSvg(h,8,3,28,38,false).replace(/height="14"/,'height="16"')}</svg>`};

/* ---------- render utama ---------- */
function render(){
 if(VIEW){renderView();return}
 if(VMATK){renderMatPage();return}
 fix();const{C,y,e,ms}=cur(),m=M[st.mat],o=opts(),hm=hdMain();
 const total=C.s.reduce((a,x)=>a+x.ex.length,0);
 /* phone: label pendek (Dapur, Wardrobe, TV) supaya tak pecah dua baris, sama macam skrin Material */
 const catN=k=>{const n=S[k].n;if(DEV!=='phone')return n;const t=n.replace(/^Kabinet\s+/i,'');return t.charAt(0).toUpperCase()+t.slice(1)};
 $('cats').innerHTML=CATS.map(k=>`<button aria-pressed="${k===st.cat}" data-cat="${k}" aria-label="${esc(S[k].n)}">${esc(catN(k))}</button>`).join('');
 const pn=isShk(st.mat)?` · ${PR[st.prof].n}`:'';
 $('dt').textContent=e.n;$('ds').textContent=`${m.n} · ${colName()} · ${hNames()}`;
 const bad=k=>st.flood&&!M[k].banjir;
 const ph=phEx(st.cat,y,e);
 $('pic').innerHTML=`<div class="ttl"><h1>${C.n}<span>${esc(y.n)}</span></h1><div class="ring" aria-label="${total} design"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke="#e3e6ea" stroke-width="5"/><circle cx="32" cy="32" r="28" fill="none" stroke="#e11d2a" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(176*(st.s+1)/C.s.length).toFixed(1)} 176" transform="rotate(-90 32 32)"/></svg><div><b>${total}</b><small>design</small></div></div></div>
 <div class="stage"><div class="pv${st.pv==='g'&&ph.length?' gm':''}">${st.pv==='g'&&ph.length?(ph[0].v?`<video class="pvid" muted loop playsinline autoplay poster="${esc(img(ph[0].id,2200))}" src="${esc(vurl(ph[0].id))}"></video>`:slidesHtml(ph,2200,!!(SET.cover||{})[pathEx(st.cat,y,e)])):art(e,st.mat,st.prof,'P',o)}
  ${ph.length?`<div class="pvt" role="group" aria-label="Paparan"><button data-pv="g" aria-pressed="${st.pv==='g'}">Gambar ${ph.length}</button><button data-pv="l" aria-pressed="${st.pv!=='g'}">Lukisan</button></div>`:''}
  <div class="fl tl"><span class="ic">${CHK}</span><b>${esc(y.n)}</b></div>
  <div class="fl bl"><span class="sq" style="${colObj()?swStyle(colObj()):`background:${esc(colHex())}`};background-size:cover"></span><span><b>${esc(m.n)}</b>${esc(colName())}${pn}</span></div>
  <div class="fl br"><span class="ic">${hIcon(hm)}</span><span><b>Handle</b>${esc(hNames())}</span></div>
  ${DEV==='phone'?'':`<div class="side"><button data-gal aria-label="Gambar projek (${ph.length})">${CAM}${ph.length?`<span class="n">${ph.length}</span>`:''}</button><button data-up aria-label="Tambah gambar projek">${PLUS}</button><button data-qr aria-label="Kod QR untuk customer"><svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button></div>`}</div>
  <div class="cap"><b>${DEV==='phone'?`<em class="capn">${esc(e.n)}</em>`:esc(e.n)}${tagsHtml(projT(e))}<button class="edit" data-edit aria-label="Ubah nama, keterangan dan gambar design ni" title="Ubah nama dan gambar">✎</button>${DEV==='phone'?`<button class="edit capb" data-up aria-label="Tambah gambar projek" title="Tambah gambar">${PLUS}</button><button class="edit capb" data-qr aria-label="Kod QR untuk customer" title="Kod QR"><svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>`:''}</b><span>${esc(e.t)}</span></div></div>`;

 let sn=0;const step=(t,v)=>`<div class="ch step"><h2><i aria-hidden="true">${++sn}</i>${t}</h2>${v?`<span>${v}</span>`:''}</div>`;
 let L=`<div class="card" data-st="g">${step('Pilih gaya',esc(y.n))}<div class="gy">${C.s.map((x,i)=>{const mm=matsFor(st.cat,x,x.ex[0]);return `<button class="gt${st.flood&&!mm.some(k=>M[k].banjir)?' off':''}" aria-pressed="${i===st.s}" data-s="${i}"><span class="im">${thumb(st.cat,x,null,mm[0],x.prof,'S'+i)}</span><b>${esc(x.n)}</b>${x.tag?`<small>${esc(x.tag)}</small>`:''}</button>`}).join('')}</div><p class="sdesc">${esc(y.t)}</p></div>`;
 L+=`<div class="card" data-st="e">${step('Pilih design',esc(e.n))}<div class="des">${y.ex.map((x,i)=>{const n=phEx(st.cat,y,x).length;return `<button class="dz" aria-pressed="${i===st.e}" data-e="${i}"><span class="im">${thumb(st.cat,y,x,i===st.e?st.mat:matsFor(st.cat,y,x)[0],x.prof||y.prof,'E'+i,i===st.e?o:null)}</span>${n?`<span class="pc">${n} gambar</span>`:''}${i===st.e?'<span class="tick"></span>':''}<b>${esc(x.n)}</b><small>${esc(x.t)}</small></button>`}).join('')}</div></div>`;
 const kuat=k=>RL.filter((l,i)=>((M[k].r||[])[i]||0)>=4);
 L+=`<div class="two"><div class="card" data-st="m">${step('Pilih material pintu',esc(m.n))}<p class="hint3">Tekan material untuk tengok kelebihan dan spesifikasi.</p><div class="mats">${ms.map(k=>`<button class="mt" aria-pressed="${k===st.mat}" aria-haspopup="dialog" data-m="${k}">${doorSw(e,k,st.prof,'M'+k,{hd:hm})}<span><b>${esc(M[k].n)}</b><small class="${bad(k)?'bad':''}">${bad(k)?'Tak sesuai kawasan banjir':esc(M[k].sub)}</small><span class="kt">${M[k].banjir?'<em class="kb">Kalis banjir</em>':''}${kuat(k).map(l=>`<em>${esc(l)}</em>`).join('')}</span></span><i></i><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join('')}</div>${st.flood&&!m.banjir?`<p class="mwarn">Kawasan banjir: pilih material kalis banjir.${ms.some(k=>M[k].banjir)?'':' Design ini belum ada pilihan kalis banjir.'}</p>`:''}</div>
  <div class="card" data-st="w">${step('Pilih warna',esc(colName()))}<div class="sw"><button aria-pressed="${st.col<0}" data-c="-1" aria-label="Warna asal design" title="Warna asal design"><span class="dot${e.w&&m.rupa!=='shkpaint'?' w':''}" style="background-color:${esc(m.rupa==='shkpaint'&&e.w?(e.p||'#e6dccd'):e.c)}"></span>Asal</button>${pal().map((c,i)=>`<button aria-pressed="${i===st.col}" data-c="${i}"><span class="dot${c.w&&!c.img?' w':''}${c.img?' ph':''}" style="${swStyle(c)}"></span>${esc(c.n)}</button>`).join('')}</div></div></div>`;
 L+=`<div class="card hcard" data-st="h">${step('Pilih handle',esc(hNames()))}<p class="hint3">Boleh pilih lebih dari satu.</p>
  <button class="dd" data-dd aria-expanded="${st.dd}"><span class="ddv">${hds().length?hds().map(h=>`<span class="hc"><span class="hi">${hIcon(h)}</span>${esc(h.n)}</span>`).join(''):'<span class="mut">Pilih handle</span>'}</span><svg viewBox="0 0 24 24" class="car"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  ${st.dd?`<div class="ddl" role="listbox" aria-multiselectable="true">${HANDLE.map(h=>`<button class="ddo" role="option" aria-selected="${st.hids.includes(h.id)}" data-h="${esc(h.id)}"><span class="hi big">${hIcon(h)}</span><span><b>${esc(h.n)}</b><small>${esc(h.t||'')}</small></span><i></i></button>`).join('')||'<p class="mut">Belum ada handle. Tambah dalam Settings.</p>'}<button class="btn dark" data-dd style="justify-self:end">Siap</button></div>`:''}
</div>`;
 if(isShk(st.mat))L+=`<div class="card" data-st="p">${step('Pilih profil Shaker',esc(PR[st.prof].n))}<div class="pf">${Object.keys(PR).map(k=>`<button class="pb" aria-pressed="${k===st.prof}" data-p="${k}"><svg viewBox="0 0 70 58" aria-hidden="true">${profFront(k)}</svg><svg viewBox="0 0 70 20" aria-hidden="true"><path d="${PR[k].sec}" fill="#d9c7ae" stroke="#5a4a3a"/></svg><b>${PR[k].n}</b>${k===st.prof?'<span class="tick"></span>':''}</button>`).join('')}</div></div>`;
 L+=`<div class="card" data-st="a">${step('Item tambahan',st.adds.size?st.adds.size+' dipilih':'')}<p class="hint3">Tick yang customer nak.</p><div class="adds">${addsFor().map(a=>`<label class="ad"><input type="checkbox" data-a="${esc(a.id)}" ${st.adds.has(a.id)?'checked':''}><span>${esc(a.n)}</span></label>${a.note&&st.adds.has(a.id)?`<input class="note" id="note" placeholder="Nama / kod dari buku katalog" value="${esc(st.note)}">`:''}`).join('')||'<p class="mut">Tiada item untuk kategori ni.</p>'}</div></div>`;
 L+=`<div class="card" data-st="b">${step('Jana brochure untuk customer','')}
  <div class="form"><label class="fld">Nama customer<input id="cust" value="${esc(st.cust)}" placeholder="Contoh: Puan Aminah" autocomplete="off"></label><label class="fld">Ukuran (pilihan)<input id="size" value="${esc(st.size)}" placeholder="Contoh: 10 kaki" autocomplete="off"></label></div>
  <label class="ad" style="margin-bottom:6px"><input type="checkbox" id="pon" ${st.priceOn?'checked':''}><span>Ada harga</span></label>
  ${st.priceOn?`<div class="form"><label class="fld">Harga (RM)<input id="price" inputmode="decimal" value="${esc(st.price)}" placeholder="18500"></label><label class="fld">Nota harga<input id="pnote" value="${esc(st.priceNote)}" placeholder="Contoh: termasuk tabletop"></label></div>`:''}
  <button class="cta wide" data-bro>Jana brochure <svg viewBox="0 0 24 24"><path d="M8 16L16 8M9 8h7v7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`;
 /* A · satu langkah pada satu masa: tab langkah bergaris merah + bar bawah (ringkasan, Seterusnya, Brochure) */
 if(DEV!=='tv'){const SL=stepList();if(!SL.some(x=>x[0]===STP))STP='m';const ix=SL.findIndex(x=>x[0]===STP),nx=SL[ix+1];
  const tabs=`<nav class="stp" role="tablist" aria-label="Langkah">${SL.map(([k,n],i)=>`<button type="button" role="tab" data-stp="${k}" aria-selected="${k===STP}" class="${i<ix?'done':''}"><em>${i+1}</em>${n}</button>`).join('')}</nav>`;
  const foot=`<div class="stpf"><div class="t"><b>${esc(m.n)} · ${esc(colName())}</b><small>${esc(hNames())}${st.adds.size?` · ${st.adds.size} item`:''}</small></div>${nx?`<button type="button" class="btn g" data-stp="${nx[0]}" aria-label="Seterusnya: ${nx[1]}">Seterusnya <span aria-hidden="true">›</span></button>`:''}<button type="button" class="cta" data-bro>${DEV==='phone'?'Brochure':'Jana brochure'}</button></div>`;
  L=tabs+`<div class="stpb" data-cur="${STP}">${L}</div>`+foot;$('opt').classList.add('stepped')}
 $('opt').innerHTML=L;save();
}
let STP='m';
const stepList=()=>[['g','Gaya'],['e','Design'],['m','Material'],['w','Warna'],['h','Handle'],...(isShk(st.mat)?[['p','Profil']]:[]),['a','Tambahan'],['b','Brochure']];

/* ---------- paparan detail material (keluar di depan, besar) ---------- */
let MS=null;
function matBody(k,flood){
 const m=M[k]||{},r=m.r||[];
 const status=flood&&!m.banjir?`<p class="mstat warn">Tak sesuai kawasan banjir. Pilih material kalis banjir (aluminium).</p>`:m.banjir?`<p class="mstat ok">Sesuai kawasan banjir. Badan kabinet ${esc(m.body||'aluminium')}.</p>`:m.warn?`<p class="mstat warn">${esc(m.warn)}</p>`:'';
 return `<h2 id="mdt">${esc(m.n)}${m.banjir?' <span class="fb">Kalis banjir</span>':''}</h2><p class="msub">${esc(m.sub||'')}</p>${status}
  ${m.fit?`<div class="mfit"><b>Sesuai untuk</b><p>${esc(m.fit)}</p></div>`:''}
  ${(m.plus||[]).length?`<h3>Kelebihan</h3><ul class="plus">${m.plus.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}
  <h3>Penilaian</h3><div class="rt">${RL.map((l,i)=>`<span>${l}</span><div class="meter" role="img" aria-label="${l} ${r[i]||0} daripada 5"><i style="width:${(r[i]||0)*20}%"></i></div><em>${r[i]||0}/5</em>`).join('')}</div>
  ${(m.det||[]).length?`<h3>Spesifikasi</h3><table><tbody>${m.det.map(x=>`<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join('')}</tbody></table>`:''}`;
}
/* dari halaman customer ?lihat: pautan ke keterangan penuh material */
function matFull(k){const mk=window.MYRMaterial&&MYRMaterial.keyFor?MYRMaterial.keyFor(k):'';if(!VIEW||!mk)return '';const q=new URLSearchParams();q.set('material',mk);['s','p','a'].forEach(x=>{const v=VIEWQ.get(x);if(v)q.set(x,v)});return `<a class="vmfull" href="?${q}">Baca keterangan penuh ›</a>`}
function renderMatSheet(){
 if(!MS)return;const k=MS.list[MS.i],n=MS.list.length,cfg=MS.ctx==='cfg';
 const pic=cfg?art(cur().e,k,st.prof,'MS',opts()):art(MS.e,k,MS.prof,'MS');
 $('mbox').innerHTML=`<header class="mhd"><span class="mcount">Material pintu ${MS.i+1} / ${n}</span><button class="mcl" id="mdx" data-mclose aria-label="Tutup">${'✕'}</button></header>
  <div class="mscroll"><div class="mgrid"><figure class="mprev">${pic}<figcaption>${cfg?`${esc(cur().e.n)} dengan ${esc(M[k].n)}`:`Lukisan ${esc(MS.e.n)} dengan ${esc(M[k].n)}`}</figcaption></figure><div class="minfo">${matBody(k,cfg&&st.flood)}${cfg?'':matFull(k)}</div></div></div>
  <footer class="mft">${n>1?`<button class="btn ghost" data-ms="-1" aria-label="Material sebelum">‹ Sebelum</button><button class="btn ghost" data-ms="1" aria-label="Material seterusnya">Seterusnya ›</button>`:''}<span class="msel">${cfg?'Dipilih untuk design ni':''}</span><button class="btn dark" data-mclose>${cfg?'Guna material ni':'Tutup'}</button></footer>`;
}
function selectMat(k){if((M[k]||{}).col!==(M[st.mat]||{}).col)st.col=-1;st.mat=k;st.pv='l';st.pvAuto=false;render()}
function openMatSheet(list,i,ctx,extra){
 MS={list,i,ctx,trigger:document.activeElement,...(extra||{})};if(ctx==='cfg')selectMat(list[i]);
 renderMatSheet();$('matdlg').hidden=false;document.body.style.overflow='hidden';
 try{history.pushState({mat:1},'');MS.pushed=true}catch(er){}
 requestAnimationFrame(()=>{const x=$('mdx');if(x)x.focus()});
}
function closeMatSheet(fromPop){
 if($('matdlg').hidden)return;const m=MS;$('matdlg').hidden=true;MS=null;
 if($('setdlg').hidden&&$('brodlg').hidden&&$('gal').hidden)document.body.style.overflow='';
 if(!fromPop&&m&&m.pushed){SKIPPOP++;try{history.back()}catch(er){SKIPPOP--}}
 const t=m&&m.ctx==='cfg'?document.querySelector(`.mt[data-m="${m.list[m.i]}"]`):m&&m.trigger;if(t&&t.focus)t.focus();
}
function stepMat(d){if(!MS)return;MS.i=(MS.i+d+MS.list.length)%MS.list.length;if(MS.ctx==='cfg')selectMat(MS.list[MS.i]);renderMatSheet()}
$('matdlg').addEventListener('click',ev=>{if(ev.target.id==='matdlg'){closeMatSheet();return}const b=ev.target.closest('button');if(!b)return;if(b.dataset.ms){stepMat(+b.dataset.ms);return}if(b.hasAttribute('data-mclose'))closeMatSheet()});
$('matdlg').addEventListener('keydown',ev=>{
 if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){if(ev.target.closest('input,textarea'))return;ev.preventDefault();stepMat(ev.key==='ArrowRight'?1:-1);return}
 if(ev.key==='Tab'){const f=[...$('mbox').querySelectorAll('button')];if(!f.length)return;const a=f[0],z=f[f.length-1];if(ev.shiftKey&&document.activeElement===a){ev.preventDefault();z.focus()}else if(!ev.shiftKey&&document.activeElement===z){ev.preventDefault();a.focus()}}
});

/* ---------- lagu latar: TV sahaja (phone dan web tak main lagu) ---------- */
const ytId=u=>{const m=String(u||'').match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);return m?m[1]:''};
const MUS={src:''};
function musicVol(){const v=Math.max(0,Math.min(100,+TV.vol||0)),a=$('music').querySelector('audio');if(a)a.volume=v/100}
function musicSync(){
 if(DEV!=='tv')return;
 let want=TV.musicOn&&TV.music?String(TV.music).trim():'';
 if(want&&ytId(want))want='lagu.mp3';
 {const m=/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?[^#]*id=)([\w-]{20,})/.exec(want)||/docs\.google\.com\/[^#]*[?&]id=([\w-]{20,})/.exec(want);if(m)want=`https://drive.usercontent.google.com/download?id=${encodeURIComponent(m[1])}&export=download&confirm=t`} /* link kongsi Google Drive → link terus fail */ /* link YouTube tak boleh main tanpa player di skrin: guna fail MP3 */
 const box=$('music');box.hidden=true;
 if(want===MUS.src){musicVol();return}
 MUS.src=want;MUS.n=(MUS.n||0)+1;const run=MUS.n;box.innerHTML='';if(!want)return;
 const did=(/[?&]id=([\w-]{20,})/.exec(want)||[])[1]||'';
 box.innerHTML=`<audio autoplay loop preload="auto"></audio>`;const a=box.querySelector('audio');musicVol();
 const play=src=>{if(run!==MUS.n)return;a.src=src;const p=a.play();if(p&&p.catch)p.catch(()=>{})};
 if(!did){a.addEventListener('error',()=>{if(run===MUS.n)toast('Lagu tak dapat dimainkan. Semak link lagu dalam Settings → Muzik.',8000)});play(want);return}
 /* lagu dari Google Drive: 1) salinan dalam TV  2) link terus Drive  3) link kedua  4) sambungan Google (Code.gs)  5) lagu asal.
    Notis keluar HANYA bila lagu asal memang sedang main sebagai ganti, sekali sahaja untuk setiap lagu (tak berulang bila app dibuka semula) */
 const alt=want.replace('https://drive.usercontent.google.com/download','https://drive.google.com/uc');
 let step=-1,ok=0,tw=0,rt=0;const live=()=>run===MUS.n&&a.isConnected;
 const later=()=>{clearTimeout(rt);rt=setTimeout(async()=>{if(!live())return;if(await laguApi(did,1)==='ada'&&live()){MUS.src='';musicSync();return}if(live()&&step>4&&a.error){a.load();play('lagu.mp3')}later()},120000)};
 const go=async k=>{if(!live()||k<=step)return;step=k;ok=0;clearTimeout(tw);let u='';
  if(k===0){u=await laguCached(did);if(!live()||step!==k)return;if(!u)return go(1)}
  else if(k===1)u=want;else if(k===2)u=alt;
  else if(k===3){u=await laguApi(did);if(!live()||step!==k)return;if(!u)return go(4)}
  else{step=5;MUS.now='asal';play('lagu.mp3');later();return}
  play(u);
  /* Drive diam (tiada ralat, tiada bunyi) lebih 25 saat → cuba cara seterusnya */
  if(k===1||k===2)tw=setTimeout(()=>{if(step===k&&!ok&&a.readyState<3)go(k+1)},25000)};
 a.addEventListener('error',()=>{if(!live()||step>4||ok)return;if(a.error&&a.networkState===3)go(step+1)});
 a.addEventListener('playing',()=>{if(!live()||ok)return;ok=1;clearTimeout(tw);const K='myr-lagu-ganti';
  if(step>4){if(ls.get(K,'')!==did){ls.set(K,did);toast('Lagu upload tak dapat dibuka. Lagu asal dimainkan.',6000)}return}
  MUS.now='upload';ls.set(K,'');if(step===1||step===2)setTimeout(()=>{if(live())laguApi(did,1)},20000)});
 go(0);
}
/* salinan lagu dalam TV (Cache Storage): main laju, tak bergantung pada Drive. Simpan satu lagu sahaja. */
const LCACHE='myr-lagu',lkey=id=>`/lagu-cache/${id}`;
async function laguCached(id){try{if(!('caches' in window))return '';const c=await caches.open(LCACHE),r=await c.match(lkey(id));if(!r)return '';return URL.createObjectURL(await r.blob())}catch(er){return ''}}
async function laguApi(id,bg){try{if(!API()||!('caches' in window)&&bg)return '';const c='caches' in window?await caches.open(LCACHE):null;
  if(c&&bg&&await c.match(lkey(id)))return 'ada';
  const ab=new AbortController(),tt=setTimeout(()=>ab.abort(),90000);let j;try{j=await (await fetch(API()+'?action=lagu&id='+encodeURIComponent(id),{cache:'no-store',signal:ab.signal})).json()}finally{clearTimeout(tt)}if(!j.ok||!j.b64)return '';
  const bin=atob(j.b64),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  const blob=new Blob([u8],{type:j.mime||'audio/mpeg'});
  if(c){for(const k of await c.keys())await c.delete(k);await c.put(lkey(id),new Response(blob,{headers:{'content-type':blob.type}}))}
  return bg?(c?'ada':''):URL.createObjectURL(blob)}catch(er){return ''}}
/* browser boleh sekat bunyi sebelum ada sentuhan: sentuhan / butang remote pertama mulakan lagu */
function musicKick(){if(DEV!=='tv'||!MUS.src)return;const a=$('music').querySelector('audio');if(a&&a.paused){const p=a.play();if(p&&p.catch)p.catch(()=>{})}}
addEventListener('pointerdown',musicKick,true);addEventListener('keydown',musicKick,true);
/* video dengan bunyi sedang main → lagu latar berhenti sekejap, kemudian sambung sendiri */
function musicDuck(){if(DEV!=='tv'||!MUS.src)return;const a=$('music').querySelector('audio');if(!a)return;
 const loud=[...document.querySelectorAll('video')].some(v=>!v.paused&&!v.ended&&!v.muted&&v.volume>0&&v.isConnected);
 if(loud&&!a.paused){MUS.duck=1;a.pause()}else if(!loud&&MUS.duck&&!MUS.away){MUS.duck=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}}
for(const ev of ['play','pause','ended','volumechange','emptied'])document.addEventListener(ev,e=>{if(e.target&&e.target.tagName==='VIDEO')setTimeout(musicDuck,0)},true);
setInterval(musicDuck,1500);
/* app keluar (TV ke skrin utama / app lain): jeda lagu dan video. Masuk semula: sambung lagu.
   Dipanggil oleh APK (MYRLife) dan juga oleh browser (visibilitychange). */
window.MYRLife=function(on){MUS.away=!on;const a=$('music').querySelector('audio');
 if(!on){if(a)a.pause();document.querySelectorAll('video').forEach(v=>{if(!v.paused){v.dataset.away='1';v.pause()}});return}
 document.querySelectorAll('video[data-away]').forEach(v=>{delete v.dataset.away;const q=v.play();if(q&&q.catch)q.catch(()=>{})});
 if(a&&DEV==='tv'&&a.paused&&!MUS.duck){const p=a.play();if(p&&p.catch)p.catch(()=>{})}};
document.addEventListener('visibilitychange',()=>MYRLife(!document.hidden));
/* video rosak / tak dapat dimuat: beritahu sekali setiap fail */
const VBAD=new Set();
document.addEventListener('error',e=>{const v=e.target;if(!v||v.tagName!=='VIDEO'||!v.error)return;const k=v.currentSrc||v.src;if(VBAD.has(k))return;VBAD.add(k);
 toast(DEV==='tv'?'Satu video tak dapat dimainkan.':'Video ni tak dapat dimainkan. Semak di Settings → Lanjutan → Bersihkan Drive.',6000)},true);

/* ---------- halaman customer (?lihat=...) ---------- */
function findPath(p){const[c,yid,key]=String(p||'').split('/');const C=S[c];if(!C)return null;const y=C.s.find(x=>x.id===yid);if(!y)return null;const e=y.ex.find(x=>x.key===key);return e?{c,y,e}:null}
let VMEDIA=[],VNAME='',VMAT=null;
function renderView(){
 const f=findPath(VIEW)||{c:'dapur',y:S.dapur.s[0],e:S.dapur.s[0].ex[0]};const{c,y,e}=f;
 const media=phEx(c,y,e),ms=matsFor(c,y,e);{const qm=VIEWQ.get('m');if(qm&&ms.includes(qm)){ms.splice(ms.indexOf(qm),1);ms.unshift(qm)}}
 const qcols=palFor(ms[0]),qw=VIEWQ.get('m')===ms[0]?qcols[+VIEWQ.get('w')]:null,qh=HANDLE.find(h=>h.id===VIEWQ.get('h'))||null,qo={col:qw?{...qw,tex:qw.img?img(qw.img,400):''}:null,...(qh?{hd:qh}:{})},qpick=VIEWQ.get('m')&&ms[0]===VIEWQ.get('m')?`${M[ms[0]].n} · ${qw?qw.n:'Warna asal'}${qh?' · '+qh.n:''}`:'';VMEDIA=media;VNAME=e.n;VMAT={list:ms,e,prof:e.prof||y.prof};
 const sn=VIEWQ.get('s')||'',sp=VIEWQ.get('p')||'';
 const ap=VIEWQ.get('a')||'';
 const keep=(sn?`&s=${encodeURIComponent(sn)}`:'')+(sp?`&p=${encodeURIComponent(sp)}`:'')+(ap?`&a=${encodeURIComponent(ap)}`:'');
 const tel=t=>`<a href="tel:${esc(String(t).replace(/[^0-9+]/g,''))}">${esc(t)}</a>`;
 const hero=media.length?(media[0].v?`<video controls playsinline preload="metadata" poster="${esc(img(media[0].id,1600))}" src="${esc(vurl(media[0].id))}"></video>`:`<button class="vimg" data-vg="0" aria-label="Buka gambar"><img src="${esc(img(media[0].id,1600))}" alt="${esc(e.n)}"></button>`):`<div class="vdraw">${art(e,ms[0],e.prof||y.prof,'V',qo)}</div>`;
 document.title=`${e.n} · ${COMPANY.nama}`;
 $('view').innerHTML=`<header class="vh"><div class="slogo"><b>MYR</b><span>${esc(COMPANY.nama)}</span></div></header>
 <div class="vhero">${hero}</div>
 <div class="vbody">
  <p class="eye">${esc(S[c].n)} · ${esc(y.n)}</p><h1>${esc(e.n)}</h1>${tagsHtml(projT(e),'vtags')}
  <p class="vdesc">${esc(e.t)}. ${esc(y.t)}</p>${qpick?`<p class="vpick"><b>Pilihan anda dari TV</b>${esc(qpick)}</p>`:''}
  ${media.length>1?`<h2>Gambar projek <span>${media.length}</span></h2><div class="vgrid">${media.map((m,i)=>`<button data-vg="${i}" aria-label="Buka gambar ${i+1}"><img src="${esc(img(m.id,500))}" alt="" loading="lazy">${m.v?'<span>▶</span>':''}</button>`).join('')}</div>`:''}
  <h2>Pilihan material <span>${ms.length}</span></h2><p class="vhint">Tekan material untuk tengok kelebihan dan spesifikasi.</p><div class="vmats">${ms.map((k,i)=>`<button class="vmat" data-vm="${i}" aria-haspopup="dialog">${doorSw(e,k,e.prof||y.prof,'VM'+i,{})}<span><b>${esc(M[k].n)}${M[k].banjir?'<span class="fb">Kalis banjir</span>':''}</b><small>${esc(M[k].sub)}</small></span><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join('')}</div>
  ${y.ex.length>1?`<h2>Design lain gaya ${esc(y.n)}</h2><div class="vother">${y.ex.filter(x=>x!==e).map((x,i)=>`<a href="?lihat=${encodeURIComponent(`${c}/${y.id}/${x.key}`)}${keep}"><span class="im">${thumb(c,y,x,matsFor(c,y,x)[0],x.prof||y.prof,'VO'+i)}</span><b>${esc(x.n)}</b></a>`).join('')}</div>`:''}
  <div class="vcontact"><h2>Hubungi kami</h2>${sn?`<p><b>${esc(sn)}</b>${sp?`<br>${tel(sp)}`:''}</p>`:''}<p>${esc(COMPANY.nama)}<br>${esc(COMPANY.alamat)}${COMPANY.tel?`<br>${tel(COMPANY.tel)}`:''}</p></div>
  <p class="vfoot">Gambar ialah projek sebenar ${esc(COMPANY.nama)}. Lukisan ialah gambaran susun atur.</p>
 </div>`;
}
/* ---------- halaman keterangan material untuk customer (?material=...) ---------- */
function renderMatPage(){if(!window.MYRMaterial||!MYRMaterial.page)return;
 const sn=VIEWQ.get('s')||'',sp=VIEWQ.get('p')||'',ap=VIEWQ.get('a')||'';
 const keep=(sn?`&s=${encodeURIComponent(sn)}`:'')+(sp?`&p=${encodeURIComponent(sp)}`:'')+(ap?`&a=${encodeURIComponent(ap)}`:'');
 const tel=t=>`<a href="tel:${esc(String(t).replace(/[^0-9+]/g,''))}">${esc(t)}</a>`;
 const wa=t=>{let d=String(t||'').replace(/\D/g,'');if(!d)return '';if(d[0]==='0')d='6'+d;return `<a class="btn red vmwa" href="https://wa.me/${d}" target="_blank" rel="noopener">WhatsApp ${esc(sn||'kami')}</a>`};
 const r=MYRMaterial.page(VMATK,keep);document.title=`${r.n} · ${COMPANY.nama}`;
 $('view').innerHTML=`<header class="vh"><div class="slogo"><b>MYR</b><span>${esc(String(COMPANY.nama||'').replace(/^MYR\s+/i,'')||'Furniture')}</span></div></header><div class="vm">${r.html}
  <div class="vcontact"><h2>Hubungi kami</h2>${sn?`<p><b>${esc(sn)}</b>${sp?`<br>${tel(sp)}`:''}</p>`:''}<p>${esc(COMPANY.nama)}<br>${esc(COMPANY.alamat)}${COMPANY.tel?`<br>${tel(COMPANY.tel)}`:''}</p>${wa(sp||COMPANY.tel)}</div>
  <p class="vfoot">Warna sebenar mungkin berbeza sedikit dari skrin.</p></div></div>`}
$('view').addEventListener('click',ev=>{const v=ev.target.closest('[data-vm]');if(v&&VMAT){openMatSheet(VMAT.list,+v.dataset.vm,'view',{e:VMAT.e,prof:VMAT.prof});return}const b=ev.target.closest('[data-vg]');if(b)openGal(VMEDIA,VNAME,+b.dataset.vg)});

/* ---------- sambungan Google ---------- */
let toastT;
function toast(msg,ms){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastT);if(ms!==0)toastT=setTimeout(()=>{t.hidden=true},ms||2600)}
async function post(action,body){
 if(!API())throw new Error('Belum disambung. Isi URL dalam Settings → Sambungan Google.');
 if(!LOCAL.pin)throw new Error('Masukkan PIN pasukan dalam Settings → Sambungan Google.');
 const r=await fetch(API(),{method:'POST',body:JSON.stringify({...body,action,pin:LOCAL.pin,by:LOCAL.sales.n||'-'})});
 const j=await r.json();if(!j.ok)throw new Error(j.error==='pin'?'PIN salah.':j.error||'Ralat');return j;
}
const SYNC={state:'off',at:0,sig:'',gsig:''};
function syncBadge(){
 const b=$('sync');if(!b)return;
 let t,c;
 if(!API()){t='Tak disambung';c='off'}
 else if(SYNC.state==='err'){t='Tiada sambungan';c='err'}
 else if(SYNC.state==='busy'&&!SYNC.at){t='Menyambung…';c='busy'}
 else{const m=Math.round((Date.now()-SYNC.at)/60000);t=!LOCAL.pin?'Disambung · tiada PIN':(m<1?'Sync · baru tadi':`Sync · ${m} min lalu`);c=!LOCAL.pin?'warn':'ok'}
 b.className='sync '+c;b.querySelector('span').textContent=t;const g=$('set');if(g){g.dataset.sync=c;g.setAttribute('aria-label','Settings · '+t)}
}
async function pull(){
 if(!API()){SYNC.state='off';syncBadge();return}
 SYNC.state='busy';syncBadge();
 /* perubahan yang belum sampai ke Google dihantar dulu, dan tak pernah ditimpa */
 if(PEND&&(PEND.api||'')!==API())setPend(null);
 if(PEND&&!draft&&LOCAL.pin&&SV.s!=='c'&&!SV.pin)await simpan();
 try{
  const r=await fetch(API()+'?action=settings',{cache:'no-store'});const j=await r.json();
  if(!j.ok)throw new Error(j.error||'ralat');
  const sig=JSON.stringify(j.settings||{});
  if(sig!==SYNC.sig&&terima(j.settings||{}))SYNC.sig=sig;
  SYNC.state='ok';SYNC.at=Date.now();
 }catch(er){SYNC.state='err'}
 syncBadge();
 await loadGallery(false);
}
/* simpan semua gambar kad dalam peranti (TV / web) supaya karusel buka terus dari peranti, bukan internet */
const PRE={busy:false,done:0,total:0,again:false};
async function precache(){
 if(DEV==='phone'||VIEW||!('caches' in window))return;
 if(PRE.busy){PRE.again=true;return}PRE.busy=true;
 try{
  const c=await caches.open('myr-img'),px=cardPx(),want=new Set(),ids=new Set();
  for(const k in G)for(const x of (G[k]||[])){if(!x||!x.id)continue;ids.add(String(x.id));want.add(img(x.id,px))}
  PRE.total=want.size;PRE.done=0;
  for(const u of want){
   while(SH.mode!=='nk'&&SH.mode!=='cfg')await new Promise(r=>setTimeout(r,1500));
   if(await c.match(u)){PRE.done++;continue}
   try{const res=await fetch(u,{mode:'no-cors',cache:'no-store'});if(res&&(res.ok||res.type==='opaque'))await c.put(u,res)}catch(er){}
   PRE.done++;await new Promise(r=>setTimeout(r,250));
  }
  /* buang gambar yang dah tiada dalam galeri (jimat storan) */
  if(Object.keys(G).length)for(const q of await c.keys()){const m=/[?&]id=([^&]+)/.exec(q.url);if(m&&!ids.has(decodeURIComponent(m[1]))||DEV==='tv'&&px!==1000&&/[?&]sz=w1000\b/.test(q.url))await c.delete(q)}/* TV: buang salinan saiz lama (w1000) */
 }catch(er){}
 PRE.busy=false;if(PRE.again){PRE.again=false;precache()}
}
async function loadGallery(fresh){
 if(!API())return;
 try{const r=await fetch(API()+'?action=gallery'+(fresh?'&fresh=1':''),{cache:'no-store'});const j=await r.json();if(j.ok){const gs=JSON.stringify(j.gallery||{});if(gs!==SYNC.gsig||fresh){SYNC.gsig=gs;G=j.gallery||{};ls.set('myr-gal',G);if(st.pvAuto&&st.pv==='l'){const y=S[st.cat].s.find(x=>x.id===st.s),e=y&&y.ex[st.e];if(e&&phEx(st.cat,y,e).length)st.pv='g'}if($('setdlg').hidden)render();if(window.MYRNK)MYRNK.refresh();if(!$('setdlg').hidden)setRender()}if(!PRE.total||gs!==SYNC.psig){SYNC.psig=gs;precache()}return true}}catch(er){}return false
}
/* semak perubahan dari staff lain: setiap 45 saat, dan bila app dibuka semula */
setInterval(()=>{if(!document.hidden&&$('setdlg').hidden)pull();else syncBadge()},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-SYNC.at>15000)pull()});
setInterval(syncBadge,30000);
G=ls.get('myr-gal',{});
/* upload: lib/tetapan.js */
/* ---------- brochure ---------- */
function broHTML(){
 const{C,y,e}=cur(),m=M[st.mat],o=opts(),now=new Date();
 const dd=now.toLocaleDateString('ms-MY',{day:'numeric',month:'long',year:'numeric'});
 const ref='MYR-'+now.getFullYear()+String(now.getMonth()+1).padStart(2,'0')+String(now.getDate()).padStart(2,'0')+'-'+String(now.getHours()).padStart(2,'0')+String(now.getMinutes()).padStart(2,'0');
 const ph=phEx(st.cat,y,e).slice(0,3);
 const adds=addsFor().filter(a=>st.adds.has(a.id)).map(a=>a.n+(a.note&&st.note?`: ${st.note}`:''));
 const hh=hds();
 const rows=[['Kategori',C.n],['Gaya',y.n],['Design',e.n],['Material pintu',`${m.n} (${m.sub})`],['Warna',colName()],...(isShk(st.mat)?[['Profil pintu',PR[st.prof].n]]:[]),['Handle',hNames()],['Badan kabinet',m.body||'Chipboard Resin E1 (boleh upgrade ke Blockboard / Aluminium)'],...(st.size?[['Ukuran',st.size]]:[]),['Item tambahan',adds.length?adds.join(', '):'Tiada']];
 const pr=+String(st.price).replace(/[^0-9.]/g,'');
 return `<style>
.bk{background:#fff;color:#111;font:14px/1.5 Inter,Arial,sans-serif;padding:34px 36px;border-radius:6px;box-shadow:0 8px 30px #0002}
.bk *{box-sizing:border-box}
.bk .hd{display:flex;justify-content:space-between;gap:20px;align-items:flex-start;border-bottom:2px solid #111;padding-bottom:16px}
.bk .lg{font:800 30px/1 Inter,Arial,sans-serif;letter-spacing:-.04em}.bk .lg i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e11d2a;margin-left:3px}
.bk .co{font-size:12px;color:#555;margin-top:6px}
.bk .rf{text-align:right;font-size:12px;color:#555}.bk .rf b{display:block;font-size:15px;color:#111}
.bk h1{font:800 32px/1.05 Inter,Arial,sans-serif;letter-spacing:-.035em;margin:22px 0 4px}
.bk .sub{color:#e11d2a;font-weight:700;font-size:13px;margin-top:16px}
.bk .for{font-size:14px;color:#444;margin-top:4px}
.bk .pic{margin:18px 0;border-radius:14px;overflow:hidden;background:#f1eee9}.bk .pic svg{display:block;width:100%;height:auto}
.bk .cols{display:grid;grid-template-columns:1.15fr 1fr;gap:24px}
.bk h2{font:700 15px Inter,Arial,sans-serif;margin:0 0 8px;padding-bottom:6px;border-bottom:1px solid #ddd}
.bk table{width:100%;border-collapse:collapse;font-size:13px}.bk td{padding:6px 0;border-bottom:1px solid #eee;vertical-align:top}.bk td:first-child{color:#666;width:40%;padding-right:8px}
.bk ul{margin:0;padding-left:18px;font-size:13px}.bk li{margin:3px 0}
.bk .price{margin-top:16px;border:2px solid #111;border-radius:12px;padding:12px 14px}.bk .price b{display:block;font-size:24px;letter-spacing:-.02em}.bk .price span{font-size:12.5px;color:#555}
.bk .hh{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}.bk .hh figure{margin:0;width:88px;font-size:11px;text-align:center;color:#555}.bk .hh img,.bk .hh svg{width:88px;height:88px;object-fit:cover;border-radius:10px;background:#f3f3f3;display:block}
.bk .ph{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}.bk .ph img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px}
.bk .ft{margin-top:22px;padding-top:12px;border-top:1px solid #ddd;display:flex;justify-content:space-between;gap:16px;font-size:12px;color:#555}.bk .ft b{color:#111;font-size:14px}
.bk .dis{font-size:11px;color:#777;margin-top:10px}
.bk .qrw{display:flex;gap:14px;align-items:center;margin-top:18px;padding:12px;border:1px solid #ddd;border-radius:12px}.bk .qrw svg{width:96px;height:96px;flex:none}.bk .qrw span{font-size:12.5px;color:#555}.bk .qrw b{display:block;color:#111;font-size:14px}
.bk .tags i{font-style:normal;display:inline-block;background:#f1f1f1;border-radius:999px;padding:1px 8px;margin:0 4px 4px 0;font-size:11.5px;color:#333}
@media(max-width:640px){.bk{padding:20px}.bk .cols{grid-template-columns:1fr}.bk h1{font-size:26px}}
@media print{.bk{box-shadow:none;padding:0;border-radius:0}}
</style>
<div class="bk">
 <div class="hd"><div><div class="lg">MYR<i></i></div><div class="co">${esc(COMPANY.nama)} · ${esc(COMPANY.alamat)}${COMPANY.tel?` · ${esc(COMPANY.tel)}`:''}<br>${esc(COMPANY.kilang)}</div></div>
  <div class="rf"><b>Cadangan Design</b>${ref}<br>${dd}</div></div>
 <div class="sub">${esc(C.n)} · ${esc(y.n)}</div>
 <h1>${esc(e.n)}</h1>
 ${tagsHtml(projT(e))}
 <div class="for">Disediakan untuk: <b>${esc(st.cust||'Pelanggan')}</b></div>
 <div class="pic">${art(e,st.mat,st.prof,'BR',o)}</div>
 <div class="cols">
  <div><h2>Pilihan anda</h2><table><tbody>${rows.map(r=>`<tr${/lain|Badan/.test(r[0])?' class="opt"':''}><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>
   ${hh.length||(colObj()&&colObj().img)?`<div class="hh">${colObj()&&colObj().img?`<figure><img src="${esc(img(colObj().img,400))}" alt=""><figcaption>${esc(colName())}</figcaption></figure>`:''}${hh.map(h=>`<figure>${hIcon(h,1)}<figcaption>${esc(h.n)}</figcaption></figure>`).join('')}</div>`:''}</div>
  <div><h2>Kelebihan ${esc(m.n)}</h2><ul>${(m.plus||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   ${st.priceOn&&pr?`<div class="price"><span>Harga</span><b>RM ${pr.toLocaleString('en-MY',{maximumFractionDigits:2})}</b>${st.priceNote?`<span>${esc(st.priceNote)}</span>`:''}</div>`:''}
  </div>
 </div>
 ${ph.length?`<div class="ph">${ph.map(p=>`<img src="${esc(img(p.id,1200))}" alt="Gambar projek">`).join('')}</div>`:''}
 <div class="qrw">${qrSvg(viewUrl(st.cat,y,e))}<span><b>Scan untuk tengok di telefon</b>Gambar projek, video dan pilihan material untuk ${esc(e.n)}.</span></div>
 <div class="ft"><div>Disediakan oleh<br><b>${esc(LOCAL.sales.n||'Sales MYR')}</b>${LOCAL.sales.p?` · ${esc(LOCAL.sales.p)}`:''}</div><div style="text-align:right">${esc(COMPANY.nama)}<br>${esc(COMPANY.alamat)}</div></div>
 <div class="dis">Lukisan ialah gambaran susun atur, bukan lukisan kerja.${st.priceOn?' Harga tertakluk kepada ukuran tapak dan sebut harga rasmi.':''}</div>
</div>`;
}
function openBro(){$('bro').innerHTML=broHTML();$('bmsg').textContent='';$('brodlg').hidden=false;document.body.style.overflow='hidden';sheetFocus('brodlg')}
let sheetBack=null;
/* buka sheet: ingat butang yang buka, bawa fokus ke dalam (papan kekunci & remote) */
function sheetFocus(id){const d=$(id);if(!d||d.hidden)return;if(!sheetBack||!sheetBack.isConnected||d.contains(sheetBack))sheetBack=d.contains(document.activeElement)?sheetBack:document.activeElement;
 setTimeout(()=>{if(d.hidden||d.contains(document.activeElement))return;const f=d.querySelector('[data-close]');f&&f.focus({preventScroll:true})},0)}
function closeSheets(){let was=false;for(const id of ['brodlg','setdlg','qrdlg']){if(!$(id).hidden)was=true;$(id).hidden=true}document.body.style.overflow='';
 if(was&&sheetBack&&sheetBack.isConnected){try{sheetBack.focus({preventScroll:true})}catch(e){}}sheetBack=null}
/* Esc / Back: dalam Settings, undur satu langkah dulu */
function closeSheetsSafe(){if(!$('setdlg').hidden){MYRSet.balik();return}closeSheets()}
async function downloadBro(){
 const{e}=cur(),d=new Date();
 const fn=`Brochure MYR - ${(st.cust||e.n).replace(/[^\p{L}\p{N} ._-]/gu,'').trim()||'Design'} - ${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.html`;
 const html=`<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(fn.replace('.html',''))}</title><style>body{margin:0;background:#eee;padding:16px}@media print{body{background:#fff;padding:0}@page{size:A4;margin:12mm}}</style></head><body>${broHTML()}</body></html>`;
 if(window.MYRAndroid){try{window.MYRAndroid.saveHtml(fn,html);$('bmsg').textContent='Brochure disimpan dalam folder Download.'}catch(er){$('bmsg').textContent='Tak dapat simpan brochure.'}return}
 try{if(window.claude&&window.claude.use){const dl=await window.claude.use('downloads');if(dl){await dl.save({filename:fn,data:html});$('bmsg').textContent='Brochure dimuat turun.';return}}}catch(er){}
 try{const u=URL.createObjectURL(new Blob([html],{type:'text/html'}));const a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);$('bmsg').textContent='Brochure dimuat turun.'}catch(er){$('bmsg').textContent='Muat turun tak dapat di sini. Cuba dalam app.'}
}

/* ---------- gallery ---------- */
let gl=[],gpath='',gmeta=null,gLast=-1;
function openGal(list,title,start,path,meta){if(!list.length)return;gl=list;gpath=path||'';gmeta=meta||null;gLast=-1;$('gal').classList.toggle('gset',!!gmeta);$('gdesc').hidden=$('grow').hidden=!gmeta;$('gn').textContent=title;$('gdel').hidden=!(API()&&LOCAL.pin);$('track').innerHTML=list.map((p,i)=>`<div class="slide">${p.v?`<video controls playsinline preload="metadata" poster="${esc(img(p.id,1600))}" src="${esc(vurl(p.id))}"></video>`:`<img src="${esc(img(p.id,1600))}" alt="${esc(title)} gambar ${i+1}" ${Math.abs(i-start)>1?'loading="lazy"':''}>`}</div>`).join('');$('gal').hidden=false;document.body.style.overflow='hidden';GO=null;if(GT&&Date.now()-GT.t<600&&GT.im.isConnected){GO=GT.im.closest('.strip,.slides')||GT.im;const D=galFly(GT.im,GO,$('track').getBoundingClientRect(),true);if(D)$('gal').animate([{opacity:0},{opacity:0}],{duration:D})}const t=$('track');gIdx=start;requestAnimationFrame(()=>{t.scrollLeft=t.clientWidth*start;count()});try{history.pushState({gal:1},'')}catch(er){}$('gx').focus()}
/* gambar penuh membesar dari tempat ditekan, dan mengecil balik bila tutup. Guna salinan sementara; galeri sebenar tak berubah */
let GT=null,GO=null;addEventListener('click',ev=>{const im=ev.target.closest&&(ev.target.closest('img')||(ev.target.closest('#pic .pv')||{querySelector:()=>null}).querySelector('.slides img.on'));GT=im?{im,t:Date.now()}:null},true);
function galFly(im,box,tr,open){const nw=im.naturalWidth,nh=im.naturalHeight,r=box.getBoundingClientRect();if(!nw||!r.width||!tr.width||r.bottom<0||r.top>innerHeight||matchMedia('(prefers-reduced-motion: reduce)').matches)return 0;
 const z=Math.min(tr.width/nw,tr.height/nh),w=nw*z,h=nh*z,k=Math.max(r.width/w,r.height/h),D=open?380:280,g=document.createElement('div');g.className='galfly';g.setAttribute('aria-hidden','true');
 g.innerHTML='<b></b><img alt="">';const m=g.lastChild;m.src=im.currentSrc||im.src;m.style.cssText=`left:${tr.left+(tr.width-w)/2}px;top:${tr.top+(tr.height-h)/2}px;width:${w}px;height:${h}px`;document.body.appendChild(g);
 const o={duration:D,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both',direction:open?'normal':'reverse'},t=`translate(${r.left+r.width/2-tr.left-tr.width/2}px,${r.top+r.height/2-tr.top-tr.height/2}px) scale(${k})`;
 g.firstChild.animate([{opacity:0},{opacity:1}],o);m.animate([{transform:t},{transform:'none'}],o);if(!open)m.animate([{opacity:1},{opacity:0}],{duration:120,delay:D-120,fill:'both'});setTimeout(()=>g.remove(),D+(open?60:0));return D}
function galOut(){const s=$('track').children[gi()],im=s&&s.querySelector('img');if(!GO||!im||!GO.isConnected)return;const tr=$('track').getBoundingClientRect();galFly(im,GO,tr,false)}
function closeGal(fromPop){if($('gal').hidden)return;galOut();if(gmeta){const g=gmeta[Math.min(gi(),gmeta.length-1)];gmeta=null;if(g&&(g.si!==st.s||g.ei!==st.e)){st.s=g.si;st.e=g.ei;st.mat=null;setTimeout(render,0)}}for(const v of $('track').querySelectorAll('video'))try{v.pause()}catch(er){}$('gal').hidden=true;document.body.style.overflow='';if(!fromPop){SKIPPOP++;try{history.back()}catch(er){SKIPPOP--}}}
const gi=()=>{const t=$('track');return Math.round(t.scrollLeft/Math.max(1,t.clientWidth))};
function count(){const i=Math.min(gi(),gl.length-1);if(!gmeta){$('gc').textContent=`${i+1} / ${gl.length}`;return}const g=gmeta[i];if(!g)return;$('gc').textContent=`${g.k+1} / ${g.n}`;$('gdots').innerHTML=g.n>1?Array.from({length:g.n},(_,j)=>`<i class="${j===g.k?'on':''}"></i>`).join(''):'';const nx=g.k===g.n-1&&gmeta[i+1];$('gnext').hidden=!nx;if(nx)$('gnext').innerHTML=`Seterusnya: <b>${esc(nx.e.n)}</b> ›`;if(g.d===gLast)return;gLast=g.d;$('gn').textContent=g.e.n;galDesc(g)}
/* phone: tekan gambar design → paparan penuh, terus bersambung ke gambar design seterusnya dalam kategori yang sama */
function galDesc(g){const{y,e}=g;let I=null;try{const k=matsFor(st.cat,y,e)[0];I=window.MYRMaterial&&MYRMaterial.info&&k?MYRMaterial.info(k):null}catch(er){}
 const bar=(n,v)=>`<span class="gdb">${esc(n)} <i>${[1,2,3,4,5].map(x=>`<u class="${x<=v?'f':''}"></u>`).join('')}</i></span>`;
 const el=$('gdesc');el.innerHTML=`${projT(e).length?`<div class="gdt">${projT(e).slice(0,3).map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}<b class="gdn">${esc(e.n)}</b><p class="gds">${esc([y.n,e.t].filter(Boolean).join(' · '))}</p>${I?`<div class="gdm"><b>${esc(I.n)}</b>${(I.RL||[]).slice(0,4).map((n,i)=>bar(n,(I.r||[])[i]||0)).join('')}</div>`:''}`;
 el.classList.remove('in');void el.offsetWidth;el.classList.add('in')}
function openGalSet(){const C=S[st.cat],list=[],meta=[];let start=0,d=0;
 C.s.forEach((y,si)=>y.ex.forEach((e,ei)=>{const ph=phEx(st.cat,y,e);if(!ph.length)return;if(si===st.s&&ei===st.e)start=list.length;ph.forEach((p,k)=>{list.push(p);meta.push({y,e,si,ei,k,n:ph.length,d})});d++}));
 if(!list.length)return;openGal(list,cur().e.n,start,'',meta)}
const stepG=d=>{const t=$('track');t.scrollBy({left:d*t.clientWidth,behavior:'smooth'})};
let gIdx=0;$('track').addEventListener('scroll',()=>{if(!gRz)gIdx=gi();count()},{passive:true});
/* galeri tak pernah bergerak sendiri: bila skrin pusing / saiz berubah, kekal pada gambar yang sama */
let gRz=0;addEventListener('resize',()=>{if($('gal').hidden)return;const t=$('track');gRz=1;t.style.scrollSnapType='none';t.scrollLeft=gIdx*t.clientWidth;requestAnimationFrame(()=>{t.scrollLeft=gIdx*t.clientWidth;t.style.scrollSnapType='';gRz=0})});
$('track').addEventListener('dblclick',ev=>{const s=ev.target.closest('.slide');if(s)s.classList.toggle('z')});
$('gx').addEventListener('click',()=>closeGal());$('gnext').addEventListener('click',()=>{const i=gi(),g=gmeta&&gmeta[i];if(g)stepG(g.n-g.k)});
$('pic').addEventListener('click',ev=>{if(DEV==='tv'||ev.target.closest('button,a,.pvt,.fl'))return;if(ev.target.closest('.pv.gm'))openGalSet()});$('gp').addEventListener('click',()=>stepG(-1));$('gnx').addEventListener('click',()=>stepG(1));
$('gdel').addEventListener('click',async()=>{const p=gl[gi()];if(!p||await ask({h:`Padam ${p.v?'video':'gambar'} ini?`,p:'Dipadam dari Google Drive untuk semua staff.',img:img(p.id,600)})!=='ya')return;try{await post('delete',{id:p.id});toast('Dipadam.');closeGal();await loadGallery(true)}catch(er){toast('Tak dapat padam: '+er.message,4000)}});
let SKIPPOP=0;
window.addEventListener('popstate',ev=>{/* dah dikendali di sini: jangan biar panel karusel tutup sekali */const done=()=>ev.stopImmediatePropagation();if(SKIPPOP>0){SKIPPOP--;done();return}if(ASK){ASK.tutup('');try{history.pushState({ask:1},'')}catch(er){}done();return}if(!$('matdlg').hidden){closeMatSheet(true);done();return}if(!$('gal').hidden){closeGal(true);done();return}if(!$('setdlg').hidden){MYRSet.balik(true);done();return}if(typeof SH!=='undefined'&&SH.mode==='cfg')backToShow(true)});
/* Butang Back remote (APK): MainActivity tanya MYRBack dulu. true = app dah tutup sesuatu, false = boleh keluar app */
/* Gambaran keadaan skrin: berubah bila apa-apa dibuka / ditutup. Untuk tahu sama ada keydown Back dah buat kerja */
const bkSig=()=>{try{const q=id=>{const e=document.getElementById(id);return e&&!e.hidden?1:0},d=document.getElementById('nkdet'),vx=document.getElementById('vrx'),nr=document.getElementById('nk');
 return [d&&d.classList.contains('on')?1:0,(document.getElementById('nkp')||{}).childElementCount||0,q('matx'),q('matdlg'),q('gal'),q('setdlg'),q('brodlg'),q('qrdlg'),q('exdlg'),typeof SH!=='undefined'?SH.mode:'',window.MYRKilang&&MYRKilang.isOpen()?'v'+(vx&&vx.classList.contains('walk')?'w':''):'',nr&&nr.dataset.zone||'',nr&&nr.dataset.langkah||'',document.getElementById('tmp')?1:0,window.MYRSet?MYRSet.kunci():'',(document.getElementById('rvo')||{}).className||''].join('|')}catch(er){return String(Math.random())}};
let BK={t:0,s:''};
window.MYRBackMark=()=>{BK={t:Date.now(),s:bkSig()}};
/* TV lambat (Mi Box dll): keydown Back sampai dulu dan dah tutup sesuatu, MYRBack sampai lewat. Token sekali guna, tahan 4 saat, supaya satu tekan = satu langkah sahaja */
/* ---------- keluar app: hanya dari karusel, selepas tanya ---------- */
let EXOK=0;
function exitAsk(){let d=$('exdlg');
 if(!d){d=document.createElement('div');d.id='exdlg';d.className='exdlg';d.setAttribute('role','alertdialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','exh');
  d.innerHTML=`<div class="exbox"><h2 id="exh">Keluar dari Katalog MYR?</h2><p>Tekan <b>Keluar</b> untuk tutup app, atau <b>Tidak</b> untuk terus melihat katalog.</p><div class="exacts"><button type="button" class="exb" data-exno>Tidak</button><button type="button" class="exb red" data-exyes>Keluar</button></div></div>`;
  document.body.appendChild(d);
  d.addEventListener('click',ev=>{const b=ev.target.closest('button');if(ev.target===d||b&&b.hasAttribute('data-exno'))exitClose();else if(b&&b.hasAttribute('data-exyes'))exitGo()});
}
 EXOK=0;d.hidden=false;if(!d.contains(document.activeElement))EXF=document.activeElement;requestAnimationFrame(()=>{const n=d.querySelector('[data-exno]');if(n)n.focus()})}
let EXF=null;
/* kekunci semasa dialog keluar terbuka: dipanggil dari index.html sebelum modul lain (karusel / 360) */
window.MYRExitKey=ev=>{const d=$('exdlg');if(!d||d.hidden)return false;const bs=[...d.querySelectorAll('button')],i=bs.indexOf(document.activeElement),k=ev.key,c=ev.keyCode;
 if(k==='ArrowLeft'||k==='ArrowRight'||c===21||c===22)bs[(i<0?0:i+(k==='ArrowRight'||c===22?1:-1)+bs.length)%bs.length].focus();
 else if(k==='Enter'||k===' '||c===23||c===66)(bs[i]||bs[0]).click();
 else if(k==='Escape'||k==='GoBack'||k==='BrowserBack'||c===4||c===27)exitClose();
 return true};
function exitClose(){const d=$('exdlg');if(!d||d.hidden)return;d.hidden=true;EXOK=0;if(EXF&&EXF.isConnected)try{EXF.focus({preventScroll:true})}catch(er){}}
function exitGo(){try{if(window.MYRAndroid&&MYRAndroid.exit){MYRAndroid.exit();return}}catch(er){}
 /* APK lama tiada butang keluar: Back seterusnya keluar */
 EXOK=Date.now();const d=$('exdlg');if(d)d.hidden=true;toast('Tekan Back sekali lagi untuk keluar.',4000)}
function backStep(){
 const ex=$('exdlg');if(ex&&!ex.hidden){exitClose();return true}
 if(window.MYRTema&&MYRTema.batal())return true;
 if(window.MYRSet&&MYRSet.tanya())return true;
 if(window.MYRReview&&MYRReview.isOpen()){MYRReview.close();return true}
 if(window.MYRKilang&&MYRKilang.isOpen()){(MYRKilang.back||MYRKilang.close)();return true}
 if(window.MYRMaterial&&MYRMaterial.back&&MYRMaterial.back())return true;
 if(!$('matdlg').hidden){closeMatSheet(true);return true}
 if(!$('gal').hidden){closeGal(true);return true}
 if(!$('setdlg').hidden||!$('brodlg').hidden||!$('qrdlg').hidden){closeSheetsSafe();return true}
 if(window.MYRNK&&SH.mode==='nk'&&MYRNK.back())return true;
 if(SH.mode==='cfg'){backToShow(true);return true}
 return false}
window.MYRBack=function(){
 try{
  /* keydown Back dah tutup sesuatu → jangan buat langkah kedua */
  if(BK.t&&Date.now()-BK.t<4000){const was=BK.s;BK={t:0,s:''};if(was!==bkSig())return true}
  if(EXOK&&Date.now()-EXOK<8000){EXOK=0;return false}
  if(backStep())return true;
  /* skrin utama (karusel): tanya dulu, jangan terus keluar */
  exitAsk();return true
 }catch(er){try{closeSheets()}catch(e2){}return true}};
/* Tab kekal dalam sheet yang terbuka (paling atas) */
document.addEventListener('keydown',ev=>{if(ev.key!=='Tab')return;const d=[...document.querySelectorAll('.sheet:not([hidden])')].pop();if(!d)return;
 const f=[...d.querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.getClientRects().length);if(!f.length)return;
 const j=f.indexOf(document.activeElement);if(j<0||(ev.shiftKey&&j===0)||(!ev.shiftKey&&j===f.length-1)){f[ev.shiftKey?f.length-1:0].focus();ev.preventDefault()}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'||ev.key==='BrowserBack'||ev.key==='GoBack'){if(!$('matdlg').hidden)closeMatSheet();else if(!$('gal').hidden)closeGal();else if(!$('setdlg').hidden||!$('brodlg').hidden||!$('qrdlg').hidden)closeSheetsSafe();else if(SH.mode==='cfg')backToShow(false)}if($('gal').hidden)return;if(ev.key==='ArrowLeft')stepG(-1);if(ev.key==='ArrowRight')stepG(1)});

/* ---------- Settings: semua dalam lib/tetapan.js ---------- */
/* ---------- events utama ---------- */
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b||b.closest('.gal')||b.closest('#matdlg')||b.closest('#setdlg'))return;const d=b.dataset;
 if(b.hasAttribute('data-close')){closeSheets();return}
 if(d.cat){st.cat=d.cat;st.s=0;st.e=0;st.mat=null;st.adds.clear();st.dd=false;render();window.scrollTo({top:0});return}
 if(d.s!==undefined){st.s=+d.s;st.e=0;st.mat=null;st.dd=false;render();return}
 if(d.e!==undefined){st.e=+d.e;render();return}
 if(d.pv){st.pv=d.pv;st.pvAuto=false;render();return}
 if(d.m){const{ms}=cur();openMatSheet(ms,Math.max(0,ms.indexOf(d.m)),'cfg');return}
 if(d.c!==undefined){st.col=+d.c;st.pv='l';st.pvAuto=false;render();return}
 if(b.hasAttribute('data-dd')){st.dd=!st.dd;render();return}
 if(d.h){st.pv='l';st.pvAuto=false;st.hids=st.hids.includes(d.h)?st.hids.filter(x=>x!==d.h):[...st.hids,d.h];render();return}
 if(d.p){st.prof=d.p;st.pv='l';st.pvAuto=false;render();return}
 if(b.hasAttribute('data-gal')){const{y,e}=cur(),p=phEx(st.cat,y,e);if(p.length)openGal(p,e.n,0,pathEx(st.cat,y,e));else toast(API()?'Belum ada gambar. Tekan + untuk upload.':'Belum ada gambar. Sambung Google dalam Settings untuk upload.',3500);return}
 if(b.hasAttribute('data-up')){const{y,e}=cur();pickUpload(pathEx(st.cat,y,e),e.n);return}
 if(b.hasAttribute('data-qr')){const{y,e}=cur(),u=viewUrl(st.cat,y,e);$('qrn').textContent=`${e.n} · ${y.n}`;$('qrbig').innerHTML=qrSvg(u);$('qrl').textContent=u;$('qrdlg').hidden=false;sheetFocus('qrdlg');return}
 if(b.id==='qrcp'){try{navigator.clipboard.writeText($('qrl').textContent).then(()=>toast('Link disalin.'),()=>toast('Tak dapat salin. Tekan lama pada link.'))}catch(er){}return}
 if(d.stp){const MG=window.MYRGerak,sb=()=>document.querySelector('.stp [aria-selected=true]'),lo=MG&&MG.line(sb()),SL=stepList().map(x=>x[0]),dir=SL.indexOf(d.stp)-SL.indexOf(STP);requestAnimationFrame(()=>{/* garis merah meluncur, isi masuk ikut arah */const x=document.querySelector('.stpb');if(!MG||!x||!dir||MG.off())return;MG.glide(sb(),lo);x.animate([{opacity:0,transform:`translateX(${dir>0?34:-34}px)`},{opacity:1,transform:'none'}],{duration:260,easing:MG.E})});STP=d.stp;render();const o=$('opt');if(o){o.scrollTop=0;const t=o.querySelector(`[data-stp="${d.stp}"][role=tab]`);if(t){try{t.focus({preventScroll:true})}catch(er){}t.scrollIntoView({block:'nearest',inline:'center'})}}if(DEV==='phone'){const pv=document.querySelector('.stp');if(pv&&pv.getBoundingClientRect().top<0)pv.scrollIntoView({block:'start'})}return}
 if(b.hasAttribute('data-bro')){if(DEV!=='tv'&&!b.closest('[data-st="b"]')&&STP!=='b'&&!(st.cust||'').trim()){STP='b';render();requestAnimationFrame(()=>{const c=$('cust');if(c)c.focus()});return}openBro();return}
 if(b.id==='bdl'){downloadBro();return}
 if(b.id==='bpr'){try{if(window.MYRAndroid)window.MYRAndroid.print('Brochure MYR');else window.print()}catch(er){}$('bmsg').textContent='Pilih "Save as PDF" untuk simpan PDF.';return}
 if(b.id==='set'){openSet();return}
 if(b.hasAttribute('data-gosync')){stab='goo';openSet();return}
 if(b.hasAttribute('data-edit')){const{y,e}=cur();SQ=null;stab='des';dcat=st.cat;dsty=st.s;desOpen=e.key;styForm=0;openSet();requestAnimationFrame(()=>{const el=document.getElementById('ed-'+e.key);if(el){el.scrollIntoView({block:'center'});el.classList.add('over');setTimeout(()=>el.classList.remove('over'),1400)}});return}
});
document.addEventListener('change',ev=>{const t=ev.target;if(t.closest('#setdlg'))return;
 if(t.dataset&&t.dataset.a){t.checked?st.adds.add(t.dataset.a):st.adds.delete(t.dataset.a);render()}
 if(t.id==='pon'){st.priceOn=t.checked;render()}});
document.addEventListener('input',ev=>{const t=ev.target;if(t.closest('#setdlg'))return;const v=t.value;
 if(t.id==='cust')st.cust=v;if(t.id==='size')st.size=v;if(t.id==='note')st.note=v;if(t.id==='price')st.price=v;if(t.id==='pnote')st.priceNote=v});
$('flood').addEventListener('change',ev=>{st.flood=ev.target.checked;const{ms}=cur();if(st.flood&&!M[st.mat].banjir){const f=ms.find(k=>M[k].banjir);if(f){st.mat=f;st.col=-1}}render()});
$('brodlg').addEventListener('click',ev=>{if(ev.target.id==='brodlg')closeSheets()});
$('qrdlg').addEventListener('click',ev=>{if(ev.target.id==='qrdlg')closeSheets()});

/* ---------- shell: karusel (lib/baru.js) + skrin Ubah warna & material ---------- */
const SH={mode:'nk',pushed:false,cfgT:0,lock:null,kb:false};
function SLIDE(){const v=+TV.slide;return (v>=1.5&&v<=30?v:4)*1000}
/* lebar gambar kad (piksel). Karusel dan simpanan dalam peranti guna saiz SAMA; dulu TV simpan w1000 tapi karusel minta w900, jadi gambar dimuat turun dua kali dan karusel tak pernah guna simpanan.
   TV: ikut saiz kad sebenar di skrin (1080p: 600) */
const cardPx=()=>DEV==='tv'?(()=>{const W=innerWidth,H=innerHeight,big=TV.card==='besar'&&TV.theme!=='h',tm=W>H&&{pentas:.52,senarai:.6,tindan:.42}[TV.theme],w=tm?W*tm:big?Math.min(W*.6,(H-16)/.5,1100)*.62:Math.min(W*.28,H/1.3,460);return Math.min(1600,Math.max(400,Math.ceil(w*(devicePixelRatio||1)/100)*100))})():Math.min(2400,Math.max(1000,Math.ceil(800*Math.min(2.5,devicePixelRatio||1)*1.15/200)*200));
async function keepAwake(){try{if('wakeLock' in navigator&&!SH.lock){SH.lock=await navigator.wakeLock.request('screen');SH.lock.addEventListener('release',()=>{SH.lock=null})}}catch(er){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')keepAwake()});
/* buka design dari karusel ke skrin Ubah (phone dan web) */
function nkOpen(c,si,ei,rep){const hs=rep?'replaceState':'pushState';STP='m';st.cat=c;st.s=si;st.e=ei;st.mat=null;st.adds.clear();st.dd=false;render();
 SH.mode='cfg';SH.cfgT=Date.now();document.body.className='mode-cfg nk-cfg';window.scrollTo(0,0);try{history[hs]({cfg:1},'');SH.pushed=true}catch(er){SH.pushed=false}}
function backToShow(fromPop){if(SH.mode!=='cfg')return;
 if(!fromPop&&SH.pushed){SH.pushed=false;try{history.back();return}catch(er){}}
 SH.pushed=false;closeSheets();closeMatSheet(true);
 SH.mode='nk';document.body.className='mode-nk';if(window.MYRNK)MYRNK.shown({c:st.cat,si:st.s,ei:st.e})}
addEventListener('keydown',()=>{if(SH.mode==='cfg')SH.cfgT=Date.now()},true);
addEventListener('pointerdown',()=>{if(SH.mode==='cfg')SH.cfgT=Date.now()},true);
/* skrin Ubah: gambar bertukar sendiri; 3 minit tiada orang guna (bukan phone) → balik ke karusel */
{let slT=0;setInterval(()=>{if(document.hidden||SH.mode!=='cfg')return;const now=Date.now();
 if(now-slT>=SLIDE()&&$('gal').hidden){slT=now;stepSlides(document.querySelector('.pv.gm'))}
 if(DEV!=='phone'&&now-SH.cfgT>180000&&$('setdlg').hidden&&$('brodlg').hidden&&$('matdlg').hidden)backToShow()},250)}
addEventListener('scroll',()=>{const s=document.querySelector('.stage');if(!s)return;
 /* Kecilkan gambar bila skrol ke bawah. Hanya jika halaman cukup panjang selepas mengecil,
    kalau tidak ketinggian berubah -> skrol tersepit -> gambar membesar balik -> berulang (gegar). */
 const m=s.classList.contains('mini');let on=m;
 if(innerWidth>=1081)on=false;
 else if(!m&&scrollY>120){const pv=s.querySelector('.pv');const d=pv?Math.max(0,pv.offsetHeight-innerHeight*.24):0;on=document.documentElement.scrollHeight-innerHeight-d>160}
 else if(m&&scrollY<24)on=false;
 if(on!==m)s.classList.toggle('mini',on)},{passive:true});
$('kol').addEventListener('click',()=>backToShow(false));

/* ---------- pasang app + auto kemas kini ---------- */
let instEv=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent);
function showInst(){for(const b of document.querySelectorAll('[data-inst]'))b.hidden=!!window.MYRAndroid||standalone()||!(instEv||isIOS)}
addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();instEv=ev;showInst()});
addEventListener('appinstalled',()=>{instEv=null;showInst();toast('App dah dipasang. Cari ikon MYR kat skrin utama.',4000)});
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-inst]');if(!b)return;
 if(instEv){instEv.prompt();try{await instEv.userChoice}catch(er){}instEv=null;showInst()}
 else if(isIOS)toast('Tekan butang Share (kotak anak panah) → Add to Home Screen.',6000)});
showInst();
let VER=null;
const getVer=()=>fetch('version.txt',{cache:'no-store'}).then(r=>r.ok?r.text():null).then(t=>t&&t.trim()).catch(()=>null);
getVer().then(v=>{VER=v});
setInterval(async()=>{if(NEWVER&&safeReload())return location.reload();if(!VER||!(SH.mode==='nk'&&window.MYRNK&&MYRNK.idle()))return;const v=await getVer();
 if(v&&v!==VER){if(SWREG&&navigator.serviceWorker.controller){VER=v;SWREG.update().catch(()=>{})}else location.reload()}},3*60*1000);

document.addEventListener('error',ev=>{const t=ev.target;if(t&&t.tagName==='IMG')t.style.visibility='hidden'},true);
addEventListener('load',()=>setTimeout(showInst,0));
/* galeri penuh dari panel karusel (phone). galPop: true kalau Back tu untuk galeri */
const galPop=()=>{if(SKIPPOP>0){SKIPPOP--;return true}if(!$('gal').hidden){closeGal(true);return true}return false};
/* skrin Ubah: tinggi gambar yang melekat di atas, supaya bar langkah berhenti di bawahnya (bukan di belakang gambar) */
const stgH=new ResizeObserver(en=>{for(const x of en)document.documentElement.style.setProperty('--stgh',Math.round(x.target.offsetHeight)+'px')});
new MutationObserver(()=>{const s=$('pic').querySelector('.stage');if(s&&s!==stgH.el){stgH.disconnect();stgH.el=s;stgH.observe(s)}}).observe($('pic'),{childList:true,subtree:true});
/* skrin Ubah: swipe gambar = gambar seterusnya / sebelum */
{let t0=null;$('pic').addEventListener('touchstart',e=>{t0=e.touches.length===1&&!e.target.closest('button')?e.touches[0]:null},{passive:true});
 $('pic').addEventListener('touchend',e=>{if(!t0)return;const t=e.changedTouches[0],dx=t.clientX-t0.clientX,dy=t.clientY-t0.clientY;t0=null;if(Math.abs(dx)<40||Math.abs(dx)<Math.abs(dy))return;
  const L=[...$('pic').querySelectorAll('.slides img')];if(L.length<2)return;const i=Math.max(0,L.findIndex(x=>x.classList.contains('on'))),n=L[(i+(dx<0?1:-1)+L.length)%L.length];L[i].classList.remove('on');n.loading='eager';n.classList.add('on')},{passive:true})}
window.MYRApp={cubaTema,simpanTema,cardPx,gal:openGal,galPop,DEV,NK,S,CATS,get M(){return M},get SET(){return SET},get TV(){return TV},get COMPANY(){return COMPANY},phEx,img,vurl,matsFor,palFor,swStyle,art,esc,pathEx,viewUrl,qrSvg,toast,open:nkOpen,
 share:(c,y,e)=>{const u=viewUrl(c,y,e);if(navigator.share){navigator.share({title:`${e.n} · ${COMPANY.nama}`,url:u}).catch(()=>{});return}const ok=()=>toast('Link disalin. Tampal dalam WhatsApp untuk hantar kepada customer.',4000);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,()=>prompt('Salin link ni:',u));else prompt('Salin link ni:',u)}};
if(VIEW){SH.mode='view';document.body.className='mode-view';$('view').hidden=false;renderView()}
else if(VMATK){SH.mode='view';document.body.className='mode-view';$('view').hidden=false;if(window.MYRMaterial)renderMatPage();else addEventListener('DOMContentLoaded',renderMatPage,{once:true})} /* lib/material.js dimuat selepas app.js */
else{load();render();setTimeout(musicSync,2500)/* lagu tunggu sekejap: biar karusel dan gambar muat dulu */;SH.mode='nk';document.body.className='mode-nk';keepAwake()}
if(JUSTLINKED)setTimeout(()=>toast('Peranti ni dah disambung. Isi PIN dalam Settings → Sambungan Google untuk upload.',5000),800);
tvClass();syncBadge();/* pull() pertama: hujung lib/tetapan.js */
{let ht=0;const start=ev=>{if(!ev.target.closest('.logo,.shd .brand,.shd>a,.shd>b,.shd>div:first-child'))return;clearTimeout(ht);ht=setTimeout(()=>{if(!$('setdlg').hidden)return;stab=DEV==='tv'?'goo':DEV==='phone'?'':stab;openSet()},3000)};
 const stop=()=>clearTimeout(ht);addEventListener('pointerdown',start,true);addEventListener('pointerup',stop,true);addEventListener('pointercancel',stop,true);}
/* TV: remote tidak boleh buka Settings. Hanya tekan lama logo 3 saat (tetikus / skrin sentuh) */
/* Laju buka: service worker hidang app dari simpanan. Bila versi baru diterbitkan, ia dimuat turun
   di belakang tabir; app muat semula sendiri hanya bila selamat (baru buka, atau skrin utama sedang rehat). */
const T0=Date.now();let SWREG=null,NEWVER=false;
const safeReload=()=>!(window.MYRSet&&MYRSet.sibuk())&&(Date.now()-T0<8000||(SH.mode==='nk'&&window.MYRNK&&MYRNK.idle()&&$('setdlg').hidden));
if('serviceWorker' in navigator)try{const had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js').then(r=>{SWREG=r}).catch(()=>{});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had)return;NEWVER=true;if(safeReload())location.reload()});
}catch(er){}

/* fokus "kanta kaca cecair" di semua tempat: butang yang difokus (remote/keyboard) membesar macam di bawah kanta cembung.
   Saiz kanta ikut saiz butang: butang kecil lebih besar, kad besar sikit sahaja. */
{const SEL='button,a[href],summary,label,[role=button],[role=tab],[role=option],[role=radio],[role=checkbox],[role=menuitem],[role=link],[tabindex]';
 const NO='input,textarea,select,section,main,header,nav,dialog,[role=dialog],[role=group],[role=list],.mxc,#matx,.ring,.ring *,.show,.scene,.tvd,.view,.frame,body,html';
 const tv=()=>document.documentElement.classList.contains('tv');
 let cur=null;
 const off=el=>{if(!el)return;el.classList.remove('lz','lzbg');el.classList.add('lzt');setTimeout(()=>{if(el!==cur)el.classList.remove('lzt','lzrel');el.style.removeProperty('--lz')},600)};
 document.addEventListener('focusin',e=>{let el=e.target;if(!(el instanceof Element))return;
  if(el.matches('input[type=checkbox],input[type=radio]'))el=el.closest('label')||el;
  off(cur);cur=null;
  if(!el.matches(SEL)||el.matches(NO))return;
  if(DEV!=='phone')return; /* TV, web, tablet: guna kanta cembung baru (modul kanta di bawah). Phone kekal gaya lama */
  let vis=true;try{vis=e.target.matches(':focus-visible')||tv()}catch(er){vis=tv()}if(!vis)return;
  const r=el.getBoundingClientRect();if(!r.width||!r.height||r.width*r.height>innerWidth*innerHeight*.2)return;
  const cs=getComputedStyle(el);if(cs.display==='contents')return;
  let s=1+Math.max(.04,Math.min(.3,12/r.height,40/r.width));
  for(let p=el.parentElement,i=0;p&&i<6;p=p.parentElement,i++){const o=getComputedStyle(p);if(/(auto|hidden|scroll)/.test(o.overflowX+o.overflowY)){s=Math.min(s,1.14);break}}
  el.style.setProperty('--lz',s.toFixed(3));
  if(cs.backgroundImage==='none')el.classList.add('lzbg');
  if(cs.position==='static')el.classList.add('lzrel');
  el.classList.add('lzt','lz');cur=el},true);
 document.addEventListener('focusout',e=>{if(e.target===cur||(cur&&cur.contains(e.target))){off(cur);cur=null}},true);
 document.addEventListener('pointerdown',()=>{if(cur&&!tv()){off(cur);cur=null}},true);
}
/* Kanta kaca cembung (semua skrin, web/tablet/TV): bila fokus remote/keyboard bergerak, satu kanta meluncur ke butang baru
   dan tulisan di bawahnya nampak membesar & melengkung. Kanta kekal saiz sama bila berhenti, hilang lepas 5 saat tak tekan (idle).
   Karusel (#nk) ada fokus sendiri, kanta tak dilukis di situ. */
{const NS='http://www.w3.org/2000/svg';let L=null,mapI=null,dm=null,cur=null,tgt=null,raf=0,last=0,cache={},nC=0;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function init(){if(L)return;const g=document.createElementNS(NS,'svg');g.setAttribute('width','0');g.setAttribute('height','0');g.setAttribute('aria-hidden','true');g.style.cssText='position:absolute;width:0;height:0';
  g.innerHTML='<filter id="lensf" x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage x="0" y="0" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="20" xChannelSelector="R" yChannelSelector="G"/></filter>';
  document.body.appendChild(g);mapI=g.querySelector('feImage');dm=g.querySelector('feDisplacementMap');L=document.createElement('div');L.id='lens';L.setAttribute('aria-hidden','true');document.body.appendChild(L)}
 /* peta anjakan: tengah besarkan, tepi kapsul melengkung */
 function mapURL(w,h){const k=w+'x'+h;if(cache[k])return cache[k];if(++nC>80){cache={};nC=0}
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h),R=Math.min(w,h)/2;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const cx=Math.min(Math.max(i,R),w-R),dx=(i-cx)/R,dy=(j-h/2)/R,r=Math.min(1,Math.hypot(dx,dy)),e=r*r*r,nx=(i-w/2)/(w/2),ny=(j-h/2)/(h/2);
   const ox=-(nx*.22+dx*e*.38),oy=-(ny*.22+dy*e*.38),q=(j*w+i)*4;d.data[q]=128+Math.max(-127,Math.min(127,ox*127));d.data[q+1]=128+Math.max(-127,Math.min(127,oy*127));d.data[q+2]=128;d.data[q+3]=255}
  x.putImageData(d,0,0);return cache[k]=c.toDataURL()}
 function rectOf(el){if(!el||!el.isConnected)return null;const t=el,card=false;const r=t.getBoundingClientRect();if(!r.width||!r.height)return null;return {x:r.left,y:r.top,w:r.width,h:r.height,card,fl:t.matches('input,textarea,select,#matx .cols button,#matx .prof button')}}
 function put(r,mv){const pad=r.card?0:5,W=Math.round(r.w+pad*2),H=Math.round(r.h+pad*2);L.classList.toggle('mv',!!mv);L.style.width=W+'px';L.style.height=H+'px';L.style.transform=`translate(${(r.x-pad).toFixed(1)}px,${(r.y-pad).toFixed(1)}px)`;
  const flat=H>80||!!r.fl; /* kanta besar (dari/ke kad): kaca biasa tanpa bengkok, elak herot */L.classList.toggle('flat',flat);if(!flat){const k=W+'x'+H;if(mapI._k!==k){mapI._k=k;mapI.setAttribute('width',W);mapI.setAttribute('height',H);dm.setAttribute('scale',Math.round(H*.55));
   /* semasa meluncur: regang peta sedia ada (murah). Peta tepat dilukis sekali bila sampai — elak tersentak di TV */
   if(!mv||!mapI.getAttribute('href'))mapI.setAttribute('href',mapURL(Math.max(8,Math.round(W/4)),Math.max(8,Math.round(H/4))))}}}
 /* luncuran: saiz kanta tetap (saiz destinasi), hanya transform translate+scale setiap frame — tiada layout, licin di TV */
 function base(to){const W=Math.round(to.w+10),H=Math.round(to.h+10);put({...to,card:false},true);L.style.transformOrigin='0 0';return {W,H}}
 function putMv(r,b){L.style.transform=`translate(${(r.x-5).toFixed(1)}px,${(r.y-5).toFixed(1)}px) scale(${((r.w+10)/b.W).toFixed(4)},${((r.h+10)/b.H).toFixed(4)})`}
 function arrive(to){cur=to}
 function trip(el,red){if(DEV==='tv'){hide();return} /* TV: cadangan B — tiada kanta, guna cincin putih (styles.css hujung) */
  init();const to=rectOf(el);if(!to)return;tgt=el;cancelAnimationFrame(raf);
  const from=cur&&L.classList.contains('on')||cur&&cur.card?cur:to;L.classList.add('on');
  if(reduce.matches||from===to){put(to);arrive(to,red);return}
  const t0=performance.now(),D=480,ease=t=>1-Math.pow(1-t,4); /* lembut, tanpa lantunan */
  const B=base(to);putMv(from,B);
  const step=n=>{const k=Math.min(1,(n-t0)/D),e=ease(k),m=(a,b)=>a+(b-a)*e;putMv({x:m(from.x,to.x),y:m(from.y,to.y),w:Math.max(8,m(from.w,to.w)),h:Math.max(8,m(from.h,to.h))},B);
   if(k<1)raf=requestAnimationFrame(step);else{raf=0;put(to);arrive(to,red)}};raf=requestAnimationFrame(step)}
 function hide(){if(L)L.classList.remove('on','red');cur=null;tgt=null;cancelAnimationFrame(raf);raf=0}
 /* semua skrin (TV, web, tablet): kanta ikut fokus remote/keyboard. Phone guna sentuhan, tiada kanta */
 const OKS='button,a[href],summary,label,input,select,textarea,[role=button],[role=tab],[role=option],[role=radio],[role=checkbox],[role=menuitem],[role=link],[tabindex]';
 const NOS='section,main,header,nav,dialog,[role=dialog],[role=group],[role=list],#matx,.scene,.tvd,.view,.frame,body,html';
 const okEl=a=>{if(!a||a===document.body||!a.isConnected)return false;if(a.closest('#nk'))return false;if(a.matches('input[type=checkbox],input[type=radio]'))a=a.closest('label')||a;
  if(!a.matches(OKS)||a.matches(NOS))return false;const r=a.getBoundingClientRect();return r.width>0&&r.height>0&&r.width*r.height<innerWidth*innerHeight*.25};
 const elOf=a=>a&&a.matches&&a.matches('input[type=checkbox],input[type=radio]')?(a.closest('label')||a):a;
 let kb=DEV==='tv';
 const mxOpen=()=>{const m=document.getElementById('matx');return m&&!m.hidden&&window.MYRMaterial&&MYRMaterial.vf};
 const focusEl=()=>mxOpen()?MYRMaterial.vf():document.activeElement;
 /* skrin Material tangkap keydown sendiri: guna keyup untuk tahu remote/keyboard sedang dipakai */
 addEventListener('keyup',e=>{if(DEV!=='phone'&&/^(Arrow|Tab$|Enter$)/.test(e.key)&&mxOpen()){kb=true;last=Date.now()}},true);
 addEventListener('keydown',e=>{if(DEV==='phone'||!/^(Arrow|Tab$|Enter$| $|Escape$|Backspace$)/.test(e.key))return;kb=true;last=Date.now();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const a=focusEl();if(okEl(a))trip(elOf(a),false);else hide()}))},true);
 addEventListener('pointerdown',()=>{last=0;kb=DEV==='tv';hide()},true);
 addEventListener('resize',()=>{if(tgt&&!raf){const r=rectOf(tgt);if(r){cur=r;if(!r.card)put(r)}}});
 /* senarai yang boleh skrol (Settings, Material, baris pilihan): kanta ikut serta-merta */
 addEventListener('scroll',()=>{if(tgt&&!raf&&cur){const r=rectOf(tgt);if(r){cur=r;if(!r.card)put(r)}else hide()}},{capture:true,passive:true});
 setInterval(()=>{if(DEV==='phone')return;const a=focusEl();if(!L){if(kb&&okEl(a))trip(elOf(a),false);return}
  if(kb&&!raf){
   if(okEl(a)){const el=elOf(a);if(el!==tgt||!tgt.isConnected)trip(el,false)
    else if(cur){const r=rectOf(tgt);if(r&&(Math.abs(r.x-cur.x)>1||Math.abs(r.y-cur.y)>1||Math.abs(r.w-cur.w)>1||Math.abs(r.h-cur.h)>1)){cur=r;put(r)}}}
   else if(tgt&&L.classList.contains('on'))hide()}},150);
}
