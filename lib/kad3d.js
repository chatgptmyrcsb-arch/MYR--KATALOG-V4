/* Kad besar karusel (dibuka dari lib/baru.js): tab Gambar | Anatomi | 3D dalam kad yang sama.
   Material boleh ditukar terus dalam Anatomi dan 3D. TV: semua guna D-pad, OK = besarkan untuk pusing, zum dan gerak.
   Yang tak nampak berhenti: masuk Anatomi = video berhenti, masuk 3D = Anatomi diam, keluar 3D = enjin 3D berhenti.
   3D guna enjin yang sama dengan skrin Material (lib/mat3d.js) dan hanya melukis bila ada pergerakan. */
(()=>{
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* pilihan profil dan warna diingat bagi setiap material selagi app terbuka */
const PILIH={};let O=null,L=[],mi=0,tab='g',row=0,hi=-1,zum=false,kunciBd='';
let raf=0,open=0,openT=0,zm=1.3,last=0,need=0,t0=0,siap=false,tok=0;
const U={y:0,p:0,z:1,yT:0,pT:0,zT:1},Z={s:2,x:0,y:0};
const $=id=>document.getElementById(id),m_=()=>L[mi],S=()=>PILIH[m_().k]||(PILIH[m_().k]={p:0,c:-1});
const sw=c=>`background:${esc(c[1])}${c[3]?` url('https://drive.google.com/thumbnail?id=${encodeURIComponent(c[3])}&sz=w200') center/cover`:''}`;
const TABS=()=>[...(O.d?[['g','Gambar']]:[]),...(L.length?[['a','Anatomi'],['3','3D']]:[])];
const baris=()=>{const m=m_();return tab==='g'?['tab',...(O.ph.length>1?['ph']:[])]:tab==='a'?['tab','mat',...(m.ly.length?['ly']:[])]:['tab','mat',...(m.pf.length>1?['pf']:[]),...(m.cols.length>1?['cl']:[]),...(m.ly.length?['ly']:[])]};
/* ---------- binaan ----------
   o = {TV,PH,d (design) atau null untuk kad material, ph (gambar + video), media (html jalur gambar), mats, mi, asal (material design ada dalam senarai), nama, sub, ket, projek, qr, qrM(k), img(id,w), pi(), photo(i), naik(t), tutup()} */
function html(o){O=o;L=o.mats;mi=Math.max(0,o.mi);tab=o.d?'g':'a';row=0;hi=-1;zum=false;kunciBd='';open=openT=0;
 return `<div class="ph" data-t="${tab}"><div class="klp kg">${o.media}</div><div class="klp ka"><div class="anat" id="nkan"></div></div><div class="klp k3"><div class="k3s" id="k3s"></div><div class="k3p" id="k3p" aria-hidden="true"></div></div></div>
 <div class="kzh" id="kzh" hidden></div><div class="bd"><div class="kbd fade" id="kbd"></div></div>${o.TV?'':`<button type="button" class="x" data-close aria-label="Tutup"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>`}`}
const chip=(a,i,isi,lab)=>`<button type="button" tabindex="${O.TV?-1:0}" ${a}="${i}"${lab?` aria-label="${esc(lab)}"`:''}>${isi}</button>`;
const graf=m=>m.r&&m.RL?`<div class="nkbars">${m.RL.map((t,j)=>`<div><span>${esc(t)}</span><b role="img" aria-label="${m.r[j]} daripada 5">${[1,2,3,4,5].map(x=>`<i class="${x<=m.r[j]?'f':''}"></i>`).join('')}</b></div>`).join('')}</div>`:'';
const banjir=m=>`<em class="${m.fb?'ok':''}">${m.fb?'Kalis air dan banjir':'Bukan untuk kawasan banjir'}</em>`;
const plus=(m,n)=>`<ul class="pl">${m.plus.slice(0,n).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`;
const SHARE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
function kepala(){const m=m_(),q=O.PH?'':tab==='g'?O.qr:O.qrM(m.k);
 const isi=tab==='g'?`<h2>${esc(O.nama)}</h2><p>${esc(O.sub)}${O.projek?`<br>${esc(O.projek)}`:''}</p>${O.ket?`<p class="kkt">${esc(O.ket)}</p>`:''}`:`<h2>${esc(m.n)}</h2><p>+ ${esc(m.core)} · ${banjir(m)}${O.d?`<br>${O.asal&&mi===O.mi?'Material yang dipakai dalam design ini':O.mn?'Design ini asalnya guna '+esc(O.mn):''}`:''}</p>`;
 return `<div class="khd"><div>${isi}</div>${q?`<figure class="kqr">${q}<figcaption>${tab==='g'?(O.TV?'Ubah warna di phone':'Simpan di phone'):'Baca di phone'}</figcaption></figure>`:''}</div>`}
let simpanCh=null; /* baris material digunakan semula: gambar kecil tak dimuat semula setiap kali tukar */
function badan(){const m=m_(),R=(k,h)=>`<div class="kr" data-r="${k}">${h}</div>`,T=TABS(),b=$('kbd');if(!b)return;
 const lama=b.querySelector('[data-r=mat] .kch');if(lama)simpanCh=lama;
 let h=T.length>1?R('tab',`<div class="ktb" role="tablist" style="grid-template-columns:repeat(${T.length},1fr)">${T.map(([k,n])=>`<button type="button" role="tab" tabindex="${O.TV?-1:0}" data-kt="${k}">${n}</button>`).join('')}</div>`):'';
 h+=kepala()+'<div class="krs">';
 if(tab==='g'){
  if(O.ph.length>1){let v=0,g=0;h+=R('ph',`<p class="klb"><b>Gambar</b><span id="kpn"></span></p><div class="kch">${O.ph.map((x,i)=>chip('data-kg',i,`<img src="${esc(O.img(x.id,160))}" alt="" decoding="async" loading="lazy" draggable="false">${x.v?`Video ${++v}`:`Gambar ${++g}`}`)).join('')}</div>`)}
  if(O.asal)h+=`<div class="kmt"><p class="klb">Material design ini</p><h3>${esc(m.n)}</h3><p class="kmc">+ ${esc(m.core)} · ${banjir(m)}</p>${graf(m)}${plus(m,O.TV?(O.ph.length>1&&(O.ket||O.projek)?2:3):4)}</div>`;
  else if(O.mn)h+=`<div class="kmt"><p class="klb">Material design ini</p><h3>${esc(O.mn)}</h3></div>`}
 else{
  h+=R('mat',`<p class="klb"><b>Material</b><span>${mi+1} / ${L.length}</span></p><div class="kch"></div>`);
  if(tab==='3'){
   if(m.pf.length>1)h+=R('pf',`<p class="klb"><b>Profil pintu</b><i id="k3pn"></i></p><div class="k3b">${m.pf.map((k,i)=>chip('data-kf',i,`<img src="lib/img/prof/${k}-s.webp" alt="" draggable="false">`,m.PROF[k])).join('')}</div>`);
   if(m.cols.length>1)h+=R('cl',`<p class="klb"><b>Contoh warna</b><i id="k3cn"></i></p><div class="k3c">${m.cols.map((c,i)=>chip('data-kc',i,`<i style="${sw(c)}"></i>`,c[0])).join('')}</div>`)}
  if(m.ly.length)h+=R('ly',`<p class="klb"><b>Lapisan</b><i id="kln"></i><span>${m.ly.length} bahagian</span></p><div class="k3n">${m.ly.map((l,i)=>chip('data-kl',i,i+1,l[0])).join('')}</div><p class="klt" id="k3t" aria-live="polite"></p>`);
  if(tab==='a')h+=graf(m)+plus(m,O.TV?2:9)}
 h+='</div>';
 if(O.TV)h+='<p class="kkh" id="kkh"></p>';
 else h+=`<div class="acts">${tab==='g'?`<button type="button" class="btn p" data-a="ubah">Ubah warna & material</button>${L.length?'<button type="button" class="btn g" data-kt="a">Anatomi</button>':''}<button type="button" class="btn g ic" data-a="share" aria-label="Kongsi design kepada customer">${SHARE}</button>`:
  `${tab==='a'?'<button type="button" class="btn p" data-kt="3">Buka 3D</button>':'<button type="button" class="btn p" data-ka="rp" id="k3o"></button>'}<button type="button" class="btn g ic" data-a="mshare" aria-label="Kongsi keterangan material">${SHARE}</button>`}</div>`;
 b.innerHTML=h;
 const c=b.querySelector('[data-r=mat] .kch');if(c){if(simpanCh)c.replaceWith(simpanCh);else c.innerHTML=L.map((x,i)=>chip('data-km',i,(x.img?`<img src="${esc(x.img)}" alt="" decoding="async" draggable="false">`:'')+esc(x.n))).join('')}
 b.scrollTop=0;const rs=b.querySelector('.krs');if(rs)rs.scrollTop=0}
function anat(){const a=$('nkan'),m=m_();if(!a||!m||tab!=='a')return;if(a.dataset.k!==m.k){a.dataset.k=m.k;
  a.innerHTML=m.img?`<img src="${esc(m.img)}" alt="Pecahan lapisan ${esc(m.n)}" draggable="false">${m.pins.map((p,j)=>`<button type="button" class="pin" data-kl="${j}" tabindex="-1" style="left:${p[0]*100}%;top:${p[1]*100}%" aria-label="${esc(m.ly[j]&&m.ly[j][0])}">${j+1}</button>`).join('')}`:O.sw(m)}
 anatSaiz()}
/* gambar anatomi 3:4 muat penuh; nombor duduk tepat atas gambar */
function anatSaiz(){const a=$('nkan');if(!a)return;const p=a.parentElement,h=Math.min(p.clientHeight,p.clientWidth*4/3);a.style.height=h+'px';a.style.width=h*3/4+'px'}
const PAPAR={tab:'Tukar tab',mat:'Tukar material',ph:'Tukar gambar',pf:'Tukar profil',cl:'Tukar warna',ly:'Tukar lapisan'},K=(a,b)=>`<span><kbd>${a}</kbd>${b}</span>`;
/* tanda pilihan sahaja: tak bina semula kad, jadi ringan di TV */
function tanda(){const b=$('kbd');if(!b||!O)return;const k=tab+'|'+mi;if(k!==kunciBd){kunciBd=k;badan()}
 const P=b.closest('.nkp'),m=m_(),R=baris();row=Math.max(0,Math.min(R.length-1,row));const r=R[row];
 b.querySelectorAll('.kr').forEach(e=>e.classList.toggle('on',O.TV&&e.dataset.r===r));
 b.querySelectorAll('.ktb button').forEach(e=>e.setAttribute('aria-selected',e.dataset.kt===tab));
 const t=(a,v)=>b.querySelectorAll(`[${a}]`).forEach(e=>e.setAttribute('aria-pressed',+e.getAttribute(a)===v));
 const isi=(id,x)=>{const e=$(id);if(e&&e.textContent!==x)e.textContent=x};
 P.classList.toggle('lhi',tab==='a'&&hi>=0);
 if(tab==='g'){t('data-kg',O.pi());isi('kpn',`${O.pi()+1} / ${O.ph.length}`)}
 else{const s=S(),l=m.ly[hi];t('data-km',mi);t('data-kf',s.p);t('data-kc',s.c);t('data-kl',hi);
  isi('k3pn',m.PROF[m.pf[s.p]]||'');isi('k3cn',s.c>=0&&m.cols[s.c]?m.cols[s.c][0]:'Asal');isi('kln',l?l[0]:'');isi('k3t',l?l[1]||'':'Pilih nombor untuk tengok satu lapisan.');isi('k3o',openT?'Rapatkan':'Pecahkan lapisan');
  P.querySelectorAll('.pin').forEach((e,i)=>e.classList.toggle('on',i===hi));[...$('k3p').children].forEach((e,i)=>e.classList.toggle('on',i===hi))}
 b.querySelectorAll('.kch,.k3c,.k3b').forEach(c=>{const e=c.querySelector('[aria-pressed=true]');if(!e||c.scrollWidth<=c.clientWidth+2)return;const x=Math.max(0,e.offsetLeft-c.offsetLeft-(c.clientWidth-e.offsetWidth)/2);if(Math.abs(x-c.scrollLeft)>4)c.scrollLeft=x});
 if(O.TV){const e=$('kkh');if(e)e.innerHTML=K('◀ ▶',PAPAR[r])+(R.length>1?K('▲ ▼','Baris'):'')+(L.length?K('OK',tab==='g'?'Anatomi':tab==='3'?'Pusing dan zum':r==='tab'?'Buka 3D':'Zum gambar'):'')+K('Back',tab==='g'||(tab==='a'&&!O.d)?'Tutup':'Balik')}
 zui()}
/* selepas html masuk ke dalam panel */
function mula(){simpanCh=null;tanda();anat();langkah()}
function langkah(){const n=$('nk');if(n)n.dataset.langkah=O?(tab+(zum?'z':'')):''}
function tukar(t){if(!O||t===tab||!TABS().some(x=>x[0]===t))return;if(zum)besar(false);const r=baris()[row],dari=tab;tab=t;hi=-1;const j=baris().indexOf(r);row=j<0?0:j;
 const p=$('nkan').closest('.ph');p.dataset.t=t;O.naik(t);O.media_(t==='g');
 if(dari==='3')stop();tanda();anat();langkah();if(t==='3')start()}
function material(i){const n=L.length;if(!n)return;i=(i+n)%n;if(i===mi)return;mi=i;hi=-1;if(zum)besar(false);tanda();anat();if(tab==='3'&&siap){bina();buka3()}}
/* satu langkah balik. false = dah di tab pertama */
function balik(){if(zum){besar(false);return true}if(tab==='3'){tukar('a');return true}if(tab==='a'&&O.d){tukar('g');return true}return false}
/* ---------- enjin ---------- */
const skrip=src=>new Promise((ok,x)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();x(Error('net'))};document.head.appendChild(s)});
let janji=null;
function muat(on){if(window.THREE&&window.MYR3D)return Promise.resolve();
 if(!janji)janji=(window.THREE?Promise.resolve():MYRMuat.ambil('lib/three.min.js',{size:608081,on:(d,s)=>janji.on&&janji.on(d,s)}).then(()=>skrip('lib/three.min.js'))).then(()=>window.MYR3D||skrip('lib/mat3d.js')).finally(()=>{janji=null});
 janji.on=on;return janji}
