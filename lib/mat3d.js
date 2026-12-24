/* Model 3D tab Material. Setiap model dibina ikut gambar anatomi MYR (pelan asal).
   Guna three.js (lib/three.min.js). Bahagian = indeks lapisan dalam material.js.
   API: MYR3D.mount(el) / show(key, profil) / tick(t, open, hi) / anchors() / size() */
(()=>{
if(!window.THREE)return;
const T=THREE;
let R,scene,cam,root,cur=null,host=null,W=1,H=1,parts=[],meshes=[],anch=[],fitR=1,shiftX=.18;

/* ---------- tekstur (dilukis dengan canvas) ---------- */
const TX={};
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
const rnd=(a=0,b=1)=>a+Math.random()*(b-a);
function wood(base,dark,key,vert){return TX[key]||(TX[key]=cv(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let i=0;i<70;i++){g.strokeStyle=dark;g.globalAlpha=rnd(.05,.22);g.lineWidth=rnd(.5,2.2);g.beginPath();let y=rnd(0,h);g.moveTo(0,y);for(let x=0;x<=w;x+=16){y+=rnd(-1.6,1.6);g.lineTo(x,y)}g.stroke()}
 g.globalAlpha=1;if(vert){const d=g.getImageData(0,0,w,h);g.save();g.translate(w/2,h/2);g.rotate(Math.PI/2);g.translate(-w/2,-h/2);const c2=document.createElement('canvas');c2.width=w;c2.height=h;c2.getContext('2d').putImageData(d,0,0);g.clearRect(0,0,w,h);g.drawImage(c2,0,0);g.restore()}}))}
function chip(){return TX.chip||(TX.chip=cv(256,256,(g,w,h)=>{g.fillStyle='#c9a876';g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.fillStyle=['#a7834f','#e2c79c','#8e6a3c','#d4b07e'][i%4];g.globalAlpha=rnd(.5,.9);g.save();g.translate(rnd(0,w),rnd(0,h));g.rotate(rnd(0,3.2));g.fillRect(0,0,rnd(3,12),rnd(1,3));g.restore()}
 for(let i=0;i<160;i++){g.fillStyle=['#5e9c5a','#7fbf6e','#3f7d44'][i%3];g.globalAlpha=rnd(.6,1);g.beginPath();g.ellipse(rnd(0,w),rnd(0,h),rnd(1.5,4.5),rnd(1,3),rnd(0,3),0,7);g.fill()}g.globalAlpha=1}))}
function endGrain(){return TX.eg||(TX.eg=cv(128,128,(g,w,h)=>{g.fillStyle='#e3c08e';g.fillRect(0,0,w,h);g.strokeStyle='#b98b55';for(let r=6;r<120;r+=rnd(5,9)){g.globalAlpha=rnd(.35,.7);g.lineWidth=rnd(.8,1.8);g.beginPath();g.arc(rnd(-10,20),h+rnd(0,20),r,0,7);g.stroke()}g.globalAlpha=1;g.strokeStyle='#9c7446';g.lineWidth=2;g.strokeRect(1,1,w-2,h-2)}))}
function mdf(){return TX.mdf||(TX.mdf=cv(128,128,(g,w,h)=>{g.fillStyle='#b88a5c';g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){g.fillStyle=Math.random()<.5?'#a37548':'#c99d6f';g.globalAlpha=.5;g.fillRect(rnd(0,w),rnd(0,h),1.2,1.2)}g.globalAlpha=1}))}
function hmrT(){return TX.hmr||(TX.hmr=cv(128,128,(g,w,h)=>{g.fillStyle='#8fb592';g.fillRect(0,0,w,h);for(let i=0;i<1800;i++){g.fillStyle=Math.random()<.5?'#79a07c':'#a6c9a8';g.globalAlpha=.5;g.fillRect(rnd(0,w),rnd(0,h),1+Math.random(),1)}g.globalAlpha=1}))}
function hdfT(){return TX.hdf||(TX.hdf=cv(128,128,(g,w,h)=>{g.fillStyle='#8a6440';g.fillRect(0,0,w,h);for(let i=0;i<1600;i++){g.fillStyle=Math.random()<.5?'#6f4e2f':'#9c7550';g.globalAlpha=.55;g.fillRect(rnd(0,w),rnd(0,h),1,1)}g.globalAlpha=1}))}
function plyEdge(){return TX.ply||(TX.ply=cv(64,64,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#c8925e':'#e0b27e';g.fillRect(0,i*8,w,8)}}))}
function hexT(){return TX.hex||(TX.hex=cv(256,256,(g,w,h)=>{g.fillStyle='#9ea4aa';g.fillRect(0,0,w,h);g.strokeStyle='#e4e7ea';g.lineWidth=3;const r=16,dx=r*1.732;for(let y=-1;y<10;y++)for(let x=-1;x<10;x++){const cx=x*dx+(y%2?dx/2:0),cy=y*r*1.5;g.beginPath();for(let k=0;k<6;k++){const a=Math.PI/3*k+Math.PI/6;g.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}g.closePath();g.stroke()}}))}

/* ---------- bahan ---------- */
const M=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:0},o));
const ML=(c,o={})=>M(new T.Color(c).convertSRGBToLinear(),o);/* warna tepat (model baru) */
const tex=(t,rx=1,ry=1)=>{const c=t.clone();c.needsUpdate=true;c.repeat.set(rx,ry);return c};
const PAINT_W='#f1eee7',ALU='#c7ccd2';

