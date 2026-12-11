/* Lukisan SVG untuk setiap design (berubah ikut material dan profil). */
(()=>{
function look(mat,e,prof){
 const r=((window.MYR.M||{})[mat]||{}).rupa||'flat';
 const k=(r==='shk'||r==='shkpaint')?'shk':r==='glass'?'gls':(r==='alu'||r==='alushk')?'alu':'flat';
 return {k,prof:prof||'klasik',gloss:r==='gloss',ashk:r==='alushk',paint:r==='shkpaint',wood:k==='shk'?r!=='shkpaint':true,mat};
}
/* handle: {k:'hl'|'bar'|'knob'|'edge', c:'#warna'} */
function handleSvg(hd,x,y,w,h,drw){
 const c=hd.c||'#3a3530';
 if(hd.k==='hl')return `<rect x="${x}" y="${y}" width="${w}" height="2.5" fill="#4a4f54"/>`;
 if(hd.k==='knob')return drw?`<circle cx="${x+w/2}" cy="${y+6}" r="2.6" fill="${c}" stroke="#0004" stroke-width=".5"/>`:`<circle cx="${x+w-6}" cy="${y+h/2}" r="2.6" fill="${c}" stroke="#0004" stroke-width=".5"/>`;
 if(hd.k==='edge')return drw?`<rect x="${x+w/2-7}" y="${y-1}" width="14" height="3" rx="1" fill="${c}"/>`:`<rect x="${x+w-13}" y="${y-1}" width="9" height="3" rx="1" fill="${c}"/>`;
 return drw?`<rect x="${x+w/2-7}" y="${y+5}" width="14" height="2.4" rx="1" fill="${c}"/>`:`<rect x="${x+w-6}" y="${y+h/2-7}" width="2.4" height="14" rx="1" fill="${c}"/>`;
}
function art(e0,mat,prof,u,opt){
 opt=opt||{};let e=e0;
 if(opt.col)e={...e0,c:opt.col.c,w:opt.col.w?1:0,p:opt.col.c,tex:opt.col.tex||'',...(e0.c2?{}:{c2:undefined}),...(e0.ic?{}:{ic:undefined})};
 const lk=look(mat,e,prof),hd=opt.hd||{k:e.hl?'hl':'bar',c:e.h||'#3a3530'};
 const paint=(col,w)=>(lk.paint&&w)?(e.p||'#e6dccd'):col;
 const useW=w=>w&&lk.wood&&!lk.paint;
 const tex=e.tex&&lk.k!=='gls'?e.tex:'';
 const fA=tex?`url(#t${u})`:useW(e.w)?`url(#a${u})`:paint(e.c,e.w);
 const c2=e.c2||e.c,w2=e.c2?e.w2:e.w,fB=(tex&&!e.c2)?fA:useW(w2)?`url(#b${u})`:paint(c2,w2);
 const ic=e.ic||e.c,iw=e.ic?e.iw:e.w,fC=(tex&&!e.ic)?fA:useW(iw)?`url(#c${u})`:paint(ic,iw);
 const wd=(id,col)=>`<pattern id="${id}" width="7" height="40" patternUnits="userSpaceOnUse"><rect width="7" height="40" fill="${col}"/><path d="M1.5 0q2 20 0 40M5 0q-1.5 20 1 40" stroke="#3b2416" stroke-opacity=".2" fill="none"/></pattern>`;
 let o=`<svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Lukisan ${e.n}, ${((window.MYR.M||{})[mat]||{}).n||''}"><defs>${tex?`<pattern id="t${u}" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="${e.c}"/><image href="${tex}" width="60" height="60" preserveAspectRatio="xMidYMid slice"/></pattern>`:''}${wd('a'+u,e.c)}${wd('b'+u,c2)}${wd('c'+u,ic)}<linearGradient id="g${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef7f9"/><stop offset="1" stop-color="#93b9c3"/></linearGradient><linearGradient id="s${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0f0"/><stop offset="1" stop-color="#eaf5f8"/></linearGradient><pattern id="m${u}" width="80" height="60" patternUnits="userSpaceOnUse"><rect width="80" height="60" fill="#ebe8e3"/><path d="M0 40C20 30 30 50 50 20S70 10 80 5M10 60C25 45 40 55 60 35" stroke="#a9a39b" stroke-opacity=".55" fill="none"/></pattern></defs><rect width="240" height="160" fill="var(--wall)"/><rect y="140" width="240" height="20" fill="var(--floor)"/>`;
 const arch=(x,y,w,h)=>{const r=w/2;return `M${x} ${y+h}V${y+r}A${r} ${r} 0 0 1 ${x+w} ${y+r}V${y+h}Z`};
 const shkIn=(x,y,w,h,drw)=>{const P=lk.prof,i=drw?3:P==='nipis'?2.5:5,ln=`fill="none" stroke="#00000050" stroke-width="1.2"`;let s=`<rect x="${x+i}" y="${y+i}" width="${w-2*i}" height="${h-2*i}" fill="#000" fill-opacity=".05"/>`;
   if(P==='arch'&&!drw&&h>w)s+=`<path d="${arch(x+i,y+i,w-2*i,h-2*i)}" ${ln}/>`;
   else s+=`<rect x="${x+i}" y="${y+i}" width="${w-2*i}" height="${h-2*i}" ${ln}/><path d="M${x+i} ${y+h-i}h${w-2*i}" stroke="#fff" stroke-opacity=".45"/>`;
   if(P==='double'&&!drw)s+=`<rect x="${x+i+3.5}" y="${y+i+3.5}" width="${w-2*i-7}" height="${h-2*i-7}" ${ln}/>`;
   if(P==='bevel'&&!drw){const a=i+4;s+=`<rect x="${x+a}" y="${y+a}" width="${w-2*a}" height="${h-2*a}" ${ln}/><path d="M${x+i} ${y+i}L${x+a} ${y+a}M${x+w-i} ${y+i}L${x+w-a} ${y+a}M${x+i} ${y+h-i}L${x+a} ${y+h-a}M${x+w-i} ${y+h-i}L${x+w-a} ${y+h-a}" stroke="#00000045"/>`}
   if(P==='bead'&&!drw)for(let xx=x+i+3;xx<x+w-i-1;xx+=3.5)s+=`<path d="M${xx} ${y+i+1}V${y+h-i-1}" stroke="#000" stroke-opacity=".16"/>`;
   return s};
 const door=(x,y,w,h,fl,role,force)=>{
  let s='';const k=force||lk.k,drw=role==='drw';
  if(k==='glsc'){s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#a9aeb3" stroke="#00000040"/><rect x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" fill="url(#g${u})"/><path d="M${x+5} ${y+h-6}L${x+w-6} ${y+5}" stroke="#fff" stroke-opacity=".6"/>`+handleSvg(hd,x,y,w,h,drw);return s}
  if(k==='agl'){s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fl}" stroke="#00000040"/><path d="${arch(x+4,y+4,w-8,h-8)}" fill="url(#g${u})" stroke="#9a8f80"/>`;return s}
  if(k==='mir'){s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#g${u})" stroke="#00000040"/><path d="M${x+8} ${y+h-10}L${x+w-10} ${y+20}M${x+18} ${y+h-10}L${x+w-10} ${y+40}" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>`;return s}
  if(k==='gls'){const up=role==='up';s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#a9aeb3" stroke="#00000040"/>`+(up?`<rect x="${x+2.5}" y="${y+2.5}" width="${w-5}" height="${h-5}" fill="url(#g${u})"/>`:`<rect x="${x+2.5}" y="${y+2.5}" width="${w-5}" height="${h-5}" fill="${fl}"/><rect x="${x+2.5}" y="${y+2.5}" width="${w-5}" height="${h-5}" fill="#fff" opacity=".18"/>`)+`<path d="M${x+5} ${y+h-6}L${x+w-6} ${y+5}" stroke="#fff" stroke-opacity=".55"/>`;return s+handleSvg(hd,x,y,w,h,drw)}
  if(k==='alu'){s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#b4b9be" stroke="#00000045"/><rect x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" fill="${fl}"/>`;
   if(lk.ashk)s+=shkIn(x,y,w,h,drw);return s+handleSvg(hd,x,y,w,h,drw)}
  s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fl}" stroke="#00000045"/>`;
  if(k==='flat'){if(lk.gloss)s+=`<polygon points="${x},${y+h} ${x+w*.55},${y} ${x+w*.8},${y} ${x+w*.25},${y+h}" fill="#fff" opacity=".2"/>`;if(e.flu&&!drw)for(let xx=x+3;xx<x+w-1;xx+=3)s+=`<path d="M${xx} ${y+2}V${y+h-2}" stroke="#000" stroke-opacity=".15"/>`}
  if(k==='shk')s+=shkIn(x,y,w,h,drw);
  s+=`<path d="M${x} ${y+.5}h${w}" stroke="#fff" stroke-opacity=".35"/>`;
  return s+handleSvg(hd,x,y,w,h,drw)};
 const row=(x,y,w,h,n,fl,role,sf)=>{let s='';const dw=w/n;for(let i=0;i<n;i++)s+=door(x+i*dw,y,dw,h,fl,role,sf?sf(i,n):null);return s};
 const shelf=(x,w)=>{let s='';for(const y of [44,64]){s+=`<rect x="${x}" y="${y}" width="${w}" height="3" fill="#9b6f4a"/>`;for(let k=0;k*13+10<w;k++)s+=k%2?`<rect x="${x+4+k*13}" y="${y-9}" width="7" height="9" rx="2" fill="#e8dccb" stroke="#00000030"/>`:`<circle cx="${x+8+k*13}" cy="${y-5}" r="4.5" fill="#fff" stroke="#00000035"/>`}return s};
 const glow=(x,y,w,hz)=>hz?`<rect x="${x}" y="${y-4}" width="${w}" height="8" fill="#ffcf73" opacity=".28"/><rect x="${x}" y="${y-.8}" width="${w}" height="1.6" fill="#ffd98a"/>`:`<rect x="${x-4}" y="${y}" width="8" height="${w}" fill="#ffcf73" opacity=".28"/><rect x="${x-.8}" y="${y}" width="1.6" height="${w}" fill="#ffd98a"/>`;
 const lamp=x=>`<path d="M${x} 0V30" stroke="#333"/><path d="M${x-9} 40Q${x} 26 ${x+9} 40Z" fill="#2f2f2f"/><ellipse cx="${x}" cy="41" rx="6" ry="2" fill="#ffd98a"/>`;
 const L=e.l;
 if(['str','L','isl','tall'].includes(L)){
  const tl=L==='tall'?(e.tw?(e.fr?118:76):38):0,x0=14+tl,x1=(L==='L'||e.Lw)?196:226,w=x1-x0;
  if(L==='tall'){let tx=14;const cols=e.tw?2:1;
   if(e.fr){o+=`<rect x="${tx}" y="26" width="40" height="112" fill="#c9ccd0" stroke="#00000040"/><rect x="${tx}" y="70" width="40" height="1.5" fill="#00000040"/><rect x="${tx+34}" y="40" width="2" height="20" fill="#7d848a"/><rect x="${tx+34}" y="80" width="2" height="24" fill="#7d848a"/>`+door(tx,14,40,12,fA,'drw');tx+=42}
   for(let k=0;k<cols;k++){const x=tx+k*38,tw=36;
    if(e.oven&&k===0)o+=door(x,26,tw,42,fA,'tall')+`<rect x="${x}" y="68" width="${tw}" height="32" fill="#2a2a2a"/><rect x="${x+4}" y="76" width="${tw-8}" height="20" rx="2" fill="#4a5560"/><rect x="${x+6}" y="70" width="${tw-12}" height="3" fill="#888"/>`+door(x,100,tw,38,fA,'tall');
    else if(e.po&&(k===cols-1))o+=`<rect x="${x}" y="26" width="${tw}" height="112" fill="${fA}" stroke="#00000040"/><rect x="${x+3}" y="29" width="${tw-6}" height="106" fill="#000" fill-opacity=".25"/>${[50,72,94,116].map((y,i)=>`<rect x="${x+3}" y="${y}" width="${tw-6}" height="2.5" fill="#e8dccb"/>${[0,1,2].map(j=>`<rect x="${x+6+j*9}" y="${y-10+((i+j)%2)*3}" width="6" height="${10-((i+j)%2)*3}" fill="${['#c76b5a','#d6b56d','#5e7a8f'][(i+j)%3]}"/>`).join('')}`).join('')}<rect x="${x-3}" y="26" width="3" height="112" fill="${fA}" stroke="#00000040"/><rect x="${x+tw}" y="26" width="3" height="112" fill="${fA}" stroke="#00000040"/>`;
    else if(e.ta)o+=`<rect x="${x}" y="26" width="${tw}" height="112" fill="${fA}" stroke="#00000040"/><path d="${arch(x+5,46,tw-10,50)}" fill="#000" fill-opacity=".28"/><rect x="${x+5}" y="96" width="${tw-10}" height="3" fill="#d9d2c8"/><rect x="${x+11}" y="80" width="14" height="16" rx="2" fill="#3a3a3a"/><circle cx="${x+18}" cy="70" r="4" fill="#ffd98a" opacity=".7"/>`+door(x,26,tw,18,fA,'drw')+door(x,100,tw,38,fA,'tall');
    else o+=door(x,26,tw,74,fA,'tall')+door(x,100,tw,38,fA,'tall');}
  }
  const n=Math.max(2,Math.round(w/30)),up=e.up||'cab';
  if(e.win){const cx=x0+w/2;o+=`<rect x="${cx-34}" y="22" width="68" height="50" fill="url(#s${u})" stroke="#bdb3a6" stroke-width="3"/><path d="M${cx} 22V72M${cx-34} 47H${cx+34}" stroke="#bdb3a6" stroke-width="2"/>`}
  if(up==='open')o+=shelf(x0,w);
  else if(up==='mix'){const a=w*.33,na=Math.max(1,Math.round(a/30));o+=row(x0,28,a,38,na,fB,'up')+shelf(x0+a+4,w-2*a-8)+row(x1-a,28,a,38,na,fB,'up')}
  else if(up==='cab')o+=row(x0,28,w,38,n,fB,'up',e.ag?(i,k)=>(i===Math.floor(k/2)-1||i===Math.floor(k/2))?'agl':null:(lk.k==='gls'?()=>'glsc':null));
  if(e.hood===1){const cx=x0+w/2;o+=`<rect x="${cx-7}" y="0" width="14" height="44" fill="#dcd6cd" stroke="#00000030"/><polygon points="${cx-24},68 ${cx+24},68 ${cx+12},42 ${cx-12},42" fill="#e6e1d9" stroke="#00000035"/>`}
  else if(e.hood===2){const cx=x0+w/2;o+=`<path d="M${cx-26} 70V40A26 22 0 0 1 ${cx+26} 40V70Z" fill="${fB}" stroke="#00000040"/><rect x="${cx-28}" y="64" width="56" height="6" fill="#00000025"/>`}
  else if(up==='cab')o+=`<rect x="${x0+w/2-14}" y="66" width="28" height="6" fill="#6f7377"/>`;
  o+=`<rect x="${x0-2}" y="90" width="${w+4}" height="6" fill="${e.tt||'#d9d2c8'}" stroke="#00000030"/><rect x="${x0+w*.62}" y="90" width="26" height="3" fill="#8b9196"/><rect x="${x0+w*.22}" y="88" width="22" height="2" fill="#333"/>`;
  const nd=n,dw=w/nd;for(let i=0;i<nd;i++){const x=x0+i*dw;if(i%3===1)o+=door(x,96,dw,13,fA,'drw')+door(x,109,dw,14,fA,'drw')+door(x,123,dw,15,fA,'drw');else o+=door(x,96,dw,42,fA,'low')}
  if(e.apron)o+=`<rect x="${x0+w*.2-4}" y="95" width="30" height="16" fill="#f8f6f2" stroke="#00000040"/>`;
  o+=`<rect x="${x0}" y="136" width="${w}" height="4" fill="#00000035"/>`;
  if(L==='L'||e.Lw)o+=`<polygon points="196,90 232,99 232,104 196,96" fill="#cfc7bc"/><polygon points="196,96 232,104 232,142 196,138" fill="${fA}" stroke="#00000040"/><polygon points="196,96 232,104 232,142 196,138" fill="#000" fill-opacity=".16"/>`+(up!=='none'?`<polygon points="196,28 226,34 226,70 196,66" fill="${fB}" stroke="#00000040"/><polygon points="196,28 226,34 226,70 196,66" fill="#000" fill-opacity=".12"/>`:'');
  if(L==='isl'){if(e.pend)o+=lamp(95)+lamp(145);o+=`<ellipse cx="120" cy="150" rx="62" ry="4" fill="#00000025"/><rect x="60" y="104" width="120" height="5" fill="${e.tt||'#e4ded5'}" stroke="#00000030"/>`;
   if(e.slat){o+=`<rect x="62" y="109" width="116" height="38" fill="${fC}" stroke="#00000040"/>`;for(let x=66;x<178;x+=5)o+=`<rect x="${x}" y="110" width="2.4" height="36" fill="#000" fill-opacity=".2"/>`}
   else o+=row(62,109,116,38,4,fC,'low')}
 }
 else if(['hng','sld','walk','dress'].includes(L)){
  const full=e.full,x0=L==='dress'?16:full?10:30,x1=L==='dress'?140:full?230:210,w=x1-x0,n=e.nd||(L==="dress"?3:4);
  o+=`<rect x="${x0-3}" y="14" width="${w+6}" height="6" fill="${'#cfc6ba'}" stroke="#00000030"/>`;
  const dh=e.dr?92:120;
  if(L==='hng'&&e.an){const a=w*.37;o+=row(x0,20,a,120,2,fA,'tall')+`<rect x="${x0+a}" y="20" width="${w-2*a}" height="120" fill="${fA}" stroke="#00000040"/><path d="${arch(x0+a+5,26,w-2*a-10,110)}" fill="#000" fill-opacity=".26"/><rect x="${x0+a+5}" y="86" width="${w-2*a-10}" height="3" fill="#e8dccb"/><rect x="${x0+a+5}" y="112" width="${w-2*a-10}" height="3" fill="#e8dccb"/><rect x="${x0+a+12}" y="70" width="18" height="16" rx="3" fill="#c76b5a"/><rect x="${x0+a+16}" y="98" width="12" height="14" rx="2" fill="#d6b56d"/><circle cx="${x0+w/2}" cy="50" r="5" fill="#ffd98a" opacity=".7"/>`+row(x1-a,20,a,120,2,fA,'tall')}
  else if(L==='hng'||L==='dress'){o+=row(x0,20,w,dh,n,fA,'tall');if(e.dr)o+=row(x0,112,w,14,Math.min(n,3),fA,'drw')+row(x0,126,w,14,Math.min(n,3),fA,'drw')}
  if(L==='sld'){if(e.three){const t=w/3;o+=door(x0,20,t+4,120,fA,'tall')+door(x0+t-2,20,t+4,120,fB,'tall')+door(x0+2*t-4,20,t+4,120,fA,'tall')}else o+=door(x0,20,w/2+6,120,fA,'tall')+door(x0+w/2-6,20,w/2+6,120,fA,'tall',e.mir?'mir':null);o+=`<rect x="${x0}" y="20" width="${w}" height="3" fill="#8b9196"/><rect x="${x0}" y="137" width="${w}" height="3" fill="#8b9196"/>`}
  if(L==='walk'){const cl=['#e9d8c4','#5e7a8f','#c76b5a','#f2efe9','#3c4a3e','#d6b56d'];o+=`<rect x="${x0}" y="20" width="${w}" height="120" fill="${fA}" stroke="#00000040"/><rect x="${x0+5}" y="24" width="${w-10}" height="112" fill="#000" fill-opacity=".22"/><rect x="${x0+8}" y="34" width="82" height="2" fill="#8b9196"/>`+cl.map((k,i)=>`<rect x="${x0+12+i*12}" y="36" width="9" height="${40+(i%3)*8}" rx="2" fill="${k}"/>`).join('')+[0,1,2,3].map(i=>`<rect x="${x0+100}" y="${44+i*24}" width="${w-108}" height="3" fill="${fA}"/><rect x="${x0+106+(i%2)*14}" y="${33+i*24}" width="18" height="11" fill="${cl[(i+2)%6]}"/>`).join('')+row(x0+8,110,84,26,2,fA,'drw')}
  if(L==='dress')o+=(e.am?`<path d="${arch(168,30,44,64)}" fill="url(#g${u})" stroke="#b9a68c" stroke-width="3"/>`:`<ellipse cx="190" cy="66" rx="22" ry="28" fill="url(#g${u})" stroke="#b9a68c" stroke-width="3"/>`)+`<rect x="152" y="98" width="76" height="6" fill="#d9d2c8" stroke="#00000030"/>${row(154,104,72,17,2,fA,'drw')}${row(154,121,72,17,2,fA,'drw')}`;
 }
 else{
  if(['wall','slat','tvarch'].includes(L)){const pf=e.mb?`url(#m${u})`:L==='slat'?e.c:(e.wc||fA);o+=`<rect x="36" y="12" width="168" height="98" fill="${pf}"/>`;if(L==='slat')for(let x=40;x<204;x+=7)o+=`<rect x="${x}" y="12" width="3.5" height="98" fill="#000" fill-opacity=".18"/>`;if(L==='tvarch')o+=`<path d="${arch(66,18,108,92)}" fill="${e.c}"/><path d="${arch(66,18,108,92)}" fill="#000" fill-opacity=".08"/>`;if(e.led)o+=glow(36,12,98,0)+glow(204,12,98,0)}
  if(e.sh)o+=`<rect x="44" y="24" width="40" height="4" fill="${fA}"/><rect x="156" y="24" width="40" height="4" fill="${fA}"/><rect x="50" y="14" width="10" height="10" rx="5" fill="#c9a54a"/><rect x="166" y="12" width="6" height="12" fill="#5e7a8f"/><rect x="174" y="15" width="6" height="9" fill="#c76b5a"/>`;
  if(L==='disp')for(const x of [14,190]){o+=`<rect x="${x}" y="20" width="36" height="120" fill="${fA}" stroke="#00000040"/>`+(e.ar?`<path d="${arch(x+4,24,28,84)}" fill="url(#g${u})" stroke="#9a8f80"/>`:`<rect x="${x+4}" y="24" width="28" height="84" fill="url(#g${u})"/>`)+[60,84].map(y=>`<rect x="${x+5}" y="${y}" width="26" height="2" fill="#ffffffb0"/><rect x="${x+11}" y="${y-10}" width="12" height="10" rx="5" fill="#c9a54a"/>`).join('')+door(x,112,36,28,fA,'drw')}
  if(L==='book')for(const x of [14,192]){o+=`<rect x="${x}" y="20" width="34" height="120" fill="${fA}" stroke="#00000040"/>`;[48,74,100].forEach((y,i)=>{o+=(e.ar&&i===0?`<path d="${arch(x+3,24,28,24)}" fill="#000" fill-opacity=".18"/>`:`<rect x="${x+3}" y="${y-22}" width="28" height="22" fill="#000" fill-opacity=".16"/>`)+[0,1,2].map(k=>`<rect x="${x+6+k*7}" y="${y-16+k*2}" width="5" height="${16-k*2}" fill="${['#5e7a8f','#c76b5a','#3c4a3e'][k]}"/>`).join('')});o+=door(x,104,34,36,fA,'tall')}
  o+=`<rect x="80" y="38" width="80" height="46" rx="2" fill="#151515"/><rect x="83" y="41" width="74" height="40" fill="#24313d"/><path d="M86 76L120 48" stroke="#fff" stroke-opacity=".08" stroke-width="8"/>`;
  const side=L==='disp'||L==='book',fly=['flt','slat','wall','tvarch'].includes(L),fy=L==='low'?108:fly?100:110,x0=side?56:30,w=side?128:180,h=L==='low'?30:24;
  if(fly)o+=`<ellipse cx="120" cy="${fy+h+16}" rx="${w/2-10}" ry="3" fill="#00000022"/>`;
  o+=row(x0,fy,w,h,4,fA,h<28?'drw':'low');
  if(e.led&&fly)o+=glow(x0,fy+h+2,w,1);
  if(!fly)o+=`<rect x="${x0+4}" y="${fy+h}" width="4" height="${140-fy-h}" fill="#555"/><rect x="${x0+w-8}" y="${fy+h}" width="4" height="${140-fy-h}" fill="#555"/>`;
 }
 return o+'</svg>'}
function doorSw(e,mat,prof,u,opt){ /* satu pintu dekat, 44x58 */
 opt=opt||{};const lk=look(mat,e,prof);const col=opt.col||{c:e.c,w:e.w};
 const c=(lk.paint&&col.w)?(e.p||'#e6dccd'):col.c,wood=col.w&&lk.wood&&!lk.paint;
 const hd=opt.hd||{k:e.hl?'hl':'bar',c:e.h||'#3a3530'};
 const tx=col.tex&&lk.k!=='gls'?col.tex:'';
 let fill=tx?`url(#st${u})`:wood?`url(#sw${u})`:c,s=`<svg viewBox="0 0 44 58" aria-hidden="true"><defs>${tx?`<pattern id="st${u}" width="44" height="58" patternUnits="userSpaceOnUse"><rect width="44" height="58" fill="${c}"/><image href="${tx}" width="44" height="58" preserveAspectRatio="xMidYMid slice"/></pattern>`:''}<pattern id="sw${u}" width="7" height="40" patternUnits="userSpaceOnUse"><rect width="7" height="40" fill="${c}"/><path d="M1.5 0q2 20 0 40M5 0q-1.5 20 1 40" stroke="#3b2416" stroke-opacity=".22" fill="none"/></pattern><linearGradient id="sg${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef7f9"/><stop offset="1" stop-color="#93b9c3"/></linearGradient></defs>`;
 const ins=`<rect x="8" y="8" width="28" height="42" fill="#000" fill-opacity=".05" stroke="#00000055" stroke-width="1.3"/>`;
 if(lk.k==='gls')s+=`<rect x="1" y="1" width="42" height="56" rx="2" fill="#a9aeb3"/><rect x="4" y="4" width="36" height="50" fill="url(#sg${u})"/><path d="M8 48L36 10" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>`;
 else if(lk.k==='alu')s+=`<rect x="1" y="1" width="42" height="56" rx="2" fill="#b4b9be"/><rect x="4" y="4" width="36" height="50" fill="${fill}"/>`+(lk.ashk?ins:'');
 else{s+=`<rect x="1" y="1" width="42" height="56" rx="2" fill="${fill}" stroke="#00000040"/>`;if(lk.k==='shk')s+=ins;if(lk.gloss)s+=`<polygon points="1,57 26,1 36,1 11,57" fill="#fff" opacity=".28"/>`}
 s+=handleSvg(hd,1,1,42,56,false).replace(/width="2.4" height="14"/,'width="2.6" height="16"');
 return s+'</svg>'}
function profFront(k){const ln='fill="none" stroke="#5a4a3a" stroke-width="1.3"';let s=`<rect x="13" y="2" width="44" height="54" rx="1.5" fill="#e9dfd1" stroke="#8a7a68"/>`;const i=k==='nipis'?3:6;
 if(k==='arch')s+=`<path d="M${13+i} ${56-i}V${2+i+19}A${22-i} ${22-i} 0 0 1 ${57-i} ${2+i+19}V${56-i}Z" ${ln}/>`;else s+=`<rect x="${13+i}" y="${2+i}" width="${44-2*i}" height="${54-2*i}" ${ln}/>`;
 if(k==='double')s+=`<rect x="${13+i+4}" y="${2+i+4}" width="${44-2*i-8}" height="${54-2*i-8}" ${ln}/>`;
 if(k==='bevel')s+=`<rect x="${13+i+5}" y="${2+i+5}" width="${44-2*i-10}" height="${54-2*i-10}" ${ln}/><path d="M19 8L24 13M51 8L46 13M19 50L24 45M51 50L46 45" stroke="#5a4a3a"/>`;
 if(k==='bead')for(let x=13+i+4;x<57-i-1;x+=4)s+=`<path d="M${x} ${2+i+1}V${56-i-1}" stroke="#5a4a3a" stroke-opacity=".45"/>`;
 return s}
window.MYRDraw={art,doorSw,profFront,look,handleSvg};
})();
