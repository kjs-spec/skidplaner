/* Fnugg, öppet API: https://api.fnugg.no/docs/v1. Villkor: ange fnugg.no som källa, bygg inte en kopia av fnugg.no. Ett anrop per körning. */
export const info={namn:'Fnugg.no',url:'https://fnugg.no/',licens:'Öppet API, källan ska anges'};
const FALT='name,last_updated,resort_open,conditions.current_report,conditions.combined.top.snow,lifts,slopes';
const tal=v=>typeof v=='number'&&isFinite(v)?v:null;
export function tolka(s){
 const l=s.lifts||{},p=s.slopes||{},top=s.conditions?.current_report?.top,bot=s.conditions?.current_report?.bottom;
 const kat={};for(const x of p.list||[]){const k={green:'gron',blue:'bla',red:'rod',black:'svart'}[x.slope_difficulty];if(k){kat[k]??=[0,0];kat[k][1]++;if(x.status=='1')kat[k][0]++}}
 const status=tal(p.count)||tal(l.count)?{open_slopes:tal(p.open),total_slopes:tal(p.count),closed_slopes:tal(p.closed),open_lifts:tal(l.open),total_lifts:tal(l.count),closed_lifts:tal(l.closed),resort_open:typeof s.resort_open=='boolean'?s.resort_open:null,kategorier:kat,source_timestamp:s.last_updated||null}:null;
 /* 0 cm i pisten fast pister är öppna betyder att orten inte fyllt i snödjupet */
 const djup=x=>{const v=tal(x?.snow?.depth_slope);return v===0&&p.open>0?null:v};
 const t=djup(top),b=djup(bot),terr=tal(top?.snow?.depth_terrain),ifyllt=t!=null||b!=null||terr>0;
 const sno=top&&ifyllt?{snow_depth_top:t,snow_depth_base:b,snow_depth_terrain:terr===0&&t==null?null:terr,snowfall_24h:tal(top.snow?.today),snowfall_7d:tal(s.conditions?.combined?.top?.snow?.week),beskrivning:top.condition_description||null,source_timestamp:top.last_updated||null}:null;
 return{status,sno,liftar:(l.list||[]).map(x=>[String(x.name).trim(),x.status=='1'?1:0])}}
export async function hamta(ids,{get}){
 const j=await get(`https://api.fnugg.no/search?size=200&sourceFields=${FALT}`),ut={};
 if(!j?.hits?.hits?.length)throw Error('tomt svar från Fnugg');
 for(const h of j.hits.hits)if(ids.includes(+h._id))ut[+h._id]=tolka(h._source);return ut}
