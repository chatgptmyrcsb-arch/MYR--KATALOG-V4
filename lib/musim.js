/* Tarikh musim dan pilihan logo MYR (Settings → Paparan TV → Logo MYR ikut musim).
   Tarikh: 1) yang ditukar dalam Settings, 2) Google Calendar Malaysia (musim.json, ditulis GitHub setiap bulan), 3) jadual kiraan dalam lib/logo.js.
   App semak sendiri sekali sebulan dan simpan dalam peranti, jadi TV tanpa internet pun tahu tarikhnya. */
(()=>{
const KUNCI='myr-musim',BULAN=30*864e5,HARI=864e5;
const PER=[['tha','Thaipusam'],['cny','Raya Cina'],['ram','Mula puasa'],['fit','Raya Puasa'],['wes','Wesak'],['adh','Raya Haji'],['dee','Deepavali']];
const GAYA={A:['Lukis tangan'],B:['Tekstur hidup'],D:['Kabinet 3D'],E:['Pintu buka'],H:['Neon'],O:['Kaca warna'],P:['Jeli'],L:['Blok mainan',1],Q:['TV rosak',1],R:['Piksel',1]};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
let simpan={};try{simpan=JSON.parse(localStorage.getItem(KUNCI)||'{}')||{}}catch(e){}
const tulis=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(simpan))}catch(e){}};
const ms=s=>Date.parse(s+'T00:00:00Z'),sah=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')&&!isNaN(ms(s));
/* jadual asal disalin sebelum apa-apa ditindih */
let ASAL=null;const asal=()=>ASAL||(window.KAL?(ASAL=JSON.parse(JSON.stringify(window.KAL))):{});
/* tarikh Google diterima hanya kalau dekat dengan kiraan (3 hari), supaya nama acara yang silap tak rosakkan logo */
function hampir(s){return k=>{const G=((simpan.g||{}).d||{})[k]||[];const x=G.filter(sah).map(g=>[Math.abs(ms(g)-ms(s)),g]).filter(a=>a[0]<=3*HARI).sort((a,b)=>a[0]-b[0])[0];return x?x[1]:null}}
/* jadual setahun: {cny:'…', ram:['…'], …} selepas Google dan Settings */
function tahun(y,c){const a=asal()[y];if(!a)return null;const t=((c||{}).tarikh||{})[y]||{},o={},dari={};
 for(const [k] of PER){if(a[k]===undefined)continue;const L=[].concat(a[k]).map((s,i)=>{const p=[].concat(t[k]||[])[i];if(sah(p)){dari[k+i]='set';return p}const g=hampir(s)(k);if(g){dari[k+i]='google';return g}return s});o[k]=Array.isArray(a[k])?L:L[0]}
 return {o,dari}}
