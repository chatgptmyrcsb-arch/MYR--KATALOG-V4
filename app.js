/* App katalog MYR (untuk staff): pilihan, settings bersama, gambar Google Drive, brochure, PWA. */
(()=>{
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
for(const c of CATS)for(const y of S[c].s){y.t0=y.t;for(const e of y.ex){e.key=slug(e.n);e.n0=e.n;e.t0=e.t}}

/* ---------- simpanan tempatan + settings bersama ---------- */
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(er){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(er){}}};
let LOCAL={api:'',pin:'',sales:{n:'Faris',p:''},...ls.get('myr-local',{})};
let SET=ls.get('myr-set',{});
const API=()=>(LOCAL.api||D.CONFIG.api||'').trim();
let M,WARNA,HANDLE,ADDON,COMPANY,AVAIL;
function apply(){
 M={...clone(DEF.M),...clone(SET.mats||{})};window.MYR.M=M;
 WARNA=clone(SET.warna||DEF.WARNA);HANDLE=clone(SET.handles||DEF.HANDLE);ADDON=clone(SET.addons||DEF.ADDON);
 COMPANY={...DEF.COMPANY,...(SET.company||{})};AVAIL=SET.avail||{};
 for(const c of CATS)for(const y of S[c].s){y.t=(SET.styleText||{})[`${c}/${y.id}`]||y.t0;for(const e of y.ex){const x=(SET.exText||{})[`${c}/${y.id}/${e.key}`]||{};e.n=x.n||e.n0;e.t=x.t||e.t0}}
}
apply();

/* ---------- gambar (Google Drive) ---------- */
let G={};
const img=(id,w)=>`https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w||1600}`;
const pathEx=(c,y,e)=>`${c}/${y.id}/${e.key}`;
const phEx=(c,y,e)=>G[pathEx(c,y,e)]||[];
const phSty=(c,y)=>[...(G[`${c}/${y.id}`]||[]),...y.ex.flatMap(e=>phEx(c,y,e))];
const phHandle=h=>(G[`handle/${h.id}`]||[])[0]||(h.img?{id:h.img}:null);

/* ---------- state ---------- */
const st={cat:'dapur',s:0,e:0,mat:null,prof:null,col:-1,hids:[],px:'',flood:false,adds:new Set(),note:'',cust:'',size:'',priceOn:false,price:'',priceNote:'',dd:false};
const cur=()=>{const C=S[st.cat],y=C.s[st.s],e=y.ex[st.e];return{C,y,e,ms:matsFor(st.cat,y,e)}};
function matsFor(c,y,e){
 const custom=Object.keys(M).filter(k=>!DEF.M[k]);
 let list=[...new Set([...(e.m||y.m),...custom])].filter(k=>M[k]);
 if(AVAIL[c])list=list.filter(k=>AVAIL[c].includes(k));
 if(!list.length)list=(AVAIL[c]||Object.keys(M)).filter(k=>M[k]);
 if(!list.length)list=Object.keys(M).slice(0,1);
 return list;
}
const isShk=m=>(M[m]||{}).rupa==='shk'||(M[m]||{}).rupa==='shkpaint';
const defHandle=e=>{const want=e.hl?'hl':e.h==='#c9a54a'?'gold':'hitam';const h=HANDLE.find(h=>want==='hl'?h.k==='hl':h.id.includes(want))||HANDLE[0];return h?[h.id]:[]};
function fix(){
 const{y,e,ms}=cur();
 if(!ms.includes(st.mat)){st.mat=st.flood?(ms.find(k=>M[k].banjir)||ms[0]):ms[0];st.col=-1}
 const px=st.cat+y.id+st.e;
 if(st.px!==px){st.prof=e.prof||y.prof||'klasik';st.hids=defHandle(e);st.col=-1;st.px=px}
 st.hids=st.hids.filter(id=>HANDLE.some(h=>h.id===id));
 if(st.col>=pal().length)st.col=-1;
}
const pal=()=>WARNA[(M[st.mat]||{}).col]||[];
const colObj=()=>st.col>=0?pal()[st.col]:null;
const hds=()=>st.hids.map(id=>HANDLE.find(h=>h.id===id)).filter(Boolean);
const hdMain=()=>hds()[0]||{k:'bar',c:'#3a3530',n:'Ikut design'};
const opts=()=>({col:colObj(),hd:hdMain()});
const colName=()=>{const c=colObj();return c?c.n:'Warna asal design'};
const colHex=()=>{const c=colObj(),{e}=cur();return c?c.c:((M[st.mat]||{}).rupa==='shkpaint'&&e.w?(e.p||'#e6dccd'):e.c)};
const addsFor=()=>ADDON.filter(a=>(a.for||[]).includes(st.cat));
const hNames=()=>hds().map(h=>h.n).join(' + ')||'Ikut design';
function save(){try{const h='#'+[st.cat,cur().y.id,st.e,st.mat].join('-');if(location.hash!==h)history.replaceState(null,'',h)}catch(er){}}
function load(){const p=location.hash.slice(1).split('-');if(!S[p[0]])return;st.cat=p[0];const i=S[p[0]].s.findIndex(x=>x.id===p[1]);if(i<0)return;st.s=i;if(S[p[0]].s[i].ex[+p[2]])st.e=+p[2];if(M[p[3]])st.mat=p[3]}

const thumb=(c,y,e,mat,prof,u,o)=>{const ph=e?phEx(c,y,e):phSty(c,y);return ph.length?`<img src="${esc(img(ph[0].id,600))}" alt="" loading="lazy">`:art(e||y.ex[0],mat,prof,u,o)};
const hIcon=(h,big)=>{const p=h&&h.id?phHandle(h):null;if(p)return `<img src="${esc(img(p.id,big?800:200))}" alt="" loading="lazy">`;return `<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="8" y="3" width="28" height="38" rx="2" fill="#f4f1ec" stroke="#0003"/>${handleSvg(h,8,3,28,38,false).replace(/height="14"/,'height="16"')}</svg>`};

/* ---------- render utama ---------- */
function render(){
 fix();const{C,y,e,ms}=cur(),m=M[st.mat],o=opts(),hm=hdMain();
 const total=C.s.reduce((a,x)=>a+x.ex.length,0);
 $('cats').innerHTML=CATS.map(k=>`<button aria-pressed="${k===st.cat}" data-cat="${k}">${S[k].n}</button>`).join('');
 const pn=isShk(st.mat)?` · ${PR[st.prof].n}`:'';
 $('dt').textContent=e.n;$('ds').textContent=`${m.n} · ${colName()} · ${hNames()}`;
 const bad=k=>st.flood&&!M[k].banjir;
 const ph=phEx(st.cat,y,e);
 const info=`<div class="info2">
  <div class="dark"><div class="k"><span>${esc(colName())}</span>${isShk(st.mat)?`<span>${PR[st.prof].n}</span>`:''}<span>${esc(hNames())}</span></div>
   <h3>${esc(m.n)}</h3><p>${esc(m.sub)}. ${esc(m.fit||'')}</p>
   ${st.flood&&!m.banjir?`<div class="warn">Kawasan banjir: pilih material kalis banjir (aluminium).${ms.some(k=>M[k].banjir)?'':' Design ini belum ada pilihan kalis banjir.'}</div>`:m.banjir?`<div class="ok">Sesuai kawasan banjir. Badan kabinet ${esc(m.body||'aluminium')}.</div>`:m.warn?`<div class="warn">${esc(m.warn)}</div>`:''}</div>
  <div class="card" style="margin:0"><div class="ch"><h2>Kelebihan</h2></div><ul class="plus">${(m.plus||[]).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
   <div class="rt">${RL.map((l,i)=>`<span>${l}</span><div class="meter" role="img" aria-label="${l} ${(m.r||[])[i]||0} daripada 5"><i style="width:${((m.r||[])[i]||0)*20}%"></i></div><em>${(m.r||[])[i]||0}/5</em>`).join('')}</div>
   ${(m.det||[]).length?`<table style="margin-top:12px"><tbody>${m.det.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>`:''}</div>
 </div>`;
 $('pic').innerHTML=`<div class="ttl"><h1>${C.n}<span>${esc(y.n)}</span></h1><div class="ring" aria-label="${total} design"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke="#e3e6ea" stroke-width="5"/><circle cx="32" cy="32" r="28" fill="none" stroke="#e11d2a" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(176*(st.s+1)/C.s.length).toFixed(1)} 176" transform="rotate(-90 32 32)"/></svg><div><b>${total}</b><small>design</small></div></div></div>
 <div class="stage"><div class="pv">${art(e,st.mat,st.prof,'P',o)}
  <div class="fl tl"><span class="ic">${CHK}</span><b>${esc(y.n)}</b></div>
  <div class="fl bl"><span class="sq" style="background:${esc(colHex())}"></span><span><b>${esc(m.n)}</b>${esc(colName())}${pn}</span></div>
  <div class="fl br"><span class="ic">${hIcon(hm)}</span><span><b>Handle</b>${esc(hNames())}</span></div>
  <div class="side"><button data-gal aria-label="Gambar projek (${ph.length})">${CAM}${ph.length?`<span class="n">${ph.length}</span>`:''}</button><button data-up aria-label="Tambah gambar projek">${PLUS}</button></div></div>
  <div class="cap"><b>${esc(e.n)}</b><span>${esc(e.t)}</span></div></div>${info}`;

 let L=`<div class="card"><div class="ch"><h2>Gaya</h2><span>${C.s.length} gaya</span></div><div class="pills">${C.s.map((x,i)=>{const mm=matsFor(st.cat,x,x.ex[0]);return `<button class="pill${st.flood&&!mm.some(k=>M[k].banjir)?' off':''}" aria-pressed="${i===st.s}" data-s="${i}"><span class="tn">${thumb(st.cat,x,null,mm[0],x.prof,'S'+i)}</span>${esc(x.n)}<span class="tg">${x.tag}</span></button>`}).join('')}</div><p class="sdesc">${esc(y.t)}</p></div>`;
 L+=`<div class="card"><div class="ch"><h2>Design</h2><span>${y.ex.length} pilihan</span></div><div class="des">${y.ex.map((x,i)=>{const n=phEx(st.cat,y,x).length;return `<button class="dz" aria-pressed="${i===st.e}" data-e="${i}"><span class="im">${thumb(st.cat,y,x,i===st.e?st.mat:matsFor(st.cat,y,x)[0],x.prof||y.prof,'E'+i,i===st.e?o:null)}</span>${n?`<span class="pc">${n} gambar</span>`:''}${i===st.e?'<span class="tick"></span>':''}<b>${esc(x.n)}</b><small>${esc(x.t)}</small></button>`}).join('')}</div></div>`;
 L+=`<div class="two"><div class="card"><div class="ch"><h2>Material pintu</h2><span>${ms.length}</span></div><div class="mats">${ms.map(k=>`<button class="mt" aria-pressed="${k===st.mat}" data-m="${k}">${doorSw(e,k,st.prof,'M'+k,{hd:hm})}<span><b>${esc(M[k].n)}${M[k].banjir?'<span class="fb">Kalis banjir</span>':''}</b><small class="${bad(k)?'bad':''}">${bad(k)?'Tak sesuai banjir':esc(M[k].sub)}</small></span><i></i></button>`).join('')}</div></div>
  <div class="card"><div class="ch"><h2>Warna</h2><span>${esc(colName())}</span></div><div class="sw"><button aria-pressed="${st.col<0}" data-c="-1"><span class="dot${e.w&&m.rupa!=='shkpaint'?' w':''}" style="background-color:${esc(m.rupa==='shkpaint'&&e.w?(e.p||'#e6dccd'):e.c)}"></span>Asal design</button>${pal().map((c,i)=>`<button aria-pressed="${i===st.col}" data-c="${i}"><span class="dot${c.w?' w':''}" style="background-color:${esc(c.c)}"></span>${esc(c.n)}</button>`).join('')}</div></div></div>`;
 L+=`<div class="card hcard" style="margin-top:14px"><div class="ch"><h2>Handle</h2><span>Boleh pilih lebih dari satu</span></div>
  <button class="dd" data-dd aria-expanded="${st.dd}"><span class="ddv">${hds().length?hds().map(h=>`<span class="hc"><span class="hi">${hIcon(h)}</span>${esc(h.n)}</span>`).join(''):'<span class="mut">Pilih handle</span>'}</span><svg viewBox="0 0 24 24" class="car"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  ${st.dd?`<div class="ddl" role="listbox" aria-multiselectable="true">${HANDLE.map(h=>`<button class="ddo" role="option" aria-selected="${st.hids.includes(h.id)}" data-h="${esc(h.id)}"><span class="hi big">${hIcon(h)}</span><span><b>${esc(h.n)}</b><small>${esc(h.t||'')}</small></span><i></i></button>`).join('')||'<p class="mut">Belum ada handle. Tambah dalam Settings.</p>'}<button class="btn dark" data-dd style="justify-self:end">Siap</button></div>`:''}
  ${!st.dd&&hds().length?`<div class="hbig">${hds().map(h=>`<figure><span class="hi">${hIcon(h,1)}</span><figcaption><b>${esc(h.n)}</b>${esc(h.t||'')}</figcaption></figure>`).join('')}</div>`:''}</div>`;
 if(isShk(st.mat))L+=`<div class="card"><div class="ch"><h2>Profil Shaker</h2><span>${PR[st.prof].t}</span></div><div class="pf">${Object.keys(PR).map(k=>`<button class="pb" aria-pressed="${k===st.prof}" data-p="${k}"><svg viewBox="0 0 70 58" aria-hidden="true">${profFront(k)}</svg><svg viewBox="0 0 70 20" aria-hidden="true"><path d="${PR[k].sec}" fill="#d9c7ae" stroke="#5a4a3a"/></svg><b>${PR[k].n}</b>${k===st.prof?'<span class="tick"></span>':''}</button>`).join('')}</div></div>`;
 L+=info;
 L+=`<div class="card"><div class="ch"><h2>Item tambahan</h2><span>Tick yang customer nak</span></div><div class="adds">${addsFor().map(a=>`<label class="ad"><input type="checkbox" data-a="${esc(a.id)}" ${st.adds.has(a.id)?'checked':''}><span>${esc(a.n)}</span></label>${a.note&&st.adds.has(a.id)?`<input class="note" id="note" placeholder="Nama / kod dari buku katalog" value="${esc(st.note)}">`:''}`).join('')||'<p class="mut">Tiada item untuk kategori ni.</p>'}</div></div>`;
 L+=`<div class="card"><div class="ch"><h2>Brochure</h2><span>Untuk customer</span></div>
  <div class="form"><label class="fld">Nama customer<input id="cust" value="${esc(st.cust)}" placeholder="Contoh: Puan Aminah" autocomplete="off"></label><label class="fld">Ukuran (pilihan)<input id="size" value="${esc(st.size)}" placeholder="Contoh: 10 kaki" autocomplete="off"></label></div>
  <label class="ad" style="margin-bottom:6px"><input type="checkbox" id="pon" ${st.priceOn?'checked':''}><span>Ada harga</span></label>
  ${st.priceOn?`<div class="form"><label class="fld">Harga (RM)<input id="price" inputmode="decimal" value="${esc(st.price)}" placeholder="18500"></label><label class="fld">Nota harga<input id="pnote" value="${esc(st.priceNote)}" placeholder="Contoh: termasuk tabletop"></label></div>`:''}
  <button class="cta wide" data-bro>Jana brochure <svg viewBox="0 0 24 24"><path d="M8 16L16 8M9 8h7v7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`;
 $('opt').innerHTML=L;save();
}

/* ---------- sambungan Google ---------- */
let toastT;
function toast(msg,ms){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastT);if(ms!==0)toastT=setTimeout(()=>{t.hidden=true},ms||2600)}
async function post(action,body){
 if(!API())throw new Error('Belum disambung. Isi URL dalam Settings → Sambungan.');
 if(!LOCAL.pin)throw new Error('Masukkan PIN pasukan dalam Settings → Sambungan.');
 const r=await fetch(API(),{method:'POST',body:JSON.stringify({...body,action,pin:LOCAL.pin,by:LOCAL.sales.n||'-'})});
 const j=await r.json();if(!j.ok)throw new Error(j.error==='pin'?'PIN salah.':j.error||'Ralat');return j;
}
async function pull(){
 if(!API())return;
 try{const r=await fetch(API()+'?action=settings');const j=await r.json();if(j.ok&&j.settings){SET=j.settings;ls.set('myr-set',SET);apply();render();if(SH.mode==='show'){buildRing(true);styleChips()}}}catch(er){}
 loadGallery(false);
}
async function loadGallery(fresh){
 if(!API())return;
 try{const r=await fetch(API()+'?action=gallery'+(fresh?'&fresh=1':''));const j=await r.json();if(j.ok){G=j.gallery||{};ls.set('myr-gal',G);render();if(SH.mode==='show'){buildRing(true);styleChips()}if(!$('setdlg').hidden)setRender()}}catch(er){}
}
G=ls.get('myr-gal',{});
async function toB64(file){
 const bmp=await createImageBitmap(file).catch(()=>null);
 if(!bmp){return await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]);fr.onerror=rej;fr.readAsDataURL(file)})}
 const k=Math.min(1,1600/Math.max(bmp.width,bmp.height)),cv=document.createElement('canvas');cv.width=Math.round(bmp.width*k);cv.height=Math.round(bmp.height*k);
 cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);return cv.toDataURL('image/jpeg',.82).split(',')[1];
}
let upTarget=null;
function pickUpload(path,label,after){
 if(!API()||!LOCAL.pin){toast(!API()?'Upload perlukan sambungan Google. Isi dalam Settings → Sambungan.':'Masukkan PIN pasukan dalam Settings → Sambungan.',4200);return}
 upTarget={path,label,after};$('up').value='';$('up').click();
}
$('up').addEventListener('change',async ev=>{
 const files=[...ev.target.files];if(!files.length||!upTarget)return;const t=upTarget;let ok=0,last=null;
 for(const [i,f] of files.entries()){
  toast(`Upload ${i+1}/${files.length}…`,0);
  try{const data=await toB64(f);const d=new Date();const name=`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}-${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}${String(d.getSeconds()).padStart(2,'0')}-${i+1}.jpg`;
   const j=await post('upload',{path:t.path,name,mime:'image/jpeg',data});ok++;last=j.id}catch(er){toast(er.message,4500);return}
 }
 toast(`${ok} gambar masuk ke ${t.label}.`);if(t.after)t.after(last);await loadGallery(true);
});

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
@media(max-width:640px){.bk{padding:20px}.bk .cols{grid-template-columns:1fr}.bk h1{font-size:26px}}
@media print{.bk{box-shadow:none;padding:0;border-radius:0}}
</style>
<div class="bk">
 <div class="hd"><div><div class="lg">MYR<i></i></div><div class="co">${esc(COMPANY.nama)} · ${esc(COMPANY.alamat)}${COMPANY.tel?` · ${esc(COMPANY.tel)}`:''}<br>${esc(COMPANY.kilang)}</div></div>
  <div class="rf"><b>Cadangan Design</b>${ref}<br>${dd}</div></div>
 <div class="sub">${esc(C.n)} · ${esc(y.n)}</div>
 <h1>${esc(e.n)}</h1>
 <div class="for">Disediakan untuk: <b>${esc(st.cust||'Pelanggan')}</b></div>
 <div class="pic">${art(e,st.mat,st.prof,'BR',o)}</div>
 <div class="cols">
  <div><h2>Pilihan anda</h2><table><tbody>${rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>
   ${hh.length?`<div class="hh">${hh.map(h=>`<figure>${hIcon(h,1)}<figcaption>${esc(h.n)}</figcaption></figure>`).join('')}</div>`:''}</div>
  <div><h2>Kelebihan ${esc(m.n)}</h2><ul>${(m.plus||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   ${st.priceOn&&pr?`<div class="price"><span>Harga</span><b>RM ${pr.toLocaleString('en-MY',{maximumFractionDigits:2})}</b>${st.priceNote?`<span>${esc(st.priceNote)}</span>`:''}</div>`:''}
  </div>
 </div>
 ${ph.length?`<div class="ph">${ph.map(p=>`<img src="${esc(img(p.id,1200))}" alt="Gambar projek">`).join('')}</div>`:''}
 <div class="ft"><div>Disediakan oleh<br><b>${esc(LOCAL.sales.n||'Sales MYR')}</b>${LOCAL.sales.p?` · ${esc(LOCAL.sales.p)}`:''}</div><div style="text-align:right">${esc(COMPANY.nama)}<br>${esc(COMPANY.alamat)}</div></div>
 <div class="dis">Lukisan ialah gambaran susun atur, bukan lukisan kerja.${st.priceOn?' Harga tertakluk kepada ukuran tapak dan sebut harga rasmi.':''}</div>
</div>`;
}
function openBro(){$('bro').innerHTML=broHTML();$('bmsg').textContent='';$('brodlg').hidden=false;document.body.style.overflow='hidden'}
function closeSheets(){for(const id of ['brodlg','setdlg'])$(id).hidden=true;document.body.style.overflow=''}
async function downloadBro(){
 const{e}=cur(),d=new Date();
 const fn=`Brochure MYR - ${(st.cust||e.n).replace(/[^\p{L}\p{N} ._-]/gu,'').trim()||'Design'} - ${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.html`;
 const html=`<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(fn.replace('.html',''))}</title><style>body{margin:0;background:#eee;padding:16px}@media print{body{background:#fff;padding:0}@page{size:A4;margin:12mm}}</style></head><body>${broHTML()}</body></html>`;
 if(window.MYRAndroid){try{window.MYRAndroid.saveHtml(fn,html);$('bmsg').textContent='Brochure disimpan dalam folder Download.'}catch(er){$('bmsg').textContent='Tak dapat simpan brochure.'}return}
 try{if(window.claude&&window.claude.use){const dl=await window.claude.use('downloads');if(dl){await dl.save({filename:fn,data:html});$('bmsg').textContent='Brochure dimuat turun.';return}}}catch(er){}
 try{const u=URL.createObjectURL(new Blob([html],{type:'text/html'}));const a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);$('bmsg').textContent='Brochure dimuat turun.'}catch(er){$('bmsg').textContent='Muat turun tak dapat di sini. Cuba dalam app.'}
}

/* ---------- gallery ---------- */
let gl=[],gpath='';
function openGal(list,title,start,path){if(!list.length)return;gl=list;gpath=path||'';$('gn').textContent=title;$('gdel').hidden=!(API()&&LOCAL.pin);$('track').innerHTML=list.map((p,i)=>`<div class="slide"><img src="${esc(img(p.id,1600))}" alt="${esc(title)} gambar ${i+1}" ${Math.abs(i-start)>1?'loading="lazy"':''}></div>`).join('');$('gal').hidden=false;document.body.style.overflow='hidden';const t=$('track');requestAnimationFrame(()=>{t.scrollLeft=t.clientWidth*start;count()});try{history.pushState({gal:1},'')}catch(er){}$('gx').focus()}
function closeGal(fromPop){if($('gal').hidden)return;$('gal').hidden=true;document.body.style.overflow='';if(!fromPop)try{history.back()}catch(er){}}
const gi=()=>{const t=$('track');return Math.round(t.scrollLeft/Math.max(1,t.clientWidth))};
function count(){$('gc').textContent=`${Math.min(gi()+1,gl.length)} / ${gl.length}`}
const stepG=d=>{const t=$('track');t.scrollBy({left:d*t.clientWidth,behavior:'smooth'})};
$('track').addEventListener('scroll',count,{passive:true});
$('track').addEventListener('dblclick',ev=>{const s=ev.target.closest('.slide');if(s)s.classList.toggle('z')});
$('gx').addEventListener('click',()=>closeGal());$('gp').addEventListener('click',()=>stepG(-1));$('gnx').addEventListener('click',()=>stepG(1));
$('gdel').addEventListener('click',async()=>{const p=gl[gi()];if(!p)return;const b=$('gdel');if(b.dataset.sure!==p.id){b.dataset.sure=p.id;toast('Tekan sekali lagi untuk padam gambar ni.');return}b.dataset.sure='';try{await post('delete',{id:p.id});toast('Gambar dipadam.');closeGal();await loadGallery(true)}catch(er){toast(er.message,4000)}});
window.addEventListener('popstate',()=>{if(!$('gal').hidden){closeGal(true);return}if(typeof SH!=='undefined'&&SH.mode==='cfg')backToShow(true)});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'||ev.key==='BrowserBack'||ev.key==='GoBack'){if(!$('gal').hidden)closeGal();else if(!$('setdlg').hidden||!$('brodlg').hidden)closeSheets();else if(SH.mode==='cfg')backToShow(false)}if($('gal').hidden)return;if(ev.key==='ArrowLeft')stepG(-1);if(ev.key==='ArrowRight')stepG(1)});

/* ---------- Settings ---------- */
const RUPA=[['flat','Rata (laminate)'],['gloss','Rata berkilat'],['shkpaint','Shaker bercat'],['shk','Shaker kayu'],['glass','Kaca frame aluminium'],['alu','Aluminium rata'],['alushk','Aluminium Shaker']];
const PAL=[['lam','Laminate'],['paint','Cat'],['wood','Kayu'],['alu','Aluminium'],['glass','Kaca']];
const HK=[['hl','Handleless / J-profile'],['bar','Batang (bar)'],['knob','Tombol (knob)'],['edge','Edge pull']];
const TABS=[['mat','Material'],['des','Design'],['han','Handle'],['war','Warna'],['add','Item tambahan'],['co','Syarikat'],['con','Sambungan']];
let draft=null,stab='mat',dcat='dapur',dsty=0,openMat='';
function openSet(){
 draft={mats:clone(M),avail:Object.fromEntries(CATS.map(c=>[c,AVAIL[c]?[...AVAIL[c]]:Object.keys(M)])),warna:clone(WARNA),handles:clone(HANDLE),addons:clone(ADDON),company:clone(COMPANY),styleText:clone(SET.styleText||{}),exText:clone(SET.exText||{}),local:clone(LOCAL)};
 $('setdlg').hidden=false;document.body.style.overflow='hidden';setRender();
}
const opt=(list,v)=>list.map(([k,n])=>`<option value="${k}" ${k===v?'selected':''}>${n}</option>`).join('');
function setPath(o,path,val){const ks=path.split('.');let x=o;for(let i=0;i<ks.length-1;i++){const k=ks[i];if(x[k]==null)x[k]=/^\d+$/.test(ks[i+1])?[]:{};x=x[k]}x[ks[ks.length-1]]=val}
function getPath(o,path){return path.split('.').reduce((x,k)=>x==null?x:x[k],o)}
const inp=(path,label,ph,type)=>`<label class="fld">${label}<input data-sp="${path}" value="${esc(getPath(draft,path)??'')}" ${ph?`placeholder="${esc(ph)}"`:''} ${type?`type="${type}"`:''}></label>`;
function setRender(){
 $('settabs').innerHTML=TABS.map(([k,n])=>`<button aria-pressed="${k===stab}" data-stab="${k}">${n}</button>`).join('');
 $('setst').textContent=API()?(LOCAL.pin?'Disambung · simpan untuk semua staff':'Disambung · masukkan PIN untuk simpan'):'Belum disambung · simpan dalam telefon ni sahaja';
 let h='';
 if(stab==='mat'){
  const ids=Object.keys(draft.mats);
  h+=`<p class="mut">Tick material yang MYR ada untuk setiap kategori. Tekan nama material untuk ubah keterangan.</p>
  <div class="tbl"><table class="mx"><thead><tr><th>Material</th>${CATS.map(c=>`<th>${S[c].k}</th>`).join('')}</tr></thead><tbody>${ids.map(id=>`<tr><td><button class="lnk" data-om="${id}">${esc(draft.mats[id].n)}</button></td>${CATS.map(c=>`<td><input type="checkbox" class="cb" data-av="${c}|${id}" ${draft.avail[c].includes(id)?'checked':''} aria-label="${esc(draft.mats[id].n)} untuk ${S[c].n}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <button class="btn ghost" data-addmat>+ Tambah material</button>`;
  if(openMat&&draft.mats[openMat]){const id=openMat,m=draft.mats[id],p=`mats.${id}`;
   h+=`<div class="ed"><div class="ch"><h2>Ubah: ${esc(m.n)}</h2>${DEF.M[id]?'':`<button class="btn ghost" data-delmat="${id}">Padam material</button>`}</div>
   <div class="g2">${inp(p+'.n','Nama')}${inp(p+'.sub','Penerangan ringkas')}
   <label class="fld">Rupa lukisan<select data-sp="${p}.rupa">${opt(RUPA,m.rupa)}</select></label>
   <label class="fld">Palet warna<select data-sp="${p}.col">${opt(PAL,m.col)}</select></label></div>
   <label class="ad"><input type="checkbox" data-spb="${p}.banjir" ${m.banjir?'checked':''}><span>Kalis banjir (sesuai kawasan banjir)</span></label>
   <label class="fld">Kelebihan (satu baris satu)<textarea data-spl="${p}.plus" rows="4">${esc((m.plus||[]).join('\n'))}</textarea></label>
   <label class="fld">Spesifikasi (format "Label: nilai", satu baris satu)<textarea data-spd="${p}.det" rows="3">${esc((m.det||[]).map(r=>r.join(': ')).join('\n'))}</textarea></label>
   <div class="g2">${inp(p+'.fit','Sesuai untuk')}${inp(p+'.warn','Amaran (kosongkan kalau tiada)')}${inp(p+'.body','Badan kabinet (kosong = standard)')}</div>
   <div class="g4">${RL.map((l,i)=>`<label class="fld">${l} (1-5)<input type="number" min="0" max="5" data-spn="${p}.r.${i}" value="${esc((m.r||[])[i]??0)}"></label>`).join('')}</div></div>`}
 }
 if(stab==='des'){
  const y=S[dcat].s[dsty]||S[dcat].s[0];
  h+=`<div class="g2"><label class="fld">Kategori<select data-dcat>${CATS.map(c=>`<option value="${c}" ${c===dcat?'selected':''}>${S[c].n}</option>`).join('')}</select></label><label class="fld">Gaya<select data-dsty>${S[dcat].s.map((x,i)=>`<option value="${i}" ${i===dsty?'selected':''}>${esc(x.n)}</option>`).join('')}</select></label></div>
  <label class="fld">Keterangan gaya ${esc(y.n)}<textarea data-sp="styleText.${dcat}/${y.id}" rows="2" placeholder="${esc(y.t0)}">${esc(draft.styleText[`${dcat}/${y.id}`]||'')}</textarea></label>
  ${y.ex.map(e=>{const k=`exText.${dcat}/${y.id}/${e.key}`;const n=(G[`${dcat}/${y.id}/${e.key}`]||[]).length;return `<div class="ed"><div class="ch"><h2>${esc(e.n0)}</h2><button class="btn ghost" data-upex="${dcat}/${y.id}/${e.key}" data-lbl="${esc(e.n)}">+ Gambar (${n})</button></div><div class="g2"><label class="fld">Nama design<input data-sp="${k}.n" value="${esc(getPath(draft,k+'.n')||'')}" placeholder="${esc(e.n0)}"></label><label class="fld">Keterangan<input data-sp="${k}.t" value="${esc(getPath(draft,k+'.t')||'')}" placeholder="${esc(e.t0)}"></label></div></div>`}).join('')}
  <p class="mut">Kosongkan untuk guna teks asal. Folder gambar tak berubah walaupun nama ditukar.</p>`;
 }
 if(stab==='han'){
  h+=`<p class="mut">Senarai handle dalam dropdown. Upload gambar handle sebenar supaya staff dan customer nampak.</p>${draft.handles.map((x,i)=>`<div class="ed hed"><span class="hi big">${hIcon(x,1)}</span><div class="g2">${inp(`handles.${i}.n`,'Nama')}${inp(`handles.${i}.t`,'Keterangan')}<label class="fld">Rupa dalam lukisan<select data-sp="handles.${i}.k">${opt(HK,x.k)}</select></label><label class="fld">Warna dalam lukisan<input type="color" data-sp="handles.${i}.c" value="${esc(x.c||'#3a3530')}"></label></div><div class="acts"><button class="btn ghost" data-uph="${i}">Upload gambar</button><button class="btn ghost" data-delh="${i}">Padam</button></div></div>`).join('')}<button class="btn ghost" data-addh>+ Tambah handle</button>`;
 }
 if(stab==='war'){
  h+=PAL.map(([k,n])=>`<div class="ed"><div class="ch"><h2>Palet ${n}</h2><span class="mut">Dipakai oleh: ${Object.values(draft.mats).filter(m=>m.col===k).map(m=>esc(m.n)).join(', ')||'-'}</span></div>${(draft.warna[k]||[]).map((c,i)=>`<div class="wrow"><input type="color" data-sp="warna.${k}.${i}.c" value="${esc(c.c)}" aria-label="Warna"><input data-sp="warna.${k}.${i}.n" value="${esc(c.n)}" aria-label="Nama warna"><label class="ad sm"><input type="checkbox" data-spb="warna.${k}.${i}.w" ${c.w?'checked':''}><span>Corak kayu</span></label><button class="btn ghost" data-delw="${k}|${i}" aria-label="Padam warna">✕</button></div>`).join('')}<button class="btn ghost" data-addw="${k}">+ Tambah warna</button></div>`).join('');
 }
 if(stab==='add'){
  h+=draft.addons.map((a,i)=>`<div class="ed"><div class="g2">${inp(`addons.${i}.n`,'Nama item')}<div class="fld">Kategori<div class="chips">${CATS.map(c=>`<label class="ad sm"><input type="checkbox" data-afor="${i}|${c}" ${(a.for||[]).includes(c)?'checked':''}><span>${S[c].k}</span></label>`).join('')}</div></div></div><div class="acts"><label class="ad sm"><input type="checkbox" data-spb="addons.${i}.note" ${a.note?'checked':''}><span>Ada ruang nota</span></label><button class="btn ghost" data-dela="${i}">Padam</button></div></div>`).join('')+`<button class="btn ghost" data-adda>+ Tambah item</button>`;
 }
 if(stab==='co')h+=`<div class="g2">${inp('company.nama','Nama syarikat')}${inp('company.tel','No telefon syarikat')}${inp('company.alamat','Alamat showroom')}${inp('company.kilang','Alamat kilang')}</div><p class="mut">Keluar dalam brochure.</p>`;
 if(stab==='con')h+=`<p class="mut">Bahagian ni disimpan dalam telefon ni sahaja.</p><div class="g2">${inp('local.sales.n','Nama sales (dalam brochure)')}${inp('local.sales.p','No telefon sales','01x-xxx xxxx')}</div>
  <div class="g2">${inp('local.api','URL sambungan Google (Web App)','https://script.google.com/macros/s/.../exec')}${inp('local.pin','PIN pasukan','','password')}</div>
  <div class="acts"><button class="btn ghost" data-test>Uji sambungan</button><button class="btn ghost" data-regal>Muat semula gambar</button></div><p class="mut" id="conmsg"></p>`;
 $('setbody').innerHTML=h;
}
async function saveSet(){
 LOCAL=draft.local;ls.set('myr-local',LOCAL);
 const shared={v:1,mats:draft.mats,avail:draft.avail,warna:draft.warna,handles:draft.handles,addons:draft.addons,company:draft.company,styleText:draft.styleText,exText:draft.exText};
 for(const c of CATS)if(!shared.avail[c].length){toast(`Sekurang-kurangnya satu material untuk ${S[c].n}.`,3500);return}
 SET=shared;ls.set('myr-set',SET);apply();render();
 if(API()&&LOCAL.pin){$('setsave').disabled=true;try{await post('saveSettings',{settings:shared});toast('Disimpan untuk semua staff.')}catch(er){toast('Disimpan dalam telefon ni. '+er.message,4500)}$('setsave').disabled=false}
 else toast(API()?'Disimpan dalam telefon ni. Masukkan PIN untuk kongsi dengan staff.':'Disimpan dalam telefon ni.',3500);
 closeSheets();
}
$('setbody').addEventListener('input',ev=>{const t=ev.target,d=t.dataset;
 if(d.sp)setPath(draft,d.sp,t.value);
 if(d.spn)setPath(draft,d.spn,Math.max(0,Math.min(5,+t.value||0)));
 if(d.spl)setPath(draft,d.spl,t.value.split('\n').map(s=>s.trim()).filter(Boolean));
 if(d.spd)setPath(draft,d.spd,t.value.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const i=s.indexOf(':');return i>0?[s.slice(0,i).trim(),s.slice(i+1).trim()]:[s,'']}));
});
$('setbody').addEventListener('change',ev=>{const t=ev.target,d=t.dataset;
 if(d.spb!==undefined){setPath(draft,d.spb,t.checked?1:0);return}
 if(d.av){const[c,id]=d.av.split('|');const a=draft.avail[c];if(t.checked){if(!a.includes(id))a.push(id)}else draft.avail[c]=a.filter(x=>x!==id);return}
 if(d.afor){const[i,c]=d.afor.split('|');const a=draft.addons[+i];a.for=a.for||[];if(t.checked){if(!a.for.includes(c))a.for.push(c)}else a.for=a.for.filter(x=>x!==c);return}
 if(d.dcat!==undefined){dcat=t.value;dsty=0;setRender();return}
 if(d.dsty!==undefined){dsty=+t.value;setRender();return}
 if(d.sp&&t.tagName==='SELECT'){setPath(draft,d.sp,t.value);if(stab==='mat')setRender()}
});
$('setbody').addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.om){openMat=openMat===d.om?'':d.om;setRender();return}
 if(d.addmat!==undefined){const id='m'+Date.now().toString(36);draft.mats[id]={n:'Material baru',sub:'',rupa:'flat',col:'lam',r:[3,3,3,3],plus:[],det:[],fit:'',warn:''};CATS.forEach(c=>draft.avail[c].push(id));openMat=id;setRender();return}
 if(d.delmat){delete draft.mats[d.delmat];CATS.forEach(c=>{draft.avail[c]=draft.avail[c].filter(x=>x!==d.delmat)});openMat='';setRender();return}
 if(d.addh!==undefined){draft.handles.push({id:'h'+Date.now().toString(36),n:'Handle baru',t:'',k:'bar',c:'#1e1e1e'});setRender();return}
 if(d.delh!==undefined){draft.handles.splice(+d.delh,1);setRender();return}
 if(d.uph!==undefined){const h=draft.handles[+d.uph];pickUpload(`handle/${h.id}`,h.n,id=>{h.img=id;setRender()});return}
 if(d.upex){pickUpload(d.upex,d.lbl);return}
 if(d.addw){(draft.warna[d.addw]=draft.warna[d.addw]||[]).push({n:'Warna baru',c:'#cccccc'});setRender();return}
 if(d.delw){const[k,i]=d.delw.split('|');draft.warna[k].splice(+i,1);setRender();return}
 if(d.adda!==undefined){draft.addons.push({id:'a'+Date.now().toString(36),n:'Item baru',for:[...CATS]});setRender();return}
 if(d.dela!==undefined){draft.addons.splice(+d.dela,1);setRender();return}
 if(d.test!==undefined){const L0=LOCAL;LOCAL=draft.local;const msg=$('conmsg');msg.textContent='Menguji…';try{if(!API())throw new Error('URL kosong.');const r=await fetch(API()+'?action=ping');const j=await r.json();if(!j.ok)throw new Error('Tiada jawapan');if(LOCAL.pin){await post('check',{});msg.textContent='Sambungan OK, PIN betul.'}else msg.textContent='Sambungan OK. Masukkan PIN untuk simpan dan upload.'}catch(er){msg.textContent='Gagal: '+er.message}LOCAL=L0;return}
 if(d.regal!==undefined){await loadGallery(true);toast('Senarai gambar dikemas kini.');return}
});
$('settabs').addEventListener('click',ev=>{const b=ev.target.closest('[data-stab]');if(b){stab=b.dataset.stab;setRender()}});
$('setsave').addEventListener('click',saveSet);

