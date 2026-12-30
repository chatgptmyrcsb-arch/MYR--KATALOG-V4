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
 if(!PH&&items.length>=3){const o=[];items.forEach((d,j)=>{o.push(d);if((j+1)%3===0)o.push({ad:1,no:(j+1)/3-1})});items=o}}
/* gambar kad: alamat dalam data-src, place() isi src hanya untuk kad dekat tengah (buka lebih laju, TV tak muat turun 20+ gambar serentak) */
const cover=d=>d.ph&&d.ph.length?`<img data-src="${esc(A.img(d.ph[0].id,PH?700:A.cardPx()))}" alt="" decoding="async" draggable="false">`:d.vid?`<img data-src="${esc(A.img(d.vid.id,PH?700:A.cardPx()))}" alt="" decoding="async" draggable="false">`:`<div class="nkart">${A.art(d.e,d.k,d.prof,'NK'+d.si+'-'+d.ei)}</div>`;
const swHtml=m=>`<span class="mxsw"><span class="a ${m.sa}"></span><span class="b ${m.sb}"></span><span class="cut"></span></span>`;
const fbHtml=m=>`<span class="nkfb${m.fb?' ok':''}">${m.fb?'Kalis air dan banjir':'Bukan untuk kawasan banjir'}</span>`;
function cardHtml(d,i){
 if(d.ad)return `<button type="button" class="nkc rvad ${window.MYRReview?MYRReview.cls(d.no):''}" data-i="${i}" data-n="${d.no}" aria-label="Review MYR Furniture di Google">${window.MYRReview?MYRReview.face(d.no):''}</button>`;
 if(d.mat)return `<button type="button" class="nkc mat" data-i="${i}" aria-label="${esc(d.n)}"><div class="im">${d.img?`<img src="${esc(d.img)}" alt="" loading="lazy" draggable="false">`:swHtml(d)}</div><div class="tx"><b>${esc(d.n)}</b><span class="s">+ ${esc(d.core)}</span>${fbHtml(d)}<ul class="pl">${d.plus.slice(0,TVD?1:2).map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div></button>`;
 const n=d.ph.length,v=(d.vids||[]).length;
 return `<button type="button" class="nkc" data-i="${i}" aria-label="${esc(d.e.n)}, ${esc(d.y.n)}"><div class="im">${cover(d)}${n>1||v?`<span class="n">${n>1?`${CAM}${n}`:''}${v?`<span class="vb">▶ Video${v>1?' '+v:''}</span>`:''}</span>`:''}</div><div class="tx"><b>${esc(d.e.n)}</b><span class="s">${esc(d.y.n)}</span>${d.mn?`<span class="nkm"><i class="sw" style="${d.sw}"></i>${esc(d.mn)}</span>`:''}${d.ms.length?`<span class="nkms"><small>Material sesuai</small>${esc(d.ms.join(' · '))}</span>`:''}${projTx(d.e)?`<span class="nkj">${PIN}${esc(projTx(d.e))}</span>`:''}</div></button>`}

/* ---------- binaan skrin ---------- */
const root=document.createElement('section');root.id='nk';root.className='nk'+(TVD?' tv':PH?' ph':'');root.hidden=true;root.setAttribute('aria-label','Koleksi');
root.innerHTML=`<div class="nkbg" id="nkbg"></div><div class="nkhb" id="nkhb"></div>
<header class="nkhd"><div class="nklogo"><div class="nklt">MYR<i>.</i><span>Furniture</span></div><canvas id="nkmyr" role="img" aria-label="MYR Furniture" hidden></canvas></div><div class="nkttl"><b id="nkt"></b><span id="nks"></span>${TVD?'<em class="nkhint"><kbd>◀ ▶</kbd>Tukar<kbd>OK</kbd>Buka<kbd>▼</kbd>Kategori</em>':''}</div><div class="nkhr">${TVD?'':'<button type="button" class="nkib" data-inst hidden aria-label="Pasang app"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg></button><button type="button" class="nkib" id="nkset" aria-label="Settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>'}${PH?'':'<div class="nkqr" id="nkqr"></div>'}</div></header>
${PH?'<div class="nkchips" id="nkchips"></div>':''}
<div class="nkdeck" id="nkdeck"></div>
<div class="nkcount" id="nkcount" aria-live="polite"></div>
${PH?'':'<div class="nksty" id="nksty" role="group" aria-label="Gaya"></div>'}${PH?'':'<p class="nkrl nkrls" id="nkrls">Gaya</p><p class="nkrl nkrld" id="nkrld"></p>'}${TVD?'<p class="nkkeys" id="nkkeys"></p>':''}
<nav class="nkdock" id="nkdock" aria-label="Kategori"><span class="cats" id="nkcats"></span></nav>
<div class="nkdet" id="nkdet" aria-hidden="true"><div class="scrim" data-close></div><div class="nkp" id="nkp" role="dialog" aria-modal="true" aria-label="Detail" tabindex="-1"></div></div>`;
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
 if(!PH){const sn=STY>=0&&A.S[C]&&A.S[C].s[STY]?A.S[C].s[STY].n:'Semua gaya';$('nkrld').textContent=C==='mat'?`Material · ${n}\u00a0jenis`:`${catName(C).replace(/ /g,'\u00a0')}\u00a0· ${n}\u00a0rekaan\u00a0· ${sn.replace(/ /g,'\u00a0')}`;keysUp()}
 qrSync()}
/* QR atas kanan ikut design (atau material) di tengah: customer yang imbas dapat design tu sahaja, bukan semua katalog.
   QR semua katalog disorok dalam Settings → Paparan TV. Dilukis selepas kad berhenti 0.6 saat, dan disimpan. */
const QRC=new Map();let qrT=0;
function qrSync(){if(PH)return;const q=$('nkqr');if(!q)return;const d=items[I];
 const u=!d?'':d.ad?(window.MYRReview?MYRReview.link:''):d.mat?(window.MYRMatLink?MYRMatLink(d.k):''):A.viewUrl(d.c,d.y,d.e);
 if(!u){q.hidden=true;q.dataset.u='';return}q.hidden=false;if(q.dataset.u===u)return;clearTimeout(qrT);
 qrT=setTimeout(()=>{if(!QRC.has(u)){if(QRC.size>80)QRC.clear();QRC.set(u,A.qrSvg(u))}q.dataset.u=u;
  q.innerHTML=`<span>${d.ad?'Imbas untuk tulis<br>ulasan di Google':`Imbas untuk tengok<br>${d.mat?'material':'design'} ni di phone`}</span>${QRC.get(u)}`},q.dataset.u?600:250)}
