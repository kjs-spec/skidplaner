/* SMHI öppna data, meteorologiska observationer, parameter 8 (snödjup, dagligen). CC BY 4.0. Stationen är inte skidorten, därför sparas namn, avstånd och höjd. */
export const info={namn:'SMHI',url:'https://www.smhi.se/data',licens:'CC BY 4.0'};
const B='https://opendata-download-metobs.smhi.se/api/version/1.0/parameter/8';
export const avst=(a,b)=>{const p=Math.PI/180,x=.5-Math.cos((b[0]-a[0])*p)/2+Math.cos(a[0]*p)*Math.cos(b[0]*p)*(1-Math.cos((b[1]-a[1])*p))/2;return 12742*Math.asin(Math.sqrt(x))};
export function narmast(r,st){const dal=r.to&&r.fh?r.to-r.fh:null;return st.map(s=>({s,km:avst([r.lat,r.lon],[s.latitude,s.longitude]),dh:dal==null?0:Math.abs(s.height-dal)})).filter(x=>x.km<=30&&x.dh<=250).sort((a,b)=>a.km+a.dh/20-b.km-b.dh/20)[0]}
/* ger [[datum, cm]], ett värde per dag */
export function tolka(j){const D={};for(const v of j.value||[]){const x=parseFloat(v.value);if(!isFinite(x)||x<0)continue;const d=v.ref||new Date(v.date||v.to).toISOString().slice(0,10);D[d]=Math.round(x*100)}return Object.entries(D).sort()}
export async function hamta(orter,cache,{get,raw,logg,vanta}){
 if(cache.h&&Date.now()-Date.parse(cache.h)<5*36e5)return{ok:0,fel:0,hoppad:1};
 const j=await get(B+'.json'),fram=Date.now()-20*864e5,akt=(j.station||[]).filter(s=>s.active&&(s.to||s.updated||0)>fram);if(!akt.length)throw Error('inga aktiva stationer');
 const val={};for(const r of orter){const n=narmast(r,akt);if(n)val[r.id]={st:n.s.key||String(n.s.id),namn:n.s.name,km:Math.round(n.km),hojd:Math.round(n.s.height)}}
 const serie={};let ok=0,fel=0;
 for(const k of new Set(Object.values(val).map(v=>v.st))){const s=await raw(`${B}/station/${k}/period/latest-months/data.json`);
  if(s.ok){serie[k]=tolka(await s.json()).slice(-60);ok++}else{fel++;logg('varning','smhi','HTTP '+s.status+' för station '+k);if(cache.serie?.[k])serie[k]=cache.serie[k]}await vanta(150)}
 Object.assign(cache,{h:new Date().toISOString(),val,serie,antal:akt.length});return{ok,fel}}
