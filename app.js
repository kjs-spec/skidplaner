const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const slug=s=>s.toLowerCase().replace(/[åä]/g,'a').replace(/[öø]/g,'o').replace(/æ/g,'ae').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* ---- land: avgörs när sidan laddas. En orts länk går först, sedan ?land=, sedan senaste valet ---- */
const rad=(raw,g)=>raw.split('\n').map(l=>{const a=l.split('|'),n=v=>v===''?null:+v;return{n:a[0],id:slug(a[0]),k:a[1],l:a[2],lat:+a[3],lon:+a[4],li:n(a[5]),ba:n(a[6]),fh:n(a[7]),to:n(a[8]),sn:a[9],u:a[10]=='U',web:a[11],os:+a[12]||0,q:9,t:[],...g[a[0]],l:a[2]}});
const ALLA={se:rad(RAW,G),no:rad(NRAW,NG)},HASH=()=>{try{return decodeURIComponent(location.hash.slice(1))}catch(e){return''}},iland=id=>Object.keys(ALLA).find(k=>ALLA[k].some(r=>r.id==id));
const LAGT=(()=>{try{return JSON.parse(localStorage.skidplaner||localStorage.skidguiden||'{}')}catch(e){return{}}})();
const LD=(()=>{const p=new URLSearchParams(location.search).get('land');return iland(HASH())||(ALLA[p]?p:ALLA[LAGT.land]?LAGT.land:'se')})(),NO=LD=='no',AN=NO?'se':'no',R=ALLA[LD],GG=NO?NG:G,ME=NO?NMER:MER,FA=NO?NFAKTA:FAKTA,LO=NO?NLOV:LOV,STAD=NO?NSTAD:CITY,LN=NO?'Norge':'Sverige';
const by=Object.fromEntries(R.map(r=>[r.id,r]));
const LIVE=/\.github\.io$|^localhost$|^127\./.test(location.hostname);
let S={city:'Göteborg',fav:[],cmp:['are','lindvallen','idre-fjall'],trip:{o:'salen',days:6,vux:2,ung:2,bo:1800,hy:250,mat:900,mil:25},ck:{}};
S={...S,...LAGT};const SE={cmp:S.cmp,o:S.trip.o};if(NO){S.cmp=S.no?.cmp||['trysil','hemsedal','hafjell'];S.trip={...S.trip,o:S.no?.o||'trysil'}}S.land=LD;
const keep=()=>{try{localStorage.skidplaner=JSON.stringify(NO?{...S,cmp:SE.cmp,trip:{...S.trip,o:SE.o},no:{cmp:S.cmp,o:S.trip.o}}:S)}catch(e){}};
const MP='Min plats';if(S.pos)CITY[MP]=S.pos;if(!CITY[S.city])S.city='Göteborg';
const fran=()=>S.city==MP?'din plats':S.city,orig=()=>S.city==MP?'':'&origin='+encodeURIComponent(S.city);
const cit=()=>`<option ${S.city==MP?'selected':''}>${MP}</option>`+Object.keys(CITY).filter(c=>c!=MP).map(c=>`<option ${c==S.city?'selected':''}>${c}</option>`).join('');if(!by[S.trip.o])S.trip.o=NO?'trysil':'lindvallen';S.cmp=S.cmp.filter(i=>by[i]);
const nf=v=>Math.round(v).toLocaleString('sv-SE'),kr=v=>nf(v)+' kr',nn=(v,e='')=>v==null?'Uppgift saknas':nf(v)+e;
/* till Norge går vägen oftast via Oslo, så då räknas sträckan dit plus vägen därifrån */
const km=(r,c)=>{if(!c){c=CITY[S.city];if(r.os&&r.id!='trysil'&&c[0]<61.5&&c[1]>10.9){const v=rak({lat:59.91,lon:10.75},c)*.92+r.os;return r.id=='oppdal'?Math.min(v,rak(r,c)*1.1):v}}return rak(r,c)*(r.os&&!(c[1]>10.9&&r.id=='trysil')?1.12:1)};
const rak=(r,c)=>{const p=Math.PI/180,a=.5-Math.cos((r.lat-c[0])*p)/2+Math.cos(c[0]*p)*Math.cos(r.lat*p)*(1-Math.cos((r.lon-c[1])*p))/2;return 12742*Math.asin(Math.sqrt(a))*1.28};
const av=k=>k<20?Math.max(1,Math.round(k))+' km':nf(k/10)+' mil';
const tid=k=>{const h=k/(NO?70:78);return h<1?Math.max(10,Math.round(h*6)*10)+' min':(Math.round(h*2)/2).toLocaleString('sv-SE')+' tim'};
const src=a=>a.map(k=>`<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`).join(', ');
const ext=(u,t,c='b')=>`<a class="${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`;
const gm=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const osk=r=>`https://openskimap.org/#13/${r.lat}/${r.lon}`;
let tt;const toast=t=>{$('#to').textContent=t;$('#to').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('#to').hidden=true,2200)};
/* ---- karta: egen vektorkarta, eller Leaflet med pistlager när sidan ligger på egen adress ---- */
const X=NO?lon=>(lon-4.3)*50:lon=>(lon-10.5)*46,Y=NO?lat=>(71.4-lat)*100:lat=>(69.3-lat)*100,VY=NO?[0,820,460,520]:[0,0,660,1410],NS='http://www.w3.org/2000/svg';
const pth=a=>'M'+a.map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')+'z';
const col=r=>r.u?'var(--mu)':'var(--blu)';
class VK{
 constructor(el,cb){this.el=el;this.cb=cb;el.innerHTML='';const s=this.s=document.createElementNS(NS,'svg');s.setAttribute('class','m');s.innerHTML=`<path class="la" d="${pth(NO?NLAND:LAND)}${NO?'':ISL.map(pth).join('')}"/><path class="lk" d="${NO?'':LAKE.map(pth).join('')}"/><g></g>`;el.append(s);this.g=$('g',s);
  const z=document.createElement('div');z.className='zo';z.innerHTML='<button aria-label="Zooma in">+</button><button aria-label="Zooma ut">−</button><button aria-label="Visa alla orter">⤢</button>';el.append(z);const b=$$('button',z);b[0].onclick=()=>this.zoom(.6);b[1].onclick=()=>this.zoom(1.7);b[2].onclick=()=>this.all();
  this.pts=new Map();this.v=[...VY];
  s.onpointerdown=e=>{this.pts.set(e.pointerId,[e.clientX,e.clientY]);this.mv=0};
  s.onpointermove=e=>{const o=this.pts.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY],k=this.k();if(this.pts.size==1){this.v[0]-=(n[0]-o[0])*k;this.v[1]-=(n[1]-o[1])*k;this.mv+=Math.hypot(n[0]-o[0],n[1]-o[1]);if(this.mv>6)try{s.setPointerCapture(e.pointerId)}catch(_){}}
   else{const q=[...this.pts].find(p=>p[0]!=e.pointerId)[1],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);this.mv=9;this.zoom(d(o,q)/Math.max(8,d(n,q)),[(n[0]+q[0])/2,(n[1]+q[1])/2],1)}
   this.pts.set(e.pointerId,n);this.draw()};
  s.onpointerup=s.onpointercancel=e=>this.pts.delete(e.pointerId);s.onpointerleave=e=>{if(e.pointerType=='mouse')this.pts.delete(e.pointerId)};
  s.addEventListener('wheel',e=>{e.preventDefault();this.zoom(e.deltaY>0?1.2:.83,[e.clientX,e.clientY])},{passive:false});
  s.onclick=e=>{const p=e.target.closest('.pin');if(p&&this.mv<7)this.cb&&this.cb(by[p.dataset.id])};
  new ResizeObserver(()=>{if(el.clientWidth){this.fix();this.draw()}}).observe(el)}
 k(){return this.v[2]/this.el.clientWidth}
 fix(){const w=this.el.clientWidth,h=this.el.clientHeight;if(!w)return;const c=[this.v[0]+this.v[2]/2,this.v[1]+this.v[3]/2],k=Math.max(this.v[2]/w,this.v[3]/h);this.v=[c[0]-w*k/2,c[1]-h*k/2,w*k,h*k]}
 zoom(f,at){const r=this.s.getBoundingClientRect(),k=this.k(),nk=Math.min(4,Math.max(.03,k*f));at=at||[r.left+r.width/2,r.top+r.height/2];const a=at[0]-r.left,b=at[1]-r.top;this.v=[this.v[0]+a*(k-nk),this.v[1]+b*(k-nk),r.width*nk,r.height*nk];this.draw()}
 all(){this.v=[...VY];this.fix();this.draw()}
 at(r,sp){this.v=[X(r.lon)-sp/2,Y(r.lat)-sp/2,sp,sp];this.fix();this.draw()}
 me(p){this.mp=p;this.draw()}
 set(p,home){this.p=[...p].sort((a,b)=>a.q-b.q);this.home=home;this.fix();this.draw()}
 draw(){if(!this.p||!this.el.clientWidth)return;this.s.setAttribute('viewBox',this.v.map(n=>n.toFixed(2)).join(' '));const k=this.k(),bx=[],o=[];
  for(const r of this.p){const x=(X(r.lon)-this.v[0])/k,y=(Y(r.lat)-this.v[1])/k;if(x<-20||y<-20||x>this.el.clientWidth+20||y>this.el.clientHeight+20)continue;const big=r.id==this.home||r.q<3,R0=big?7:4.5,w=r.n.length*6.9+10;let left=x+w+12>this.el.clientWidth,a=left?[x-w-8,y-8,w,17]:[x+8,y-8,w,17],lab='';
   if((k<.35||r.q<5)&&!bx.some(b=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1])){bx.push(a);lab=`<text x="${left?-R0-4:R0+4}" y="4" ${left?'text-anchor="end"':''}>${r.n}</text>`}
   bx.push([x-5,y-5,10,10]);
   o.push(`<g class="pin" data-id="${r.id}" transform="translate(${X(r.lon)} ${Y(r.lat)}) scale(${k})"><circle r="17" fill="transparent" style="stroke:none"/><circle r="${R0}" style="fill:${col(r)}"/>${lab}</g>`)}
  this.g.innerHTML=o.reverse().join('')+(this.mp?`<g transform="translate(${X(this.mp[1])} ${Y(this.mp[0])}) scale(${k})" pointer-events="none"><circle r="9" fill="#fff"/><circle r="6" fill="#c42a18"/><text y="-13" text-anchor="middle" style="font:700 12px Overpass,sans-serif;fill:var(--ink);paint-order:stroke;stroke:var(--land);stroke-width:4px">Du är här</text></g>`:'')}}