/* ---------- pembina ---------- */
let L=0,FIN=0; /* lapisan semasa; FIN=1: mesh kemasan (warna boleh ditukar) */
function mesh(geo,mat,x=0,y=0,z=0,par){const m=new T.Mesh(geo,Array.isArray(mat)?mat.map(a=>a.clone()):mat.clone());m.position.set(x,y,z);m.userData.L=L;m.userData.fin=FIN;(par||grp).add(m);return m}
const box=(w,h,d,mat,x,y,z,par)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z,par);
let grp; /* kumpulan bahagian semasa */
function part(out,home=[0,0,0]){grp=new T.Group();grp.position.set(...home);grp.userData.home=new T.Vector3(...home);grp.userData.out=new T.Vector3(...out);root.add(grp);parts.push(grp);return grp}
function anchor(i,obj,p){anch[i]={o:obj,p:new T.Vector3(...p)}}
/* kotak dengan tekstur berbeza di atas dan sisi */
function slab(w,h,d,top,side,x,y,z){const ms=[side,side,top,top,side,side];return mesh(new T.BoxGeometry(w,h,d),ms,x,y,z)}
function extrude(shape,depth,mat,opt={}){return new T.ExtrudeGeometry(shape,Object.assign({depth,bevelEnabled:false,curveSegments:24},opt))}

/* ---------- papan rata (MFC, HPL, honeycomb): disusun menegak, pecah ke atas ---------- */
const BW=1,BD=.78;
function edgeStrips(th,cF,cB,gap){const s=.014,m=c=>M(c,{roughness:.45});
 part([0,0,gap]);const a=box(BW,th,s,m(cF),0,0,BD/2+s/2);
 part([0,0,-gap]);box(BW,th,s,m(cB),0,0,-BD/2-s/2);
 part([-gap,0,0]);box(s,th,BD,m(cB),-BW/2-s/2,0,0);
 part([gap,0,0]);box(s,th,BD,m(cF),BW/2+s/2,0,0);return a}
function buildMel(){
 L=0;part([0,.62,0]);const ov=box(BW,.012,BD,ML('#eef6ff',{transparent:true,opacity:.16,roughness:.06,depthWrite:false}),0,.105,0);anchor(0,ov,[-.25,.006,.05]);
 L=1;part([0,.38,0]);FIN=1;const pp=box(BW,.012,BD,M('#fbfbf9',{roughness:.5}),0,.09,0);FIN=0;anchor(1,pp,[.15,.006,-.1]);
 L=2;part([0,0,0]);const core=slab(BW,.15,BD,M('#fff',{map:tex(chip(),2,2)}),M('#fff',{map:tex(chip(),3,.6)}),0,0,0);anchor(2,core,[-.2,.075,.25]);
 L=3;part([0,-.32,0]);const bl=box(BW,.012,BD,M('#f4f4f2'),0,-.085,0);anchor(3,bl,[.1,-.006,.3]);
 L=4;FIN=1;const es=edgeStrips(.15,'#f6f6f4','#f6f6f4',.26);FIN=0;anchor(4,es,[.3,.03,.007]);
 cam.userData.view='board'}
function buildHpl(){
 /* ikut anatomi HPL Blockboard: HPL atas · gam · teras blok kayu solid · HPL pengimbang · tepi ABS */
 const pine=()=>ML('#ffffff',{roughness:.62,map:tex(wood('#e9c58f','#b8864d','lum'+(Math.random()*3|0)),1,1)}),eg=()=>ML('#ffffff',{roughness:.7,map:tex(endGrain(),1,1)});
 L=0;part([0,.75,0]);FIN=1;const a=box(BW,.012,BD,ML('#f7f6f2',{roughness:.5}),0,.077,0);FIN=0;anchor(0,a,[.2,.006,-.15]);
 L=1;part([0,.42,0]);const g=box(BW,.006,BD,ML('#f0c97a',{transparent:true,opacity:.55,roughness:.3}),0,.068,0);anchor(1,g,[.35,.003,-.2]);
 L=2;part([0,0,0]);const n=7,sw=BW/n;let core;
 for(let i=0;i<n;i++){const s=pine(),e=eg();core=mesh(new T.BoxGeometry(sw-.006,.13,BD),[s,s,s,s,e,e],-BW/2+sw*(i+.5),0,0)}
 /* garis gam nipis di antara jalur kayu */
 for(let i=1;i<n;i++)box(.006,.128,BD-.002,ML('#9b7444',{roughness:.8}),-BW/2+sw*i,0,0);
 anchor(2,core,[-.02,.02,.39]);
 L=3;part([0,-.42,0]);const b=box(BW,.012,BD,ML('#ecebe7',{roughness:.6}),0,-.071,0);anchor(3,b,[.1,-.006,.35]);
 L=4;FIN=1;part([0,0,.3]);const t1=box(BW,.13,.012,ML('#f7f6f2',{roughness:.45}),0,0,BD/2+.006);anchor(4,t1,[.35,0,.006]);
 part([0,0,-.3]);box(BW,.13,.012,ML('#f7f6f2',{roughness:.45}),0,0,-BD/2-.006);
 part([-.3,0,0]);box(.012,.13,BD,ML('#f7f6f2',{roughness:.45}),-BW/2-.006,0,0);
 part([.3,0,0]);box(.012,.13,BD,ML('#f7f6f2',{roughness:.45}),BW/2+.006,0,0);FIN=0;
 cam.userData.view='board'}
function buildHca(){
 L=0;part([0,.5,0]);FIN=1;const a=box(BW,.01,BD,M('#fff',{roughness:.55,map:tex(wood('#7a6450','#4f3f31','alw'),2,2)}),0,.1,0);FIN=0;anchor(0,a,[.2,.005,-.1]);
 L=1;part([0,.3,0]);const b=box(BW,.012,BD,M(ALU,{metalness:.7,roughness:.35}),0,.085,0);anchor(1,b,[-.3,.006,.2]);
 L=2;part([0,0,0]);const c=slab(BW,.15,BD,M('#fff',{map:tex(hexT(),2,2),metalness:.3,roughness:.5}),M('#aab0b6',{metalness:.5,roughness:.4}),0,0,0);anchor(2,c,[0,.075,.2]);
 L=3;part([0,-.3,0]);const d=box(BW,.012,BD,M(ALU,{metalness:.7,roughness:.35}),0,-.085,0);anchor(3,d,[.2,-.006,.3]);
 cam.userData.view='board'}

