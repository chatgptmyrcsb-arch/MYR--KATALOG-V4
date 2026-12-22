/* Bar peratus: muat turun fail besar (360, 3D) dan kemas kini app.
   Peratus hanya ditunjuk bila saiz sebenar diketahui. Kalau tidak, tunjuk saiz yang dah masuk atau bilangan fail. */
(()=>{
const kb=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+' MB':Math.max(1,Math.round(n/1e3))+' KB';
/* muat turun sambil mengira bait. size = saiz selepas dinyahmampat (untuk fail yang dihantar gzip) */
async function ambil(url,o){o=o||{};const ab=new AbortController();let t;const jaga=()=>{clearTimeout(t);t=setTimeout(()=>ab.abort(),30000)};jaga();
 try{const r=await fetch(url,{signal:ab.signal});if(!r.ok){const e=new Error('HTTP '+r.status);e.status=r.status;throw e}
  let s=o.size||(!r.headers.get('content-encoding')&&+r.headers.get('content-length'))||0,d=0;const on=o.on||(()=>{});
  if(!r.body||!r.body.getReader)return await r.blob();
  const rd=r.body.getReader(),c=[];on(0,s);for(;;){const x=await rd.read();if(x.done)break;jaga();c.push(x.value);d+=x.value.length;if(s&&d>s)s=0;on(d,s)}
  return new Blob(c,{type:r.headers.get('content-type')||''})}
 finally{clearTimeout(t)}}
/* nombor besar di tengah. Muncul hanya kalau muat turun lebih 0.35 saat, supaya tak berkelip bila fail dah tersimpan */
function besar(host,label){const e=document.createElement('div');e.className='ldb';e.setAttribute('role','status');e.hidden=true;
 e.innerHTML='<b></b><span class="mpb"><i></i></span><small></small><button type="button" class="btn red" hidden>Cuba lagi</button>';
 const B=e.firstChild,P=e.children[1],S=e.children[2],K=e.lastChild;host.appendChild(e);const t=setTimeout(()=>{e.hidden=false},350);let lg=label,ld=0,ls=0;
 const cat=(d,s)=>{ld=d;ls=s;const p=s?Math.floor(d/s*100):-1;B.textContent=p<0?(d?kb(d):'Memuatkan'):p+'%';P.hidden=p<0;P.style.setProperty('--p',s?d/s:0);S.textContent=s?`${lg} (${kb(d)} / ${kb(s)})`:lg};
 cat(0,0);
 return{p(d,s){e.classList.remove('x');K.hidden=true;cat(d,s)},
  gagal(fn){e.hidden=false;e.classList.add('x');S.textContent=ls?`Terputus pada ${Math.floor(ld/ls*100)}%. Cuba lagi sendiri sekejap lagi.`:'Internet terputus. Cuba lagi sendiri sekejap lagi.';if(!ls)B.textContent='Terputus';K.hidden=false;K.onclick=ev=>{ev.stopPropagation();fn()}},
  siap(){clearTimeout(t);e.remove()}}}
/* ---------- kemas kini app: service worker beritahu bait yang dah sampai ---------- */
let K=null,tutup=0,akhir=null;
function kad(){if(K&&K.isConnected)return K;K=document.createElement('div');K.className='kinik';K.setAttribute('role','status');
 K.innerHTML='<div class="t"><b></b><button type="button" data-kx aria-label="Tutup"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div><span class="mpb"><i></i></span><div class="u"><span></span><button type="button" class="btn" hidden></button></div>';
 K.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('button');if(!b)return;if(b.hasAttribute('data-kx')){tutup=1;K.remove();return}
  if(b.dataset.do==='cuba'){tampil({st:'muat',d:0,s:0,n:0,N:0});window.MYRSemak&&MYRSemak()}else location.reload()});
 document.body.appendChild(K);return K}
function teks(m){const f=m.s?`${Math.floor(m.d/m.s*100)}% (${kb(m.d)} / ${kb(m.s)})`:m.N?`${m.n} / ${m.N} fail`:'Menyambung…';
 return m.st==='siap'?'Versi baru dah masuk.':m.st==='gagal'?`Terputus${m.s?' pada '+Math.floor(m.d/m.s*100)+'%':m.N?` selepas ${m.n} / ${m.N} fail`:''}. App lama masih boleh digunakan.`:'Memuat turun '+f}
function tampil(m){akhir=m;dispatchEvent(new CustomEvent('myr-kini',{detail:m}));if(m.st==='gagal')tutup=0;if(tutup)return;
 const e=kad(),tv=document.documentElement.classList.contains('tv'),b=e.querySelector('.u .btn');
 e.classList.toggle('x',m.st==='gagal');e.classList.toggle('ok',m.st==='siap');
 e.querySelector('b').textContent=m.st==='siap'?'App sudah versi baru':m.st==='gagal'?'Kemas kini terputus':'Kemas kini app';
 e.querySelector('.mpb').style.setProperty('--p',m.st==='siap'?1:m.s?m.d/m.s:m.N?m.n/m.N:0);e.querySelector('.u span').textContent=teks(m)+(tv&&m.st==='gagal'?' Cuba lagi sendiri nanti.':tv&&m.st==='siap'?' App dibuka semula sendiri.':'');
 b.hidden=tv||m.st==='muat';b.className='btn '+(m.st==='gagal'?'red':'dark');b.textContent=m.st==='gagal'?'Cuba lagi':'Buka semula';b.dataset.do=m.st==='gagal'?'cuba':'buka'}
if('serviceWorker' in navigator&&navigator.serviceWorker){let ada=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('message',e=>{const m=e.data;if(!m||m.t!=='kini'||!ada)return;/* pasang kali pertama: tak perlu kad */
  if(m.st==='gagal'){clearTimeout(tampil.r);tampil.r=setTimeout(()=>window.MYRSemak&&MYRSemak(),60000)}tampil(m)})}
window.MYRMuat={ambil,besar,kb,teks,get akhir(){return akhir}};
})();
