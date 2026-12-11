/* Tab Material: pecahan lapisan setiap material pintu (TV, telefon, web).
   Dibuka dari butang "Material" di sebelah tab kategori. Skrin sendiri, tak ubah state configurator. */
(()=>{
/* Gabungan material + papan. Lapisan dari luar ke dalam: [kelas tekstur, nama, keterangan, tebal visual atau warna frame] */
const MATS=[
{n:'Melamine',core:'Chipboard Resin E1',sa:'t-mel',sb:'t-chip',r:[3,2,5,5],fb:0,plus:['Harga paling jimat untuk satu set penuh','Corak paling banyak: kayu, solid, marble, tekstur','Permukaan licin, senang lap'],
 L:[['t-mel','Kertas melamine','Corak kayu, solid, marble atau tekstur'],['t-chip','Chipboard Resin E1','Serpihan kayu dimampat dengan resin. Standard E1',14],['t-back','Kertas melamine belakang','Imbangi pintu supaya tak meleding'],['ring','Edging PVC','Tutup tepi, elak air masuk ke papan','#d9b994']]},
{n:'HPL / Formika',core:'Blockboard',sa:'t-hpl',sb:'t-block',r:[4,4,4,4],fb:0,plus:['Permukaan keras, tahan calar dan tahan haba','Blockboard lebih kukuh, pegang skru lebih kuat','Ada kemasan matte dan gloss'],
 L:[['t-hpl','HPL / Formika','Lapisan keras, matte atau gloss'],['t-glue','Gam','Lekat HPL rapat pada papan',3],['t-block','Blockboard','Teras jalur kayu, kukuh',14],['t-back','Lapisan belakang','Imbangi pintu'],['ring','Edging','Tutup tepi pintu','#3a3b3d']]},
{n:'Shaker HDF',core:'HDF bercat',sa:'t-paint',sb:'t-hdf',r:[3,3,3,3],fb:0,plus:['Rupa bingkai Shaker yang nampak mewah','Boleh cat ikut warna pilihan','Banyak pilihan profil bingkai'],
 L:[['t-paint','Cat ikut kod warna','Warna ikut pilihan customer'],['t-primer','Primer','Asas supaya cat melekat rata',3],['t-hdf','HDF profil Shaker','Papan gentian padat, dimesin jadi bingkai',14]]},
{n:'Shaker Ply',core:'Plywood Nyatoh + Blockboard',sa:'t-ply',sb:'t-block',r:[3,5,3,2],fb:0,plus:['Struktur kukuh untuk pintu Shaker','Plywood Nyatoh, rasa kayu sebenar','Pintu tak mudah melengkung'],
 L:[['t-paint','Cat atau kemasan kayu','Ikut warna atau urat kayu'],['t-ply','Plywood Nyatoh','Muka kayu sebenar, profil Shaker',6],['t-block','Blockboard','Teras kukuh, tak mudah melengkung',14]]},
{n:'Nyatoh Solid',core:'Kayu solid',sa:'t-nya',sb:'t-nya',r:[3,5,3,1],fb:0,plus:['Kayu solid sebenar, urat kayu asli','Paling kukuh dan berat, rasa premium','Boleh diampelas semula bila calar'],
 L:[['t-lac','Stain, lacquer atau cat','Lindungi kayu, tonjolkan urat',3],['t-nya','Kayu solid Nyatoh','Kayu sebenar sepenuhnya',20]]},
{n:'Kaca 3G',core:'Frame aluminium',sa:'t-glass3g',sb:'t-alu',r:[4,4,3,3],fb:0,plus:['Rupa moden dan mewah','Handle J kemas, tiada tombol menonjol','Frame aluminium tak reput dan tak meleding'],
 L:[['t-glass3g','Kaca 3G','Kaca berwarna atau frosted, senang lap',4],['ring','Frame aluminium','Kaca dipegang dalam alur bingkai, kemas di setiap tepi','#c3c8ce',22],['mxcorner','Penyambung sudut','Kunci bucu bingkai supaya tegak dan kuat',0]]},
{n:'Honeycomb Aluminium',core:'Teras honeycomb',sa:'t-alu2',sb:'t-honey',r:[5,5,3,2],fb:1,plus:['Kalis air, sesuai kawasan banjir dan dapur basah','Ringan tapi keras, pintu tak meleding','Tak reput dan tak dimakan anai-anai'],
 L:[['t-alu2','Kemasan','Matte atau woodgrain',3],['t-alu','Kulit aluminium','Kalis air, tak reput',4],['t-honey','Teras honeycomb aluminium','Ringan tapi keras, tak meleding',16],['t-alu','Kulit aluminium belakang','Tutup teras dari belakang',4]]},
{n:'Shaker Aluminium',core:'Frame aluminium',sa:'t-alu2',sb:'t-alu',r:[5,5,3,1],fb:1,plus:['Rupa Shaker klasik tapi kalis air','Sesuai kawasan banjir','Tak reput dan tak dimakan anai-anai'],
 L:[['t-alu2','Kemasan','Matte atau woodgrain',3],['ring','Frame aluminium Shaker','Profil Shaker, kalis air','#8a6a4a'],['t-alu','Panel aluminium','Panel tengah, kalis air',6]]},
];
const KEYS=['mel','hpl','hdf','ply','nya','gls','hca','sal'];MATS.forEach((m,i)=>m.k=KEYS[i]);
const RL=['Tahan air harian','Tahan lasak','Pilihan corak','Harga jimat'];
/* gambar sebenar: PH['mel-1']='gambar/chipboard.jpg' (kunci = material-nombor lapisan, mula 0) */
const PH={};
function photo(m,i,l){const u=PH[m.k+'-'+i];if(!u&&l[0]==='t-chip')return `<span class="ph"><i class="real"></i><s>Gambar sebenar</s></span>`;if(!u)return '';return `<span class="ph">${u?`<img src="${u}" alt="Gambar sebenar ${l[1]}">`:`<i class="${l[0]==='ring'?'':l[0]}"></i><u>Gambar sebenar masuk sini</u>`}<s>Gambar sebenar</s></span>`}
/* lembap: dakwaan sederhana sahaja (semak dengan kilang) */
const MOIST={mel:'Tahan lembap harian',hpl:'Tahan percikan air dan lembap',hdf:'Cat lindungi dari lembap harian',ply:'Lebih tahan lembap dari chipboard',nya:'Lacquer lindungi dari lembap',gls:'Kaca tak serap air'};
const badges=m=>`<div class="badges">${m.fb?'<em class="mxok">Kalis air dan banjir</em>':`<em class="mo">${MOIST[m.k]||'Tahan lembap harian'}</em><em class="nf">Tak kalis banjir</em>`}</div>`;
/* kelebihan tambahan (tiada ulang dengan m.plus) */
const EXTRA={mel:['Standard E1, rendah formaldehid','Dua muka melamine, pintu tak meleding','Siap lebih cepat'],hpl:['Tahan percikan air','Tahan lama untuk kegunaan harian'],
 hdf:['Kemasan cat licin dan rata','Papan padat, tak mudah retak','Harga berpatutan untuk rupa mewah'],ply:['Pegang skru kuat','Boleh cat atau kekal warna kayu'],
 nya:['Tahan bertahun','Stain ikut warna pilihan'],gls:['Kaca senang lap, tak serap kotoran','Banyak pilihan warna kaca','Dapur nampak lebih terang'],hca:['Ringan, senang dibuka tutup','Pilihan matte atau woodgrain'],sal:['Pelbagai kemasan dan warna','Keras dan tak meleding']};
const pts=m=>[...m.plus,...(EXTRA[m.k]||[])].slice(0,6);

const $=id=>document.getElementById('mx-'+id),root=document.getElementById('matx');
if(!root)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cur=0,hi=-1,open=1,openT=1,pos=0,drag=null,downCard=null,raf=0,t0=0,built=false,pushed=false,skipPop=0,lastFocus=null;
const CATN=()=>{const S=(window.MYR||{}).S||{};return Object.keys(S).map(k=>[k,S[k].n])};
function build(){built=true;
 root.innerHTML=`<header><div class="mxlogo"><b>MYR</b><span>Furniture</span></div>
 <nav class="cats" id="mx-cats" aria-label="Kategori">${CATN().map(([k,n])=>`<button data-mxcat="${k}" aria-pressed="false">${n.replace(/^Kabinet /,'<span class="lg">Kabinet </span>')}</button>`).join('')}<button aria-pressed="true" data-mxself>Material</button></nav></header>
 <main><div class="mxstage" id="mx-stage"><div class="stack" id="mx-stack"></div><svg class="lines" id="mx-lines" aria-hidden="true"></svg><div class="mxtags" id="mx-tags" role="list" aria-label="Lapisan dalaman"></div></div>
 <section class="info" id="mx-info" aria-live="polite"></section></main>
 <footer><div class="rail" id="mx-rail" role="group" aria-label="Pilih material"></div><p class="hint"><kbd>◀ ▶</kbd>Tukar material<kbd>▲ ▼</kbd>Tengok setiap lapisan<kbd>OK</kbd>Rapat / pecah<kbd>Back</kbd>Keluar</p></footer>`;
 $('rail').innerHTML=MATS.map((m,i)=>`<button class="mxc" data-i="${i}" aria-pressed="${i===cur}" style="--k:${i}"><div class="mxsw"><div class="a ${m.sa}"></div><div class="b ${m.sb}"></div><div class="cut"></div><span class="la">Luar</span><span class="lb">Dalam</span></div><b>${m.n}</b><small>+ ${m.core}</small>${m.fb?'<span class="mxfb">Kalis banjir</span>':''}</button>`).join('');
 $('rail').addEventListener('click',e=>{const b=e.target.closest('.mxc')||downCard;downCard=null;if(!b||$('rail').classList.contains('drag'))return;const i=+b.dataset.i;if(i!==cur)pick(i);else openT=openT?0:1});
 $('tags').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b){hi=hi===+b.dataset.l?-1:+b.dataset.l;draw()}});
 $('cats').addEventListener('click',e=>{const b=e.target.closest('[data-mxcat]');if(b)goCat(b.dataset.mxcat)});
 $('rail').addEventListener('pointerdown',e=>{downCard=e.target.closest('.mxc');drag={x:e.clientX,p:pos,moved:0};try{$('rail').setPointerCapture(e.pointerId)}catch(er){}});
 $('rail').addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>4){drag.moved=1;$('rail').classList.add('drag')}if(drag.moved){pos=Math.max(-.4,Math.min(MATS.length-.6,drag.p-dx/170));place()}});
 addEventListener('pointerup',()=>{if(!drag)return;const m=drag.moved;drag=null;$('rail').classList.remove('drag');if(m)settle()});
 let wt;$('rail').addEventListener('wheel',e=>{e.preventDefault();$('rail').classList.add('drag');pos=Math.max(-.4,Math.min(MATS.length-.6,pos+(e.deltaX||e.deltaY)/300));place();clearTimeout(wt);wt=setTimeout(()=>{$('rail').classList.remove('drag');settle()},140)},{passive:false});
 /* klik dalam skrin Material tak sampai ke pengendali app */
 root.addEventListener('click',e=>e.stopPropagation());
}
function draw(){const m=MATS[cur],n=m.L.length;
 $('stack').innerHTML=m.L.map((l,i)=>`<div class="ly ${l[0]==='ring'?'mxring':l[0]}${i===hi?' mxhi':''}" data-i="${i}" style="--t:${Math.min(typeof l[3]==='number'?l[3]:5,12)}px;${l[0]==='ring'?`--rc:${l[3]};--rw:${l[4]||9}px`:''}">${l[0]==='mxcorner'?'<i></i><i></i><i></i><i></i>':''}<span class="pin"></span></div>`).join('');
 $('tags').innerHTML=m.L.map((l,i)=>`<button class="tag${i===hi?' mxhi':''}" data-l="${i}" role="listitem" tabindex="-1"><em>Lapisan ${i+1}</em><b>${l[1]}</b><small>${l[2]}</small>${i===hi?photo(m,i,l):''}</button>`).join('');
 $('stage').classList.toggle('dim',hi>=0);
 $('info').innerHTML=`<p class="mxeye">${n} lapisan</p><h1>${m.n}<span>+ ${m.core}</span></h1>
 ${badges(m)}
 <ul class="mxplus">${pts(m).map(p=>`<li>${p}</li>`).join('')}</ul>
 <div class="bars">${RL.map((t,i)=>`<div>${t}<span>${[1,2,3,4,5].map(x=>`<i class="${x<=m.r[i]?'f':''}"></i>`).join('')}</span></div>`).join('')}</div>`;
}
/* gerakan perlahan + garis ke label */
function frame(now){if(root.hidden){raf=0;return}
 const t=(now-t0)/1000;
 open+=(openT-open)*.08;
 const m=MATS[cur],n=m.L.length,gk=innerHeight<600?.45:innerHeight<820?.6:1,gap=(reduce?52:46+Math.sin(t*1.1)*10)*open*gk;
 const rz=-38+(reduce?0:Math.sin(t*.45)*7),rx=58+(reduce?0:Math.sin(t*.6)*3),lift=hi>=0?30:0;
 $('stack').style.transform=`rotateX(${rx}deg) rotateZ(${rz}deg)`;
 let ci=0,ct=-1;m.L.forEach((l,i)=>{if(l[0]!=='ring'){const v=typeof l[3]==='number'?l[3]:5;if(v>ct){ct=v;ci=i}}});
 [...$('stack').children].forEach((el,i)=>{const ring=m.L[i][0]==='ring'&&/^Edging/.test(m.L[i][1]),zi=ring?ci:i,sc=ring?1+.07*open:1;
  el.style.transform=`translateZ(${(n-1-zi)*gap-(ring?1:0)+(i===hi?lift:0)+(reduce?0:Math.sin(t*1.6+zi)*2)}px)${ring?` scale(${sc})`:''}`});
 const sr=$('stage').getBoundingClientRect();let d='',c='';
 [...$('tags').children].forEach((tg,i)=>{const pe=$('stack').children[i];if(!pe)return;const p=pe.querySelector('.pin').getBoundingClientRect(),r=tg.getBoundingClientRect();
  const px=p.left+p.width/2-sr.left,py=p.top+p.height/2-sr.top,tx=r.right-sr.left+8,ty=r.top+r.height/2-sr.top,mx=tx+40;
  d+=`<path class="${i===hi?'mxhi':''}" d="M${tx} ${ty}H${mx}L${px} ${py}"/>`;c+=`<circle cx="${tx}" cy="${ty}" r="3"/>`});
 $('lines').innerHTML=d+c;
 raf=requestAnimationFrame(frame);
}
function pick(i){cur=(i+MATS.length)%MATS.length;hi=-1;open=0;openT=1;draw();
 root.querySelectorAll('.mxc').forEach((b,j)=>b.setAttribute('aria-pressed',j===cur));pos=cur;place()}
