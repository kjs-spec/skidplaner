const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const slug=s=>s.toLowerCase().replace(/[åä]/g,'a').replace(/ö/g,'o').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const R=RAW.split('\n').map(l=>{const a=l.split('|'),n=v=>v===''?null:+v;return{n:a[0],id:slug(a[0]),k:a[1],l:a[2],lat:+a[3],lon:+a[4],li:n(a[5]),ba:n(a[6]),fh:n(a[7]),to:n(a[8]),sn:a[9],u:a[10]=='U',web:a[11],q:9,t:[],...G[a[0]],l:a[2]}});
const by=Object.fromEntries(R.map(r=>[r.id,r]));
const LIVE=/\.github\.io$|^localhost$|^127\./.test(location.hostname);
let S={city:'Göteborg',fav:[],cmp:['are','lindvallen','idre-fjall'],trip:{o:'salen',days:6,vux:2,ung:2,bo:1800,hy:250,mat:900,mil:25},ck:{}};
try{S={...S,...JSON.parse(localStorage.skidplaner||localStorage.skidguiden||'{}')}}catch(e){}
const keep=()=>{try{localStorage.skidplaner=JSON.stringify(S)}catch(e){}};
const MP='Min plats';if(S.pos)CITY[MP]=S.pos;if(!CITY[S.city])S.city='Göteborg';
const fran=()=>S.city==MP?'din plats':S.city,orig=()=>S.city==MP?'':'&origin='+encodeURIComponent(S.city);
const cit=()=>`<option ${S.city==MP?'selected':''}>${MP}</option>`+Object.keys(CITY).filter(c=>c!=MP).map(c=>`<option ${c==S.city?'selected':''}>${c}</option>`).join('');if(!by[S.trip.o])S.trip.o='lindvallen';S.cmp=S.cmp.filter(i=>by[i]);
const nf=v=>Math.round(v).toLocaleString('sv-SE'),kr=v=>nf(v)+' kr',nn=(v,e='')=>v==null?'Uppgift saknas':nf(v)+e;
const km=(r,c=CITY[S.city])=>{const p=Math.PI/180,a=.5-Math.cos((r.lat-c[0])*p)/2+Math.cos(c[0]*p)*Math.cos(r.lat*p)*(1-Math.cos((r.lon-c[1])*p))/2;return 12742*Math.asin(Math.sqrt(a))*1.28};
const av=k=>k<20?Math.max(1,Math.round(k))+' km':nf(k/10)+' mil';
const tid=k=>{const h=k/78;return h<1?Math.max(10,Math.round(h*6)*10)+' min':(Math.round(h*2)/2).toLocaleString('sv-SE')+' tim'};
const src=a=>a.map(k=>`<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`).join(', ');
const ext=(u,t,c='b')=>`<a class="${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`;
const gm=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const osk=r=>`https://openskimap.org/#13/${r.lat}/${r.lon}`;
let tt;const toast=t=>{$('#to').textContent=t;$('#to').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('#to').hidden=true,2200)};
/* ---- karta: egen vektorkarta, eller Leaflet med pistlager när sidan ligger på egen adress ---- */
const X=lon=>(lon-10.5)*46,Y=lat=>(69.3-lat)*100,NS='http://www.w3.org/2000/svg';
const pth=a=>'M'+a.map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')+'z';
const col=r=>r.u?'var(--mu)':'var(--blu)';
class VK{
 constructor(el,cb){this.el=el;this.cb=cb;el.innerHTML='';const s=this.s=document.createElementNS(NS,'svg');s.setAttribute('class','m');s.innerHTML=`<path class="la" d="${pth(LAND)}${ISL.map(pth).join('')}"/><path class="lk" d="${LAKE.map(pth).join('')}"/><g></g>`;el.append(s);this.g=$('g',s);
  const z=document.createElement('div');z.className='zo';z.innerHTML='<button aria-label="Zooma in">+</button><button aria-label="Zooma ut">−</button><button aria-label="Visa hela Sverige">⤢</button>';el.append(z);const b=$$('button',z);b[0].onclick=()=>this.zoom(.6);b[1].onclick=()=>this.zoom(1.7);b[2].onclick=()=>this.all();
  this.pts=new Map();this.v=[0,0,660,1410];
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
 all(){this.v=[0,0,660,1410];this.fix();this.draw()}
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
 all(){this.m.fitBounds([[55.3,11],[68.6,23.8]])}
 at(r,sp,z){this.m.setView([r.lat,r.lon],z||(sp<20?14:10))}
 me(p){this.mm&&this.mm.remove();this.mm=p&&window.L.circleMarker(p,{radius:8,color:'#fff',weight:3,fillColor:'#c42a18',fillOpacity:1,interactive:false}).bindTooltip('Du är här',{permanent:true,direction:'top',offset:[0,-8],className:'lt'}).addTo(this.m)}
 set(p,home){this.g.clearLayers();[...p].reverse().forEach(r=>{const big=r.id==home||r.q<3;window.L.circleMarker([r.lat,r.lon],{radius:big?9:6,color:'#fff',weight:2,fillColor:cv(col(r)),fillOpacity:1}).bindTooltip(r.n,{className:'lt'}).on('click',()=>this.cb&&this.cb(r)).addTo(this.g)})}}
async function mk(el,cb){if(LIVE)try{await leaf();return new LK(el,cb)}catch(e){}return new VK(el,cb)}
/* ---- hitta ---- */
$('#cn').textContent=R.length;
(()=>{const P=R.filter(r=>r.q<3&&r.to).sort((a,b)=>a.lat-b.lat),W=1500,H=300,st=(W-110)/(P.length-1),y=m=>262-m*.158;let h='',tx='',lx=-99;
 P.forEach((r,i)=>{const x=55+i*st,t=y(r.to),b=y(r.to-r.fh),w=30+r.to*.035,f=(b-t)/(262-t),L=(a,s)=>`${(x+s*w*a).toFixed(1)}`;
 h+=`<a href="#${r.id}" data-id="${r.id}" aria-label="${r.n}, topp ${r.to} meter, fallhöjd ${r.fh} meter"><path class="ba" d="M${x-w} 262L${x} ${t.toFixed(1)}L${x+w} 262z"/><path class="pk" d="M${x} ${t.toFixed(1)}L${L(f,1)} ${b.toFixed(1)}l${(-w*f*.5).toFixed(1)} -5 ${(-w*f*.5).toFixed(1)} 6 ${(-w*f*.5).toFixed(1)} -6L${L(f,-1)} ${b.toFixed(1)}z"/><path class="sk" d="M${x} ${t.toFixed(1)}L${L(f,1)} ${b.toFixed(1)}l${(-w*f*.5).toFixed(1)} -5z"/><path class="ou" d="M${x-w} 262L${x} ${t.toFixed(1)}L${x+w} 262"/></a>`;if(x-lx>82){lx=x;tx+=`<text x="${x}" y="${(t-8).toFixed(1)}" text-anchor="middle" pointer-events="none">${r.n.replace('SkiBikeHike ','').split(' och ')[0]}</text>`}});h+=tx;
 $('#rng').innerHTML=`<svg viewBox="0 0 ${W} ${H}"><rect y="258" width="${W}" height="42" fill="#0f3a56"/>${h}<text class="g" x="20" y="284">Söder</text><text class="g" x="${W-20}" y="284" text-anchor="end">Norr</text></svg>`})();
function liftkarta(){const c=Math.cos(57.82*Math.PI/180),px=p=>[(p[0]-13.4045)*c*60000+20,(57.8243-p[1])*60000+24];
 return `<svg viewBox="0 0 390 385" role="img" aria-label="Liftarnas läge i Ulricehamn" style="width:100%;height:auto;background:var(--sea);border-radius:10px;display:block">${[...Array(9)].map((_,i)=>`<path d="M${40+i*42} 0Q${95+i*38} 190 ${120+i*36} 385" fill="none" stroke="var(--land)" stroke-width="2" opacity=".8"/>`).join('')}${SBH.map(([n,a,b],i)=>{const p=px(a),q=px(b),s=i<3;return `<path d="M${p}L${q}" stroke="var(--red)" stroke-width="3.500"/><circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--ink)"/><circle cx="${q[0]}" cy="${q[1]}" r="5" fill="var(--ink)"/><text x="${s?p[0]+10:n=='Vist'?p[0]-62:(p[0]*.45+q[0]*.55)+8}" y="${s?p[1]+5:n=='Vist'?p[1]+8:(p[1]*.45+q[1]*.55)-9}" style="font:700 13px Overpass,sans-serif;fill:var(--ink);paint-order:stroke;stroke:var(--sea);stroke-width:4px">${n}</text>`}).join('')}</svg><p class="mu sm">Liftarna i rätt läge, dalstationerna till höger. Norr är uppåt. Data © OpenStreetMap, ODbL.</p>`}
function nu(){const d=new Date(),y=d.getFullYear(),m=d.getMonth()+1,g=d.getDate(),v=d.getDay(),t=y*1e4+m*100+g;if(t<20261221||t>20270331)return 'Se öppettiderna innan du åker.';
 if(t==20261224)return '<b>I dag, julafton: stängt.</b>';const lov=t<=20270110||(t>=20270215&&t<=20270228);if(!lov&&(v==1||v==2))return '<b>I dag: stängt</b> enligt ordinarie öppettider.';
 const kv=(v==3||v==5)&&![20261223,20261225,20270101].includes(t);return `<b>I dag: 9–${kv?20:16}</b> enligt ordinarie öppettider. Väder och snö kan ändra dem.`}
$('#ci').innerHTML=cit();
$('#ls').innerHTML='<option value="">Hela Sverige</option>'+[...new Set(R.map(r=>r.l))].sort((a,b)=>a.localeCompare(b,'sv')).map(l=>`<option>${l}</option>`).join('');
const TG={...T,sno2:'Konstsnö',stor:'Minst 300 m fallhöjd',sak:'Dölj osäkra',fav:'Mina sparade'};let tags=new Set,max=24;
$('#tg').innerHTML=Object.entries(TG).map(([k,v])=>`<button data-t="${k}" aria-pressed="false">${v}</button>`).join('');
const ok=(r,t)=>t=='sno2'?r.sn=='J':t=='stor'?r.fh>=300:t=='sak'?!r.u:t=='fav'?S.fav.includes(r.id):t=='dag'?km(r)<=260:r.t.includes(t);
const hem=(r,c='b')=>r.web?ext('https://'+(r.web=='skibikehike.se'?'':'www.')+r.web,'Hemsida',c):ext('https://www.google.com/search?q='+encodeURIComponent(r.n.split(',')[0]+' '+r.k+' skidbacke hemsida'),'Sök hemsida',c);
/* tecknat berg: höjden följer fallhöjden, formen varierar per ort */
const bild=r=>{const f=LIVE&&FOTO[r.id];return `<div class="bi">${prof(r)}${f?`<img src="${f.src}" alt="${f.txt}" loading="lazy" style="object-position:${f.pos}" onerror="this.parentNode.classList.add('nf');this.remove()">`:''}</div>`};
function prof(r){let s=0;for(const c of r.id)s=(s*31+c.charCodeAt(0))%9973;const f=n=>(s>>n)%8,h=48+Math.min(1,(r.fh||60)/600)*62,x=140+f(1)*9,b=150;
 const T=(x,h,w)=>{const y=b-h,q=h*.42,p=w*.42;return `<path d="M${x-w} ${b}L${x} ${y}L${x+w} ${b}z" fill="#0f3a56"/><path d="M${x} ${y+5}L${x+p} ${y+q}l${-p*.4} -7 ${-p*.6} 13 ${-p*.45} -13 ${-p*.55} 7z" fill="#fff"/><path d="M${x} ${y+5}L${x+p} ${y+q}l${-p*.4} -7 ${-p*.45} -9z" fill="#5bbcf4"/>`};
 const y=b-h;return `<svg class="tb" viewBox="0 0 320 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="320" height="150" fill="#d9edfa"/><circle cx="${f(3)>3?52:268}" cy="54" r="11" fill="#fff"/><path d="M-10 150L${50+f(2)*4} ${112-f(4)*2}L130 150zM190 150L${262-f(5)*4} ${108-f(3)*2}L340 150z" fill="#9cc6e0"/>${T(x-h*.95,h*.62,h*.72)}${T(x+h*.9,h*.55+f(2)*2,h*.7)}${T(x,h,h*1.12)}<path d="M${x} ${y+h*.45}c${h*.22} ${h*.12} ${-h*.3} ${h*.2} ${-h*.06} ${h*.32}s${-h*.1} ${h*.18} ${-h*.42} ${h*.23}h${h*.5}c${h*.3} ${-h*.2} ${h*.04} ${-h*.28} ${h*.02} ${-h*.36}s${h*.12} ${-h*.1} ${-h*.04} ${-h*.19}z" fill="#fff"/></svg>`}
function list(){const q=$('#q').value.trim().toLowerCase(),l=$('#ls').value,s=$('#so2').value;let a=R.filter(r=>(!q||(r.n+' '+r.k+' '+r.l).toLowerCase().includes(q))&&(!l||r.l==l)&&[...tags].every(t=>ok(r,t)));
 const F={q:(a,b)=>a.q-b.q||(b.fh||0)-(a.fh||0),km:(a,b)=>km(a)-km(b),fh:(a,b)=>(b.fh||0)-(a.fh||0),ba:(a,b)=>(b.ba||0)-(a.ba||0),d:(a,b)=>(a.d||1e9)-(b.d||1e9),n:(a,b)=>a.n.localeCompare(b.n,'sv')};a.sort(F[s]);
 $('#rc').textContent=a.length?`${a.length} ${a.length==1?'anläggning':'anläggningar'}. Avstånd är uppskattade från ${fran()}.`:'Inget matchar. Ta bort ett filter eller sök på något annat.';
 $('#gr').innerHTML=a.slice(0,max).map(r=>`<a class="c" href="#${r.id}">${bild(r)}<div class="i"><h3>${r.n}</h3><div class="mu sm">${r.k==r.n?r.l:r.k+', '+r.l}</div>${r.x?`<p>${r.x}</p>`:''}${r.u?'<div class="un">Osäkert om den är öppen</div>':''}<div class="k"><span><b>${r.fh?r.fh+' m':'–'}</b> fallhöjd</span><span><b>${r.ba??'–'}</b> backar</span><span><b>${av(km(r)).replace(' ','</b> ')}</span>${r.d?`<span><b>${r.d} kr</b> dag</span>`:''}</div></div></a>`).join('');$('#mo').hidden=a.length<=max}
$('#q').oninput=$('#ls').onchange=$('#so2').onchange=()=>{max=24;list()};
function stad(c){if(c==MP)return plats();S.city=c;nyStad()}
function nyStad(){keep();$('#ci').innerHTML=cit();list();resa();jam();$('.pop')?.remove();BM&&BM.me(S.city==MP&&S.pos)}
function plats(kart){const B=$$('.gps'),slut=(t)=>{B.forEach(b=>{b.disabled=false;b.lastElementChild.textContent='Använd min plats'});if(t){$('#ci').innerHTML=cit();resa();toast(t)}};
 if(!navigator.geolocation)return slut('Din webbläsare kan inte dela platsen. Välj en ort i stället.');B.forEach(b=>{b.disabled=true;b.lastElementChild.textContent='Hämtar platsen …'});
 navigator.geolocation.getCurrentPosition(p=>{const f=v=>Math.round(v*100)/100;S.pos=CITY[MP]=[f(p.coords.latitude),f(p.coords.longitude)];S.city=MP;$('#so2').value='km';max=24;nyStad();slut();const n=R.filter(r=>!r.u).sort((a,b)=>km(a)-km(b))[0];toast(`Närmast dig: ${n.n}, cirka ${av(km(n))}`);if(kart&&BM)BM.at({lat:S.pos[0],lon:S.pos[1]},90,8)},
  e=>slut(e.code==1?'Platsen är inte tillåten. Tillåt den i webbläsarens inställningar eller välj en ort.':'Platsen gick inte att hämta. Försök igen eller välj en ort.'),{timeout:15000,maximumAge:300000})}
$('#ci').onchange=e=>stad(e.target.value);$$('.gps').forEach(b=>b.onclick=()=>plats(b.dataset.k));$('#mo').onclick=()=>{max+=48;list()};
$('#tg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;tags.has(t)?tags.delete(t):tags.add(t);b.setAttribute('aria-pressed',tags.has(t));max=24;list()};
/* ---- stora kartan ---- */
let BM,bmP,lay='alla';const LY={alla:'Alla',stora:'Större orter',off:'Offpist',barn:'Barnfamilj',langd:'Längdåkning',fav:'Mina sparade'};
$('#ml').innerHTML=Object.entries(LY).map(([k,v])=>`<button data-l="${k}" aria-pressed="${k==lay}">${v}</button>`).join('');
$('#mi').textContent=LIVE?'Zooma in på en ort så visas pister och liftar. Tryck på en punkt för fakta.':'Tryck på en punkt för fakta. Riktiga pister ser du via länken till OpenSkiMap på varje ort.';
const lp=()=>R.filter(r=>lay=='alla'||(lay=='stora'?r.q<4:lay=='fav'?S.fav.includes(r.id):r.t.includes(lay)));
function pop(r){$('.pop')?.remove();const d=document.createElement('div');d.className='pop';d.innerHTML=`<button class="x" aria-label="Stäng">×</button><h3 style="padding-right:36px">${r.n}</h3><p class="sm" style="margin:.3em 0 .7em">${r.fh?r.fh+' m fallhöjd, ':''}${r.ba??'–'} backar. ${av(km(r))} från ${fran()}.</p><div class="row"><a class="b p" href="#${r.id}">Visa allt</a>${ext(osk(r),'Pister')}</div>`;$('.x',d).onclick=()=>d.remove();$('#big').append(d)}
function big(){if(!bmP)bmP=mk($('#big'),pop).then(m=>{BM=m;m.set(lp());m.me(S.city==MP&&S.pos);return m});return bmP}
$('#ml').onclick=e=>{const b=e.target.closest('button');if(!b)return;lay=b.dataset.l;$$('#ml button').forEach(x=>x.setAttribute('aria-pressed',x==b));BM&&BM.set(lp());if(!lp().length)toast('Du har inte sparat någon ort än')};
/* ---- jämför ---- */
const opt=(sel,f=()=>1)=>[...R].filter(f).sort((a,b)=>a.n.localeCompare(b.n,'sv')).map(r=>`<option value="${r.id}" ${r.id==sel?'selected':''}>${r.n}</option>`).join('');
function jam(){$('#jv').innerHTML=S.cmp.map(i=>`<button class="b" data-rm="${i}" aria-label="Ta bort ${by[i].n}">${by[i].n} ×</button>`).join('')+(S.cmp.length<4?`<select id="ja" style="width:auto;max-width:100%" aria-label="Lägg till ort"><option value="">Lägg till ort</option>${opt()}</select>`:'');
 const c=S.cmp.map(i=>by[i]),rw=[['Fallhöjd',r=>nn(r.fh,' m')],['Toppen över havet',r=>nn(r.to,' m')],['Backar',r=>nn(r.ba)],['Liftar',r=>nn(r.li)],['Konstsnö',r=>r.sn=='J'?'Ja':r.sn=='N'?'Nej':'Okänt'],['Dagskort vuxen',r=>r.d?kr(r.d):'Okänt'],['Sex dagar vuxen',r=>r.v?kr(r.v):'Okänt'],['Säsong',r=>r.p||'Okänt'],['Från '+fran(),r=>`${av(km(r))}, cirka ${tid(km(r))}`],['Hemsida',r=>hem(r,'')],['Passar',r=>r.t.map(t=>T[t]).join(', ')||'Lokal backe']];
 $('#jt').innerHTML=c.length?`<div class="tw"><table><thead><tr><td></td>${c.map(r=>`<th scope="col"><a href="#${r.id}">${r.n}</a></th>`).join('')}</tr></thead><tbody>${rw.map(([t,f])=>`<tr><th scope="row">${t}</th>${c.map(r=>`<td>${f(r)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p>Lägg till en ort för att börja jämföra.</p>'}
$('#jv').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){S.cmp=S.cmp.filter(i=>i!=b.dataset.rm);keep();jam()}};$('#jv').onchange=e=>{const v=e.target.value;if(v&&!S.cmp.includes(v)){S.cmp.push(v);keep()}jam()};
const bars=(a,f,u)=>{const m=Math.max(...a.map(f));return a.map(r=>`<div class="br"><a href="#${r.id}">${r.n}</a><i style="width:${f(r)/m*100}%;"></i><b>${nf(f(r))} ${u}</b></div>`).join('')};
$('#pb').innerHTML=bars(R.filter(r=>r.d).sort((a,b)=>a.d-b.d),r=>r.d,'kr');$('#ps').innerHTML='Källor: '+src(['fr','om','sp']);$('#fb').innerHTML=bars(R.filter(r=>r.fh).sort((a,b)=>b.fh-a.fh).slice(0,20),r=>r.fh,'m');
/* ---- fakta ---- */
$('#fn').innerHTML=FAKTA.map(f=>`<a href="#f-${f.id}">${f.n}</a>`).join('');
$('#fc').innerHTML=FAKTA.map(f=>`<div class="fa" id="f-${f.id}"><h2>${f.n}</h2>${f.a.map(([h,p,s,i])=>`<div class="${i?'im':''}"><h3>${h}</h3>${p.map(x=>`<p>${x}</p>`).join('')}${s.length?`<p class="sm mu">Källa: ${src(s)}</p>`:''}</div>`).join('')}</div>`).join('');
/* ---- min resa ---- */
function resa(){const t=S.trip,r=by[t.o],N=(k,l,m=0,x=99999)=>`<label class="f">${l}<input type="number" inputmode="numeric" data-k="${k}" min="${m}" max="${x}" value="${t[k]}"></label>`;
 $('#rb').innerHTML=`<h3>Räkna på resan</h3><label class="f" style="margin-top:10px">Skidort<select data-k="o">${opt(t.o)}</select></label><div class="g2"><label class="f">Från<select id="rf">${cit()}</select></label>${N('days','Skiddagar',1,14)}${N('vux','Vuxna',0,20)}${N('ung','Barn och ungdomar',0,20)}${N('bo','Boende per natt, kr')}${N('hy','Skidhyra per person och dag, kr')}${N('mat','Mat per dag för alla, kr')}${N('mil','Bilkostnad per mil, kr')}</div>${r.d?'':`<div class="g2">${N('lk','Dagskort vuxen, kr')}</div>`}`;suma()}
function suma(){const t=S.trip,r=by[t.o],d=r.d||+t.lk||0,n=Math.max(1,t.days),one=r.v?(n<=6?Math.min(n*d,r.v):r.v+(n-6)*r.v/6):n*d,lk=one*t.vux+one*.8*t.ung,k=km(r),pe=+t.vux+ +t.ung,nt=n==1?0:n,P=[['Liftkort',lk],['Boende, '+nt+(nt==1?' natt':' nätter'),nt*t.bo],['Skidhyra',n*pe*t.hy],['Mat',n*t.mat],[`Bil tur och retur, ${nf(k/5)} mil`,k/5*t.mil]],s=P.reduce((a,p)=>a+p[1],0);
 $('#rs').innerHTML=`<h3>${r.n}, ${n} ${n==1?'dag':'dagar'}</h3>${P.map(p=>`<div class="su"><span>${p[0]}</span><span>${kr(p[1])}</span></div>`).join('')}<div class="su t"><span>Totalt</span><span>${kr(s)}</span></div>${pe?`<p>${kr(s/pe)} per person.</p>`:''}<p class="mu sm">En uppskattning. Liftkort är räknade på högsäsong${r.d?'':', med det pris du skriver in'}, och barn och ungdomar på 80 procent. Små barn åker ofta gratis. Boende, hyra, mat och bil är dina egna siffror.</p><div class="row"><a class="b p" href="#${r.id}">Visa skidorten</a>${ext('https://www.google.com/maps/dir/?api=1'+orig()+'&destination='+encodeURIComponent(r.n+', '+r.k),'Vägbeskrivning')}</div>`}
$('#rb').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k||k=='o')return;S.trip[k]=Math.max(0,+e.target.value||0);keep();suma()});
$('#rb').addEventListener('change',e=>{if(e.target.id=='rf')return stad(e.target.value);else if(e.target.dataset.k=='o')S.trip.o=e.target.value;else return;keep();resa()});
$('#rl').innerHTML=`<h3>Loven 2027</h3><div class="tw" style="margin-top:10px"><table>${LOV.map(l=>`<tr><th scope="row">${l[0]}<div class="mu sm" style="font-weight:400">${l[1]}</div></th><td>${l[2]}</td></tr>`).join('')}</table></div><p class="sm mu">Avviker mellan kommuner och skolor. Kontrollera er egen skola. Källa: ${src(['sl'])}</p><h3 style="margin-top:20px">Sparade orter</h3><div id="fv"></div>`;
const favs=()=>$('#fv').innerHTML=S.fav.length?`<p>${S.fav.map(i=>by[i]?`<a href="#${i}">${by[i].n}</a>`:'').join(', ')}</p>`:'<p class="mu">Spara en ort från dess sida så hamnar den här.</p>';
$('#rc2').innerHTML='<h3>Packlista</h3>'+CHECK.map(([h,a])=>`<p style="margin:14px 0 2px"><b>${h}</b></p>`+a.map(x=>`<label><input type="checkbox" data-c="${x}" ${S.ck[x]?'checked':''}><span>${x}</span></label>`).join('')).join('');
$('#rc2').onchange=e=>{S.ck[e.target.dataset.c]=e.target.checked;keep()};
/* ---- en skidort ---- */
const WC=c=>c==0?'Klart':c<3?'Halvklart':c==3?'Mulet':c<50?'Dimma':c<68?'Regn':c<70?'Snöblandat':c<78?'Snö':c<83?'Regnskurar':c<87?'Snöbyar':'Åska';
async function wx(r){const e=$('#wx');if(!e)return;try{const j=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${r.lat}&longitude=${r.lon}${r.to?'&elevation='+r.to:''}&daily=weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum,wind_speed_10m_max&wind_speed_unit=ms&timezone=Europe%2FStockholm&forecast_days=7`)).json();if(!j.daily||!e.isConnected)throw 0;const d=j.daily;
 e.innerHTML=`<div class="we">${d.time.map((t,i)=>`<div><b>${new Date(t+'T12:00').toLocaleDateString('sv-SE',{weekday:'short',day:'numeric'})}</b>${WC(d.weather_code[i])}<br>${Math.round(d.temperature_2m_min[i])} till ${Math.round(d.temperature_2m_max[i])}°<br>${d.snowfall_sum[i]?Math.round(d.snowfall_sum[i])+' cm snö':'Ingen snö'}<br>${Math.round(d.wind_speed_10m_max[i])} m/s</div>`).join('')}</div><p class="mu sm">Prognos för toppen. <a href="https://open-meteo.com/" target="_blank" rel="noopener">Väderdata från Open-Meteo</a>, CC BY 4.0.</p>`}catch(_){if(e.isConnected)e.innerHTML=`<p>Prognosen gick inte att hämta just nu. ${ext('https://www.google.com/search?q='+encodeURIComponent('väder '+r.n),'Sök vädret','')}</p>`}}
let back='hitta';
/* beskrivning räknad ur listans egna uppgifter */
function om(r){const T=n=>['noll','en','två','tre','fyra','fem','sex','sju','åtta','nio','tio','elva','tolv'][n]||n,o=[],
 fj=r.fh>=250,L=R.filter(x=>x.l==r.l&&x.fh),p=L.filter(x=>x.fh>r.fh).length+1,sp=n=>n==1?'en backe':T(n)+' backar',
 st=Object.entries(CITY).filter(([c])=>c!=MP).map(([c,v])=>[km(r,v),c]).sort((a,b)=>a[0]-b[0]).slice(0,2);
 const a=r.ba&&r.li?`${r.n.split(',')[0]} har ${sp(r.ba)} och ${r.li==1?'en lift':T(r.li)+' liftar'}`:r.li?`${r.n.split(',')[0]} har ${r.li==1?'en lift':T(r.li)+' liftar'}`:'';
 if(a)o.push(a+(r.fh?`, med ${r.fh} meters fallhöjd${r.to?` från toppen på ${nf(r.to)} meter över havet`:''}`:'')+'.');
 if(r.fh&&L.length>3&&p<=L.length/2)o.push(p==1?`Det är den största fallhöjden i ${r.l} bland de ${L.length} anläggningar som har uppgift.`:`I ${r.l} är det nummer ${p} av ${L.length} i fallhöjd.`);
 if(r.fh)o.push(r.fh<50?'Backen är kort och passar bäst för barn, nybörjare och några åk efter skolan.':r.fh<100?'Det räcker för en rolig kväll eller halvdag, och för träning med klubben.':r.fh<200?'Åken är tillräckligt långa för en hel dag, även för den som är van.':fj?'Här får man riktigt långa åk.':'Åken är långa nog för flera dagar.');
 if(r.sn=='J')o.push('Snökanoner gör säsongen säkrare när det är kallt men torrt.');if(r.sn=='N')o.push('Här åker man bara på natursnö, så kontrollera läget precis innan du åker.');
 o.push(`Närmaste större städer är ${st.map(([k,c])=>c+' ('+(k<20?'under 2':nf(k/10))+' mil)').join(' och ')}, uppskattat med bil.`);
 if(!r.p&&!r.x)o.push('Små backar öppnar ofta kvällar och helger när snön tillåter. Kontrollera öppettiderna hos anläggningen.');return o.join(' ')}
function visa(r){const sb=r.id=='skibikehike-ulricehamn',nm=r.n.split(',')[0]+' '+(r.n.includes(r.k)?'':r.k),nr=R.filter(x=>x!=r&&!x.u).map(x=>[km(x,[r.lat,r.lon]),x]).sort((a,b)=>a[0]-b[0]).slice(0,4),D=$('#pd');
 D.innerHTML=`<header><h2 id="pt">${r.n}</h2><button class="x" aria-label="Stäng">×</button></header><div class="hd">${bild(r)}${LIVE&&FOTO[r.id]?`<p class="fo">${FOTO[r.id].txt}. Foto: <a href="${FOTO[r.id].sida}" target="_blank" rel="noopener">${FOTO[r.id].av}</a>${FOTO[r.id].lic?`, <a href="https://creativecommons.org/licenses/${FOTO[r.id].lic.includes("SA")?"by-sa":"by"}/2.0/" target="_blank" rel="noopener">${FOTO[r.id].lic}</a>, beskuren`:""}</p>`:""}</div><div class="in"><p class="mu" style="margin:0">${r.k==r.n?r.l:r.k+', '+r.l}</p>${r.u?'<div class="im"><b>Osäkert om anläggningen är öppen.</b> Ring eller sök upp den innan du åker.</div>':''}${r.x?`<p>${r.x}</p>`:''}${MER[r.n]?`<p>${MER[r.n]}</p>`:''}<p>${om(r)}</p>
 ${sb?`<p>${nu()}</p>`:''}<div class="num"><div><b>${r.fh??'–'}${r.fh?' m':''}</b><span>fallhöjd</span></div><div><b>${r.to??'–'}${r.to?' m':''}</b><span>topp över havet</span></div><div><b>${r.ba??'–'}</b><span>backar</span></div><div><b>${r.li??'–'}</b><span>liftar</span></div></div>
 <div class="row"><button class="b p" data-a="fav" aria-pressed="${S.fav.includes(r.id)}">${S.fav.includes(r.id)?'Sparad':'Spara'}</button><button class="b" data-a="cmp">Jämför</button><button class="b" data-a="trip">Räkna på resan</button>${hem(r)}</div>
 <dl style="margin-top:18px">${r.p?`<div><dt>Säsong</dt><dd>${r.p}</dd></div>`:''}${r.d?`<div><dt>Dagskort vuxen</dt><dd>${kr(r.d)}${r.ps?'. '+r.ps:' vecka 8'}</dd></div>`:''}${r.v?`<div><dt>Sex dagar vuxen</dt><dd>${kr(r.v)} vecka 8</dd></div>`:''}<div><dt>Konstsnö</dt><dd>${r.sn=='J'?'Ja':r.sn=='N'?'Nej, bara natursnö':'Uppgift saknas'}</dd></div><div><dt>Från ${fran()}</dt><dd>Cirka ${av(km(r))}, ${tid(km(r))} med bil</dd></div>${(r.f||[]).map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>${r.w?`<p class="mu sm">${r.w}</p>`:''}
 <h3>Pistkarta</h3>${sb&&!LIVE?liftkarta():LIVE?`<div class="map" id="pm"></div>${sb?'<div style="margin-top:12px">'+liftkarta()+'</div>':''}`:''}<div class="row" style="margin-top:8px">${sb?ext('https://skibikehike.se/skidor/pistkarta/','Officiell pistkarta'):ext('https://www.google.com/search?q='+encodeURIComponent(nm+' pistkarta'),'Officiell pistkarta')}${ext(osk(r),'Pister på OpenSkiMap')}</div>
 ${LIVE?'<h3>Väder i backen</h3><div id="wx"><p class="mu">Hämtar prognosen …</p></div>':''}
 <h3>Boende</h3>${r.b?`<p>${r.b}</p>`:''}<div class="row">${ext(gm('hotell och stugor nära '+nm),'Boenden på karta')}</div>
 <h3>Mat och afterski</h3>${r.m?`<p>${r.m}</p>`:''}<div class="row">${ext(gm('restaurang nära '+nm),'Restauranger på karta')}</div>
 ${r.o?`<h3>Offpist</h3><p>${r.o}</p><div class="im"><b>Läs lavinprognosen först.</b> Åk aldrig ensam, och ha transceiver, spade och sond. <a href="https://www.lavinprognoser.se/" target="_blank" rel="noopener">Lavinprognoser.se</a></div>`:''}${G[r.n]?.l?`<h3>Längdåkning</h3><p>${G[r.n].l}</p>`:''}
 <h3>Ta sig hit</h3>${r.r?`<p>${r.r}</p>`:''}<div class="row">${ext('https://www.google.com/maps/dir/?api=1'+orig()+'&destination='+encodeURIComponent(nm),'Vägbeskrivning')}</div>
 <h3>I närheten</h3><p>${nr.map(([k,x])=>`<a href="#${x.id}">${x.n}</a> (${av(k)})`).join(', ')}</p>
 <p class="mu sm" style="margin-top:22px">Källor: ${src(['wiki','sn',...(r.d&&!sb?['fr']:[]),...(r.p&&!sb?['st']:[]),...(sb?['sb','sp']:[])])}.${r.b&&!sb?' Tips om boende, mat och offpist är allmänna och inte kontrollerade för i vinter.':''} Beskrivningen är skriven för den här sidan och bygger på allmänt kända fakta. Kartläget är ungefärligt.</p></div>`;
 $('.x',D).onclick=()=>D.close();if(!D.open)D.showModal();D.scrollTop=0;
 D.onclick=e=>{const b=e.target.closest('[data-a]');if(e.target==D)return D.close();if(!b)return;const a=b.dataset.a;if(a=='fav'){const h=S.fav.includes(r.id);S.fav=h?S.fav.filter(i=>i!=r.id):[...S.fav,r.id];b.textContent=h?'Spara':'Sparad';b.setAttribute('aria-pressed',!h);favs()}
  if(a=='cmp'){if(!S.cmp.includes(r.id)){if(S.cmp.length>3)S.cmp.shift();S.cmp.push(r.id)}jam();back='jamfor';D.close()}if(a=='trip'){S.trip.o=r.id;resa();back='resa';D.close()}keep()};
 if(LIVE){mk($('#pm'),x=>location.hash=x.id).then(m=>{if($('#pm')){m.set(R,r.id);m.at(r,10)}});wx(r)}}
$('#pd').onclose=()=>{if(by[location.hash.slice(1)])location.hash=back};
/* ---- sök ---- */
$('#so').onclick=()=>{$('#sd').showModal();$('#sq').value='';sok();$('#sq').focus()};$('#sd').onclick=e=>{if(e.target==$('#sd')||e.target.closest('a'))$('#sd').close()};
function sok(){const q=$('#sq').value.trim().toLowerCase(),a=R.filter(r=>!q?r.q<2:(r.n+' '+r.k+' '+r.l).toLowerCase().includes(q)).sort((a,b)=>b.n.toLowerCase().startsWith(q)-a.n.toLowerCase().startsWith(q)||a.q-b.q).slice(0,q?12:8),f=q.length>2?FAKTA.flatMap(f=>f.a.filter(x=>(x[0]+x[1].join(' ')).toLowerCase().includes(q)).map(x=>[f,x])).slice(0,5):[];
 $('#sr').innerHTML=a.map(r=>`<a href="#${r.id}"><b>${r.n}</b><small>${r.k}, ${r.l}</small></a>`).join('')+f.map(([g,x])=>`<a href="#f-${g.id}"><b>${x[0]}</b><small>Fakta: ${g.n}</small></a>`).join('')||'<p style="padding:8px 12px">Inget hittades. Prova en kommun eller ett landskap.</p>'}
$('#sq').oninput=sok;$('#sq').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('#sr a')?.click()}};
$('#ft').innerHTML=`<p>Sammanställt 27 december 2026. Priser, öppettider och premiärer ändras, så kontrollera alltid hos anläggningen. Orter märkta som osäkra saknar säker uppgift om drift.</p><p>Anläggningslistan bygger på ${src(['wiki'])}, CC BY-SA 4.0, bearbetad. Kartans kontur är förenklad från world-geojson.${LIVE?' Kartor © OpenStreetMap, pister från OpenSnowMap.':''} Liftarna i Ulricehamn © OpenStreetMap, ODbL. Övriga källor: ${src(['fr','st','sn','la','sj','sw'])}.</p>${LIVE?'<p>Foton: '+[...new Map(Object.values(FOTO).map(f=>[f.src,f])).values()].map(f=>`<a href="${f.sida}" target="_blank" rel="noopener">${f.txt}</a> (${f.av}${f.lic?', '+f.lic+', beskuren':''})`).join(', ')+'.</p>':''}<p>Oberoende guide utan koppling till anläggningarna. Din plats sparas bara i din egen webbläsare.</p>`;
/* ---- navigering ---- */
const V=['hitta','karta','jamfor','fakta','resa'];
function go(){let h=decodeURIComponent(location.hash.slice(1))||'hitta';const r=by[h];if(r){if(!V.some(v=>!$('#v-'+v).hidden&&v==back))show(back);visa(r);return}if($('#pd').open)$('#pd').close();const f=h.startsWith('f-')?h:null;if(f)h='fakta';if(!V.includes(h))h='hitta';const same=h==back&&!$('#v-'+h).hidden;back=h;show(h);if(f)$('#'+f)?.scrollIntoView();else if(!same)scrollTo(0,0)}
function show(h){V.forEach(v=>$('#v-'+v).hidden=v!=h);$$('.nav a').forEach(a=>a.getAttribute('href')=='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(h=='karta')big()}
addEventListener('hashchange',go);list();jam();resa();favs();show('hitta');go();
