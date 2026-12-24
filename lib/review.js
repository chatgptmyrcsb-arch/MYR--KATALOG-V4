/* Google Review: lencana bawah logo + kad ulasan dalam karusel (setiap 3 design) + paparan besar dengan QR.
   Lima gaya buka: kembar, baris, tutup, logo, ukir (iklan ukiran, lib/ukir.js) (Settings → Paparan TV). Bergilir ikut kad, atau satu sahaja.
   Semua gerakan transform dan opacity, main sekali. Web, phone, tablet dan TV. Berdiri sendiri: suntik CSS sendiri, guna qrcode() dari lib/qrcode.js. */
(()=>{
const LINK='https://search.google.com/local/writereview?placeid=ChIJn166oZSxtjEReX0oMuninD0';
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const G='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="rvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A3"/><stop offset=".5" stop-color="#FBBC05"/><stop offset="1" stop-color="#E08A00"/></linearGradient></defs><path fill="url(#rvg)" stroke="#C97A00" stroke-width=".5" d="M12 1.8l3.1 6.4 7 .9-5.1 4.9 1.3 7-6.3-3.4-6.3 3.4 1.3-7L1.9 9.1l7-.9z"/><path fill="#fff" opacity=".6" d="M12 3.6l2.3 4.8-4.5.6z"/></svg>';
const stars=n=>'<span class="rvs">'+Array.from({length:n},(_,i)=>`<i style="--i:${i}">${STAR}</i>`).join('')+'</span>';
const waves=n=>'<span class="rvw" aria-hidden="true">'+Array.from({length:n},(_,i)=>`<i style="--i:${i};--n:${n}"></i>`).join('')+'</span>';
const qr=t=>{try{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c} ${r}h1v1h-1z`;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 ${n+6} ${n+6}" shape-rendering="crispEdges"><rect x="-3" y="-3" width="${n+6}" height="${n+6}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`}catch(e){return ''}};
const F='Inter,system-ui,sans-serif';

const css=`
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
.rvad .rvg{width:68px;height:68px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 10px 30px -8px #0003,0 0 0 1px #0000000d}
.rvad .rvg svg{width:38px;height:38px}
.rvad .rvs{gap:4px}.rvad .rvs i{width:28px;height:28px;animation:none;filter:none}
.rvad h3{margin:6px 0 0;font:600 22px/1.2 ${F};letter-spacing:-.01em;color:#202124}
.rvad p{margin:0;max-width:24ch;font:400 14px/1.5 ${F};color:#5f6368}
.rvad .rvgo{margin-top:6px;font:600 14px/1 ${F};color:#fff;background:#1a73e8;border-radius:999px;padding:13px 20px;box-shadow:0 8px 18px -8px #1a73e8}
/* tema Banner besar (TV) */
.nkc.rvad.rvhb{position:absolute;inset:0;left:0;top:0;width:auto;border-radius:0;transform:none;display:grid;place-items:center}
.rvhb .rvface{aspect-ratio:auto;height:100%;width:100%;gap:24px;padding:0 6% 0 58%!important}
.rvhb .rvg{width:104px;height:104px}.rvhb .rvg svg{width:58px;height:58px}.rvhb .rvs i{width:46px;height:46px}

/* empat rupa kad. Animasi main sekali bila kad sampai di tengah, lepas tu diam */
.rvad .rvface{background:#fff;z-index:1;border-radius:inherit}
.rvad .rvbk{position:absolute;inset:0;display:grid;place-items:center;background:#fff;border-radius:inherit;padding:8%}
.rvqi{display:block;aspect-ratio:1;background:#fff var(--rvqr) center/100% 100%}
.rvad .rvbk .rvqi{height:min(100%,300px);max-width:100%}
.nkc.rvad.rg-tutup,.rg-tutup .rvface{background:#174ea6!important;color:#fff}.nkc.rvad:is(.rg-baris,.rg-logo),:is(.rg-baris,.rg-logo) .rvface{background:#23252c!important;color:#fff}
.rvad:is(.rg-tutup,.rg-baris,.rg-logo) h3{color:#fff}.rvad:is(.rg-baris,.rg-logo) p{color:#c9cbd2}.rvad.rg-tutup p{color:#dce7fb}.rvad:is(.rg-tutup,.rg-baris,.rg-logo) .rvgo{background:#fff;color:#1c1d21;box-shadow:none}
.nkc.rvad.rg-kembar{overflow:visible;background:none!important}
.nkc.rvad.on .rvs i{animation:rvlantun .4s calc(.4s + var(--i)*.1s) backwards}
@keyframes rvlantun{0%{opacity:.15;transform:scale(.6)}60%{opacity:1;transform:scale(1.25)}}
.nkc.rvad.rg-tutup.on .rvface{animation:rvintai 1.1s 1.1s ease-in-out}@keyframes rvintai{35%,60%{transform:translateY(-40%)}}
.nkc.rvad.rg-kembar.on .rvbk{animation:rvjenguk 1.2s 1.1s ease-in-out}@keyframes rvjenguk{35%,60%{transform:translateX(17%) rotate(5deg)}}
.nkc.rvad.rg-kembar.on .rvface{animation:rvelak 1.2s 1.1s ease-in-out}@keyframes rvelak{35%,60%{transform:translateX(-4%) rotate(-1.5deg)}}
.rvkl{position:absolute;top:0;bottom:0;left:-40%;width:34%;pointer-events:none;background:linear-gradient(90deg,#8ab4f800,#8ab4f84d,#8ab4f800);transform:translateX(-10%)}
.nkc.rvad.on .rvkl{animation:rvkilau .9s 1s}@keyframes rvkilau{to{transform:translateX(420%)}}
/* ---------- buka QR. --rk = skala ikut skrin (dikira sekali bila dibuka) ---------- */
.rvo{--r:calc(var(--rk,1)*1px);position:fixed;inset:0;z-index:2000;display:grid;place-items:center;overflow:hidden;opacity:0;transition:opacity .18s;font-family:${F};color:#1c1d21}
.rvo.on{opacity:1;transition:none}.rvo[hidden]{display:none}
.rvo :is(h2,p){margin:0}
.rvq{position:absolute;inset:0;background:#05060a;opacity:.86}.rvo.on .rvq{animation:rvgelap .18s backwards}@keyframes rvgelap{from{opacity:0}}
.rvo .rvs{gap:calc(5*var(--r));perspective:none}.rvo .rvs i{width:calc(26*var(--r));height:calc(26*var(--r));animation:none;filter:none;transform-style:flat}
.rvo .rvg{display:grid;place-items:center;width:calc(56*var(--r));height:calc(56*var(--r));border-radius:50%;background:#fff;box-shadow:0 0 0 1px #0002}.rvo .rvg svg{width:58%}
.rvo h2{font-size:calc(28*var(--r));font-weight:700;line-height:1.15;letter-spacing:-.01em}.rvo p{font-size:calc(17*var(--r));line-height:1.45;color:#55575f}.rvo .rvcap{color:#1c1d21;font-weight:600;font-size:calc(16*var(--r))}
.rvopen{display:inline-flex;align-items:center;justify-content:center;min-height:max(44px,calc(46*var(--r)));padding:0 calc(20*var(--r));border-radius:999px;background:#1a73e8;color:#fff;font-weight:600;font-size:max(14px,calc(16*var(--r)));text-decoration:none;white-space:nowrap}
.rvopen:focus-visible{outline:3px solid #fff;outline-offset:3px;box-shadow:0 0 0 3px #1a73e8}
.rvx{all:unset;box-sizing:border-box;position:absolute;top:calc(14px + env(safe-area-inset-top,0px));right:16px;z-index:9;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;cursor:pointer;background:#17181b;box-shadow:0 0 0 1px #ffffff59}
.rvx:focus-visible{outline:3px solid #fff;outline-offset:2px}.rvx svg{width:19px;height:19px}
.rvp{position:relative;z-index:2;border-radius:calc(26*var(--r))}
/* panel lebar: gaya baris dan logo */
.rvpn{width:calc(660*var(--r));height:calc(360*var(--r));background:#fff;border-bottom:calc(8*var(--r)) solid #e11d2a;display:grid;grid-template-columns:1fr calc(268*var(--r));gap:calc(24*var(--r));align-items:center;padding:calc(30*var(--r)) calc(36*var(--r));box-sizing:border-box}
.rvpt{display:grid;gap:calc(13*var(--r));justify-items:start}
.rvo.tg .rvpn{width:calc(342*var(--r));height:calc(590*var(--r));grid-template-columns:1fr;align-content:center;justify-items:center;gap:calc(16*var(--r));padding:calc(24*var(--r));text-align:center}
.rvo.tg .rvpt{display:contents}.rvo.tg .rvpn .rvqi{width:calc(230*var(--r));order:1}.rvo.tg .rvpn :is(.rvopen,.rvcap){order:2}.rvo.tg h2{font-size:calc(24*var(--r))}.rvo.tg p{font-size:calc(16*var(--r))}
.rvo:is([data-g=baris],[data-g=logo]) .rvq{opacity:1;background:#0b0c0f}
.rvo.on[data-g=baris] .rvpn{animation:rvzum .18s .26s backwards ease-out}@keyframes rvzum{from{opacity:0;transform:scale(.94)}}
.rvo.on[data-g=logo] :is(.rvpn,.rvq){animation:rvada .01s .42s backwards}@keyframes rvada{from{opacity:0}}
/* baris tulisan MYR Furniture: ganjil ke kiri, genap ke kanan. Kabur dilukis sekali (bayang teks), bukan penapis */
.rvbr{position:absolute;inset:0;z-index:1;display:grid;overflow:hidden;pointer-events:none}
.rvbr>div{position:relative;overflow:hidden;width:130%;margin:0 -15% -1px;background:#111;color:#fff}.rvbr>div:nth-child(even){background:#1b1c20;color:#8d9099}
.rvo.on .rvbr>div{animation:rvkiri .38s cubic-bezier(.2,.7,.2,1) backwards}.rvo.on .rvbr>div:nth-child(even){animation-name:rvkanan}@keyframes rvkiri{from{transform:translateX(100%)}}@keyframes rvkanan{from{transform:translateX(-100%)}}
.rvtx{position:absolute;left:0;top:50%;line-height:1.25;margin-top:-.625em;white-space:nowrap;font-weight:800;letter-spacing:-.03em;animation:rvalir var(--t) linear infinite}.rvbr>div:nth-child(even) .rvtx{animation-direction:reverse}@keyframes rvalir{to{transform:translateX(-50%)}}
.rvtx b{display:inline-block;padding-right:.68em;font-weight:inherit}.rvtx i{color:#e11d2a;font-style:normal}.rvtx small{font-weight:400;font-size:.69em;letter-spacing:0}
.rvtx.kb{color:transparent;text-shadow:0 0 .08em #fffc}.rvbr>div:nth-child(even) .kb{text-shadow:0 0 .08em #8d9099}.rvtx.kb i{color:transparent;text-shadow:0 0 .08em #e11d2a}
.rvo.on .kb{animation:rvalir var(--t) linear infinite,rvada .3s .26s backwards}.rvbr>div:nth-child(even) .kb{animation-direction:reverse,normal}
.rvo.on .tj{animation:rvalir var(--t) linear infinite,rvhilang .3s .3s forwards}.rvbr>div:nth-child(even) .tj{animation-direction:reverse,normal}@keyframes rvhilang{to{opacity:0}}
/* tiga jalur logo M Y R, titik merah jatuh di hujung */
.rvhr{position:absolute;inset:0;z-index:5;display:grid;grid-template-columns:repeat(3,1fr);overflow:hidden;pointer-events:none}
.rvhr>i{background:#111;margin-right:-1px;display:grid;align-items:center;justify-items:center;transform:translateY(101%);font-style:normal}.rvhr>i:first-child{justify-items:end}.rvhr>i:last-child{justify-items:start}
.rvhr b{position:relative;font-weight:800;line-height:1;color:#fff}.rvhr s{position:absolute;left:100%;bottom:.13em;width:.18em;height:.18em;margin-left:.02em;border-radius:50%;background:#e11d2a}
.rvo.on .rvhr>i{animation:rvnaik .95s calc(var(--i)*.04s) cubic-bezier(.4,0,.3,1) backwards}@keyframes rvnaik{from{transform:translateY(101%)}28%,68%{transform:none}to{transform:translateY(-101%)}}
.rvo.on .rvhr s{animation:rvtitik .4s .28s backwards}@keyframes rvtitik{from{transform:translateY(-100vh)}60%{transform:none}78%{transform:translateY(-30%)}}
/* kad: gaya tutup dan kembar */
.rvkd{width:calc(300*var(--r));height:calc(364*var(--r));border-radius:calc(22*var(--r));background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(12*var(--r));padding:calc(16*var(--r));box-sizing:border-box;text-align:center}
.rvkd .rvqi{width:calc(258*var(--r));flex:none}.rvkd h2{font-size:calc(23*var(--r))}.rvkd p{font-size:calc(15*var(--r))}.rvkd .rvs i{width:calc(30*var(--r));height:calc(30*var(--r))}
.rvtt{overflow:hidden;border-radius:calc(22*var(--r))}.rvtt .mk{position:absolute;inset:0;width:auto;height:auto;border-radius:0;background:#174ea6;color:#fff;transform:translateY(-101%)}.rvtt .mk p{color:#dce7fb}
.rvo.on .rvtt .mk{animation:rvbukak .3s .2s cubic-bezier(.4,0,.2,1) backwards}@keyframes rvbukak{from{transform:none}}
.rvkb{display:flex;gap:calc(20*var(--r))}.rvkb .mk{z-index:1}.rvo.tg .rvkb{flex-direction:column}
html.tv .rvs i{filter:none}
@media (prefers-reduced-motion:reduce){.rvb .rvw i,.rvb .rvs i,.nkc.rvad *,.rvo,.rvo *{animation:none!important;transition:none!important}
 .rvb::after,.tj{display:none}.rvw i:nth-child(2){opacity:.5;transform:scale(1.8)}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* ---------- gaya ---------- */
const GY=[['kembar','Kad kembar','QR menjenguk dari belakang kad, kemudian keluar ke sebelah'],['baris','Baris MYR Furniture','Baris tulisan bergerak kiri dan kanan, kabur di belakang QR'],['tutup','Buka penutup','Penutup kad naik, QR di bawahnya'],['logo','Jalur logo MYR','M Y R naik besar, titik merah jatuh, kemudian QR'],['ukir','Iklan ukiran','Iklan pendek bermain dalam kad: ukur, 3D, QC, pasang, QC, warranty']];
/* giliran: iklan ukiran dulu, supaya kategori yang sikit design pun dapat */
const GIL=['ukir','kembar','baris','tutup','logo'];
const gy=n=>{const v=window.MYRApp&&MYRApp.TV&&MYRApp.TV.rv;return GY.some(g=>g[0]===v)?v:GIL[n%GIL.length]};
let qrOk=false;const siapQr=()=>{if(qrOk)return;qrOk=true;const u=qr(LINK);if(u)document.documentElement.style.setProperty('--rvqr',`url("data:image/svg+xml,${encodeURIComponent(u)}")`)};
setTimeout(siapQr,2500);/* kod QR dikira selepas app siap dibuka */
const QI='<span class="rvqi" role="img" aria-label="Kod QR ulasan Google"></span>';
const TVD=()=>document.documentElement.classList.contains('tv');
const muka=()=>`<div class="rvkd mk"><span class="rvg">${G}</span>${stars(5)}<h2>Suka hasil kerja kami?</h2><p>Ulasan anda membantu keluarga lain memilih.</p></div>`;
/* TV: suruh imbas. Peranti lain: butang terus, sebab tak boleh imbas skrin sendiri */
const bawah=()=>TVD()?'<p class="rvcap">Halakan kamera telefon ke kod ini</p>':`<a class="rvopen" href="${LINK}" target="_blank" rel="noopener">Tulis ulasan di Google</a>`;
const panel=()=>`<div class="rvp rvpn"><div class="rvpt"><span class="rvg">${G}</span><h2>Terima kasih memilih MYR</h2><p>Kongsi pengalaman anda di Google, hanya seminit.</p>${stars(5)}${bawah()}</div>${QI}</div>`;
function baris(W,H){const n=W>H?6:10,f=Math.round(H/n*(W>H?.7:.6)),k=Math.ceil(1.3*W/(f*6))+1,t='<b>MYR<i>.</i> <small>Furniture</small></b>'.repeat(k*2);
 return `<div class="rvbr" aria-hidden="true" style="grid-template-rows:repeat(${n},1fr);font-size:${f}px;--t:${Math.round(k*f*6.3/(W*.055))}s">${`<div><div class="rvtx tj">${t}</div><div class="rvtx kb">${t}</div></div>`.repeat(n)}</div>`}
const logo=(W,H)=>`<div class="rvhr" aria-hidden="true" style="font-size:${Math.round(Math.min(W*.33,H*.6))}px"><i style="--i:0"><b>M</b></i><i style="--i:1"><b>Y</b></i><i style="--i:2"><b>R<s></s></b></i></div>`;
let O=null,back=null,src=null,g='',giliran=0,tm=[];
function mk(){if(O)return;O=document.createElement('div');O.className='rvo';O.id='rvo';O.hidden=true;O.setAttribute('role','dialog');O.setAttribute('aria-modal','true');O.setAttribute('aria-label','Tulis ulasan di Google');document.body.appendChild(O);wireO()}
/* saiz: muat dalam skrin, besar sedikit di skrin besar */
function ukur(){const W=innerWidth,H=innerHeight,tg=H>W*1.05,b=g==='tutup'?[300,364]:g==='kembar'?(tg?[300,748]:[620,364]):g==='ukir'?(tg?[342,640]:[780,400]):tg?[342,590]:[660,360];
 O.classList.toggle('tg',tg);O.style.setProperty('--rk',Math.min((W-(tg?48:150))/b[0],(H-(tg?150:70))/b[1],TVD()?W/960*1.15:1.4).toFixed(3))}
/* kad bergerak dari tempat ia ditekan */
function dari(el,mid){const a=src&&src.isConnected&&src.getBoundingClientRect(),b=el.getBoundingClientRect();if(RM()||!el.animate)return;
 const ada=a&&a.width,x=ada?a.left+a.width/2-b.left-b.width/2:0,y=ada?a.top+a.height/2-b.top-b.height/2:0,kad=ada&&src.classList.contains('nkc')&&!src.classList.contains('rvhb'),s=kad?Math.min(a.width/b.width,a.height/b.height):.4;
 const k=[{transform:`translate(${x}px,${y}px) scale(${s})`,opacity:kad?1:0}];if(mid)k.push({transform:`translate(${-x*.06}px,${-y*.06}px) rotate(6deg)`,opacity:1,offset:.6});k.push({transform:'none',opacity:1});
 el.animate(k,{duration:mid?340:240,easing:mid?'ease-out':'cubic-bezier(.2,.8,.2,1)'})}
function open(from,gaya){mk();if(O.classList.contains('on'))return;siapQr();tm.forEach(clearTimeout);tm=[];back=document.activeElement;
 src=from||document.querySelector('#nkhb:not([hidden]) .nkc.rvad.on')||document.querySelector('.nkc.rvad.on')||document.querySelector('.rvb');
 const m=src&&/rg-(\w+)/.exec(src.className);g=gaya||(m?m[1]:gy(giliran++));const W=innerWidth,H=innerHeight;
 O.dataset.g=g;ukur();O.innerHTML=`<div class="rvq"></div>${g==='ukir'?MYRUkir.panel(bawah()):g==='baris'?baris(W,H)+panel():g==='logo'?panel()+logo(W,H):g==='tutup'?`<div class="rvp rvtt"><div class="rvkd">${QI}${bawah()}</div>${muka()}</div>`:`<div class="rvp rvkb">${muka()}<div class="rvkd dua">${QI}${bawah()}</div></div>`}<button type="button" class="rvx" aria-label="Tutup"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></button>`;
 O.hidden=false;void O.offsetWidth;O.classList.add('on');
 if(g==='tutup')dari(O.querySelector('.rvtt'));else if(g==='kembar'){dari(O.querySelector('.mk'));dari(O.querySelector('.dua'),1)}
 if((g==='tutup'||g==='kembar')&&src&&src.matches('.nkc:not(.rvhb)'))src.style.visibility='hidden';
 /* skrin dah tertutup penuh: karusel di belakang tak perlu dilukis, tulisan tajam dan jalur logo dibuang */
 if(g==='baris'||g==='logo')tm.push(setTimeout(()=>document.documentElement.classList.add('rv-penuh'),500),setTimeout(()=>O.querySelectorAll('.tj,.rvhr').forEach(x=>x.remove()),1150));
 tm.push(setTimeout(()=>{const x=O.querySelector('.rvx');if(x)x.focus({preventScroll:true})},80))}
function close(){if(!O||!O.classList.contains('on'))return;tm.forEach(clearTimeout);tm=[];document.documentElement.classList.remove('rv-penuh');if(src)src.style.visibility='';O.classList.remove('on');
 /* fokus terus pulang ke butang asal (remote TV tak perlu tunggu animasi) */
 const ae=document.activeElement;if(back&&back.isConnected&&(O.contains(ae)||ae===document.body))try{back.focus({preventScroll:true})}catch(e){}
 tm.push(setTimeout(()=>{O.hidden=true;O.innerHTML=''},RM()?0:200))}
const face=n=>{const g=gy(n);if(g==='ukir')return MYRUkir.kad();return `${g==='kembar'||g==='tutup'?`<span class="rvbk" aria-hidden="true">${QI.replace(/ role.*?"Kod QR ulasan Google"/,'')}</span>`:''}<div class="rvface"><div class="rvg">${G}</div>${stars(5)}<h3>Suka hasil kerja kami?</h3><p>Ulasan anda membantu keluarga lain memilih dapur impian mereka.</p><span class="rvgo">Imbas kod QR</span></div>${g==='baris'||g==='logo'?'<span class="rvkl" aria-hidden="true"></span>':''}`};
/* Settings: pilih gaya, "Cuba" buka paparan sebenar */
const tetapan=v=>{const p=GY.some(x=>x[0]===v.rv)?v.rv:'semua';return `<div class="ed"><h3>Google Review</h3><p class="mut">Cara kod QR dibuka bila kad ulasan atau lencana ditekan. Untuk TV, tablet dan web.</p><div class="rvset">${[['semua','Bergilir','Setiap kad ulasan guna gaya berbeza'],...GY].map(([k,n,t])=>`<div class="rvsl"><span><b>${n}</b><small>${t}</small></span>${k==='semua'?'':`<button type="button" class="btn ghost" data-rvcuba="${k}" aria-label="Cuba ${n}">Cuba</button>`}<button type="button" class="btn ${p===k?'dark':'ghost'}" data-rv="${k}" aria-pressed="${p===k}" aria-label="Guna ${n}">${p===k?'Dipakai':'Guna'}</button></div>`).join('')}</div></div>`};
window.MYRReview={G,open,close,isOpen:()=>!!O&&O.classList.contains('on'),link:LINK,face,cls:n=>'rg-'+gy(n),tetapan,
 hero:n=>gy(n||0)==='ukir'?MYRUkir.kad():`<div class="rvface"><div class="rvg">${G}</div>${stars(5)}</div>`};
function wireO(){O.addEventListener('click',e=>{if(e.target.classList.contains('rvq')||e.target.closest('.rvx'))close()});
addEventListener('keydown',e=>{if(!O||O.hidden)return;const c=e.keyCode;if(e.key==='Escape'||e.key==='GoBack'||e.key==='BrowserBack'||e.key==='Backspace'||c===4){close();e.preventDefault();e.stopImmediatePropagation()}
 else if(e.key==='Tab'){const f=[...O.querySelectorAll('button,a[href]')],j=f.indexOf(document.activeElement);if(j<0||(e.shiftKey&&j===0)||(!e.shiftKey&&j===f.length-1)){f[e.shiftKey?f.length-1:0].focus();e.preventDefault()}e.stopImmediatePropagation()}
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowDown'){const f=[...O.querySelectorAll('button,a[href]')],j=f.indexOf(document.activeElement),d=(e.key==='ArrowLeft'||e.key==='ArrowUp')?-1:1;f[(j<0?0:j+d+f.length)%f.length].focus();e.preventDefault();e.stopImmediatePropagation()}
 else e.stopImmediatePropagation()},true);
addEventListener('resize',()=>{if(!O.hidden)ukur()})}
/* lencana bawah logo */
function badge(){if(window.MYRApp&&(MYRApp.DEV==='phone'||MYRApp.DEV==='tv'))return;/* phone dan TV: tiada lencana (TV: supaya karusel lancar) */const L=document.querySelector('.nklogo');if(!L||L.parentElement.querySelector('.rvb'))return;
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
const fill=()=>document.querySelectorAll('.nkc.rvad:empty').forEach(c=>{const n=+c.dataset.n||0;c.classList.add(window.MYRReview.cls(n));c.innerHTML=window.MYRReview.face(n)});
/* semak sekali setiap frame sahaja (dulu setiap perubahan DOM) */
let tq=0;const tick=()=>{tq=0;badge();fill();pos()};tick();new MutationObserver(()=>{if(!tq)tq=requestAnimationFrame(tick)}).observe(document.body,{childList:true,subtree:true});
})();
