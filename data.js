/* Data katalog MYR: material, profil Shaker, gaya dan design. Tambah design baru di sini. */
(()=>{
/* ===== MATERIAL PINTU =====
   rupa: flat | gloss | shkpaint | shk | glass | alu | alushk (cara lukis pintu).
   col: palet warna yang dipakai (lihat WARNA di bawah). banjir:1 = sesuai kawasan banjir.
   Nota: semua ni nilai asal. Staff boleh ubah dalam Settings app.
   SAHKAN spesifikasi Honeycomb Aluminium, Shaker Aluminium dan Nyatoh Solid dengan kilang. */
const M={
 mel:{n:'Melamine',sub:'Pintu Chipboard E1',rupa:'flat',col:'lam',r:[1,2,5,5],
  plus:['Harga paling jimat untuk satu set penuh','Corak paling banyak: kayu, solid, marble, tekstur','Permukaan licin, senang lap'],
  det:[['Pintu','Melamine atas Chipboard E1'],['Kemasan','Laminate corak kayu / solid / marble'],['Penjagaan','Lap kain lembap, jangan biar air bertakung di bucu']],
  fit:'Bajet jimat, rumah tak pernah dimasuki air banjir, nak banyak pilihan warna.',warn:'Tak sesuai kalau air banjir masuk rumah.'},
 hpl:{n:'HPL / Formika',sub:'Atas Blockboard',rupa:'gloss',col:'lam',r:[3,4,4,4],
  plus:['Permukaan keras, tahan calar dan tahan haba','Blockboard lebih kukuh, pegang skru lebih kuat','Tahan lasak untuk dapur yang guna hari-hari','Ada kemasan matte dan gloss'],
  det:[['Pintu','HPL / Formika atas Blockboard'],['Kemasan','Matte, gloss, corak kayu, solid'],['Penjagaan','Lap biasa, tahan sabun pencuci dapur']],
  fit:'Dapur yang selalu masak berat, nak tahan lama dengan harga munasabah.',warn:'Bukan pilihan untuk kawasan banjir.'},
 hdf:{n:'Shaker HDF',sub:'Pintu bingkai Shaker, HDF bercat',rupa:'shkpaint',col:'paint',shk:1,r:[1,3,3,3],
  plus:['Rupa bingkai Shaker yang nampak mewah','Boleh cat ikut warna pilihan','Banyak pilihan profil bingkai','Permukaan rata, kemasan cat cantik'],
  det:[['Pintu','HDF profil Shaker'],['Kemasan','Cat ikut kod warna'],['Penjagaan','Lap kain lembap, elak gosok kasar']],
  fit:'Nak gaya klasik, farmhouse atau arch dengan warna sendiri. Rumah tak kena banjir.',warn:'Tak sesuai kalau air banjir masuk rumah.'},
 ply:{n:'Shaker Ply',sub:'Blockboard + Plywood Nyatoh',rupa:'shk',col:'wood',shk:1,r:[2,5,3,2],
  plus:['Struktur kukuh untuk pintu Shaker','Plywood Nyatoh, rasa kayu sebenar','Pintu tak mudah melengkung','Boleh cat atau kemasan kayu'],
  det:[['Pintu','Blockboard + Plywood Nyatoh, profil Shaker'],['Kemasan','Cat atau kemasan kayu'],['Penjagaan','Lap kain lembap, elak air bertakung']],
  fit:'Nak Shaker yang tahan lama dan rasa kayu.',warn:'Bukan pilihan untuk kawasan banjir.'},
 nya:{n:'Nyatoh Solid',sub:'Kayu solid Nyatoh',rupa:'shk',col:'wood',shk:1,r:[2,5,3,1],
  plus:['Kayu solid sebenar, urat kayu asli','Paling kukuh dan berat, rasa premium','Boleh stain atau cat ikut warna','Boleh dibaiki dan diampelas semula bila calar'],
  det:[['Pintu','Kayu solid Nyatoh'],['Kemasan','Stain kayu, lacquer atau cat'],['Penjagaan','Lap kering, elak air dan cahaya matahari terus']],
  fit:'Customer yang nak kayu solid sebenar dan kemasan paling premium.',warn:'Kayu solid boleh kembang kalau kena air banjir.'},
 gls:{n:'Kaca 3G',sub:'Pintu kaca, frame aluminium',rupa:'glass',col:'glass',r:[4,4,3,3],
  plus:['Kaca tempered, lebih kuat dari kaca biasa','Handle J bersepadu, tiada tombol menonjol','Frame aluminium tak reput dan tak meleding','Kaca senang lap, tak serap kotoran'],
  det:[['Pintu','Kaca dengan frame aluminium'],['Siri','3G'],['Penjagaan','Lap dengan pencuci kaca']],
  fit:'Nak nampak moden, kabinet atas atau ruang display.',warn:'Pintu kaca tahan lembap, tapi untuk banjir badan juga perlu aluminium.'},
 g4:{n:'Kaca 4G',sub:'Kaca penuh, sub-frame aluminium tersembunyi',rupa:'glass',col:'glass',r:[4,4,4,2],
  plus:['Kaca penuh sampai tepi, tiada frame di depan','Kaca rata (flat), rupa moden','Handle J / finger pull bersepadu di atas','Kaca senang lap, tak serap kotoran'],
  det:[['Pintu','Kaca penuh atas sub-frame aluminium'],['Siri','4G'],['Penjagaan','Lap dengan pencuci kaca']],
  fit:'Nak rupa kaca penuh yang paling bersih dan moden.',warn:'Pintu kaca tahan lembap, tapi untuk banjir badan juga perlu aluminium.'},
 g5:{n:'Kaca 5G',sub:'Kaca dengan frame aluminium halus di tepi',rupa:'glass',col:'glass',r:[4,4,4,2],
  plus:['Frame aluminium halus di tepi kaca','Tepi kaca bevel sikit, nampak lebih kemas','Kaca tempered, lebih kuat dari kaca biasa','Kaca senang lap, tak serap kotoran'],
  det:[['Pintu','Kaca bevel dengan frame tepi aluminium'],['Siri','5G'],['Penjagaan','Lap dengan pencuci kaca']],
  fit:'Nak kaca moden dengan tepi yang nampak kemas.',warn:'Pintu kaca tahan lembap, tapi untuk banjir badan juga perlu aluminium.'},
 hca:{n:'Honeycomb Aluminium',sub:'Panel aluminium teras honeycomb',rupa:'alu',col:'alu',banjir:1,body:'Aluminium',r:[5,5,3,2],
  plus:['Kalis air, sesuai kawasan banjir dan dapur basah','Teras honeycomb: ringan tapi keras, pintu tak meleding','Tak reput dan tak dimakan anai-anai','Kemasan matte atau woodgrain'],
  det:[['Pintu','Panel aluminium teras honeycomb'],['Kemasan','Matte, woodgrain'],['Penjagaan','Lap atau bilas, cepat kering']],
  fit:'Rumah kawasan banjir, dapur basah, atau nak pintu rata moden yang paling tahan air.',warn:''},
 sal:{n:'Shaker Aluminium',sub:'Pintu aluminium profil Shaker',rupa:'alushk',col:'alu',banjir:1,body:'Aluminium',r:[5,5,3,1],
  plus:['Rupa Shaker klasik tapi kalis air','Sesuai kawasan banjir','Tak reput dan tak dimakan anai-anai','Kemasan matte warna solid'],
  det:[['Pintu','Aluminium profil Shaker'],['Kemasan','Matte warna solid'],['Penjagaan','Lap atau bilas, cepat kering']],
  fit:'Nak gaya Shaker atau farmhouse di kawasan banjir.',warn:''}
};

/* ===== WARNA (tambah atau buang ikut stok) ===== w:1 = corak kayu */
const WARNA={
 lam:[{n:'Putih',c:'#f2f0ec'},{n:'Greige',c:'#cfc6b8'},{n:'Kelabu',c:'#8c8f93'},{n:'Charcoal',c:'#3a3b3d'},{n:'Navy',c:'#2f3d5c'},{n:'Sage',c:'#9fb39a'},{n:'Oak',c:'#c8a27a',w:1},{n:'Walnut',c:'#7a553a',w:1}],
 paint:[{n:'Putih',c:'#f1eee8'},{n:'Krim',c:'#ece3d6'},{n:'Sage',c:'#9fb39a'},{n:'Navy',c:'#2f3d5c'},{n:'Hijau tua',c:'#2f4a3c'},{n:'Kelabu',c:'#8c8f93'},{n:'Hitam',c:'#2b2b2b'}],
 wood:[{n:'Natural',c:'#c49a6c',w:1},{n:'Teak',c:'#9a6a3f',w:1},{n:'Walnut',c:'#6b4a33',w:1},{n:'Cat putih',c:'#f1eee8'},{n:'Cat sage',c:'#9fb39a'}],
 alu:[{n:'Putih matte',c:'#e9eaeb'},{n:'Kelabu',c:'#a7abaf'},{n:'Hitam matte',c:'#2b2b2b'},{n:'Woodgrain oak',c:'#c8a27a',w:1},{n:'Woodgrain walnut',c:'#7a553a',w:1}],
 glass:[{n:'Kaca jernih',c:'#dfe8ea'},{n:'Tinted kelabu',c:'#5d6266'},{n:'Frosted',c:'#e8ecee'}]
};

/* ===== HANDLE (tambah sebanyak mana pun) =====
   k: hl = handleless/J-profile, bar = batang, knob = tombol, edge = edge pull. c = warna */
const HANDLE=[
 {id:'jprofile',n:'Handleless / J-profile',t:'Alur aluminium, tanpa pemegang',k:'hl'},
 {id:'bar-hitam',n:'Bar handle hitam',t:'Batang hitam matte',k:'bar',c:'#1e1e1e'},
 {id:'bar-gold',n:'Bar handle gold',t:'Batang emas',k:'bar',c:'#c9a54a'},
 {id:'bar-chrome',n:'Bar handle chrome',t:'Batang chrome',k:'bar',c:'#9aa0a6'},
 {id:'knob-hitam',n:'Knob hitam',t:'Tombol bulat hitam',k:'knob',c:'#1e1e1e'},
 {id:'knob-gold',n:'Knob gold',t:'Tombol bulat emas',k:'knob',c:'#c9a54a'},
 {id:'edge',n:'Edge pull',t:'Pemegang nipis di bucu atas',k:'edge',c:'#3a3530'}
];

/* ===== ITEM TAMBAHAN ===== for: kategori yang boleh pilih item ni. note:1 = ada ruang nota */
const ADDON=[
 {id:'tabletop',n:'Tabletop konkrit + mozek / jubin',for:['dapur']},
 {id:'led',n:'Lampu LED',for:['dapur','almari','tv']},
 {id:'sinki',n:'Sinki, paip, hob dan hood',for:['dapur']},
 {id:'aksesori',n:'Aksesori dalam (rak tarik, tong sampah, laci sudu)',for:['dapur','almari']},
 {id:'lain',n:'Aksesori lain (ikut buku katalog)',for:['dapur','almari','tv'],note:1}
];

/* ===== SYARIKAT (untuk brochure) — tukar alamat penuh di sini ===== */
const COMPANY={nama:'MYR Furniture',alamat:'Showroom Lundang, Kota Bharu, Kelantan',kilang:'Kilang: Wakaf Bharu, Kg Delima',tel:'',vr:'https://timbereality.my/vr/myrfurniture_factory/'};

/* ===== SAMBUNGAN =====
   api: URL Web App Google Apps Script (lihat PASANG-GOOGLE.md). Kosong = mod tanpa sambungan. */
const CONFIG={api:'https://script.google.com/macros/s/AKfycbzy4Wqx2jaawhEsGiaXoC4da3j1f1KgWr4kEE3kQMD6n9AQaHWQE4rjGZzuMKVUV3ikhg/exec'};

const PR={
 klasik:{n:'Klasik',t:'Bingkai sederhana, sesuai semua gaya',sec:'M2 5H17V10H53V5H68V16H2Z'},
 nipis:{n:'Skinny / nipis',t:'Bingkai halus, trend moden 2026',sec:'M2 5H9V9H61V5H68V16H2Z'},
 double:{n:'Double Shaker',t:'Dua lapis bingkai, nampak mewah',sec:'M2 5H13V8H21V11H49V8H57V5H68V16H2Z'},
 bevel:{n:'Bevel / panel timbul',t:'Panel bersudut, gaya klasik Inggeris',sec:'M2 5H14L24 10V8H46V10L56 5H68V16H2Z'},
 arch:{n:'Panel arch',t:'Lengkung atas, padan gaya arch',sec:'M2 5H17V10H53V5H68V16H2Z'},
 bead:{n:'V-groove / beadboard',t:'Alur menegak, rasa farmhouse',sec:'M2 5H14V9'+[0,1,2,3,4,5,6,7,8].map(i=>`H${17+i*4}V11H${19+i*4}V9`).join('')+'H56V5H68V16H2Z'}
};
const RL=['Tahan air','Tahan lasak','Pilihan corak','Harga jimat'];
const OAK='#c8a27a',WAL='#7a553a',WH='#f2f0ec',GRG='#cfc6b8',SAGE='#9fb39a',NAVY='#2f3d5c',BEI='#e7ddd0',CRM='#efe9df',CHR='#3a3b3d';
const S={
 dapur:{n:'Kabinet dapur',k:'Dapur',s:[
  {id:'minimalis',n:'Minimalis',tag:'Paling laku',t:'Pintu rata tanpa pemegang, garis bersih, senang lap.',m:['mel','hpl','gls','hca'],ex:[
   {n:'Putih lurus',t:'Satu deretan, kabinet atas penuh',l:'str',c:WH,hl:1},
   {n:'Greige bentuk L + tall unit',t:'L-shape dengan oven built-in',l:'tall',c:GRG,hl:1,oven:1,Lw:1},
   {n:'Island kelabu',t:'Tanpa kabinet atas, island dengan lampu',l:'isl',c:'#8c8f93',hl:1,up:'none',pend:1,ic:'#8c8f93'}]},
  {id:'japandi',n:'Japandi',tag:'Trend 2026',t:'Kayu oak cerah dengan putih hangat. Tenang dan ringkas.',m:['mel','hpl','ply','nya','hca'],ex:[
   {n:'Oak lurus + tall unit',t:'Oak bawah, putih atas, oven built-in',l:'tall',c:OAK,w:1,c2:CRM,oven:1,p:'#e3d5c2'},
   {n:'L-shape rak kayu',t:'Putih hangat dengan rak oak terbuka',l:'L',c:CRM,up:'mix'},
   {n:'Island slat + lampu',t:'Island berslat, tingkap ganti kabinet atas',l:'isl',c:OAK,w:1,up:'none',win:1,pend:1,ic:OAK,iw:1,slat:1,p:'#e3d5c2'}]},
  {id:'farmhouse',n:'Modern farmhouse',tag:'Popular',t:'Shaker, rak kayu terbuka dan hood cerobong.',m:['hdf','ply','nya','sal'],prof:'nipis',ex:[
   {n:'Putih + hood cerobong',t:'Rak kayu terbuka dan sinki apron',l:'str',c:'#f1eee8',up:'open',hood:1,h:'#222',apron:1},
   {n:'Sage bentuk L',t:'Sage dengan pemegang emas',l:'L',c:SAGE,up:'mix',h:'#c9a54a'},
   {n:'Island navy',t:'Island navy, kabinet keliling putih, lampu',l:'isl',c:'#f1eee8',ic:NAVY,h:'#c9a54a',pend:1,prof:'bead'}]},
  {id:'arch',n:'Arch',tag:'Trend baru',t:'Lengkung arch lembutkan dapur yang semuanya kotak.',m:['hdf','ply','nya','mel'],prof:'arch',ex:[
   {n:'Tall unit niche arch',t:'Niche arch untuk mesin kopi',l:'tall',c:BEI,ta:1},
   {n:'Kabinet atas kaca arch',t:'Dua pintu kaca arch jadi tumpuan',l:'str',c:CRM,ag:1},
   {n:'Hood arch + rak',t:'Hood lengkung di tengah, rak kiri kanan',l:'str',c:'#d8cbb8',up:'mix',hood:2}]},
  {id:'duatona',n:'Dua tona',tag:'Trend 2026',t:'Bawah gelap, atas cerah. Dapur nampak tinggi dan luas.',m:['mel','hpl','hdf','hca'],ex:[
   {n:'Navy + putih L',t:'Gabungan klasik yang selamat',l:'L',c:NAVY,c2:WH},
   {n:'Hijau tua + oak',t:'Hijau tua bawah, oak atas',l:'str',c:'#2f4a3c',c2:OAK,w2:1},
   {n:'Walnut + island charcoal',t:'Walnut keliling, island charcoal',l:'isl',c:WAL,w:1,c2:WAL,w2:1,ic:CHR,pend:1,p:'#cdbba6'}]},
  {id:'aluminium',n:'Aluminium',tag:'Kalis air',t:'Badan dan pintu aluminium, tak reput, tahan anai-anai.',m:['hca','sal','gls'],ex:[
   {n:'Woodgrain walnut lurus',t:'Nampak macam kayu, aluminium penuh',l:'str',c:'#8a6446',w:1,hl:1},
   {n:'Dapur basah L',t:'Matte cerah untuk dapur belakang',l:'L',c:'#e1e4e7',hl:1},
   {n:'Tall unit + atas kaca',t:'Tall unit pantry, kabinet atas kaca',l:'tall',c:'#d9dcdf',po:1,hl:1}]},
  {id:'tall',n:'Tall unit',tag:'Trend 2026',t:'Kabinet sampai siling untuk peti sejuk, oven dan barang kering.',m:['mel','hpl','hdf','hca'],ex:[
   {n:'Tall unit oven',t:'Oven paras mata, stor atas bawah',l:'tall',c:'#b6a48f',w:1,oven:1,p:'#d8cbb8'},
   {n:'Pantry pintu terbuka',t:'Rak dalam untuk mi, tin, biskut',l:'tall',c:WH,po:1,hl:1},
   {n:'Dua tiang + peti sejuk',t:'Oven, pantry dan ruang peti sejuk',l:'tall',c:GRG,tw:1,oven:1,fr:1,hl:1}]}]},
 almari:{n:'Wardrobe',k:'Wardrobe',s:[
  {id:'minimalis',n:'Minimalis',tag:'Paling laku',t:'Pintu rata sampai siling, tanpa pemegang.',m:['mel','hpl','hca'],ex:[
   {n:'Putih 4 pintu',t:'Simpanan penuh bilik utama',l:'hng',c:WH,hl:1},
   {n:'Greige + laci bawah',t:'3 pintu dengan 2 baris laci',l:'hng',c:GRG,hl:1,nd:3,dr:1},
   {n:'Charcoal dinding penuh',t:'6 pintu dari dinding ke dinding',l:'hng',c:CHR,hl:1,nd:6,full:1}]},
  {id:'sliding',n:'Sliding',tag:'Jimat ruang',t:'Pintu gelongsor, tak perlu ruang buka pintu.',m:['mel','hpl','gls','hca'],ex:[
   {n:'Satu panel cermin',t:'Cermin penuh badan',l:'sld',c:'#e9e4dc',mir:1},
   {n:'Sliding oak',t:'Tona kayu yang tenang',l:'sld',c:OAK,w:1,p:'#e3d5c2'},
   {n:'Sliding 3 panel',t:'Lebar penuh dengan panel tengah gelap',l:'sld',c:WH,c2:CHR,three:1}]},
  {id:'japandi',n:'Japandi',tag:'Trend 2026',t:'Kayu oak cerah dengan rak terbuka sedikit.',m:['mel','hpl','ply','nya'],ex:[
   {n:'Oak 4 pintu',t:'Ringkas dan hangat',l:'hng',c:OAK,w:1,p:'#e3d5c2'},
   {n:'Walk-in terbuka',t:'Rak terbuka dan rod gantung',l:'walk',c:OAK,w:1,p:'#e3d5c2'},
   {n:'Oak + meja solek',t:'Almari dan meja solek satu set',l:'dress',c:OAK,w:1,p:'#e3d5c2'}]},
  {id:'shaker',n:'Shaker',tag:'Popular',t:'Bingkai Shaker dengan pemegang hitam atau emas.',m:['hdf','ply','nya','sal'],prof:'klasik',ex:[
   {n:'Shaker putih',t:'Bersih dan klasik',l:'hng',c:'#f1eee8',h:'#222'},
   {n:'Shaker sage + laci',t:'Sage dengan laci bawah',l:'hng',c:SAGE,h:'#c9a54a',nd:3,dr:1},
   {n:'Shaker + meja solek',t:'Set bilik pengantin',l:'dress',c:'#ece3d6',h:'#c9a54a'}]},
  {id:'arch',n:'Arch',tag:'Trend baru',t:'Niche arch untuk beg dan hiasan, atau cermin arch.',m:['hdf','ply','nya','mel'],prof:'arch',ex:[
   {n:'Niche arch tengah',t:'Ruang terbuka arch dengan lampu',l:'hng',c:BEI,an:1},
   {n:'Pintu panel arch',t:'Setiap pintu ada bingkai arch',l:'hng',c:'#d8cbb8'},
   {n:'Meja solek cermin arch',t:'Cermin arch dengan almari sebelah',l:'dress',c:'#efe7dc',am:1}]}]},
 tv:{n:'Kabinet TV',k:'TV',s:[
  {id:'floating',n:'Floating',tag:'Paling laku',t:'Kabinet terapung, lantai nampak luas, robot vacuum boleh masuk.',m:['mel','hpl','hca'],ex:[
   {n:'Putih terapung',t:'Ringkas untuk ruang tamu kecil',l:'flt',c:WH,hl:1},
   {n:'Oak + LED bawah',t:'Lampu LED bawah kabinet',l:'flt',c:OAK,w:1,led:1,hl:1,p:'#e3d5c2'},
   {n:'Charcoal + rak dinding',t:'Rak terapung atas kabinet',l:'flt',c:CHR,hl:1,sh:1}]},
  {id:'feature',n:'Feature wall',tag:'Trend 2026',t:'Panel penuh dinding dengan LED tersembunyi.',m:['mel','hpl'],ex:[
   {n:'Marble + LED',t:'Panel corak marble',l:'wall',c:WH,mb:1,led:1,hl:1},
   {n:'Walnut penuh',t:'Panel walnut dengan lampu tepi',l:'wall',c:WAL,w:1,led:1,hl:1,p:'#cdbba6'},
   {n:'Hitam + kabinet oak',t:'Panel gelap, kabinet oak',l:'wall',c:OAK,w:1,wc:'#2c2b2a',led:1,p:'#e3d5c2'}]},
  {id:'fluted',n:'Fluted / slat',tag:'Trend 2026',t:'Alur menegak, nampak macam hotel.',m:['mel','hpl','ply','nya'],ex:[
   {n:'Slat oak',t:'Slat kayu cerah belakang TV',l:'slat',c:'#b88b5e',hl:1},
   {n:'Slat walnut + LED',t:'Lebih mewah dan hangat',l:'slat',c:'#6b4a33',led:1,hl:1},
   {n:'Pintu fluted rendah',t:'Alur pada pintu, dinding kosong',l:'low',c:BEI,flu:1}]},
  {id:'arch',n:'Arch display',tag:'Trend baru',t:'Display arch kiri kanan, atau arch besar belakang TV.',m:['gls','hdf','nya','mel'],prof:'arch',ex:[
   {n:'Display kaca arch',t:'Kiri kanan kaca arch',l:'disp',c:'#e9e2d6',ar:1},
   {n:'Rak buku arch',t:'Rak terbuka berbentuk arch',l:'book',c:BEI,ar:1},
   {n:'Arch besar belakang TV',t:'Dinding arch jadi bingkai TV',l:'tvarch',c:'#d8cbb8',wc:'#efe7dc',hl:1}]},
  {id:'klasik',n:'Klasik Shaker',tag:'Popular',t:'Shaker dengan rak buku untuk ruang keluarga.',m:['hdf','ply','nya'],prof:'klasik',ex:[
   {n:'Shaker krim',t:'Kabinet TV klasik yang tenang',l:'flt',c:'#ece3d6',h:'#c9a54a'},
   {n:'Shaker + rak buku',t:'Rak kiri kanan untuk buku',l:'book',c:'#ece3d6',h:'#c9a54a'},
   {n:'Shaker sage rendah',t:'Console panjang dengan kaki',l:'low',c:SAGE,h:'#c9a54a'}]}]}
};

window.MYR={M,PR,RL,S,WARNA,HANDLE,ADDON,COMPANY,CONFIG};
})();
