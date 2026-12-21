/* Google Review: lencana bawah logo + kad review dalam karusel (setiap 3 design) + paparan besar dengan QR.
   Web, phone, tablet dan TV.
   Berdiri sendiri: suntik CSS sendiri, guna qrcode() dari lib/qrcode.js. */
(()=>{
const LINK='https://search.google.com/local/writereview?placeid=ChIJn166oZSxtjEReX0oMuninD0';
const G='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="rvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset=".55" stop-color="#FBBC05"/><stop offset="1" stop-color="#E08A00"/></linearGradient></defs><path fill="url(#rvg)" stroke="#C97A00" stroke-width=".6" d="M12 1.8l3.1 6.4 7 .9-5.1 4.9 1.3 7-6.3-3.4-6.3 3.4 1.3-7L1.9 9.1l7-.9z"/><path fill="#fff" opacity=".55" d="M12 3.6l2.3 4.8-4.5.6z"/></svg>';
const stars=n=>'<span class="rvs">'+Array.from({length:n},(_,i)=>`<i style="--i:${i}">${STAR}</i>`).join('')+'</span>';
const waves=n=>'<span class="rvw" aria-hidden="true">'+Array.from({length:n},(_,i)=>`<i style="--i:${i}"></i>`).join('')+'</span>';
const LBL='Review MYR Furniture di Google';
const qr=t=>{try{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c} ${r}h1v1h-1z`;return `<svg viewBox="-2 -2 ${n+4} ${n+4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`}catch(e){return ''}};

const css=`
.rvwrap{position:relative}
button.rvb.rvb{all:unset;box-sizing:border-box;position:absolute;left:0;top:calc(100% + 12px);display:grid;place-items:center;gap:2px;width:196px;height:58px;border-radius:14px;background:#fff;overflow:hidden;cursor:pointer;isolation:isolate;
 box-shadow:0 0 0 1px #0000000f,0 6px 18px -8px #0006;transition:transform .2s cubic-bezier(.2,.8,.2,1)}
@media(min-width:760px){button.rvb.rvb{top:calc(100% + 54px)}}
@media(max-width:759px){.rvwrap{position:static}button.rvb.rvb{left:auto;right:20px;top:calc(74px + env(safe-area-inset-top,0px));width:156px;height:52px}.rvb .rvq{display:none}}
button.rvb.rvb:active{transform:scale(.97)}
.rvb:focus-visible{outline:3px solid #fff;outline-offset:3px}
.rvw{position:absolute;inset:0;z-index:-1;display:grid;place-items:center;pointer-events:none}
.rvw i{position:absolute;width:60px;height:60px;border-radius:50%;border:1.5px solid #c9ced6;background:radial-gradient(closest-side,#eef0f3 0,#eef0f300 100%);
 opacity:0;animation:rvwave 4.8s cubic-bezier(.25,.6,.35,1) infinite;animation-delay:calc(var(--i)*-1.2s)}
@keyframes rvwave{0%{transform:scale(.2);opacity:0}15%{opacity:.9}100%{transform:scale(4.2);opacity:0}}
.rvrow{display:flex;align-items:center;gap:6px}
.rvrow>svg{width:17px;height:17px}
.rvs{display:flex;gap:1px;perspective:200px}
.rvs i{display:block;width:13px;height:13px;filter:drop-shadow(0 1px 0 #b46c00) drop-shadow(0 2px 2px #0003);transform-style:preserve-3d;animation:rvspin 4.8s ease-in-out infinite;animation-delay:calc(var(--i)*.12s)}
.rvs i svg{width:100%;height:100%;display:block}
@keyframes rvspin{0%,70%{transform:rotateY(0)}85%{transform:rotateY(180deg)}100%{transform:rotateY(360deg)}}
.rvt{font:600 12px/1.1 Inter,system-ui,sans-serif;color:#3c4043;letter-spacing:0;white-space:nowrap}
.rvt b{color:#1a73e8;font-weight:600}

/* kad iklan dalam karusel */
.nkc.rvad{background:#fff!important;color:#202124;overflow:hidden}
.rvad .rvface{position:relative;aspect-ratio:333/368;display:grid;place-items:center;align-content:center;gap:14px;text-align:center;padding:24px;isolation:isolate}
.rvad .rvw i{width:120px;height:120px;border-width:2px}
.rvad .rvg{width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 8px 24px -6px #0003,0 0 0 1px #0000000d}
.rvad .rvg svg{width:36px;height:36px}
.rvad .rvs i{width:28px;height:28px}
.rvad h3{margin:0;font:600 22px/1.15 Inter,system-ui,sans-serif;letter-spacing:-.01em;color:#202124}
.rvad p{margin:0;font:500 14px/1.4 Inter,system-ui,sans-serif;color:#5f6368}
.rvad .rvtag{position:absolute;z-index:1;top:14px;left:14px;background:#fff;padding:6px 10px;border-radius:999px;box-shadow:0 0 0 1px #0000000f;font:600 12px/1 Inter,system-ui,sans-serif;color:#5f6368;display:flex;align-items:center;gap:6px}
.rvad .rvtag svg{width:14px;height:14px}
.rvad .rvgo{font:600 14px/1 Inter,system-ui,sans-serif;color:#fff;background:#1a73e8;border-radius:999px;padding:12px 18px;box-shadow:0 6px 16px -6px #1a73e8aa}

/* tema Banner besar (TV): kad review penuh skrin */
.nkc.rvad.rvhb{position:absolute;inset:0;left:0;top:0;width:auto;border-radius:0;transform:none;display:grid;place-items:center}
.rvhb .rvface{aspect-ratio:auto;height:100%;width:100%;gap:24px;padding:0 6% 0 58%!important}
.rvhb .rvw{left:58%;right:6%}
.rvhb .rvw i{width:240px;height:240px}
.rvhb .rvg{width:96px;height:96px}.rvhb .rvg svg{width:54px;height:54px}.rvhb .rvs i{width:44px;height:44px}.rvhb h3{font-size:40px}.rvhb p{font-size:20px}
/* paparan besar */
.rvo{position:fixed;inset:0;z-index:2000;display:grid;place-items:center;padding:20px;background:#05060acc;backdrop-filter:blur(18px) saturate(1.3);-webkit-backdrop-filter:blur(18px) saturate(1.3);opacity:0;transition:opacity .3s ease-out}
.rvo.on{opacity:1}
.rvo[hidden]{display:none}
.rvk{position:relative;width:min(400px,100%);border-radius:28px;padding:12px 18px 20px;text-align:center;color:#fff;overflow:hidden;isolation:isolate;
 background:linear-gradient(160deg,#ffffff2e,#ffffff0d);border:1px solid #ffffff59;box-shadow:inset 0 1px 0 #ffffff66,0 30px 80px -20px #000c;
 transform-style:preserve-3d;transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.rvo:not(.on) .rvk{transform:perspective(900px) translateY(40px) rotateX(28deg) scale(.6)}
.rvgoo{position:absolute;inset:-20%;z-index:-2;filter:url(#rvgoo);opacity:.9}
.rvgoo b{position:absolute;border-radius:50%;width:46%;aspect-ratio:1;mix-blend-mode:screen;animation:rvblob 9s ease-in-out infinite alternate}
.rvgoo b:nth-child(1){background:#4285F4;left:6%;top:4%}
.rvgoo b:nth-child(2){background:#EA4335;right:2%;top:16%;animation-duration:11s;animation-delay:-3s}
.rvgoo b:nth-child(3){background:#FBBC05;left:20%;bottom:2%;animation-duration:10s;animation-delay:-6s}
.rvgoo b:nth-child(4){background:#34A853;right:12%;bottom:10%;animation-duration:12s;animation-delay:-1s}
@keyframes rvblob{0%{transform:translate(0,0) scale(1)}50%{transform:translate(18%,12%) scale(.8)}100%{transform:translate(-14%,-10%) scale(1.15)}}
.rvk::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(160deg,#ffffff1f,#0a0b1099 60%);backdrop-filter:blur(28px) saturate(1.4);-webkit-backdrop-filter:blur(28px) saturate(1.4)}
.rvx{all:unset;position:absolute;top:14px;right:14px;z-index:2;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;cursor:pointer;background:#ffffff1f;border:1px solid #ffffff33}
.rvx:focus-visible{outline:3px solid #fff;outline-offset:2px}
.rvx svg{width:18px;height:18px}
.rvk .rvg{width:56px;height:56px;margin:8px auto 12px;position:relative;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 10px 30px -8px #4285F4aa;transform:translateZ(40px)}
.rvk .rvg svg{width:32px;height:32px}
.rvk h2{margin:0 0 6px;font:600 22px/1.2 Inter,system-ui,sans-serif;letter-spacing:-.01em}
.rvk .rvsub{margin:0 0 16px;font:400 14px/1.5 Inter,system-ui,sans-serif;color:#ffffffc0}
.rvk .rvs{justify-content:center;gap:6px;margin-bottom:18px;transform:translateZ(30px)}
.rvk .rvs i{width:30px;height:30px;animation:none;opacity:0;transform:rotateY(-180deg) scale(.4)}
.rvo.on .rvk .rvs i{animation:rvpop .6s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.35s + var(--i)*.09s)}
@keyframes rvpop{to{opacity:1;transform:rotateY(0) scale(1)}}
.rvqr{position:relative;width:200px;margin:0 auto;padding:12px;border-radius:20px;background:#fff;box-shadow:0 20px 40px -16px #000a;transform:translateZ(50px);overflow:hidden}
.rvqr svg{display:block;width:100%;height:auto}
.rvqr::after{content:"";position:absolute;left:8px;right:8px;height:36px;top:-40px;background:linear-gradient(#1a73e800,#1a73e855 80%,#1a73e8);border-bottom:2px solid #1a73e8;animation:rvscan 2.4s ease-in-out infinite}
@keyframes rvscan{0%{transform:translateY(0)}100%{transform:translateY(240px)}}
.rvcap{margin:14px 0 16px;font:500 14px/1.4 Inter,system-ui,sans-serif;color:#ffffffd9}
.rvopen{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 20px;border-radius:999px;background:#fff;color:#202124;font:600 14px/1 Inter,system-ui,sans-serif;text-decoration:none}
.rvopen:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.rvw i,.rvs i,.rvgoo b,.rvqr::after{animation:none!important}.rvw i:nth-child(2){opacity:.5;transform:scale(1.6)}.rvo.on .rvk .rvs i{opacity:1;transform:none}.rvk,.rvo:not(.on) .rvk{transform:none;transition:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute"><filter id="rvgoo"><feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter></svg>
<div class="rvo" id="rvo" hidden><div class="rvk" role="dialog" aria-modal="true" aria-labelledby="rvh">
 <div class="rvgoo" aria-hidden="true"><b></b><b></b><b></b><b></b></div>
 <button type="button" class="rvx" aria-label="Tutup"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></button>
 <div class="rvg">${G}</div>
 <h2 id="rvh">Puas hati dengan MYR?</h2>
 <p class="rvsub">Kongsi pengalaman anda di Google. Sekejap je, sangat membantu kami.</p>
 ${stars(5)}
 <div class="rvqr">${qr(LINK)}</div>
 <p class="rvcap">Imbas dengan kamera telefon untuk tulis review</p>
 <a class="rvopen" href="${LINK}" target="_blank" rel="noopener">Tulis review di Google</a>
</div></div>`);

const O=document.getElementById('rvo'),K=O.querySelector('.rvk');let back=null;
function open(){if(!O.hidden&&O.classList.contains('on'))return;back=document.activeElement;O.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>O.classList.add('on')));setTimeout(()=>O.querySelector('.rvx').focus({preventScroll:true}),60)}
function close(){if(!O.classList.contains('on'))return;O.classList.remove('on');setTimeout(()=>{O.hidden=true;back&&back.focus&&back.focus({preventScroll:true})},300)}
window.MYRReview={open,close,isOpen:()=>O.classList.contains('on'),link:LINK,
 /* muka kad review dalam karusel (dipanggil dari baru.js) */
 hero:()=>`<div class="rvface">${waves(5)}<div class="rvg">${G}</div>${stars(5)}</div>`,
 face:()=>`<div class="rvface">${waves(4)}<span class="rvtag">${G}Google Review</span><div class="rvg">${G}</div>${stars(5)}<h3>Puas hati dengan MYR?</h3><p>Imbas QR dan beri bintang di Google</p><span class="rvgo">Buka kod QR</span></div>`};
