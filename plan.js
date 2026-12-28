/* Sätt ihop min skidresa: frågor, matchning och resultat. All data om orterna kommer från ALLA (data.js och norge.js), inget om enskilda orter står här. */
const ORTER={'Falun':[60.61,15.63],'Borlänge':[60.49,15.44],'Mora':[61,14.54],'Ludvika':[60.15,15.19],'Västerås':[59.61,16.55],'Eskilstuna':[59.37,16.51],'Södertälje':[59.2,17.63],'Norrtälje':[59.76,18.7],'Enköping':[59.64,17.08],'Nyköping':[58.75,17],'Norrköping':[58.59,16.18],'Motala':[58.54,15.04],'Mjölby':[58.32,15.13],'Visby':[57.64,18.3],'Kalmar':[56.66,16.36],'Oskarshamn':[57.26,16.45],'Västervik':[57.76,16.64],'Växjö':[56.88,14.81],'Värnamo':[57.19,14.05],'Ljungby':[56.83,13.94],'Karlskrona':[56.16,15.59],'Karlshamn':[56.17,14.86],'Kristianstad':[56.03,14.16],'Hässleholm':[56.16,13.77],'Helsingborg':[56.05,12.7],'Lund':[55.7,13.19],'Landskrona':[55.87,12.83],'Trelleborg':[55.38,13.16],'Ystad':[55.43,13.82],'Ängelholm':[56.24,12.86],'Halmstad':[56.67,12.86],'Falkenberg':[56.91,12.49],'Varberg':[57.11,12.25],'Kungsbacka':[57.49,12.08],'Alingsås':[57.93,12.53],'Trollhättan':[58.28,12.29],'Vänersborg':[58.38,12.32],'Uddevalla':[58.35,11.94],'Strömstad':[58.94,11.17],'Lidköping':[58.5,13.16],'Skövde':[58.39,13.85],'Falköping':[58.17,13.55],'Mariestad':[58.71,13.82],'Tranås':[58.04,14.98],'Nässjö':[57.65,14.7],'Kristinehamn':[59.31,14.11],'Arvika':[59.65,12.59],'Karlskoga':[59.33,14.52],'Torsby':[60.14,13],'Sandviken':[60.62,16.78],'Bollnäs':[61.35,16.39],'Söderhamn':[61.3,17.06],'Hudiksvall':[61.73,17.1],'Ljusdal':[61.83,16.09],'Härnösand':[62.63,17.94],'Örnsköldsvik':[63.29,18.72],'Sollefteå':[63.17,17.27],'Lycksele':[64.6,18.68],'Skellefteå':[64.75,20.95],'Piteå':[65.32,21.48],'Boden':[65.83,21.69],'Kiruna':[67.86,20.23],'Gällivare':[67.13,20.66],'Köpenhamn':[55.68,12.57]};
const PKRAV={land:'Land',tid:'Restid',fh:'Fallhöjd',stor:'Storlek',pris:'Liftkortspris'};
const PF=[
 {t:'Vart och varifrån',f:[
  {k:'land',q:'Var vill du åka?',o:[['se','Sverige'],['no','Norge'],['norden','Hela Norden'],['alla','Spelar ingen roll']],h:'Just nu finns orter i Sverige och de 20 största i Norge.'},
  {k:'fran',q:'Varifrån reser du?',o:[['Stockholm','Stockholm'],['Göteborg','Göteborg'],['Malmö','Malmö'],['annan','Annan ort']]}]},
 {t:'Resan',f:[
  {k:'satt',q:'Hur vill du resa?',o:[['bil','Bil'],['tag','Tåg eller buss'],['flyg','Flyg'],['alla','Spelar ingen roll']]},
  {k:'tid',q:'Hur långt kan du tänka dig att resa?',o:[[2,'Max 2 timmar'],[4,'Max 4 timmar'],[6,'Max 6 timmar'],[8,'Max 8 timmar'],[0,'Ingen begränsning']],krav:1,h:'Räknas alltid som uppskattad tid med bil, utan pauser. Tider för tåg, buss och flyg finns inte i databasen.'}]},
 {t:'Åkningen',f:[
  {k:'niva',q:'Vilken skidnivå söker du?',o:[['ny','Nybörjare'],['medel','Medelgod'],['avanc','Avancerad'],['bland','Blandade nivåer']]},
  {k:'fh',q:'Hur viktig är fallhöjden?',o:[[0,'Spelar ingen roll'],[200,'Minst 200 meter'],[300,'Minst 300 meter'],[500,'Minst 500 meter'],[700,'Minst 700 meter']],krav:1},
  {k:'stor',q:'Hur stor skidanläggning söker du?',o:[['liten','Mindre och lugnare'],['mellan','Mellanstor'],['stor','Stor'],['alla','Spelar ingen roll']],krav:1,h:'Mindre är upp till 10 backar, mellanstor 11 till 29 och stor minst 30.'}]},
 {t:'Budget och sällskap',f:[
  {k:'pris',q:'Vad har du för budget för liftkort per dag?',o:[[300,'Under 300 kr'],[500,'300–500 kr'],[700,'500–700 kr'],[9999,'Över 700 kr'],[0,'Spelar ingen roll']],krav:1,h:'Gäller en vuxen, högsäsong. Billigare orter räknas också som inom budget.'},
  {k:'barn',q:'Reser du med barn?',o:[['ja','Ja'],['nej','Nej']]},
  {k:'dagar',q:'Hur länge vill du åka?',o:[[2,'1–2 dagar'],[4,'3–5 dagar'],[7,'En vecka'],[9,'Mer än en vecka']]}]},
 {t:'Viktigast för dig',f:[
  {k:'vikt',q:'Vad är viktigast för dig?',m:1,o:[['billig','Billig skidresa'],['varde','Mycket skidåkning för pengarna'],['fall','Stor fallhöjd'],['backar','Många backar'],['barn','Barnvänligt'],['nyb','Bra nybörjarområden'],['avanc','Avancerad skidåkning'],['nara','Kort restid'],['bo','Bra boendeutbud']],h:'Välj gärna flera. Det du väljer här väger tyngst i matchningen.'},
  {k:'lage',q:'Ska dagsläget påverka matchningen?',o:[['nej','Nej, jag planerar framåt'],['ja','Ja, jag åker snart']],h:'Då räknas öppna pister och liftar, snödjup, nysnö och snö i prognosen. Orter där uppgiften saknas får varken plus eller minus för det.'}]}
];
const PSTD={land:'alla',fran:'Göteborg',ort:'',satt:'bil',tid:0,niva:'bland',fh:0,stor:'alla',pris:0,barn:'nej',dagar:4,vikt:[],mjuk:[],lage:'nej'};
const plan=()=>S.plan={...PSTD,...S.plan};
const phem=r=>r.os?'no':'se',ptim=t=>t<1?Math.max(10,Math.round(t*6)*10)+' min':(Math.round(t*2)/2).toLocaleString('sv-SE')+' tim';