let LP;const leaf=()=>LP||(LP=new Promise((ok,no)=>{const c=document.createElement('link');c.rel='stylesheet';c.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';document.head.append(c);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';s.onload=()=>ok(window.L);s.onerror=()=>{LP=null;no()};document.head.append(s)}));
const cv=v=>{const d=document.createElement('i');d.style.color=v;document.body.append(d);const c=getComputedStyle(d).color;d.remove();return c};
class LK{
 constructor(el,cb){el.innerHTML='';this.cb=cb;const L=window.L,m=this.m=L.map(el,{zoomControl:false,scrollWheelZoom:true});L.control.zoom({position:'topright'}).addTo(m);m.attributionControl.setPrefix('');
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(m);
  L.tileLayer('https://tiles.opensnowmap.org/pistes/{z}/{x}/{y}.png',{minZoom:9,maxZoom:18,attribution:'Pister: <a href="https://www.opensnowmap.org" target="_blank" rel="noopener">OpenSnowMap</a>'}).addTo(m);
  this.g=L.layerGroup().addTo(m);this.all();new ResizeObserver(()=>el.clientWidth&&m.invalidateSize()).observe(el)}
 all(){this.m.fitBounds(NO?[[58.5,5.6],[62.9,12.6]]:[[55.3,11],[68.6,23.8]])}
 at(r,sp,z){this.m.setView([r.lat,r.lon],z||(sp<20?14:10))}
 me(p){this.mm&&this.mm.remove();this.mm=p&&window.L.circleMarker(p,{radius:8,color:'#fff',weight:3,fillColor:'#c42a18',fillOpacity:1,interactive:false}).bindTooltip('Du är här',{permanent:true,direction:'top',offset:[0,-8],className:'lt'}).addTo(this.m)}
 set(p,home){this.g.clearLayers();[...p].reverse().forEach(r=>{const big=r.id==home||r.q<3;window.L.circleMarker([r.lat,r.lon],{radius:big?9:6,color:'#fff',weight:2,fillColor:cv(col(r)),fillOpacity:1}).bindTooltip(r.n,{className:'lt'}).on('click',()=>this.cb&&this.cb(r)).addTo(this.g)})}}
async function mk(el,cb){if(LIVE)try{await leaf();return new LK(el,cb)}catch(e){}return new VK(el,cb)}
/* ---- hitta ---- */
if(NO){$('#v-hitta h1').textContent='Planera skidresan i Norge';$('#hp').textContent='De 20 största skidorterna, från Sirdal i söder till Oppdal i norr. Priser, premiärer och pister för vintern 2026/27.';$('#lsl').firstChild.data='Fylke';$('#so2').options[0].text='Störst först';$('#q').placeholder='Till exempel Hemsedal';$('#pbt').textContent='Vuxen, en dag, högsäsong 2026/27. Omräknat från norska kronor.';$('#fbt').textContent='Alla 20, i meter från topp till dal.'}else $('#cn').textContent=R.length;
$('#sen').textContent=ALLA.se.length;
(()=>{const P=R.filter(r=>r.q<3&&r.to).sort((a,b)=>a.lat-b.lat),W=1500,H=300,st=(W-110)/(P.length-1),y=m=>262-m*(NO?.138:.158);let h='',tx='',lx=-99;
 P.forEach((r,i)=>{const x=55+i*st,t=y(r.to),b=y(r.to-r.fh),w=30+r.to*.035,f=(b-t)/(262-t),L=(a,s)=>`${(x+s*w*a).toFixed(1)}`;
 h+=`<a href="#${r.id}" data-id="${r.id}" aria-label="${r.n}, topp ${r.to} meter, fallhöjd ${r.fh} meter"><path class="ba" d="M${x-w} 262L${x} ${t.toFixed(1)}L${x+w} 262z"/><path class="pk" d="M${x} ${t.toFixed(1)}L${L(f,1)} ${b.toFixed(1)}l${(-w*f*.5).toFixed(1)} -5 ${(-w*f*.5).toFixed(1)} 6 ${(-w*f*.5).toFixed(1)} -6L${L(f,-1)} ${b.toFixed(1)}z"/><path class="sk" d="M${x} ${t.toFixed(1)}L${L(f,1)} ${b.toFixed(1)}l${(-w*f*.5).toFixed(1)} -5z"/><path class="ou" d="M${x-w} 262L${x} ${t.toFixed(1)}L${x+w} 262"/></a>`;if(x-lx>82){lx=x;tx+=`<text x="${x}" y="${(t-8).toFixed(1)}" text-anchor="middle" pointer-events="none">${r.n.replace('SkiBikeHike ','').split(' och ')[0]}</text>`}});h+=tx;
 $('#rng').innerHTML=`<svg viewBox="0 36 ${W} ${H-36}"><rect class="bo" y="258" width="${W}" height="42"/>${h}<text class="g" x="20" y="284">Söder</text><text class="g" x="${W-20}" y="284" text-anchor="end">Norr</text></svg>`})();