async function start(){const me=++tok,h=$('k3s');if(!h)return;siap=false;tanda();const L=MYRMuat.besar(h,'Memuatkan model 3D');
 try{await muat((d,s)=>L.p(d,s))}catch(er){if(me===tok)L.gagal(()=>{L.siap();start()});return}
 if(me!==tok||!h.isConnected){L.siap();return}
 L.siap();if(!MYR3D.mount(h)){h.innerHTML=`<p class="k3x">Peranti ini tidak menyokong 3D.<br>Anatomi masih boleh dibuka.</p>`;$('k3p').hidden=true;return}$('k3p').hidden=false;
 MYR3D.ondirty=()=>kick(1200);MYR3D.onrestore=()=>{bina();kick(1200)};
 MYR3D.ondead=()=>{MYR3D.kill();siap=false;cancelAnimationFrame(raf);raf=0;const e=$('k3s');if(e)MYRMuat.besar(e,'Model 3D').gagal(()=>{e.innerHTML='';start()})};
 Object.assign(U,{y:0,p:0,z:1,yT:0,pT:0,zT:1});siap=true;t0=performance.now();open=0;zm=1.3;openT=0;saiz();bina();seret($('k3s').parentElement);
 kick(400);clearTimeout(bt);bt=setTimeout(()=>{if(me===tok){openT=1;tanda();kick(400)}},reduce?0:420)}