/* ---------- pintu tegak: lebar 0.6, tinggi 0.8, pecah ke depan/belakang ---------- */
const DW=.6,DH=.8;
/* pecah serong macam gambar: depan ke kiri-bawah, belakang ke kanan-atas */
const D=v=>[-v*.95,-v*.1,v*.5];
function frameBars(w,h,b,t,mat,z,par){/* bingkai 4 batang */const g=[];g.push(box(w,b,t,mat,0,h/2-b/2,z,par));g.push(box(w,b,t,mat,0,-h/2+b/2,z,par));g.push(box(b,h-2*b,t,mat,-w/2+b/2,0,z,par));g.push(box(b,h-2*b,t,mat,w/2-b/2,0,z,par));return g}
/* profil aluminium: J (pemegang), saluran U (tiang/rail) */
function jShape(){const s=new T.Shape();[[0,0],[.04,0],[.04,.034],[.022,.034],[.022,.026],[.032,.026],[.032,.007],[0,.007]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));return s}
function uShape(w=.03,h=.028,t=.005){const s=new T.Shape();[[0,0],[w,0],[w,h],[w-t,h],[w-t,t],[t,t],[t,h],[0,h]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));return s}
function profileX(shape,len,mat,x,y,z){/* panjang ikut X */const g=extrude(shape,len);g.translate(0,0,-len/2);const m=mesh(g,mat,x,y,z);m.rotation.y=Math.PI/2;return m}
function profileY(shape,len,mat,x,y,z,flip){const g=extrude(shape,len);g.translate(0,0,-len/2);const m=mesh(g,mat,x,y,z);m.rotation.x=-Math.PI/2;if(flip)m.rotation.z=Math.PI;return m}
function lBracket(x,y,z,rz){const g=new T.Group();g.position.set(x,y,z);g.rotation.z=rz;grp.add(g);const mat=M('#2b2d31',{roughness:.5,metalness:.3});box(.05,.014,.012,mat,.018,0,0,g);box(.014,.05,.012,mat,0,.018,0,g);
 const hm=M('#9aa0a6',{metalness:.6,roughness:.3});mesh(new T.CylinderGeometry(.004,.004,.014,12),hm,.03,0,0,g).rotation.x=Math.PI/2;mesh(new T.CylinderGeometry(.004,.004,.014,12),hm,0,.03,0,g).rotation.x=Math.PI/2;return g}
function hinge(y,par){const g=new T.Group();g.position.set(DW/2-.07,y,0);par.add(g);const st=M('#c9ced4',{metalness:.75,roughness:.3});
 const cup=mesh(new T.CylinderGeometry(.03,.03,.014,28),st,0,0,.007,g);cup.rotation.x=Math.PI/2;
 box(.022,.03,.03,st,.045,0,.03,g);box(.08,.028,.012,st,.1,0,.05,g);box(.03,.06,.01,st,.15,0,.035,g);
 const sc=M('#7d838a',{metalness:.6});[[.15,.02],[.15,-.02]].forEach(p=>{const m=mesh(new T.CylinderGeometry(.004,.004,.04,10),sc,p[0],p[1],.06,g);m.rotation.x=Math.PI/2});return g}
function glassDoor(kind){
 const g3=kind==='3g',g4=kind==='4g',g5=kind==='5g';
 const gcol=g3?'#a6d63f':g4?'#b99ad9':'#cfd5d9';
 /* susunan dari depan (z+) ke belakang, pecah serong macam gambar */
 let i=0;
 if(!g5){L=0;part(D(.15),[0,DH/2+.02,.02]);const j=profileX(jShape(),DW,M(ALU,{metalness:.8,roughness:.28}),0,0,0);anchor(0,j,[.15,.03,0])}
 const iG=g5?0:1,iB=g5?1:2,iF=g5?2:3,iC=g5?3:4,iK=g5?4:5;
 /* kaca (+ bingkai luar nampak untuk 3G/5G) */
 L=iG;part(D(.62));const gl=g5?mesh(extrude((()=>{const s=new T.Shape();s.moveTo(-DW/2+.02,-DH/2+.02);s.lineTo(DW/2-.02,-DH/2+.02);s.lineTo(DW/2-.02,DH/2-.02);s.lineTo(-DW/2+.02,DH/2-.02);return s})(),.004,0,{bevelEnabled:true,bevelThickness:.004,bevelSize:.012,bevelSegments:2}),ML(gcol,{roughness:.3,metalness:0}),0,0,.01)
  :box(g3?DW-.05:DW,g3?DH-.05:DH,.008,ML(gcol,{roughness:.12,metalness:0}),0,0,.012);
 gl.userData.fin=1;anchor(iG,gl,[-.12,-.2,.01]);
 if(g3||g5){L=iF;const fm=M(ALU,{metalness:.8,roughness:.3});frameBars(DW,DH,g3?.028:.014,.03,fm,.01)}
 /* lapisan pelekat */
 L=iB;part(D(.38));if(g4){const sm=M('#d6dade',{metalness:.7,roughness:.3});frameBars(DW-.03,DH-.03,.012,.01,sm,0);anchor(iB,grp.children[1],[0,.0,.006])}
  else{const bm=M('#2a2b2e',{roughness:.7});frameBars(DW-.05,DH-.05,.016,.008,bm,0);anchor(iB,grp.children[1],[0,0,.004])}
 /* profil aluminium (tiang dan rail) */
 L=iF;const am=M(ALU,{metalness:.8,roughness:.3});
 part(D(.18));const sl=profileY(uShape(),DH-.06,am,-DW/2+.015,0,0);anchor(iF,sl,[.01,.12,0]);
 part(D(-.05));profileY(uShape(),DH-.06,am,DW/2-.015,0,0,true);
 part([D(.02)[0],D(.02)[1]+.14,D(.02)[2]]);profileX(uShape(),DW-.06,am,0,DH/2-.015,0);
 part([D(-.02)[0],D(-.02)[1]-.14,D(-.02)[2]]);profileX(uShape(),DW-.06,am,0,-DH/2+.015,0);
 /* siku L */
 L=iC;part(D(.06));const c1=lBracket(-DW/2+.03,DH/2-.03,0,-Math.PI/2);lBracket(DW/2-.03,DH/2-.03,0,Math.PI);lBracket(-DW/2+.03,-DH/2+.03,0,0);lBracket(DW/2-.03,-DH/2+.03,0,Math.PI/2);anchor(iC,grp.children[3],[0,0,.01]);
 /* panel belakang + engsel */
 L=iK;part(D(-.4));const bk=box(DW,DH,.014,M('#ecebe8',{roughness:.7}),0,0,-.02);anchor(iK,bk,[-.05,.25,-.007]);
 if(!g5){L=6;part(D(-.62));const hg=hinge(DH/2-.14,grp);hinge(-DH/2+.14,grp);anchor(6,hg.children[0],[0,0,.01])}
 cam.userData.view='door'}

