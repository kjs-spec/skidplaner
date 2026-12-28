import{tolkaRobots,farHamtas}from'./insamling/leverantorer/robots.mjs';
const UA={'User-Agent':'Skidplaner.se/1.0 (+https://skidplaner.se/)'},RB={};const T=u=>fetch(u,{headers:UA,signal:AbortSignal.timeout(20e3)});
const rob=async o=>RB[o]??=await T(o+'/robots.txt').then(async s=>s.ok?tolkaRobots(await s.text()):[]).catch(()=>[]);
const S=(k,x)=>`https://www.skistar.com/sv/vara-skidorter/${k}/vinter-i-${k}/${x}/`;
const L=['are','salen','vemdalen','trysil','hemsedal'].map(k=>S(k,'mat-och-noje')).concat(`https://www.vastfjallet.se/
https://www.stoten.se/aktiviteter/
https://www.stoten.se/
https://www.branas.se/
https://www.hunderfossen.no/vinter
https://www.trysil.com/en/things-to-do/
https://www.visittrysil.no/
https://www.idrefjall.se/semester-i-fjallen/aktiviteter-vinter/
https://www.idrefjall.se/semester-i-fjallen/
https://funasfjallen.se/
https://hemavan.nu/aktiviteter/
https://www.geilo.com/nb/vinteraktiviteter
https://www.geilo.com/nb/aktiviteter/hundekjoring
https://www.skigeilo.no/vinter/afterski
https://www.alpinco.com/no/restauranter-og-afterski
https://www.alpinco.com/no/hafjell/vinteraktiviteter
https://www.alpinco.com/no/kvitfjell/vinteraktiviteter
https://www.idrefjall.se/mat-och-noje/afterski/
https://www.rommealpin.se/sv/mat-dryck/toppstugan/fondue
https://www.klappen.se/att-gora/vinteraktiviteter/`.split('\n'));
for(const u of L){try{if(!farHamtas(await rob(new URL(u).origin),u)){console.log('K #',u,'robots');continue}const s=await T(u);let t=await s.text();
t=t.replace(/<(script|style|nav|header|footer|svg|noscript)[\s\S]*?<\/\1>/gi,' ').replace(/<\/(h\d|p|li|div|a)>/gi,' | ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&#x([0-9a-f]+);/gi,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&(auml|ouml|aring|Auml|Ouml|Aring|amp|eacute|oslash|aelig);/g,(_,k)=>({auml:'ä',ouml:'ö',aring:'å',Auml:'Ä',Ouml:'Ö',Aring:'Å',amp:'&',eacute:'é',oslash:'ø',aelig:'æ'}[k])).replace(/\s+/g,' ').replace(/(\| )+/g,'| ');
console.log('K #',u,s.status,t.length);if(u.includes('skistar')){t=t.slice(t.indexOf('Valda filter gav'));t=t.replace(/[^|]*Öppnas i nytt fönster\) ?\|/g,'').replace(/\| ?\+?4[67][\d \-]+(?=\|)/g,'')}for(let i=0;i<Math.min(t.length,u.includes('skistar')?26000:4500);i+=900)console.log('K '+t.slice(i,i+900))}catch(e){console.log('K #',u,'fel',e.cause?.code||e.name)}}