/* tetapan yang dibagi kepada lib/logo.js */
function tetapan(c){c=c||{};const T={};for(const y of Object.keys(asal())){const r=tahun(y,c);if(r)T[y]=r.o}return {on:c.on===0?0:1,gaya:c.gaya||undefined,tutup:c.banjir===0?'ban':'',tarikh:T,sek:c.sek||{}}}
/* semak sekali sebulan; gagal: cuba lagi esok */
async function semak(paksa){const n=Date.now();if(!paksa&&(simpan.t&&n<simpan.t))return false;
 try{const r=await fetch('musim.json?t='+n,{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();if(!j||!j.d||!j.d.fit)throw 0;simpan={t:n+BULAN,g:j,s:n};tulis();if(window.MYRNK&&MYRNK.logo)MYRNK.logo();return true}
 catch(e){simpan.t=n+HARI;simpan.s=simpan.s||0;tulis();return false}}
/* ---------- Settings ---------- */
let thn=0;const BLN=['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'],tk=s=>{const [y,m,d]=s.split('-');return +d+' '+BLN[m-1]+' '+y};
const tgl=(a,on,nm)=>`<label class="tgl"><input type="checkbox" role="switch" data-lg="${a}" ${on?'checked':''}><i aria-hidden="true"></i><span class="sr">${esc(nm)}</span></label>`,ln=(b,s,x)=>`<div class="sln"><span><b>${b}</b>${s?`<small>${s}</small>`:''}</span>${x}</div>`;
const gayaKini=c=>[...((c||{}).gaya||(window.MYRLogo?MYRLogo.DEF.gaya:'ABDEHOP'))];
function halaman(v){const c=v.logo||{},on=c.on!==0,G=gayaKini(c),n=new Date(),Y=[n.getFullYear(),n.getFullYear()+1,n.getFullYear()+2];if(!Y.includes(thn))thn=n.getMonth()===11?Y[1]:Y[0];
 const r=tahun(thn,c),sek=(c.sek||{})[thn]||(window.MUSIM&&MUSIM.SEK&&MUSIM.SEK[thn])||[],ada=simpan.g&&simpan.g.pada,kini=window.MYRLogo?MYRLogo.musim().map(k=>MYRLogo.N[k]):[];
 const ket=!r?'':Object.values(r.dari).includes('google')?`Ikut Google Calendar Malaysia, diambil ${tk(ada)}.`:`Ikut kiraan app. App semak Google Calendar sendiri setiap bulan${simpan.s?', kali terakhir '+tk(new Date(simpan.s).toISOString().slice(0,10)):''}.`;
 return `<div class="ed"><h3>Logo MYR ikut musim</h3><p class="mut">Logo atas kiri bertukar gaya secara rawak dan ikut musim hari ini${kini.length?`: <b>${esc(kini.join(', '))}</b>`:' (sekarang biasa)'}.</p>${ln('Logo hidup','Tutup kalau nak tulisan MYR Furniture yang biasa',tgl('on',on,'Logo hidup'))}${on?ln('Logo banjir','Keluar Disember hingga pertengahan Januari',tgl('banjir',c.banjir!==0,'Logo banjir')):''}
 ${on?`<p class="flab">Gaya yang bergilir</p><div class="lgg">${Object.entries(GAYA).map(([k,[nm,b]])=>`<label class="lgk${G.includes(k)?' on':''}"><canvas width="190" height="150" data-lgc="${k}" aria-hidden="true"></canvas><span><b>${nm}</b><small>${b?'Berat, TV lama mungkin perlahan':'Laju'}</small></span>${tgl('g'+k,G.includes(k),nm)}</label>`).join('')}</div>`:''}</div>
 ${on?`<div class="ed"><h3>Tarikh musim</h3><p class="mut">${ket}</p><div class="spills" role="group" aria-label="Tahun">${Y.map(y=>`<button type="button" class="spl" data-lgy="${y}" aria-pressed="${y===thn}">${y}</button>`).join('')}</div>
 ${r?`<div class="lgt">${PER.filter(([k])=>r.o[k]!==undefined).flatMap(([k,nm])=>[].concat(r.o[k]).map((s,i,a)=>`<label class="fld">${nm}${a.length>1?' '+(i+1):''}${r.dari[k+i]==='set'?' (ditukar)':''}<input type="date" data-lgd="${k}|${i}" value="${s}" min="${thn}-01-01" max="${thn}-12-31"></label>`)).join('')}</div>${((c.tarikh||{})[thn])?'<button type="button" class="btn ghost" data-lgr>Guna tarikh asal</button>':''}`:'<p class="mut">Tiada jadual untuk tahun ini.</p>'}</div>
 <div class="ed"><h3>Cuti sekolah ${thn}</h3><p class="mut">${sek.length?'Logo cuti sekolah keluar dalam tarikh ini.':'Belum dimasukkan. Cuti sekolah tak boleh dikira, jadi masukkan bila KPM keluarkan takwim.'}</p>${sek.map((p,i)=>`<div class="lgs"><label class="fld">Mula<input type="date" data-lgq="${i}|0" value="${esc(p[0])}"></label><label class="fld">Tamat<input type="date" data-lgq="${i}|1" value="${esc(p[1])}"></label><button type="button" class="btn ghost" data-lgx="${i}" aria-label="Buang cuti ${i+1}">Buang</button></div>`).join('')}<button type="button" class="btn dark" data-lgn>Tambah cuti</button></div>`:''}`}
/* lukis contoh setiap gaya sekali (gambar diam, ringan) */
new MutationObserver(()=>{if(!window.MYRLogo)return;document.querySelectorAll('canvas[data-lgc]:not([data-s])').forEach(e=>{e.dataset.s=1;try{const l=MYRLogo.contoh(e,e.dataset.lgc);l.lukis(0);l.lukis(3.2)}catch(er){}})}).observe(document.body,{childList:true,subtree:true});
/* perubahan dari Settings. v = draft.tv. true = ada perubahan */
function ubah(v,d,t){const c=v.logo={...(v.logo||{})},y=thn,salinSek=()=>{const L=((c.sek||{})[y]||(window.MUSIM&&MUSIM.SEK[y])||[]).map(p=>[...p]);c.sek={...(c.sek||{}),[y]:L};return L};
 if(d.lg){const on=t.checked;if(d.lg==='on')c.on=on?1:0;else if(d.lg==='banjir')c.banjir=on?1:0;
  else{const k=d.lg[1],G=gayaKini(c).filter(x=>x!==k);if(on)G.push(k);if(!G.length){t.checked=true;return 'Mesti ada sekurang-kurangnya satu gaya.'}c.gaya=Object.keys(GAYA).filter(x=>G.includes(x)).join('')}return true}
 if(d.lgd){if(!sah(t.value)||+t.value.slice(0,4)!==y)return 'Tarikh mesti dalam tahun '+y+'.';const [k,i]=d.lgd.split('|'),r=tahun(y,c),T={...(c.tarikh||{})},o={...(T[y]||{})},L=[].concat(r.o[k]);L[+i]=t.value;o[k]=L.length>1||Array.isArray(asal()[y][k])?L:L[0];T[y]=o;c.tarikh=T;return true}
 if(d.lgr!==undefined){const T={...(c.tarikh||{})};delete T[y];c.tarikh=T;return true}
 if(d.lgq){if(!sah(t.value))return 'Tarikh tak lengkap.';const [i,j]=d.lgq.split('|').map(Number),L=salinSek();L[i][j]=t.value;if(L[i][1]<L[i][0])L[i][1-j]=t.value;return true}
 if(d.lgn!==undefined){const L=salinSek(),n=new Date(),a=`${y}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;L.push([a,a]);return true}
 if(d.lgx!==undefined){salinSek().splice(+d.lgx,1);return true}
 return false}
setTimeout(()=>semak(),15000);setInterval(()=>semak(),12*36e5);
window.MYRMusim={halaman,ubah,tetapan,tahun,semak,pilihTahun:y=>{thn=+y}};
})();