/* ---------- pintu Nyatoh 5 keping (rail arch, panel timbul) ---------- */
function archShape(x0,x1,yb,ya,yt,inv){/* yb: hujung bawah, ya: puncak arch */const s=new T.Shape();
 if(!inv){s.moveTo(x0,yt);s.lineTo(x1,yt);s.lineTo(x1,yb);s.lineTo(x1-.03,yb);s.bezierCurveTo(x1-.06,ya,x0+.06,ya,x0+.03,yb);s.lineTo(x0,yb);s.lineTo(x0,yt)}
 else{s.moveTo(x0,yt);s.lineTo(x1,yt);s.lineTo(x1,yb);s.lineTo(x1-.03,yb);s.bezierCurveTo(x1-.06,ya,x0+.06,ya,x0+.03,yb);s.lineTo(x0,yb)}
 return s}
function panelShape(x0,x1,y0,yb,ya){const s=new T.Shape();s.moveTo(x0,y0);s.lineTo(x1,y0);s.lineTo(x1,yb);s.lineTo(x1-.03,yb);s.bezierCurveTo(x1-.06,ya,x0+.06,ya,x0+.03,yb);s.lineTo(x0,yb);s.lineTo(x0,y0);return s}
function buildNya(pk){const arc=pk!=='raised';
 const pw=M(PAINT_W,{roughness:.55}),wd=M('#fff',{map:tex(wood('#c98a58','#8f5a32','nya',true),1,2),roughness:.55}),t=.05,sw=.085,rx=DW/2-sw;
 /* 0 rail atas arch */
 L=0;part([0,.15,0]);const tr=mesh(extrude(archShape(-rx,rx,DH/2-.14,arc?DH/2-.075:DH/2-.14,DH/2),t),pw,0,0,-t/2);anchor(0,tr,[-.1,DH/2-.03,t]);
 L=5;const ten=M('#fff',{map:tex(wood('#c98a58','#8f5a32','nya2'),1,1)});box(.03,.07,.016,ten,-rx-.015,DH/2-.07,0);box(.03,.07,.016,ten,rx+.015,DH/2-.07,0);
 /* 1 panel tengah timbul (arch) */
 L=1;part([0,0,.07]);const py0=-DH/2+.11,pyb=DH/2-.16,pya=arc?DH/2-.09:DH/2-.16;
 mesh(extrude(panelShape(-rx-.01,rx+.01,py0,pyb,pya),.012),pw,0,0,-.006);
 const rf=mesh(extrude(panelShape(-rx+.045,rx-.045,py0+.045,pyb-.04,arc?pya-.04:pyb-.04),.008,0,{bevelEnabled:true,bevelThickness:.01,bevelSize:.03,bevelSegments:1}),pw,0,0,.004);anchor(1,rf,[-.05,-.05,.025]);
 /* 2 tiang kiri/kanan */
 L=2;part([-.17,0,0]);const ls=box(sw,DH,t,pw,-DW/2+sw/2,0,0);box(sw+.002,.26,t+.002,wd,-DW/2+sw/2,-.16,0);anchor(2,ls,[0,.12,t/2]);
 L=4;const gm=M('#9c8f80',{roughness:.8});box(.006,DH-.2,.014,gm,-DW/2+sw+.001,0,0);
 L=6;const mo=M(PAINT_W,{roughness:.45});const c1=mesh(new T.CylinderGeometry(.007,.007,DH-.2,12),mo,-DW/2+sw-.004,0,t/2-.004);anchor(6,c1,[0,-.25,0]);
 L=2;part([.17,0,0]);box(sw,DH,t,pw,DW/2-sw/2,0,0);box(sw+.002,.18,t+.002,wd,DW/2-sw/2,DH/2-.09,0);
 L=4;const g2=box(.006,DH-.2,.014,gm,DW/2-sw-.001,0,0);anchor(4,g2,[0,-.2,.007]);
 L=6;mesh(new T.CylinderGeometry(.007,.007,DH-.2,12),mo,DW/2-sw+.004,0,t/2-.004);
 /* 3 rail bawah */
 L=3;part([0,-.15,0]);const br=box(2*rx,.11,t,pw,0,-DH/2+.055,0);box(.16,.112,t+.002,wd,.08,-DH/2+.055,0);anchor(3,br,[-.08,0,t/2]);
 L=5;const tb=box(.03,.07,.016,ten,-rx-.015,-DH/2+.055,0);box(.03,.07,.016,ten,rx+.015,-DH/2+.055,0);anchor(5,tb,[-.01,0,.008]);
 root.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)&&!o.material.map&&o.material.color.getHexString()===new T.Color(PAINT_W).getHexString())o.userData.fin=1});
 cam.userData.view='door'}

