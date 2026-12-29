/* Orternas egna webbplatser. Bara sidor där uppgifterna visas öppet, robots.txt tillåter hämtning och inget förbud mot användning har hittats (genomgång 27 december 2026).
   Högst var tredje timme på dagen, med egen User-Agent. Svarar sidan 401, 403 eller 429 slutar vi i ett dygn. Vill en ort inte vara med: ta bort raden i kallor.json.
   Ny ort: lägg till i SIDOR och peka på nyckeln i kallor.json. las(t) får sidans text och returnerar pister och liftar som [öppna, totalt], och snö om det finns. */
import{tolkaRobots,farHamtas}from'./robots.mjs';
export const info={namn:'Orternas egna webbplatser',url:'https://skidplaner.se/#kvalitet',licens:'Källa anges per ort'};
const ENT={amp:'&',nbsp:' ',minus:'−',ndash:'–',deg:'°',aring:'å',auml:'ä',ouml:'ö',Aring:'Å',Auml:'Ä',Ouml:'Ö'};
export const text=h=>h.replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi,' ').replace(/<!--[\s\S]*?-->/g,' ').replace(/<[^>]+>/g,' ').replace(/&#x([0-9a-f]+);?/gi,(m,x)=>String.fromCodePoint(parseInt(x,16))).replace(/&#(\d+);?/g,(m,x)=>String.fromCodePoint(+x)).replace(/&([a-z]+);?/gi,(m,x)=>ENT[x]??m).replace(/[\s\u00a0]+/g,' ');
const par=(t,re)=>{const m=t.match(re);return m?[+m[1],+m[2]]:null},tal=(t,re)=>{const m=t.match(re);return m?+m[1]:null};
/* svensk tid till ISO */
export function svtid(d,kl){const u=new Date(`${d}T${kl.replace('.',':').slice(0,5)}:00Z`),l=new Date(u.toLocaleString('en-US',{timeZone:'Europe/Stockholm'})),z=new Date(u.toLocaleString('en-US',{timeZone:'UTC'}));return new Date(u-(l-z)).toISOString()}
const dag=(nu,n=0)=>new Date(nu-n*864e5).toLocaleDateString('sv-SE',{timeZone:'Europe/Stockholm'});
const MAN=['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'];
export function andrad(t,nu,re=/(?:Uppdaterad|Uppdaterat|Senast uppdaterad)\s*:?\s*/i){const i=t.search(re);if(i<0)return null;const s=t.slice(i).replace(re,'').slice(0,40);let m;
 if(m=s.match(/^(i ?dag|i ?går)\s*(?:kl\.?)?\s*(\d{1,2}[:.]\d\d)/i))return svtid(dag(nu,/går/i.test(m[1])?1:0),m[2].padStart(5,'0'));
 if(m=s.match(/^(\d{4}-\d\d-\d\d)\s+(\d\d:\d\d)/))return svtid(m[1],m[2]);
 if(m=s.match(/^(\d{1,2}) ([a-zå]{3})[a-z]* (?:kl\.? )?(\d{1,2}[:.]\d\d)/i)){const k=MAN.indexOf(m[2].toLowerCase());if(k<0)return null;let y=+dag(nu).slice(0,4);const f=y=>svtid(`${y}-${String(k+1).padStart(2,'0')}-${m[1].padStart(2,'0')}`,m[3].padStart(5,'0'));return Date.parse(f(y))>nu+864e5?f(y-1):f(y)}
 return null}
const S='https://www.skistar.com/sv/vara-skidorter/',skistar=(namn,k,omrade)=>({namn,omrade,u:`${S}${k}/vinter-i-${k}/vader-och-backar/`,las:t=>({pister:par(t,/(\d+) ?\/ ?(\d+) Öppna pister/i),liftar:par(t,/(\d+) ?\/ ?(\d+) Öppna liftar/i)})});
/* SkiStars egen sida för ett enskilt skidområde: öppet just nu per svårighetsgrad, snödjup och listor. Parker och barnområden utan färg räknas inte. */
const FARG={'Mycket lätt':'gron','Lätt':'bla','Medelsvår':'rod','Svår':'svart'},NIVA={Öppen:1,Stängd:0,'Delvis öppen':2};
const rader=(s,re)=>{const ut=[],h=[...s.matchAll(re)];h.forEach((m,i)=>{const del=s.slice(m.index+m[0].length,h[i+1]?.index??s.length);for(const x of del.matchAll(/([^()]{2,60}?) ?, (?:(\S{1,4}) \2 )?\1 ?(Öppen|Stängd|Delvis öppen)/g))ut.push([x[1].trim(),NIVA[x[3]],m[1]])});return ut};
const summa=(s,re)=>{const m=[...s.matchAll(re)];return m.length?m.reduce((a,x)=>[a[0]+ +x[2],a[1]+ +x[3]],[0,0]):null};
export function omradet(t){const L=/(Kabinbanor|Gondolliftar|Stolliftar|Bygelliftar|Knappliftar|Rullband) \((\d+)\/(\d+)\)/g,P=/(Mycket lätt|Lätt|Medelsvår|Svår) \((\d+)\/(\d+)\)/g,j=t.search(/\d+ av \d+ pister öppna/),a=j<0?'':t.slice(0,j).split('Interaktiv pistkarta')[0],b=j<0?'':t.slice(j).split(/Interaktiv pistkarta|Öppettider/)[0].split(/ Övriga /)[0],s=t.match(/Aktuellt snödjup Terräng.*?Aktuellt snödjup/)?.[0]||'';
 const kat=Object.fromEntries([...b.matchAll(P)].map(m=>[FARG[m[1]],[+m[2],+m[3]]]));
 return{pister:summa(b,P),liftar:summa(a,L),kategorier:kat,djup:tal(s,/ Pist (\d+) cm/),terrang:tal(s,/ Terräng (\d+) cm/),dygn:tal(s,/senaste 24h (\d+) cm/),plats:s.match(/snökanoner \(([^)]{2,40})\)/)?.[1]||null,listor:{liftar:rader(a,L).map(x=>[x[0],x[1]]),pister:rader(b,P).map(x=>[x[0],x[1],FARG[x[2]]])}}}