/* ---------- events utama ---------- */
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b||b.closest('.gal')||b.closest('#setdlg .setbody')||b.closest('#settabs'))return;const d=b.dataset;
 if(b.hasAttribute('data-close')){closeSheets();return}
 if(d.cat){st.cat=d.cat;st.s=0;st.e=0;st.mat=null;st.adds.clear();st.dd=false;render();window.scrollTo({top:0});return}
 if(d.s!==undefined){st.s=+d.s;st.e=0;st.mat=null;st.dd=false;render();return}
 if(d.e!==undefined){st.e=+d.e;render();return}
 if(d.m){if((M[d.m]||{}).col!==(M[st.mat]||{}).col)st.col=-1;st.mat=d.m;render();return}
 if(d.c!==undefined){st.col=+d.c;render();return}
 if(b.hasAttribute('data-dd')){st.dd=!st.dd;render();return}
 if(d.h){st.hids=st.hids.includes(d.h)?st.hids.filter(x=>x!==d.h):[...st.hids,d.h];render();return}
 if(d.p){st.prof=d.p;render();return}
 if(b.hasAttribute('data-gal')){const{y,e}=cur(),p=phEx(st.cat,y,e);if(p.length)openGal(p,e.n,0,pathEx(st.cat,y,e));else toast(API()?'Belum ada gambar. Tekan + untuk upload.':'Belum ada gambar. Sambung Google dalam Settings untuk upload.',3500);return}
 if(b.hasAttribute('data-up')){const{y,e}=cur();pickUpload(pathEx(st.cat,y,e),e.n);return}
 if(b.hasAttribute('data-bro')){openBro();return}
 if(b.id==='bdl'){downloadBro();return}
 if(b.id==='bpr'){try{if(window.MYRAndroid)window.MYRAndroid.print('Brochure MYR');else window.print()}catch(er){}$('bmsg').textContent='Pilih "Save as PDF" untuk simpan PDF.';return}
 if(b.id==='set'){openSet();return}
});
document.addEventListener('change',ev=>{const t=ev.target;if(t.closest('#setdlg'))return;
 if(t.dataset&&t.dataset.a){t.checked?st.adds.add(t.dataset.a):st.adds.delete(t.dataset.a);render()}
 if(t.id==='pon'){st.priceOn=t.checked;render()}});
