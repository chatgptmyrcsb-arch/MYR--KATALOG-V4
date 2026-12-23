/* Tab Material: pecahan lapisan setiap material pintu (TV, telefon, web).
   Dibuka dari butang "Material" di sebelah tab kategori. Skrin sendiri, tak ubah state configurator. */
(()=>{
/* Gabungan material + papan. Lapisan dari luar ke dalam: [kelas tekstur, nama, keterangan, tebal visual atau warna frame] */
const MATS=[
{n:'Melamine',core:'Chipboard HMR E1',sa:'t-mel',sb:'t-chip',r:[3,2,5,5],fb:0,img:'lib/img/mat/mfc.webp',pf:['slab'],plus:['Harga paling jimat untuk satu set penuh','Corak paling banyak: kayu, solid, marble, tekstur','Teras HMR tahan lembap, ada bintik hijau'],
 L:[['t-overlay','Lapisan pelindung melamine','Resin lut sinar, tahan calar dan kotoran harian',2,.43,.26],['t-mel','Kertas hiasan melamine','Kertas corak diresap resin melamine E1',2,.535,.305],['t-chip','Teras cipbod HMR E1 (18 mm)','Cipbod padat, resin hijau tahan lembap, pelepasan rendah E1',14,.45,.625],['t-back','Kertas pengimbang belakang','Imbangi tegangan, bantu papan kekal rata',2,.476,.726],['ring','Edging ABS / PVC','Dilekat gam hot-melt, tutup tepi dari lembap dan hentakan','#d9b994',9,.637,.64]]},
{n:'HPL / Formika',core:'Blockboard',sa:'t-hpl',sb:'t-block',r:[4,4,4,4],fb:0,img:'lib/img/mat/hpl.webp',pf:['slab'],plus:['Permukaan keras, tahan calar dan haba harian','Blockboard kukuh, pegang skru lebih kuat','Ada kemasan matte dan gloss'],
 L:[['t-hpl','HPL atas (0.8 – 1 mm)','Lapisan hiasan keras, matte atau gloss',2,.611,.243],['t-glue','Lapisan gam industri','Gam kuat lekat HPL pada papan',2,.695,.352],['t-block','Teras kayu blok','Jalur kayu solid dilekat rapat, kukuh',14,.27,.555],['t-back','HPL pengimbang bawah','Imbangi pintu, lindungi bahagian belakang',2,.385,.775],['ring','Edging ABS / PVC','Kemasan tepi, dilekat gam hot-melt','#3a3b3d',9,.721,.586]]},
{n:'Shaker HDF',core:'HDF bercat',sa:'t-paint',sb:'t-hdf',r:[3,3,4,3],fb:0,img:'lib/img/mat/hdf.webp',pf:['shaker','micro','bead','reeded','xpanel','raised','arched'],plus:['Rupa bingkai Shaker yang nampak mewah','Boleh cat ikut warna pilihan','7 pilihan profil pintu'],
 L:[['t-paint mxshk','Cat putih dan primer pengedap','Lapisan cat poliuretana, warna ikut pilihan',null,.467,.28],['t-hdf','Teras HDF HMR hijau','Satu keping, tiada sambungan bingkai',10,.367,.763],['t-hdf','Poket Shaker potongan CNC','Langkah tepi tegak tanpa sambungan',4,.63,.44],['t-alu','Engsel tersembunyi','Lubang engsel di belakang, tutup perlahan',2,.753,.6]]},
{n:'Shaker Ply',core:'Plywood Nyatoh + Blockboard',sa:'t-ply',sb:'t-block',r:[3,5,3,2],fb:0,img:'lib/img/mat/ply.webp',pf:['shaker','micro','bead','reeded','xpanel','raised','arched'],plus:['Struktur kukuh untuk pintu Shaker','Plywood Nyatoh, rasa kayu sebenar','7 pilihan profil pintu'],
 L:[['t-paint','Cat atau kemasan kayu','Ikut warna atau urat kayu',null,.48,.255],['t-ply','Plywood Nyatoh','Muka kayu sebenar, ikut profil pintu',6,.427,.35],['t-block','Blockboard','Teras kukuh, tak mudah melengkung',14,.57,.485]]},
{n:'Nyatoh Solid',core:'Kayu solid',sa:'t-nya',sb:'t-nya',r:[3,5,3,1],fb:0,img:'lib/img/mat/nya.webp',pf:['arched','raised'],plus:['Kayu Nyatoh solid, pintu 5 keping','Kukuh dan tahan lama','Rekaan klasik: Raised Panel atau Arched'],
 L:[['t-lac','Rail atas (lurus atau arch)','Hujung dibentuk cope, masuk ke tiang',3,.469,.24],['mxpanel','Panel tengah timbul','Tepi tirus nipis masuk ke alur bingkai',0,.427,.65],['t-nya','Tiang kiri dan kanan','Profil bunga di tepi dalam',0,.241,.493],['t-nya','Rail bawah','Sambungan cope ke tiang',0,.493,.826],['t-nya','Alur panel','Beri ruang kayu kembang dan susut',0,.589,.756],['t-nya','Sambungan cope & stick','Sambungan bingkai kemas dan kukuh',0,.259,.689],['t-nya','Profil ogee dan bevel','Bunga klasik pada bingkai dan panel',0,.86,.598]]},
{n:'Kaca 3G',core:'Frame aluminium',sa:'t-glass3g',sb:'t-alu',r:[4,4,3,3],fb:0,img:'lib/img/mat/3g.webp',plus:['Kaca tempered, lebih kuat dari kaca biasa','Handle J bersepadu, tiada tombol menonjol','Frame aluminium tak reput dan tak meleding'],
 L:[['mxbar','Handle J atas','Pemegang aluminium bersepadu di rail atas',0,.313,.318],['t-glass3g','Kaca tempered cat belakang','Warna di belakang kaca, depan licin senang lap',4,.272,.758],['ring','Pita pelekat dan gam silikon','Lekat kaca rapat pada frame','#55585e',8,.427,.78],['ring','Frame aluminium luar','Bingkai nampak di tepi, sudut potong serong 45°','#c3c8ce',22,.561,.295],['mxcorner','Penyambung sudut L','Kunci bucu frame supaya tegak dan kuat',0,.687,.717],['t-backsheet','Panel sokongan belakang','Kepingan aluminium / PVC komposit',3,.658,.249],['t-alu','Engsel soft-close tersembunyi','Pintu tutup perlahan, engsel tak nampak',0,.86,.59]]},
{n:'Kaca 4G',core:'Sub-frame aluminium',sa:'t-glass4g',sb:'t-alu',r:[4,4,4,2],fb:0,img:'lib/img/mat/4g.webp',plus:['Kaca penuh sampai tepi, tiada frame di depan','Kaca rata (flat), rupa moden','Handle J / finger pull bersepadu di atas'],
 L:[['mxbar','Handle J / finger pull atas','Pemegang bersepadu di tepi atas',0,.313,.318],['t-glass4g','Kaca tempered cat belakang','Tutup penuh muka pintu, kaca rata',4,.281,.786],['ring','Pita pelekat dan gam silikon','Lekat kaca rapat pada sub-frame','#55585e',8,.427,.78],['ring','Sub-frame aluminium','Bingkai dalam, tersembunyi di belakang kaca','#b3b9c0',14,.561,.309],['mxcorner','Penyambung sudut L','Kunci bucu sub-frame',0,.687,.717],['t-backsheet','Panel sokongan belakang','Kepingan aluminium / PVC komposit',3,.658,.249],['t-alu','Engsel soft-close tersembunyi','Pintu tutup perlahan, engsel tak nampak',0,.86,.59]]},
{n:'Kaca 5G',core:'Frame tepi kaca',sa:'t-glass5g',sb:'t-alu',r:[4,4,4,2],fb:0,img:'lib/img/mat/5g.webp',plus:['Frame aluminium halus di tepi kaca','Tepi kaca bevel sikit, nampak lebih kemas','Kaca tempered, lebih kuat dari kaca biasa'],
 L:[['t-glass5g','Kaca tempered cat belakang (bevel)','Tepi kaca bevel sikit',4,.281,.786],['ring','Pita pelekat dan gam silikon','Lekat kaca rapat pada frame','#55585e',8,.427,.78],['ring','Frame aluminium tepi kaca','Garis frame di keliling kaca','#6b6f75',6,.217,.45],['mxcorner','Penyambung sudut L','Kunci bucu frame',0,.687,.717],['t-backsheet','Panel sokongan belakang','Kepingan aluminium / PVC komposit',3,.658,.249]]},
{n:'Honeycomb Aluminium',core:'Teras honeycomb',sa:'t-alu2',sb:'t-honey',r:[5,5,3,2],fb:1,img:'lib/img/mat/hca.webp',plus:['Kalis air, sesuai kawasan banjir dan dapur basah','Ringan tapi keras, pintu tak meleding','Tak reput dan tak dimakan anai-anai'],
 L:[['t-alu2','Kemasan','Matte atau woodgrain',3,.413,.245],['t-alu','Kulit aluminium','Kalis air, tak reput',4,.577,.3],['t-honey','Teras honeycomb aluminium','Ringan tapi keras, tak meleding',16,.68,.483],['t-alu','Kulit aluminium belakang','Tutup teras dari belakang',4,.383,.748]]},
{n:'Shaker Aluminium',core:'Frame aluminium',sa:'t-alug',sb:'t-alu',r:[5,5,3,1],fb:1,img:'lib/img/mat/sal.webp',plus:['Rupa Shaker klasik tapi kalis air','Sesuai kawasan banjir','Tak reput dan tak dimakan anai-anai'],
 L:[['ring','Bingkai aluminium luar','Profil aluminium berongga, bucu potong serong','#4b4e53',null,.497,.24],['t-alu','Siku penyambung L','Kunci bucu bingkai dengan skru',2,.673,.185],['t-alu2','Jalur getah EPDM','Pegang panel tengah, tak bergegar',2,.34,.48],['t-alu','Panel tengah aluminium komposit','Panel ACP bersalut serbuk, kalis air',4,.593,.365],['t-alu','Engsel tersembunyi','Engsel hidraulik pada tiang',2,.8,.58]]},
];
const KEYS=['mel','hpl','hdf','ply','nya','gls','g4','g5','hca','sal'];MATS.forEach((m,i)=>m.k=KEYS[i]);
const RL=['Tahan air','Tahan lasak','Pilihan corak','Harga jimat'];
/* contoh warna kemasan (ditukar terus pada model 3D). [nama, hex, kayu?] */
const W_OAK=['Oak','#c9a47b',1],W_WAL=['Walnut','#6b4a33',1],C_W=['Putih','#f2f0ea'],C_K=['Kelabu','#8f9294'],C_H=['Hitam','#2a2a2c'];
const COLS={mel:[C_W,C_K,C_H,W_OAK,W_WAL],hpl:[C_W,['Konkrit','#8d8f8c'],C_H,W_OAK,W_WAL],
 hdf:[['Putih krim','#ece8dc'],['Greige','#cbc0b2'],['Sage','#a9b8a2'],['Biru','#5b7189'],['Hijau gelap','#3e5247'],C_H],
 ply:[['Putih krim','#ece8dc'],['Greige','#cbc0b2'],['Sage','#a9b8a2'],['Biru','#5b7189'],['Kayu asli','#c98a58',1],C_H],
 nya:[['Putih','#f1eee7'],['Kayu asli','#c98a58',1],W_WAL,['Biru','#5b7189']],
 gls:[['Hijau limau','#a6d63f'],['Putih','#eef0f0'],C_H,C_K,['Biru','#4b6b8a']],g4:[['Lilac','#b99ad9'],['Putih','#eef0f0'],C_H,C_K,['Beige','#d9ccb6']],
 g5:[['Kelabu','#cfd5d9'],['Putih','#eef0f0'],C_H,['Gangsa','#8c7463']],hca:[W_WAL,W_OAK,C_W,C_H],sal:[['Kelabu gelap','#4b4e53'],C_H,C_W,['Champagne','#b5a58a']]};
/* gambar sebenar: PH['mel-1']='gambar/chipboard.jpg' (kunci = material-nombor lapisan, mula 0) */
const PH={};
function photo(m,i,l){const u=PH[m.k+'-'+i];if(!u&&l[0]==='t-chip')return `<span class="ph"><i class="real"></i><s>Gambar sebenar</s></span>`;if(!u)return '';return `<span class="ph">${u?`<img src="${u}" alt="Gambar sebenar ${l[1]}">`:`<i class="${l[0]==='ring'?'':l[0]}"></i><u>Gambar sebenar masuk sini</u>`}<s>Gambar sebenar</s></span>`}
/* lembap: dakwaan sederhana sahaja (semak dengan kilang) */
const MOIST={mel:'Teras HMR tahan lembap',hpl:'Tahan percikan air dan lembap',hdf:'Cat lindungi dari lembap harian',ply:'Lebih tahan lembap dari chipboard',nya:'Lacquer lindungi dari lembap',gls:'Kaca tak serap air',g4:'Kaca tak serap air',g5:'Kaca tak serap air'};
const badges=m=>`<div class="badges">${m.fb?'<em class="mxok">Kalis air dan banjir</em>':'<em class="no">Bukan untuk kawasan banjir</em>'}</div>`;
/* kelebihan tambahan (tiada ulang dengan m.plus) */
const EXTRA={mel:['Resin E1, pelepasan formaldehid rendah','Permukaan licin, senang lap'],hpl:['Tahan percikan air','Papan rata, tak mudah meleding','Tahan lama untuk kegunaan harian'],
 hdf:['Kemasan cat licin dan rata','Papan padat, tak mudah retak','Harga berpatutan untuk rupa mewah'],ply:['Pegang skru kuat','Boleh cat atau kekal warna kayu'],
 nya:['Boleh stain warna kayu atau cat ikut pilihan','Panel dalam alur, ada ruang kayu kembang dan susut','Boleh diampelas dan dikemas semula bila calar'],
 gls:['Kaca senang lap, tak serap kotoran','Frame aluminium solid, pilihan warna sederhana','Engsel soft-close tersembunyi'],
 g4:['Kaca senang lap, tak serap kotoran','Sub-frame aluminium solid tersembunyi','Engsel soft-close tersembunyi'],
 g5:['Kaca senang lap, tak serap kotoran','Frame aluminium solid, pilihan warna sederhana','Banyak pilihan warna kaca'],
 hca:['Ringan, senang dibuka tutup','Pilihan matte atau woodgrain'],sal:['Pelbagai kemasan dan warna','Keras dan tak meleding']};
/* profil pintu: gambar sebenar (lib/img/prof/<kunci>.webp, kecil: <kunci>-s.webp). Slab tiada gambar: kotak rata */
const PROF={shaker:'Shaker',micro:'Micro Shaker',bead:'Beadboard',reeded:'Reeded',xpanel:'X-Panel',raised:'Raised Panel',arched:'Arched Shaker',slab:'Slab (rata)'};
const profThumb=k=>k==='slab'?'<i class="slab"></i>':`<img src="lib/img/prof/${k}-s.webp" alt="" loading="lazy">`;
const profHtml=m=>`<div class="prof"><p>Profil pintu</p><div>${m.pf.map((k,i)=>`<button type="button" data-pf="${i}" class="${i===selP(m)?'on':''}${row==='pf'&&i===kfi?' kf':''}" tabindex="-1">${profThumb(k)}<b>${PROF[k]}</b></button>`).join('')}</div></div>`;
const ESC=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
/* Contoh warna ikut Settings > Warna (palet yang dipilih dalam Ubah material). [nama, hex, kayu?, gambar swatch] */
function colsOf(m){const k=ovKey(m),R=window.MYR||{},P=k&&R.palFor?R.palFor(k):null;
 if(Array.isArray(P)){const L=P.filter(c=>c&&/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(c.c||'')).slice(0,8).map(c=>[c.n||'',c.c,c.w?1:0,c.img||'']);if(L.length)return L}
 return COLS[m.k]||null}
const swImg=c=>c[3]?`background:${c[1]} url('https://drive.google.com/thumbnail?id=${encodeURIComponent(c[3])}&sz=w200') center/cover`:'';
const colHtml=m=>{const C=colsOf(m);if(!C)return '';return `<div class="cols"><p>Contoh warna</p><div>${C.map((c,i)=>`<button type="button" data-col="${i}" class="${i===selC(m)?'on':''}${row==='col'&&i===kfi?' kf':''}${c[2]?' wd':''}" style="--c:${c[1]}" tabindex="-1" aria-label="${ESC(c[0])}"><i${c[3]?` style="${swImg(c)}"`:''}></i><b>${ESC(c[0])}</b></button>`).join('')}</div></div>`};
const pts=m=>m.plus.slice(0,4);
/* Tetapan > Material > Ubah: nama, teras, kalis banjir, kelebihan, bar penilaian dan teks lapisan ikut Settings.
   Padanan ikut kunci (mel, hpl, ...) atau nama sama. Ruang kosong = teks asal di bawah. */
const nn=x=>String(x||'').toLowerCase().replace(/[^a-z0-9]/g,'');
function ovKey(m){const M=(window.MYR||{}).M||{};if(M[m.k])return m.k;return Object.keys(M).find(k=>M[k]&&nn(M[k].n)&&nn(M[k].n)===nn(m.n))||''}
function ovOf(m){const k=ovKey(m);return k?(window.MYR.M[k]):null}
function eff(m){const o=ovOf(m);if(!o)return m;const t=v=>typeof v==='string'?v.trim():'';
 const r=Array.isArray(o.r)&&o.r.length===4&&o.r.every(v=>v!==''&&!isNaN(v))?o.r.map(v=>Math.max(0,Math.min(5,+v))):m.r;
 const plus=Array.isArray(o.plus)&&o.plus.filter(Boolean).length?o.plus.filter(Boolean):m.plus;
 const lap=Array.isArray(o.lap)?o.lap:[];
 const L=m.L.map((l,i)=>{const x=lap[i];if(!x)return l;const a=t(x[0]),b=t(x[1]);if(!a&&!b)return l;const c=l.slice();if(a)c[1]=a;if(b)c[2]=b;return c});
 const n=t(o.n)&&!/\d\s*G\s*\//i.test(o.n)?t(o.n):m.n;
 return {...m,n,core:t(o.teras)||m.core,fb:o.banjir===undefined||o.banjir===null?m.fb:(o.banjir?1:0),r,plus,L}}
const MAT=i=>eff(MATS[i]);

const $=id=>document.getElementById('mx-'+id),root=document.getElementById('matx');
if(!root)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* UV: pandangan 3D pengguna (sasaran *T, semasa tanpa T). user()=pengguna dah pusing/zum */
const UV={y:0,p:0,z:1,c:0,yT:0,pT:0,zT:1};const user=()=>Math.abs(UV.yT)>.02||Math.abs(UV.pT)>.02||Math.abs(UV.zT-1)>.02;
function resetView(){UV.yT=0;UV.pT=0;UV.zT=1;VIEW=0}
/* VIEW=1: mod pusing remote TV (tahan OK). ◀ ▶ pusing, ▲ ▼ zum, OK / Back keluar */
let VIEW=0;
/* TV (cadangan B): baris berlabel di panel kanan. trow = baris semasa: mat | pf | col | lay */
const IS_TV=()=>document.documentElement.classList.contains('tv');let trow='mat';
function tvRows(m){const r=['mat'];if(m.pf&&m.pf.length>1)r.push('pf');if((colsOf(m)||[]).length)r.push('col');r.push('lay');return r}
const short=(t,n)=>{t=String(t||'');return t.length>n?t.slice(0,n-1)+'…':t};
function tvRowsHtml(m){const R=tvRows(m),on=k=>trow===k?' on':'',N=MATS.length;
 const mat=`<div class="mxrow${on('mat')}" data-r="mat"><p>Material <small>${cur+1} / ${N}</small></p><div class="mxchips">${MATS.map((m0,i)=>{const e=eff(m0);return `<button type="button" tabindex="-1" data-tvm="${i}" class="mxchip${i===cur?' sel':''}${trow==='mat'&&i===cur?' kf':''}">${swHtml(e)}<b>${ESC(e.n)}</b></button>`}).join('')}</div></div>`;
 const pf=R.includes('pf')?`<div class="mxrow${on('pf')}" data-r="pf">${profHtml(m)}</div>`:'';
 const col=R.includes('col')?`<div class="mxrow${on('col')}" data-r="col">${colHtml(m)}</div>`:'';
 const lay=`<div class="mxrow${on('lay')}" data-r="lay"><p>Lapisan <small>${m.L.length} bahagian</small></p><div class="mxchips">${m.L.map((l,i)=>`<button type="button" tabindex="-1" data-tvl="${i}" class="mxchip${i===hi?' sel':''}${trow==='lay'&&i===hi?' kf':''}"><em>${i+1}</em><b>${ESC(short(l[1],22))}</b></button>`).join('')}</div></div>`;
 return `<div class="mxrows">${mat}${pf}${col}${lay}</div>`}
/* letak pilihan semasa di tengah baris yang boleh skrol */
function tvScroll(){if(!IS_TV())return;root.querySelectorAll('#mx-info .mxrow .mxchips').forEach(c=>{const b=c.querySelector('.kf')||c.querySelector('.sel');if(!b)return;const cr=c.getBoundingClientRect(),br=b.getBoundingClientRect();c.scrollLeft=Math.max(0,c.scrollLeft+(br.left-cr.left)-(cr.width-br.width)/2)})}
let zm=1,up=1,cur=0,hi=-1,pf=-1,row='L',kfi=0,asm=0,lastIn=0,lastAdv=0,MX3=0,shown='',shownC='',open=1,openT=1,pos=0,drag=null,downCard=null,raf=0,t0=0,built=false,pushed=false,skipPop=0,lastFocus=null;
const PSEL={},CSEL={};const selP=m=>m.pf&&m.pf.length>1?(PSEL[m.k]||0):0,selC=m=>CSEL[m.k]===undefined?-1:CSEL[m.k];
const profKey=m=>m.pf&&m.pf[selP(m)]!=='slab'?m.pf[selP(m)]:'';
/* pilih profil/warna: model bercantum jadi panel, warna bertukar. 4 saat tanpa input: pecah semula */
function choose(kind,i){const m=MATS[cur];if(kind==='pf'){if(m.pf[i]==='slab')return;PSEL[m.k]=i}else CSEL[m.k]=i;kfi=i;hi=-1;if(kind==='col'&&MX3!==1){poke();setUp(0);draw();return}openT=0;asm=1;poke();setUp(0);draw()}
const CATN=()=>{const S=(window.MYR||{}).S||{};return Object.keys(S).map(k=>[k,S[k].n])};
/* gambar utama: profil dipilih > gambar anatomi > gambar profil pertama. Tiada gambar = lukisan lapisan (lama) */
const pinOf=l=>l[0]==='ring'?[l[5],l[6]]:[l[4],l[5]];
function picOf(m){const k=m.pf&&m.pf.length>1&&PSEL[m.k]!==undefined?m.pf[selP(m)]:null;if(k&&k!=='slab')return [`lib/img/prof/${k}.webp`,0,PROF[k]];if(m.img)return [m.img,1,m.n];if(m.pf&&m.pf[0]!=='slab')return [`lib/img/prof/${m.pf[0]}.webp`,0,PROF[m.pf[0]]];return null}
function build(){built=true;
 root.innerHTML=`<header><div class="mxlogo"><b>MYR</b><span>Furniture</span></div><p class="mxrl" id="mx-rl"></p>
 <nav class="cats" id="mx-cats" aria-label="Kategori">${CATN().map(([k,n])=>`<button data-mxcat="${k}" aria-pressed="false">${n.replace(/^Kabinet /,'<span class="lg">Kabinet </span>')}</button>`).join('')}<button aria-pressed="true" data-mxself>Material</button></nav></header>
 <main><div class="mxstage" id="mx-stage"><div class="mx3d" id="mx-3d"></div><div class="stack" id="mx-stack"></div><svg class="lines" id="mx-lines" aria-hidden="true"></svg><div class="mxtags" id="mx-tags" role="list" aria-label="Lapisan dalaman"></div></div>
 <div class="mxside" id="mx-side"><button type="button" class="mxpick" id="mx-pick" aria-haspopup="dialog"></button><section class="info" id="mx-info" aria-live="polite"></section><div class="mxstrip" id="mx-strip"><div class="mxsth"><span>Material</span><button type="button" data-mxall aria-haspopup="dialog">Semua ›</button></div><div class="mxsts" id="mx-sts" role="group" aria-label="Pilih material"></div></div><p class="mxswipe">Seret untuk pusing · cubit untuk zum · ketik 2× untuk asal</p></div></main>
 <button type="button" class="mxhandle" id="mx-handle" aria-label="Tarik naik untuk pilihan"><i></i><span>Tarik naik untuk pilihan</span></button>
 <div class="mxsheet" id="mx-sheet" role="dialog" aria-modal="true" aria-label="Pilih material" hidden><div class="mxsbx"><div class="mxgrab"></div><h2>Pilih material</h2><div id="mx-slist" role="listbox"></div></div></div>
 <footer><div class="rail" id="mx-rail" role="group" aria-label="Pilih material"></div><p class="mxcap" id="mx-cap" aria-live="polite"></p><p class="hint"><kbd>◀ ▶</kbd>Tukar material<kbd>▲</kbd>Warna, profil, lapisan<kbd>OK</kbd>Rapat / pecah<kbd>Back</kbd>Keluar</p></footer>`;
 $('rail').classList.add('fan','strip');$('rail').innerHTML=MATS.map((m0,i)=>{const m=eff(m0);return `<button class="mxc" data-i="${i}" aria-pressed="${i===cur}" style="--k:${i}"><div class="mxsw"><div class="a ${m.sa}"></div><div class="b ${m.sb}"></div><div class="cut"></div><span class="la">Luar</span><span class="lb">Dalam</span></div><span class="mxnm"><b>${m.n}</b><small>+ ${m.core}</small></span>${m.fb?'<span class="mxfb">Kalis banjir</span>':''}<span class="mxgl" aria-hidden="true"></span><span class="mxprog"><i></i></span></button>`}).join('');
 $('rail').addEventListener('click',e=>{const b=e.target.closest('.mxc')||downCard;downCard=null;if(!b||$('rail').classList.contains('drag'))return;const i=+b.dataset.i;hovUp=0;if(i!==cur){pick(i);setUp(0)}else if(up)setUp(0);else openT=openT?0:1});
 $('tags').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b){row='L';hi=hi===+b.dataset.l?-1:+b.dataset.l;if(hi>=0){openT=1;asm=0}draw()}});
 /* phone & tablet: swipe maklumat = tukar tab Kelebihan / Lapisan / Warna */
 {let t0=null;$('info').addEventListener('touchstart',e=>{t0=null;if(e.touches.length!==1)return;for(let x=e.target;x&&x!==$('info');x=x.parentElement)if(x.scrollWidth>x.clientWidth+4&&/auto|scroll/.test(getComputedStyle(x).overflowX))return;t0=e.touches[0]},{passive:true});
  $('info').addEventListener('touchend',e=>{if(!t0)return;const t=e.changedTouches[0],dx=t.clientX-t0.clientX,dy=t.clientY-t0.clientY;t0=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.3)return;const T=[...$('info').querySelectorAll('[data-mt]')],i=T.findIndex(x=>x.dataset.mt===mtab),n=T[i+(dx<0?1:-1)];if(n)n.click()},{passive:true})}
 $('info').addEventListener('click',e=>{const tm=e.target.closest('[data-tvm]');if(tm){trow='mat';const i=+tm.dataset.tvm;if(i!==cur)pick(i);return}
  const tl=e.target.closest('[data-tvl]');if(tl){trow='lay';hi=+tl.dataset.tvl;openT=1;asm=0;draw();return}
  if(e.target.closest('[data-mxshare]')){if(window.MYRMatShare)window.MYRMatShare(MATS[cur].k);return}const t=e.target.closest('[data-mt]');if(t){mtab=t.dataset.mt;$('info').querySelectorAll('[data-mt]').forEach(x=>x.setAttribute('aria-selected',x===t));$('info').querySelectorAll('.mxpane').forEach(x=>x.toggleAttribute('data-off',x.dataset.p!==mtab));return}
  const ly=e.target.closest('.mxly');if(ly){row='L';hi=hi===+ly.dataset.l?-1:+ly.dataset.l;if(hi>=0){openT=1;asm=0}draw();return}
  const b=e.target.closest('[data-pf],[data-col]');if(!b)return;if(b.dataset.pf!==undefined){row='pf';choose('pf',+b.dataset.pf)}else{row='col';choose('col',+b.dataset.col)}});
 $('cats').addEventListener('click',e=>{const b=e.target.closest('[data-mxcat]');if(b)goCat(b.dataset.mxcat)});
 /* fokus di menu atas: sorok cincin fokus lama (.kf) supaya hanya satu fokus nampak */
 $('cats').addEventListener('focusin',()=>root.classList.add('mxhead'));$('cats').addEventListener('focusout',()=>setTimeout(()=>{if(!$('cats').contains(document.activeElement))root.classList.remove('mxhead')},0));
 $('pick').addEventListener('click',()=>sheet(true));
 /* P2 · jalur material (phone): tekan cip = tukar material, "Semua ›" = senarai penuh */
 $('sts').innerHTML=MATS.map((m0,i)=>{const m=eff(m0);return `<button type="button" class="mxst" data-sti="${i}" aria-pressed="${i===cur}">${swHtml(m)}<span>${m.n}</span></button>`}).join('');
 $('strip').addEventListener('click',e=>{if(e.target.closest('[data-mxall]')){sheet(true);return}const b=e.target.closest('[data-sti]');if(!b)return;const i=+b.dataset.sti;if(i!==cur){pick(i);setUp(0)}});
 /* P3 · tanda tarik: tekan atau tarik naik = keluar mod 3D besar */
 {const h=$('handle');let y0=null;h.addEventListener('click',()=>big(false));
  h.addEventListener('pointerdown',e=>{y0=e.clientY;try{h.setPointerCapture(e.pointerId)}catch(er){}});
  h.addEventListener('pointermove',e=>{if(y0!==null&&y0-e.clientY>24){y0=null;big(false)}});
  ['pointerup','pointercancel'].forEach(ev=>h.addEventListener(ev,()=>{y0=null}))}
 $('sheet').addEventListener('click',e=>{const o=e.target.closest('[data-si]');if(o){const i=+o.dataset.si;sheet(false);if(i!==cur){pick(i);setUp(0)}return}if(e.target===$('sheet'))sheet(false)});
 /* 3D: seret = pusing model, cubit / roda tetikus = zum, ketik dua kali = asal. Model terus ke tengah */
 {const P=new Map();let g=null,lastTap=0,bigT=0,dbl=0;const st=$('stage'),on=e=>MX3===1&&!e.target.closest('.tag,button,a,input');
  const dist=()=>{const v=[...P.values()];return Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y)||1};
  st.addEventListener('pointerdown',e=>{if(!on(e))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(P.size===1){const now=performance.now();if(now-lastTap<320&&e.pointerType!=='mouse'){clearTimeout(bigT);bigT=0;dbl=1;resetView();lastTap=0}else lastTap=now;g={x:e.clientX,y:e.clientY,y0:UV.yT,p0:UV.pT,moved:0}}
   else if(P.size===2){g={pinch:dist(),z0:UV.zT,moved:1};lastTap=0}});
  st.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)||!g)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});poke();
   if(g.pinch&&P.size>=2){UV.zT=Math.max(.7,Math.min(3,g.z0*dist()/g.pinch));return}
   const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.moved&&Math.hypot(dx,dy)>6){g.moved=1;lastTap=0;st.classList.add('mxdrag');try{st.setPointerCapture(e.pointerId)}catch(er){}}
   if(g.moved&&!g.pinch){UV.yT=g.y0+dx*.009;UV.pT=Math.max(-.6,Math.min(.75,g.p0+dy*.006))}});
  const end=e=>{const tap=e.type==='pointerup'&&P.size===1&&g&&!g.moved&&!g.pinch&&PHN();P.delete(e.pointerId);if(tap&&dbl){dbl=0}else if(tap){clearTimeout(bigT);bigT=setTimeout(()=>{bigT=0;big(!root.classList.contains('mxbig'))},330)}if(P.size===0){g=null;st.classList.remove('mxdrag')}else if(g&&g.pinch){const v=[...P.values()][0];g={x:v.x,y:v.y,y0:UV.yT,p0:UV.pT,moved:1}}};
  ['pointerup','pointercancel'].forEach(ev=>st.addEventListener(ev,end));
  st.addEventListener('wheel',e=>{if(MX3!==1)return;e.preventDefault();UV.zT=Math.max(.7,Math.min(3,UV.zT*Math.exp(-e.deltaY*.0015)))},{passive:false});
  st.addEventListener('dblclick',e=>{if(on(e))resetView()})}
 let hovUp=0;$('rail').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!up){hovUp=1;setUp(1)}});$('rail').addEventListener('pointerleave',e=>{if(hovUp&&up){hovUp=0;setUp(0)}hovUp=0});
 $('rail').addEventListener('pointerdown',e=>{downCard=e.target.closest('.mxc');drag={x:e.clientX,p:pos,moved:0};try{$('rail').setPointerCapture(e.pointerId)}catch(er){}});
 $('rail').addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>4){drag.moved=1;$('rail').classList.add('drag')}if(drag.moved){pos=drag.p-dx/200;place()}});
 addEventListener('pointerup',()=>{if(!drag)return;const m=drag.moved;drag=null;$('rail').classList.remove('drag');if(m)settle()});
 let wt;$('rail').addEventListener('wheel',e=>{e.preventDefault();$('rail').classList.add('drag');pos=pos+(e.deltaX||e.deltaY)/300;place();clearTimeout(wt);wt=setTimeout(()=>{$('rail').classList.remove('drag');settle()},140)},{passive:false});
 /* klik dalam skrin Material tak sampai ke pengendali app */
 root.addEventListener('click',e=>e.stopPropagation());
}
/* 3D: muat three.js bila tab dibuka kali pertama. MX3: 0 belum, 1 sedia, -1 gagal (guna gambar) */
/* MXWHY: kenapa tiada 3D. 'net' = fail 3D gagal dimuat (cuba lagi sendiri), 'gl' = peranti tiada WebGL (tak cuba lagi) */
let MXWHY='',retryT=0;
function load3d(){if(MX3===1||MXWHY==='gl'||load3d.on)return;load3d.on=1;
 const fail=why=>{load3d.on=0;MXWHY=why;MX3=-1;SW=0;shown='';draw();
  if(why==='net'){clearTimeout(retryT);retryT=setTimeout(()=>{if(!root.hidden)load3d()},20000)}};
 const add=(src,cb)=>{const s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=()=>{s.remove();fail('net')};document.head.appendChild(s)};
 const go=()=>{if(window.MYR3D){mnt();return}add('lib/mat3d.js',mnt)};
 const mnt=()=>{if(!window.MYR3D)return fail('net');if(MYR3D.mount($('3d'))){load3d.on=0;MXWHY='';MX3=1;shown='';draw();size3d();
  MYR3D.ondirty=()=>kick(1200);
  MYR3D.onrestore=()=>{shown='';shownC='';draw();size3d()};
  MYR3D.ondead=()=>{MYR3D.kill();MX3=0;fail('net')}}else fail('gl')};
 window.THREE?go():MYRMuat.ambil('lib/three.min.js',{size:608081,on:(d,s)=>{const g=$('3p');if(!g||!s)return;g.querySelector('b').textContent=Math.floor(d/s*100)+'%';g.querySelector('.mpb').style.setProperty('--p',d/s);g.querySelector('small').textContent=`Fail 3D (${MYRMuat.kb(d)} / ${MYRMuat.kb(s)})`}}).then(()=>add('lib/three.min.js',go),()=>fail('net'))}