/* ---------- muka pintu ikut profil (Shaker HDF / Ply / Shaker Aluminium) ---------- */
const PCOL={shaker:'#ece8dc',micro:'#cbc0b2',bead:'#bfc8ba',reeded:'#d0ad80',xpanel:'#ece8dc',raised:'#5b7189',arched:'#ece8dc',slab:'#e9e6df'};
function face(pk,mat,z,par){/* ciri profil di atas papan asas */const sw=pk==='micro'?.028:.085,rh=pk==='micro'?.028:.1,h=.016;
 if(pk==='slab')return;
 const fr=pk==='arched'?null:frameBars(DW,DH,sw,h,mat,z+h/2,par);
 if(pk==='arched'){box(sw,DH,h,mat,-DW/2+sw/2,0,z+h/2,par);box(sw,DH,h,mat,DW/2-sw/2,0,z+h/2,par);box(DW-2*sw,rh,h,mat,0,-DH/2+rh/2,z+h/2,par);
  mesh(extrude(archShape(-DW/2+sw,DW/2-sw,DH/2-.17,DH/2-.09,DH/2),h),mat,0,0,z,par)}
 const iw=DW-2*sw,ih=DH-2*rh;
 /* garis bayang di tepi dalam bingkai supaya bunga profil nampak */
 const sh=mat.clone();sh.color.multiplyScalar(.55);sh.userData.mul=.55;const lw=.006;
 if(pk!=='arched'){box(iw,lw,.002,sh,0,ih/2-lw/2,z+.001,par);box(iw,lw*.7,.002,sh,0,-ih/2+lw/2,z+.001,par);box(lw,ih,.002,sh,-iw/2+lw/2,0,z+.001,par);box(lw*.7,ih,.002,sh,iw/2-lw/2,0,z+.001,par)}
 else{box(lw,DH-rh-.17,.002,sh,-iw/2+lw/2,-.04,z+.001,par);box(iw,lw*.7,.002,sh,0,-ih/2+lw/2,z+.001,par)}
 if(pk==='bead'){const dk=mat.clone();dk.color.multiplyScalar(.75);dk.userData.mul=.75;for(let i=1;i<6;i++){const x=-iw/2+i*iw/6;box(.004,ih,.002,dk,x,0,z+.001,par);mesh(new T.CylinderGeometry(.004,.004,ih,10),mat,x+.007,0,z+.002,par)}}
 if(pk==='reeded'){const n=Math.floor(iw/.014);for(let i=0;i<n;i++){mesh(new T.CylinderGeometry(.0068,.0068,ih,10),mat,-iw/2+.007+i*iw/n,0,z+.002,par)}}
 if(pk==='xpanel'){const L2=Math.hypot(iw,ih)-.04,a=Math.atan2(ih,iw);[a,-a].forEach(r=>{const m=box(L2,.05,h,mat,0,0,z+h/2,par);m.rotation.z=r})}
 if(pk==='raised'){mesh(extrude((()=>{const s=new T.Shape(),x=iw/2-.035,y=ih/2-.035;s.moveTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);s.lineTo(-x,y);return s})(),.004,0,{bevelEnabled:true,bevelThickness:.012,bevelSize:.03,bevelSegments:1}),mat,0,0,z+.002,par);
  frameBars(iw+.01,ih+.01,.008,.006,mat,z+h+.003,par)}
}
function buildShaker(kind,pk){pk=pk||'shaker';const col=PCOL[pk]||PAINT_W;
 if(kind==='hdf'){
  L=0;part(D(.55));FIN=1;const pm=M(col,{roughness:pk==='reeded'?.6:.5,map:pk==='reeded'?tex(wood('#d6b384','#b48c5c','oak',true),1,2):null});const b0=box(DW,DH,.008,pm,0,0,.03);face(pk,pm,.034,grp);FIN=0;anchor(0,b0,[-.18,-.25,.004]);
  L=1;part(D(.27));const pr=box(DW,DH,.006,M('#f7f6f2',{roughness:.8}),0,0,.024);anchor(1,pr,[.18,.3,.003]);
  L=2;part([0,0,0]);const hm=M('#fff',{map:tex(hdfT(),3,3)});const b2=box(DW,DH,.04,hm,0,0,0);face(pk,hm,.02,grp);anchor(2,b2,[-.25,.05,.02])}
 else if(kind==='ply'){
  L=0;part(D(.55));FIN=1;const pm=M(col,{roughness:.5,map:pk==='reeded'?tex(wood('#d6b384','#b48c5c','oak',true),1,2):null});const b0=box(DW,DH,.008,pm,0,0,.04);face(pk,pm,.044,grp);FIN=0;anchor(0,b0,[-.18,-.25,.004]);
  L=1;part(D(.27));const side=M('#fff',{map:tex(plyEdge(),4,1)}),top=M('#fff',{map:tex(wood('#c98a58','#93603a','plyf',true),1,2)});const b1=mesh(new T.BoxGeometry(DW,DH,.02),[side,side,side,side,top,top],0,0,.025);face(pk,top,.035,grp);anchor(1,b1,[.18,.28,.01]);
  L=2;part([0,0,0]);const tp=M('#fff',{map:tex(wood('#e8c995','#c49a63','lum0',true),3,1)}),en=M('#fff',{map:tex(endGrain(),3,1)});const b2=mesh(new T.BoxGeometry(DW,DH,.04),[tp,tp,en,en,tp,tp],0,0,-.01);anchor(2,b2,[-.25,0,.02])}
 else{/* Shaker aluminium */
  L=0;part(D(.5));FIN=1;const km=M('#6b5a48',{roughness:.5,map:tex(wood('#7a6450','#4f3f31','alw',true),1,2)});const k=box(DW,DH,.004,km,0,0,.04);FIN=0;anchor(0,k,[-.2,-.25,.002]);
  L=1;part(D(.25));const fm=M('#8a6a4a',{metalness:.5,roughness:.35});frameBars(DW,DH,.08,.035,fm,.015);anchor(1,grp.children[2],[0,.1,.018]);
  L=2;part([0,0,0]);const p=box(DW-.15,DH-.17,.012,M(ALU,{metalness:.7,roughness:.35}),0,0,0);anchor(2,p,[.1,-.1,.006])}
 cam.userData.view='door'}