function place(){root.querySelectorAll('.mxc').forEach((b,i)=>{const d=i-pos;b.style.setProperty('--d',d.toFixed(3));b.style.setProperty('--ad',Math.min(Math.abs(d),5).toFixed(3));b.style.visibility=Math.abs(d)>5.5?'hidden':'visible'})}
function settle(){const i=Math.max(0,Math.min(MATS.length-1,Math.round(pos)));pos=i;place();if(i!==cur)pick(i)}
function sweep(){const r=$('rail');r.classList.remove('sweep');void r.offsetHeight;r.classList.add('sweep');clearTimeout(sweep.t);sweep.t=setTimeout(()=>r.classList.remove('sweep'),1400)}
function openMx(){if(!built)build();lastFocus=document.activeElement;root.hidden=false;document.documentElement.classList.add('mx-on');
 pick(cur);sweep();t0=performance.now();if(!raf)raf=requestAnimationFrame(frame);
 try{history.pushState({matx:1},'');pushed=true}catch(er){pushed=false}
 root.focus({preventScroll:true})}
function hide(){root.hidden=true;document.documentElement.classList.remove('mx-on');if(raf){cancelAnimationFrame(raf);raf=0}
 let f=lastFocus&&document.contains(lastFocus)&&lastFocus.offsetParent?lastFocus:null;
 if(!f&&lastFocus!==null){f=[...document.querySelectorAll('#scats [data-matx],#cats [data-matx]')].find(b=>b.offsetParent)||document.getElementById(document.body.classList.contains('mode-show')?'show':'cats')}
 if(f&&f.focus)try{f.focus({preventScroll:true})}catch(er){}}