function liftkarta(){const c=Math.cos(57.82*Math.PI/180),px=p=>[(p[0]-13.4045)*c*60000+20,(57.8243-p[1])*60000+24];
 return `<svg viewBox="0 0 390 385" role="img" aria-label="Liftarnas läge i Ulricehamn" style="width:100%;height:auto;background:var(--sea);border-radius:10px;display:block">${[...Array(9)].map((_,i)=>`<path d="M${40+i*42} 0Q${95+i*38} 190 ${120+i*36} 385" fill="none" stroke="var(--land)" stroke-width="2" opacity=".8"/>`).join('')}${SBH.map(([n,a,b],i)=>{const p=px(a),q=px(b),s=i<3;return `<path d="M${p}L${q}" stroke="var(--red)" stroke-width="3.500"/><circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--ink)"/><circle cx="${q[0]}" cy="${q[1]}" r="5" fill="var(--ink)"/><text x="${s?p[0]+10:n=='Vist'?p[0]-62:(p[0]*.45+q[0]*.55)+8}" y="${s?p[1]+5:n=='Vist'?p[1]+8:(p[1]*.45+q[1]*.55)-9}" style="font:700 13px Overpass,sans-serif;fill:var(--ink);paint-order:stroke;stroke:var(--sea);stroke-width:4px">${n}</text>`}).join('')}</svg><p class="mu sm">Liftarna i rätt läge, dalstationerna till höger. Norr är uppåt. Data © OpenStreetMap, ODbL.</p>`}
function nu(){const d=new Date(),y=d.getFullYear(),m=d.getMonth()+1,g=d.getDate(),v=d.getDay(),t=y*1e4+m*100+g;if(t<20261221||t>20270331)return 'Se öppettiderna innan du åker.';
 if(t==20261224)return '<b>I dag, julafton: stängt.</b>';const lov=t<=20270110||(t>=20270215&&t<=20270228);if(!lov&&(v==1||v==2))return '<b>I dag: stängt</b> enligt ordinarie öppettider.';
 const kv=(v==3||v==5)&&![20261223,20261225,20270101].includes(t);return `<b>I dag: 9–${kv?20:16}</b> enligt ordinarie öppettider. Väder och snö kan ändra dem.`}
$('#ci').innerHTML=cit();
$('#ls').innerHTML=`<option value="">Hela ${LN}</option>`+[...new Set(R.map(r=>r.l))].sort((a,b)=>a.localeCompare(b,'sv')).map(l=>`<option>${l}</option>`).join('');
const TG={...T,sno2:'Konstsnö',stor:'Minst 300 m fallhöjd',sak:'Dölj osäkra',fav:'Mina sparade'};if(NO){delete TG.sak;Object.keys(T).forEach(k=>k!='dag'&&!R.some(r=>r.t.includes(k))&&delete TG[k])}let tags=new Set,max=24;
$('#tg').innerHTML=Object.entries(TG).map(([k,v])=>`<button data-t="${k}" aria-pressed="false">${v}</button>`).join('');
const ok=(r,t)=>t=='sno2'?r.sn=='J':t=='stor'?r.fh>=300:t=='sak'?!r.u:t=='fav'?S.fav.includes(r.id):t=='dag'?km(r)<=260:r.t.includes(t);
const hem=(r,c='b')=>r.web?ext('https://'+(r.web=='skibikehike.se'?'':'www.')+r.web,'Hemsida',c):ext('https://www.google.com/search?q='+encodeURIComponent(r.n.split(',')[0]+' '+r.k+(NO?' skisenter':' skidbacke hemsida')),'Sök hemsida',c);
/* tecknade landskap: slumpade ur ortens namn, höjden följer fallhöjden. Låga backar blir skogsåsar med pist, högre blir fjäll. */
let gid=0;const bild=(r,wd)=>{const f=LIVE&&FOTO[r.id];return `<div class="bi${f&&f.nd?' nd':''}"${f&&f.nd?` style="--r0:${f.pos}"`:''}>${prof(r,wd)}${f?`<img src="${f.src}" alt="${f.txt}" loading="lazy" ${f.nd?'':`style="object-position:${f.pos}"`} onerror="this.parentNode.classList.add('nf');this.remove()">`:''}</div>`};
const PAL=[['#9ccdec','#eff8fd','#b9d9ec','#8dbad8','#fff','#a3cfea','#1d4f70','#0f3a56'],['#86a9cf','#fbe2d2','#c0bcd6','#8f9cc0','#fff8f3','#aebbdc','#2c4d70','#163650'],['#1c4468','#a5c8e0','#6d9abb','#47779b','#eaf4fb','#86b1cf','#173f5e','#0a263b'],['#b9d3e2','#f6f9fb','#cfdee7','#a4bfcf','#fff','#b8d1e0','#315d78','#16405a']];
function prof(r,wd){let s=7;for(const c of r.id)s=(s*31+c.charCodeAt(0))>>>0;const rn=()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},W=wd?900:400,H=wd?360:240,u=H/240,P=PAL[r.pal??(rn()*4|0)],id='s'+(++gid),n=v=>v.toFixed(1),
 jag=(x0,y0,x1,y1,k,a)=>{const o=[];for(let i=0;i<=k;i++){const e=i&&i<k?(rn()-.5)*a:0,t=i/k;o.push([x0+(x1-x0)*t+e*.5,y0+(y1-y0)*t+e])}return o},
 pt=a=>a.map(p=>n(p[0])+' '+n(p[1])).join('L'),as=(y,a,c,op=1)=>{const o=[];let x=-20,v=y;while(x<W+40){v+=(rn()-.5)*a;v=Math.max(y-a*1.6,Math.min(y+a,v));o.push([x,v]);x+=(14+rn()*22)*u}return `<path d="M-20 ${H+5}L${pt(o)}L${W+40} ${H+5}z" fill="${c}" opacity="${op}"/>`},
 gran=(x,y,h)=>`M${n(x)} ${n(y-h)}l${n(h*.24)} ${n(h*.5)}h${n(-h*.1)}l${n(h*.18)} ${n(h*.52)}h${n(-h*.64)}l${n(h*.18)} ${n(-h*.52)}h${n(-h*.1)}z`,
 topp=(x,h,w)=>{const b=H+4,t=b-h,L=jag(x,t,x-w,b,8,h*.09),Q=jag(x,t,x+w*.95,b,8,h*.09),C=jag(x,t,x+w*(.05+rn()*.2),b,7,h*.2);return `<path d="M${pt(L)}L${pt(C.reverse())}z" fill="${P[4]}"/><path d="M${pt(C)}L${pt(Q)}z" fill="${P[5]}"/>`};
 let g=`<rect width="${W}" height="${H}" fill="url(#${id})"/>`,fh=r.fh||60,x=W*(.36+rn()*.28),bas=H*.86;g+=as(H*.56,16*u,P[2],.8)+as(H*.67,14*u,P[3],.75);
 if(fh>=180){const h=(128+Math.min(1,(fh-180)/520)*66)*u,sd=rn()>.5?1:-1;g+=topp(x+sd*h*(.95+rn()*.3),h*(.62+rn()*.14),h*1.05)+topp(x-sd*h*(1.1+rn()*.4),h*(.5+rn()*.14),h*.95)+topp(x,h,h*1.12)}
 else{const h=(66+fh/180*50)*u,b=H*.95,w=h*2.9,yy=X=>b-h*Math.exp(-(((X-x)/(w*.52))**2));let d='',e='';for(let X=-20;X<=W+20;X+=10)d+=`L${X} ${n(yy(X))}`;for(let k=0;k<(wd?90:58);k++){const X=rn()*W,o=rn()*.75,y=yy(X)+(b-yy(X))*o;if(Math.abs(X-x)>h*(.05+.3*((y-b+h)/h)))e+=gran(X,y+4*u,(8+o*9)*u)}
  g+=`<path d="M-20 ${H}${d}L${W+20} ${H}z" fill="${P[6]}"/><path d="${e}" fill="${P[7]}" opacity=".75"/><path d="M${n(x-h*.05)} ${n(b-h+1)}C${n(x+h*.2)} ${n(b-h*.7)} ${n(x-h*.34)} ${n(b-h*.45)} ${n(x-h*.34)} ${n(b+6)}H${n(x+h*.36)}C${n(x+h*.12)} ${n(b-h*.4)} ${n(x+h*.42)} ${n(b-h*.72)} ${n(x+h*.05)} ${n(b-h+1)}z" fill="${P[4]}"/>`}
 let f='',y=bas;for(let X=-6;X<W+10;X+=(5+rn()*8)*u){const kant=Math.abs(X-W/2)/(W/2);f+=gran(X,bas+(12+rn()*7)*u,(9+rn()*10+kant*kant*20)*u)}
 g+=(fh>=180?`<path d="${f}" fill="${P[7]}"/>`:'')+`<path d="M-5 ${n(bas+14*u)}Q${n(W*.3)} ${n(bas+4*u)} ${n(W*.55)} ${n(bas+15*u)}T${W+5} ${n(bas+10*u)}V${H+5}H-5z" fill="${P[4]}"/>`;
 return `<svg class="tb" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${P[0]}"/><stop offset=".75" stop-color="${P[1]}"/></linearGradient></defs>${g}</svg>`}
