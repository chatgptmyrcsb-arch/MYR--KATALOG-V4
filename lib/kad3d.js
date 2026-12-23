/* Model 3D material DI DALAM kad besar karusel (lib/baru.js): Gambar kabinet → Anatomi → 3D, semua dalam kad yang sama.
   Guna enjin yang sama dengan skrin Material (lib/mat3d.js). Hanya melukis bila ada pergerakan. */
(()=>{
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,TV=document.documentElement.classList.contains('tv');
const BACK='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* pilihan profil dan warna diingat bagi setiap material selagi app terbuka */
const PILIH={};let m=null,hi=-1,row=0,raf=0,open=0,openT=0,zm=1.3,last=0,need=0,t0=0,siap=false,tok=0;
const U={y:0,p:0,z:1,yT:0,pT:0,zT:1};
const $=id=>document.getElementById(id),S=()=>PILIH[m.k]||(PILIH[m.k]={p:0,c:-1});
const baris=()=>['L',...(m.pf.length>1?['P']:[]),...(m.cols.length>1?['C']:[])];
const sw=c=>`background:${esc(c[1])}${c[3]?` url('https://drive.google.com/thumbnail?id=${encodeURIComponent(c[3])}&sz=w200') center/cover`:''}`;
function html(x){m=x;hi=-1;row=0;const s=S();
 return `<div class="ph mat d3"><div class="k3s" id="k3s"></div><div class="k3p" id="k3p" aria-hidden="true">${m.ly.map((_,i)=>`<i>${i+1}</i>`).join('')}</div></div>
 <div class="bd"><div class="fade"><h2>${esc(m.n)}</h2><div class="s">+ ${esc(m.core)} · model 3D</div>
 <div class="k3r" data-r="L"><p>Lapisan</p><div class="k3n">${m.ly.map((l,i)=>`<button type="button" data-k3l="${i}" aria-label="${esc(l[0])}">${i+1}</button>`).join('')}</div><div class="k3t" id="k3t" aria-live="polite"></div></div>
 ${m.pf.length>1?`<div class="k3r" data-r="P"><p>Profil pintu: <b id="k3pn"></b></p><div class="k3b">${m.pf.map((k,i)=>`<button type="button" data-k3f="${i}" aria-label="${esc(m.PROF[k])}"><img src="lib/img/prof/${k}-s.webp" alt=""></button>`).join('')}</div></div>`:''}
 ${m.cols.length>1?`<div class="k3r" data-r="C"><p>Contoh warna: <b id="k3cn"></b></p><div class="k3c">${m.cols.map((c,i)=>`<button type="button" data-k3c="${i}" aria-label="${esc(c[0])}"><i style="${sw(c)}"></i></button>`).join('')}</div></div>`:''}</div>
 <div class="acts fade"><button type="button" class="btn p" data-a="k3o" id="k3o">Rapatkan</button>${TV?'':`<button type="button" class="btn g" data-a="un3d">‹ Anatomi</button>`}</div>
 ${TV?'<p class="k3k"><kbd>▲ ▼</kbd>Baris <kbd>◀ ▶</kbd>Tukar <kbd>OK</kbd>Rapat / Pecah <kbd>Back</kbd>Anatomi</p>':''}</div>${TV?'':`<button type="button" class="x" data-a="un3d" aria-label="Balik ke anatomi">${BACK}</button>`}`}
function ui(){if(!m||!$('k3s'))return;const P=$('k3s').closest('.nkp'),s=S(),B=baris();
 P.querySelectorAll('.k3r').forEach(r=>r.classList.toggle('on',TV&&r.dataset.r===B[row]));
 const tanda=(a,v)=>P.querySelectorAll(`[${a}]`).forEach((b,i)=>b.setAttribute('aria-pressed',i===v));
 tanda('data-k3l',hi);tanda('data-k3f',s.p);tanda('data-k3c',s.c);
 const l=m.ly[hi];$('k3t').innerHTML=l?`<b>${esc(l[0])}</b><span>${esc(l[1])}</span>`:`<b>${m.ly.length} lapisan</b><span>Pilih nombor untuk tengok satu lapisan.</span>`;
 if($('k3pn'))$('k3pn').textContent=m.PROF[m.pf[s.p]]||'';if($('k3cn'))$('k3cn').textContent=s.c>=0?m.cols[s.c][0]:'Asal';
 $('k3o').textContent=openT?'Rapatkan':'Pecahkan lapisan';[...$('k3p').children].forEach((x,i)=>x.classList.toggle('on',i===hi))}
/* ---------- enjin ---------- */
const skrip=src=>new Promise((ok,x)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();x(Error('net'))};document.head.appendChild(s)});
let janji=null;
function muat(on){if(window.THREE&&window.MYR3D)return Promise.resolve();
 if(!janji)janji=(window.THREE?Promise.resolve():MYRMuat.ambil('lib/three.min.js',{size:608081,on:(d,s)=>janji.on&&janji.on(d,s)}).then(()=>skrip('lib/three.min.js'))).then(()=>window.MYR3D||skrip('lib/mat3d.js')).finally(()=>{janji=null});
 janji.on=on;return janji}