function closeMx(){if(root.hidden)return;hide();if(pushed){pushed=false;skipPop++;try{history.back()}catch(er){skipPop--}}}
/* pilih kategori dari header Material: tutup, kemudian tekan tab yang sama dalam app */
function goCat(k){closeMx();lastFocus=null;setTimeout(()=>{const b=document.querySelector(document.body.classList.contains('mode-show')?`#scats [data-scat="${k}"]`:`#cats [data-cat="${k}"]`)||document.querySelector(`[data-cat="${k}"],[data-scat="${k}"]`);if(b){b.click();b.focus&&b.focus()}},60)}
addEventListener('popstate',e=>{if(skipPop>0){skipPop--;e.stopImmediatePropagation();return}if(!root.hidden){pushed=false;hide();e.stopImmediatePropagation()}},true);
/* kekunci (remote TV / papan kekunci): tangkap dulu supaya app di belakang tak bergerak */
addEventListener('keydown',e=>{if(root.hidden)return;e.stopImmediatePropagation();
 const k=e.key,n=MATS[cur].L.length,inHead=!!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#mx-cats'));
 if(k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack'){if(hi>=0&&!inHead){hi=-1;draw()}else closeMx();e.preventDefault();return}
 if(inHead){const bs=[...$('cats').children],i=bs.indexOf(document.activeElement);
  if(k==='ArrowLeft'||k==='ArrowRight'){bs[Math.max(0,Math.min(bs.length-1,i+(k==='ArrowLeft'?-1:1)))].focus();e.preventDefault()}
  else if(k==='ArrowDown'){root.focus({preventScroll:true});e.preventDefault()}
  else if((k==='Enter'||k===' ')&&document.activeElement.hasAttribute('data-mxself')){root.focus({preventScroll:true});e.preventDefault()}
  return}
 if(k==='ArrowRight')pick(cur+1);else if(k==='ArrowLeft')pick(cur-1);
 else if(k==='ArrowDown'){hi=Math.min(n-1,hi+1);draw()}
 else if(k==='ArrowUp'){if(hi<0)root.querySelector('[data-mxself]').focus();else{hi--;draw()}}
 else if(k==='Enter'||k===' '){openT=openT?0:1}else return;e.preventDefault()},true);
/* butang "Material" dalam tab kategori app (koleksi TV dan configurator) */
function addBtn(nav){if(!nav||nav.querySelector('[data-matx]'))return;const b=document.createElement('button');b.type='button';b.dataset.matx='';b.setAttribute('aria-pressed','false');b.innerHTML='Material';nav.appendChild(b)}
['scats','cats'].forEach(id=>{const nav=document.getElementById(id);if(!nav)return;addBtn(nav);new MutationObserver(()=>addBtn(nav)).observe(nav,{childList:true})});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-matx]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();openMx()},true);
function back(){if(root.hidden)return false;if(hi>=0){hi=-1;draw();return true}hide();pushed=false;return true}
window.MYRMaterial={open:openMx,close:closeMx,back};
})();