const omsl=(k,b,h)=>LIVE?`<img src="${OMSL[k].src.replace('w=1000','w='+b)}" alt="" style="object-position:${h&&OMSL[k].hp||OMSL[k].pos}" onerror="this.remove()">`:'',foto=k=>LIVE?`${OMSL[k].sida?`Foto: <a href="${OMSL[k].sida}" target="_blank" rel="noopener">${OMSL[k].av}</a>`:'Foto av '+OMSL[k].av}`:'';
$('#hb').innerHTML=prof({id:'fjallet-pa-forsta-sidan',fh:560,pal:2},1)+omsl(LD,1900,1);$('#hf').innerHTML=foto(LD);$('#hf').hidden=!LIVE;
$$('.lv').forEach(e=>{const k=e.dataset.k;$('.bg',e).innerHTML=prof({id:'land-'+k,fh:560,pal:k=='se'?1:0},1)+omsl(k,1200);$('.fo',e).innerHTML=foto(k)});
$('#hs').onclick=()=>$('#so').click();
function list(){const q=$('#q').value.trim().toLowerCase(),l=$('#ls').value,s=$('#so2').value;let a=R.filter(r=>(!q||(r.n+' '+r.k+' '+r.l).toLowerCase().includes(q))&&(!l||r.l==l)&&[...tags].every(t=>ok(r,t)));
 const F={q:(a,b)=>NO?R.indexOf(a)-R.indexOf(b):a.q-b.q||(b.fh||0)-(a.fh||0),km:(a,b)=>km(a)-km(b),fh:(a,b)=>(b.fh||0)-(a.fh||0),ba:(a,b)=>(b.ba||0)-(a.ba||0),d:(a,b)=>(a.d||1e9)-(b.d||1e9),n:(a,b)=>a.n.localeCompare(b.n,'sv')};a.sort(F[s]);
 $('#rc').textContent=a.length?`${a.length} ${a.length==1?'anläggning':'anläggningar'}. Avstånd från ${fran()}. Liftkort gäller en dag, vuxen.`:'Inget matchar. Ta bort ett filter eller sök på något annat.';
 const st=s=='q'&&!q&&!l&&!tags.size,mx=st?max-1:max;
 $('#gr').innerHTML=a.slice(0,mx).map((r,i)=>`<a class="c${st&&!i?' st':''}" href="#${r.id}">${bild(r,st&&!i)}<div class="i"><div class="t"><div><h3>${r.n}</h3><div class="mu sm">${r.k==r.n||r.k==r.l?r.l:r.k+', '+r.l}</div></div>${r.d?`<div class="pr"><span>Liftkort från</span> ${r.d} kr</div>`:''}</div>${r.u?'<div class="un">Osäkert om den är öppen</div>':''}${r.x||ME[r.n]?`<p>${r.x||ME[r.n]}</p>`:'<p></p>'}<div class="k"><span><b>${r.fh?r.fh+' m':'–'}</b> fallhöjd</span><span><b>${r.ba??'–'}</b> ${r.ba==1?'backe':'backar'}</span><span><b>${av(km(r)).replace(' ','</b> ')} bort</span></div></div></a>`).join('');$('#mo').hidden=a.length<=mx}
$('#q').oninput=$('#ls').onchange=$('#so2').onchange=()=>{max=24;list()};
function stad(c){if(c==MP)return plats();S.city=c;nyStad()}
function nyStad(){keep();$('#ci').innerHTML=cit();list();resa();jam();$('.pop')?.remove();BM&&BM.me(S.city==MP&&S.pos)}
function plats(kart){const B=$$('.gps'),slut=(t)=>{B.forEach(b=>{b.disabled=false;b.lastElementChild.textContent='Använd min plats'});if(t){$('#ci').innerHTML=cit();resa();toast(t)}};
 if(!navigator.geolocation)return slut('Din webbläsare kan inte dela platsen. Välj en ort i stället.');B.forEach(b=>{b.disabled=true;b.lastElementChild.textContent='Hämtar platsen …'});
 navigator.geolocation.getCurrentPosition(p=>{const f=v=>Math.round(v*100)/100;S.pos=CITY[MP]=[f(p.coords.latitude),f(p.coords.longitude)];S.city=MP;$('#so2').value='km';max=24;nyStad();slut();const n=R.filter(r=>!r.u).sort((a,b)=>km(a)-km(b))[0];toast(`Närmast dig: ${n.n}, cirka ${av(km(n))}`);if(kart=='h')$('#lista').scrollIntoView();else if(kart&&BM)BM.at({lat:S.pos[0],lon:S.pos[1]},90,8)},
  e=>slut(e.code==1?'Platsen är inte tillåten. Tillåt den i webbläsarens inställningar eller välj en ort.':'Platsen gick inte att hämta. Försök igen eller välj en ort.'),{timeout:15000,maximumAge:300000})}