/* ---------- Shaker HDF HMR: satu keping, poket dimesin; lapisan cat terpotong bila pecah ---------- */
function clipAdd(g,nx,ny,c0){/* potong lapisan serong bila pecah (macam gambar keratan) */
 const loc=new T.Plane(new T.Vector3(nx,ny,0).normalize(),3),pl=new T.Plane();
 g.traverse(o=>{if(o.isMesh)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{m.clippingPlanes=[pl];m.clipShadows=false;m.side=T.DoubleSide})});
 (root.userData.clips=root.userData.clips||[]).push({g,loc,pl,c0})}
function buildHdf(pk){pk=pk||'shaker';const col=PCOL[pk]||PAINT_W,T0=.032,cf=T0/2;
 /* teras hijau HMR: lantai poket (L2) + bingkai bersepadu (L1) */
 L=2;part([.06,-.05,-.03]);const hmx=tex(hmrT(),3,3);hmx.encoding=T.sRGBEncoding;const hm=M('#ffffff',{roughness:.85,map:hmx});const fl=box(DW,DH,T0,hm,0,0,0);
 L=1;face(pk,hm,cf,grp);if(pk==='slab')box(DW,DH,.002,hm,0,0,cf+.001);const core=grp;
 anchor(1,fl,[DW/2-.04,-DH/2+.06,cf]);anchor(2,fl,[.06,-.12,cf]);
 /* bor engsel di belakang */
 const bore=mesh(new T.CylinderGeometry(.03,.03,.004,28),ML('#3f5a42',{roughness:.9}),DW/2-.07,-DH/2+.16,-cf-.001,core);bore.rotation.x=Math.PI/2;
 /* lapisan cat putih + primer pengedap (warna ikut pilihan) */
 L=0;part([-.34,.16,.34]);FIN=1;const pm=M(col,{roughness:.45,map:pk==='reeded'?tex(wood('#d6b384','#b48c5c','oak',true),1,2):null});
 const cb=box(DW,DH,.006,pm,0,0,cf+.004);face(pk,pm,cf+.007,grp);FIN=0;anchor(0,cb,[-DW/2+.04,DH/2-.05,.003]);clipAdd(grp,-1,.9,.11);
 /* engsel tersembunyi */
 L=3;part([.36,-.02,-.12]);const hg=hinge(-DH/2+.16,grp);hg.rotation.x=Math.PI;hg.position.z=-cf;anchor(3,hg.children[0],[0,0,.01]);
 cam.userData.view='door'}

/* ---------- Shaker Aluminium: bingkai extrude potong serong, siku L, getah EPDM, panel ACP ---------- */
function miter(len,w0,w1,dep,mat,x,y,z,rz,par){/* jalur bingkai bersudut 45°: tepi luar y=0, ke dalam +y */
 const s=new T.Shape(),a=len/2;s.moveTo(-(a-w0),w0);s.lineTo(a-w0,w0);s.lineTo(a-w1,w1);s.lineTo(-(a-w1),w1);s.closePath();
 const m=mesh(extrude(s,dep),mat,x,y,z,par);m.rotation.z=rz;return m}
function zinc(x,y,z,rz){const g=new T.Group();g.position.set(x,y,z);g.rotation.z=rz;grp.add(g);const mat=ML('#b8bdc3',{metalness:.65,roughness:.32});
 box(.06,.018,.006,mat,.024,0,0,g);box(.018,.06,.006,mat,0,.024,0,g);
 const hm=ML('#3c4046',{metalness:.5,roughness:.4}),sc=ML('#d6dade',{metalness:.7,roughness:.25});
 [[.034,0],[0,.034],[.012,.012]].forEach(([a,b])=>{const h=mesh(new T.CylinderGeometry(.0045,.0045,.007,14),hm,a,b,0,g);h.rotation.x=Math.PI/2});
 [[.034,0,.03],[0,.034,-.03]].forEach(([a,b,c])=>{const sh=mesh(new T.CylinderGeometry(.002,.002,.022,8),sc,a,b,c,g);sh.rotation.x=Math.PI/2;const hd=mesh(new T.CylinderGeometry(.006,.006,.003,14),sc,a,b,c+(c>0?.012:-.012),g);hd.rotation.x=Math.PI/2});
 return g}
function buildSal(){const b=.068,dep=.028,lip=.016,e=.15,ALC='#4b4e53';
 const fm=()=>ML(ALC,{metalness:.35,roughness:.42});
 const mem=(len,x,y,rz,out,anc)=>{part(out);FIN=1;const m1=miter(len,0,b*.62,dep,fm(),x,y,0,rz,grp);miter(len,b*.62,b,lip,fm(),x,y,0,rz,grp);FIN=0;
  return m1};
 L=0;const top=mem(DW,0,DH/2,Math.PI,[0,e,0]);mem(DW,0,-DH/2,0,[0,-e,0]);const lf=mem(DH,-DW/2,0,-Math.PI/2,[-e,0,0]);mem(DH,DW/2,0,Math.PI/2,[e,0,0]);
 anchor(0,lf,[0,b*.3,dep]);
 /* siku L dalaman di 4 bucu */
 L=1;const ix=DW/2-b,iy=DH/2-b,k=e*1.25;let br;
 [[-1,1,-Math.PI/2],[1,1,Math.PI],[1,-1,Math.PI/2],[-1,-1,0]].forEach(([sx,sy,rz],i)=>{part([sx*k,sy*k,.08]);const g=zinc(sx*ix,sy*iy,.006,rz);if(!i)br=g});
 anchor(1,br.children[0],[.02,0,.003]);
 /* jalur getah EPDM */
 L=2;const gm=ML('#141516',{roughness:.95}),gw=.007,gx=DW/2-b+.002,gy=DH/2-b+.002;let gk;
 part([0,e*.5,.05]);gk=box(DW-2*b,gw,.012,gm,0,gy,.012);part([0,-e*.5,.05]);box(DW-2*b,gw,.012,gm,0,-gy,.012);
 part([-e*.5,0,.05]);box(gw,DH-2*b,.012,gm,-gx,0,.012);part([e*.5,0,.05]);box(gw,DH-2*b,.012,gm,gx,0,.012);
 anchor(2,gk,[.1,0,.006]);
 /* panel tengah ACP beralur */
 L=3;part([0,0,.02]);FIN=1;const pw=DW-2*b+.02,ph=DH-2*b+.02,pn=box(pw,ph,.005,fm(),0,0,.011);FIN=0;
 const gr=ML('#232528',{roughness:.7});[-1,0,1].forEach(i=>box(.004,ph-.004,.0012,gr,i*pw/4,0,.0141));anchor(3,pn,[pw/8,-.08,.0025]);
 /* engsel tersembunyi pada tiang kanan */
 L=4;part([e*1.9,-.02,-.08]);const hg=hinge(-DH/2+.17,grp);hg.rotation.x=Math.PI;hg.position.x=DW/2-.034-.0;anchor(4,hg.children[0],[0,0,.01]);
 cam.userData.view='door'}

