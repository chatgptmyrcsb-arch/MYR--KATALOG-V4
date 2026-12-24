/* Iklan ukiran (vintage engraving) dalam kad Google Review: ukur, 3D, QC, pasang, QC, warranty.
   Main hanya bila kad di tengah dan tiada skrin lain di atasnya. Kad lain tunjuk babak akhir sahaja.
   Gerakan transform dan opacity; hanya satu babak hidup pada satu masa. Gambar dalam lib/img/ukir, dimuat bila kad mula sampai. */
(()=>{
const D=document,U='lib/img/ukir/',RM=matchMedia('(prefers-reduced-motion:reduce)');
const GB=['arched','bead','raised','reeded','shaker','xpanel','pensel','pemutar','sisi','atas','sinki','solek','dapur','foto'];
const P=GB.slice(0,6),i=(n,s='')=>`<div class="g i-${n}"${s?` style="${s}"`:''}></div>`,dt='<span class="dt"></span>';
const bul=(r,o)=>{let s='';for(let a=0;a<=366;a+=6){const q=r+1.6*Math.sin(a/23+o),t=a*Math.PI/180;s+=(a?'L':'M')+(110+q*Math.sin(t)).toFixed(1)+' '+(110-q*Math.cos(t)).toFixed(1)}return s};
const bintang='<span class="bt" aria-hidden="true">'+[0,1,2,3,4].map(k=>`<i style="--i:${k}"></i>`).join('')+'</span>';
const kotak=(k,isi)=>`<div class="kt ${k}"><div class="kb"><div class="mb"></div><div class="mk0"></div><div class="mr">${isi?i('sisi'):''}</div><div class="ml">${isi?i('sisi'):''}</div><div class="ma">${isi?i('atas'):''}</div>${isi?'<div class="ra"></div><div class="ra dua"></div>':''}<div class="md">${isi?i('raised'):''}</div></div></div>`;
const tanda=(c='')=>`<svg class="cek ${c}" viewBox="0 0 100 80"><path pathLength="1" d="M8 44L36 70L92 8"/></svg>`;
/* [tempoh ms, isi] */
const B=[
[550,'<div class="lg"></div>'],
[600,i('raised')+`<svg class="rg" viewBox="0 0 220 220"><path pathLength="1" d="${bul(105,0)}"/><path pathLength="1" d="${bul(102,2)}"/></svg><div class="or">${dt}</div>`],
[750,'<div class="w">ukur</div><div class="tk"></div><div class="ln"></div>'+i('pensel')],
[500,i('sinki')+'<hr class="a"><hr class="b"><hr class="c">'],
[750,'<div class="w">3D</div>'+kotak('rangka')],
[950,'<div class="w">3D</div>'+kotak('siap',1)],
[250,i('raised')],[250,i('reeded')],[250,i('xpanel')],
[600,'<div class="ct">'+[4,1,4,3,2,5,0,1,2].map((p,k)=>i(P[p],`left:${20+k%3*82}px;top:${-26+(k/3|0)*112}px`)).join('')+'</div>'],
[800,'<div class="gl">'+Array.from({length:10},(_,k)=>i(P[k%6],`--n:${k}`)).join('')+'</div>'+dt],
[900,'<div class="w">QC</div>'+i('shaker')+'<div class="kn"><div class="kl">'+i('shaker')+'</div></div>'],
[450,'<div class="w">QC</div>'+tanda()],
[650,'<div class="w">pasang</div><div class="py"></div><div class="sk"><s></s>'+i('pemutar')+'</div>'],
[700,'<div class="w">pasang</div><u></u><u></u>'+i('shaker')+i('reeded')+i('shaker')],
[300,i('solek')],
[450,i('dapur')+[1,2,3,4,5].map(k=>`<hr style="--n:${k}">`).join('')],
[1000,i('dapur')+'<div class="kn"><div class="kl">'+i('foto')+'</div></div><div class="w lb">QC</div>'],
[1200,i('dapur')+`<div class="lp">${i('foto')}</div><div class="w lb">QC${tanda()}</div>`],
[1200,'<div class="mh"></div>'+tanda('kc')+'<div class="w">warranty</div>'],
[3200,'<div class="lk0"></div><h3>Suka hasil kerja kami?</h3>'+bintang]
],AKHIR=B.length-1;
const css=`
@font-face{font-family:MYRUkir;font-weight:700;font-display:swap;src:url(${U}huruf.woff2) format('woff2')}
.nkc.rvad.rg-ukir{background:#fff!important;color:#111;overflow:hidden}
.nkc.rvad.rg-ukir:not(.rvhb){min-height:0}
.uk{position:relative;display:block;width:100%;aspect-ratio:270/324;overflow:hidden;background:#fff;color:#111;text-align:left;border-radius:inherit;--e:cubic-bezier(.2,.8,.2,1)}
.nk.tmx .rg-ukir .uk{aspect-ratio:auto;height:100%}.nkc.rvad.rvhb.rg-ukir{background:#111216!important}.rvhb .uk{position:absolute;right:9%;top:17%;height:62%;width:auto;border-radius:22px}
/* tema Penuh skrin dan Menu nama: tiada bayang atau tajuk lain di atas iklan */
.nk.uk-on.hb .nkhb::after{opacity:0}.nk.uk-on[data-tema=senarai] #nkinf{visibility:hidden}
.uk *{box-sizing:border-box}.uk-p{position:absolute;left:0;right:0;top:0;bottom:calc(46px*var(--s,1));overflow:hidden}
.uk-k{position:absolute;left:0;right:0;bottom:0;height:calc(46px*var(--s,1));background:#111;color:#fff;display:flex;align-items:center;justify-content:center;gap:.6em;font:600 calc(14px*var(--s,1))/1 Inter,system-ui,sans-serif}
.uk-k span{display:grid;place-items:center;width:1.85em;height:1.85em;border-radius:50%;background:#fff}.uk-k svg{width:1.15em;height:1.15em}
/* pentas 270 x 278, diskala ikut kad. --mx --my = ruang lebih di tepi untuk gambar penuh */
.uk-s{position:absolute;left:50%;top:50%;width:270px;height:278px;margin:-139px 0 0 -135px;transform:scale(var(--s,1))}
.uk-f{position:absolute;inset:0;opacity:0;visibility:hidden}.uk-f.on{opacity:1;visibility:visible}.uk-f:not(.on) *{animation:none!important}
.uk .g{position:absolute;background:center/100% 100% no-repeat}
${GB.map(n=>`.uk.sedia .i-${n},.rvuk .i-${n}{background-image:url(${U}${n}.webp)}`).join('')}
.uk .w{position:absolute;left:0;right:0;top:20px;text-align:center;font:700 52px/1 MYRUkir,Georgia,serif;letter-spacing:-.03em;white-space:nowrap}
.uk .dt{position:absolute;border-radius:50%;background:#e11d2a}
.uk :is(.i-sinki,.i-solek,.i-dapur,.i-foto){inset:calc(-1*var(--my,0px)) calc(-1*var(--mx,0px));background-size:cover}
.uk .lg,.uk .lk0{position:absolute;background:url(${U}logo.svg) center/contain no-repeat}.uk .lg{left:45px;top:55px;width:180px;height:168px}.uk .lk0{left:98px;top:14px;width:74px;height:69px}
.on>.lg{animation:ukjt .32s cubic-bezier(.2,.9,.3,1) backwards}@keyframes ukjt{from{transform:scale(1.7);opacity:0}}
/* bulatan dakwat */
.uk .rg{position:absolute;left:25px;top:29px;width:220px;height:220px}.rg path{fill:none;stroke:#111;stroke-width:5;stroke-linecap:round;stroke-dasharray:1 1}.rg path+path{stroke-width:2.4}
.on>.rg path{animation:uklk .4s cubic-bezier(.5,0,.3,1) backwards}@keyframes uklk{from{stroke-dashoffset:1}}
.uk .or{position:absolute;left:135px;top:139px;width:0;height:0}.or .dt{left:-7px;top:-112px;width:14px;height:14px}.on>.or{animation:ukps .4s cubic-bezier(.5,0,.3,1)}@keyframes ukps{from{transform:rotate(-360deg)}}
.b1 .g{left:93px;top:75px;width:84px;height:128px}.on.b1>.g{animation:ukms .24s .2s var(--e) backwards}@keyframes ukms{from{transform:scale(.2) rotate(-40deg);opacity:0}}
/* ukur */
.b2 .w{top:66px!important;font-size:62px!important}.uk .ln{position:absolute;left:34px;top:180px;width:202px;height:4px;border-radius:2px;background:#e11d2a;transform-origin:0 0}
.on>.ln{animation:uktr .5s .08s cubic-bezier(.45,0,.3,1) backwards}@keyframes uktr{from{transform:scaleX(0)}}
.uk .tk{position:absolute;left:34px;top:190px;width:203px;height:16px;background:repeating-linear-gradient(90deg,#111 0 1.5px,#0000 1.5px 10.05px)}.tk::after{content:"";position:absolute;inset:16px 0 -8px;background:repeating-linear-gradient(90deg,#111 0 1.5px,#0000 1.5px 50.2px)}
.b2 .g{left:236px;top:163px;width:230px;height:38px;transform-origin:0 50%;transform:rotate(47deg)}.on.b2>.g{animation:ukpn .5s .08s cubic-bezier(.45,0,.3,1) backwards}@keyframes ukpn{from{transform:translateX(-202px) rotate(47deg)}}
.uk hr{position:absolute;margin:0;border:0;background:#e11d2a;height:3px;left:calc(-1*var(--mx,0px));right:calc(-1*var(--mx,0px));transform-origin:0 0}
.b3 .a{top:104px}.b3 .b{top:172px}.b3 .c{left:104px;right:auto;width:3px;height:auto;top:calc(-1*var(--my,0px));bottom:calc(-1*var(--my,0px))}
.on.b3>hr{animation:uktr .24s .04s var(--e) backwards}.on.b3>.b{animation-delay:.12s}.on.b3>.c{animation:ukty .24s .2s var(--e) backwards}@keyframes ukty{from{transform:scaleY(0)}}
.on>:is(.i-sinki,.i-dapur){animation:ukdk .6s linear}@keyframes ukdk{from{transform:scale(1.12)}}.b18>.i-dapur{animation:none!important}
/* kabinet 3D: rangka garis dulu, kemudian pepejal dan pintu terbuka */
.uk .kt{position:absolute;left:0;right:0;top:78px;bottom:0;perspective:760px}.kb{position:absolute;left:96px;top:14px;width:112px;height:160px;transform-style:preserve-3d;transform:rotateX(-14deg) rotateY(-32deg)}
.kb>div{position:absolute;box-sizing:border-box;border:2px solid #111;backface-visibility:visible}.kb .g{inset:-2px}.mb,.md{inset:0}.mb{transform:translateZ(-38px)}.md{transform-origin:0 50%;transform:translateZ(38px)}
.mr,.ml{top:0;bottom:0;left:18px;width:76px}.mr{transform:rotateY(90deg) translateZ(56px)}.ml{transform:rotateY(-90deg) translateZ(56px)}
.ma,.mk0{left:0;right:0;top:42px;height:76px}.ma{transform:rotateX(90deg) translateZ(80px)}.mk0{transform:rotateX(-90deg) translateZ(80px)}
.siap .kb>div{background:#fff}.siap .ra{left:0;right:0;top:15px;height:76px;transform:rotateX(90deg)}.siap .ra.dua{top:68px}
.siap .md{transform:translateZ(38px) rotateY(-96deg)}
.on .rangka .kb{animation:ukrk .75s linear}@keyframes ukrk{from{transform:rotateX(-30deg) rotateY(70deg) scale(.7)}}
.on .siap .kb{animation:uksp .95s cubic-bezier(.3,.4,.3,1)}@keyframes uksp{from{transform:rotateX(-14deg) rotateY(-32deg)}45%{transform:rotateX(-14deg) rotateY(22deg)}}
.on .siap .md{animation:ukbk .45s .4s cubic-bezier(.4,0,.2,1) backwards}@keyframes ukbk{from{transform:translateZ(38px)}}
/* pintu dekat, semua pintu, gelang */
:is(.b6,.b7,.b8)>.g{left:35px;top:24px;width:200px;height:307px}.on:is(.b6,.b7,.b8)>.g{animation:ukd3 .3s linear}@keyframes ukd3{from{transform:scale(1.14)}}
.uk .ct{position:absolute;inset:0}.ct .g{width:66px;height:101px}.on>.ct{animation:ukjh .4s var(--e)}@keyframes ukjh{from{transform:scale(3.6)}}
.uk .gl{position:absolute;left:135px;top:139px;width:0;height:0}.gl .g{left:-19px;top:-122px;width:38px;height:58px;transform-origin:19px 122px;transform:rotate(calc(var(--n)*36deg))}.on>.gl{animation:ukgl .8s linear}@keyframes ukgl{from{transform:rotate(-80deg) scale(.82)}}.b10>.dt{left:129px;top:133px;width:12px;height:12px}
/* QC: kanta lalu atas pintu */
.b11>.g{left:85px;top:86px;width:100px;height:153px}.uk .kn{position:absolute;left:104px;top:120px;width:104px;height:104px;border-radius:50%;border:7px solid #111;background:#fff;box-shadow:inset 0 0 0 2px #fff}.kn::after{content:"";position:absolute;left:88px;top:80px;width:62px;height:15px;border-radius:8px;background:#111;transform-origin:0 50%;transform:rotate(45deg)}
.kl{position:absolute;inset:0;border-radius:50%;overflow:hidden}.kl .g{left:-91px;top:-141px;width:220px;height:337px}
.on>.kn{animation:ukkn .8s cubic-bezier(.45,0,.3,1) backwards}@keyframes ukkn{from{transform:translate(-80px,-20px)}45%{transform:translate(-46px,14px)}}
.on>.kn .g{animation:ukkg .8s cubic-bezier(.45,0,.3,1) backwards}@keyframes ukkg{from{transform:translate(96px,24px)}45%{transform:translate(55px,-17px)}}
.b12 .w{top:44px!important;font-size:74px!important}.uk .cek{position:absolute;left:85px;top:140px;width:100px;height:80px;overflow:visible}.cek path{fill:none;stroke:#e11d2a;stroke-width:13;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 1}
.on>.cek path{animation:uklk .26s .04s ease-out backwards}
/* pasang: skru masuk, kemudian pintu */
.uk .py{position:absolute;left:0;top:120px;width:84px;height:96px;border:3px solid #111;border-left:0;background:repeating-linear-gradient(0deg,#111 0 1.4px,#0000 1.4px 6px);margin-left:calc(-1*var(--mx,0px));width:calc(84px + var(--mx,0px))}
.uk .sk{position:absolute;left:84px;top:150px;width:260px;height:36px}.sk s{position:absolute;left:0;top:11px;width:10px;height:14px;background:#111;border-radius:0 5px 5px 0}.sk .g{left:10px;top:-3px;width:252px;height:42px}
.on>.sk{animation:uksk .5s .05s linear backwards}@keyframes uksk{from{transform:translateX(46px)}}.sk s::before{content:"";position:absolute;right:10px;top:4px;width:44px;height:6px;background:repeating-linear-gradient(100deg,#111 0 3px,#fff 3px 5px)}.uk .py{z-index:1}
.b14 .g{width:78px;height:119px;top:98px}.b14 .g:nth-of-type(2){left:18px;--x:-160px}.b14 .g:nth-of-type(3){left:96px;--y:200px}.b14 .g:nth-of-type(4){left:174px;--x:160px}
.b14 u{position:absolute;left:10px;right:10px;height:9px;background:#111}.b14 u:nth-of-type(1){top:87px}.b14 u:nth-of-type(2){top:219px}
.on.b14>.g{animation:ukpa .26s var(--e) backwards}.on.b14>.g:nth-of-type(3){animation-delay:.1s}.on.b14>.g:nth-of-type(4){animation-delay:.2s}@keyframes ukpa{from{transform:translate(var(--x,0),var(--y,0))}}
.b16 hr{height:1.5px;top:calc(var(--n)*46px)}.on.b16>hr{animation:uktr .26s calc(var(--n)*.03s) backwards}
.uk .lp{position:absolute;inset:calc(-1*var(--my,0px)) calc(-1*var(--mx,0px));overflow:hidden}.lp .i-foto{inset:0!important}
.on>.lp{animation:uksa .55s cubic-bezier(.5,0,.2,1) backwards}.on>.lp>*{animation:uksb .55s cubic-bezier(.5,0,.2,1) backwards}@keyframes uksa{from{transform:translateX(-100%)}}@keyframes uksb{from{transform:translateX(100%)}}
/* QC selepas pasang: warna sebenar nampak dalam kanta */
.b17>.kn{left:112px;top:66px;width:128px;height:128px}.b17>.kn::after{left:108px;top:100px}.b17 .kl .g{inset:auto;left:calc(-119px - var(--mx,0px));top:calc(-73px - var(--my,0px));width:calc(270px + 2*var(--mx,0px));height:calc(278px + 2*var(--my,0px))}
.on.b17>.kn{animation:ukq2 .9s cubic-bezier(.45,0,.3,1) backwards}@keyframes ukq2{from{transform:translate(-110px,-60px)}45%{transform:translate(-70px,50px)}}
.on.b17>.kn .g{animation:ukqg .9s cubic-bezier(.45,0,.3,1) backwards}@keyframes ukqg{from{transform:translate(110px,60px)}45%{transform:translate(70px,-50px)}}
.uk .lb{left:calc(-1*var(--mx,0px));right:auto;top:auto!important;bottom:calc(-1*var(--my,0px));background:#fff;padding:9px 16px 13px;font-size:36px;display:flex;gap:10px;align-items:center}.uk .lb .cek{position:static;width:32px;height:26px}.on>.lb .cek path{animation:uklk .26s .5s ease-out backwards}
/* warranty: mohor */
.uk .mh{position:absolute;left:43px;top:12px;width:184px;height:184px;background:url(${U}mohor.svg) center/100%}.on>.mh{animation:ukmh 1.2s cubic-bezier(.2,.7,.3,1)}@keyframes ukmh{from{transform:rotate(-120deg) scale(1.5);opacity:0}20%{opacity:1}}
.uk .cek.kc{left:110px;top:86px;width:50px;height:40px}.on>.kc path{animation-delay:.4s}.b19 .w{top:212px!important;font-size:46px!important}.on.b19>.w{animation:uknk .26s .15s var(--e) backwards}@keyframes uknk{from{transform:translateY(80px)}}
/* akhir: bintang ukiran */
.uk .b${AKHIR} h3{position:absolute;left:16px;right:16px;top:100px;margin:0;color:#111!important;font:700 34px/1.08 MYRUkir,Georgia,serif;letter-spacing:-.02em;text-align:center;text-wrap:balance;display:block!important}
.bt{display:flex;justify-content:center;gap:2px}.bt i{display:block;width:49px;height:51px;background:url(${U}bintang.svg) center/contain no-repeat}
.uk .bt{position:absolute;left:0;right:0;top:193px}.uk.jalan .on>.bt i{animation:ukbt .24s calc(.08s + var(--i)*.09s) cubic-bezier(.3,1.3,.5,1) backwards}@keyframes ukbt{from{transform:scale(2.4) rotate(-50deg);opacity:0}}
/* paparan QR */
.rvo .rvuk{width:calc(780*var(--r));height:calc(400*var(--r));grid-template-columns:calc(470*var(--r)) 1fr;gap:0;padding:0;overflow:hidden;border:0;border-radius:calc(14*var(--r))}
.rvuk .gb{position:relative;overflow:hidden;height:100%;width:100%}.rvuk .g,.rvuk .lp{position:absolute;inset:0;background-size:cover;background-position:center;overflow:hidden}
.rvo.on .rvuk{animation:ukpl .24s cubic-bezier(.2,.8,.2,1)}@keyframes ukpl{from{transform:translateY(calc(40*var(--r)));opacity:0}}
.rvo.on .rvuk .lp{animation:uksa .7s .4s cubic-bezier(.5,0,.2,1) backwards}.rvo.on .rvuk .lp .g{animation:uksb .7s .4s cubic-bezier(.5,0,.2,1) backwards}
.rvo .rvuk .rvpt{display:grid;justify-items:center;align-content:center;text-align:center;gap:calc(12*var(--r));padding:calc(16*var(--r))}
.rvo .rvuk h2{font:700 calc(28*var(--r))/1.1 MYRUkir,Georgia,serif;letter-spacing:-.02em;text-wrap:balance}.rvo .rvuk .rvqi{width:calc(200*var(--r))!important}.rvuk .bt{gap:calc(3*var(--r))}.rvuk .bt i{width:calc(32*var(--r));height:calc(34*var(--r))}
.rvo.tg .rvuk{width:calc(342*var(--r));height:calc(640*var(--r));grid-template-columns:1fr;grid-template-rows:calc(200*var(--r)) 1fr;align-content:stretch;gap:0;padding:0}.rvo.tg .rvuk .rvqi{width:calc(210*var(--r))!important;order:0}.rvo.tg .rvuk :is(.rvopen,.rvcap){order:0}
@media(prefers-reduced-motion:reduce){.uk *,.rvuk *{animation:none!important}}
`;
const st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
const G=()=>window.MYRReview&&MYRReview.G||'';
/* kad: babak akhir sahaja. Babak lain dimasukkan bila kad mula main, supaya karusel kekal ringan */
const kad=()=>`<div class="uk"><div class="uk-p"><div class="uk-s"><div class="uk-f on b${AKHIR}">${B[AKHIR][1]}</div></div></div><div class="uk-k"><span>${G()}</span>Imbas kod QR</div></div>`;
const panel=b=>`<div class="rvp rvpn rvuk"><div class="gb"><div class="g i-dapur"></div><div class="lp"><div class="g i-foto"></div></div></div><div class="rvpt"><h2>Suka hasil kerja kami?</h2>${bintang}<span class="rvqi" role="img" aria-label="Kod QR ulasan Google"></span>${b}</div></div>`;
let muat=null;const siap=()=>muat||(muat=Promise.all(GB.map(n=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>{const q=m.decode?m.decode():0;q&&q.then?q.then(ok,ok):ok()};m.onerror=no;m.src=U+n+'.webp'}))).catch(e=>{muat=null;throw e}));
/* saiz ikut kad sebenar (setiap tema ada saiz lain) */
function saiz(u){const w=u.clientWidth,h=u.clientHeight;if(!w||!h)return;const k=w+'x'+h;if(u._k===k)return;u._k=k;const s=Math.min(w/270,h/324),S=u.style;S.setProperty('--s',s.toFixed(4));S.setProperty('--mx',Math.max(0,(w/s-270)/2+1).toFixed(1)+'px');S.setProperty('--my',Math.max(0,((h/s-46)-278)/2+1).toFixed(1)+'px')}
let kini=null,F=[],n=0,t=0,habis=true;
function henti(){clearTimeout(t);const u=kini;kini=null;habis=true;if(u){u.classList.remove('jalan','sedia');u.querySelectorAll('.uk-f').forEach(f=>f.classList.contains('b'+AKHIR)?f.classList.add('on'):f.remove())}F=[]}
function babak(k){F[n]&&F[n].classList.remove('on');n=k;F[k].classList.add('on');t=setTimeout(()=>{if(k===AKHIR)habis=true;babak((k+1)%F.length)},B[k][0])}
function mula(u){henti();kini=u;habis=false;const had=setTimeout(()=>{if(kini===u&&!F.length)habis=true},6000);
 siap().then(()=>{clearTimeout(had);if(kini!==u||!u.isConnected)return;const s=u.querySelector('.uk-s'),a=s.firstElementChild;a.insertAdjacentHTML('beforebegin',B.slice(0,AKHIR).map((b,k)=>`<div class="uk-f b${k}">${b[1]}</div>`).join(''));u.classList.add('sedia');F=[...s.children];
  t=setTimeout(()=>{if(kini!==u)return;habis=false;u.classList.add('jalan');a.classList.remove('on');babak(0)},450)},()=>{clearTimeout(had);if(kini===u)habis=true})}
/* kad mana patut main sekarang */
function semak(){D.querySelectorAll('.uk').forEach(saiz);let u=null;
 if(!D.hidden&&!RM.matches&&!(window.MYRReview&&MYRReview.isOpen())&&!D.querySelector('.nkdet.on,html.mx-on,html.vr-on,#setdlg:not([hidden]),.sheet:not([hidden])')){
  const nk=D.getElementById('nk');if(nk&&!nk.hidden)u=nk.classList.contains('hb')?nk.querySelector('.hbsl.on .uk'):nk.querySelector('.nkc.on .uk')}
 {const nk=D.getElementById('nk');if(nk){const ad=nk.querySelector(nk.classList.contains('hb')?'.hbsl.on .uk':'.nkc.on .uk');nk.classList.toggle('uk-on',!!ad)}}
 if(u!==kini){if(u)mula(u);else henti()}else if(kini&&!kini.isConnected)henti()}
let q=0;const nanti=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;semak()})};
setInterval(semak,600);addEventListener('resize',nanti);
window.MYRUkir={kad,panel,semak:nanti,sibuk:()=>!!kini&&!habis,siap,babak:B.length,tempoh:B.reduce((a,b)=>a+b[0],0),css:'rvuk'};
})();