$('#ci').onchange=e=>stad(e.target.value);$$('.gps').forEach(b=>b.onclick=()=>plats(b.dataset.h?'h':b.dataset.k));$('#mo').onclick=()=>{max+=48;list()};
$('#tg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;tags.has(t)?tags.delete(t):tags.add(t);b.setAttribute('aria-pressed',tags.has(t));max=24;list()};
/* ---- stora kartan ---- */
let BM,bmP,lay='alla';const LY={alla:'Alla',stora:'Större orter',off:'Offpist',barn:'Barnfamilj',langd:'Längdåkning',fav:'Mina sparade'};
$('#ml').innerHTML=Object.entries(LY).map(([k,v])=>`<button data-l="${k}" aria-pressed="${k==lay}">${v}</button>`).join('');
$('#mi').textContent=LIVE?'Zooma in på en ort så visas pister och liftar. Tryck på en punkt för fakta.':'Tryck på en punkt för fakta. Riktiga pister ser du via länken till OpenSkiMap på varje ort.';
const lp=()=>R.filter(r=>lay=='alla'||(lay=='stora'?r.q<4:lay=='fav'?S.fav.includes(r.id):r.t.includes(lay)));
function pop(r){$('.pop')?.remove();const d=document.createElement('div');d.className='pop';d.innerHTML=`<button class="x" aria-label="Stäng">×</button>${bild(r)}<div class="pi"><h3>${r.n}</h3><p class="sm" style="margin:.3em 0 .7em">${r.fh?r.fh+' m fallhöjd, ':''}${r.ba??'–'} backar. ${av(km(r))} från ${fran()}.</p><div class="row"><a class="b p" href="#${r.id}">Visa allt</a>${ext(osk(r),'Pister')}</div></div>`;$('.x',d).onclick=()=>d.remove();$('#big').append(d)}
function big(){if(!bmP)bmP=mk($('#big'),pop).then(m=>{BM=m;m.set(lp());m.me(S.city==MP&&S.pos);return m});return bmP}
$('#ml').onclick=e=>{const b=e.target.closest('button');if(!b)return;lay=b.dataset.l;$$('#ml button').forEach(x=>x.setAttribute('aria-pressed',x==b));BM&&BM.set(lp());if(!lp().length)toast('Du har inte sparat någon ort än')};
/* ---- jämför ---- */
const opt=(sel,f=()=>1)=>[...R].filter(f).sort((a,b)=>a.n.localeCompare(b.n,'sv')).map(r=>`<option value="${r.id}" ${r.id==sel?'selected':''}>${r.n}</option>`).join('');
function jam(){$('#jv').innerHTML=S.cmp.map(i=>`<button class="b" data-rm="${i}" aria-label="Ta bort ${by[i].n}">${by[i].n} ×</button>`).join('')+(S.cmp.length<4?`<select id="ja" style="width:auto;max-width:100%" aria-label="Lägg till ort"><option value="">Lägg till ort</option>${opt()}</select>`:'');
 const c=S.cmp.map(i=>by[i]),rw=[['Fallhöjd',r=>nn(r.fh,' m')],['Toppen över havet',r=>nn(r.to,' m')],['Backar',r=>nn(r.ba)],['Liftar',r=>nn(r.li)],['Konstsnö',r=>r.sn=='J'?'Ja':r.sn=='N'?'Nej':'Okänt'],['Liftkort från (en dag, vuxen)',r=>r.d?kr(r.d):'Okänt'],[NO?'Veckokort vuxen':'Sex dagar vuxen',r=>r.v?kr(r.v):'Okänt'],['Säsong',r=>r.p||'Okänt'],['Från '+fran(),r=>`${av(km(r))}, cirka ${tid(km(r))}`],['Hemsida',r=>hem(r,'')],['Passar',r=>r.t.map(t=>T[t]).join(', ')||'Lokal backe']];
 $('#jt').innerHTML=c.length?`<div class="tw"><table style="--n:${c.length}"><thead><tr><td></td>${c.map(r=>`<th scope="col"><a href="#${r.id}">${bild(r)}${r.n}</a></th>`).join('')}</tr></thead><tbody>${rw.map(([t,f])=>`<tr><th scope="row">${t}</th>${c.map(r=>`<td>${f(r)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p>Lägg till en ort för att börja jämföra.</p>'}
$('#jv').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){S.cmp=S.cmp.filter(i=>i!=b.dataset.rm);keep();jam()}};$('#jv').onchange=e=>{const v=e.target.value;if(v&&!S.cmp.includes(v)){S.cmp.push(v);keep()}jam()};
const bars=(a,f,u)=>{const m=Math.max(...a.map(f));return a.map(r=>`<div class="br"><a href="#${r.id}">${r.n}</a><i style="width:${f(r)/m*100}%;"></i><b>${nf(f(r))} ${u}</b></div>`).join('')};
$('#pb').innerHTML=bars(R.filter(r=>r.d).sort((a,b)=>a.d-b.d),r=>r.d,'kr');$('#ps').innerHTML='Källor: '+src(NO?['kp','kh']:['fr','om','sp']);$('#fb').innerHTML=bars(R.filter(r=>r.fh).sort((a,b)=>b.fh-a.fh).slice(0,20),r=>r.fh,'m');
/* ---- fakta ---- */
$('#fn').innerHTML=FA.map(f=>`<a href="#f-${f.id}">${f.n}</a>`).join('');
$('#fc').innerHTML=FA.map(f=>`<div class="fa" id="f-${f.id}"><h2>${f.n}</h2>${f.a.map(([h,p,s,i])=>`<div class="${i?'im':''}"><h3>${h}</h3>${p.map(x=>`<p>${x}</p>`).join('')}${s.length?`<p class="sm mu">Källa: ${src(s)}</p>`:''}</div>`).join('')}</div>`).join('');
/* ---- min resa ---- */
function resa(){const t=S.trip,r=by[t.o],N=(k,l,m=0,x=99999)=>`<label class="f">${l}<input type="number" inputmode="numeric" data-k="${k}" min="${m}" max="${x}" value="${t[k]}"></label>`;
 $('#rb').innerHTML=`<h3>Räkna på resan</h3><label class="f" style="margin-top:10px">Skidort<select data-k="o">${opt(t.o)}</select></label><div class="g2"><label class="f">Från<select id="rf">${cit()}</select></label>${N('days','Skiddagar',1,14)}${N('vux','Vuxna',0,20)}${N('ung','Barn och ungdomar',0,20)}${N('bo','Boende per natt, kr')}${N('hy','Skidhyra per person och dag, kr')}${N('mat','Mat per dag för alla, kr')}${N('mil','Bilkostnad per mil, kr')}</div>${r.d?'':`<div class="g2">${N('lk','Dagskort vuxen, kr')}</div>`}`;suma()}
function suma(){const t=S.trip,r=by[t.o],d=r.d||+t.lk||0,n=Math.max(1,t.days),one=r.v?(n<=6?Math.min(n*d,r.v):r.v+(n-6)*r.v/6):n*d,lk=one*t.vux+one*.8*t.ung,k=km(r),pe=+t.vux+ +t.ung,nt=n==1?0:n,P=[['Liftkort',lk],['Boende, '+nt+(nt==1?' natt':' nätter'),nt*t.bo],['Skidhyra',n*pe*t.hy],['Mat',n*t.mat],[`Bil tur och retur, ${nf(k/5)} mil`,k/5*t.mil]],s=P.reduce((a,p)=>a+p[1],0);
 const F=['#5bbcf4','#fff','#a9d4ee','#f4c27a','#7f9fb5'];
 $('#rs').innerHTML=`<h3>${r.n}, ${n} ${n==1?'dag':'dagar'}</h3><div class="t">${kr(s)}</div>${pe?`<div class="mu">${kr(s/pe)} per person</div>`:''}<div class="st" aria-hidden="true">${P.map((p,i)=>p[1]?`<i style="flex:${p[1]/s};background:${F[i]}"></i>`:'').join('')}</div>${P.map((p,i)=>`<div class="su"><span><i style="background:${F[i]}"></i>${p[0]}</span><span>${kr(p[1])}</span></div>`).join('')}<p class="mu sm" style="margin:16px 0">En uppskattning. Liftkort är räknade på högsäsong${r.d?'':', med det pris du skriver in'}, och barn och ungdomar på 80 procent. Små barn åker ofta gratis. Boende, hyra, mat och bil är dina egna siffror.${NO?(r.v||n<2?'':' Veckopris saknas här, så dagspriset är räknat gånger antalet dagar. Ett flerdagarskort är oftast billigare.')+' Vägtullar tillkommer.':''}</p><div class="row"><a class="b" href="#${r.id}">Visa skidorten</a>${ext('https://www.google.com/maps/dir/?api=1'+orig()+'&destination='+encodeURIComponent(r.n+', '+r.k+(NO?', Norge':'')),'Vägbeskrivning')}</div>`}
$('#rb').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k||k=='o')return;S.trip[k]=Math.max(0,+e.target.value||0);keep();suma()});
$('#rb').addEventListener('change',e=>{if(e.target.id=='rf')return stad(e.target.value);else if(e.target.dataset.k=='o')S.trip.o=e.target.value;else return;keep();resa()});
$('#rl').innerHTML=`<h3>Loven 2027</h3><div class="tw" style="margin-top:10px"><table>${LO.map(l=>`<tr><th scope="row">${l[0]}<div class="mu sm" style="font-weight:400">${l[1]}</div></th><td>${l[2]}</td></tr>`).join('')}</table></div><p class="sm mu">Avviker mellan kommuner och skolor. Kontrollera er egen skola. Källa: ${src(NO?['kf','sl']:['sl'])}</p><h3 style="margin-top:20px">Sparade orter</h3><div id="fv"></div>`;
const favs=()=>$('#fv').innerHTML=S.fav.length?`<p>${S.fav.map(i=>[i,ALLA[iland(i)]?.find(r=>r.id==i)]).filter(x=>x[1]).map(([i,r])=>`<a href="#${i}">${r.n}</a>`).join(', ')}</p>`:'<p class="mu">Spara en ort från dess sida så hamnar den här.</p>';
$('#rc2').innerHTML='<h3>Packlista</h3>'+(NO?[...NCHECK,...CHECK]:CHECK).map(([h,a])=>`<p style="margin:14px 0 2px"><b>${h}</b></p>`+a.map(x=>`<label><input type="checkbox" data-c="${x}" ${S.ck[x]?'checked':''}><span>${x}</span></label>`).join('')).join('');
$('#rc2').onchange=e=>{S.ck[e.target.dataset.c]=e.target.checked;keep()};
/* ---- en skidort ---- */
const WC=c=>c==0?'Klart':c<3?'Halvklart':c==3?'Mulet':c<50?'Dimma':c<68?'Regn':c<70?'Snöblandat':c<78?'Snö':c<83?'Regnskurar':c<87?'Snöbyar':'Åska';
async function wx(r){const e=$('#wx');if(!e)return;try{const j=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${r.lat}&longitude=${r.lon}${r.to?'&elevation='+r.to:''}&daily=weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum,wind_speed_10m_max&wind_speed_unit=ms&timezone=Europe%2FStockholm&forecast_days=7`)).json();if(!j.daily||!e.isConnected)throw 0;const d=j.daily;
 e.innerHTML=`<div class="we">${d.time.map((t,i)=>`<div><b>${new Date(t+'T12:00').toLocaleDateString('sv-SE',{weekday:'short',day:'numeric'})}</b>${WC(d.weather_code[i])}<br>${Math.round(d.temperature_2m_min[i])} till ${Math.round(d.temperature_2m_max[i])}°<br>${d.snowfall_sum[i]?Math.round(d.snowfall_sum[i])+' cm snö':'Ingen snö'}<br>${Math.round(d.wind_speed_10m_max[i])} m/s</div>`).join('')}</div><p class="mu sm">Prognos för toppen. <a href="https://open-meteo.com/" target="_blank" rel="noopener">Väderdata från Open-Meteo</a>, CC BY 4.0.</p>`}catch(_){if(e.isConnected)e.innerHTML=`<p>Prognosen gick inte att hämta just nu. ${ext('https://www.google.com/search?q='+encodeURIComponent('väder '+r.n),'Sök vädret','')}</p>`}}