function build(keepI){MLIST=null;load();chrome();
 root.dataset.tema=TEMA();root.classList.toggle('lt',!PH&&!!+A.TV.cerah);$('nkdeck').innerHTML=items.map(cardHtml).join('')||`<p class="nkempty">Tiada design untuk gaya ni.</p>`;
 cards=[...$('nkdeck').querySelectorAll('.nkc')];tmKey='';if(!keepI)I=0;I=Math.max(0,Math.min(items.length-1,I));hbBuild();place(true)}
function size(){const T=TEMA();if(root.dataset.tema!==T){root.dataset.tema=T;tmKey=''}const dk=$('nkdeck'),W=innerWidth,H=dk.clientHeight;let w;
 if(T!=='asal'){GEO=geo(T);root.classList.remove('big');root.style.setProperty('--cw',Math.round(GEO.w)+'px');root.style.setProperty('--ch',Math.round(GEO.h||0)+'px');return GEO.w}
 const BIG=!PH&&A.TV.theme!=='h'&&A.TV.card==='besar'&&C!=='mat';root.classList.toggle('big',BIG);
 if(PH)w=Math.min(W*.76,340,(H-24)/1.32);else if(BIG)w=Math.min(W*.6,(H-16)/.5,1100)*Math.max(.6,Math.min(1,(+A.TV.cardSz||100)/100));else w=Math.min(W*(TVD?.28:.26),H/1.3,460);
 root.style.setProperty('--cw',Math.round(w)+'px');return w}
/* ---------- tema susun atur (Settings → Paparan TV → Tema) ----------
   Hanya kad dekat yang dilukis, dan hanya transform + opacity yang bergerak. Phone dan skrin menegak: kad biasa / kad rata.
   rata = kad rata, pentas = pentas besar + rel, senarai = menu nama, tindan = kad bertindan, roda = kipas, h = penuh skrin (banner) */
const TEMAS=['rata','pentas','senarai','tindan','roda'],PUDAR={pentas:1,senarai:1};
const TEMA=()=>{if(PH)return 'asal';const t=A.TV.theme;return !TEMAS.includes(t)?'asal':innerHeight>innerWidth?'rata':t};
const ROT=[-3,2.5,-1.5,3.5,-2.5,1.5,-3.5,2];
let GEO={};
function geo(T){if(TEMAS.includes(T))root.classList.toggle('tmx',T!=='rata');const W=innerWidth,H=$('nkdeck').clientHeight,M=W*.031,g={W,H,M};
 if(T==='pentas'){g.r=Math.max(44,H*.17);g.h=H-g.r-14;g.w=Math.min(W*.58,g.h*1.8);g.x=M+g.w/2-W/2;g.y=-(g.r+14)/2;g.il=M+g.w+W*.027;g.iw=W-M-g.il;g.it=0}
 else if(T==='senarai'){g.lw=W*.29;g.h=H;g.w=W-M*2-g.lw-W*.02;g.x=W/2-M-g.w/2;g.y=0;g.il=W-M-g.w+18;g.iw=g.w-36;g.it='auto'}
 else if(T==='tindan'){g.h=H*.88;g.w=Math.min(W*.44,g.h*1.36);g.x=W*.21;g.y=-H*.03;g.il=W*.042;g.iw=W*.4;g.it=H*.1}
 else if(T==='roda'){g.w=Math.min(W*.24,H*.72);g.h=g.w*.652;g.R=g.w*3.93;g.x=0;g.y=H*.5-g.h*.62-22;g.il=0;g.iw=W;g.it=0}
 else{g.w=Math.min(W*(W<H?.5:.26),H/1.3,460)}
 return g}
function tf(T,o,a,i,g){const B='translate(-50%,-50%) ';
 if(T==='rata')return [B+`translateX(${o*g.w*1.14}px) scale(${a?.88:1})`,a>2?0:1];
 if(PUDAR[T])return [B+`translate(${g.x}px,${g.y}px)`,a?0:1];
 if(T==='tindan')return o<0?[B+`translate(${g.x-g.W*.75}px,${g.y+30}px) rotate(-14deg)`,0]:[B+`translate(${g.x}px,${g.y+o*12}px) scale(${1-Math.min(o,4)*.05}) rotate(${o?ROT[i%8]:0}deg)`,o>3?0:1];
 return [B+`translate(${g.x}px,${g.y+g.R}px) rotate(${o*15}deg) translateY(${-g.R}px) scale(${a?1:1.12})`,a>3?0:1]}
/* maklumat design di tepi / atas gambar (tema yang kadnya gambar sahaja) */
function infHtml(d){const n=I+1,ok=TVD?'<kbd>OK</kbd>Buka':'Lihat detail',go=`<button type="button" class="go" data-buka tabindex="-1">${ok}</button>`;
 if(d.ad)return `<div class="ey">Google Review</div><h3>Suka hasil kerja kami?</h3><p>Ulasan anda membantu keluarga lain memilih.</p><div class="kk"><button type="button" class="go" data-buka tabindex="-1">Imbas kod QR</button></div>`;
 const nd=items.filter(x=>!x.ad).length,no=items.slice(0,n).filter(x=>!x.ad).length;
 if(d.mat)return `<div class="ey">Material</div><h3>${esc(d.n)}</h3><p>+ ${esc(d.core)}</p>${fbHtml(d)}<p class="ms">${esc(d.plus[0]||'')}</p><div class="kk">${go}<span class="no">${no} / ${nd}</span></div>`;
 const g=d.ph.length,v=(d.vids||[]).length;
 return `<div class="ey">${esc(d.y.n)}</div><h3>${esc(d.e.n)}</h3>${d.mn?`<p><i class="sw" style="${d.sw}"></i>${esc(d.mn)}</p>`:''}${projTx(d.e)?`<p>${PIN}${esc(projTx(d.e))}</p>`:''}${g||v?`<p>${CAM}${g?g+' gambar':''}${v?`${g?' · ':''}▶ Video`:''}</p>`:''}${d.ms.length>1?`<p class="ms"><small>Material sesuai</small>${esc(d.ms.join(' · '))}</p>`:''}<div class="kk">${go}<span class="no">${no} / ${nd}</span></div>`}
