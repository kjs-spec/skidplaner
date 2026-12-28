import{tolkaRobots,farHamtas}from'./insamling/leverantorer/robots.mjs';
const UA={'User-Agent':'Skidplaner.se/1.0 (+https://skidplaner.se/)'},RB={};const T=u=>fetch(u,{headers:UA,signal:AbortSignal.timeout(20e3)});
const rob=async o=>RB[o]??=await T(o+'/robots.txt').then(async s=>s.ok?tolkaRobots(await s.text()):[]).catch(()=>[]);
const S=(k,x)=>`https://www.skistar.com/sv/vara-skidorter/${k}/vinter-i-${k}/${x}/`;
const L=['are','salen','vemdalen','trysil','hemsedal'].flatMap(k=>[S(k,'mat-och-noje'),S(k,'aktiviteter')]).concat(`https://www.stoten.se/mat-och-nojen/restauranger/
https://www.klappen.se/mat-och-noje/restauranger/
https://www.klappen.se/att-gora/
https://www.idrefjall.se/mat-och-noje/
https://www.idrefjall.se/semester-i-fjallen/aktivitetscenter/
https://www.branas.se/mat-noje-restauranger-i-branas/
https://www.branas.se/barn/aktiviteter/
https://www.rommealpin.se/sv/mat-dryck
https://www.ramundberget.se/sv/mat-och-dryck
https://www.tanndalen.com/mat-noeje/
https://www.tanndalen.com/aktiviteter/
https://riksgransen.se/utbud-upplevelser/mat-noje/restauranger/
https://riksgransen.se/utbud-upplevelser/aktiviteter-aventyr/vinteraktiviteter/
https://hemavan.nu/restauranger/
https://www.skigeilo.no/utforsk-oss/mat-og-drikke
https://www.geilo.com/en/tourist-information/food-and-beverages/restaurant
https://www.alpinco.com/no/hafjell/restauranter
https://www.alpinco.com/no/kvitfjell/restauranter
https://www.trysil.com/aktiviteter/
https://www.trysil.com/spisesteder/
https://hemsedal.com/vinteraktiviteter
https://hemsedal.com/mat-uteliv-handel
https://hemsedal.com/artikler/afterski-guide-til-hemsedal`.split('\n'));
for(const u of L){try{if(!farHamtas(await rob(new URL(u).origin),u)){console.log('K #',u,'robots');continue}const s=await T(u);let t=await s.text();
t=t.replace(/<(script|style|nav|header|footer|svg|noscript)[\s\S]*?<\/\1>/gi,' ').replace(/<\/(h\d|p|li|div|a)>/gi,' | ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&#x([0-9a-f]+);/gi,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&(auml|ouml|aring|Auml|Ouml|Aring|amp|eacute|oslash|aelig);/g,(_,k)=>({auml:'ä',ouml:'ö',aring:'å',Auml:'Ä',Ouml:'Ö',Aring:'Å',amp:'&',eacute:'é',oslash:'ø',aelig:'æ'}[k])).replace(/\s+/g,' ').replace(/(\| )+/g,'| ');
console.log('K #',u,s.status,t.length);for(let i=0;i<Math.min(t.length,9000);i+=900)console.log('K '+t.slice(i,i+900))}catch(e){console.log('K #',u,'fel',e.cause?.code||e.name)}}