/* Matchningen. p = svaren, orter = databasen, vag(r) = km med bil. Samma svar ger alltid samma resultat.
   Krav sorterar bort. Önskemål ger poäng 0–1 gånger en vikt. Saknad uppgift ger 0 poäng och klarar aldrig ett krav. */
function matcha(p,orter,vag,laget){
 const pr=orter.filter(r=>r.d).map(r=>r.d),lo=Math.min(...pr),hi=Math.max(...pr),vv=orter.filter(r=>r.d&&r.ba).map(r=>r.ba/r.d).sort((a,b)=>a-b);
 const krav=k=>p[k]&&p[k]!='alla'&&!p.mjuk.includes(k),mjuk=k=>p[k]&&p[k]!='alla'&&p.mjuk.includes(k),har=(r,t)=>r.t.length?r.t.includes(t):null;
 const stl=r=>r.ba==null?null:r.ba<=10?'liten':r.ba<30?'mellan':'stor',SL={liten:0,mellan:1,stor:2},kap=v=>Math.max(0,Math.min(1,v));
 const T={
  tid:r=>vag(r)/(r.os?70:78)<=p.tid,
  fh:r=>r.fh==null?null:r.fh>=p.fh,
  stor:r=>r.ba==null?null:stl(r)==p.stor,
  pris:r=>r.d?r.d<=p.pris:null};
 const ut={bra:[],saknar:[],bort:{tid:0,fh:0,stor:0,pris:0},ensam:{tid:0,fh:0,stor:0,pris:0},stangda:0,av:0};
 for(const r of orter){
  if((p.land=='se'||p.land=='no')&&phem(r)!=p.land)continue;
  if(r.u){ut.stangda++;continue}ut.av++;
  const K=Object.keys(T).filter(krav),fel=K.filter(k=>T[k](r)===false),okant=K.filter(k=>T[k](r)===null);
  fel.forEach(k=>ut.bort[k]++);if(fel.length==1&&!okant.length)ut.ensam[fel[0]]++;
  if(fel.length)continue;if(okant.length){ut.saknar.push({r,k:okant});continue}
  const tim=vag(r)/(r.os?70:78),M={},barn=har(r,'barn'),off=har(r,'off');
  /* s: 0–1, eller null när uppgiften saknas */
  const ons=(k,w,s,ja,nej,sak)=>{if(M[k])M[k].w=Math.max(M[k].w,w);else M[k]={w,s,ja,nej,sak}};
  const B=r.ba==1?'1 backe':r.ba+' backar',bada=r.ba!=null&&r.fh!=null;
  const svar=[bada?.6*kap(r.fh/400)+(off?.4:0):null,`${nf(r.fh)} m fallhöjd${off?' och offpist':''} för vana åkare`,`${nf(r.fh)} m fallhöjd${off?'':' och ingen utpekad offpist'} är lite för avancerade`,'Fallhöjd eller backar saknas'];
  if(p.niva=='ny')ons('barn',3,barn==null?null:+barn,'Utpekad familjeort, brukar passa nybörjare','Inte utpekad för familjer och nybörjare','Uppgift om nybörjarområde saknas');
  if(p.niva=='medel')ons('medel',3,bada?.5*kap(r.fh/200)+.5*kap(r.ba/12):null,`${B} och ${nf(r.fh)} m fallhöjd räcker för medelgoda`,`${B} och ${nf(r.fh)} m fallhöjd blir snart lite för medelgoda`,'Fallhöjd eller backar saknas');
  if(p.niva=='avanc')ons('avanc',3,...svar);
  if(p.niva=='bland')ons('bland',3,bada?.5*kap(r.ba/20)+(barn?.25:0)+.25*kap(r.fh/250):null,`Bredd för blandade nivåer med ${B}`,`Begränsad variation med ${B}`,'Fallhöjd eller backar saknas');
  if(mjuk('stor'))ons('stor',3,r.ba==null?null:1-Math.abs(SL[stl(r)]-SL[p.stor])/2,`Rätt storlek, ${B}`,`Annan storlek än du ville ha, ${B}`,'Antal backar saknas');
  if(mjuk('fh'))ons('fh',3,r.fh==null?null:kap(r.fh/p.fh)**2,`Fallhöjd ${nf(r.fh)} m`,`Fallhöjd ${nf(r.fh)} m, du ville ha minst ${p.fh}`,'Fallhöjd saknas');
  if(mjuk('pris'))ons('pris',3,r.d?kap(1-(r.d-p.pris)/p.pris*2):null,`Dagskort ${r.d} kr`,`Dagskort ${r.d} kr är över din budget`,'Pris på liftkort saknas');
  if(mjuk('tid'))ons('tid',3,kap(1-(tim-p.tid)/p.tid),`Cirka ${ptim(tim)} med bil`,`Cirka ${ptim(tim)} med bil, längre än du ville`);
  if(p.satt=='tag')ons('tag',3,har(r,'tag')==null?null:+har(r,'tag'),'Tågstation i närheten','Ingen tågstation nära enligt databasen','Uppgift om tåg saknas');
  if(p.barn=='ja')ons('barn',3,barn==null?null:+barn,'Utpekad familjeort','Inte utpekad som familjeort','Uppgift om barnvänlighet saknas');
  {const n={2:5,4:12,7:20,9:28}[p.dagar],l={2:'en kort tur',4:'några dagar',7:'en vecka',9:'mer än en vecka'}[p.dagar];ons('dagar',1.5,r.ba==null?null:kap(r.ba/n),`${B} räcker för ${l}`,`${B} kan bli lite för ${l}`,'Antal backar saknas')}
  for(const v of p.vikt){const w=6;
   if(v=='billig')ons('billig',w,r.d?kap((hi-r.d)/(hi-lo)):null,`Lägre pris, ${r.d} kr för ett dagskort`,`Dagskortet kostar ${r.d} kr, bland de dyrare`,'Pris på liftkort saknas');
   if(v=='varde')ons('varde',w,r.d&&r.ba?vv.filter(x=>x<r.ba/r.d).length/(vv.length-1):null,`Mycket för pengarna, ${B} för ${r.d} kr`,`Färre backar för pengarna, ${B} för ${r.d} kr`,'Pris eller antal backar saknas');
   if(v=='fall')ons('fall',w,r.fh==null?null:kap(r.fh/700),`Stor fallhöjd, ${nf(r.fh)} m`,`Fallhöjden är ${nf(r.fh)} m`,'Fallhöjd saknas');
   if(v=='backar')ons('backar',w,r.ba==null?null:kap(r.ba/40),`Många att välja på, ${B}`,`Bara ${B}`,'Antal backar saknas');
   if(v=='barn')ons('barn',w,barn==null?null:+barn,'Utpekad familjeort','Inte utpekad som familjeort','Uppgift om barnvänlighet saknas');
   if(v=='nyb')ons('barn',w,barn==null?null:+barn,'Utpekad familjeort, brukar passa nybörjare','Inte utpekad för familjer och nybörjare','Uppgift om nybörjarområde saknas');
   if(v=='avanc')ons('avanc',w,...svar);
   if(v=='nara')ons('nara',w,kap(1.1-tim/10),`Kort resa, cirka ${ptim(tim)} med bil`,`Lång resa, cirka ${ptim(tim)} med bil`);
   if(v=='bo')ons('bo',w,r.b?1:null,'Boendetips finns för orten','','Uppgift om boende saknas')}
  /* dagsläget: bara uppgifter som är aktuella räknas, saknade påverkar inte procenten */
  const nyss=[];if(p.lage=='ja'&&laget){const u=laget(r.id),s=lny(u.s),n=lny(u.n),dj=ldjup(n),ny=n?.snowfall_7d??n?.snowfall_24h;
   if(s?.open_slopes!=null&&s.total_slopes)ons('oppet',5,.6*kap(s.open_slopes/s.total_slopes)+.4*kap(s.open_slopes/25),`${s.open_slopes} av ${s.total_slopes} pister öppna nu`,`Bara ${s.open_slopes} av ${s.total_slopes} pister öppna nu`);else nyss.push('Öppna pister');
   if(s?.open_lifts!=null&&s.total_lifts)ons('lnu',2,kap(s.open_lifts/s.total_lifts),`${s.open_lifts} av ${s.total_lifts} liftar öppna`,`Bara ${s.open_lifts} av ${s.total_lifts} liftar öppna`);
   if(dj!=null)ons('djup',2,kap(dj/80),`${dj} cm snö i pisten`,`${dj} cm snö i pisten`);else nyss.push('snödjup');
   if(ny!=null)ons('nysno',1,kap(ny/15),`${ny} cm nysnö`,ny?`${ny} cm nysnö`:'Ingen nysnö rapporterad');
   if(u.p)ons('prog',2,kap(u.p.sno_3d/15),`${u.p.sno_3d} cm snö väntas på tre dagar`,u.p.sno_3d?`${u.p.sno_3d} cm snö väntas på tre dagar`:'Ingen snö i prognosen')}
  const L=Object.values(M),W=L.reduce((a,m)=>a+m.w,0),x={r,tim,pct:Math.round(L.reduce((a,m)=>a+m.w*(m.s||0),0)/W*100)};
  x.ja=L.filter(m=>m.s!=null&&m.s>=.6).sort((a,b)=>b.w*b.s-a.w*a.s).map(m=>m.ja);x.nej=L.filter(m=>m.s!=null&&m.s<.6).sort((a,b)=>b.w-a.w).map(m=>m.nej);x.sak=[...new Set(L.filter(m=>m.s==null).map(m=>m.sak))];
  x.nyss=nyss;x.kr=K.map(k=>({tid:`cirka ${ptim(tim)} med bil`,fh:`${nf(r.fh)} m fallhöjd`,stor:B,pris:`dagskort ${r.d} kr`})[k]);
  ut.bra.push(x)}
 ut.bra.sort((a,b)=>b.pct-a.pct||a.r.q-b.r.q||(b.r.fh||0)-(a.r.fh||0)||a.r.n.localeCompare(b.r.n,'sv'));return ut}

