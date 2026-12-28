import fs from'node:fs';import vm from'node:vm';import{tolkaRobots,farHamtas}from'./insamling/leverantorer/robots.mjs';
const l=f=>fs.readFileSync(f,'utf8'),app=l('app.js');
const src=app.slice(app.indexOf('const slug='),app.indexOf('/* ---- land'))+app.slice(app.indexOf('const rad='),app.indexOf('const ALLA='));
const A=JSON.parse(vm.runInNewContext(l('data.js')+l('norge.js')+src+';JSON.stringify([...rad(RAW,G),...rad(NRAW,NG)])',{}).valueOf());
console.log('NYCKLAR',Object.keys(A[0]).join(),JSON.stringify(A[0]).slice(0,400));
const UA={'User-Agent':'Skidplaner.se/1.0 (+https://skidplaner.se/)'},RB={};
const get=async u=>{const s=await fetch(u,{headers:UA,signal:AbortSignal.timeout(15e3)});return{s,t:await s.text()}};
const rob=async o=>RB[o]??=(await get(o+'/robots.txt').then(x=>x.s.ok&&!/<html/i.test(x.t)?tolkaRobots(x.t):[]).catch(()=>[]));
const url=r=>{const v=r.url||r.hem||r.web||r.s||'';return v?(/^https?:/.test(v)?v:'https://'+v+(v.includes('/')?'':'/')):null};
const K=A.filter(r=>!r.u&&url(r)&&!/skistar/.test(url(r)));console.log('ANTAL',K.length);
const T={};async function en(r){const u=url(r);if(T[u])return;T[u]=1;try{const o=new URL(u).origin;if(!farHamtas(await rob(o),u))return console.log('R',r.id,'robots');const{s,t}=await get(u);if(!s.ok)return console.log('R',r.id,s.status,u);
 const c=[...t.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m=>[m[1].replace(/&amp;/g,'&'),m[2].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,50)]).filter(x=>/web+[ -]?(kamera|kamr|cam)|livekamera|kameror|webkam/i.test(x[0]+' '+x[1]));
 const seen=new Set,L=c.map(x=>{try{return[new URL(x[0],s.url).href,x[1]]}catch{return null}}).filter(x=>x&&!seen.has(x[0])&&seen.add(x[0])).slice(0,4);
 if(!L.length)return console.log('R',r.id,'-');let st='';try{const v=L[0][0];st=farHamtas(await rob(new URL(v).origin),v)?(await fetch(v,{headers:UA,signal:AbortSignal.timeout(15e3)})).status:'robots'}catch(e){st='fel'}
 console.log('W',r.id,st,JSON.stringify(L))}catch(e){console.log('R',r.id,'fel',e.cause?.code||e.name,u)}}
for(let i=0;i<K.length;i+=8)await Promise.all(K.slice(i,i+8).map(en));
for(const[k,n]of[['trysil','no'],['hemsedal','no'],['salen','se'],['are','se'],['vemdalen','se']]){const u=`https://www.skistar.com/sv/vara-skidorter/${k}/vinter-i-${k}/vader-och-backar/webbkameror-${k}/`;const s=await fetch(u,{headers:UA});console.log('S',k,s.status,s.url)}