let tmKey='',infT=0;
const thumb=d=>d.ad?'<span class="adt">★★★★★</span>':d.mat?(d.img?`<img src="${esc(d.img)}" alt="" loading="lazy" draggable="false">`:swHtml(d)):d.ph&&d.ph.length||d.vid?`<img src="${esc(A.img((d.ph[0]||d.vid).id,PH?700:A.cardPx()))}" alt="" loading="lazy" decoding="async" draggable="false">`:`<div class="nkart">${A.art(d.e,d.k,d.prof,'NR'+d.si+'-'+d.ei)}</div>`;
/* bina benda tambahan tema: rel gambar kecil (pentas) atau senarai nama (senarai) */
function temaBina(T,g){let X=$('nktm');const perlu=T!=='asal'&&T!=='rata';root.classList.toggle('tmx',perlu);if(!perlu){if(X)X.remove();return}
 if(!X){X=document.createElement('div');X.id='nktm';$('nkdeck').appendChild(X)}
 X.innerHTML=`<div class="nkinf" id="nkinf"></div>${T==='pentas'?`<div class="nkrel"><div class="rl">${items.map((d,j)=>`<button type="button" tabindex="-1" data-ls="${j}" aria-label="${esc(d.ad?'Google Review':d.mat?d.n:d.e.n)}"></button>`).join('')}</div></div>`:T==='senarai'?`<div class="nkls"><i class="hl"></i><div class="rl">${items.map((d,j)=>`<button type="button" tabindex="-1" data-ls="${j}">${esc(d.ad?'★ Ulasan Google':d.mat?d.n:d.e.n)}</button>`).join('')}</div></div>`:''}`;X.dataset.i='-1'}
function temaIsi(T,g,first){const X=$('nktm');if(!X)return;const inf=$('nkinf'),d=items[I];
 if(T==='tindan')g.it=0;
 inf.style.cssText=`left:${g.il}px;width:${g.iw}px;`+(g.it==='auto'?'bottom:14px':`top:${g.it}px`);
 if(X.dataset.i!==String(I)){X.dataset.i=I;clearTimeout(infT);const isi=()=>{if(d)inf.innerHTML=infHtml(d);inf.classList.remove('out')};if(first||reduce)isi();else{inf.classList.add('out');infT=setTimeout(isi,200)}}
 const rl=X.querySelector('.rl');if(!rl)return;[...rl.children].forEach((b,j)=>b.classList.toggle('on',j===I));
 if(T==='pentas'){const bw=g.r*1.75,sp=bw+10,rw=g.W-g.M*2,vis=Math.floor(rw/sp);rl.parentElement.style.cssText=`left:${g.M}px;width:${rw}px;height:${g.r}px`;rl.style.setProperty('--bw',bw+'px');
  const top=Math.max(0,Math.min(items.length-vis,I-2));rl.style.transform=`translateX(${-top*sp}px)`;
  /* gambar kecil: guna gambar kad yang sama (dah tersimpan), dimuat bila nampak sahaja */
  for(let j=Math.max(0,top-1);j<Math.min(items.length,top+vis+1);j++){const b=rl.children[j];if(b&&!b.firstChild)b.innerHTML=thumb(items[j])}}
 else{const lh=Math.max(36,Math.min(48,g.H/6)),lt=0,vis=Math.floor((g.H-lt)/lh),top=Math.max(0,Math.min(items.length-vis,I-Math.floor(vis/2))),L=rl.parentElement;L.style.cssText=`left:${g.M}px;top:${lt}px;width:${g.lw}px;height:${vis*lh}px;--lh:${lh}px`;
  rl.style.transform=`translateY(${-top*lh}px)`;L.firstChild.style.transform=`translateY(${(I-top)*lh}px)`}}
function place(first){const w=size(),W=innerWidth,gap=PH?w*.86:Math.max(w*.78,W*.22),T=TEMA(),g=GEO,LIM=PUDAR[T]?1:3;
 {const k=T+'|'+items.length+'|'+C+'|'+STY;if(tmKey!==k){tmKey=k;temaBina(T,g)}temaIsi(T,g,first)}
 cards.forEach((c,i)=>{const o=i-I,a=Math.abs(o);
  const [t,op]=T!=='asal'?tf(T,o,a,i,g):[PH?`translate(-50%,-50%) translateX(${o*gap}px) scale(${1-Math.min(a,2)*.1})`:`translate(-50%,-50%) translateX(${o*gap}px) translateZ(${-Math.min(a,3)*110}px) rotateY(${-Math.sign(o)*Math.min(a,1)*(TVD?22:26)}deg) scale(${1-Math.min(a,2)*.08})`,a>2?0:1];
  if(a<=Math.max(2,LIM)){const im=c.querySelector('.im>img[data-src]');if(im){im.src=im.dataset.src;im.removeAttribute('data-src');
   /* kerangka: kilau lembut sementara gambar dimuat, kemudian gambar pudar masuk */
   if(!(im.complete&&im.naturalWidth)){const bx=im.parentElement;bx.classList.add('ld');im.onload=im.onerror=()=>bx.classList.remove('ld')}}}
  /* kad jauh: jangan dilukis langsung (dulu 20+ lapisan GPU walaupun tak nampak) */
  /* kad yang kekal jauh: tiada animasi (dulu semua 28 kad bergerak setiap tekan) */
  const jauh=!first&&a>LIM&&c.classList.contains('off');c.classList.toggle('off',a>LIM)
  if(first||jauh)c.style.transition='none';else if(c.style.transition)c.style.transition='';c.style.transform=t;c.style.opacity=op;c.classList.toggle('far',a===2&&T==='asal');c.classList.toggle('side',a>0);c.style.zIndex=T==='tindan'&&o<0?30:20-a;c.tabIndex=a?-1:0;c.setAttribute('aria-hidden',a>1?'true':'false');c.classList.toggle('on',a===0);
  if(first){void c.offsetWidth;c.style.transition=''}});
 {const nd=items.filter(x=>!x.ad).length,cur=items[I];$('nkcount').textContent=!items.length?'':cur&&cur.ad?'Google Review':`${items.slice(0,I+1).filter(x=>!x.ad).length} / ${nd}`}qrSync();if(window.MYRUkir)MYRUkir.semak();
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
 if(d.ad){hbSlide(`<div class="nkc rvad rvhb${window.MYRReview&&MYRReview.cls(d.no)==='rg-ukir'?' rg-ukir':''}">${window.MYRReview?MYRReview.hero(d.no):''}</div>`,fwd);const x=$('hbx');x.classList.remove('in');clearTimeout(x._t);x._t=setTimeout(()=>{x.innerHTML=`<div class="hbt">Suka hasil kerja kami?</div><div class="hbd">Ulasan anda membantu keluarga lain memilih dapur impian mereka.</div><button type="button" class="hbgo" data-hbgo tabindex="-1">Imbas kod QR</button>`;void x.offsetWidth;x.classList.add('in')},reduce?0:380);$('hbdt').innerHTML='<b>Google Review</b>';return}
 hbSlide(hbBg(d,I),fwd);
 const x=$('hbx');x.classList.remove('in');clearTimeout(x._t);
 x._t=setTimeout(()=>{x.innerHTML=`<div class="hbl">${d.e.thn?`<em>Siap ${esc(d.e.thn)}</em>`:''}<span>${esc(d.y.n)}${d.e.lok?' · '+esc(d.e.lok):''}</span></div><div class="hbt">${esc(d.e.n)}</div>${d.ms.length?`<div class="hbd">Material sesuai: ${esc(d.ms.join(' · '))}</div>`:''}<button type="button" class="hbgo" data-hbgo tabindex="-1">${EYE}Lihat detail</button>`;
  void x.offsetWidth;x.classList.add('in')},reduce?0:380);
 const dt=$('hbdt');dt.innerHTML=items.length<2?'':items.length<=14?items.map((_,j)=>`<i class="${j===I?'on':''}"></i>`).join(''):items[I]&&items[I].ad?'<b>Google Review</b>':`<b>${items.slice(0,I+1).filter(x=>!x.ad).length} / ${items.filter(x=>!x.ad).length}</b>`}