const salen=(namn,k)=>({namn:'SkiStar '+namn,u:`${S}salen/vinter-i-salen/vader-och-backar/${k}/SimpleView/`,url:`${S}salen/vinter-i-salen/vader-och-backar/`,las:omradet,utan:1});
export const SIDOR={
 lindvallen:salen('Lindvallen','lindvallen'),hogfjallet:salen('Högfjället','hogfjallet'),tandadalen:salen('Tandådalen','tandadalen'),hundfjallet:salen('Hundfjället','hundfjallet'),
 are:skistar('SkiStar Åre','are','Åre och Duved'),
 vemdalen:skistar('SkiStar Vemdalen','vemdalen','Vemdalen'),
 ramundberget:{namn:'Ramundberget',u:'https://www.ramundberget.se/sv/information/liftstatus-vinter',las:t=>({pister:par(t,/Nedfarter (\d+) ?\/ ?(\d+)/),liftar:par(t,/Liftar (\d+) ?\/ ?(\d+)/),terrang:tal(t,/Natursnödjup (\d+) cm/),dygn:tal(t,/Snöat senaste 24 h (\d+) cm/)}),utan:1},
 idre:{namn:'Idre Fjäll',u:'https://www.idrefjall.se/',las:t=>({pister:par(t,/Pister (\d+) ?\/ ?(\d+)/),liftar:par(t,/Liftar (\d+) ?\/ ?(\d+)/),djup:tal(t,/Snödjup (\d+) ?cm/i),ospec:1})},
 klappen:{namn:'Kläppen',u:'https://www.klappen.se/klappen-idag/',las:t=>({pister:par(t,/Öppna backar (\d+) ?\/ ?(\d+)/),liftar:par(t,/Öppna liftar (\d+) ?\/ ?(\d+)/),djup:tal(t,/I pisten (\d+) cm/),terrang:tal(t,/Terräng (\d+) cm/),dygn:tal(t,/Nysnö (\d+) cm/)})},
 bydalen:{namn:'Bydalsfjällen',u:'https://www.bydalsfjallen.se/',las:t=>({pister:par(t,/Pister (\d+) ?\/ ?(\d+)/),liftar:par(t,/Liftar (\d+) ?\/ ?(\d+)/)}),u2:'https://www.bydalsfjallen.se/liftar-pister-vader/',las2:t=>({djup:tal(t,/Pist: (\d+) cm/),terrang:tal(t,/Terräng: (\d+) cm/),dygn:tal(t,/Nysnö: (\d+) cm/)})},
 branas:{namn:'Branäs',u:'https://www.branas.se/skidakning-i-branas/backar-och-vader/',las:t=>({pister:par(t,/Backar (\d+) ?\/ ?(\d+)/),liftar:par(t,/Liftar (\d+) ?\/ ?(\d+)/),djup:tal(t,/Längdspår [\d,]+ ?\/ ?[\d,]+ km [−-]?\d+ ?° ?(\d+) cm/)??tal(t,/(\d+) cm Aktuellt snödjup/i),ospec:1})},
 lofsdalen:{namn:'Lofsdalen',u:'https://www.lofsdalen.com/sv/webbkamera-pist',las:t=>{const l=t.match(/ÖPPETTIDER LIFTAR(.*?)(?:fr\.o\.m|Webbkamera)/)?.[1]||'',p=t.match(/Nedfart Status(.*?)Pistkarta/)?.[1]||'',n=(s,re)=>(s.match(re)||[]).length;return{liftar:[n(l,/Öppet/g),n(l,/\d\.\d\d-\d/g)],pister:[n(p,/Öppet/g),n(p,/\d+\. [A-ZÅÄÖ]/g)]}}},
 romme:{namn:'Romme Alpin',u:'https://www.rommealpin.se/sv/romme-idag',las:t=>({pister:par(t,/Öppna nedfarter:? (\d+) ?(?:\/|av) ?(\d+)/i),liftar:par(t,/Öppna liftar:? (\d+) ?(?:\/|av) ?(\d+)/i),djup:tal(t,/Snödjup (\d+)/i),ospec:1})},
 himmelfjall:{namn:'Idre Himmelfjäll',u:'https://www.idrehimmelfjall.se/',las:t=>({pister:par(t,/Pister (\d+) ?\/ ?(\d+)/),liftar:par(t,/Liftar (\d+) ?\/ ?(\d+)/),djup:tal(t,/Snödjup - Pist (\d+) cm/),terrang:tal(t,/Snödjup - Terräng (\d+) cm/)}),re:/Fjällfallet \S+ Uppdaterad\s*:\s*/,
  /* tiden på sidan är när en pist eller lift senast bytte status, inte när uppgiften kontrollerades */
  senast:1}
};
const rimlig=p=>p&&p[1]>0&&p[1]<400&&p[0]>=0&&p[0]<=p[1];
export function tolka(k,t,nu,t2){const s=SIDOR[k],x={...s.las(t),...(t2&&s.las2?Object.fromEntries(Object.entries(s.las2(t2)).filter(a=>a[1]!=null)):{})};
 if(!rimlig(x.pister)||!rimlig(x.liftar))throw Error('hittar inte pister och liftar på sidan');
 const iso=new Date(nu).toISOString(),a=s.utan?null:andrad(t,nu,s.re),cm=v=>v!=null&&v>=0&&v<700?v:null,[po,pt]=x.pister,[lo,lt]=x.liftar,djup=cm(x.djup)||null;
 return{status:{open_slopes:po,total_slopes:pt,closed_slopes:pt-po,open_lifts:lo,total_lifts:lt,closed_lifts:lt-lo,resort_open:null,...(s.omrade?{omrade:s.omrade}:{}),...(x.kategorier?{kategorier:x.kategorier}:{}),source_timestamp:iso,andrad:a&&Date.parse(a)<=nu+36e5?a:null,...(s.senast?{senast:1}:{})},
  sno:djup!=null||cm(x.terrang)!=null?{snow_depth_top:djup,snow_depth_base:null,snow_depth_terrain:cm(x.terrang),snowfall_24h:cm(x.dygn),snowfall_7d:null,...(x.ospec&&djup!=null?{ospec:1}:{}),...(x.plats&&djup!=null?{plats:x.plats}:{}),source_timestamp:iso}:null,...(x.listor||{})}}
