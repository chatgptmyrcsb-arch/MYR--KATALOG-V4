/* Google Review: lencana bawah logo + kad ulasan dalam karusel (setiap 3 design) + paparan besar dengan QR.
   Web, phone, tablet dan TV. Berdiri sendiri: suntik CSS sendiri, guna qrcode() dari lib/qrcode.js. */
(()=>{
const LINK='https://search.google.com/local/writereview?placeid=ChIJn166oZSxtjEReX0oMuninD0';
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const G='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="rvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A3"/><stop offset=".5" stop-color="#FBBC05"/><stop offset="1" stop-color="#E08A00"/></linearGradient></defs><path fill="url(#rvg)" stroke="#C97A00" stroke-width=".5" d="M12 1.8l3.1 6.4 7 .9-5.1 4.9 1.3 7-6.3-3.4-6.3 3.4 1.3-7L1.9 9.1l7-.9z"/><path fill="#fff" opacity=".6" d="M12 3.6l2.3 4.8-4.5.6z"/></svg>';
const stars=(n,burst)=>'<span class="rvs">'+Array.from({length:n},(_,i)=>`<i style="--i:${i}">${STAR}${burst?'<b class="rvbu" aria-hidden="true">'+Array.from({length:8},(_,k)=>`<u style="--k:${k}"></u>`).join('')+'</b>':''}</i>`).join('')+'</span>';
const waves=n=>'<span class="rvw" aria-hidden="true">'+Array.from({length:n},(_,i)=>`<i style="--i:${i};--n:${n}"></i>`).join('')+'</span>';
/* habuk bintang terapung (kedudukan tetap supaya sama setiap kali) */
const dust=n=>'<span class="rvdust" aria-hidden="true">'+Array.from({length:n},(_,i)=>{const x=(i*37+11)%100,d=(i*53)%90/10,s=6+(i*7)%8,t=7+(i*13)%6;return `<i style="left:${x}%;--d:${d}s;--s:${s}px;--t:${t}s">✦</i>`}).join('')+'</span>';
const qr=t=>{try{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c} ${r}h1v1h-1z`;return `<svg viewBox="-2 -2 ${n+4} ${n+4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`}catch(e){return ''}};
const F='Inter,system-ui,sans-serif';

const css=`
@property --rva{syntax:'<angle>';inherits:false;initial-value:0deg}
/* ---------- lencana bawah logo ---------- */
.rvwrap{position:relative}
button.rvb.rvb{all:unset;box-sizing:border-box;position:absolute;left:0;top:calc(100% + 12px);display:grid;place-items:center;align-content:center;gap:4px;width:200px;height:60px;border-radius:16px;background:#fff;overflow:hidden;cursor:pointer;isolation:isolate;
 box-shadow:0 0 0 1px #0000000f,0 8px 24px -10px #0008;transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s ease-out}
@media(min-width:760px){button.rvb.rvb{top:calc(100% + 54px)}}
@media(max-width:759px){.rvwrap{position:static}button.rvb.rvb{left:auto;right:16px;top:calc(80px + env(safe-area-inset-top,0px));width:118px;height:44px;border-radius:12px;gap:2px}
 .rvb .rvrow>svg{width:14px;height:14px}.rvb .rvs i{width:11px;height:11px}.rvb .rvt{font-size:12px}.rvb .rvt-l{display:none}}
@media(min-width:760px){.rvb .rvt-s{display:none}}
@media(hover:hover){button.rvb.rvb:hover{transform:translateY(-2px)}}
button.rvb.rvb:active{transform:scale(.97)}
/* TV: lencana lebih besar supaya nampak dari jauh */
html.tv button.rvb.rvb{width:176px;height:50px;border-radius:14px;gap:3px;top:calc(100% + 8px)}
html.tv .rvb .rvrow>svg{width:16px;height:16px}html.tv .rvb .rvs i{width:13px;height:13px}html.tv .rvb .rvt{font-size:12px}
/* fokus remote TV */
button.rvb.rvb.kf{transform:scale(1.08);box-shadow:0 0 0 3px #fff,0 0 0 6px var(--red,#e11d2a),0 12px 30px -8px #000c}
.rvb:focus-visible{outline:3px solid #fff;outline-offset:3px}
/* kilauan lalu atas lencana */
.rvb::after{content:"";position:absolute;inset:-20% auto -20% -60%;width:40%;z-index:2;pointer-events:none;background:linear-gradient(100deg,#fff0,#ffffffd0 50%,#fff0);transform:translateX(0) skewX(-18deg);display:none}
/* lencana: bergerak berterusan tanpa sela. Riak keluar dari tengah satu demi satu, bintang beralun.
   Transform dan opacity sahaja (tiada bayang/kabur pada benda bergerak) supaya ringan di TV. Kelas .rh = rehat (tertutup skrin lain) */
.rvb .rvw i{border:0;width:70px;opacity:0;will-change:transform,opacity;background:radial-gradient(closest-side,#fff0 52%,#00000008 64%,#0000001c 76%,#00000012 82%,#ffffffe6 90%,#fff0 100%);animation:rvrip 7.2s linear infinite;animation-delay:calc(var(--i)*-7.2s/var(--n))}
@keyframes rvrip{0%{transform:scale(.2);opacity:0}18%{opacity:1}100%{transform:scale(5);opacity:0}}
html .rvb .rvs{perspective:none}
html .rvb .rvs i{filter:none;transform-style:flat;will-change:transform;animation:rvalun 2.4s ease-in-out infinite;animation-delay:calc(var(--i)*.2s - 2.4s)}
@keyframes rvalun{0%,100%{transform:none}50%{transform:translateY(-2px) scale(1.14)}}
html .rvb.rh .rvw i,html .rvb.rh .rvs i{animation-play-state:paused}
/* gelombang lembut dari tengah ke tepi */
.rvw{position:absolute;inset:0;z-index:-1;display:grid;place-items:center;pointer-events:none}
.rvw i{position:absolute;width:56px;aspect-ratio:1;border-radius:50%;border:1px solid #cdd2d9;background:radial-gradient(closest-side,#f1f3f6 0,#f1f3f600 100%);
 opacity:0;animation:rvwave 6s cubic-bezier(.22,.61,.36,1) infinite;animation-delay:calc(var(--i)*-6s/var(--n))}
@keyframes rvwave{0%{transform:scale(.15);opacity:0}12%{opacity:.95}70%{opacity:.35}100%{transform:scale(5);opacity:0}}
.rvrow{display:flex;align-items:center;gap:7px}
.rvrow>svg{width:18px;height:18px}
.rvs{display:flex;gap:2px;perspective:240px}
.rvs i{position:relative;display:block;width:14px;height:14px;filter:drop-shadow(0 1px 0 #b46c00) drop-shadow(0 2px 3px #0003);transform-style:preserve-3d;animation:rvspin 6s cubic-bezier(.45,0,.2,1) infinite;animation-delay:calc(var(--i)*.1s)}
.rvs i svg{width:100%;height:100%;display:block}
@keyframes rvspin{0%,72%{transform:rotateY(0) translateY(0)}82%{transform:rotateY(180deg) translateY(-3px)}92%,100%{transform:rotateY(360deg) translateY(0)}}
.rvt{font:600 12px/1.15 ${F};color:#3c4043;letter-spacing:.01em;white-space:nowrap}

/* ---------- kad ulasan dalam karusel ---------- */
.nkc.rvad{background:#fff!important;color:#202124;overflow:hidden}
.rvad .rvface{position:relative;aspect-ratio:333/368;display:grid;place-items:center;align-content:center;gap:12px;text-align:center;padding:24px;isolation:isolate}
.rvad .rvw i{width:110px;border-width:1.5px}
.rvad .rvg{width:68px;height:68px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 10px 30px -8px #0003,0 0 0 1px #0000000d;animation:rvfloat 5s ease-in-out infinite}
@keyframes rvfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.rvad .rvg svg{width:38px;height:38px}
.rvad .rvs i{width:28px;height:28px}
.rvad h3{margin:6px 0 0;font:600 22px/1.2 ${F};letter-spacing:-.01em;color:#202124}
.rvad p{margin:0;max-width:24ch;font:400 14px/1.5 ${F};color:#5f6368}
.rvad .rvtag{position:absolute;z-index:1;top:14px;left:14px;background:#fff;padding:6px 10px;border-radius:999px;box-shadow:0 0 0 1px #0000000f;font:600 12px/1 ${F};color:#5f6368;display:flex;align-items:center;gap:6px}
.rvad .rvtag svg{width:14px;height:14px}
.rvad .rvgo{margin-top:6px;font:600 14px/1 ${F};color:#fff;background:#1a73e8;border-radius:999px;padding:13px 20px;box-shadow:0 8px 18px -8px #1a73e8}
/* tema Banner besar (TV) */
.nkc.rvad.rvhb{position:absolute;inset:0;left:0;top:0;width:auto;border-radius:0;transform:none;display:grid;place-items:center}
.rvhb .rvface{aspect-ratio:auto;height:100%;width:100%;gap:24px;padding:0 6% 0 58%!important}
.rvhb .rvw{left:58%;right:6%}.rvhb .rvw i{width:240px}
.rvhb .rvg{width:104px;height:104px}.rvhb .rvg svg{width:58px;height:58px}.rvhb .rvs i{width:46px;height:46px}

/* ---------- paparan besar ---------- */
.rvo{position:fixed;inset:0;z-index:2000;display:grid;place-items:center;padding:20px;background:#05060a00;backdrop-filter:blur(0) saturate(1);-webkit-backdrop-filter:blur(0);transition:background .3s ease-out,backdrop-filter .3s ease-out}
.rvo.on{background:#05060acc;backdrop-filter:blur(18px) saturate(1.3);-webkit-backdrop-filter:blur(18px) saturate(1.3)}
.rvo[hidden]{display:none}
.rvk{position:relative;width:min(400px,100%);border-radius:28px;padding:26px 22px 22px;text-align:center;color:#fff;overflow:hidden;isolation:isolate;
 background:linear-gradient(160deg,#ffffff26,#ffffff08);box-shadow:inset 0 1px 0 #ffffff66,0 40px 90px -24px #000d;
 transform-style:preserve-3d;transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .3s cubic-bezier(.2,.8,.2,1)}
/* cahaya berlari mengelilingi tepi kaca */
.rvk::after{content:"";position:absolute;inset:0;z-index:3;border-radius:inherit;padding:1.5px;pointer-events:none;
 background:conic-gradient(from var(--rva),#ffffff40 0deg,#ffffff40 250deg,#fff 300deg,#8ab4f8 320deg,#ffffff40 360deg);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:rvring 5s linear infinite}
@keyframes rvring{to{--rva:360deg}}
/* sorotan ikut jari / tetikus */
.rvk .rvhl{position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:inherit;background:radial-gradient(320px circle at var(--mx,50%) var(--my,0%),#ffffff26,#fff0 60%)}
.rvgoo{position:absolute;inset:-25%;z-index:-2;filter:url(#rvgoo);opacity:.95}
.rvgoo b{position:absolute;border-radius:50%;width:44%;aspect-ratio:1;animation:rvblob 14s ease-in-out infinite alternate}
.rvgoo b:nth-child(1){background:#4285F4;left:4%;top:4%}
.rvgoo b:nth-child(2){background:#EA4335;right:0;top:14%;animation-duration:17s;animation-delay:-4s}
.rvgoo b:nth-child(3){background:#FBBC05;left:16%;bottom:0;animation-duration:15s;animation-delay:-8s}
.rvgoo b:nth-child(4){background:#34A853;right:10%;bottom:8%;animation-duration:19s;animation-delay:-2s}
.rvgoo b:nth-child(5){background:#4285F4;left:40%;top:38%;width:26%;animation-duration:12s;animation-delay:-6s;opacity:.8}
@keyframes rvblob{0%{transform:translate(0,0) scale(1) rotate(0)}33%{transform:translate(16%,10%) scale(.82) rotate(40deg)}66%{transform:translate(-10%,14%) scale(1.1) rotate(80deg)}100%{transform:translate(-14%,-8%) scale(.95) rotate(120deg)}}
.rvk::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(165deg,#ffffff1f,#0b0c12a6 55%,#0b0c12c7);backdrop-filter:blur(30px) saturate(1.5);-webkit-backdrop-filter:blur(30px) saturate(1.5)}
.rvdust{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.rvdust i{position:absolute;bottom:-20px;font-style:normal;font-size:var(--s);color:#ffe9a3;opacity:0;text-shadow:0 0 8px #fbbc05;animation:rvrise var(--t) linear infinite;animation-delay:var(--d)}
@keyframes rvrise{0%{transform:translateY(0) rotate(0);opacity:0}15%{opacity:.8}100%{transform:translateY(-560px) rotate(160deg);opacity:0}}
.rvx{all:unset;position:absolute;top:14px;right:14px;z-index:4;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;cursor:pointer;background:#ffffff1f;box-shadow:inset 0 0 0 1px #ffffff40}
.rvx:focus-visible{outline:3px solid #fff;outline-offset:2px}
.rvx svg{width:18px;height:18px}
/* isi masuk berperingkat bila dibuka */
.rvk .rvin{opacity:0;transform:translateY(14px)}
.rvo.on .rvk .rvin{animation:rvup .5s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.18s + var(--o,0)*.07s)}
@keyframes rvup{to{opacity:1;transform:none}}
.rvk .rvg{width:60px;height:60px;margin:0 auto 14px;position:relative;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 6px #ffffff14,0 12px 34px -8px #4285F4cc}
.rvk .rvg svg{width:34px;height:34px}
.rvk h2{margin:0 0 6px;font:600 22px/1.2 ${F};letter-spacing:-.01em}
.rvk .rvsub{margin:0 auto 16px;max-width:30ch;font:400 14px/1.5 ${F};color:#ffffffc7}
.rvk .rvs{justify-content:center;gap:8px;margin-bottom:18px}
.rvk .rvs i{width:30px;height:30px;animation:none;opacity:0;transform:rotateY(-180deg) scale(.3)}
.rvo.on .rvk .rvs i{animation:rvpop .7s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.55s + var(--i)*.11s)}
@keyframes rvpop{60%{opacity:1;transform:rotateY(10deg) scale(1.15)}to{opacity:1;transform:none}}
/* percikan setiap bintang */
.rvbu{position:absolute;inset:50% auto auto 50%;pointer-events:none}
.rvbu u{position:absolute;width:4px;height:4px;margin:-2px;border-radius:50%;background:#ffe08a;opacity:0;transform:rotate(calc(var(--k)*45deg)) translateY(0)}
.rvo.on .rvbu u{animation:rvspark .7s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.85s + var(--i)*.11s)}
@keyframes rvspark{0%{opacity:1;transform:rotate(calc(var(--k)*45deg)) translateY(0) scale(1)}100%{opacity:0;transform:rotate(calc(var(--k)*45deg)) translateY(-26px) scale(.3)}}
.rvqr{position:relative;width:196px;margin:0 auto;padding:12px;border-radius:22px;background:#fff;box-shadow:0 22px 44px -18px #000b,0 0 0 6px #ffffff12;overflow:hidden;clip-path:inset(0 0 100% 0 round 22px)}
.rvo.on .rvqr{animation:rvwipe .7s cubic-bezier(.2,.8,.2,1) 1.05s forwards}
@keyframes rvwipe{to{clip-path:inset(0 0 0 0 round 22px)}}
.rvqr svg{display:block;width:100%;height:auto}
.rvqr::after{content:"";position:absolute;left:10px;right:10px;height:40px;top:-44px;background:linear-gradient(#1a73e800,#1a73e840 80%,#1a73e8);border-bottom:2px solid #1a73e8;border-radius:2px;animation:rvscan 2.6s cubic-bezier(.45,0,.55,1) infinite 1.8s}
@keyframes rvscan{0%{transform:translateY(0)}100%{transform:translateY(250px)}}
.rvcap{margin:14px 0 16px;font:500 14px/1.4 ${F};color:#ffffffd9}
.rvopen{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 22px;border-radius:999px;background:#fff;color:#202124;font:600 14px/1 ${F};text-decoration:none;box-shadow:0 10px 24px -12px #000}
.rvopen svg{width:18px;height:18px}
.rvopen:focus-visible{outline:3px solid #fff;outline-offset:3px}
/* ringan: kad ulasan yang bukan di tengah tak beranimasi langsung */
.nkc.rvad:not(.on) .rvw{display:none}
.nkc.rvad:not(.on) .rvs i,.nkc.rvad:not(.on) .rvg{animation:none}
/* TV box: GPU lemah. Tiada gelombang, bintang tak berpusing, tiada bayang penapis, tiada kabur kaca, tiada gumpalan warna */
html.tv .rvad .rvw,html.tv .rvdust,html.tv .rvgoo,html.tv .rvbu,html.tv .rvqr::after,html.tv .rvk::after{display:none}
html.tv .rvs i{filter:none}html.tv .rvad .rvs i,html.tv .rvad .rvg{animation:none}
html.tv .rvo.on{backdrop-filter:none;-webkit-backdrop-filter:none;background:#05060aee}
html.tv .rvk::before{backdrop-filter:none;-webkit-backdrop-filter:none;background:linear-gradient(165deg,#1d3b7a,#0b0c12 60%)}
html.tv .rvk{transform:none;transition:none}
@media (prefers-reduced-motion:reduce){html .rvb .rvw i,html .rvb .rvs i,.rvw i,.rvs i,.rvgoo b,.rvqr::after,.rvdust,.rvk::after,.rvad .rvg,.rvbu{animation:none!important}
 .rvb::after,.rvdust,.rvbu{display:none}.rvw i:nth-child(2){opacity:.5;transform:scale(1.8)}
 .rvo.on .rvk .rvs i,.rvo.on .rvk .rvin{opacity:1;transform:none}.rvqr{clip-path:none}.rvk{transform:none!important;transition:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* paparan besar (dan kod QR) dibina hanya bila mula-mula dibuka: buka app lebih laju */
function mk(){if(O)return;document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute"><filter id="rvgoo"><feGaussianBlur in="SourceGraphic" stdDeviation="16" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter></svg>
<div class="rvo" id="rvo" hidden><div class="rvk" role="dialog" aria-modal="true" aria-labelledby="rvh">
 <div class="rvgoo" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></div>${dust(14)}<span class="rvhl" aria-hidden="true"></span>
 <button type="button" class="rvx" aria-label="Tutup"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></button>
 <div class="rvg rvin" style="--o:0">${G}</div>
 <h2 id="rvh" class="rvin" style="--o:1">Terima kasih memilih MYR</h2>
 <p class="rvsub rvin" style="--o:2">Pendapat anda amat bermakna. Kongsi pengalaman anda di Google, hanya seminit.</p>
 ${stars(5,true)}
 <div class="rvqr">${qr(LINK)}</div>
 <p class="rvcap rvin" style="--o:9">Halakan kamera telefon ke kod ini</p>
 <a class="rvopen rvin" style="--o:10" href="${LINK}" target="_blank" rel="noopener">${G}Tulis ulasan di Google</a>
</div></div>`);
 O=document.getElementById('rvo');K=O.querySelector('.rvk');wireO()}
let O=null,K=null,back=null,src=null;
/* kad membesar dari tempat ia ditekan (lencana atau kad karusel), dan mengecil balik ke situ */
function flip(el,inv){if(!el||RM()||!K.animate)return null;const a=el.getBoundingClientRect(),b=K.getBoundingClientRect();if(!a.width)return null;
 const t=`translate(${(a.left+a.width/2)-(b.left+b.width/2)}px,${(a.top+a.height/2)-(b.top+b.height/2)}px) scale(${a.width/b.width},${a.height/b.height})`;
 const k=[{transform:t,opacity:.4,borderRadius:'40px'},{transform:'none',opacity:1,borderRadius:'28px'}];
 return K.animate(inv?k.reverse():k,{duration:inv?300:560,easing:inv?'cubic-bezier(.4,0,1,1)':'cubic-bezier(.2,.9,.2,1)'})}
function open(from){mk();if(O.classList.contains('on'))return;back=document.activeElement;
 src=from||document.querySelector('.nkc.rvad.on')||document.querySelector('.rvb');
 O.hidden=false;flip(src,false);requestAnimationFrame(()=>O.classList.add('on'));setTimeout(()=>O.querySelector('.rvx').focus({preventScroll:true}),80)}
function close(){if(!O||!O.classList.contains('on'))return;O.classList.remove('on');const a=flip(src&&src.isConnected?src:null,true);
 /* fokus terus pulang ke butang asal (remote TV tak perlu tunggu animasi) */
 const ae=document.activeElement;if(back&&back.isConnected&&(O.contains(ae)||ae===document.body))try{back.focus({preventScroll:true})}catch(e){}
 setTimeout(()=>{if(!O.classList.contains('on'))O.hidden=true},a?300:RM()?0:250)}
window.MYRReview={open,close,isOpen:()=>!!O&&O.classList.contains('on'),link:LINK,
 /* muka kad ulasan dalam karusel (dipanggil dari baru.js) */
 face:()=>`<div class="rvface">${waves(3)}<span class="rvtag">${G}Ulasan Google</span><div class="rvg">${G}</div>${stars(5)}<h3>Suka hasil kerja kami?</h3><p>Ulasan anda membantu keluarga lain memilih dapur impian mereka.</p><span class="rvgo">Imbas kod QR</span></div>`,
 hero:()=>`<div class="rvface">${waves(3)}<div class="rvg">${G}</div>${stars(5)}</div>`};
function wireO(){O.addEventListener('click',e=>{if(e.target===O||e.target.closest('.rvx'))close()});
addEventListener('keydown',e=>{if(!O||O.hidden)return;const c=e.keyCode;if(e.key==='Escape'||e.key==='GoBack'||e.key==='BrowserBack'||e.key==='Backspace'||c===4){close();e.preventDefault();e.stopImmediatePropagation()}
 else if(e.key==='Tab'){const f=[...O.querySelectorAll('button,a[href]')],j=f.indexOf(document.activeElement);if(j<0||(e.shiftKey&&j===0)||(!e.shiftKey&&j===f.length-1)){f[e.shiftKey?f.length-1:0].focus();e.preventDefault()}e.stopImmediatePropagation()}
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowDown'){const f=[...O.querySelectorAll('button,a[href]')],j=f.indexOf(document.activeElement),d=(e.key==='ArrowLeft'||e.key==='ArrowUp')?-1:1;f[(j<0?0:j+d+f.length)%f.length].focus();e.preventDefault();e.stopImmediatePropagation()}
 else e.stopImmediatePropagation()},true);
/* kad senget 3D + sorotan cahaya ikut jari / tetikus */
O.addEventListener('pointermove',e=>{if(RM())return;const r=K.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 K.style.setProperty('--ry',((x-.5)*12).toFixed(2)+'deg');K.style.setProperty('--rx',(-(y-.5)*12).toFixed(2)+'deg');K.style.setProperty('--mx',(x*100).toFixed(1)+'%');K.style.setProperty('--my',(y*100).toFixed(1)+'%')});
O.addEventListener('pointerleave',()=>{K.style.setProperty('--ry','0deg');K.style.setProperty('--rx','0deg')});}
/* lencana bawah logo */
function badge(){if(window.MYRApp&&MYRApp.DEV==='phone')return;/* phone: tiada lencana */const L=document.querySelector('.nklogo');if(!L||L.parentElement.querySelector('.rvb'))return;
 const w=document.createElement('div');w.className='rvwrap';w.style.cssText='display:flex;flex-direction:column;align-items:flex-start';L.replaceWith(w);w.appendChild(L);
 w.insertAdjacentHTML('beforeend',`<button type="button" class="rvb" aria-label="Nilaikan MYR Furniture di Google: buka kod QR">${waves(window.MYRApp&&MYRApp.DEV==='tv'?3:4)}<span class="rvrow">${G}${stars(5)}</span><span class="rvt"><span class="rvt-l">Nilaikan kami di Google</span><span class="rvt-s">Nilai kami</span></span></button>`);
 const b=w.querySelector('.rvb');b.addEventListener('click',e=>{e.stopPropagation();open(b)});pos();
 /* rehat bila lencana tertutup (panel, 360, Material, Settings, paparan QR); sambung dari tempat sama */
 setInterval(()=>b.classList.toggle('rh',document.hidden||!!b.closest('[hidden]')||!!document.querySelector('.nkdet.on,html.mx-on,html.vr-on,#setdlg:not([hidden])')||!!(O&&O.classList.contains('on'))),700)}
/* web & tablet: lencana duduk 12px bawah baris tajuk kecil (.nkrld), apa pun saiz skrin. TV & phone guna CSS */
function pos(){const b=document.querySelector('.rvb'),r=document.getElementById('nkrld');if(!b)return;
 if(document.documentElement.classList.contains('tv')||innerWidth<760||!r||!r.offsetParent||!r.textContent){b.style.top='';return}
 const w=b.parentElement.getBoundingClientRect(),q=r.getBoundingClientRect();b.style.top=Math.round(q.bottom-w.top+12)+'px'}
addEventListener('resize',()=>requestAnimationFrame(pos));
/* kad ulasan yang dah dilukis sebelum skrip ni dimuat */
const fill=()=>document.querySelectorAll('.nkc.rvad:empty').forEach(c=>{c.innerHTML=window.MYRReview.face()});
/* semak sekali setiap frame sahaja (dulu setiap perubahan DOM) */
let tq=0;const tick=()=>{tq=0;badge();fill();pos()};tick();new MutationObserver(()=>{if(!tq)tq=requestAnimationFrame(tick)}).observe(document.body,{childList:true,subtree:true});
})();