addEventListener('online',()=>{if(MXWHY==='net'&&!root.hidden)load3d()});
function size3d(){kick();if(MX3!==1)return;const r=$('3d').getBoundingClientRect();MYR3D.size(r.width,r.height,innerWidth<=760?.22:.16)}
let mtab='k';
const STACK=matchMedia('(max-width:760px),(max-width:1100px) and (orientation:portrait)');
/* phone: bar material di bawah + senarai material (ganti jalur kad yang perlu dileret) */
const swHtml=m=>`<span class="mxsw"><span class="a ${m.sa}"></span><span class="b ${m.sb}"></span><span class="cut"></span></span>`;
function pickBar(m){const b=$('pick');if(!b)return;b.innerHTML=`${swHtml(m)}<span class="tx"><small>Material</small><b>${m.n}</b><em>+ ${m.core}${m.fb?' · Kalis banjir':''}</em></span><span class="nv">${cur+1} / ${MATS.length}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;b.setAttribute('aria-label',`Material: ${m.n}. Tekan untuk pilih material lain`)}
let sPushed=false;
/* P3 · mod 3D besar (phone): yang lain turun ke bawah, tinggal bar atas + tanda tarik */
const PHN=()=>!IS_TV()&&matchMedia('(max-width:760px)').matches;
let bPushed=false;
function big(on,fromPop){if(!root)return;const was=root.classList.contains('mxbig');if(!!on===was)return;
 if(on){try{history.pushState({mxb:1},'');bPushed=true}catch(er){bPushed=false}}
 else if(bPushed&&!fromPop){bPushed=false;skipPop++;try{history.back()}catch(er){skipPop--}}else if(!on)bPushed=false;
 root.classList.toggle('mxbig',!!on);poke();
 const t1=performance.now();const rs=()=>{size3d();if(performance.now()-t1<460)requestAnimationFrame(rs)};requestAnimationFrame(rs);
 if(on){const h=$('handle');setTimeout(()=>{try{h.focus({preventScroll:true})}catch(er){}},60)}}
function stripUp(){const c=$('sts');if(!c)return;let sel=null;c.querySelectorAll('[data-sti]').forEach(b=>{const on=+b.dataset.sti===cur;b.setAttribute('aria-pressed',on);if(on)sel=b});
 if(sel&&c.clientWidth){const cr=c.getBoundingClientRect(),br=sel.getBoundingClientRect();c.scrollLeft=Math.max(0,c.scrollLeft+(br.left-cr.left)-(cr.width-br.width)/2)}}
function sheet(on,fromPop){const sh=$('sheet');if(!sh)return;if(on&&sh.hidden){try{history.pushState({mxs:1},'');sPushed=true}catch(er){sPushed=false}}
 if(!on&&sPushed&&!fromPop){sPushed=false;skipPop++;try{history.back()}catch(er){skipPop--}}else if(!on)sPushed=false;
 if(on){$('slist').innerHTML=MATS.map((m0,i)=>{const m=eff(m0);return `<button type="button" class="mxso" role="option" data-si="${i}" aria-selected="${i===cur}">${swHtml(m)}<span><b>${m.n}</b><small>+ ${m.core}</small>${m.fb?'<em>Kalis banjir</em>':''}</span><i></i></button>`}).join('');const bx=sh.querySelector('.mxsbx');if(!STACK.matches){const r=$('pick').getBoundingClientRect();bx.style.left=r.left+'px';bx.style.top=(r.bottom+8)+'px';bx.style.width=r.width+'px'}else bx.style.left=bx.style.top=bx.style.width='';sh.hidden=false;requestAnimationFrame(()=>{sh.classList.add('on');const s=sh.querySelector('[aria-selected=true]');if(s){s.scrollIntoView({block:'center'});s.focus({preventScroll:true})}})}
 else{sh.classList.remove('on');setTimeout(()=>{sh.hidden=true},220);const b=$('pick');if(b)b.focus({preventScroll:true})}}
const sheetOpen=()=>{const sh=$('sheet');return !!(sh&&!sh.hidden)};
/* kongsi keterangan material kepada customer: TV tunjuk QR, peranti lain butang Kongsi */
const QRC={};
function shareHtml(m){const L=window.MYRMatLink;if(!L)return '';const u=L(m.k);
 if(document.documentElement.classList.contains('tv')){const q=QRC[u]||(QRC[u]=window.MYRqr?window.MYRqr(u):'');return q?`<div class="mxqr">${q}<span>Imbas untuk baca keterangan di phone</span></div>`:''}
 return `<button type="button" class="mxshare" data-mxshare aria-label="Kongsi keterangan material kepada customer" title="Kongsi kepada customer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Kongsi</button>`}
/* label kecil bila 3D tak jalan, supaya staff tahu (bukan rosak) */
function modeTag(){const st=$('stage');if(!st)return;let t=st.querySelector('.mxmode');const on=MX3===-1;
 if(!on){if(t)t.remove();return}
 if(!t){t=document.createElement('span');t.className='mxmode';t.setAttribute('role','status');st.appendChild(t)}
 const tx=MXWHY==='gl'?'Mod gambar · peranti ni tak sokong 3D':'Mod gambar · cuba muat 3D semula…';if(t.textContent!==tx)t.textContent=tx}
/* petunjuk remote bawah: tulis hanya apa yang ada untuk material ni */
function hintUp(m){const h=root.querySelector('footer .hint');if(!h)return;const C=colsOf(m)||[],pm=m.pf&&m.pf.length>1,x=[C.length?'Warna':'',pm?'profil':'','lapisan'].filter(Boolean).join(', ');
 const up=x.charAt(0).toUpperCase()+x.slice(1),tv=document.documentElement.classList.contains('tv'),
  html=VIEW?`<kbd>◀ ▶</kbd>Pusing<kbd>▲ ▼</kbd>Zum<kbd>OK</kbd>Siap`
  :tv?`<kbd>▲ ▼</kbd>Baris<kbd>◀ ▶</kbd>Pilih${MX3===1?'<kbd>OK</kbd>Rapat / pecah<kbd>Tahan OK</kbd>Pusing / zum':''}<kbd>Back</kbd>${trow==='mat'?'Keluar':'Ke baris Material'}`
  :`<kbd>◀ ▶</kbd>Tukar material<kbd>▲</kbd>${up}<kbd>OK</kbd>${MX3===1?'Rapat / pecah':'Tunjuk lapisan'}${MX3===1&&tv?'<kbd>Tahan OK</kbd>Pusing / zum':''}<kbd>Back</kbd>Keluar`;
 if(h.innerHTML!==html)h.innerHTML=html}
function draw(){kick();modeTag();stripUp();hintUp(MAT(cur));const m=MAT(cur),n=m.L.length,use3=MX3===1,pic=MX3===-1?picOf(m):null,anat=!!(pic&&pic[1]);
 $('stage').classList.toggle('mx3on',use3);$('stage').classList.toggle('mxwait',MX3===0);
 $('stage').classList.toggle('mximg',!!pic);$('stage').classList.toggle('mxanat',anat);
 $('stage').classList.toggle('mxsw3',!!SW&&use3);
 if(use3&&SW)$('stack').innerHTML='';
 else if(use3){const key=m.k+'|'+profKey(m),C=colsOf(m),ci=selC(m),col=ci>=0&&C?C[ci]:null;if(key!==shown){shown=key;shownC='';size3d();MYR3D.show(m.k,profKey(m));MYR3D.reset()}const ck=key+'|'+ci+'|'+(col?col[1]+col[2]+(col[3]||''):'');if(ck!==shownC){const first=!shownC;shownC=ck;if(col)MYR3D.setColor(col[1],!!col[2],first,col[3]?[`https://lh3.googleusercontent.com/d/${encodeURIComponent(col[3])}=w512`,`https://drive.google.com/thumbnail?id=${encodeURIComponent(col[3])}&sz=w512`]:'')}$('stack').innerHTML=''}
 else if(MX3===0){if(!$('3p')){$('stack').innerHTML='<div class="mxload ldb" id="mx-3p" role="status"><b>3D</b><span class="mpb"><i></i></span><small>Memuatkan fail 3D…</small></div>';$('3p').style.top=$('stage').clientHeight/2+'px'}}
 else if(pic){const z=anat&&hi>=0?pinOf(m.L[hi]):null;
  $('stack').innerHTML=`<div class="mxpic"><div class="mxz${z?' zoom':''}" style="${z?`--ox:${z[0]*100}%;--oy:${z[1]*100}%`:''}"><img src="${pic[0]}" alt="${anat?'Pecahan lapisan '+m.n:'Pintu '+pic[2]}" decoding="async">${anat?m.L.map((l,i)=>{const q=pinOf(l);return `<span class="pin${i===hi?' mxhi':''}" style="left:${q[0]*100}%;top:${q[1]*100}%"></span>`}).join(''):''}</div>${anat?'':`<span class="cap">${pic[2]}</span>`}</div>`;$('stack').style.transform=''}
 else $('stack').innerHTML=m.L.map((l,i)=>`<div class="ly ${l[0]==='ring'?'mxring':l[0]}${i===hi?' mxhi':''}" data-i="${i}" style="--t:${Math.min(typeof l[3]==='number'?l[3]:5,12)}px;${l[0]==='ring'?`--rc:${l[3]};--rw:${l[4]||9}px`:''}">${l[0]==='mxcorner'?'<i></i><i></i><i></i><i></i>':''}<span class="pin"></span></div>`).join('');
 $('tags').innerHTML=m.L.map((l,i)=>`<button class="tag${i===hi?' mxhi':''}" data-l="${i}" role="listitem" tabindex="-1"><em>Lapisan ${i+1}</em><b>${l[1]}</b><small>${l[2]}</small>${i===hi?photo(m,i,l):''}</button>`).join('');
 $('stage').classList.toggle('dim',hi>=0);
 $('stage').classList.toggle('many',n>=5);$('stage').classList.toggle('lots',n>=7);$('info').classList.toggle('hasprof',!!(m.pf&&m.pf.length>1));
 const off=k=>mtab===k?'':' data-off';
 $('info').innerHTML=`<p class="mxeye">${n} ${m.img?'bahagian':'lapisan'}</p><h1>${m.n}<span>+ ${m.core}</span></h1>
 <div class="mxbrow">${badges(m)}${shareHtml(m)}</div>
 <div class="mxtabs" role="tablist" aria-label="Maklumat material">${[['k','Kelebihan'],['l','Lapisan'],['w','Warna']].map(([k,t])=>`<button type="button" role="tab" data-mt="${k}" aria-selected="${mtab===k}">${t}</button>`).join('')}</div>
 <div class="mxpane" data-p="k"${off('k')}><ul class="mxplus">${pts(m).map(p=>`<li>${p}</li>`).join('')}</ul>
 <div class="bars">${RL.map((t,i)=>`<div>${t}<span>${[1,2,3,4,5].map(x=>`<i class="${x<=m.r[i]?'f':''}"></i>`).join('')}</span></div>`).join('')}</div></div>
 <div class="mxpane mxlays" data-p="l"${off('l')}>${m.L.map((l,i)=>`<button type="button" class="mxly${i===hi?' on':''}" data-l="${i}"><em>${i+1}</em><span><b>${l[1]}</b><small>${l[2]}</small></span></button>`).join('')}</div>
 <div class="mxpane" data-p="w"${off('w')}>${m.pf?profHtml(m):''}${colHtml(m)}</div>`;
 if(IS_TV()){if(!tvRows(m).includes(trow))trow='mat';
  $('info').innerHTML=`<p class="mxeye">${n} ${m.img?'bahagian':'lapisan'}</p><h1>${m.n}<span>+ ${m.core}</span></h1>
  <div class="mxbrow">${badges(m)}</div><ul class="mxplus">${pts(m).slice(0,2).map(p=>`<li>${p}</li>`).join('')}</ul>
  <div class="bars">${RL.map((t,i)=>`<div>${t}<span>${[1,2,3,4,5].map(x=>`<i class="${x<=m.r[i]?'f':''}"></i>`).join('')}</span></div>`).join('')}</div>${tvRowsHtml(m)}`;
  root.dataset.trow=trow;{const rl=$('rl');if(rl)rl.textContent=`Material · ${MATS.length} jenis · ${m.n}`}requestAnimationFrame(tvScroll)}
 pickBar(m);{const rl=$('rl');if(rl)rl.textContent=`Material · ${MATS.length} jenis · ${m.n}`}
}
/* gerakan perlahan + garis ke label */
function frame(now){if(root.hidden){raf=0;return}
 const t=(now-t0)/1000;
 autoTick(now);
 /* pilih warna/profil: model rapat + zum dekat, label & anak panah sembunyi; 4 saat tanpa input -> pecah semula */
 /* pilih warna/profil atau pengguna pusing/zum: model ke tengah, label sembunyi */
 const cen=!!asm||(MX3===1&&(user()||VIEW));
 const st=$('stage');if(st&&st.classList.contains('mxasm')!==cen)st.classList.toggle('mxasm',cen);if(st&&st.classList.contains('mxview')!==!!VIEW){st.classList.toggle('mxview',!!VIEW);hintUp(MAT(cur))}
 const f60=Math.min(4,(now-(lastF||now-16))/16.7);lastF=now;const fk=x=>1-Math.pow(1-x,f60);
 const k=reduce?1:fk(.07),k2=reduce?1:fk(.18);zm+=((asm?1.35:1)-zm)*k;
 UV.c+=((cen?1:0)-UV.c)*k;UV.y+=(UV.yT-UV.y)*k2;UV.p+=(UV.pT-UV.p)*k2;UV.z+=(UV.zT-UV.z)*k2;
 /* dah siap bergerak dan tiada sentuhan: jangan lukis semula (dulu dilukis setiap bingkai) */
 const still=now>needT&&!SW&&Math.abs(openT-open)<.0015&&Math.abs((asm?1.35:1)-zm)<.002&&Math.abs((cen?1:0)-UV.c)<.002&&Math.abs(UV.yT-UV.y)+Math.abs(UV.pT-UV.p)+Math.abs(UV.zT-UV.z)<.002;
 if(still&&MX3!==0){raf=requestAnimationFrame(frame);return}
 if(MX3===1){if(SW){const p=Math.min(1,(now-SW)/240);open=SO*(1-p)*(1-p);if(p>=1){SW=0;open=0;openT=asm?0:1;draw()}}else open+=(openT-open)*(reduce?1:fk(.06));MYR3D.view({yaw:UV.y,pitch:UV.p,ctr:UV.c});MYR3D.tick(t,open,hi,reduce,zm*UV.z);if(!SW)lines3d();raf=requestAnimationFrame(frame);return}
 if($('stage').classList.contains('mximg')){picLines();raf=requestAnimationFrame(frame);return}
 if(MX3===0){raf=requestAnimationFrame(frame);return}
 open+=(openT-open)*fk(.08);
 const m=MAT(cur),n=m.L.length,gk=innerHeight<600?.45:innerHeight<820?.6:1,gap=52*open*gk;
 const rz=-38-(reduce?0:22*(1-open)),rx=58,lift=hi>=0?30:0;
 $('stack').style.transform=`rotateX(${rx}deg) rotateZ(${rz}deg)`;
 let ci=0,ct=-1;m.L.forEach((l,i)=>{if(l[0]!=='ring'){const v=typeof l[3]==='number'?l[3]:5;if(v>ct){ct=v;ci=i}}});
 /* paras (slot) setiap lapisan: edging ikut teras, handle ikut frame */
 const sl=[];let ns=0,fr=-1;m.L.forEach((l,i)=>{if(l[0]==='ring'&&/^Edging/.test(l[1]))sl[i]=-1;else if(l[0]==='mxbar'&&fr>=0)sl[i]=sl[fr];else{sl[i]=ns++;if(l[0]==='ring'&&(l[4]||0)>=14)fr=i}});m.L.forEach((l,i)=>{if(sl[i]<0)sl[i]=sl[ci]});
 [...$('stack').children].forEach((el,i)=>{const ring=m.L[i][0]==='ring'&&/^Edging/.test(m.L[i][1]),zi=ring?ci:i,sc=ring?1+.07*open:1;
  el.style.transform=`translateZ(${(ns-1-sl[i])*gap-(ring?1:0)+(m.L[i][0]==='mxbar'?2:0)+(i===hi?lift:0)}px)${ring?` scale(${sc})`:''}`});
 const sr=$('stage').getBoundingClientRect();let d='',c='';
 [...$('tags').children].forEach((tg,i)=>{const pe=$('stack').children[i];if(!pe)return;const p=pe.querySelector('.pin').getBoundingClientRect(),r=tg.getBoundingClientRect();
  const px=p.left+p.width/2-sr.left,py=p.top+p.height/2-sr.top,tx=r.right-sr.left+8,ty=r.top+r.height/2-sr.top,mx=tx+40;
  d+=`<path class="${i===hi?'mxhi':''}" d="M${tx} ${ty}H${mx}L${px} ${py}"/>`;c+=`<circle cx="${tx}" cy="${ty}" r="3"/>`});
 $('lines').innerHTML=d+c;
 raf=requestAnimationFrame(frame);
}
function lines3d(){const sr=$('stage').getBoundingClientRect(),cr=$('3d').getBoundingClientRect(),A=MYR3D.anchors();let d='',c='';
 [...$('tags').children].forEach((tg,i)=>{const a=A[i];if(!a)return;const r=tg.getBoundingClientRect();if(!r.width)return;
  const px=a[0]+cr.left-sr.left,py=a[1]+cr.top-sr.top,tx=r.right-sr.left+8,ty=r.top+r.height/2-sr.top,mx=tx+36;
  d+=`<path class="${i===hi?'mxhi':''}" d="M${tx} ${ty}H${mx}L${px} ${py}"/>`;c+=`<circle cx="${tx}" cy="${ty}" r="3"/><circle class="pt${i===hi?' mxhi':''}" cx="${px}" cy="${py}" r="5"/>`});
 $('lines').innerHTML=d+c}
function picLines(){const sr=$('stage').getBoundingClientRect(),pins=$('stack').querySelectorAll('.pin');let d='',c='';
 if(pins.length)[...$('tags').children].forEach((tg,i)=>{if(hi>=0&&i!==hi)return;const pe=pins[i];if(!pe)return;const p=pe.getBoundingClientRect(),r=tg.getBoundingClientRect();
  const px=p.left+p.width/2-sr.left,py=p.top+p.height/2-sr.top,tx=r.right-sr.left+8,ty=r.top+r.height/2-sr.top,mx=tx+30;
  d+=`<path class="${i===hi?'mxhi':''}" d="M${tx} ${ty}H${mx}L${px} ${py}"/>`;c+=`<circle cx="${tx}" cy="${ty}" r="3"/>`});
 $('lines').innerHTML=d+c}
/* auto gerak: 4 saat tanpa input -> mula kira 6 saat (bar pada kad) -> material seterusnya */
const AUTO_WAIT=4000,AUTO_EACH=6000,USER_WAIT=12000;let progEl=null;
function autoTick(now){const idle=now-lastIn;
 if((user()||VIEW)&&idle>USER_WAIT){resetView();asm=0;openT=1;lastIn=now-AUTO_WAIT}
 if(asm&&!user()&&!VIEW&&idle>AUTO_WAIT){asm=0;openT=1}
 let p=0;if(!asm&&!user()&&!VIEW&&!drag&&idle>AUTO_WAIT){const st=Math.max(lastIn+AUTO_WAIT,lastAdv);p=(now-st)/AUTO_EACH;if(p>=1){lastAdv=now;p=0;row='L';trow='mat';pick(cur+1,1)}}
 const el=root.querySelector('.mxc[aria-pressed=true] .mxprog i');if(el){el.style.transform=`scaleX(${Math.min(1,p).toFixed(4)})`;if(progEl&&progEl!==el)progEl.style.transform='scaleX(0)';progEl=el}}
function poke(){lastIn=performance.now();kick()}
addEventListener('resize',()=>kick());document.addEventListener('visibilitychange',()=>kick());
function setUp(v){up=v?1:0;const r=$('rail');if(r)r.classList.toggle('low',!up);place()}
/* tukar material: lapisan lama rapat dulu, model baru dibina masa rapat, kemudian berpecah. SW = masa mula rapat */
let SW=0,SO=1,needT=0,lastF=0;
/* ada benda berubah: lukis sekurang-kurangnya selama ms lagi */
const kick=ms=>{needT=Math.max(needT,performance.now()+(ms||900))};
function chg(j){cur=j;hi=-1;row='L';asm=0;resetView();if(MX3===1&&shown&&!reduce&&!root.hidden&&(SW||open>.15)){if(!SW){SO=open;SW=performance.now()}openT=1}else{SW=0;open=0;openT=1}draw()}
function pick(i,auto){up=1;const rl=$('rail');if(rl)rl.classList.remove('low');const N=MATS.length,j=((i%N)+N)%N;let d=j-cur;if(d>N/2)d-=N;if(d<-N/2)d+=N;chg(j);
 root.querySelectorAll('.mxc').forEach((b,k)=>b.setAttribute('aria-pressed',k===cur));pos=Math.round(pos)+d;place()}
/* dek kad: kad fokus besar di depan, kad lain makin kecil dan gelap di belakang kiri/kanan (berpusing) */
function place(){const N=MATS.length,cs=root.querySelectorAll('.mxc');if(!cs.length)return;const cw=cs[0].offsetWidth||140,ch=cs[0].offsetHeight||cw*1.32,R=cw*5.4,TH=10*Math.PI/180;
 /* rak sampel: satu baris lurus, jubin tengah besar dengan nama di bawah, jubin tepi gambar material sahaja */
 if($('rail').classList.contains('strip')){const gap=Math.max(10,cw*.17),sc0=up?1.26:1.08;
  cs.forEach((b,i)=>{let d=((i-pos)%N+N)%N;if(d>N/2)d-=N;const a=Math.abs(d),c=a<.5,sc=c?sc0:1-.05*Math.min(a,3),
   x=d*(cw+gap)+Math.sign(d)*Math.min(a,1)*cw*(sc0-1)*.55,y=c&&up?-ch*.06:0,pd=+b.dataset.d;
   if(!isNaN(pd)&&Math.abs(pd-d)>N/2){b.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.transition=''}))}
   b.dataset.d=d.toFixed(3);b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${sc.toFixed(3)})`;
   b.style.zIndex=String(100-Math.round(a*10));b.style.opacity=a>5.2?'0':a>4.2?'.35':'1';b.style.filter=a<.05?'none':`brightness(${(.7-.06*Math.min(a,4)).toFixed(2)}) saturate(.8)`;b.style.pointerEvents=a>5.2?'none':''});
  const cp=$('cap'),jj=((Math.round(pos)%N)+N)%N,mm=MAT(jj),ck=mm.k+mm.n+mm.core+mm.fb;if(cp&&cp.dataset.k!==ck){cp.dataset.k=ck;cp.innerHTML=`<b>${mm.n}</b><span>+ ${mm.core}</span>${mm.fb?'<em>Kalis banjir</em>':''}`}
  return}
 /* kipas melengkung: kad tengah tegak dan besar, kad lain condong ikut lengkung bulatan */
 cs.forEach((b,i)=>{let d=((i-pos)%N+N)%N;if(d>N/2)d-=N;const a=Math.abs(d),dd=Math.max(-3.6,Math.min(3.6,d)),ang=dd*TH,
  push=Math.sign(dd)*Math.min(a,1)*cw*(up?.16:.06),x=R*Math.sin(ang)+push,y=R*(1-Math.cos(ang)),c=a<.5,sc=c?(up?1.14:1.02):.94-.05*Math.min(a,3),lift=c?(up?ch*.08:0):0,pd=+b.dataset.d;
  if(!isNaN(pd)&&Math.abs(pd-d)>N/2){b.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.transition=''}))}
  b.dataset.d=d.toFixed(3);b.style.transform=`translate(${x.toFixed(1)}px,${(y-lift).toFixed(1)}px) rotate(${(ang*180/Math.PI).toFixed(2)}deg) scale(${sc.toFixed(3)})`;
  b.style.zIndex=String(100-Math.round(a*10));b.style.opacity=a>3.3?'0':a>2.6?'.55':'1';b.style.filter=a<.05?'none':`brightness(${(1-.16*Math.min(a,3)).toFixed(2)}) saturate(${(1-.15*Math.min(a,3)).toFixed(2)})`;b.style.pointerEvents=a>3.3?'none':''})}
function settle(){const N=MATS.length,r=Math.round(pos),j=((r%N)+N)%N;pos=r;up=1;$('rail').classList.remove('low');place();if(j!==cur){chg(j);root.querySelectorAll('.mxc').forEach((b,k)=>b.setAttribute('aria-pressed',k===cur))}}
function sweep(){const r=$('rail');r.classList.remove('sweep');void r.offsetHeight;r.classList.add('sweep');clearTimeout(sweep.t);sweep.t=setTimeout(()=>r.classList.remove('sweep'),1400)}
function openMx(k){if(typeof k==='string'){const j=MATS.findIndex(m=>m.k===k);if(j>=0)cur=j}if(!built)build();lastFocus=document.activeElement;root.hidden=false;document.documentElement.classList.add('mx-on');
 /* enjin 3D mungkin sedang dalam kad karusel: ambil balik */if(MX3===1&&!$('3d').querySelector('canvas'))MX3=0;load3d();pinCats();
 poke();lastAdv=0;pos=cur;root.querySelectorAll('.mxc').forEach(b=>{b.style.transition='none';b.style.transform='translateY(40px) scale(.6)';b.style.opacity='0';delete b.dataset.d});
 void root.offsetHeight;root.querySelectorAll('.mxc').forEach(b=>b.style.transition='');open=0;SW=0;requestAnimationFrame(()=>pick(cur));t0=performance.now();if(!raf)raf=requestAnimationFrame(frame);
 try{history.pushState({matx:1},'');pushed=true}catch(er){pushed=false}
 root.focus({preventScroll:true})}
function hide(){root.classList.remove('mxbig');bPushed=false;const sh=$('sheet');if(sh){sh.hidden=true;sh.classList.remove('on')}root.hidden=true;document.documentElement.classList.remove('mx-on');if(raf){cancelAnimationFrame(raf);raf=0}
 let f=lastFocus&&document.contains(lastFocus)&&lastFocus.offsetParent?lastFocus:null;
 if(!f&&lastFocus!==null){f=[...document.querySelectorAll('#cats [data-matx]')].find(b=>b.offsetParent)||document.getElementById('cats')}
 if(f&&f.focus)try{f.focus({preventScroll:true})}catch(er){}}
function closeMx(){if(root.hidden)return;if(root.classList.contains('mxbig'))big(false);hide();if(pushed){pushed=false;skipPop++;try{history.back()}catch(er){skipPop--}}}
/* pilih kategori dari header Material: tutup, kemudian tekan tab yang sama dalam app */
function goCat(k){closeMx();lastFocus=null;setTimeout(()=>{const b=document.querySelector(`#cats [data-cat="${k}"]`)||document.querySelector(`[data-cat="${k}"]`);if(b){b.click();b.focus&&b.focus()}},60)}
/* bar kategori dalam Material duduk tepat di tempat bar kategori skrin utama, supaya tak "lari" bila Material dibuka */
/* TV: logo, tab & label di tempat sama tepat dengan karusel */
function pinTV(){const nv=$('cats'),lg=root.querySelector('.mxlogo'),rl=$('rl'),hd=nv&&nv.parentElement;if(!nv||!lg||!hd)return;
 const g=s=>{const e=document.querySelector(s);if(!e||root.contains(e))return null;const r=e.getBoundingClientRect();return r.width?r:null};
 const o=root.getBoundingClientRect(),C=g('.nk .nkdock .cats'),L=g('.nk .nklogo'),R=g('#nkrld');
 [nv,lg,rl].forEach(e=>{if(e){e.style.left=e.style.top='';e.classList.remove('tvpin')}});hd.style.minHeight='';
 if(C){nv.classList.add('tvpin');nv.style.left=(C.left-o.left)+'px';nv.style.top=(C.top-o.top)+'px'}
 if(L){lg.classList.add('tvpin');lg.style.left=(L.left-o.left)+'px';lg.style.top=(L.top-o.top)+'px'}
 if(R&&rl){rl.classList.add('tvpin');rl.style.left=(R.left-o.left)+'px';rl.style.top=(R.top-o.top)+'px'}
 else if(rl){const g2=lg.getBoundingClientRect();rl.classList.add('tvpin');rl.style.left=(g2.left-o.left)+'px';rl.style.top=(g2.bottom-o.top)+'px'}
 if(C||L){const b=Math.max(C?C.bottom:0,L?L.bottom:0)-o.top;hd.style.minHeight=Math.max(0,b-hd.getBoundingClientRect().top+o.top+6)+'px'}}
const TOPBAR=()=>{const nk=document.getElementById('nk');return IS_TV()||(innerWidth>=761&&!!nk&&!nk.classList.contains('ph'))};
function pinCats(){root.classList.toggle('mxtop',TOPBAR());if(TOPBAR()){pinTV();return}const nv=$('cats');if(!nv)return;nv.classList.remove('pin');nv.style.left=nv.style.top='';if(nv.parentElement)nv.parentElement.style.minHeight='';if(innerWidth<761)return;
 const src=['scats','cats'].map(id=>document.getElementById(id)).find(e=>e&&e.offsetParent&&!root.contains(e));if(!src)return;
 const r=src.getBoundingClientRect(),o=root.getBoundingClientRect();if(!r.width)return;
 nv.classList.add('pin');nv.style.left=(r.left-o.left)+'px';nv.style.top=(r.top-o.top+root.scrollTop)+'px';
 const hd=nv.parentElement;if(hd){hd.style.minHeight='';const ht=hd.getBoundingClientRect().top;hd.style.minHeight=Math.max(0,r.bottom-ht+14)+'px'}}
addEventListener('resize',()=>{if(!root.hidden){size3d();place();pinCats()}});
['pointerdown','wheel','touchstart'].forEach(ev=>root.addEventListener(ev,poke,{passive:true,capture:true}));
addEventListener('popstate',e=>{if(skipPop>0){skipPop--;e.stopImmediatePropagation();return}if(!root.hidden&&sheetOpen()){sheet(false,true);e.stopImmediatePropagation();return}if(!root.hidden&&root.classList.contains('mxbig')){big(false,true);e.stopImmediatePropagation();return}if(!root.hidden){pushed=false;hide();e.stopImmediatePropagation()}},true);
/* kekunci (remote TV / papan kekunci): tangkap dulu supaya app di belakang tak bergerak */
addEventListener('keydown',e=>{if(root.hidden)return;e.stopImmediatePropagation();poke();
 const k=e.key,n=MATS[cur].L.length,inHead=!!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#mx-cats'));
 /* papan kekunci (web): + / - zum, 0 asal, Shift + anak panah pusing model */
 if(MX3===1&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')){
  if(k==='+'||k==='='){UV.zT=Math.min(3,UV.zT*1.2);e.preventDefault();return}
  if(k==='-'||k==='_'){UV.zT=Math.max(.7,UV.zT/1.2);e.preventDefault();return}
  if(k==='0'){resetView();e.preventDefault();return}
  if(e.shiftKey&&/^Arrow/.test(k)){if(k==='ArrowLeft')UV.yT-=.25;else if(k==='ArrowRight')UV.yT+=.25;else if(k==='ArrowUp')UV.pT=Math.max(-.6,UV.pT-.15);else UV.pT=Math.min(.75,UV.pT+.15);e.preventDefault();return}}
 if(VIEW&&MX3===1){
  if(k==='ArrowLeft'||k==='ArrowRight'){UV.yT+=k==='ArrowLeft'?-.35:.35}
  else if(k==='ArrowUp'){UV.zT=Math.min(3,UV.zT*1.2)}
  else if(k==='ArrowDown'){UV.zT=Math.max(.7,UV.zT/1.2)}
  else if((k==='Enter'||k===' ')&&e.repeat){}
  else if(k==='Enter'||k===' '||k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack'){VIEW=0;draw()}
  else return;e.preventDefault();return}
 /* tahan OK (kekunci berulang) = masuk mod pusing. Model rapat dan ke tengah */
 if((k==='Enter'||k===' ')&&e.repeat&&MX3===1&&!sheetOpen()&&!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#mx-cats'))){VIEW=1;openT=0;asm=1;hi=-1;row='L';setUp(0);UV.zT=Math.max(UV.zT,1.05);draw();e.preventDefault();return}
if(root.classList.contains('mxbig')&&(k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack')){big(false);e.preventDefault();return}
 if(sheetOpen()){if(k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack'){sheet(false);e.preventDefault()}return}
 if(IS_TV()&&!inHead&&(k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack')&&trow!=='mat'){trow='mat';row='L';hi=-1;draw();e.preventDefault();return}
 if(k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack'){if(row!=='L'&&!inHead){row='L';setUp(1);draw()}else if(hi>=0&&!inHead){hi=-1;setUp(1);draw()}else closeMx();e.preventDefault();return}
 if(inHead){const bs=[...$('cats').children],i=bs.indexOf(document.activeElement);
  if(k==='ArrowLeft'||k==='ArrowRight'){bs[Math.max(0,Math.min(bs.length-1,i+(k==='ArrowLeft'?-1:1)))].focus();e.preventDefault()}
  else if(k==='ArrowDown'){root.focus({preventScroll:true});e.preventDefault()}
  else if((k==='Enter'||k===' ')&&document.activeElement.hasAttribute('data-mxself')){root.focus({preventScroll:true});e.preventDefault()}
  return}
 if(IS_TV()){const m=MATS[cur],RW=tvRows(MAT(cur)),ri=Math.max(0,RW.indexOf(trow));
  const go=t=>{trow=t;hi=t==='lay'?Math.max(0,hi):-1;if(t==='pf'){row='pf';kfi=Math.max(0,selP(m))}else if(t==='col'){row='col';kfi=Math.max(0,selC(m))}else row='L';if(t==='lay'){openT=1;asm=0}setUp(0);draw()};
  if(k==='ArrowUp'){if(ri===0){const h=root.querySelector('[data-mxself]');if(h)h.focus()}else go(RW[ri-1])}
  else if(k==='ArrowDown'){if(ri<RW.length-1)go(RW[ri+1])}
  else if(k==='ArrowLeft'||k==='ArrowRight'){const d=k==='ArrowLeft'?-1:1;
   if(trow==='mat'){pick(cur+d);trow='mat';draw()}
   else if(trow==='pf'||trow==='col'){const cnt=trow==='pf'?m.pf.length:(colsOf(m)||[]).length;const j=Math.max(0,Math.min(cnt-1,kfi+d));if(j!==kfi||trow==='col'&&selC(m)<0)choose(trow,j)}
   else{hi=Math.max(0,Math.min(m.L.length-1,hi+d));openT=1;asm=0;draw()}}
  else if(k==='Enter'||k===' '){if(trow==='pf'||trow==='col')choose(trow,kfi);else{openT=openT?0:1;asm=0}}
  else return;e.preventDefault();return}
 /* D-pad ikut susun atur skrin: dek (bawah) · warna & profil (kanan) · lapisan (kiri) · menu (atas) */
 const m=MATS[cur],P=m.pf,pm=P&&P.length>1,C=colsOf(m)||[],hasC=C.length>0;
 const toDeck=()=>{row='L';hi=-1;setUp(1);draw()};
 const toRight=()=>{if(hasC){row='col';kfi=Math.max(0,selC(m))}else if(pm){row='pf';kfi=Math.max(0,selP(m))}else return false;hi=-1;setUp(0);draw();return true};
 const toLayers=i=>{row='L';hi=i;openT=1;asm=0;setUp(0);draw()};
 const toHead=()=>{const h=root.querySelector('[data-mxself]');if(h)h.focus()};
 if(row==='pf'||row==='col'){const cnt=row==='pf'?P.length:C.length;
  if(k==='ArrowLeft'&&kfi<=0)toLayers(0);
  else if(k==='ArrowLeft'||k==='ArrowRight'){const j=Math.max(0,Math.min(cnt-1,kfi+(k==='ArrowLeft'?-1:1)));if(j!==kfi||row==='col'&&selC(m)<0)choose(row,j)}
  else if(k==='ArrowUp'){if(row==='col'&&pm){row='pf';kfi=Math.max(0,selP(m));draw()}else toHead()}
  else if(k==='ArrowDown'){if(row==='pf'&&hasC){row='col';kfi=Math.max(0,selC(m));draw()}else toDeck()}
  else if(k==='Enter'||k===' ')choose(row,kfi);else return}
 else if(hi>=0){
  if(k==='ArrowUp'){if(hi>0){hi--;draw()}else toHead()}
  else if(k==='ArrowDown'){if(hi<n-1){hi++;draw()}else toDeck()}
  else if(k==='ArrowRight'){if(!toRight())toDeck()}
  else if(k==='ArrowLeft'){}
  else if(k==='Enter'||k===' '){openT=openT?0:1;asm=0}else return}
 else{
  if(k==='ArrowRight')pick(cur+1);else if(k==='ArrowLeft')pick(cur-1);
  else if(k==='ArrowUp'){if(!toRight())toLayers(n-1)}
  else if(k==='ArrowDown'){if(up)setUp(0)}
  else if(k==='Enter'||k===' '){if(up)setUp(0);else if(MX3!==1)toLayers(0);else{openT=openT?0:1;asm=0}}else return}
 e.preventDefault()},true);
/* butang "Material" dalam tab kategori app (koleksi TV dan configurator) */
function addBtn(nav){if(!nav||nav.querySelector('[data-matx]'))return;const b=document.createElement('button');b.type='button';b.dataset.matx='';b.setAttribute('aria-pressed','false');b.innerHTML='Material';nav.appendChild(b)}
['scats','cats'].forEach(id=>{const nav=document.getElementById(id);if(!nav)return;addBtn(nav);new MutationObserver(()=>addBtn(nav)).observe(nav,{childList:true})});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-matx]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();openMx()},true);
function back(){if(root.hidden)return false;if(sheetOpen()){sheet(false);return true}if(row!=='L'){row='L';draw();return true}if(hi>=0){hi=-1;draw();return true}hide();pushed=false;return true}
/* halaman customer (?material=mel): keterangan sahaja, tanpa 3D. keep = parameter sales (&s=..&p=..) */
function page(k,keep){const j=Math.max(0,MATS.findIndex(m=>m.k===k)),m=MAT(j),C=colsOf(m)||[],P=m.pf&&m.pf.length>1?m.pf:null;
 const pic=m.img||(m.pf&&m.pf[0]!=='slab'?`lib/img/prof/${m.pf[0]}.webp`:'');
 const html=`<div class="vmhero">${pic?`<img src="${ESC(pic)}" alt="Pecahan lapisan ${ESC(m.n)}">`:swHtml(m)}</div>
 <div class="vbody"><p class="eye">Material pintu kabinet · ${m.L.length} ${m.img?'bahagian':'lapisan'}</p><h1>${ESC(m.n)}<small>+ ${ESC(m.core)}</small></h1>
 <p class="vmfb${m.fb?' ok':''}">${m.fb?'Kalis air dan banjir':'Bukan untuk kawasan banjir'}</p>
 <h2>Kelebihan</h2><ul class="vmplus">${pts(m).map(x=>`<li>${ESC(x)}</li>`).join('')}</ul>
 <div class="vmbars">${RL.map((t,i)=>`<div>${t}<span aria-label="${m.r[i]} daripada 5">${[1,2,3,4,5].map(x=>`<i class="${x<=m.r[i]?'f':''}"></i>`).join('')}</span></div>`).join('')}</div>
 <h2>Lapisan</h2><ol class="vmlay">${m.L.map(l=>`<li><b>${ESC(l[1])}</b><small>${ESC(l[2])}</small></li>`).join('')}</ol>
 ${P?`<h2>Profil pintu</h2><div class="vmprof">${P.map(x=>`<span>${profThumb(x)}<b>${PROF[x]}</b></span>`).join('')}</div>`:''}
 ${C.length?`<h2>Contoh warna</h2><div class="vmcols">${C.map(c=>`<span style="--c:${c[1]}"><i${c[3]?` style="${swImg(c)}"`:''}></i><b>${ESC(c[0])}</b></span>`).join('')}</div>`:''}
 <h2>Material lain</h2><div class="vmother">${MATS.map((x,i)=>i===j?'':`<a href="?material=${encodeURIComponent(x.k)}${keep||''}">${ESC(eff(x).n)}</a>`).join('')}</div>`;
 return {k:m.k,n:m.n,html}}
/* kunci material app (M di data.js) → kunci halaman ni */
function keyFor(k){const o=((window.MYR||{}).M||{})[k];if(MATS.some(m=>m.k===k))return k;const x=o&&MATS.find(m=>nn(m.n)===nn(o.n));return x?x.k:''}
window.MYRMaterial={open:openMx,close:closeMx,back,page,keyFor,
 /* senarai ringkas untuk karusel baru */
 list:()=>MATS.map(m=>{const x=eff(m);return {k:m.k,n:x.n,core:x.core,fb:x.fb,img:m.img||(m.pf&&m.pf[0]!=='slab'?`lib/img/prof/${m.pf[0]}.webp`:''),plus:pts(x),sa:m.sa,sb:m.sb,L:x.L.length,r:x.r||m.r,RL,ly:x.L.map(l=>[l[1],l[2]]),pins:m.img?m.L.map(pinOf):[],pf:(m.pf||[]).filter(k=>k!=='slab'),PROF,cols:colsOf(m)||[]}}),
 /* elemen yang sedang dipilih dengan remote (fokus palsu) — untuk kanta cembung app */
 vf:()=>{if(root.hidden)return null;const a=document.activeElement;if(a&&a.closest&&(a.closest('#mx-cats')||a.closest('#mx-sheet')))return a;if(row==='pf'||row==='col')return root.querySelector('.kf');if(hi>=0)return $('tags').children[hi]||null;return root.querySelector('.mxc[aria-pressed=true]')},base:(k,n)=>{const m=MATS.find(x=>x.k===k)||MATS.find(x=>nn(x.n)===nn(n));return m?{k:m.k,n:m.n,core:m.core,L:m.L.map(l=>[l[1],l[2]])}:null},info:k=>{const m0=MATS.find(x=>x.k===k),m=m0&&eff(m0);return m?{k:m.k,n:m.n,core:m.core,fb:!!m.fb,r:m.r.slice(),plus:m.plus.slice(0,2),n3d:m.L.length,sa:m.sa,sb:m.sb,RL:RL.slice()}:null}};
})();
