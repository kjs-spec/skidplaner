/* MET Norway Locationforecast 2.0. CC BY 4.0. Följer Expires och If-Modified-Since, högst 4 decimaler, egen User-Agent. */
export const info={namn:'MET Norway',url:'https://api.met.no/',licens:'CC BY 4.0'};
const TZ=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Stockholm',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hour12:false});
const lokal=iso=>{const p=Object.fromEntries(TZ.formatToParts(new Date(iso)).map(x=>[x.type,x.value]));return[`${p.year}-${p.month}-${p.day}`,+p.hour%24]};
const r1=v=>v==null?null:Math.round(v*10)/10;
/* nederbörd som snö när symbolen säger snö eller när det är högst 0,5 grader. 1 mm räknas som 1 cm. */
const arsno=(sym,t)=>/snow/.test(sym||'')||(!/rain|sleet/.test(sym||'')&&t<=.5);
export function tolka(j){
 const S=j.properties.timeseries,D={};let till=0;
 const tim=S.slice(0,30).map(x=>{const d=x.data.instant.details,n=x.data.next_1_hours||x.data.next_6_hours;return[x.time,r1(d.air_temperature),r1(d.wind_speed),Math.round(d.wind_from_direction),r1(d.wind_speed_of_gust),x.data.next_1_hours?r1(x.data.next_1_hours.details.precipitation_amount):null,Math.round(d.relative_humidity),n?.summary?.symbol_code||null]});
 for(const x of S){const[dag,h]=lokal(x.time),t0=Date.parse(x.time),d=x.data.instant.details,o=D[dag]??={dag,max:-99,min:99,mm:0,sno:0,vind:0,n:0,sym:null,sh:99,slut:0};
  const t=d.air_temperature;o.max=Math.max(o.max,t);o.min=Math.min(o.min,t);o.vind=Math.max(o.vind,d.wind_speed||0);o.n++;o.slut=Math.max(o.slut,h);
  const s6=x.data.next_6_hours;if(s6?.details.air_temperature_max!=null&&h<=17){o.max=Math.max(o.max,s6.details.air_temperature_max);o.min=Math.min(o.min,s6.details.air_temperature_min)}
  const p=x.data.next_1_hours?[x.data.next_1_hours,1]:s6?[s6,6]:null;
  if(p&&t0>=till){const mm=p[0].details.precipitation_amount||0;till=t0+p[1]*36e5;o.mm+=mm;if(arsno(p[0].summary?.symbol_code,t))o.sno+=mm}
  const sy=(s6||x.data.next_1_hours)?.summary?.symbol_code;if(sy&&Math.abs(h-11)<o.sh){o.sh=Math.abs(h-11);o.sym=sy}}
 const dagar=Object.values(D).filter((d,i)=>i==0||d.slut>=18||d.n>=4).slice(0,10).map(d=>({dag:d.dag,max:Math.round(d.max),min:Math.round(d.min),mm:r1(d.mm),sno:Math.round(d.sno),vind:Math.round(d.vind),sym:d.sym}));
 return{tim,dagar,updated:j.properties.meta.updated_at}}
export function nu(v,t=Date.now()){const x=v.tim.filter(a=>Math.abs(Date.parse(a[0])-t)<=54e5).sort((a,b)=>Math.abs(Date.parse(a[0])-t)-Math.abs(Date.parse(b[0])-t))[0];
 return x?{time:x[0],temperature:x[1],wind_speed:x[2],wind_direction:x[3],wind_gust:x[4],precipitation:x[5],humidity:x[6],weather_icon:x[7]}:null}
export async function hamta(orter,cache,{raw,logg,vanta}){
 let ok=0,fel=0;const lista=orter.filter(r=>!(cache[r.id]&&Date.parse(cache[r.id].exp)>Date.now())).sort(()=>Math.random()-.5);
 for(const r of lista){
  const u=`https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${r.lat.toFixed(3)}&lon=${r.lon.toFixed(3)}${r.to?'&altitude='+Math.round(r.to):''}`,c=cache[r.id],svar=await raw(u,c?.lm?{'If-Modified-Since':c.lm}:{});
  if(svar.status==429||svar.status==403){logg('fel','met',`HTTP ${svar.status}, avbryter resten av körningen`,r.id);fel++;break}
  if(svar.status==203)logg('varning','met','HTTP 203: versionen av API:et är på väg bort');
  const exp=svar.headers.get('expires')||new Date(Date.now()+36e5).toUTCString();
  if(svar.status==304&&c){c.exp=exp;ok++}
  else if(svar.ok)try{cache[r.id]={exp,lm:svar.headers.get('last-modified'),h:new Date().toISOString(),...tolka(await svar.json())};ok++}catch(e){fel++;logg('fel','met','kunde inte tolka: '+e.message,r.id)}
  else{fel++;logg('fel','met','HTTP '+svar.status,r.id);if(fel>10)break}
  await vanta(120)}
 return{ok,fel,ihopsparade:orter.length-lista.length}}
