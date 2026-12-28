import{tolkaRobots,farHamtas}from'./insamling/leverantorer/robots.mjs';import{text}from'./insamling/leverantorer/egen.mjs';
const UA={'User-Agent':'Skidplaner.se/1.0 (+https://skidplaner.se/)'},o='https://www.skistar.com';
const R=tolkaRobots(await(await fetch(o+'/robots.txt',{headers:UA})).text());
const ENT=s=>s.replace(/&amp;/g,'&').replace(/&#x([0-9a-f]+);/gi,(m,x)=>String.fromCodePoint(parseInt(x,16)));
for(const k of['salen','are','vemdalen']){const h=await(await fetch(`${o}/sv/vara-skidorter/${k}/vinter-i-${k}/vader-och-backar/`,{headers:UA})).text();
 const b=[...h.matchAll(/<button[^>]*AsyncContentLoader[^>]*>[\s\S]*?<\/button>/g)].map(m=>m[0].replace(/\s+/g,' '));console.log('SIDA',k,b.length);console.log(ENT(b[0]||'').slice(0,1500));
 for(const x of b.slice(0,5)){const t=ENT(x),n=t.replace(/<[^>]+>/g,'').trim(),a=t.match(/data-(?:url|href|content-url|endpoint|request-url|source)="([^"]+)"/);console.log('FLIK',n,a&&a[1]);if(!a)continue;const u=new URL(a[1],o).href;const f=farHamtas(R,u);console.log('  tillåten',f);if(!f)continue;const r=await fetch(u,{headers:UA});const q=await r.text();console.log('  ',r.status,r.headers.get('content-type'),q.length,text(q).slice(0,k=='salen'?2600:300));await new Promise(r=>setTimeout(r,700))}}
