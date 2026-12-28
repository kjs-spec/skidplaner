import{tolkaRobots,farHamtas}from'./insamling/leverantorer/robots.mjs';
const UA={'User-Agent':'Skidplaner.se/1.0 (+https://skidplaner.se/)'},RB={};const T=u=>fetch(u,{headers:UA,signal:AbortSignal.timeout(15e3)});
const rob=async o=>RB[o]??=await T(o+'/robots.txt').then(async s=>s.ok?tolkaRobots(await s.text()):[]).catch(()=>[]);
const RE=/bok[ae]|bestill|book|boende|overnatt|stug|skipass|liftkort|skid?pass|heiskort|skikort|priser|hyr|utleie|leie|rental|uthyr|skidskola|skiskole|paket|pakke|shop|webbshop|kjop|kj%C3%B8p/i;
const L=`tanndalen https://www.tanndalen.com/
ramundberget https://www.ramundberget.se/sv
funasdalsberget https://www.funasdalen.se/
funasfjallen https://funasfjallen.se/
bydalsfjallen https://www.bydalsfjallen.se/
kittelfjall https://kittelfjall.com/
hemavan https://hemavan.nu/
storlien https://www.storlien.se/
trillevallen https://www.trillevallen.se/
bjursas https://www.bjursas.com/
bjursas2 https://www.bjursas.se/
klimpfjall https://www.klimpfjall.se/
safsen https://www.safsen.se/
fjatervalen https://fjatervalen.se/
hassela https://hasselaski.se/
storklinten https://www.storklinten.se/
borgafjall https://www.borgafjall.se/
kabdalis https://www.kabdalis.se/
tarnaby https://www.tarnaby.se/
hovfjallet https://hovfjallet.se/
edsasdalen https://www.edsasdalen.se/
grovelfjall https://www.grovelfjall.se/
dundret https://www.dundretlapland.com/
valfjallet https://www.valfjallet.se/
gesundaberget https://www.gesundaberget.se/
sunne https://www.skisunne.se/
agnasbacken https://www.agnasbacken.se/
vallasen https://www.vallasen.se/
geilo https://www.skigeilo.no/
voss https://www.vossresort.no/
myrkdalen https://www.norwaysbest.com/no/myrkdalen
skeikampen https://skeikampen.no/
uvdal https://www.uvdal.no/
rauland https://www.rauland.org/
rauland2 https://www.raulandskisenter.no/
sirdal https://www.sirdalskisenter.no/
sirdal2 https://www.visitsirdal.com/
gala https://www.gala.no/
gala2 https://www.galaresort.no/
tyin https://www.filefjell.com/
tyin2 https://www.tyinfilefjell.no/
bjorli https://bjorli.no/
sogn https://www.sognskisenter.no/`.split('\n').map(l=>l.split(' '));
await Promise.all(L.map(async([n,u])=>{try{if(!farHamtas(await rob(new URL(u).origin),u))return console.log('K',n,u,'robots');const s=await T(u),t=await s.text();
 const M=new Map();for(const m of t.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]{0,400}?)<\/a>/gi)){let h;try{h=new URL(m[1].replace(/&amp;/g,'&'),s.url).href}catch{continue}const x=m[2].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,32);if(/^https:/.test(h)&&RE.test(h+' '+x)&&!/\.(css|js|png|jpe?g|webp|pdf)|facebook|instagram|google\./i.test(h)&&!M.has(h))M.set(h,x)}
 console.log('K',n,s.status,s.url,'|',(t.match(/<title[^>]*>([^<]*)/i)||[])[1]?.trim().slice(0,60),'|',[...M].slice(0,24).map(([h,x])=>h.replace(new URL(s.url).origin,'~')+' ['+x+']').join(' ; '))}catch(e){console.log('K',n,u,'fel',e.cause?.code||e.name)}}));
