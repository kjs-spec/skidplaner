import{tolkaRobots,farHamtas}from'./insamling/leverantorer/robots.mjs';
const UA={'User-Agent':'Skidplaner.se/1.0 (+https://skidplaner.se/)'},RB={};const T=u=>fetch(u,{headers:UA,signal:AbortSignal.timeout(15e3)});
const rob=async o=>RB[o]??=await T(o+'/robots.txt').then(async s=>s.ok?tolkaRobots(await s.text()):[]).catch(()=>[]);
const RE=/bok[ae]|bestill|book|boende|overnatt|stug|skipass|liftkort|skid?pass|heiskort|skikort|priser|hyr|utleie|leie|rental|uthyr|skidskola|skiskole|paket|pakke|shop|webbshop|kjop|kj%C3%B8p/i;
const L=`ramundberget https://www.ramundberget.se/sv/skidakning
ramundberget1 https://www.ramundberget.se/sv/skidakning/liftkort
ramundberget2 https://www.ramundberget.se/sv/skipass
myrkdalen https://www.norwaysbest.com/no/myrkdalen/skisenter
voss https://www.vossresort.no/skisenter/
voss2 https://www.vossresort.no/skikort/
dundret https://www.dundretgallivare.se/boka
borgafjall https://www.borgafjall.com/
borgafjall2 https://www.borgafjallhotell.se/
rauland https://www.raulandski.no/
rauland2 https://rauland.org/
rauland3 https://www.rauland.no/
sirdal https://www.sirdal.no/
sirdal2 https://www.sirdal-skisenter.no/
sirdal3 https://sirdalskisenter.no/
sirdal4 https://www.visitsirdal.no/
gala https://www.galafjell.no/
gala2 https://www.visitgala.no/
gala3 https://galaskisenter.no/
gala4 https://www.galahogfjellshotell.no/
uvdal https://www.uvdalskisenter.no/
uvdal2 https://uvdal.no/uvdal-alpinsenter/
hovfjallet https://hovfjallet.se/boende
hovfjallet2 https://hovfjallet.se/skidpass
hovfjallet3 https://hovfjallet.se/liftkort
hovfjallet4 https://hovfjallet.se/skiduthyrning
kabdalis https://kabdalis.com/
kabdalis2 https://www.kabdalis.com/
sunne https://skisunne.se/
sunne2 https://www.sunneski.se/
rattvik https://www.rattviksbacken.se/
vallasen https://vallasen.se/priser`.split('\n').map(l=>l.split(' '));
const N=JSON.parse((await import('node:fs')).readFileSync('nya.json','utf8'));
await Promise.all(L.map(async([n,u])=>{try{if(!farHamtas(await rob(new URL(u).origin),u))return console.log('K',n,u,'robots');const s=await T(u),t=await s.text();
 const M=new Map();for(const m of t.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]{0,400}?)<\/a>/gi)){let h;try{h=new URL(m[1].replace(/&amp;/g,'&'),s.url).href}catch{continue}const x=m[2].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,32);if(/^https:/.test(h)&&RE.test(h+' '+x)&&!/\.(css|js|png|jpe?g|webp|pdf)|facebook|instagram|google\./i.test(h)&&!M.has(h))M.set(h,x)}
 console.log('K',n,s.status,s.url,'|',(t.match(/<title[^>]*>([^<]*)/i)||[])[1]?.trim().slice(0,60),'|',[...M].slice(0,24).map(([h,x])=>h.replace(new URL(s.url).origin,'~')+' ['+x+']').join(' ; '))}catch(e){console.log('K',n,u,'fel',e.cause?.code||e.name)}}));

await Promise.all(Object.entries(N).flatMap(([id,o])=>Object.entries(o).map(async([k,u])=>{try{const s=await T(u),t=await s.text();console.log('K V',id,k,s.status,s.redirected?s.url:'','|',(t.match(/<title[^>]*>([^<]*)/i)||[])[1]?.trim().slice(0,70))}catch(e){console.log('K V',id,k,u,'fel',e.cause?.code||e.name)}})));
