/* Samlar in väder, snö och drift för alla skidorter. Kör: node insamling/hamta.mjs <mapp>. Mappen innehåller förra körningens filer.
   Skriver lage.json (allt som listorna behöver), detalj.json (prognos, liftar, serier), historik.json, cache.json, logg.json. */
import fs from'node:fs';import path from'node:path';import{fileURLToPath}from'node:url';import vm from'node:vm';
import * as fnugg from'./leverantorer/fnugg.mjs';import * as met from'./leverantorer/met.mjs';import * as smhi from'./leverantorer/smhi.mjs';import * as egen from'./leverantorer/egen.mjs';
export const LEV={fnugg,egen};/* ny leverantör för pister, liftar och snö: lägg till modulen här och peka på den i kallor.json */
const ROT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),UA='Skidplaner.se/1.0 (+https://skidplaner.se/)';
/* orterna läses ur webbplatsens egen databas */
export function orter(){const las=f=>fs.readFileSync(path.join(ROT,f),'utf8'),app=las('app.js'),rad=app.slice(app.indexOf('const slug='),app.indexOf('/* ---- land'))+app.slice(app.indexOf('const rad='),app.indexOf('const ALLA='));
 return vm.runInNewContext(las('data.js')+las('norge.js')+rad+';JSON.stringify([...rad(RAW,G).map(r=>({...r,land:"se"})),...rad(NRAW,NG).map(r=>({...r,land:"no"}))].map(({id,n,lat,lon,to,fh,ba,li,u,land,k,l,d,t})=>({id,n,lat,lon,to,fh,ba,li,u,land,k,l,d,t})))',{}).valueOf()}
export function byggOrt(r,{lev,typ,man,vader,smhiV,serie,hist,nuTid}){
 const o={},iso=new Date(nuTid).toISOString();
 if(lev?.status)o.status={...lev.status,source:lev.kalla||typ,last_updated:iso,data_quality:'rapporterad'};
 if(lev?.sno)o.sno={...lev.sno,source:lev.kalla||typ,last_updated:iso,data_quality:'rapporterad'};
 if(man&&man.datum&&man.kalla){const ts=new Date(man.datum).toISOString(),s=['open_slopes','total_slopes','open_lifts','total_lifts'].filter(k=>typeof man[k]=='number'),d=['snow_depth_top','snow_depth_base','snow_depth_terrain'].filter(k=>typeof man[k]=='number');
  if(s.length){o.status??={source:'manuell',source_timestamp:ts,last_updated:iso};s.forEach(k=>o.status[k]=man[k]);o.status.manuellt=s;o.status.manuell_kalla=man.kalla;o.status.data_quality='manuell';for(const k of['slopes','lifts'])if(o.status['open_'+k]!=null&&o.status['total_'+k]!=null)o.status['closed_'+k]=Math.max(0,o.status['total_'+k]-o.status['open_'+k])}
  if(d.length){o.sno??={source:'manuell',source_timestamp:ts,last_updated:iso};d.forEach(k=>o.sno[k]=man[k]);o.sno.manuellt=d;o.sno.data_quality='manuell'}}
 if(vader){const n=met.nu(vader,nuTid);if(n)o.vader={...n,source:'met',source_timestamp:vader.updated,last_updated:vader.h};const idag=iso.slice(0,10),fr=vader.dagar.filter(d=>d.dag>=idag);o.prognos={sno_3d:fr.slice(0,3).reduce((a,d)=>a+d.sno,0),sno_7d:fr.length>=7?fr.slice(0,7).reduce((a,d)=>a+d.sno,0):null,source:'met',last_updated:vader.h}}
 if(smhiV&&serie?.length){const[d,cm]=serie.at(-1),v7=serie.find(x=>x[0]==new Date(Date.parse(d)-7*864e5).toISOString().slice(0,10));o.station={snow_depth_terrain:cm,forandring_7d:v7?cm-v7[1]:null,namn:smhiV.namn,km:smhiV.km,hojd:smhiV.hojd,source:'smhi',source_timestamp:d+'T06:00:00Z',data_quality:'uppmätt vid mätstation'}}
 /* snöfall över flera dygn: bara när varje dygn har rapporterats */
 if(o.sno&&hist){const sum=n=>{const x=[];for(let i=0;i<n;i++){const d=new Date(nuTid-i*864e5).toISOString().slice(0,10),h=hist.find(a=>a[0]==d);if(!h||h[5]==null)return null;x.push(h[5])}return x.reduce((a,b)=>a+b,0)};o.sno.snowfall_48h=sum(2);o.sno.snowfall_7d??=sum(7)}
 return o}
export function skrivHistorik(H,id,o,dag){if(!o.status&&!o.sno&&!o.station)return;const L=H[id]??=[],ny=o.sno&&Date.now()-Date.parse(o.sno.source_timestamp)<36*36e5?o.sno:null,rad=[dag,o.status?.open_slopes??null,o.status?.open_lifts??null,ny?.snow_depth_top??ny?.snow_depth_base??null,ny?.snow_depth_terrain??null,ny&&ny.source_timestamp.slice(0,10)==dag?ny.snowfall_24h??null:null];
 if(rad.slice(1).every(v=>v==null))return;const i=L.findIndex(x=>x[0]==dag);i<0?L.push(rad):L[i]=rad.map((v,k)=>v??L[i][k]);if(L.length>220)L.splice(0,L.length-220)}
