/* Lawatan kilang 360° (VR): tab terakhir dalam bar atas karusel.
   Link disimpan dalam Settings → Syarikat ("Link lawatan kilang 360°"). Kosongkan link untuk sorok tab.
   Skrip ni dimuat SEBELUM app.js supaya kekunci remote/papan kekunci ditangkap dulu bila halaman ni terbuka. */
(()=>{
const $=id=>document.getElementById(id);
const A=()=>window.MYRApp||{};
const url=()=>String(((A().COMPANY)||{}).vr||'').trim();
let pushed=false,skip=0,last=null,loadT=0;

function el(){let r=$('vrx');if(r)return r;r=document.createElement('section');r.id='vrx';r.className='vrx';r.hidden=true;
 r.setAttribute('role','dialog');r.setAttribute('aria-modal','true');r.setAttribute('aria-label','Lawatan kilang 360 darjah');
 r.innerHTML=`<header class="vrhd"><button type="button" class="vrb" data-vrx aria-label="Kembali ke katalog">‹ <span>Kembali</span></button>
  <div class="vrt"><b>Lawatan kilang 360°</b><span id="vrsub">Tengok sendiri cara kabinet dibuat</span></div>
  <button type="button" class="vrb" data-vrfull>Buka penuh ›</button></header>
  <div class="vrbody"><iframe id="vrf" title="Lawatan kilang 360 darjah" allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
  <div class="vrload" id="vrload" role="status"><i></i><span>Memuatkan lawatan kilang…</span></div>
  <div class="vrqr" id="vrqr" hidden></div></div>`;
 document.body.appendChild(r);
 r.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-vrx'))close();else if(b.hasAttribute('data-vrfull'))full()});
 $('vrf').addEventListener('load',()=>{if(!$('vrf').src)return;clearTimeout(loadT);$('vrload').hidden=true});
 return r}

function open(){const u=url();if(!u)return;const r=el(),tv=A().DEV==='tv';last=document.activeElement;
 const f=$('vrf');if(f.dataset.u!==u){f.dataset.u=u;$('vrload').hidden=false;$('vrload').querySelector('span').textContent='Memuatkan lawatan kilang…';f.src=u;
  clearTimeout(loadT);loadT=setTimeout(()=>{if(!$('vrload').hidden)$('vrload').querySelector('span').textContent='Internet perlahan… atau tekan "Buka penuh".'},15000)}
 const q=$('vrqr');q.hidden=!tv;if(tv&&A().qrSvg)q.innerHTML=`${A().qrSvg(u)}<span>Imbas untuk lawatan<br>di phone sendiri</span>`;
 r.classList.toggle('tv',tv);r.hidden=false;document.documentElement.classList.add('vr-on');
 requestAnimationFrame(()=>{r.classList.add('on');const b=r.querySelector('[data-vrx]');try{b.focus({preventScroll:true})}catch(er){}});
 if(!pushed){try{history.pushState({vr:1},'');pushed=true}catch(er){}}}

function close(fromPop){const r=$('vrx');if(!r||r.hidden)return false;r.classList.remove('on');r.hidden=true;document.documentElement.classList.remove('vr-on');
 if(pushed&&!fromPop){pushed=false;skip++;try{history.back()}catch(er){skip--}}pushed=false;
 const t=document.querySelector('#nkcats [data-vr]')||last;if(t)try{t.focus({preventScroll:true})}catch(er){}return true}

/* Buka penuh: APK buka dalam browser (luar app), web buka tab baru */
function full(){const u=url();if(!u)return;const w=window.open(u,'_blank','noopener');if(!w)location.href=u}

const isOpen=()=>{const r=$('vrx');return !!r&&!r.hidden};
addEventListener('popstate',()=>{if(skip){skip--;return}if(isOpen())close(true)});
/* remote TV / papan kekunci: kiri-kanan antara butang, Back/Escape tutup. Kekunci tak sampai ke karusel di belakang. */
addEventListener('keydown',e=>{if(!isOpen())return;const k=e.key;
 if(k==='Escape'||k==='Backspace'&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')||k==='GoBack'||k==='BrowserBack'){e.preventDefault();e.stopImmediatePropagation();close();return}
 if(e.target&&e.target.tagName==='IFRAME')return;
 const bs=[...$('vrx').querySelectorAll('.vrhd button')],i=bs.indexOf(document.activeElement);
 if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();e.stopImmediatePropagation();const n=bs[(Math.max(0,i)+(k==='ArrowRight'?1:bs.length-1))%bs.length];if(n)n.focus();return}
 if(k==='ArrowDown'){e.preventDefault();e.stopImmediatePropagation();try{$('vrf').focus()}catch(er){}return}
 if(k==='Enter'||k===' '){if(i>=0){e.preventDefault();e.stopImmediatePropagation();bs[i].click()}return}
 e.stopImmediatePropagation()},true);
/* tab dalam bar atas */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-vr]');if(!b)return;e.preventDefault();open()});
window.MYRKilang={open,close,isOpen,url};
})();
