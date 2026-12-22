/* Karusel baru (cubaan, ?baru=1): kad kaca + morph jadi panel besar.
   Phone, tablet, web dan TV. Guna data app melalui window.MYRApp; tak ubah state karusel lama. */
(()=>{
const A=window.MYRApp;if(!A||!A.NK)return;
const DEV=A.DEV,TVD=DEV==='tv',PH=DEV==='phone',esc=A.esc;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAT=window.MYRMaterial||null;
const ICON={
 dapur:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M12 10v10M9 14v2M15 14v2"/></svg>',
 almari:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M10 11v2M14 11v2"/></svg>',
 tv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="11" rx="2"/><path d="M2 19h20M7 15v4M17 15v4"/></svg>',
 mat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
 vr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><path d="M12 3v18"/></svg>'};
const PIN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const projTx=(e,all)=>[e.lok,e.thn?'Siap '+e.thn:'',...(e.tags||[]).slice(0,all?9:(e.lok||e.thn?0:2))].filter(Boolean).join(' · ');
const EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const CAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13" r="3.5"/></svg>';
const X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const SHARE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
const catName=k=>k==='mat'?'Material':(A.S[k]||{}).n||k;
const catShort=k=>k==='mat'?'Material':PH?catName(k).replace(/^Kabinet\s+/i,'').replace(/^./,c=>c.toUpperCase()):catName(k);

/* ---------- data ---------- */
let bgDone=false,C=A.CATS[0],STY=-1,I=0,items=[],cards=[],from=null,pi=0,zone='deck',dk=0,lastIn=Date.now(),autoT=0;
function designs(c){const hide=TVD?(A.SET.hideTv||{}):{},out=[];
 A.S[c].s.forEach((y,si)=>y.ex.forEach((e,ei)=>{if(!hide[A.pathEx(c,y,e)])out.push({c,y,e,si,ei})}));
 if(!out.length)A.S[c].s.forEach((y,si)=>y.ex.forEach((e,ei)=>out.push({c,y,e,si,ei})));
 return out}
function load(){if(C==='mat'){items=MAT&&MAT.list?MAT.list().map(m=>({mat:1,...m})):[];return}
 items=designs(C).filter(d=>STY<0||d.si===STY);
 for(const d of items){const ph=A.phEx(d.c,d.y,d.e),k=A.matsFor(d.c,d.y,d.e)[0],m=A.M[k]||{},pal=A.palFor(k)||[];
  d.ms=A.matsFor(d.c,d.y,d.e).map(x=>(A.M[x]||{}).n).filter(Boolean);d.ph=ph.filter(x=>!x.v);d.vids=ph.filter(x=>x.v);d.vid=d.vids[0];d.k=k;d.mn=m.n||'';d.sw=pal[0]?A.swStyle(pal[0]):'';d.prof=d.e.prof||d.y.prof}
 /* kad Google Review selepas setiap 3 design (lib/review.js). Phone: tiada */
 if(!PH&&items.length>=3){const o=[];items.forEach((d,j)=>{o.push(d);if((j+1)%3===0)o.push({ad:1})});items=o}}
/* gambar kad: alamat dalam data-src, place() isi src hanya untuk kad dekat tengah (buka lebih laju, TV tak muat turun 20+ gambar serentak) */
const cover=d=>d.ph&&d.ph.length?`<img data-src="${esc(A.img(d.ph[0].id,PH?700:900))}" alt="" decoding="async" draggable="false">`:d.vid?`<img data-src="${esc(A.img(d.vid.id,PH?700:900))}" alt="" decoding="async" draggable="false">`:`<div class="nkart">${A.art(d.e,d.k,d.prof,'NK'+d.si+'-'+d.ei)}</div>`;
const swHtml=m=>`<span class="mxsw"><span class="a ${m.sa}"></span><span class="b ${m.sb}"></span><span class="cut"></span></span>`;
const fbHtml=m=>`<span class="nkfb${m.fb?' ok':''}">${m.fb?'Kalis air dan banjir':'Bukan untuk kawasan banjir'}</span>`;
function cardHtml(d,i){
 if(d.ad)return `<button type="button" class="nkc rvad" data-i="${i}" aria-label="Review MYR Furniture di Google">${window.MYRReview?MYRReview.face():''}</button>`;
 if(d.mat)return `<button type="button" class="nkc mat" data-i="${i}" aria-label="${esc(d.n)}"><div class="im">${d.img?`<img src="${esc(d.img)}" alt="" loading="lazy" draggable="false">`:swHtml(d)}</div><div class="tx"><b>${esc(d.n)}</b><span class="s">+ ${esc(d.core)}</span>${fbHtml(d)}<ul class="pl">${d.plus.slice(0,TVD?1:2).map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div></button>`;
 const n=d.ph.length,v=(d.vids||[]).length;
 return `<button type="button" class="nkc" data-i="${i}" aria-label="${esc(d.e.n)}, ${esc(d.y.n)}"><div class="im">${cover(d)}${n>1||v?`<span class="n">${n>1?`${CAM}${n}`:''}${v?`<span class="vb">▶ Video${v>1?' '+v:''}</span>`:''}</span>`:''}</div><div class="tx"><b>${esc(d.e.n)}</b><span class="s">${esc(d.y.n)}</span>${d.mn?`<span class="nkm"><i class="sw" style="${d.sw}"></i>${esc(d.mn)}</span>`:''}${d.ms.length?`<span class="nkms"><small>Material sesuai</small>${esc(d.ms.join(' · '))}</span>`:''}${projTx(d.e)?`<span class="nkj">${PIN}${esc(projTx(d.e))}</span>`:''}</div></button>`}

/* ---------- binaan skrin ---------- */
const root=document.createElement('section');root.id='nk';root.className='nk'+(TVD?' tv':PH?' ph':'');root.hidden=true;root.setAttribute('aria-label','Koleksi');
root.innerHTML=`<div class="nkbg" id="nkbg"></div><div class="nkhb" id="nkhb"></div>
<header class="nkhd"><div class="nklogo">MYR<i>.</i><span>Furniture</span></div><div class="nkttl"><b id="nkt"></b><span id="nks"></span>${TVD?'<em class="nkhint"><kbd>◀ ▶</kbd>Tukar<kbd>OK</kbd>Buka<kbd>▼</kbd>Kategori</em>':''}</div><div class="nkhr">${TVD?'':'<button type="button" class="nkib" data-inst hidden aria-label="Pasang app"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg></button><button type="button" class="nkib" id="nkset" aria-label="Settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>'}${PH?'':'<div class="nkqr" id="nkqr"></div>'}</div></header>
${PH?'<div class="nkchips" id="nkchips"></div>':''}
<div class="nkdeck" id="nkdeck"></div>
<div class="nkcount" id="nkcount" aria-live="polite"></div>
${PH?'':'<div class="nksty" id="nksty" role="group" aria-label="Gaya"></div>'}${PH?'':'<p class="nkrl nkrls" id="nkrls">Gaya</p><p class="nkrl nkrld" id="nkrld"></p>'}${TVD?'<p class="nkkeys" id="nkkeys"></p>':''}
<nav class="nkdock" id="nkdock" aria-label="Kategori"><span class="cats" id="nkcats"></span></nav>
<div class="nkdet" id="nkdet" aria-hidden="true"><div class="scrim" data-close></div><div class="nkp" id="nkp" role="dialog" aria-modal="true"></div></div>`;
document.body.appendChild(root);
const $=id=>document.getElementById(id);
function chrome(){const cats=[...A.CATS,...(MAT?['mat']:[])];
 $('nkcats').innerHTML=cats.map(k=>`<button type="button" data-c="${k}" aria-current="${k===C}">${PH?ICON[k]||ICON.dapur:''}<span>${esc(catShort(k))}</span></button>`).join('')+(window.MYRKilang&&MYRKilang.tabs?MYRKilang.tabs(PH,ICON.vr):'');
 const sty=C==='mat'?[]:[[-1,'Semua'],...A.S[C].s.map((y,i)=>[i,y.n])];
 const sb=sty.map(([i,n])=>`<button type="button" data-s="${i}" aria-pressed="${i===STY}">${esc(n)}</button>`).join('');
 if(PH)$('nkchips').innerHTML=sb;else{$('nksty').innerHTML=sb;$('nksty').hidden=!sty.length}
 const n=C==='mat'?items.length:designs(C).length;
 $('nkt').textContent=C==='mat'?'Material pintu':(PH?catName(C):'Koleksi '+catName(C).toLowerCase());
 $('nks').textContent=C==='mat'?`${n} material · tekan untuk baca`:`${n} rekaan · ${A.S[C].s.length} gaya`;
 if(!PH){const sn=STY>=0&&A.S[C]&&A.S[C].s[STY]?A.S[C].s[STY].n:'Semua gaya';$('nkrld').textContent=C==='mat'?`Material · ${n} jenis`:`${catName(C)} · ${n} rekaan · ${sn}`;keysUp()}
 qrSync()}
/* QR atas kanan ikut design (atau material) di tengah: customer yang imbas dapat design tu sahaja, bukan semua katalog.
   QR semua katalog disorok dalam Settings → Paparan TV. Dilukis selepas kad berhenti 0.6 saat, dan disimpan. */
const QRC=new Map();let qrT=0;
function qrSync(){if(PH)return;const q=$('nkqr');if(!q)return;const d=items[I];
 const u=!d?'':d.ad?(window.MYRReview?MYRReview.link:''):d.mat?(window.MYRMatLink?MYRMatLink(d.k):''):A.viewUrl(d.c,d.y,d.e);
 if(!u){q.hidden=true;q.dataset.u='';return}q.hidden=false;if(q.dataset.u===u)return;clearTimeout(qrT);
 qrT=setTimeout(()=>{if(!QRC.has(u)){if(QRC.size>80)QRC.clear();QRC.set(u,A.qrSvg(u))}q.dataset.u=u;
  q.innerHTML=`<span>${d.ad?'Imbas untuk tulis<br>ulasan di Google':`Imbas untuk tengok<br>${d.mat?'material':'design'} ni di phone`}</span>${QRC.get(u)}`},q.dataset.u?600:250)}
function build(keepI){load();chrome();
 $('nkdeck').innerHTML=items.map(cardHtml).join('')||`<p class="nkempty">Tiada design untuk gaya ni.</p>`;
 cards=[...$('nkdeck').querySelectorAll('.nkc')];if(!keepI)I=0;I=Math.max(0,Math.min(items.length-1,I));hbBuild();place(true)}
function size(){const dk=$('nkdeck'),W=innerWidth,H=dk.clientHeight;let w;
 const BIG=!PH&&A.TV.theme!=='h'&&A.TV.card==='besar'&&C!=='mat';root.classList.toggle('big',BIG);
 if(PH)w=Math.min(W*.76,340,(H-24)/1.32);else if(BIG)w=Math.min(W*.6,(H-16)/.5,1100)*Math.max(.6,Math.min(1,(+A.TV.cardSz||100)/100));else w=Math.min(W*(TVD?.28:.26),H/1.3,460);
 root.style.setProperty('--cw',Math.round(w)+'px');return w}
function place(first){const w=size(),W=innerWidth,gap=PH?w*.86:Math.max(w*.78,W*.22);
 cards.forEach((c,i)=>{const o=i-I,a=Math.abs(o);
  const t=PH?`translate(-50%,-50%) translateX(${o*gap}px) scale(${1-Math.min(a,2)*.1})`:`translate(-50%,-50%) translateX(${o*gap}px) translateZ(${-Math.min(a,3)*110}px) rotateY(${-Math.sign(o)*Math.min(a,1)*(TVD?22:26)}deg) scale(${1-Math.min(a,2)*.08})`;
  if(a<=3){const im=c.querySelector('.im>img[data-src]');if(im){im.src=im.dataset.src;im.removeAttribute('data-src');
   /* kerangka: kilau lembut sementara gambar dimuat, kemudian gambar pudar masuk */
   if(!(im.complete&&im.naturalWidth)){const bx=im.parentElement;bx.classList.add('ld');im.onload=im.onerror=()=>bx.classList.remove('ld')}}}
  /* kad jauh: jangan dilukis langsung (dulu 20+ lapisan GPU walaupun tak nampak) */
  c.classList.toggle('off',a>3)
  if(first)c.style.transition='none';c.style.transform=t;c.style.opacity=a>2?0:1;c.classList.toggle('far',a===2);c.classList.toggle('side',a>0);c.style.zIndex=20-a;c.tabIndex=a?-1:0;c.setAttribute('aria-hidden',a>1?'true':'false');c.classList.toggle('on',a===0);
  if(first){void c.offsetWidth;c.style.transition=''}});
 {const nd=items.filter(x=>!x.ad).length,cur=items[I];$('nkcount').textContent=!items.length?'':cur&&cur.ad?'Google Review':`${items.slice(0,I+1).filter(x=>!x.ad).length} / ${nd}`}qrSync();
 /* latar kabur: ditetapkan SEKALI dari gambar design pertama, tak ikut setiap kad (ringan di TV) */
 if(!bgDone){const d=items.find(x=>!x.mat&&x.ph&&x.ph[0]);if(d){bgDone=true;bgBlur(A.img(d.ph[0].id,160))}}
 if(zone==='deck'&&!root.hidden&&!from&&cards[I]&&!(document.getElementById('matx')&&!document.getElementById('matx').hidden)&&(TVD||document.activeElement&&root.contains(document.activeElement)))try{cards[I].focus({preventScroll:true})}catch(er){}
 dockFocus();hbShow()}
/* gambar latar dikaburkan SEKALI dalam kanvas kecil dan dibesarkan. Dulu penapis kabur dikira semula setiap kali kad bergerak */
function bgBlur(u){const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),W=c.width=80,H=c.height=Math.max(24,Math.min(160,Math.round(80*innerHeight/innerWidth))),x=c.getContext('2d');
  const k=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k,p=8;
  if('filter' in x)x.filter=`blur(${TVD?1.6:2.6}px) saturate(1.2)`;x.drawImage(im,(W-w)/2-p,(H-h)/2-p*h/w,w+2*p,h+2*p*h/w);$('nkbg').replaceChildren(c)};im.src=u}
function go(n){if(!items.length)return;I=HB()?(n+items.length)%items.length:Math.max(0,Math.min(items.length-1,n));place()}

/* ---------- tema Banner besar (Settings → Paparan TV → Tema karusel). TV dan web sahaja; kad tetap ada di belakang untuk morph detail ---------- */
const HB=()=>!PH&&A.TV.theme==='h'&&C!=='mat'&&items.length>0;
let hbI=-1,hbN=0;
const hbBg=(d,i)=>{const m=d.ph&&(d.ph[+(cards[i]&&cards[i].dataset.p)||0]||d.ph[0])||d.vid;return m?`<img src="${esc(A.img(m.id,TVD?1600:1800))}" alt="" decoding="async" draggable="false">`:A.art(d.e,d.k,d.prof,'HB'+i+'-'+(hbN++)).replace('xMidYMid meet','xMidYMid slice')};
function hbBuild(){const on=HB(),L=$('nkhb');root.classList.toggle('hb',on);hbI=-1;
 if(!on){L.innerHTML='';return}
 L.innerHTML=`<div class="hbs" id="hbs"></div><div class="hbi"><div class="hbx" id="hbx"></div></div><button type="button" class="hbar l" data-hb="-1" tabindex="-1" aria-label="Design sebelum">‹</button><button type="button" class="hbar r" data-hb="1" tabindex="-1" aria-label="Design seterusnya">›</button><div class="hbdt" id="hbdt"></div>`}
function hbSlide(html,fwd){const S=$('hbs');if(!S)return;const n=document.createElement('div');n.className='hbsl'+(fwd?'':' bk')+((hbN++)%2?' alt':'');n.innerHTML=`<div class="hbk">${html}</div>`;
 [...S.children].forEach(x=>{x.classList.remove('on');x.classList.add('old');setTimeout(()=>x.remove(),800)});S.appendChild(n);void n.offsetWidth;requestAnimationFrame(()=>n.classList.add('on'))}
function hbShow(){if(!HB()||!$('hbs'))return;if(I===hbI)return;const d=items[I],fwd=hbI<0||I>hbI||(hbI===items.length-1&&I===0);hbI=I;
 if(d.ad){hbSlide(`<div class="nkc rvad rvhb">${window.MYRReview?MYRReview.hero():''}</div>`,fwd);const x=$('hbx');x.classList.remove('in');clearTimeout(x._t);x._t=setTimeout(()=>{x.innerHTML=`<div class="hbt">Suka hasil kerja kami?</div><div class="hbd">Ulasan anda membantu keluarga lain memilih dapur impian mereka.</div><button type="button" class="hbgo" data-hbgo tabindex="-1">Imbas kod QR</button>`;void x.offsetWidth;x.classList.add('in')},reduce?0:380);return}
 hbSlide(hbBg(d,I),fwd);
 const x=$('hbx');x.classList.remove('in');clearTimeout(x._t);
 x._t=setTimeout(()=>{x.innerHTML=`<div class="hbl">${d.e.thn?`<em>Siap ${esc(d.e.thn)}</em>`:''}<span>${esc(d.y.n)}${d.e.lok?' · '+esc(d.e.lok):''}</span></div><div class="hbt">${esc(d.e.n)}</div>${d.ms.length?`<div class="hbd">Material sesuai: ${esc(d.ms.join(' · '))}</div>`:''}<button type="button" class="hbgo" data-hbgo tabindex="-1">${EYE}Lihat detail</button>`;
  void x.offsetWidth;x.classList.add('in')},reduce?0:380);
 const dt=$('hbdt');dt.innerHTML=items.length<2?'':items.length<=14?items.map((_,j)=>`<i class="${j===I?'on':''}"></i>`).join(''):items[I]&&items[I].ad?'<b>Google Review</b>':`<b>${items.slice(0,I+1).filter(x=>!x.ad).length} / ${items.filter(x=>!x.ad).length}</b>`}
/* tukar kategori: garis merah meluncur, kad naik satu-satu dari tengah ke tepi */
function setCat(k){if(k===C)return;const M=window.MYRGerak,cb=()=>$('nkcats').querySelector('[aria-current=true]'),o=M&&M.line(cb());C=k;STY=-1;build();if(M)M.glide(cb(),o);
 if(!reduce&&!HB())cards.forEach((c,i)=>{const a=Math.abs(i-I);if(a>2)return;const z=c.style.transform;c.animate([{opacity:0,transform:'translateY(26px) '+z},{opacity:1,transform:z}],{duration:360,delay:a*60,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})}

/* ---------- morph: panel bermula di atas kad, membesar (transform sahaja, licin di Mi Box) ---------- */
const BOX=()=>PH?{l:0,t:0,w:innerWidth,h:innerHeight}:{l:innerWidth*.05,t:innerHeight*.06,w:innerWidth*.9,h:innerHeight*.88};
const BACKI='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let MLIST=null;
function matOf(d){if(!MAT||!MAT.list||!d.k)return null;const k=MAT.keyFor?MAT.keyFor(d.k):d.k;if(!MLIST)MLIST=MAT.list();return MLIST.find(m=>m.k===k)||null}
const barsHtml=m=>m&&m.r&&m.RL?`<div class="nkbars">${m.RL.map((t,j)=>`<div><span>${esc(t)}</span><b aria-label="${m.r[j]} daripada 5">${[1,2,3,4,5].map(x=>`<i class="${x<=m.r[j]?'f':''}"></i>`).join('')}</b></div>`).join('')}</div>`:'';
/* kotak material dalam panel design: nama, teras, banjir, graf, 2 kelebihan */
function matBox(d,m){return `<div class="nkmb"><div class="mh"><i class="sw" style="${d.sw}"></i><span><b>${esc(m.n)}</b><small>+ ${esc(m.core)} · ${m.L} lapisan</small></span><span class="nkfb${m.fb?' ok':''}">${m.fb?'Kalis banjir':'Bukan untuk banjir'}</span></div>${barsHtml(m)}<ul class="pl">${m.plus.slice(0,2).map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`}
function detHtml(d,sub){
 if(d.mat){const ar=d.img?`<img src="${esc(d.img)}" alt="Pecahan lapisan ${esc(d.n)}" class="fit">`:swHtml(d);
  const link=window.MYRMatLink?window.MYRMatLink(d.k):'';
  return `<div class="ph mat">${ar}${sub?`<button type="button" class="x" data-a="unsub" aria-label="Balik ke design">${BACKI}</button>`:`<button type="button" class="x" data-close aria-label="Tutup">${X}</button>`}</div>
  <div class="bd"><div class="fade"><h2>${esc(d.n)}</h2><div class="s">+ ${esc(d.core)} · ${d.L} lapisan</div>${fbHtml(d)}
  ${sub?'':`${barsHtml(d)}
  <h3>Kelebihan</h3><ul class="pl big">${d.plus.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`}
  ${d.ly&&d.ly.length?`<h3>Lapisan, dari luar ke dalam</h3><ol class="nkly">${d.ly.map(l=>`<li><b>${esc(l[0])}</b>${l[1]?`<span>${esc(l[1])}</span>`:''}</li>`).join('')}</ol>`:''}</div>
  <div class="acts fade">${sub?`<button type="button" class="btn ${TVD?'p':'g'}" data-a="unsub">‹ Balik ke design</button>`:''}${TVD?`<button type="button" class="btn ${sub?'g':'p'}" data-a="m3d">Lihat lapisan 3D</button>`:`<button type="button" class="btn p" data-a="m3d">Lihat lapisan 3D</button><button type="button" class="btn g ic" data-a="mshare" aria-label="Kongsi keterangan material">${SHARE}</button>`}</div>
  ${!PH&&link?`<div class="qrb fade">${A.qrSvg(link)}<span>Imbas untuk baca keterangan di phone</span></div>`:''}</div>`}
 const ph=[...(d.vids||[]),...(d.ph||[])]; /* video dulu: terus main bila detail dibuka */const u=A.viewUrl(d.c,d.y,d.e),mm=matOf(d);
 const media=ph.length?`<div class="strip" id="nkstrip">${ph.map((m,j)=>m.v?`<video src="${esc(A.vurl(m.id))}" poster="${esc(A.img(m.id,PH?1200:1800))}" muted loop playsinline preload="${j?'none':'auto'}" aria-label="Video ${esc(d.e.n)}"></video>`:`<img src="${esc(A.img(m.id,PH?1200:1800))}" alt="Gambar ${j+1} ${esc(d.e.n)}" ${j?'loading="lazy"':''} draggable="false">`).join('')}</div>${ph.length>1?`<span class="pc" id="nkpc">1 / ${ph.length}</span>${PH?`<div class="dots" id="nkdots">${ph.map((_,j)=>`<i class="${j?'':'on'}"></i>`).join('')}</div>`:`<button type="button" class="nv l" data-pv="-1" aria-label="Gambar sebelum">‹</button><button type="button" class="nv r" data-pv="1" aria-label="Gambar seterusnya">›</button>`}`:''}`:`<div class="nkart big">${A.art(d.e,d.k,d.prof,'NKD')}</div>`;
 return `<div class="ph">${media}<button type="button" class="x" data-close aria-label="Tutup">${X}</button></div>
 <div class="bd"><div class="fade"><h2>${esc(d.e.n)}</h2><div class="s">${esc(catName(d.c))} · ${esc(d.y.n)}</div>${d.e.t?`<p class="t">${esc(d.e.t)}</p>`:''}
 ${mm?matBox(d,mm):''}<div class="rows">${!mm&&d.mn?`<div class="row"><i class="sw" style="${d.sw}"></i><span>${esc(d.mn)}<small>Material asal design</small></span></div>`:''}${projTx(d.e,1)?`<div class="row"><span class="ic">${PIN}</span><span>${esc(projTx(d.e,1))}<small>Projek sebenar</small></span></div>`:''}</div></div>
 ${TVD?`<div class="acts fade tvf">${mm?`<button type="button" class="btn p" data-a="ly">Lapisan material ›</button><button type="button" class="btn g" data-a="mat">Lihat 3D</button>`:''}<div class="qrb">${A.qrSvg(u)}<span>Imbas untuk ubah<br>warna di phone</span></div></div>`:
 `<div class="acts fade"><button type="button" class="btn p" data-a="ubah">Ubah warna & material</button>${mm?`<button type="button" class="btn g" data-a="ly">Lapisan</button>`:''}<button type="button" class="btn g ic" data-a="share" aria-label="Kongsi design kepada customer">${SHARE}</button></div>
 ${PH?'':`<div class="qrb fade">${A.qrSvg(u)}<span>Imbas untuk simpan design ni di phone</span></div>`}`}</div>`}
/* gambar kad membesar jadi gambar panel (transform), latar panel pudar masuk (opacity), tulisan muncul akhir (.fade).
   Dulu guna clip-path yang dilukis semula setiap bingkai: berat di TV dan tablet */
const EASE='cubic-bezier(.2,.8,.2,1)',MS=480;let MAN=[];
function morph(P,c,B,open){MAN.forEach(a=>{a.onfinish=null;a.cancel()});MAN=[];P.querySelectorAll('.nkpb').forEach(x=>x.remove());P.style.background='';P.style.boxShadow='';if(reduce)return;
 const ph=P.querySelector('.ph'),ci=(c.querySelector('.im')||c).getBoundingClientRect(),cs=getComputedStyle(P);
 const b=document.createElement('div');b.className='nkpb';b.style.background=cs.backgroundColor;b.style.boxShadow=cs.boxShadow;P.prepend(b);P.style.background='none';P.style.boxShadow='none';
 const o={duration:MS,easing:EASE,direction:open?'normal':'reverse',fill:'both'},end=[];
 end.push(b.animate([{opacity:0},{opacity:1}],{...o,duration:open?MS*.7:MS*.6}));
 if(ph){const pr=ph.getBoundingClientRect();if(pr.width&&pr.height&&ci.width){const k=Math.max(ci.width/pr.width,ci.height/pr.height);ph.style.transformOrigin='50% 50%';
  end.push(ph.animate([{transform:`translate(${(ci.left+ci.width/2)-(pr.left+pr.width/2)}px,${(ci.top+ci.height/2)-(pr.top+pr.height/2)}px) scale(${k})`},{transform:'none'}],o));
  const x=ph.querySelectorAll('.x,.nv,.pc,.dots');x.forEach(e=>end.push(e.animate([{opacity:0},{opacity:0,offset:.6},{opacity:1}],o)))}}
 MAN=end;if(open)end[Math.min(1,end.length-1)].onfinish=()=>{MAN.forEach(a=>a.cancel());MAN=[];b.remove();P.style.background='';P.style.boxShadow=''}}
let pushed=false,skip=0,subD=null,subP=false,subPi=0;
/* sambung leret/seret pada jalur gambar panel; k = gambar mula */
function wire(k){const s=$('nkstrip');pi=0;if(!s)return;if(k>0&&k<s.children.length){pi=k;s.scrollLeft=k*s.clientWidth;photoUi()}
 if(!PH){let mx=null;s.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){mx=e.clientX;e.preventDefault()}});s.addEventListener('pointerup',e=>{if(mx===null)return;const dx=e.clientX-mx;mx=null;if(Math.abs(dx)>40)photo(dx<0?1:-1)});s.addEventListener('pointerleave',()=>{mx=null});s.style.cursor='grab'}
 s.addEventListener('scroll',()=>{const k=Math.round(s.scrollLeft/Math.max(1,s.clientWidth));if(k!==pi){pi=k;photoUi()}},{passive:true});
 /* video: tekan untuk buka/tutup bunyi */
 s.addEventListener('click',e=>{const v=e.target.closest('video');
  /* phone: tekan gambar = buka gambar penuh (boleh swipe & zoom) */
  if(!v){const d=subD||items[I],P=$('nkp');if(PH&&A.gal&&d&&!d.mat&&d.ph&&d.ph.length&&!P.classList.contains('mat')&&e.target.closest('img'))A.gal([...d.ph,...(d.vids||[])],d.e.n,pi);return}v.muted=!v.muted;if(!v.muted){const q=v.play();if(q&&q.catch)q.catch(()=>{})}A.toast(v.muted?'Bunyi video ditutup':'Bunyi video dibuka')});
 photoUi()}
/* tukar isi panel (design ↔ lapisan material) dengan pudar ringkas */
function swap(html,isMat,k){const P=$('nkp');P.classList.add('swap');setTimeout(()=>{P.innerHTML=html;P.classList.toggle('mat',!!isMat);wire(k||0);P.querySelectorAll('.fade').forEach(x=>x.style.transition='none');void P.offsetWidth;P.classList.remove('swap');
 const b=P.querySelector('.acts [data-a]')||P.querySelector('[data-a]');if(b&&(TVD||kb))b.focus({preventScroll:true});else{const x=P.querySelector('.x');x&&x.focus({preventScroll:true})}},reduce?0:160)}
function openSub(){const d=items[I],m=d&&matOf(d);if(!m||subD)return;subD={mat:1,...m};subPi=pi;try{history.pushState({nkd:2},'');subP=true}catch(er){subP=false}swap(detHtml(subD,true),true)}
function closeSub(fromPop){if(!subD)return;subD=null;if(subP&&!fromPop){skip++;try{history.back()}catch(er){skip--}}subP=false;swap(detHtml(items[I]),items[I].mat,subPi)}
function openDet(i){const c=cards[i],d=items[i];if(!c||!d||from)return;if(d.ad){if(window.MYRReview)MYRReview.open();return}from=c;pi=0;const P=$('nkp'),B=BOX(),r=c.getBoundingClientRect();
 P.innerHTML=detHtml(d);P.className='nkp'+(d.mat?' mat':'');Object.assign(P.style,{left:B.l+'px',top:B.t+'px',width:B.w+'px',height:B.h+'px',transition:'none',transform:'none'});
 c.style.visibility='hidden';$('nkdet').classList.add('on');$('nkdet').setAttribute('aria-hidden','false');
 /* gambar kad jadi alas sementara gambar besar dimuat */
 {const a=c.querySelector('.im>img'),b=P.querySelector('.strip>img');if(a&&b&&a.currentSrc&&+(c.dataset.p||0)===0){b.style.background=`url("${a.currentSrc}") center/cover`}}
 morph(P,c,B,true);
 {const p0=+c.dataset.p||0;wire(p0?p0+((d.vids||[]).length):0)} /* gambar ke-2 dst: buka gambar sama; gambar utama: mula dengan video */
 try{history.pushState({nkd:1},'');pushed=true}catch(er){pushed=false}
 setTimeout(()=>{const b=P.querySelector('[data-a]');if(b&&(TVD||kb))b.focus({preventScroll:true});else{const x=P.querySelector('.x');x&&x.focus({preventScroll:true})}},reduce?20:480)}
function closeDet(fromPop){if(!from)return;const c=from,P=$('nkp'),B=BOX();
 {const n=(pushed?1:0)+(subP?1:0);if(n&&!fromPop){skip++;try{history.go(-n)}catch(er){skip--}}}pushed=false;subP=false;subD=null;
$('nkdet').classList.add('closing');$('nkdet').classList.remove('on');$('nkdet').setAttribute('aria-hidden','true');
 morph(P,c,B,false);
 setTimeout(()=>{c.style.visibility='';$('nkdet').classList.remove('closing');P.innerHTML='';P.removeAttribute('style');from=null;if(TVD||kb)c.focus({preventScroll:true})},reduce?20:500)}
function photoUi(){const n=$('nkpc');const s=$('nkstrip');if(!s)return;const L=s.children.length;[...s.children].forEach((x,j)=>{if(x.tagName!=='VIDEO')return;if(j===pi){x.preload='auto';const q=x.play();if(q&&q.catch)q.catch(()=>{})}else x.pause()});if(n)n.textContent=`${pi+1} / ${L}`;const ds=$('nkdots');if(ds)[...ds.children].forEach((x,j)=>x.classList.toggle('on',j===pi))}
function photo(dir){const s=$('nkstrip');if(!s)return;const L=s.children.length;if(L<2)return;pi=(pi+dir+L)%L;s.scrollTo({left:pi*s.clientWidth,behavior:reduce?'auto':'smooth'});photoUi()}
function act(a){const d=subD||items[I];if(!d)return;
 if(a==='ly'){openSub();return}
 if(a==='unsub'){closeSub();return}
 if(a==='ubah'){const keep={...d},rep=pushed;pushed=false;instantClose();A.open(keep.c,keep.si,keep.ei,rep);hide();return} /* ganti entri history panel, jangan history.back (tak segerak) */
 if(a==='mat'){const k=MAT&&MAT.keyFor?MAT.keyFor(d.k):'';if(MAT)MAT.open(k||undefined);return}
 if(a==='share'){A.share(d.c,d.y,d.e);return}
 if(a==='m3d'){if(MAT)MAT.open(d.k);return}
 if(a==='mshare'){if(window.MYRMatShare)window.MYRMatShare(d.k)}}
function instantClose(){if(!from)return;const c=from;subD=null;subP=false;if(pushed){pushed=false;skip++;try{history.back()}catch(er){skip--}}c.style.visibility='';$('nkdet').classList.remove('on','closing');$('nkdet').setAttribute('aria-hidden','true');$('nkp').innerHTML='';$('nkp').removeAttribute('style');MAN=[];from=null}

/* ---------- papar / sorok (bila masuk skrin Ubah) ---------- */
function show(){root.hidden=false;place(true)}
function hide(){root.hidden=true}

/* ---------- input ---------- */
let kb=TVD,sx=null,sy=0,moved=false;
const poke=()=>{lastIn=Date.now()};
/* kad karusel pun <button>: jangan langkau gesek atas kad, hanya atas butang lain (anak panah banner) */
['nkdeck','nkhb'].forEach(id=>$(id).addEventListener('pointerdown',e=>{const bt=e.target.closest('button');if(bt&&!bt.classList.contains('nkc'))return;poke();kb=TVD;sx=e.clientX;sy=e.clientY;moved=false},{passive:true}));
$('nkhb').addEventListener('click',e=>{if(e.target.closest('button')||moved)return;if(HB()&&!PH)openDet(I)});
addEventListener('pointercancel',()=>{sx=null},{passive:true});
addEventListener('pointerup',e=>{if(sx===null||root.hidden)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){moved=true;go(I+(dx<0?1:-1))}},{passive:true});
$('nkdeck').addEventListener('click',e=>{const c=e.target.closest('.nkc');if(!c||moved)return;const i=+c.dataset.i;if(i!==I){go(i);return}openDet(i)});
root.addEventListener('click',e=>{poke();const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-hbgo')){openDet(I);return}
 if(b.dataset.hb){go(I+ +b.dataset.hb);return}
 if(b.dataset.c){setCat(b.dataset.c);return}
 if(b.dataset.s!==undefined){STY=+b.dataset.s;build();return}
 if(b.closest('[data-close]')||b.hasAttribute('data-close')){closeDet();return}
 if(b.dataset.pv){photo(+b.dataset.pv);return}
 if(b.dataset.a){act(b.dataset.a);return}
 if(b.id==='nkset'){const s=document.getElementById('set');if(s)s.click()}});