/* tukar kategori: garis merah meluncur, kad naik satu-satu dari tengah ke tepi */
function setCat(k){if(k===C)return;const M=window.MYRGerak,cb=()=>$('nkcats').querySelector('[aria-current=true]'),o=M&&M.line(cb());C=k;STY=-1;build();if(M)M.glide(cb(),o);
 if(!reduce&&!HB())cards.forEach((c,i)=>{const a=Math.abs(i-I);if(a>2||c.style.opacity==='0')return;const z=c.style.transform;c.animate([{opacity:0,transform:'translateY(26px) '+z},{opacity:1,transform:z}],{duration:360,delay:a*60,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})}

/* ---------- morph: panel bermula di atas kad, membesar (transform sahaja, licin di Mi Box) ---------- */
const BOX=()=>PH?{l:0,t:0,w:innerWidth,h:innerHeight}:{l:innerWidth*.05,t:innerHeight*.06,w:innerWidth*.9,h:innerHeight*.88};
const BACKI='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let MLIST=null;
function matOf(d){if(!MAT||!MAT.list||!d.k)return null;const k=MAT.keyFor?MAT.keyFor(d.k):d.k;if(!MLIST)MLIST=MAT.list();return MLIST.find(m=>m.k===k)||null}
/* isi panel: tab Gambar | Anatomi | 3D dalam lib/kad3d.js. Di sini: jalur gambar + video, dan data design */
const phDet=d=>d.mat?[]:[...(d.vids||[]),...(d.ph||[])]; /* video dulu: terus main bila detail dibuka */
function media(d){if(d.mat)return '';const ph=phDet(d);
 return ph.length?`<div class="strip" id="nkstrip">${ph.map((m,j)=>m.v?`<video src="${esc(A.vurl(m.id))}" poster="${esc(A.img(m.id,PH?1200:1800))}" muted loop playsinline preload="${j?'none':'auto'}" aria-label="Video ${esc(d.e.n)}"></video>`:`<img src="${esc(A.img(m.id,PH?1200:1800))}" alt="Gambar ${j+1} ${esc(d.e.n)}" ${j?'loading="lazy"':''} draggable="false">`).join('')}</div>${ph.length>1&&!TVD?(PH?`<div class="dots" id="nkdots">${ph.map((_,j)=>`<i class="${j?'':'on'}"></i>`).join('')}</div>`:`<button type="button" class="nv l" data-pv="-1" aria-label="Gambar sebelum">‹</button><button type="button" class="nv r" data-pv="1" aria-label="Gambar seterusnya">›</button>`):''}`:`<div class="nkart big">${A.art(d.e,d.k,d.prof,'NKD')}</div>`}
const KA={'g':0,'a':1,'3':2},KU=['g','a','3'];
function kadHtml(d){if(!MLIST)MLIST=MAT&&MAT.list&&K3?MAT.list():[];const m=d.mat?d:matOf(d),mi=m?MLIST.findIndex(x=>x.k===m.k):-1;asasT=d.mat?1:0;dalam=0;
 return K3.html({TV:TVD,PH,d:d.mat?null:d,ph:phDet(d),media:media(d),mats:MLIST,mi,asal:!!m,mn:d.mn||(m&&m.n)||'',nama:d.mat?d.n:d.e.n,sub:d.mat?'':catName(d.c)+' · '+d.y.n,ket:d.mat?'':d.e.t||'',projek:d.mat?'':projTx(d.e,1),
  qr:d.mat||PH?'':A.qrSvg(A.viewUrl(d.c,d.y,d.e)),qrM:k=>{const u=window.MYRMatLink?window.MYRMatLink(k):'';return u?A.qrSvg(u):''},img:A.img,sw:swHtml,pi:()=>pi,photo:i=>photoKe(i),media_:mediaMain,naik})}
/* sejarah browser: setiap tab lebih dalam = satu langkah Back */
let asasT=0,dalam=0;
function naik(t){const perlu=KA[t]-asasT;while(dalam<perlu){try{history.pushState({nkd:2+dalam},'')}catch(er){return}dalam++}}
/* masuk Anatomi atau 3D: video berhenti di tempatnya, balik ke Gambar: sambung */
function mediaMain(on){const s=$('nkstrip');if(!s)return;if(on)photoUi();else[...s.children].forEach(x=>{if(x.tagName==='VIDEO')x.pause()})}
/* gambar kad membesar jadi gambar panel (transform), latar panel pudar masuk (opacity), tulisan muncul akhir (.fade).
   Dulu guna clip-path yang dilukis semula setiap bingkai: berat di TV dan tablet */
const EASE0='cubic-bezier(.2,.8,.2,1)',EASE='cubic-bezier(.2,.8,.2,1)',MS=480;let MAN=[],MSX=MS;
/* cara kad dibuka ikut tema: roda naik dari kipas, menu bergerak dari gambar, kad bertindan terbuka macam pintu, lain-lain gambar membesar */
const BUKA={pentas:{ms:520},roda:{ms:700,e:'cubic-bezier(.3,1.25,.5,1)',f:(x,y,k)=>`translate(${x}px,${y+40}px) scale(${k})`},
 senarai:{ms:560,e:'cubic-bezier(.65,0,.25,1)',f:(x,y,k)=>`translate(${x}px,${y}px) scale(${k})`},
 tindan:{ms:680,e:EASE0,f:(x,y,k)=>`perspective(1400px) translate(${x}px,${y}px) scale(${k}) rotateY(-70deg)`}};
function morph(P,c,B,open){MAN.forEach(a=>{a.onfinish=null;a.cancel()});MAN=[];P.querySelectorAll('.nkpb').forEach(x=>x.remove());P.style.background='';P.style.boxShadow='';if(reduce)return;
 const G=BUKA[TEMA()]||{},ph=P.querySelector('.ph'),ci=(c.querySelector('.im')||c).getBoundingClientRect(),cs=getComputedStyle(P);MSX=open?G.ms||MS:G.f?380:MS;
 if(G.f&&ci.width){const B2=BOX(),f=G.f(ci.left+ci.width/2-B2.l-B2.w/2,ci.top+ci.height/2-B2.t-B2.h/2,ci.width/B2.w),a=P.animate([{transform:f,opacity:0},{opacity:1,offset:.3},{transform:'none',opacity:1}],{duration:MSX,easing:open?G.e:EASE,direction:open?'normal':'reverse',fill:'both'});MAN=[a];if(open)a.onfinish=()=>{a.cancel();MAN=[]};return}
 const b=document.createElement('div');b.className='nkpb';b.style.background=cs.backgroundColor;b.style.boxShadow=cs.boxShadow;P.prepend(b);P.style.background='none';P.style.boxShadow='none';
 const o={duration:MSX,easing:EASE,direction:open?'normal':'reverse',fill:'both'},end=[];
 end.push(b.animate([{opacity:0},{opacity:1}],{...o,duration:open?MS*.7:MS*.6}));
 if(ph){const pr=ph.getBoundingClientRect();if(pr.width&&pr.height&&ci.width){const k=Math.max(ci.width/pr.width,ci.height/pr.height);ph.style.transformOrigin='50% 50%';
  end.push(ph.animate([{transform:`translate(${(ci.left+ci.width/2)-(pr.left+pr.width/2)}px,${(ci.top+ci.height/2)-(pr.top+pr.height/2)}px) scale(${k})`},{transform:'none'}],o));
  const x=ph.querySelectorAll('.x,.nv,.pc,.dots');x.forEach(e=>end.push(e.animate([{opacity:0},{opacity:0,offset:.6},{opacity:1}],o)))}}
 MAN=end;if(open)end[Math.min(1,end.length-1)].onfinish=()=>{MAN.forEach(a=>a.cancel());MAN=[];b.remove();P.style.background='';P.style.boxShadow=''}}
let pushed=false,skip=0;const K3=window.MYRKad3D;
/* sambung leret/seret pada jalur gambar panel; k = gambar mula */
function wire(k){const s=$('nkstrip');pi=0;if(!s)return;if(k>0&&k<s.children.length){pi=k;s.scrollLeft=k*s.clientWidth;photoUi()}
 if(!PH){let mx=null;s.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){mx=e.clientX;e.preventDefault()}});s.addEventListener('pointerup',e=>{if(mx===null)return;const dx=e.clientX-mx;mx=null;if(Math.abs(dx)>40)photo(dx<0?1:-1)});s.addEventListener('pointerleave',()=>{mx=null});s.style.cursor='grab'}
 s.addEventListener('scroll',()=>{const k=Math.round(s.scrollLeft/Math.max(1,s.clientWidth));if(k!==pi){pi=k;photoUi()}},{passive:true});
 /* video: tekan untuk buka/tutup bunyi */
 s.addEventListener('click',e=>{const v=e.target.closest('video');
  /* phone: tekan gambar = buka gambar penuh (boleh swipe & zoom) */
  if(!v){const d=items[I];if(PH&&A.gal&&d&&!d.mat&&d.ph&&d.ph.length&&e.target.closest('img'))A.gal([...d.ph,...(d.vids||[])],d.e.n,pi);return}v.muted=!v.muted;if(!v.muted){const q=v.play();if(q&&q.catch)q.catch(()=>{})}A.toast(v.muted?'Bunyi video ditutup':'Bunyi video dibuka')});
 photoUi()}
