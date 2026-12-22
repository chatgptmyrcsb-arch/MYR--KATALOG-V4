/* Gerakan kecil yang dikongsi seluruh app (transform & opacity sahaja, ringan di TV):
   garis merah meluncur, cincin fokus meluncur, butang mengecil bila ditekan. Dimuat sebelum app.js. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)'),E='cubic-bezier(.2,.8,.2,1)';
/* kedudukan garis merah (::after) pada satu tab, dalam piksel skrin */
function line(b){if(!b||!b.isConnected)return null;const r=b.getBoundingClientRect(),c=getComputedStyle(b,'::after');if(!r.width||!c.content||c.content==='none')return null;
 const w=parseFloat(c.width),h=parseFloat(c.height),l=parseFloat(c.left),bt=parseFloat(c.bottom);if(!(w>0)||isNaN(l)||isNaN(bt))return null;
 return{x:r.left+l,w,h,l,bt,c:c.backgroundColor}}
/* garis merah meluncur dari tempat lama (hasil line()) ke tab baru */
function glide(b,o){if(RM.matches||!o)return;const n=line(b);if(!n||Math.abs(n.x-o.x)<2)return;
 const i=document.createElement('i');i.setAttribute('aria-hidden','true');i.style.cssText=`position:absolute;pointer-events:none;left:${n.l}px;bottom:${n.bt}px;width:${n.w}px;height:${n.h}px;margin:0;border-radius:2px;background:${n.c};transform-origin:0 0`;
 b.classList.add('gkl');b.appendChild(i);const done=()=>{i.remove();b.classList.remove('gkl')};
 const a=i.animate([{transform:`translateX(${o.x-n.x}px) scaleX(${o.w/n.w})`},{transform:'none'}],{duration:300,easing:E});a.onfinish=a.oncancel=done}

/* cincin fokus: hanya untuk remote TV / papan kekunci. Gaya fokus asal setiap butang tak disentuh; cincin ini penghubung sahaja */
const tv=()=>document.documentElement.classList.contains('tv');
let R=null,pr=null,kt=0,an=null;
const box=el=>{if(!el||el===document.body||!el.getBoundingClientRect)return null;const r=el.getBoundingClientRect();return r.width&&r.height?r:null};
const SKIP='.nkc,.mxc,input,textarea,select,section,main,[role=dialog]',OK='button,a[href],summary,[role=tab],[role=option]';
addEventListener('keydown',e=>{kt=performance.now();pr=box(document.activeElement);if((e.key==='Enter'||e.key===' ')&&!e.repeat)press(document.activeElement)},true);
addEventListener('pointerdown',e=>{kt=0;if(e.button)return;const b=e.target.closest&&e.target.closest('button,a.btn');if(b)press(b)},{capture:true,passive:true});
addEventListener('focusin',e=>{const el=e.target;if(RM.matches||!pr||performance.now()-kt>500||!el.matches||!el.matches(OK)||el.matches(SKIP))return;
 if(!tv()&&!el.closest('#nk'))return; /* web & tablet: skrin lain dah ada kanta sendiri */
 const from=pr;pr=null;requestAnimationFrame(()=>{const r=box(el);if(!r||r.width*r.height>innerWidth*innerHeight*.3)return;
  const dx=from.left+from.width/2-r.left-r.width/2,dy=from.top+from.height/2-r.top-r.height/2;if(Math.abs(dx)+Math.abs(dy)<3)return;
  if(!R){R=document.createElement('div');R.id='gkring';R.setAttribute('aria-hidden','true')}if(!R.isConnected)document.body.appendChild(R);
  const g=3,cl=v=>Math.max(.6,Math.min(1.6,v));Object.assign(R.style,{left:r.left-g+'px',top:r.top-g+'px',width:r.width+2*g+'px',height:r.height+2*g+'px',borderRadius:`calc(${getComputedStyle(el).borderTopLeftRadius} + ${g}px)`});
  if(an)an.cancel();an=R.animate([{opacity:1,transform:`translate(${dx}px,${dy}px) scale(${cl(from.width/r.width)},${cl(from.height/r.height)})`},{opacity:1,transform:'none',offset:.75},{opacity:0,transform:'none'}],{duration:240,easing:E})})},true);
/* butang mengecil sedikit bila ditekan ('scale' berasingan supaya transform asal butang tak terganggu) */
const SC=window.CSS&&CSS.supports&&CSS.supports('scale','1');
function press(b){if(!SC||RM.matches||!b||!b.matches||!b.matches('button,a.btn')||b.disabled||b.matches('.nkc,.mxc,.rvb'))return;try{b.animate([{scale:'1'},{scale:'.95'},{scale:'1'}],{duration:170,easing:'ease-out'})}catch(e){}}
window.MYRGerak={line,glide,E,off:()=>RM.matches};
})();