document.addEventListener('input',ev=>{const t=ev.target;if(t.closest('#setdlg'))return;const v=t.value;
 if(t.id==='cust')st.cust=v;if(t.id==='size')st.size=v;if(t.id==='note')st.note=v;if(t.id==='price')st.price=v;if(t.id==='pnote')st.priceNote=v});
$('flood').addEventListener('change',ev=>{st.flood=ev.target.checked;const{ms}=cur();if(st.flood&&!M[st.mat].banjir){const f=ms.find(k=>M[k].banjir);if(f){st.mat=f;st.col=-1}}render()});
$('brodlg').addEventListener('click',ev=>{if(ev.target.id==='brodlg')closeSheets()});

/* ---------- Mod paparan showroom: karusel 3D + flip ---------- */
const SH={cat:'dapur',cards:[],n:0,step:0,R:0,w:0,h:0,ang:0,vel:0,auto:true,anim:null,idle:true,center:-1,drag:null,mode:'show',pushed:false,idleT:0,cfgT:0,lock:null};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function sizeRing(){
 const W=innerWidth,H=innerHeight;
 SH.w=Math.round(W<700?Math.min(W*.8,380):Math.min(W*.24,Math.max(300,(H*.42)*1.3),560));SH.h=Math.round(SH.w*.78);
 SH.step=360/Math.max(SH.n,1);SH.R=Math.max(SH.w*.75,(SH.w/2)/Math.tan(Math.PI/Math.max(SH.n,3))*1.06);
 const sc=$('show');sc.style.setProperty('--w',SH.w+'px');sc.style.setProperty('--h',SH.h+'px');sc.style.setProperty('--per',Math.round(SH.R*1.25+700)+'px');
 SH.cards.forEach((c,i)=>{c.el.style.transform=`rotateY(${i*SH.step}deg) translateZ(${SH.R}px)`});
}
function cardFace(c,u){const ph=phEx(SH.cat,c.y,c.e);return ph.length?`<img src="${esc(img(ph[0].id,1000))}" alt="" draggable="false">`:art(c.e,matsFor(SH.cat,c.y,c.e)[0],c.e.prof||c.y.prof,u).replace('xMidYMid meet','xMidYMid slice')}
function buildRing(keep){
 const C=S[SH.cat];SH.cards=[];
 C.s.forEach((y,si)=>y.ex.forEach((e,ei)=>SH.cards.push({y,e,si,ei})));
 SH.n=SH.cards.length;
 $('ring').innerHTML=SH.cards.map((c,i)=>`<div class="cc" data-ci="${i}" role="button" aria-label="${esc(c.e.n)}, ${esc(c.y.n)}"><div class="ci">${cardFace(c,'K'+i)}</div><div class="clab"><i>${esc(c.y.n[0])}</i><span><b>${esc(c.e.n)}</b><small>${esc(c.y.n)}</small></span></div></div>`).join('');
 SH.cards.forEach((c,i)=>{c.el=$('ring').children[i]});
 if(!keep)SH.ang=0;sizeRing();
 $('scats').innerHTML=CATS.map(k=>`<button aria-pressed="${k===SH.cat}" data-scat="${k}">${S[k].n}</button>`).join('');
 $('sh1').textContent='Koleksi '+C.n.toLowerCase();
 $('sh2').textContent=`${SH.n} rekaan · ${C.s.length} gaya · ${COMPANY.nama}`;
 SH.center=-1;paint();
}
const norm=a=>((a%360)+540)%360-180;
function paint(){
 $('ring').style.transform=`translateZ(${-SH.R}px) rotateX(-3deg) rotateY(${-SH.ang}deg)`;
 let best=0,bd=999;
 SH.cards.forEach((c,i)=>{const r=Math.abs(norm(i*SH.step-SH.ang));if(r<bd){bd=r;best=i}const o=r>100?0:Math.max(0,Math.min(1,1.2-r/70));c.el.style.opacity=o.toFixed(3);c.el.style.visibility=o<.02?'hidden':'visible'});
 if(best!==SH.center){if(SH.cards[SH.center])SH.cards[SH.center].el.classList.remove('on');SH.center=best;const c=SH.cards[best];if(c){c.el.classList.add('on');$('snm').textContent=c.e.n;$('sns').textContent=`${c.y.n} · ${c.e.t}`;
  for(const b of $('sstyles').children)b.setAttribute('aria-pressed',+b.dataset.ss===c.si)}}
}
function styleChips(){$('sstyles').innerHTML=S[SH.cat].s.map((y,i)=>`<button data-ss="${i}" aria-pressed="false">${esc(y.n)}</button>`).join('');SH.center=-1;paint()}
let last=0;
function tick(t){
 const dt=Math.min(.05,(t-(last||t))/1000);last=t;
 if(SH.mode==='show'){
  if(SH.anim){const a=SH.anim,k=Math.min(1,(t-a.t0)/a.d),ease=1-Math.pow(1-k,4);SH.ang=a.from+(a.to-a.from)*ease;if(k>=1){SH.anim=null;if(a.done)a.done()}}
  else if(!SH.drag){
   if(Math.abs(SH.vel)>.5){SH.ang+=SH.vel*dt;SH.vel*=Math.pow(.04,dt);if(Math.abs(SH.vel)<=.5){SH.vel=0;snap()}}
   else if(SH.auto&&!reduce)SH.ang+=7*dt;
  }
  paint();
  if(!SH.idle&&Date.now()-SH.idleT>15000)sleepShow();
 }else if(SH.mode==='cfg'&&Date.now()-SH.cfgT>180000&&$('setdlg').hidden&&$('brodlg').hidden)backToShow();
 requestAnimationFrame(tick);
}
function spinTo(i,extra){
 const target=i*SH.step;let d=norm(target-SH.ang);if(extra&&Math.abs(d)<90)d+=d>=0?360:-360;
 SH.vel=0;SH.anim={from:SH.ang,to:SH.ang+d,t0:performance.now(),d:reduce?1:Math.min(1700,600+Math.abs(d)*3.2)};
}
function snap(){spinTo(Math.round(SH.ang/SH.step),false)}
function wake(){SH.idleT=Date.now();if(SH.idle){SH.idle=false;SH.auto=false;$('show').classList.remove('idle');snap();return true}return false}
function sleepShow(){SH.idle=true;SH.auto=true;$('show').classList.add('idle')}
async function keepAwake(){try{if('wakeLock' in navigator&&!SH.lock){SH.lock=await navigator.wakeLock.request('screen');SH.lock.addEventListener('release',()=>{SH.lock=null})}}catch(er){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')keepAwake()});

/* buka kad: flip jadi configurator */
function openCard(i){
 const c=SH.cards[i];if(!c)return;
 st.cat=SH.cat;st.s=c.si;st.e=c.ei;st.mat=null;st.adds.clear();st.dd=false;render();
 const r=c.el.getBoundingClientRect(),f=$('flip');
 $('ff').innerHTML=cardFace(c,'F');
 Object.assign(f.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
 f.classList.remove('open');f.hidden=false;c.el.style.visibility='hidden';
 SH.mode='flip';document.body.className='mode-flip';
 f.getBoundingClientRect();
 requestAnimationFrame(()=>{f.classList.add('open');Object.assign(f.style,{left:'0px',top:'0px',width:innerWidth+'px',height:innerHeight+'px'})});
 setTimeout(()=>{SH.mode='cfg';SH.cfgT=Date.now();document.body.className='mode-cfg';f.hidden=true;window.scrollTo(0,0);try{history.pushState({cfg:1},'');SH.pushed=true}catch(er){SH.pushed=false}$('kol').focus()},reduce?60:820);
}
function backToShow(fromPop){
 if(SH.mode!=='cfg')return;
 if(!fromPop&&SH.pushed){SH.pushed=false;try{history.back();return}catch(er){}}
 SH.pushed=false;closeSheets();
 if(SH.cat!==st.cat){SH.cat=st.cat;buildRing(false);styleChips()}
 let i=SH.cards.findIndex(c=>c.si===st.s&&c.ei===st.e);if(i<0)i=0;
 SH.ang=i*SH.step;SH.anim=null;SH.vel=0;
 const f=$('flip');$('ff').innerHTML=cardFace(SH.cards[i],'F');
 Object.assign(f.style,{left:'0px',top:'0px',width:innerWidth+'px',height:innerHeight+'px'});f.classList.add('open');f.hidden=false;
 SH.mode='flip';document.body.className='mode-flip';paint();
 const el=SH.cards[i].el;el.style.visibility='hidden';
 requestAnimationFrame(()=>{const r=el.getBoundingClientRect();requestAnimationFrame(()=>{f.classList.remove('open');Object.assign(f.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})})});
 setTimeout(()=>{f.hidden=true;el.style.visibility='visible';SH.mode='show';document.body.className='mode-show';SH.idleT=Date.now();SH.idle=false;SH.auto=false;$('show').classList.remove('idle');$('show').focus();paint()},reduce?60:840);
}

/* sentuhan dan seret */
const sc=$('show');
sc.addEventListener('pointerdown',ev=>{if(SH.mode!=='show'||ev.target.closest('button'))return;SH.drag={x:ev.clientX,a:SH.ang,t:performance.now(),lx:ev.clientX,lt:performance.now(),v:0,moved:false};SH.anim=null;SH.vel=0});
addEventListener('pointermove',ev=>{const d=SH.drag;if(!d)return;const dx=ev.clientX-d.x;if(Math.abs(dx)>8)d.moved=true;SH.ang=d.a-dx*(180/(Math.PI*SH.R))*1.4;const now=performance.now(),dt=(now-d.lt)/1000;if(dt>0){d.v=-(ev.clientX-d.lx)*(180/(Math.PI*SH.R))*1.4/dt;d.lx=ev.clientX;d.lt=now}});
addEventListener('pointerup',ev=>{const d=SH.drag;if(!d)return;SH.drag=null;
 if(d.moved){wake();SH.idleT=Date.now();SH.vel=Math.max(-400,Math.min(400,d.v));if(Math.abs(SH.vel)<=.5)snap();return}
 if(wake())return;SH.idleT=Date.now();
 const card=ev.target.closest&&ev.target.closest('.cc');
 if(card){const i=+card.dataset.ci;if(i===SH.center&&!SH.anim)openCard(i);else spinTo(i,false)}
});
addEventListener('pointercancel',()=>{if(SH.drag){SH.drag=null;snap()}});
sc.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;SH.idleT=Date.now();
 if(b.dataset.scat){wake();SH.cat=b.dataset.scat;buildRing(false);styleChips();spinTo(0,true);return}
 if(b.dataset.ss!==undefined){wake();const si=+b.dataset.ss;const i=SH.cards.findIndex(c=>c.si===si);if(i>=0)spinTo(i,true);return}
 if(b.id==='sfs'){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(er){}return}
});
/* remote TV / papan kekunci */
addEventListener('keydown',ev=>{
 if(SH.mode==='cfg'){SH.cfgT=Date.now();return}
 if(SH.mode!=='show')return;
 const k=ev.key;
 if(ev.target.closest&&ev.target.closest('.sstyles,.scats')&&(k==='Enter'||k===' '))return;
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' '].includes(k)){ev.preventDefault();SH.idleT=Date.now();if(wake()&&k!=='ArrowLeft'&&k!=='ArrowRight')return;
  if(k==='ArrowLeft')spinTo(SH.center-1<0?SH.n-1:SH.center-1,false);
  if(k==='ArrowRight')spinTo((SH.center+1)%SH.n,false);
  if(k==='ArrowUp'||k==='ArrowDown'){const C=S[SH.cat].s,cs=SH.cards[SH.center].si,ns=(cs+(k==='ArrowDown'?1:-1)+C.length)%C.length;const i=SH.cards.findIndex(c=>c.si===ns);spinTo(i,true)}
  if((k==='Enter'||k===' ')&&!SH.anim)openCard(SH.center);
 }
});
addEventListener('pointerdown',()=>{if(SH.mode==='cfg')SH.cfgT=Date.now()},true);
addEventListener('resize',()=>{sizeRing();paint()});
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
setInterval(async()=>{if(!VER||SH.mode!=='show'||!SH.idle)return;const v=await getVer();if(v&&v!==VER)location.reload()},20*60*1000);

document.addEventListener('error',ev=>{const t=ev.target;if(t&&t.tagName==='IMG')t.style.visibility='hidden'},true);
if(window.MYRAndroid){const f=$('sfs');if(f)f.hidden=true}
load();render();
SH.cat=st.cat;buildRing(false);styleChips();$('show').classList.add('idle');$('show').focus();keepAwake();requestAnimationFrame(tick);
pull();
if('serviceWorker' in navigator)try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(er){}
})();