function openDet(i){const c=cards[i],d=items[i];if(!c||!d||from)return;if(d.ad){if(window.MYRReview)MYRReview.open();return}from=c;pi=0;const P=$('nkp'),B=BOX(),r=c.getBoundingClientRect();
 P.innerHTML=kadHtml(d);P.className='nkp kad';Object.assign(P.style,{left:B.l+'px',top:B.t+'px',width:B.w+'px',height:B.h+'px',transition:'none',transform:'none'});
 c.style.visibility='hidden';$('nkdet').classList.add('on');$('nkdet').setAttribute('aria-hidden','false');
 /* gambar kad jadi alas sementara gambar besar dimuat */
 {const a=c.querySelector('.im>img'),b=P.querySelector('.strip>img');if(a&&b&&a.currentSrc&&+(c.dataset.p||0)===0){b.style.background=`url("${a.currentSrc}") center/cover`}}
 root.classList.add('buka');K3.mula();
 morph(P,c,B,true);
 {const p0=+c.dataset.p||0;wire(p0?p0+((d.vids||[]).length):0)} /* gambar ke-2 dst: buka gambar sama; gambar utama: mula dengan video */
 try{history.pushState({nkd:1},'');pushed=true}catch(er){pushed=false}
 setTimeout(()=>{if(TVD)P.focus({preventScroll:true});else{const x=P.querySelector('.x');x&&x.focus({preventScroll:true})}},reduce?20:480)}
function closeDet(fromPop){if(!from)return;const c=from,P=$('nkp'),B=BOX();
 {const n=(pushed?1:0)+dalam;if(n){skip++;try{history.go(-n)}catch(er){skip--}}}pushed=false;dalam=0;K3.tutup();root.classList.remove('buka');
$('nkdet').classList.add('closing');$('nkdet').classList.remove('on');$('nkdet').setAttribute('aria-hidden','true');
 morph(P,c,B,false);
 setTimeout(()=>{c.style.visibility='';$('nkdet').classList.remove('closing');P.innerHTML='';P.removeAttribute('style');from=null;if(TVD||kb)c.focus({preventScroll:true})},reduce?20:MSX+30)}