function hittaOrt(s){s=s.trim().toLowerCase();if(!s)return;const A={...ORTER,...NSTAD,...CITY};delete A['Min plats'];const n=Object.keys(A),h=n.find(x=>x.toLowerCase()==s);if(h)return[h,A[h]];
 const m=[...ALLA.se,...ALLA.no].filter(r=>r.k.toLowerCase()==s||r.n.toLowerCase()==s);if(m.length)return[m[0].k.toLowerCase()==s?m[0].k:m[0].n,[m[0].lat,m[0].lon]];
 const b=s.length>2?n.filter(x=>x.toLowerCase().startsWith(s)):[];if(b.length==1)return[b[0],A[b[0]]]}
let psteg=0,pmax=8;
const pvald=(f,p,v)=>f.m?p[f.k].includes(v):String(p[f.k])==String(v);
function planera(flytta){const p=plan(),s=PF[psteg],n=PF.length;
 $('#pf').innerHTML=`<div class="pg0"><div class="pt0"><span>Steg ${psteg+1} av ${n}</span><b>${s.t}</b></div><div class="pb0" role="progressbar" aria-label="Framsteg" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${psteg+1}">${PF.map((_,i)=>`<i class="${i<=psteg?'on':''}"></i>`).join('')}</div></div>
 ${s.f.map(f=>`<fieldset data-f="${f.k}"><legend>${f.q}</legend><div class="po">${f.o.map(([v,t])=>`<label><input type="${f.m?'checkbox':'radio'}" name="p-${f.k}" value="${v}" ${pvald(f,p,v)?'checked':''}><span>${t}</span></label>`).join('')}</div>${f.k=='fran'?`<div id="po" ${p.fran=='annan'?'':'hidden'}><label class="f">Skriv din ort<input id="pi" list="pl" value="${esc(p.ort)}" autocomplete="off" placeholder="Till exempel Borås" aria-describedby="pe"></label><datalist id="pl">${[...new Set([...Object.keys(CITY).filter(c=>c!=MP),...Object.keys(ORTER)])].sort((a,b)=>a.localeCompare(b,'sv')).map(c=>`<option>${c}</option>`).join('')}</datalist><p id="pe" class="sm" role="alert"></p></div>`:''}${f.krav?`<label class="pk" ${p[f.k]&&p[f.k]!='alla'?'':'hidden'}><input type="checkbox" data-krav="${f.k}" ${p.mjuk.includes(f.k)?'':'checked'}><span><b>Måste uppfyllas</b> Avmarkera om det bara är ett önskemål.</span></label>`:''}${f.h?`<p class="mu sm">${f.h}</p>`:''}</fieldset>`).join('')}
 <div class="pn">${psteg?'<button class="b" data-p="bak">Tillbaka</button>':''}<button class="b p" data-p="fram">${psteg==n-1?'Visa mina skidorter':'Nästa'}</button></div>`;
 if(flytta){const l=$('#pf .pt0');l.tabIndex=-1;l.focus({preventScroll:true});scrollTo(0,l.getBoundingClientRect().top+scrollY-92)}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function planBind(){const F=$('#pf');
 F.onchange=e=>{statborja();const t=e.target,p=plan();if(t.dataset.krav){p.mjuk=t.checked?p.mjuk.filter(k=>k!=t.dataset.krav):[...p.mjuk,t.dataset.krav];return keep()}if(t.id=='pi'){p.ort=t.value;return keep()}
  const k=t.name.slice(2),f=PF[psteg].f.find(f=>f.k==k);if(!f)return;const v=f.o.find(o=>String(o[0])==t.value)[0];p[k]=f.m?(t.checked?[...p[k],v]:p[k].filter(x=>x!=v)):v;keep();
  if(k=='fran'){$('#po').hidden=v!='annan';if(v=='annan')$('#pi').focus()}const x=t.closest('fieldset').querySelector('.pk');if(x)x.hidden=!v||v=='alla'};
 F.oninput=e=>{if(e.target.id=='pi')$('#pe').textContent=''};
 F.onkeydown=e=>{if(e.key=='Enter'&&e.target.id=='pi'){e.preventDefault();F.querySelector('[data-p=fram]').click()}};
 F.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=plan();if(b.dataset.p=='bak'){psteg--;return planera(1)}
  if(psteg==0){let o;if(p.fran=='annan'){p.ort=$('#pi').value;o=hittaOrt(p.ort);if(!o){$('#pe').textContent=p.ort.trim()?'Vi hittar inte orten. Prova närmaste större stad.':'Skriv en ort först.';$('#pi').focus();return}p.ort=o[0];S.egen=o;CITY[o[0]]=o[1]}S.city=o?o[0]:p.fran;nyStad()}
  statsteg(psteg);if(psteg<PF.length-1){psteg++;return planera(1)}statslut();p.klar=1;pmax=8;keep();psteg=0;location.hash='resultat'};
 $('#prs').onclick=e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset,p=plan();
  if(d.lossa){p.mjuk=[...new Set([...p.mjuk,d.lossa])];keep();return resultat()}
  if(d.steg){statandring();psteg=+d.steg;location.hash='planera';return}
  if(d.fraga)return gfraga(d.fraga.split(','),p.barn=='ja'?'familj':'kompis');if(d.fler){pmax+=12;return resultat()}
  if(d.jmf){const std=['are,stoten,trysil'];if(std.includes(S.cmp.join()))S.cmp=[];const h=S.cmp.includes(d.jmf);if(!h&&S.cmp.length>3)return toast('Du kan jämföra fyra orter. Ta bort en först.');S.cmp=h?S.cmp.filter(i=>i!=d.jmf):[...S.cmp,d.jmf];keep();jam();$$('[data-jmf]').forEach(x=>jknapp(x));jrad();return}
  if(d.resa){const l=iland(d.resa),t=S.trip;t.days=p.dagar;if(l==LD){t.o=d.resa;keep();resa();location.hash='resa'}else{if(NO)SE.o=d.resa;else S.no={...S.no,o:d.resa};keep();location.href=adr(l)+'#resa'}}
  if(d.bok&&window.goatcounter?.count)window.goatcounter.count({path:'bokning/'+d.bok,title:'Klick på bokning',event:true})}}