let back='start';
/* beskrivning räknad ur listans egna uppgifter */
function om(r){const T=n=>['noll','en','två','tre','fyra','fem','sex','sju','åtta','nio','tio','elva','tolv'][n]||n,o=[],
 fj=r.fh>=250,L=R.filter(x=>x.l==r.l&&x.fh),p=L.filter(x=>x.fh>r.fh).length+1,sp=n=>n==1?'en backe':T(n)+' backar',
 st=Object.entries(STAD).filter(([c])=>c!=MP).map(([c,v])=>[km(r,v),c]).sort((a,b)=>a[0]-b[0]).slice(0,2);
 const a=r.ba&&r.li?`${r.n.split(',')[0]} har ${sp(r.ba)} och ${r.li==1?'en lift':T(r.li)+' liftar'}`:r.li?`${r.n.split(',')[0]} har ${r.li==1?'en lift':T(r.li)+' liftar'}`:'';
 if(a)o.push(a+(r.fh?`, med ${nf(r.fh)} meters fallhöjd${r.to?` från toppen på ${nf(r.to)} meter över havet`:''}`:'')+'.');
 if(r.fh&&L.length>3&&p<=L.length/2)o.push(p==1?`Det är den största fallhöjden i ${r.l} bland de ${L.length} ${NO?'orter som finns med här':'anläggningar som har uppgift'}.`:`I ${r.l} är det nummer ${p} av ${NO?'de ':''}${L.length}${NO?' orterna här':''} i fallhöjd.`);
 if(r.fh)o.push(r.fh<50?'Backen är kort och passar bäst för barn, nybörjare och några åk efter skolan.':r.fh<100?'Det räcker för en rolig kväll eller halvdag, och för träning med klubben.':r.fh<200?'Åken är tillräckligt långa för en hel dag, även för den som är van.':(NO?r.fh>=600:fj)?'Här får man riktigt långa åk.':'Åken är långa nog för flera dagar.');
 if(r.sn=='J')o.push('Snökanoner gör säsongen säkrare när det är kallt men torrt.');if(r.sn=='N')o.push('Här åker man bara på natursnö, så kontrollera läget precis innan du åker.');
 if(NO){const [k,c]=st[0];o.push(`Från Oslo är det ungefär ${nf(r.os/10)} mil med bil${c!='Oslo'&&k<120?`, och närmaste större stad är ${c} (${k<20?'under 2':'cirka '+nf(k/10)} mil)`:''}.`)}else o.push(`Närmaste större städer är ${st.map(([k,c])=>c+' ('+(k<20?'under 2':nf(k/10))+' mil)').join(' och ')}, uppskattat med bil.`);
 if(!r.p&&!r.x)o.push('Små backar öppnar ofta kvällar och helger när snön tillåter. Kontrollera öppettiderna hos anläggningen.');return o.join(' ')}