function photoUi(){const s=$('nkstrip');if(!s)return;const L=s.children.length;[...s.children].forEach((x,j)=>{if(x.tagName!=='VIDEO')return;if(j===pi&&K3.tab==='g'){x.preload='auto';const q=x.play();if(q&&q.catch)q.catch(()=>{})}else x.pause()});if(from&&K3.tab==='g')K3.tanda();const ds=$('nkdots');if(ds)[...ds.children].forEach((x,j)=>x.classList.toggle('on',j===pi))}
function photo(dir){const s=$('nkstrip');if(!s)return;const L=s.children.length;if(L<2)return;photoKe((pi+dir+L)%L)}
function photoKe(i){const s=$('nkstrip');if(!s)return;const L=s.children.length;pi=(i+L)%L;s.scrollTo({left:pi*s.clientWidth,behavior:reduce?'auto':'smooth'});photoUi()}
function act(a){const d=items[I];if(!d)return;
 if(a==='ubah'){const keep={...d},rep=pushed,dl=dalam;pushed=false;dalam=0;if(dl){skip++;try{history.go(-dl)}catch(er){skip--}}
  const buka=()=>{instantClose();A.open(keep.c,keep.si,keep.ei,rep);hide()};if(dl)setTimeout(buka,90);else buka();return} /* ganti entri history panel, jangan history.back (tak segerak) */
 if(a==='share'){A.share(d.c,d.y,d.e);return}
 if(a==='mshare'){if(window.MYRMatShare)window.MYRMatShare((K3.mat||d).k)}}
function instantClose(){if(!from)return;const c=from;K3.tutup();root.classList.remove('buka');if(pushed){pushed=false;skip++;try{history.back()}catch(er){skip--}}c.style.visibility='';$('nkdet').classList.remove('on','closing');$('nkdet').setAttribute('aria-hidden','true');$('nkp').innerHTML='';$('nkp').removeAttribute('style');MAN=[];from=null}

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
root.addEventListener('click',e=>{poke();const b=e.target.closest('button');if(!b)return;if(from&&K3.klik(b))return;
 if(b.hasAttribute('data-hbgo')){openDet(I);return}
 if(b.dataset.ls!==undefined){go(+b.dataset.ls);return}
 if(b.hasAttribute('data-buka')){openDet(I);return}
 if(b.dataset.hb){go(I+ +b.dataset.hb);return}
 if(b.dataset.c){setCat(b.dataset.c);return}
 if(b.dataset.s!==undefined){STY=+b.dataset.s;build();return}
 if(b.closest('[data-close]')||b.hasAttribute('data-close')){closeDet();return}
 if(b.dataset.pv){photo(+b.dataset.pv);return}
 if(b.dataset.a){act(b.dataset.a);return}
 if(b.id==='nkset'){const s=document.getElementById('set');if(s)s.click()}});
$('nkdet').addEventListener('click',e=>{if(e.target.classList.contains('scrim'))closeDet()});
['wheel'].forEach(ev=>$('nkdeck').addEventListener(ev,e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>20){poke();const t=Date.now();if(t-(root._w||0)>350){root._w=t;go(I+(e.deltaX>0?1:-1))}}},{passive:true}));
addEventListener('popstate',e=>{if(from&&A.galPop&&A.galPop()){e.stopImmediatePropagation();return}if(skip>0){skip--;e.stopImmediatePropagation();return}if(from&&!root.hidden){if(K3.zum){K3.balik();try{history.pushState({nkd:9},'')}catch(er){}}else if(dalam>0){dalam--;if(!K3.balik())closeDet(true)}else{pushed=false;closeDet(true)}e.stopImmediatePropagation()}},true);
/* dua baris di bawah: gaya (atas) dan kategori (dock). zone: deck | sty | dock */
const rowEl=z=>z==='sty'?$('nksty'):$('nkcats');
function dockBtns(z){const r=rowEl(z||zone);return r&&!r.hidden?[...r.querySelectorAll('button')]:[]}
function curIdx(z){const bs=dockBtns(z);return Math.max(0,bs.findIndex(b=>b.getAttribute(z==='sty'?'aria-pressed':'aria-current')==='true'))}
function enter(z){zone=z;dk=z==='deck'?0:curIdx(z);dockFocus();place();if(TVD){root.dataset.zone=z;keysUp()}}
/* TV (cadangan B): petunjuk remote ikut baris semasa. Susunan atas ke bawah: Kategori → Kad → Gaya */
function keysUp(){const rs=$('nkrls');if(rs)rs.hidden=!hasSty();const el=$('nkkeys');if(!el)return;const K=(a,b)=>`<span><kbd>${a}</kbd>${b}</span>`;
 el.innerHTML=zone==='deck'?K('◀ ▶','Tukar design')+K('OK','Buka')+K('▲','Kategori')+(hasSty()?K('▼','Gaya'):'')
  :zone==='dock'?K('◀ ▶','Pilih kategori')+K('OK','Buka')+K('▼',C==='mat'?'Kembali ke material':'Kembali ke design')
  :K('◀ ▶','Pilih gaya')+K('OK','Tapis')+K('▲',C==='mat'?'Kembali ke material':'Kembali ke design')}
function dockFocus(){root.querySelectorAll('.nksty button,.nkdock button').forEach(b=>b.classList.remove('kf'));if(zone==='deck')return;const b=dockBtns()[dk];if(!b)return;b.classList.add('kf');try{b.focus({preventScroll:true})}catch(er){}
 if(zone==='sty'){const r=$('nksty'),x=b.offsetLeft-(r.clientWidth-b.offsetWidth)/2;r.scrollTo?r.scrollTo({left:x,behavior:'smooth'}):(r.scrollLeft=x)}}