const jknapp=x=>{const a=S.cmp.includes(x.dataset.jmf);x.setAttribute('aria-pressed',a);x.textContent=a?'Vald':'Jämför'};
const jrad=()=>{const n=S.cmp.length,v=$$('[data-jmf][aria-pressed=true]').length;$('#pj').hidden=!v;$('#pj').innerHTML=v?`<span>${n} ${n==1?'ort vald':'orter valda'}</span><a class="b p" href="#jamfor">Jämför nu</a>`:''};
/* bokningsdelen, används både på resultatkorten och på ortens sida */
function boka(r,rub='h4'){const L=boklank(r.id);if(!L.length)return'';const an=L.some(x=>x.annons);
 return `<div class="bo0"><${rub}>Boka din skidresa</${rub}><div class="bk0">${L.map(x=>`<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer${x.annons?' sponsored nofollow':''}" data-bok="${r.id}/${x.k}">${x.namn}${x.annons?`<em>Annons${x.partner?', '+esc(x.partner):''}</em>`:''}<span class="vh"> (öppnas i ny flik)</span></a>`).join('')}</div>${an?'<p class="mu sm">Vi kan få ersättning när du bokar via länkar märkta Annons. Det påverkar inte matchningen.</p>':''}</div>`}
const BIK={boende:'<path d="M3.500 11.500L12 4.500l8.500 7"/><path d="M6 10v9.500h12V10M10 19.500v-5h4v5"/>',liftkort:'<rect x="6" y="3" width="12" height="18" rx="2.500"/><path d="M10.500 6h3M8.500 16.500l3-5 1.700 2.500 1-1.300 1.800 3.800z"/>',hyra:'<path d="M8 3.500v14c0 2 .5 3 1.500 3M12 3.500v14c0 2 .5 3 1.500 3M6.500 12h7"/><path d="M18.500 5v15M16.800 17.500h3.400M17.500 5h2"/>',skidskola:'<circle cx="13.500" cy="4.500" r="2"/><path d="M12 8.500l-3 4.500 4.500 2-1 4.500M12 8.500l3.500 3 3-.5M4 17.500l14 4c1 .3 2 0 2.500-.8"/>',paket:'<path d="M4 9h16v11H4zM3 5.500h18V9H3zM12 5.500V20M12 5.500C10 1.500 6 2.500 8 5.500M12 5.500c2-4 6-3 4 0"/>'},BNA={boende:'Boende',liftkort:'Liftkort',hyra:'Skidhyra',skidskola:'Skidskola',paket:'Paketresa'};
/* bokningsrutan högt upp på ortens sida */
function bokruta(r){const L=boklank(r.id);if(!L.length)return'';const an=L.some(x=>x.annons);
 return `<section class="bkr" aria-labelledby="l-boka"><h3 id="l-boka">Boka din skidresa</h3><div>${L.map(x=>`<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer${x.annons?' sponsored nofollow':''}" data-bok="${r.id}/${x.k}"><svg viewBox="0 0 24 24" aria-hidden="true">${BIK[x.k]}</svg><span>${BNA[x.k]}${x.annons?`<em>Annons${x.partner?', '+esc(x.partner):''}</em>`:''}</span><span class="vh"> (öppnas i ny flik)</span></a>`).join('')}</div><p>${an?'Vi kan få ersättning när du bokar via länkar märkta Annons. Det påverkar inte matchningen.':'Du bokar direkt hos orten eller boendet.'}</p></section>`}
const lkort=r=>{if(!LAGE)return'';const{s,n,v}=lget(r.id),S=lny(s),d=ldjup(lny(n)),D=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`;return D('Temperatur nu',v?gr(v.temperature):'Uppgift saknas')+D('Öppna pister nu',S?.open_slopes!=null?`${S.open_slopes} av ${S.total_slopes}`:'Uppgift saknas')+D('Öppna liftar nu',S?.open_lifts!=null?`${S.open_lifts} av ${S.total_lifts}`:'Uppgift saknas')+D('Snödjup i pisten',d!=null?d+' cm':'Uppgift saknas')};
function kort(x,i){const r=x.r,nd=[...x.nej,...x.sak.map(s=>s+' i databasen'),...(x.nyss.length?[x.nyss.join(' och ').replace(/^s/,'S')+' just nu: uppgift saknas, räknas inte']:[])];return `<article class="mk"><a class="mb" href="#${r.id}" tabindex="-1" aria-hidden="true">${bild(r)}</a><div class="mi"><div class="mt"><div><h3><a href="#${r.id}">${r.n}</a></h3><p class="mu sm">${r.os?'Norge':'Sverige'}, ${r.k==r.n||r.k==r.l?r.l:r.k+', '+r.l}</p></div><div class="mp" style="--p:${x.pct}" role="img" aria-label="${x.pct} procent matchning"><b>${x.pct}%</b></div></div>
 <dl class="ms"><div><dt>Fallhöjd</dt><dd>${nn(r.fh,' m')}</dd></div><div><dt>Liftar</dt><dd>${nn(r.li)}</dd></div><div><dt>Backar</dt><dd>${nn(r.ba)}</dd></div><div><dt>Liftkort från</dt><dd>${r.d?kr(r.d):'Uppgift saknas'}</dd></div><div><dt>Restid med bil</dt><dd>cirka ${ptim(x.tim)}</dd></div>${lkort(r)}</dl>
 ${x.kr.length?`<p class="sm mkr"><b>Klarar dina krav:</b> ${x.kr.join(', ')}</p>`:''}
 <div class="mw">${x.ja.length?`<div><h4>Därför passar den</h4><ul class="ja">${x.ja.map(t=>`<li>${t}</li>`).join('')}</ul></div>`:''}${nd.length?`<div><h4>Stämmer sämre</h4><ul class="ne">${nd.map(t=>`<li>${t}</li>`).join('')}</ul></div>`:''}</div>
 ${boka(r)}<div class="ma0"><a class="b p" href="#${r.id}">Läs mer</a><button class="b" data-jmf="${r.id}" aria-pressed="${S.cmp.includes(r.id)}" aria-label="Jämför ${r.n}">${S.cmp.includes(r.id)?'Vald':'Jämför'}</button><button class="b" data-resa="${r.id}">Lägg till i Min resa</button><button class="b" data-dela="${r.id}">Dela</button></div></div></article>`}
function resultat(){const p=plan();if(!p.klar){$('#prs').innerHTML='<h1>Sätt ihop min skidresa</h1><p>Svara på några frågor så hittar vi orterna som passar dig.</p><p><button class="b p" data-steg="0">Börja här</button></p>';return}
 const A=[...ALLA.se,...ALLA.no],m=matcha(p,A,r=>km(r),lget),L=m.bra,namn=(k,v)=>PF.flatMap(s=>s.f).find(f=>f.k==k).o.find(o=>String(o[0])==String(v))?.[1],st=k=>PF.findIndex(s=>s.f.some(f=>f.k==k));
 const kr0=[...(p.land=='se'||p.land=='no'?['land']:[]),...['tid','fh','stor','pris'].filter(k=>p[k]&&p[k]!='alla'&&!p.mjuk.includes(k))],on=[...p.mjuk.filter(k=>p[k]&&p[k]!='alla').map(k=>[k,PKRAV[k]+': '+namn(k,p[k]).toLowerCase()]),['niva',namn('niva',p.niva)],...(p.satt=='tag'?[['satt','Tåg eller buss']]:[]),...(p.barn=='ja'?[['barn','Med barn']]:[]),['dagar',namn('dagar',p.dagar)],...(p.lage=='ja'?[['lage','Dagsläget räknas']]:[]),...p.vikt.map(v=>['vikt',namn('vikt',v)])];
 const ch=(k,t)=>`<button data-steg="${st(k)}" aria-label="Ändra: ${esc(t)}">${t}</button>`,los=Object.keys(m.ensam).filter(k=>m.ensam[k]).sort((a,b)=>m.ensam[b]-m.ensam[a]),hin=Object.keys(m.bort).filter(k=>m.bort[k]).sort((a,b)=>m.bort[b]-m.bort[a]);
 const lossa=(l,t)=>l.length?`<p>${t}</p><div class="row">${l.map(k=>`<button class="b" data-lossa="${k}">Gör ${PKRAV[k].toLowerCase()} till önskemål${m.ensam[k]?` (+${m.ensam[k]})`:''}</button>`).join('')}</div>`:'';
 $('#prs').innerHTML=`<h1>${L.length?`Dina bästa skidorter`:'Ingen ort klarar alla krav'}</h1><p role="status">${L.length} av ${m.av} orter klarar dina krav. Restid från ${esc(fran())}.</p>
 <div class="pv"><div><h2>Krav</h2><div class="ch">${kr0.length?kr0.map(k=>ch(k,k=='land'?namn(k,p[k]):PKRAV[k]+': '+namn(k,p[k]).toLowerCase())).join(''):'<span class="mu">Inga</span>'}</div><p class="mu sm">Orter som inte klarar kraven visas inte.</p></div><div><h2>Önskemål</h2><div class="ch">${on.map(a=>ch(...a)).join('')}</div><p class="mu sm">Påverkar matchningen i procent. Tryck för att ändra.</p></div></div>
 ${p.satt=='flyg'?'<p class="im">Uppgifter om flyg finns inte i databasen, så ditt val av flyg påverkar inte resultatet. Restiden gäller bil.</p>':p.satt=='tag'?'<p class="im">Restiden gäller bil. Tider för tåg och buss finns inte i databasen, men orter med tågstation nära får högre matchning.</p>':''}
 ${L.length>1?`<div class="gcta"><div><b>Ska ni åka flera?</b><span>Låt alla rösta på de bästa orterna.</span></div><button class="b p" data-fraga="${L.slice(0,4).map(x=>x.r.id).join()}">Fråga gänget</button></div>`:''}<div class="ml0">${L.slice(0,pmax).map(kort).join('')}</div>${L.length>pmax?'<p><button class="b" data-fler="1">Visa fler</button></p>':''}
 ${L.length<4?lossa(L.length?los:(los.length?los:hin),L.length?'Vill du se fler? Lätta på ett krav:':'Prova att lätta på ett krav:'):''}
 ${m.saknar.length?`<details><summary>${m.saknar.length} ${m.saknar.length==1?'ort kan passa, men uppgift':'orter kan passa, men uppgifter'} saknas</summary><p class="mu sm">Vi kan inte bekräfta att de klarar kraven, därför får de ingen matchning.</p><ul>${m.saknar.sort((a,b)=>a.r.q-b.r.q||(b.r.fh||0)-(a.r.fh||0)).slice(0,60).map(({r,k})=>`<li><a href="#${r.id}">${r.n}</a> <span class="mu">${k.map(x=>PKRAV[x].toLowerCase()).join(' och ')} saknas</span></li>`).join('')}</ul></details>`:''}
 ${m.stangda?`<p class="mu sm">${m.stangda} anläggningar är inte med eftersom det är osäkert om de är öppna.</p>`:''}<p><button class="b" data-steg="0">Ändra svaren</button></p>`;jrad()}