function saiz(){const h=$('k3s');if(!siap||!h)return;MYR3D.size(h.clientWidth,h.clientHeight,0);kick(200)}
function warna(kali1){const c=m_().cols[S().c];if(c)MYR3D.setColor(c[1],!!c[2],!!kali1,c[3]?[`https://lh3.googleusercontent.com/d/${encodeURIComponent(c[3])}=w512`,`https://drive.google.com/thumbnail?id=${encodeURIComponent(c[3])}&sz=w512`]:'')}
function bina(){const m=m_();MYR3D.show(m.k,m.pf[S().p]);MYR3D.reset();warna(true);$('k3p').innerHTML=m.ly.map((_,i)=>`<i>${i+1}</i>`).join('')}
function kick(ms){need=Math.max(need,performance.now()+(ms||300));if(!raf&&siap){last=0;raf=requestAnimationFrame(frame)}}
function frame(now){raf=0;if(!siap||!$('k3s'))return;const f=Math.min(4,last?(now-last)/16.7:1),k=x=>reduce?1:1-Math.pow(1-x,f);last=now;
 open+=(openT-open)*k(.075);zm+=((openT?.9:1.3)-zm)*k(.075);U.y+=(U.yT-U.y)*k(.2);U.p+=(U.pT-U.p)*k(.2);U.z+=(U.zT-U.z)*k(.2);
 MYR3D.view({yaw:U.y,pitch:U.p,ctr:0});MYR3D.tick((now-t0)/1000,open,hi,reduce,zm*U.z);
 /* nombor lapisan ikut model bila berpecah */
 {const A=MYR3D.anchors(),X=$('k3p');X.style.opacity=open>.75?1:0;if(open>.7)[...X.children].forEach((e,i)=>{const a=A[i];e.hidden=!a;if(a)e.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px) translate(-50%,-50%)`})}
 const gerak=Math.abs(openT-open)>.0015||Math.abs((openT?.9:1.3)-zm)>.002||Math.abs(U.yT-U.y)+Math.abs(U.pT-U.p)+Math.abs(U.zT-U.z)>.002;
 if(gerak||now<need)raf=requestAnimationFrame(frame)}
/* seret = pusing, cubit / roda = zum, ketik dua kali = asal */
function seret(h){if(h._k3)return;h._k3=1;const P=new Map();let g=null,lt=0;const d=()=>{const v=[...P.values()];return Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y)||1};
 h.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});try{h.setPointerCapture(e.pointerId)}catch(er){}
  if(P.size===2)g={d:d(),z:U.zT};else{if(e.timeStamp-lt<320){U.yT=U.pT=0;U.zT=1;kick()}lt=e.timeStamp;g={x:e.clientX,y:e.clientY,a:U.yT,b:U.pT}}});
 h.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)||!g)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(P.size>=2&&g.d)U.zT=Math.max(.7,Math.min(3,g.z*d()/g.d));else if(!g.d){U.yT=g.a+(e.clientX-g.x)*.009;U.pT=Math.max(-.6,Math.min(.75,g.b+(e.clientY-g.y)*.006))}kick()});
 ['pointerup','pointercancel'].forEach(ev=>h.addEventListener(ev,e=>{P.delete(e.pointerId);const v=[...P.values()][0];g=v?{x:v.x,y:v.y,a:U.yT,b:U.pT}:null}));
 h.addEventListener('wheel',e=>{e.preventDefault();U.zT=Math.max(.7,Math.min(3,U.zT*Math.exp(-e.deltaY*.0015)));kick()},{passive:false})}
/* ---------- pilihan ---------- */
let bt=0;
function buka3(){hi=-1;open=openT=0;zm=1.3;tanda();kick(900);const me=tok;clearTimeout(bt);bt=setTimeout(()=>{if(me===tok&&siap){openT=1;tanda();kick(400)}},reduce?0:420)}
function lapis(i){hi=i;if(hi>=0)openT=1;tanda();if(tab==='3')kick(400)}
function profil(i){const s=S();if(s.p===i)return;s.p=i;if(siap)bina();buka3()}
function cat(i){S().c=i;hi=-1;openT=0;clearTimeout(bt);if(siap)warna();tanda();kick(1500)}
function rapat(){clearTimeout(bt);openT=openT?0:1;hi=-1;tanda();kick(400)}
/* ---------- TV: paparan besar. D-pad gerak / pusing / zum ---------- */
function besar(on){if(on===zum)return;zum=on;const P=$('kbd').closest('.nkp');P.classList.toggle('kzm',on);$('kzh').hidden=!on;Object.assign(Z,{s:2,x:0,y:0});
 if(tab==='3'){U.zT=1;U.pT=0;if(on)row=baris().indexOf('ly')<0?row:row;else{U.y%=Math.PI*2;U.yT=0}saiz()}anatSaiz();langkah();tanda()}
function zui(){const a=$('nkan');if(!a||!O)return;const p=a.parentElement;
 if(zum&&tab==='a'){const mx=Math.max(0,(a.offsetWidth*Z.s-p.clientWidth)/2),my=Math.max(0,(a.offsetHeight*Z.s-p.clientHeight)/2);Z.x=Math.max(-mx,Math.min(mx,Z.x));Z.y=Math.max(-my,Math.min(my,Z.y));a.style.transform=`translate(${Z.x}px,${Z.y}px) scale(${Z.s})`}else if(a.style.transform)a.style.transform='';
 if(zum)$('kzh').innerHTML=`<b>${esc(m_().n)}</b>`+(tab==='3'?K('◀ ▶','Pusing')+K('▲ ▼',`Zum ${Math.round(U.zT*100)}%`)+K('OK',openT?'Rapat':'Pecah'):K('◀ ▶ ▲ ▼','Gerak gambar')+K('OK',Z.s<3?'Zum lagi':'Zum kurang'))+K('Back','Siap')}
function kunciZum(k,n,v){if(tab==='3'){if(k==='Enter')rapat();else if(n)U.yT+=n*.35;else if(v)U.zT=Math.max(.7,Math.min(2.5,+(U.zT+v*.15).toFixed(2)));else return false;kick()}
 else{const st=innerHeight*.2;if(k==='Enter')Z.s=Z.s<3?3:2;else if(n)Z.x-=n*st;else if(v)Z.y+=v*st;else return false}
 zui();return true}
/* klik dalam kad. true = dah diurus */
function klik(b){const d=b.dataset,ke=k=>{const j=baris().indexOf(k);if(j>=0)row=j};if(!O)return false;
 if(d.kt){row=0;tukar(d.kt);return true}
 if(d.km!==undefined){ke('mat');material(+d.km);return true}
 if(d.kg!==undefined){ke('ph');O.photo(+d.kg);return true}
 if(d.kl!==undefined){ke('ly');lapis(hi===+d.kl?-1:+d.kl);return true}
 if(d.kf!==undefined){ke('pf');profil(+d.kf);return true}
 if(d.kc!==undefined){ke('cl');cat(+d.kc);return true}
 if(d.ka==='rp'){rapat();return true}return false}
/* TV: semua kekunci. Web: ◀ ▶ tukar gambar atau lapisan */
function kunci(k){const n=k==='ArrowRight'?1:k==='ArrowLeft'?-1:0,v=k==='ArrowUp'?1:k==='ArrowDown'?-1:0,m=m_();if(k===' ')k='Enter';
 if(zum)return kunciZum(k,n,v);
 if(!O.TV){if(!n)return false;if(tab==='g'){if(O.ph.length<2)return false;O.photo(O.pi()+n)}else if(m.ly.length)lapis((hi+1+n+m.ly.length+1)%(m.ly.length+1)-1);return true}
 const R=baris(),r=R[row];
 if(k==='Enter'){if(!L.length)return true;if(tab==='g')tukar('a');else if(tab==='a'&&r==='tab')tukar('3');else if(tab==='3'?siap:m.img)besar(true);return true}
 if(v){row=Math.max(0,Math.min(R.length-1,row-v));tanda();return true}
 if(!n)return false;const s=m&&S();
 if(r==='tab'){const T=TABS().map(x=>x[0]);tukar(T[Math.max(0,Math.min(T.length-1,T.indexOf(tab)+n))])}
 else if(r==='mat')material(mi+n);
 else if(r==='ph')O.photo(O.pi()+n);
 else if(r==='pf')profil((s.p+n+m.pf.length)%m.pf.length);
 else if(r==='cl')cat(s.c<0?(n>0?0:m.cols.length-1):(s.c+n+m.cols.length)%m.cols.length);
 else lapis((hi+1+n+m.ly.length+1)%(m.ly.length+1)-1);
 return true}
function stop(){tok++;siap=false;clearTimeout(bt);cancelAnimationFrame(raf);raf=0;if(window.MYR3D)MYR3D.ondirty=null}
function tutup(){stop();O=null;simpanCh=null;zum=false;langkah()}
addEventListener('resize',()=>requestAnimationFrame(()=>{if(O){saiz();anatSaiz();tanda()}}));
window.MYRKad3D={html,mula,tutup,tukar,klik,kunci,tanda,balik,get tab(){return O&&tab},get zum(){return zum},get mat(){return O&&m_()}};
})();
