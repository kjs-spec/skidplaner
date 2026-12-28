import{text}from'./insamling/leverantorer/egen.mjs';
const UA={'User-Agent':'Skidplaner.se/1.0 (+https://skidplaner.se/)'},B='https://www.skistar.com/sv/vara-skidorter/salen/vinter-i-salen/vader-och-backar/';
const re=/([^()]{2,60}?) ?, (?:(\S{1,4}) \2 )?\1 ?(Öppen|Stängd|Delvis öppen)/g;
let L=0,P=0;for(const k of['','lindvallen/SimpleView/','hogfjallet/SimpleView/','tandadalen/SimpleView/','hundfjallet/SimpleView/']){const h=await(await fetch(B+k,{headers:UA})).text(),t=text(h);
 if(!k){console.log('TOT',t.match(/\d+ ?\/ ?\d+ Öppna \S+/g));continue}
 const i=t.search(/Interaktiv pistkarta/),j=t.search(/\d+ av \d+ pister öppna/),a=t.slice(0,i),b=t.slice(j,t.indexOf('Öppettider'));
 const kat=s=>[...s.matchAll(/(Stolliftar|Bygelliftar|Knappliftar|Rullband|Gondolliftar|Kabinbanor|Mycket lätt|Lätt|Medelsvår|Svår|Mycket svår|Övriga)(?: \((\d+)\/(\d+)\))?/g)].filter(m=>m[2]||m[1]=='Övriga').map(m=>m.slice(1,4).join(' '));
 console.log('##',k,kat(a),kat(b));console.log('LIFT',JSON.stringify([...a.matchAll(re)].map(m=>[m[1].trim(),m[3]])));console.log('PIST',JSON.stringify([...b.matchAll(re)].map(m=>[m[1].trim(),m[3]])));console.log('PISTTEXT',b.slice(0,2600));console.log('SNO',t.slice(t.indexOf('Aktuellt snödjup'),t.indexOf('Aktuellt snödjup')+330));await new Promise(r=>setTimeout(r,700))}