function hasSty(){const r=$('nksty');return !PH&&!!r&&!r.hidden&&r.children.length>0}
addEventListener('keydown',e=>{if(root.hidden)return;
 if(window.MYRReview&&MYRReview.isOpen())return; /* paparan ulasan terbuka: kekunci milik review.js */
 if(window.MYRMaterial&&document.documentElement.classList.contains('mx-on'))return;
 if(document.querySelector('.sheet:not([hidden]),#gal:not([hidden])'))return;
 const k=e.key;poke();kb=true;
 if(from){const P=$('nkp'),c=e.keyCode,ae=document.activeElement,X={19:'ArrowUp',20:'ArrowDown',21:'ArrowLeft',22:'ArrowRight',23:'Enter',66:'Enter',4:'Escape'},kk=!k||k==='Unidentified'?X[c]:k,bt=!TVD&&ae&&ae.closest&&ae.closest('#nkp button');
  if(kk==='Escape'||kk==='Backspace'||kk==='GoBack'||kk==='BrowserBack'){if(!e.repeat&&!K3.balik())closeDet();e.preventDefault()}
  else if(kk==='Tab'){const f=[...P.querySelectorAll('button')].filter(x=>!x.disabled&&x.tabIndex>=0&&x.getClientRects().length);if(f.length&&!TVD){const j=f.indexOf(ae),n=e.shiftKey?(j<=0?f.length-1:j-1):(j<0||j===f.length-1?0:j+1);f[n].focus({preventScroll:false})}e.preventDefault()}
  else if(TVD){if(e.repeat&&(kk==='Enter'||kk===' ')||K3.kunci(kk))e.preventDefault()}
  else if((kk==='Enter'||kk===' ')&&bt){}
  else if((kk==='ArrowLeft'||kk==='ArrowRight')&&K3.kunci(kk))e.preventDefault()
  else if(kk==='ArrowDown'||kk==='ArrowUp'){const d=P.querySelector('.krs'),q=d&&d.scrollHeight>d.clientHeight+4?d:P.querySelector('.kbd');if(q)q.scrollBy({top:(kk==='ArrowUp'?-1:1)*q.clientHeight*.45,behavior:reduce?'auto':'smooth'});e.preventDefault()}
  e.stopImmediatePropagation();return}
 if(zone==='deck'){
  if(k==='ArrowRight'){go(I+1);e.preventDefault()}else if(k==='ArrowLeft'){go(I-1);e.preventDefault()}
  else if(k==='ArrowDown'){if(TVD||!PH){if(hasSty())enter('sty')}else enter(hasSty()?'sty':'dock');e.preventDefault()}
  else if(k==='Enter'||k===' '){const t=document.activeElement;if(t&&t!==document.body&&!t.closest('.nkc')&&t.closest('button,a,input,select,textarea,summary,label,[tabindex]'))return;openDet(I);e.preventDefault()}else if(k==='ArrowUp'){if(TVD||!PH)enter('dock');e.preventDefault()}else return}
 else{const bs=dockBtns();
  if(k==='ArrowRight'){dk=Math.min(bs.length-1,dk+1);dockFocus();e.preventDefault()}else if(k==='ArrowLeft'){dk=Math.max(0,dk-1);dockFocus();e.preventDefault()}
  else if((TVD||!PH)&&k==='ArrowDown'){if(zone==='dock'){enter('deck');if(cards[I])cards[I].focus({preventScroll:true})}e.preventDefault()}
  else if((TVD||!PH)&&k==='ArrowUp'&&zone==='dock')e.preventDefault()
  else if(k==='ArrowDown'){if(zone==='sty')enter('dock');e.preventDefault()}
  else if(k==='ArrowUp'&&zone==='dock'&&hasSty()){enter('sty');e.preventDefault()}
  else if(k==='ArrowUp'||k==='Escape'||k==='Backspace'){enter('deck');if(cards[I])cards[I].focus({preventScroll:true});e.preventDefault()}
  else if(k==='Enter'||k===' '){const b=bs[dk];if(b){const z=zone,key=b.dataset.c||b.dataset.s;b.click();if(z==='sty'&&!hasSty())z='dock';zone=z;dk=Math.max(0,dockBtns().findIndex(x=>(x.dataset.c||x.dataset.s)===key));dockFocus()}e.preventDefault()}else return}
 e.stopImmediatePropagation()},true);
addEventListener('resize',()=>{if(root.hidden)return;logoTengah();place(true);if(from){const P=$('nkp'),B=BOX();Object.assign(P.style,{left:B.l+'px',top:B.t+'px',width:B.w+'px',height:B.h+'px'})}});