$('nkdet').addEventListener('click',e=>{if(e.target.classList.contains('scrim'))closeDet()});
['wheel'].forEach(ev=>$('nkdeck').addEventListener(ev,e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>20){poke();const t=Date.now();if(t-(root._w||0)>350){root._w=t;go(I+(e.deltaX>0?1:-1))}}},{passive:true}));
addEventListener('popstate',e=>{if(from&&A.galPop&&A.galPop()){e.stopImmediatePropagation();return}if(skip>0){skip--;e.stopImmediatePropagation();return}if(from&&!root.hidden){if(subD){subP=false;closeSub(true)}else{pushed=false;closeDet(true)}e.stopImmediatePropagation()}},true);
/* dua baris di bawah: gaya (atas) dan kategori (dock). zone: deck | sty | dock */
const rowEl=z=>z==='sty'?$('nksty'):z==='rv'?root.querySelector('.rvwrap'):$('nkcats');
function dockBtns(z){const r=rowEl(z||zone);return r&&!r.hidden?[...r.querySelectorAll('button')]:[]}
function curIdx(z){const bs=dockBtns(z);return Math.max(0,bs.findIndex(b=>b.getAttribute(z==='sty'?'aria-pressed':'aria-current')==='true'))}
function enter(z){zone=z;dk=z==='deck'?0:curIdx(z);dockFocus();place();if(TVD){root.dataset.zone=z;keysUp()}}
/* TV (cadangan B): petunjuk remote ikut baris semasa. Susunan atas ke bawah: Kategori → Kad → Gaya */
function keysUp(){const rs=$('nkrls');if(rs)rs.hidden=!hasSty();const el=$('nkkeys');if(!el)return;const K=(a,b)=>`<span><kbd>${a}</kbd>${b}</span>`;
 el.innerHTML=zone==='deck'?K('◀ ▶','Tukar design')+K('OK','Buka')+K('▲','Kategori')+(hasSty()?K('▼','Gaya'):'')
  :zone==='rv'?K('OK','Buka ulasan Google')+K('▼','Kategori')
  :zone==='dock'?K('◀ ▶','Pilih kategori')+K('OK','Buka')+K('▲','Ulasan Google')+K('▼',C==='mat'?'Kembali ke material':'Kembali ke design')
  :K('◀ ▶','Pilih gaya')+K('OK','Tapis')+K('▲',C==='mat'?'Kembali ke material':'Kembali ke design')}