O.addEventListener('click',e=>{if(e.target===O||e.target.closest('.rvx'))close()});
addEventListener('keydown',e=>{if(O.hidden)return;const c=e.keyCode;if(e.key==='Escape'||e.key==='GoBack'||e.key==='BrowserBack'||e.key==='Backspace'||c===4){close();e.preventDefault();e.stopImmediatePropagation()}
 else if(e.key==='Tab'){const f=[...O.querySelectorAll('button,a[href]')],j=f.indexOf(document.activeElement);if(j<0||(e.shiftKey&&j===0)||(!e.shiftKey&&j===f.length-1)){f[e.shiftKey?f.length-1:0].focus();e.preventDefault()}e.stopImmediatePropagation()}
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowDown'){const f=[...O.querySelectorAll('button,a[href]')],j=f.indexOf(document.activeElement),d=(e.key==='ArrowLeft'||e.key==='ArrowUp')?-1:1;f[(j<0?0:j+d+f.length)%f.length].focus();e.preventDefault();e.stopImmediatePropagation()}
 else e.stopImmediatePropagation()},true);
/* kad senget ikut jari / tetikus (3D) */
O.addEventListener('pointermove',e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=K.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;K.style.setProperty('--ry',(x*14).toFixed(2)+'deg');K.style.setProperty('--rx',(-y*14).toFixed(2)+'deg')});
O.addEventListener('pointerleave',()=>{K.style.setProperty('--ry','0deg');K.style.setProperty('--rx','0deg')});

/* lencana bawah logo */
function badge(){const L=document.querySelector('.nklogo');if(!L||L.parentElement.querySelector('.rvb'))return;
 const w=document.createElement('div');w.className='rvwrap';w.style.cssText='display:flex;flex-direction:column;align-items:flex-start';L.replaceWith(w);w.appendChild(L);
 w.insertAdjacentHTML('beforeend',`<button type="button" class="rvb" aria-label="Review kami di Google: buka kod QR">${waves(4)}<span class="rvrow">${G}${stars(5)}</span><span class="rvt"><span class="rvq">Puas hati? </span><b>Imbas &amp; bagi bintang</b></span></button>`);
 w.querySelector('.rvb').addEventListener('click',e=>{e.stopPropagation();open()})}
/* kad review yang dah dilukis sebelum skrip ni dimuat */
const fill=()=>document.querySelectorAll('.nkc.rvad:empty').forEach(c=>{c.innerHTML=window.MYRReview.face()});
const tick=()=>{badge();fill()};tick();new MutationObserver(tick).observe(document.body,{childList:true,subtree:true});
})();