export async function hamta(ids,{raw,logg,vanta,forra={},nu=Date.now()}){const ut={},R={},t=+new Date(nu).toLocaleString('sv-SE',{timeZone:'Europe/Stockholm',hour:'2-digit',hour12:false}).slice(0,2);
 for(const k of new Set(ids)){const s=SIDOR[k],f=forra[k];if(!s){logg('fel','egen','okänd sida: '+k);continue}const bas={...f,kalla:'egen_'+k,...(f?.status&&s.omrade?{status:{...f.status,omrade:s.omrade}}:{})};
  if(f?.paus>nu||f?.status&&(nu-f.h<2.8*36e5||t<6||t>=22)){ut[k]=bas;continue}
  try{const o=new URL(s.u).origin;if(!R[o]){const r=await raw(o+'/robots.txt');if(!r.ok&&r.status!=404)throw Error('robots.txt gav '+r.status);R[o]=r.ok?tolkaRobots(await r.text()):[];await vanta(400)}
   const las=async u=>{if(!farHamtas(R[o],u))throw Object.assign(Error('robots.txt tillåter inte längre hämtning'),{stopp:1});const r=await raw(u);if([401,403,429].includes(r.status))throw Object.assign(Error('HTTP '+r.status+', väntar ett dygn'),{stopp:1});if(!r.ok)throw Error('HTTP '+r.status);await vanta(600);return text(await r.text())};
   const a=await las(s.u),b=s.u2?await las(s.u2).catch(()=>null):null;ut[k]={...tolka(k,a,nu,b),h:nu,ok:new Date(nu).toISOString(),fel:null,kalla:'egen_'+k}}
  catch(e){logg('fel','egen',e.message,k);ut[k]={...bas,fel:e.message,...(e.stopp?{paus:nu+864e5}:{})}}}
 return ut}
export const kallor=(lev={},ids=[])=>Object.fromEntries([...new Set(ids)].filter(k=>SIDOR[k]).map(k=>['egen_'+k,{namn:SIDOR[k].namn,url:SIDOR[k].url||SIDOR[k].u,licens:'Ortens egen sida',ok:lev[k]?.ok||null,fel:lev[k]?.fel||null}]));