function dockFocus(){root.querySelectorAll('.nksty button,.nkdock button,.rvb').forEach(b=>b.classList.remove('kf'));if(zone==='deck')return;const b=dockBtns()[dk];if(!b)return;b.classList.add('kf');try{b.focus({preventScroll:true})}catch(er){}
 if(zone==='sty'){const r=$('nksty'),x=b.offsetLeft-(r.clientWidth-b.offsetWidth)/2;r.scrollTo?r.scrollTo({left:x,behavior:'smooth'}):(r.scrollLeft=x)}}
function hasSty(){const r=$('nksty');return !PH&&!!r&&!r.hidden&&r.children.length>0}
addEventListener('keydown',e=>{if(root.hidden)return;
 if(window.MYRReview&&MYRReview.isOpen())return; /* paparan ulasan terbuka: kekunci milik review.js */
 if(window.MYRMaterial&&document.documentElement.classList.contains('mx-on'))return;
 if(document.querySelector('.sheet:not([hidden]),#gal:not([hidden])'))return;
 const k=e.key;poke();kb=true;
 if(from){const P=$('nkp'),bs=[...P.querySelectorAll('[data-a],.x')];const i=bs.indexOf(document.activeElement);
  if(k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack'){if(subD)closeSub();else closeDet();e.preventDefault()}
  else if(k==='Tab'){const f=[...P.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.getClientRects().length);if(f.length){const j=f.indexOf(document.activeElement),n=e.shiftKey?(j<=0?f.length-1:j-1):(j<0||j===f.length-1?0:j+1);f[n].focus({preventScroll:true})}e.preventDefault()}
  else if(k==='ArrowLeft'||k==='ArrowRight'){const ae=document.activeElement,ac=ae&&ae.closest&&ae.closest('.acts');if(ac&&!TVD)return;
   if(ac){const ab=[...ac.querySelectorAll('[data-a]')],j=ab.indexOf(ae),n=ab[j+(k==='ArrowLeft'?-1:1)];if(j>=0&&n){n.focus({preventScroll:true});e.preventDefault();e.stopImmediatePropagation();return}}
   photo(k==='ArrowLeft'?-1:1);e.preventDefault()}
  else if((k==='ArrowDown'||k==='ArrowUp')&&(()=>{const d=P.querySelector('.bd');if(!d||d.scrollHeight<=d.clientHeight+4)return false;const up=k==='ArrowUp';if(up?d.scrollTop<=2:d.scrollTop+d.clientHeight>=d.scrollHeight-2)return false;d.scrollBy({top:(up?-1:1)*d.clientHeight*.45,behavior:reduce?'auto':'smooth'});return true})())e.preventDefault();
  else if((k==='ArrowDown'||k==='ArrowUp')&&bs.length){const n=bs[(Math.max(0,i)+(k==='ArrowDown'?1:-1)+bs.length)%bs.length];n.focus();e.preventDefault()}
  e.stopImmediatePropagation();return}
 if(zone==='deck'){
  if(k==='ArrowRight'){go(I+1);e.preventDefault()}else if(k==='ArrowLeft'){go(I-1);e.preventDefault()}
  else if(k==='ArrowDown'){if(TVD||!PH){if(hasSty())enter('sty')}else enter(hasSty()?'sty':'dock');e.preventDefault()}
  else if(k==='Enter'||k===' '){const t=document.activeElement;if(t&&t!==document.body&&!t.closest('.nkc')&&t.closest('button,a,input,select,textarea,summary,label,[tabindex]'))return;openDet(I);e.preventDefault()}else if(k==='ArrowUp'){if(TVD||!PH)enter('dock');e.preventDefault()}else return}
 else if(zone==='rv'){const c=e.keyCode;
  if(k==='ArrowDown'||k==='ArrowRight'||c===20||c===22)enter('dock');
  else if(k==='Enter'||k===' '||c===23||c===66){const b=dockBtns()[0];if(b)b.click()}
  else if(k==='Escape'||k==='Backspace'||k==='GoBack'){enter('deck');if(cards[I])cards[I].focus({preventScroll:true})}
  else if(k!=='ArrowUp'&&k!=='ArrowLeft')return;
  e.preventDefault()}
 else{const bs=dockBtns();
  if(k==='ArrowRight'){dk=Math.min(bs.length-1,dk+1);dockFocus();e.preventDefault()}else if(k==='ArrowLeft'){if(zone==='dock'&&dk===0&&root.querySelector('.rvb')){enter('rv');e.preventDefault()}else{dk=Math.max(0,dk-1);dockFocus();e.preventDefault()}}
  else if((TVD||!PH)&&k==='ArrowDown'){if(zone==='dock'){enter('deck');if(cards[I])cards[I].focus({preventScroll:true})}e.preventDefault()}
  else if((TVD||!PH)&&k==='ArrowUp'&&zone==='dock'){if(root.querySelector('.rvb'))enter('rv');e.preventDefault()}
  else if(k==='ArrowDown'){if(zone==='sty')enter('dock');e.preventDefault()}
  else if(k==='ArrowUp'&&zone==='dock'&&hasSty()){enter('sty');e.preventDefault()}
  else if(k==='ArrowUp'||k==='Escape'||k==='Backspace'){enter('deck');if(cards[I])cards[I].focus({preventScroll:true});e.preventDefault()}
  else if(k==='Enter'||k===' '){const b=bs[dk];if(b){const z=zone,key=b.dataset.c||b.dataset.s;b.click();if(z==='sty'&&!hasSty())z='dock';zone=z;dk=Math.max(0,dockBtns().findIndex(x=>(x.dataset.c||x.dataset.s)===key));dockFocus()}e.preventDefault()}else return}
 e.stopImmediatePropagation()},true);
addEventListener('resize',()=>{if(root.hidden)return;place(true);if(from){const P=$('nkp'),B=BOX();Object.assign(P.style,{left:B.l+'px',top:B.t+'px',width:B.w+'px',height:B.h+'px'})}});

/* ---------- gambar dalam kad tengah tukar sendiri (ikut 'Tukar gambar' di Settings) ---------- */
const SLIDE=()=>{const v=+A.TV.slide;return (v>=1.5&&v<=30?v:4)*1000};
const allPics=()=>A.TV.allPics!==0&&A.TV.allPics!=='0';
let picT=Date.now(),picCard=null;
setInterval(()=>{if(root.hidden||from||document.hidden)return;const c=cards[I],d=items[I];
 if(c!==picCard){picCard=c;picT=Date.now();return}
 if(!c||!d||d.mat||!d.ph||d.ph.length<2||Date.now()-picT<SLIDE())return;picT=Date.now();
 const im=c.querySelector('.im');const k=((+c.dataset.p||0)+1)%d.ph.length;c.dataset.p=k;
 if(HB()){const u=A.img(d.ph[k].id,TVD?1600:1800),q=new Image();q.onload=()=>{if(items[I]===d&&HB())hbSlide(`<img src="${esc(u)}" alt="" decoding="async" draggable="false">`,true)};q.src=u}
 const n=new Image();n.alt='';n.draggable=false;n.decoding='async';n.src=A.img(d.ph[k].id,PH?700:900);
 /* gambar baru menolak gambar lama ke tepi */
 const done=()=>{const old=[...im.querySelectorAll(':scope>img')],rm=()=>old.forEach(x=>x.remove());im.classList.remove('ld');im.insertBefore(n,im.querySelector('.n'));
  if(reduce)rm();else{const o={duration:520,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'};old.forEach(x=>x.animate([{transform:'none'},{transform:'translateX(-100%)'}],o));n.animate([{transform:'translateX(100%)'},{transform:'none'}],{...o,fill:'backwards'}).onfinish=rm;setTimeout(rm,900)}
  const nx=d.ph[(k+1)%d.ph.length];if(nx){const q=new Image();q.src=A.img(nx.id,PH?700:900)}};
 if(n.complete)done();else{n.onload=done;n.onerror=()=>{}}},500);

/* ---------- TV / web: gerak sendiri bila tiada orang guna (ikut masa berhenti di Settings) ---------- */
if(!PH)setInterval(()=>{if(root.hidden||from||document.hidden)return;if(document.querySelector('.sheet:not([hidden])'))return;
 let hold=Math.max(2,+(A.TV.hold)||6)*1000;{const d=items[I];if(allPics()&&d&&d.ph&&d.ph.length>1)hold=Math.max(hold,d.ph.length*SLIDE())}if(Date.now()-lastIn<Math.max(15000,+(A.TV.hold)*1000||0))return;
 if(Date.now()-autoT<hold)return;autoT=Date.now();if(items.length>1){if(zone!=='deck'){zone='deck';dockFocus()}I=(I+1)%items.length;place()}},1000);

{let ht=0;const lg=root.querySelector('.nklogo');lg.addEventListener('pointerdown',()=>{clearTimeout(ht);ht=setTimeout(()=>{const b=document.getElementById('set');if(b)b.click()},3000)});['pointerup','pointerleave','pointercancel'].forEach(ev=>lg.addEventListener(ev,()=>clearTimeout(ht)))}
window.MYRNK={
 back:()=>{if(root.hidden)return false;if(from){if(subD)closeSub();else closeDet();return true}if(zone!=='deck'){enter('deck');return true}return false},
 shown:p=>{show();if(p&&p.c&&p.c!==C){C=p.c;STY=-1;build()}if(p){const j=items.findIndex(d=>d.c===p.c&&d.si===p.si&&d.ei===p.ei);if(j>=0){I=j;place(true)}}lastIn=Date.now();if(TVD&&cards[I])cards[I].focus({preventScroll:true})},
 idle:()=>!root.hidden&&!from&&Date.now()-lastIn>60000,
 refresh:()=>{if(!root.hidden&&!from)build(true)}};
build();show();if(TVD&&cards[I])cards[I].focus({preventScroll:true});
})();
