/* Tema paparan karusel: senarai, contoh kecil bergerak (Settings), dan pemilih penuh skrin di TV.
   TV: pilih dari remote, skrin sebenar di belakang terus bertukar. OK = guna, Back = kekal tema lama. */
(()=>{
const L=[['asal','Karusel asal','Kad condong kiri dan kanan'],['rata','Kad rata','Kad sebaris, jarak kemas'],['pentas','Pentas besar','Satu gambar besar, gambar kecil di bawah'],['h','Penuh skrin','Gambar penuhkan skrin'],['senarai','Menu nama','Senarai nama di kiri, gambar di kanan'],['tindan','Kad bertindan','Timbunan kad, kad depan terbang keluar'],['roda','Kipas','Kad berpusing macam roda di bawah']];
const N=5,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let I=0;
/* contoh kecil 160 x 90: guna gerakan yang sama dengan tema sebenar (lib/baru.js) */
const thumb=k=>`<span class="tmt t-${k}" data-tm="${k}" aria-hidden="true"><s></s>${'<i></i>'.repeat(N)}<u></u></span>`;
const PUD={pentas:1,h:1,senarai:1},ROT=[-6,5,-3,7,-5];
function lukis(e,first){const T=e.dataset.tm;[...e.querySelectorAll('i')].forEach((c,j)=>{let o=((j-I)%N+N)%N;if(o>2&&T!=='tindan')o-=N;if(T==='tindan'&&o===N-1)o=-1;const a=Math.abs(o),d=+c.dataset.o,lompat=first||Math.abs(d-o)>1;c.dataset.o=o;
  const t=PUD[T]?'none':T==='rata'?`translateX(${o*50}px) scale(${a?.86:1})`:T==='roda'?`translateY(150px) rotate(${o*15}deg) translateY(-150px) scale(${a?1:1.12})`:T==='tindan'?(o<0?'translate(-120px,8px) rotate(-14deg)':`translateY(${o*4}px) scale(${1-o*.05}) rotate(${o?ROT[j]:0}deg)`):`translateX(${o*36}px) scale(${1-a*.13})`;
  c.style.transition=lompat?'none':'';c.style.transform=t;c.style.opacity=PUD[T]?(a?0:1):T==='tindan'?(o<0||o>2?0:1):a>1?(lompat?0:.5):a?.6:1;c.style.zIndex=o<0&&T==='tindan'?9:8-a});
 if(T==='senarai')e.querySelector('s').style.transform=`translateY(${I*13}px)`}
const semua=()=>P?P.querySelectorAll('.on .tmt'):document.querySelectorAll('#setbody .tmt');
/* seketika lepas Settings dilukis semula, letak kad di tempatnya */
new MutationObserver(()=>document.querySelectorAll('.tmt:not([data-s])').forEach(e=>{e.dataset.s=1;lukis(e,true)})).observe(document.body,{childList:true,subtree:true});
setInterval(()=>{if(document.hidden||reduce)return;const S=semua();if(!S.length)return;I=(I+1)%N;S.forEach(e=>lukis(e))},1500);
/* ---------- halaman Settings ---------- */
function halaman(v,tv){const c=+v.cerah?1:0;
 return `<div class="ed"><h3>Tema paparan</h3><p class="mut">${tv?'Untuk TV ini sahaja. Kalau staff tukar tema dari phone, TV ikut yang baru.':'Untuk TV, tablet dan web. Phone kekal kad.'}</p>${tv?'<button type="button" class="btn dark" data-temapilih>Pilih tema di skrin</button><p class="mut">Jalan pintas remote: di karusel, tahan ▲ selama 2 saat.</p>':
 `<div class="tmg${c?' lt':''}">${L.map(([k,n,t])=>`<div class="tmk${v.theme===k?' on':''}">${thumb(k)}<b>${n}</b><small>${t}</small><button type="button" class="btn ${v.theme===k?'dark':'ghost'}" data-tema="${k}" aria-pressed="${v.theme===k}">${v.theme===k?'Sedang dipakai':'Guna'}</button></div>`).join('')}</div>
 <h3>Latar</h3><div class="spills" role="group" aria-label="Latar">${[[0,'Gelap'],[1,'Cerah']].map(([x,n])=>`<button type="button" class="spl" data-cerah="${x}" aria-pressed="${c===x}">${n}</button>`).join('')}</div>${v.theme==='h'?'<p class="mut">Tema Penuh skrin sentiasa gelap, sebab gambar jadi latar.</p>':''}`}</div>`}
/* ---------- TV: pilih sambil tengok skrin sebenar ---------- */
let P=null,f=0,asal=null,cuba=0,jalan=0,cerah=0;
const nama=()=>L.map(x=>x[0]);
function papar(){[...P.querySelectorAll('[data-tk]')].forEach((b,i)=>b.classList.toggle('on',i===f));const b=P.querySelector('.on');if(b)b.scrollIntoView({block:'nearest'});P.querySelectorAll('[data-tl]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.tl===cerah));P.classList.toggle('lt',!!cerah);
 clearTimeout(cuba);cuba=setTimeout(()=>{MYRApp.cubaTema(nama()[f],cerah)},180)}
function buka(){if(P||!window.MYRNK||!window.MYRApp)return;const v=MYRApp.TV;asal={t:v.theme,c:+v.cerah?1:0};cerah=asal.c;f=Math.max(0,nama().indexOf(asal.t));
 P=document.createElement('div');P.className='tmp';P.id='tmp';P.setAttribute('role','dialog');P.setAttribute('aria-label','Pilih tema');
 P.innerHTML=`<h2>Pilih tema</h2><p class="tml"><span>Latar</span><button type="button" data-tl="0" tabindex="-1">Gelap</button><button type="button" data-tl="1" tabindex="-1">Cerah</button></p><div class="tms">${L.map(([k,n])=>`<button type="button" data-tk="${k}" tabindex="-1">${thumb(k)}<span><b>${n}</b>${k===asal.t?'<small>Sedang dipakai</small>':''}</span></button>`).join('')}</div><p class="tmh"><kbd>▲ ▼</kbd>Tema <kbd>◀ ▶</kbd>Latar<br><kbd>OK</kbd>Guna <kbd>Back</kbd>Batal</p>`;
 document.body.appendChild(P);document.documentElement.classList.add('tm-on');document.documentElement.style.setProperty('--tmk',(innerWidth-264)/innerWidth);if(MYRNK.langkah)MYRNK.langkah();P.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;if(b.dataset.tl){cerah=+b.dataset.tl;papar()}else{const i=nama().indexOf(b.dataset.tk);if(i===f)tutup(true);else{f=i;papar()}}});
 papar();jalan=setInterval(()=>MYRNK.langkah&&MYRNK.langkah(),2600)}
function tutup(guna){if(!P)return;clearTimeout(cuba);clearInterval(jalan);P.remove();P=null;document.documentElement.classList.remove('tm-on');
 if(guna)MYRApp.simpanTema(nama()[f],cerah);else MYRApp.cubaTema(asal.t,asal.c)}
let tahan=0;
addEventListener('keyup',()=>{tahan=0},true);
addEventListener('keydown',e=>{const k=e.key,c=e.keyCode;
 if(P){e.preventDefault();e.stopImmediatePropagation();
  if(k==='ArrowDown'||k==='ArrowUp'){if(tahan)return;f=(f+(k==='ArrowDown'?1:-1)+L.length)%L.length;papar()}
  else if(k==='ArrowLeft'||k==='ArrowRight'){cerah=k==='ArrowRight'?1:0;papar()}
  else if((k==='Enter'||k===' '||c===23)&&!e.repeat)tutup(true);
  else if(k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack'||c===4)tutup(false);return}
 /* jalan pintas: tahan ▲ 2 saat di karusel TV */
 if(k!=='ArrowUp'||!document.documentElement.classList.contains('tv')){tahan=0;return}
 const nk=document.getElementById('nk');if(!nk||nk.hidden||nk.classList.contains('buka')||document.querySelector('.sheet:not([hidden]),#matx:not([hidden]),html.vr-on')||window.MYRReview&&MYRReview.isOpen()){tahan=0;return}
 if(!e.repeat||!tahan){if(!e.repeat)tahan=Date.now();return}if(Date.now()-tahan>1800){buka();e.preventDefault();e.stopImmediatePropagation()}},true);
window.MYRTema={L,halaman,buka,terbuka:()=>!!P,batal:()=>{if(!P)return false;tutup(false);return true}};
})();