async function start(){const me=++tok,h=$('k3s');if(!h)return;siap=false;ui();const L=MYRMuat.besar(h,'Memuatkan model 3D');
 try{await muat((d,s)=>L.p(d,s))}catch(er){if(me===tok)L.gagal(()=>{L.siap();start()});return}
 if(me!==tok||!h.isConnected){L.siap();return}
 L.siap();if(!MYR3D.mount(h)){h.innerHTML=`<p class="k3x">Peranti ini tidak menyokong 3D.<br>Tekan Back untuk tengok anatomi.</p>`;$('k3p').hidden=true;return}
 MYR3D.ondirty=()=>kick(1200);MYR3D.onrestore=()=>{bina();kick(1200)};
 MYR3D.ondead=()=>{MYR3D.kill();siap=false;cancelAnimationFrame(raf);raf=0;const e=$('k3s');if(e)MYRMuat.besar(e,'Model 3D').gagal(()=>{e.innerHTML='';start()})};
 Object.assign(U,{y:0,p:0,z:1,yT:0,pT:0,zT:1});siap=true;t0=performance.now();open=0;zm=1.3;openT=0;saiz();bina();seret($('k3s').parentElement);
 kick(400);setTimeout(()=>{if(me===tok){openT=1;ui();kick(400)}},reduce?0:420)}
function saiz(){const h=$('k3s');if(!siap||!h)return;MYR3D.size(h.clientWidth,h.clientHeight,0);kick(200)}
function warna(kali1){const c=m.cols[S().c];if(c)MYR3D.setColor(c[1],!!c[2],!!kali1,c[3]?[`https://lh3.googleusercontent.com/d/${encodeURIComponent(c[3])}=w512`,`https://drive.google.com/thumbnail?id=${encodeURIComponent(c[3])}&sz=w512`]:'')}
function bina(){MYR3D.show(m.k,m.pf[S().p]);MYR3D.reset();warna(true)}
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
function lapis(i){hi=i;if(hi>=0)openT=1;ui();kick(400)}
function profil(i){const s=S();if(s.p===i)return;s.p=i;hi=-1;open=openT=0;if(siap)bina();ui();kick(900)}
function cat(i){S().c=i;hi=-1;openT=0;if(siap)warna();ui();kick(1500)}
function buka(){openT=openT?0:1;hi=-1;ui();kick(400)}
/* klik dalam kad. true = dah diurus */
function klik(b){const d=b.dataset,B=baris();if(d.a==='k3o'){buka();return true}
 if(d.k3l!==undefined){row=0;lapis(hi===+d.k3l?-1:+d.k3l);return true}
 if(d.k3f!==undefined){row=B.indexOf('P');profil(+d.k3f);return true}
 if(d.k3c!==undefined){row=B.indexOf('C');cat(+d.k3c);return true}return false}
/* remote: ▲▼ tukar baris, ◀▶ tukar pilihan. OK = butang Rapatkan / Pecahkan (sentiasa difokus) */
function kunci(k){const B=baris(),n=k==='ArrowRight'?1:k==='ArrowLeft'?-1:0;
 if(k==='ArrowDown'||k==='ArrowUp'){row=Math.max(0,Math.min(B.length-1,row+(k==='ArrowDown'?1:-1)));ui();const r=document.querySelector(`#nkp [data-r="${B[row]}"]`);if(r)r.scrollIntoView({block:'nearest'});return true}
 if(!n)return false;const s=S();
 if(B[row]==='L')lapis((hi+1+n+m.ly.length+1)%(m.ly.length+1)-1);
 else if(B[row]==='P')profil((s.p+n+m.pf.length)%m.pf.length);
 else cat(s.c<0?(n>0?0:m.cols.length-1):(s.c+n+m.cols.length)%m.cols.length);
 return true}
function stop(){tok++;siap=false;cancelAnimationFrame(raf);raf=0;if(window.MYR3D)MYR3D.ondirty=null}
addEventListener('resize',()=>requestAnimationFrame(saiz));
window.MYRKad3D={html,start,stop,klik,kunci};
})();