function visa(r){const sb=r.id=='skibikehike-ulricehamn',nm=r.n.split(',')[0]+' '+(r.n.includes(r.k)?'':r.k)+(NO?' Norge':''),nr=R.filter(x=>x!=r&&!x.u).map(x=>[km(x,[r.lat,r.lon]),x]).sort((a,b)=>a[0]-b[0]).slice(0,4),D=$('#pd');
 D.innerHTML=`<header><button class="x" aria-label="Stäng">×</button></header><div class="hd">${bild(r,1)}${LIVE&&FOTO[r.id]?`<p class="fo">${FOTO[r.id].txt}. ${FOTO[r.id].sida?`Foto: <a href="${FOTO[r.id].sida}" target="_blank" rel="noopener">${FOTO[r.id].av}</a>`:'Foto av '+FOTO[r.id].av}${FOTO[r.id].lic?`, <a href="https://creativecommons.org/licenses/${FOTO[r.id].lic.slice(3,-4).toLowerCase()}/2.0/" target="_blank" rel="noopener">${FOTO[r.id].lic}</a>${FOTO[r.id].nd?"":", beskuren"}`:""}</p>`:""}</div><div class="in"><h2 id="pt">${r.n}</h2><p class="mu" style="margin:8px 0 0">${r.k==r.n||r.k==r.l?r.l:r.k+', '+r.l}</p>${r.u?'<div class="im"><b>Osäkert om anläggningen är öppen.</b> Ring eller sök upp den innan du åker.</div>':''}${r.x||ME[r.n]?`<p class="le">${r.x||ME[r.n]}</p>`:''}${sb?`<p>${nu()}</p>`:''}
 <div class="num"><div><b>${r.fh??'–'}${r.fh?' m':''}</b><span>fallhöjd</span></div><div><b>${r.to??'–'}${r.to?' m':''}</b><span>topp</span></div><div><b>${r.ba??'–'}</b><span>${r.ba==1?'backe':'backar'}</span></div><div><b>${r.li??'–'}</b><span>${r.li==1?'lift':'liftar'}</span></div></div>
 <div class="tv"><aside><div class="bx">${r.d?`<p class="pris"><span>Liftkort från</span> ${kr(r.d)}</p><div class="mu sm">En dag, vuxen${NO?`. Omräknat från ${r.dn} norska kronor`:r.ps?'':'. Pris vecka 8'}</div>${r.ps?`<p class="sm">${r.ps}</p>`:''}`:'<h3>Planera hit</h3>'}
 <dl>${r.v?`<div><dt>${NO?'Veckokort vuxen':'Sex dagar vuxen'}</dt><dd>${kr(r.v)}</dd></div>`:''}${r.p?`<div><dt>Säsong</dt><dd>${r.p}</dd></div>`:''}<div><dt>Från ${fran()}</dt><dd>${av(km(r))}, cirka ${tid(km(r))} med bil</dd></div><div><dt>Snö</dt><dd>${r.sn=='J'?'Konstsnö finns':r.sn=='N'?'Bara natursnö':'Uppgift om konstsnö saknas'}</dd></div></dl>
 <div class="row"><button class="b p" data-a="fav" aria-pressed="${S.fav.includes(r.id)}">${S.fav.includes(r.id)?'Sparad':'Spara'}</button><button class="b" data-a="cmp">Jämför</button><button class="b" data-a="trip">Räkna</button>${hem(r)}</div></div></aside>
 <div class="ma">${r.x&&ME[r.n]?`<p>${ME[r.n]}</p>`:''}<p>${om(r)}</p>${(FLER[r.id]||[]).map(f=>`<figure class="egb"><img src="${f[0]}" alt="${f[1]}" loading="lazy"${f[3]?' style="aspect-ratio:auto"':''}><figcaption>${f[1]}. ${f[3]||'Foto av '+f[2]}</figcaption></figure>`).join('')}${r.f?`<h3>Priser och öppettider</h3><dl>${r.f.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>`:''}${r.w?`<p class="mu sm">${r.w}</p>`:''}
 <h3>Pistkarta</h3>${sb&&!LIVE?liftkarta():LIVE?`<div class="map" id="pm"></div>${sb?'<div style="margin-top:12px">'+liftkarta()+'</div>':''}`:''}<div class="row" style="margin-top:8px">${sb?ext('https://skibikehike.se/skidor/pistkarta/','Officiell pistkarta','ln'):ext('https://www.google.com/search?q='+encodeURIComponent(nm+' pistkarta'),'Officiell pistkarta','ln')}${ext(osk(r),'Pister på OpenSkiMap','ln')}</div>
 ${LIVE?'<h3>Väder i backen</h3><div id="wx"><p class="mu">Hämtar prognosen …</p></div>':''}
 <h3>Boende</h3>${r.b?`<p>${r.b}</p>`:''}<div class="row">${ext(gm('hotell och stugor nära '+nm),'Boenden på karta','ln')}</div>
 <h3>Mat och afterski</h3>${r.m?`<p>${r.m}</p>`:''}<div class="row">${ext(gm('restaurang nära '+nm),'Restauranger på karta','ln')}</div>
 ${r.o?`<h3>Offpist</h3><p>${r.o}</p><div class="im"><b>Läs lavinprognosen först.</b> Åk aldrig ensam, och ha transceiver, spade och sond. ${NO?'<a href="https://www.varsom.no/snoskred/varsling/" target="_blank" rel="noopener">Varsom.no</a>':'<a href="https://www.lavinprognoser.se/" target="_blank" rel="noopener">Lavinprognoser.se</a>'}</div>`:''}${GG[r.n]?.l?`<h3>Längdåkning</h3><p>${GG[r.n].l}</p>`:''}
 <h3>Ta sig hit</h3>${r.r?`<p>${r.r}</p>`:''}<div class="row">${ext('https://www.google.com/maps/dir/?api=1'+orig()+'&destination='+encodeURIComponent(nm),'Vägbeskrivning','ln')}</div>
 <h3>I närheten</h3><div class="na">${nr.map(([k,x])=>`<a href="#${x.id}">${bild(x)}${x.n}<small>${av(k)} bort</small></a>`).join('')}</div>
 <p class="mu sm" style="margin-top:22px">Källor: ${src(NO?['ks','ki',r.id=='gausta'||r.id=='geilo'?'kh':'kp','kb',...(/^(voss|uvdal|sogn|sirdal|tyin|bjorli)/.test(r.id)?['kd']:[]),...(/^(hafjell|kvitfjell|oppdal)$/.test(r.id)?['ko']:[]),...(/^(trysil|hemsedal)$/.test(r.id)?['kj']:[]),...(r.id=='geilo'?['kg']:[]),...(r.id=='hemsedal'?['kn']:[])]:['wiki','sn',...(r.d&&!sb?['fr']:[]),...(r.p&&!sb?['st']:[]),...(sb?['sb','sp']:[])])}.${r.b&&!sb?' Tips om boende, mat och offpist är allmänna och inte kontrollerade för i vinter.':''} Beskrivningen är skriven för den här sidan och bygger på allmänt kända fakta. Kartläget är ungefärligt.</p></div></div></div>`;
 $('.x',D).onclick=()=>D.close();if(!D.open)D.showModal();D.scrollTop=0;
 D.onclick=e=>{const b=e.target.closest('[data-a]');if(e.target==D)return D.close();if(!b)return;const a=b.dataset.a;if(a=='fav'){const h=S.fav.includes(r.id);S.fav=h?S.fav.filter(i=>i!=r.id):[...S.fav,r.id];b.textContent=h?'Spara':'Sparad';b.setAttribute('aria-pressed',!h);favs()}
  if(a=='cmp'){if(!S.cmp.includes(r.id)){if(S.cmp.length>3)S.cmp.shift();S.cmp.push(r.id)}jam();back='jamfor';D.close()}if(a=='trip'){S.trip.o=r.id;resa();back='resa';D.close()}keep()};
 if(LIVE){mk($('#pm'),x=>location.hash=x.id).then(m=>{if($('#pm')){m.set(R,r.id);m.at(r,10)}});wx(r)}}
$('#pd').onclose=()=>{if(by[location.hash.slice(1)])location.hash=back};
/* ---- sök ---- */
$('#so').onclick=()=>{$('#sd').showModal();$('#sq').value='';sok();$('#sq').focus()};$('#sd').onclick=e=>{if(e.target==$('#sd')||e.target.closest('a'))$('#sd').close()};
function sok(){const q=$('#sq').value.trim().toLowerCase(),a=(q?[...R,...ALLA[AN]]:R).filter(r=>!q?r.q<2:(r.n+' '+r.k+' '+r.l).toLowerCase().includes(q)).sort((a,b)=>b.n.toLowerCase().startsWith(q)-a.n.toLowerCase().startsWith(q)||a.q-b.q).slice(0,q?12:8),f=q.length>2?FA.flatMap(f=>f.a.filter(x=>(x[0]+x[1].join(' ')).toLowerCase().includes(q)).map(x=>[f,x])).slice(0,5):[];
 $('#sr').innerHTML=a.map(r=>`<a href="#${r.id}"><b>${r.n}</b><small>${r.k}, ${r.l}${NO==!!r.os?'':r.os?', Norge':', Sverige'}</small></a>`).join('')+f.map(([g,x])=>`<a href="#f-${g.id}"><b>${x[0]}</b><small>Fakta: ${g.n}</small></a>`).join('')||'<p style="padding:8px 12px">Inget hittades. Prova en kommun eller ett område.</p>'}
$('#sq').oninput=sok;$('#sq').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('#sr a')?.click()}};
$('#ft').innerHTML=`<p>Sammanställt 27 december 2026. Priser, öppettider och premiärer ändras, så kontrollera alltid hos anläggningen.${NO?'':' Orter märkta som osäkra saknar säker uppgift om drift.'}</p>${NO?`<p>De 20 största är valda efter pistlängd enligt ${src(['ks'])}. Priser i svenska kronor är omräknade med en kurs på ungefär 1,07. Kartans kontur är förenklad från world.geo.json.${LIVE?' Kartor © OpenStreetMap, pister från OpenSnowMap.':''} Övriga källor: ${src(['ki','kd','kp','kh','kb','kw','kv','kt'])}.</p>`:`<p>Anläggningslistan bygger på ${src(['wiki'])}, CC BY-SA 4.0, bearbetad. Kartans kontur är förenklad från world-geojson.${LIVE?' Kartor © OpenStreetMap, pister från OpenSnowMap.':''} Liftarna i Ulricehamn © OpenStreetMap, ODbL. Övriga källor: ${src(['fr','st','sn','la','sj','sw'])}.</p>`}${LIVE?'<p>Foton: '+[...new Map([...R.map(r=>FOTO[r.id]).filter(Boolean),...(NO?[]:[FOTO.bjorkliden])].map(f=>[f.src,f])).values()].map(f=>`${f.sida?`<a href="${f.sida}" target="_blank" rel="noopener">${f.txt}</a>`:f.txt} (${f.sida?'':'foto av '}${f.av}${f.lic?', '+f.lic+(f.nd?'':', beskuren'):''})`).join(', ')+'.</p>':''}<p>Oberoende guide utan koppling till anläggningarna. Din plats sparas bara i din egen webbläsare. Besök räknas utan kakor med GoatCounter.</p>`;
/* ---- navigering ---- */
const V=['start','hitta','karta','jamfor','fakta','resa'];
$$('[data-land]').forEach(a=>a.dataset.land==LD?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
const adr=k=>'?land='+k;
function go(){let h=HASH()||'start';const r=by[h];if(!r&&iland(h)){location.href=adr(AN)+'#'+h;return}
 if(r){if(back=='start')back='hitta';if($('#v-'+back).hidden)show(back);visa(r);return}if($('#pd').open)$('#pd').close();const f=h.startsWith('f-')?h:null;if(f)h='fakta';if(!V.includes(h))h='hitta';const same=h==back&&!$('#v-'+h).hidden;back=h;show(h);if(f)$('#'+f)?.scrollIntoView();else if(!same)scrollTo(0,0)}
function show(h){V.forEach(v=>$('#v-'+v).hidden=v!=h);document.body.classList.toggle('st0',h=='start');$$('[data-land]').forEach(a=>a.href=adr(a.dataset.land)+'#'+(h=='start'?'hitta':h));$$('.nav a').forEach(a=>a.getAttribute('href')=='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(h=='karta')big()}
if(HASH()&&HASH()!='start')try{history.replaceState(null,'',adr(LD)+location.hash)}catch(e){}
addEventListener('hashchange',go);list();jam();resa();favs();go();if(HASH()&&HASH()!='start')keep();

// Besöksräknare (GoatCounter, utan kakor). Räknar varje vy och skidort för sig.
if(/\.github\.io$|(^|\.)skidplaner\.se$/.test(location.hostname)){
  window.goatcounter={no_onload:true};
  let sist='';
  const rakna=()=>{const h=HASH()||'start',r=by[h];if(!r&&iland(h))return;if(h==sist||!window.goatcounter.count)return;sist=h;window.goatcounter.count({path:(NO&&h!='start'?'norge/':'')+(r?'ort/'+h:h),title:r?r.n:'Sida: '+h+(NO&&h!='start'?' (Norge)':'')})};
  const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://skiplaner.goatcounter.com/count';s.onload=rakna;document.head.append(s);
  addEventListener('hashchange',rakna);
}