/* ---------- gambar dalam kad tengah tukar sendiri (ikut 'Tukar gambar' di Settings) ---------- */
const SLIDE=()=>{const v=+A.TV.slide;return (v>=1.5&&v<=30?v:4)*1000};
const allPics=()=>A.TV.allPics!==0&&A.TV.allPics!=='0';
let picT=Date.now(),picCard=null;
setInterval(()=>{if(root.hidden||from||document.hidden)return;const c=cards[I],d=items[I];
 if(c!==picCard){picCard=c;picT=Date.now();return}
 if(!c||!d||d.mat||!d.ph||d.ph.length<2||Date.now()-picT<SLIDE())return;picT=Date.now();
 const im=c.querySelector('.im');const k=((+c.dataset.p||0)+1)%d.ph.length;c.dataset.p=k;
 if(HB()){const u=A.img(d.ph[k].id,TVD?1600:1800),q=new Image();q.onload=()=>{if(items[I]===d&&HB())hbSlide(`<img src="${esc(u)}" alt="" decoding="async" draggable="false">`,true)};q.src=u}
 const n=new Image();n.alt='';n.draggable=false;n.decoding='async';n.src=A.img(d.ph[k].id,PH?700:A.cardPx());
 /* gambar baru menolak gambar lama ke tepi */
 const done=()=>{const old=[...im.querySelectorAll(':scope>img')],rm=()=>old.forEach(x=>x.remove());im.classList.remove('ld');im.insertBefore(n,im.querySelector('.n'));
  if(reduce)rm();else{const o={duration:520,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'};old.forEach(x=>x.animate([{transform:'none'},{transform:'translateX(-100%)'}],o));n.animate([{transform:'translateX(100%)'},{transform:'none'}],{...o,fill:'backwards'}).onfinish=rm;setTimeout(rm,900)}
  const nx=d.ph[(k+1)%d.ph.length];if(nx){const q=new Image();q.src=A.img(nx.id,PH?700:A.cardPx())}};
 if(n.complete)done();else{n.onload=done;n.onerror=()=>{}}},500);

/* ---------- TV / web: gerak sendiri bila tiada orang guna (ikut masa berhenti di Settings) ---------- */
if(!PH)setInterval(()=>{if(root.hidden||from||document.hidden)return;if(window.MYRReview&&MYRReview.isOpen()){autoT=Date.now();return}if(document.querySelector('.sheet:not([hidden]),#tmp'))return;
 let hold=Math.max(2,+(A.TV.hold)||6)*1000;{const d=items[I];if(allPics()&&d&&d.ph&&d.ph.length>1)hold=Math.max(hold,d.ph.length*SLIDE())}if(Date.now()-lastIn<Math.max(15000,+(A.TV.hold)*1000||0))return;
 if(Date.now()-autoT<hold)return;if(window.MYRUkir&&MYRUkir.sibuk())return;/* biar iklan ukiran habis sekali */autoT=Date.now();if(items.length>1){if(zone!=='deck'){zone='deck';dockFocus()}I=(I+1)%items.length;place()}},1000);

{let ht=0;const lg=root.querySelector('.nklogo');lg.addEventListener('pointerdown',()=>{clearTimeout(ht);ht=setTimeout(()=>{const b=document.getElementById('set');if(b)b.click()},3000)});['pointerup','pointerleave','pointercancel'].forEach(ev=>lg.addEventListener(ev,()=>clearTimeout(ht)))}
window.MYRNK={
 back:()=>{if(root.hidden)return false;if(from){if(!K3.balik())closeDet();return true}if(zone!=='deck'){enter('deck');return true}return false},
 shown:p=>{show();if(p&&p.c&&p.c!==C){C=p.c;STY=-1;build()}if(p){const j=items.findIndex(d=>d.c===p.c&&d.si===p.si&&d.ei===p.ei);if(j>=0){I=j;place(true)}}lastIn=Date.now();if(TVD&&cards[I])cards[I].focus({preventScroll:true})},
 idle:()=>!root.hidden&&!from&&Date.now()-lastIn>60000,
 langkah:()=>{if(!root.hidden&&!from&&items.length){if(zone!=='deck')enter('deck');I=(I+1)%items.length;place()}},
 refresh:()=>{logoTetap();if(!root.hidden&&!from)build(true)},logo:logoTetap};
/* ---------- logo MYR hidup ikut musim (lib/logo.js): dimuat selepas skrin siap, supaya app buka laju. Tulisan biasa kekal kalau gagal ----------
   Jam logo berhenti bila kad, 360, Material, Settings atau ulasan terbuka, dan sambung dari tempat yang sama. */
const logoRehat=()=>root.hidden||!!from||/\b(mx-on|vr-on|rv-penuh|tm-on)\b/.test(document.documentElement.className)||!!(window.MYRReview&&MYRReview.isOpen())||!!document.querySelector('.sheet:not([hidden]),#gal:not([hidden])');
const logoGaris=()=>root.classList.contains('lt')||root.classList.contains('hb');
function logoTetap(){const L=window.MYRLogo||(lwSiap?KERJA:null),c=A.TV.logo||{};if(!L)return;L.tetap(window.MYRMusim?MYRMusim.tetapan(c):c);const on=c.on!==0,cv=$('nkmyr');cv.hidden=!on;if(root.classList.contains('myr')!==on){root.classList.toggle('myr',on);window.dispatchEvent(new Event('resize'))}/* ruang gambar berubah, ukur semula */if(on)logoTengah();if(on)L.pasang(cv,{sibuk:logoRehat,garis:logoGaris})}
/* logo duduk tengah-tengah antara dinding kiri dan tulisan kategori pertama */
function logoTengah(){const b=root.querySelector('.cats button');if(PH||!b)return;const r=document.createRange();r.selectNodeContents(b);const x=r.getBoundingClientRect().left;if(x>80)root.style.setProperty('--lx',Math.round(x/2)+'px')}
document.fonts&&document.fonts.ready.then(()=>logoTengah());
/* TV: logo dilukis dalam pekerja sendiri (lib/logo-kerja.js), supaya kad kekal licin walaupun logo sentiasa bergerak.
   TV lama yang tak sokong, atau pekerja gagal: cara lama di bawah (logoMuat) */
let LW=null,lwSiap=false,lwCv=null,lwAkhir='',lwT=0,lwBoleh=TVD&&!reduce&&!!window.Worker&&!!HTMLCanvasElement.prototype.transferControlToOffscreen;
function lwKeadaan(){if(!lwSiap||!lwCv)return;const m={sibuk:document.hidden||lwCv.hidden||logoRehat(),garis:logoGaris()},k=m.sibuk+'|'+m.garis;if(k===lwAkhir)return;lwAkhir=k;LW.postMessage(m)}
const KERJA={tetap:t=>LW.postMessage({tetapan:t}),
 pasang(cv){if(lwCv===cv){lwKeadaan();return}lwCv=cv;cv.width=380;cv.height=332;/* nisbah untuk TV yang tak kenal aspect-ratio */
  const w=cv.clientWidth,o=cv.transferControlToOffscreen();LW.postMessage({cv:o,w,dpr:devicePixelRatio||1,garis:logoGaris(),sibuk:logoRehat()},[o]);
  if('ResizeObserver' in window)new ResizeObserver(()=>{if(LW&&lwCv===cv&&cv.clientWidth)LW.postMessage({w:cv.clientWidth})}).observe(cv);
  lwT=setInterval(lwKeadaan,200);document.addEventListener('visibilitychange',lwKeadaan)}};
function lwGagal(){if(!lwBoleh)return;lwBoleh=lwSiap=false;clearInterval(lwT);if(LW)LW.terminate();LW=null;
 /* canvas yang dah diserah kepada pekerja tak boleh diguna semula: ganti dengan yang baru */
 if(lwCv){const n=lwCv.cloneNode(false);lwCv.replaceWith(n);lwCv=null}logoMuat()}
function mulaKerja(){const had=setTimeout(lwGagal,15000);
 try{LW=new Worker('lib/logo-kerja.js')}catch(e){clearTimeout(had);lwGagal();return}
 LW.onerror=()=>{clearTimeout(had);lwGagal()};
 LW.onmessage=e=>{if(!e.data.siap)return;clearTimeout(had);window.KAL=e.data.KAL;lwSiap=true;try{logoTetap()}catch(x){lwGagal()}}}
function logoMuat(){if(window.MYRLogo||lwSiap){logoTetap();return}if(lwBoleh){if(!LW)mulaKerja();return}const m=(f,ok)=>{const s=document.createElement('script');s.src=f;s.onload=ok;s.onerror=()=>s.remove();document.head.appendChild(s)};m('lib/cara.js',()=>m('lib/mtv.js',()=>m('lib/logo.js',logoTetap)))}
setTimeout(logoMuat,TVD?1800:900);
build();show();if(TVD&&cards[I])cards[I].focus({preventScroll:true});
})();