async function main(){
 const UT=process.argv[2]||'ut';fs.mkdirSync(UT,{recursive:true});const las=(f,d)=>{try{return JSON.parse(fs.readFileSync(path.join(UT,f)))}catch{return d}},skriv=(f,d)=>fs.writeFileSync(path.join(UT,f),JSON.stringify(d));
 const nuTid=Date.now(),iso=new Date(nuTid).toISOString(),dag=iso.slice(0,10),C=las('cache.json',{met:{},smhi:{},lev:{}}),H=las('historik.json',{}),LOGG=las('logg.json',{kallor:{},rader:[]});
 const logg=(niva,kalla,text,ort)=>{LOGG.rader.unshift({t:new Date().toISOString(),niva,kalla,text,ort});console.log(niva,kalla,text,ort||'')},vanta=ms=>new Promise(r=>setTimeout(r,ms));
 const raw=(u,h={})=>fetch(u,{headers:{'User-Agent':UA,...h},signal:AbortSignal.timeout(25e3)}).catch(e=>({ok:false,status:'nätfel '+(e.cause?.code||e.name),headers:new Headers()})),get=async u=>{const s=await raw(u);if(!s.ok)throw Error('HTTP '+s.status);return s.json()},hj={raw,get,logg,vanta};
 const R=JSON.parse(orter()),kal=JSON.parse(fs.readFileSync(path.join(ROT,'insamling/kallor.json'))),man=JSON.parse(fs.readFileSync(path.join(ROT,'insamling/manuell.json')));
 for(const k of[...Object.keys(kal),...Object.keys(man)])if(k[0]!='_'&&!R.some(r=>r.id==k))logg('varning','kallor','okänd ort: '+k);
 for(const[k,m]of Object.entries(man))if(k[0]!='_'){if(!m.datum||!m.kalla)logg('varning','manuell','datum och källa krävs, raden används inte',k);else if(JSON.stringify(C.man?.[k])!=JSON.stringify(m))logg('info','manuell','ändrad: '+JSON.stringify(m),k)}C.man=man;
 const kor=async(namn,f)=>{const K=LOGG.kallor[namn]??={};K.forsok=new Date().toISOString();try{const s=await f();if(s&&s.fel&&!s.ok)throw Error('alla anrop misslyckades');K.ok=new Date().toISOString();K.fel=null;K.senast=s||null}catch(e){K.fel=e.message;K.felTid=new Date().toISOString();logg('fel',namn,e.message)}};
 for(const typ of new Set(Object.values(kal).map(x=>x.typ).filter(Boolean)))await kor(typ,async()=>{if(!LEV[typ])throw Error('okänd leverantör');const ids=Object.values(kal).filter(x=>x.typ==typ).map(x=>x.id),ut=await LEV[typ].hamta(ids,{...hj,forra:C.lev[typ]});C.lev[typ]={...C.lev[typ],...Object.fromEntries(Object.entries(ut).map(([k,v])=>[k,{...v,h:v.h||nuTid}]))};const borta=ids.filter(i=>!ut[i]||ut[i].fel);if(borta.length&&typ!='egen')logg('varning',typ,'saknas i svaret: '+borta.join(', '));return{ok:ids.length-borta.length,fel:borta.length}});
 await kor('smhi',()=>smhi.hamta(R.filter(r=>r.land=='se'),C.smhi,hj));
 await kor('met',()=>met.hamta(R,C.met,hj));
 const O={},D={};for(const r of R){const k=kal[r.id],lev=k&&C.lev[k.typ]?.[k.id],sv=C.smhi.val?.[r.id],serie=sv&&C.smhi.serie?.[sv.st],v=C.met[r.id];
  const arg={lev,typ:k?.typ,man:man[r.id],vader:v,smhiV:sv,serie,hist:H[r.id],nuTid};let o=byggOrt(r,arg);if(lev)for(const x of['status','sno'])if(o[x]&&o[x].source!='manuell')o[x].last_updated=new Date(lev.h).toISOString();
  skrivHistorik(H,r.id,o,dag);O[r.id]=o;D[r.id]={dagar:v?.dagar,liftar:lev?.liftar?.length?lev.liftar:undefined,pister:lev?.pister?.length?lev.pister:undefined,serie:serie?.slice(-45),hist:H[r.id]?.slice(-60)}}
 LOGG.rader=LOGG.rader.slice(0,250);const kallor={met:met.info,smhi:smhi.info};for(const[k,l]of Object.entries(LEV))kallor[k]=l.info;for(const k in kallor)kallor[k]={...kallor[k],ok:LOGG.kallor[k]?.ok||null,fel:LOGG.kallor[k]?.fel||null};
 delete kallor.egen;Object.assign(kallor,egen.kallor(C.lev.egen,Object.values(kal).filter(x=>x.typ=='egen').map(x=>x.id)));
 skriv('lage.json',{generated:iso,kallor,orter:O});skriv('detalj.json',{generated:iso,orter:D});skriv('historik.json',H);skriv('cache.json',C);skriv('logg.json',LOGG);
 const n=f=>Object.values(O).filter(f).length;console.log('orter',R.length,'väder',n(o=>o.vader),'pister',n(o=>o.status),'snö',n(o=>o.sno),'station',n(o=>o.station));
 /* larma (GitHub mejlar vid fel) när en källa varit nere i mer än sex timmar */
 const nere=Object.entries(LOGG.kallor).filter(([k,x])=>x.fel&&(!x.ok||nuTid-Date.parse(x.ok)>6*36e5));if(nere.length){fs.writeFileSync(path.join(UT,'..','larm.txt'),nere.map(x=>x[0]+': '+x[1].fel).join('\n'))}}
if(process.argv[1]===fileURLToPath(import.meta.url))await main();