const BUILD={mel:buildMel,hpl:buildHpl,hca:buildHca,nya:pk=>buildNya(pk),gls:()=>glassDoor('3g'),g4:()=>glassDoor('4g'),g5:()=>glassDoor('5g'),hdf:pk=>buildHdf(pk),ply:pk=>buildShaker('ply',pk),sal:()=>buildSal()};

/* ---------- enjin ---------- */
/* buka WebGL: cuba tetapan tinggi dulu, kemudian makin ringan (TV box murah selalu gagal yang pertama) */
function mkR(){const tv=document.documentElement.classList.contains('tv');
 const tries=tv?[{antialias:false,alpha:true},{antialias:false,alpha:true,powerPreference:'low-power',failIfMajorPerformanceCaveat:false},{antialias:false,alpha:false,depth:true,precision:'mediump'}]
  :[{antialias:true,alpha:true,powerPreference:'high-performance'},{antialias:false,alpha:true},{antialias:false,alpha:false,precision:'mediump'}];
 for(const o of tries){try{const r=new T.WebGLRenderer(o);if(r.getContext()){r.userData={o};return r}r.dispose()}catch(e){}}return null}
function mount(el){if(R){if(host!==el){el.appendChild(R.domElement);host=el;lastHi=-2}return true}R=mkR();if(!R)return false;
 R.outputEncoding=T.sRGBEncoding;R.localClippingEnabled=true;R.toneMapping=T.NoToneMapping;/* TV: bayang biasa (lebih ringan dari bayang lembut). Kalau terpaksa guna tetapan paling ringan: tiada bayang langsung */
 {const tvx=document.documentElement.classList.contains('tv'),weak=R.userData&&R.userData.o&&R.userData.o.precision==='mediump';
  R.shadowMap.enabled=!weak;R.shadowMap.type=tvx?T.PCFShadowMap:T.PCFSoftShadowMap}R.setClearColor(0,0);
 const tv=document.documentElement.classList.contains('tv');R.setPixelRatio(Math.min(devicePixelRatio||1,tv?1:1.75));
 scene=new T.Scene();cam=new T.PerspectiveCamera(28,1,.05,40);
 /* cahaya kunci dari kiri atas (serong) supaya alur & profil berbayang jelas; isi lembut supaya warna tepat */
 scene.add(new T.HemisphereLight('#ffffff','#2a2622',.4));const d1=new T.DirectionalLight('#fff8ef',.82);d1.position.set(-2.4,2.2,1.6);
 d1.castShadow=true;d1.shadow.mapSize.set(tv?512:1024,tv?512:1024);const sc=d1.shadow.camera;sc.left=sc.bottom=-1.4;sc.right=sc.top=1.4;sc.near=.1;sc.far=9;d1.shadow.bias=-.0006;d1.shadow.normalBias=.012;d1.shadow.radius=3;scene.add(d1);scene.add(d1.target);
 const d2=new T.DirectionalLight('#dfe6ff',.32);d2.position.set(2.2,1.2,2.4);scene.add(d2);const d3=new T.DirectionalLight('#ffffff',.22);d3.position.set(-1,-2,3);scene.add(d3);
 host=el;el.appendChild(R.domElement);R.domElement.className='mx3dc';
 /* GPU TV hilang konteks (memori penuh): tunggu pulih, bina semula model. Tak pulih dalam 4 saat: beritahu material.js */
 R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();LOST=1;clearTimeout(lostT);lostT=setTimeout(()=>{if(LOST&&API.ondead)API.ondead()},4000)});
 R.domElement.addEventListener('webglcontextrestored',()=>{LOST=0;clearTimeout(lostT);if(API.onrestore)API.onrestore()});
 return true}
let LOST=0,lostT=0;
/* buang renderer sepenuhnya (lepas konteks mati), supaya mount() boleh cuba semula dari kosong */
function kill(){clearTimeout(lostT);LOST=0;try{dispose()}catch(e){}if(R){try{R.dispose();R.forceContextLoss&&R.forceContextLoss()}catch(e){}if(R.domElement&&R.domElement.parentNode)R.domElement.parentNode.removeChild(R.domElement)}R=null;scene=null;cam=null;for(const k in TX)delete TX[k]}
function dispose(){if(!root)return;root.traverse(o=>{if(o.isMesh){o.geometry.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{m.dispose()})}});scene.remove(root);root=null}
function show(key,pk){dispose();parts=[];anch=[];root=new T.Group();scene.add(root);cur=key;(BUILD[key]||buildMel)(pk);
 meshes=[];root.traverse(o=>{if(o.isMesh){meshes.push(o);o.castShadow=true;o.receiveShadow=true;const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{m.userData.op=m.opacity;m.userData.tr=m.transparent})}});
 /* saiz ikut keadaan pecah penuh */
 parts.forEach(p=>p.position.copy(p.userData.home).addScaledVector(p.userData.out,1));root.updateMatrixWorld(true);
 const bb=new T.Box3().setFromObject(root),sp=bb.getBoundingSphere(new T.Sphere());fitR=sp.radius;root.userData.c=sp.center.clone();
 /* titik tengah masa pintu tertutup: dulu kamera sentiasa ke tengah lapisan berpecah, jadi pintu tertutup nampak ke tepi */
 parts.forEach(p=>p.position.copy(p.userData.home));root.updateMatrixWorld(true);root.userData.c0=new T.Box3().setFromObject(root).getCenter(new T.Vector3());return true}
function size(w,h,sx){W=Math.max(1,w);H=Math.max(1,h);shiftX=sx;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
/* tukar warna kemasan: kayu = tekstur urat, lain = warna rata. Berubah perlahan dalam tick */
const _tc=new T.Color();
/* gambar swatch sebenar dari Settings > Warna: dibalut terus ke permukaan kemasan. Sementara muat / kalau gagal: warna asas */
const IMG={};let imgTok=0;
/* url boleh senarai: cuba satu-satu (alamat Drive yang lain mungkin disekat CORS) */
function imgTex(url,cb){const U=Array.isArray(url)?url:[url],key=U.join('|');if(IMG[key]){if(IMG[key].image)cb(IMG[key]);return}
 const L=new T.TextureLoader();L.setCrossOrigin('anonymous');let i=0;
 const next=()=>{if(i>=U.length){IMG[key]={fail:1};return}L.load(U[i++],t=>{t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;IMG[key]=t;cb(t)},undefined,next)};next()}
function setColor(hex,isWood,instant,url){const tok=++imgTok;
 if(url){setColor0(hex,isWood,instant);imgTex(url,t=>{if(tok!==imgTok)return;const door=cam.userData.view==='door';
 meshes.forEach(o=>{if(!o.userData.fin)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{const tt=t.clone();tt.needsUpdate=true;tt.repeat.set(1,1);m.map=tt;m.userData.tc=new T.Color('#ffffff');if(m.userData.mul)m.userData.tc.multiplyScalar(m.userData.mul);m.needsUpdate=true})});if(API.ondirty)API.ondirty()});return}
 setColor0(hex,isWood,instant)}
function setColor0(hex,isWood,instant){const door=cam.userData.view==='door';
 meshes.forEach(o=>{if(!o.userData.fin)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{
  if(isWood){const c=new T.Color(hex),dk='#'+c.clone().multiplyScalar(.62).getHexString();m.map=tex(wood(hex,dk,'f'+hex+(door?'v':''),door),door?1:2,door?2:2);m.userData.tc=new T.Color('#ffffff')}
  else{m.map=null;m.userData.tc=new T.Color(hex).convertSRGBToLinear()}
  if(m.userData.mul)m.userData.tc.multiplyScalar(m.userData.mul);
  m.needsUpdate=true;if(instant)m.color.copy(m.userData.tc)})})}
let lastHi=-2;
/* pandangan pengguna: yaw/pitch (seret), zum (cubit/roda), ctr 0..1 (1 = model betul-betul di tengah) */
const VW={yaw:0,pitch:0,ctr:0};
function tick(t,open,hi,reduce,zm){if(!root||LOST)return;zm=zm||1;
 const board=cam.userData.view==='board';
 parts.forEach(p=>p.position.copy(p.userData.home).addScaledVector(p.userData.out,open));
 if(root.userData.clips){root.updateMatrixWorld(true);const k=Math.max(0,Math.min(1,(open-.35)/.5)),sm=k*k*(3-2*k);root.userData.clips.forEach(c=>{c.loc.constant=3+(c.c0-3)*sm;c.pl.copy(c.loc).applyMatrix4(c.g.matrixWorld)})}
 /* pusing masuk masa lapisan berpecah, kemudian diam (dulu bergoyang tanpa henti) */
 const sway=reduce?0:-.38*(1-Math.min(1,open))*(1-VW.ctr);
 root.rotation.set(0,(board?-.62:-.5)+sway+VW.yaw,0);
 /* kamera: dari atas serong (papan) atau depan-kiri (pintu) */
 const c=root.userData.c0.clone().lerp(root.userData.c,Math.max(0,Math.min(1,open))).applyEuler(root.rotation),el=Math.max(-.35,Math.min(1.35,(board?.62:.3)+VW.pitch)),az=0,fov=cam.fov*Math.PI/180,sx=shiftX*(1-VW.ctr),
  hf=Math.atan(Math.tan(fov/2)*W*(1-sx*2.1)/H),dist=fitR/Math.sin(Math.min(fov/2,hf))*.9/zm;
 cam.position.set(c.x+Math.sin(az)*Math.cos(el)*dist,c.y+Math.sin(el)*dist,c.z+Math.cos(az)*Math.cos(el)*dist);cam.lookAt(c);
 cam.setViewOffset(W,H,-W*sx,0,W,H);
 if(hi!==lastHi){lastHi=hi;meshes.forEach(o=>{const on=hi<0||o.userData.L===hi;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{m.transparent=on?m.userData.tr:true;m.opacity=on?m.userData.op:.12;m.depthWrite=on;m.needsUpdate=true})})}
  /* ikut masa sebenar, bukan bilangan bingkai: warna siap bertukar juga di TV perlahan */
 const cT=performance.now(),cK=reduce?1:1-Math.pow(.91,Math.min(12,(cT-(API.cT||cT-16))/16.7));API.cT=cT;
 meshes.forEach(o=>{if(!o.userData.fin)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.userData.tc)m.color.lerp(m.userData.tc,cK)})});
 R.render(scene,cam)}
/* titik label di skrin (piksel dalam canvas) */
const _v=new T.Vector3();
function anchors(){return anch.map(a=>{if(!a)return null;_v.copy(a.p).applyMatrix4(a.o.matrixWorld).project(cam);return [(_v.x+1)/2*W,(1-_v.y)/2*H]})}
const API=window.MYR3D={kill,lost:()=>!!LOST,mount,show,size,tick,anchors,setColor,view:o=>Object.assign(VW,o),el:()=>R&&R.domElement,reset:()=>{lastHi=-2}};
})();
