/* Vart ska vi åka? Omröstning för familjer och kompisgäng. Svaren sparas i Supabase (databas/uppsattning.sql).
   Nyckeln nedan är den publika och får synas. Tabellerna är stängda, allt går via funktioner som kräver länkens kod. */
const GDB='https://cmyucwfuoolkmkpuibox.supabase.co/rest/v1/rpc/',GNYCKEL='sb_publishable_aybZ0Gl-lT6OvXuJGiTNBg_P6WO5cIG';
async function gdb(f,p){let s;try{s=await fetch(GDB+f,{method:'POST',headers:{apikey:GNYCKEL,'Content-Type':'application/json'},body:JSON.stringify(p)})}catch(e){throw Error('Ingen kontakt just nu. Kontrollera uppkopplingen och försök igen.')}
 const t=await s.text(),j=t?JSON.parse(t):null;if(!s.ok)throw Error(j?.code=='P0001'?j.message+'.':'Det gick inte att spara. Försök igen om en stund.');return j}
const SVAR=[['Nej','nej'],['Kan funka','kan'],['Ja gärna','ja']];
const mina=()=>S.gang||(S.gang={});
let gkod=null,gdat=null,glage='',gval={},gny={typ:'familj',orter:[]},gtim=0,gfler=0;
/* restid med bil från en valfri ort, samma räkning som på resten av sidan */
const kmf=(r,c)=>r.os&&r.id!='trysil'&&c[0]<61.5&&c[1]>10.9?(v=>r.id=='oppdal'?Math.min(v,rak(r,c)*1.1):v)(rak({lat:59.91,lon:10.75},c)*.92+r.os):km(r,c);
const gt=(r,fran)=>{const o=fran&&hittaOrt(fran);return o?kmf(r,o[1])/(r.os?70:78):null};
const ortlista=()=>[...new Set([...Object.keys(CITY).filter(c=>c!=MP),...Object.keys(ORTER)])].sort((a,b)=>a.localeCompare(b,'sv')).map(c=>`<option>${c}</option>`).join('');
const gstart=()=>gny.fran??S.gfran??'';
/* förslag: familjer får familjeorter, kompisgäng får mycket åkning och afterski, båda med rimlig restid */
function gforslag(){const f=gstart(),k=v=>Math.max(0,Math.min(1,v));return[...ALLA.se,...ALLA.no].filter(r=>!r.u&&r.ba&&r.fh&&(gny.typ!='familj'||r.t.includes('barn'))).map(r=>{const t=gt(r,f)??6;return{r,p:k(r.ba/40)*(gny.typ=='familj'?.7:1.1)+k(r.fh/600)*(gny.typ=='familj'?.3:.8)+(gny.typ=='kompis'&&r.t.includes('natt')?.4:0)-t/(gny.typ=='familj'?7:10)-(r.d||600)/2500}}).sort((a,b)=>b.p-a.p).map(x=>x.r)}
const gfakta=(r,fran)=>{const t=gt(r,fran);return `<p class="gf0">${[t!=null?`<b>${ptim(t)}</b> med bil`:'',`<b>${nf(r.fh||0)} m</b> fallhöjd`,`<b>${r.ba??'–'}</b> backar`,r.d?`liftkort från <b>${r.d} kr</b>`:''].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</p>`};
function gangvy(){const E=$('#gav');clearInterval(gtim);
 if(!gkod)return gskapa();if(!gdat||gdat.kod!=gkod){gdat=null;glage='';gval={};E.innerHTML='<p class="mu">Hämtar omröstningen …</p>';return ghamta()}
 grita();gtim=setInterval(()=>{if(document.hidden||$('#v-gang').hidden||glage=='rosta'||document.activeElement?.closest('.sf'))return;ghamta(1)},20000)}
async function ghamta(tyst){const k=gkod;try{const d=await gdb('gang_hamta',{p_kod:k});if(k!=gkod)return;if(!d){delete mina()[k];keep();$('#gav').innerHTML='<h1>Omröstningen finns inte längre</h1><p>Länken kan vara fel, eller så har den raderats. Omröstningar raderas efter 90 dagar.</p><p><a class="b p" href="#gang">Starta en ny</a></p>';return}
  const ny=JSON.stringify(d);if(tyst&&gdat?.s==ny)return;gdat={...d,kod:k,s:ny};const m=mina()[k],jag=d.personer.find(p=>p.id==m?.person);if(m&&!jag&&!m.agare){delete mina()[k];keep()}
  if(tyst&&glage=='rosta')return;if(!glage)glage=d.vald||jag&&Object.keys(jag.svar).length?'resultat':'rosta';if(glage=='rosta')gval={...jag?.svar};tyst?grita():gangvy()}catch(e){if(!tyst)$('#gav').innerHTML=`<p>${esc(e.message)}</p><p><button class="b p" data-g="om">Försök igen</button></p>`}}
/* ---- starta ---- */
function gskapa(){const F=gforslag(),v=gny.orter,L=[...v.map(i=>alt[i]),...F.filter(r=>!v.includes(r.id))].slice(0,Math.max(6,v.length)+gfler),M=Object.entries(mina());
 $('#gav').innerHTML=`<div class="gh"><h1>Vart ska vi åka?</h1><p>Välj några skidorter, skicka länken och låt alla rösta. Ingen behöver skapa konto.</p></div>
 ${M.length?`<div class="gmi"><h2>Dina omröstningar</h2>${M.map(([k,m])=>`<a href="#gang-${k}">${esc(m.titel||'Omröstning')}</a>`).join('')}</div>`:''}
 <form id="gfo" novalidate><fieldset><legend>Vilka ska åka?</legend><div class="po">${[['familj','Familjer'],['kompis','Kompisgäng']].map(([k,t])=>`<label><input type="radio" name="gtyp" value="${k}" ${gny.typ==k?'checked':''}><span>${t}</span></label>`).join('')}</div></fieldset>
 <fieldset><legend>Om dig och resan</legend><div class="g3"><label class="f">Ditt förnamn<input id="gn" maxlength="30" autocomplete="given-name" value="${esc(gny.namn??S.gnamn??'')}"></label><label class="f">Du åker från<input id="gf" list="gol" maxlength="40" autocomplete="off" placeholder="Till exempel Borås" value="${esc(gstart())}"></label><label class="f">Vad ska resan heta?<input id="gti" maxlength="60" value="${esc(gny.titel??'')}" placeholder="Till exempel Sportlovet"></label><label class="f">När? (valfritt)<input id="gna" maxlength="40" value="${esc(gny.nar??'')}" placeholder="Till exempel vecka 9"></label></div><datalist id="gol">${ortlista()}</datalist></fieldset>
 <fieldset><legend>Vilka orter ska ni rösta om?</legend><p class="mu" style="margin-top:-4px">Välj två till sex. Förslagen passar ${gny.typ=='familj'?'barnfamiljer':'kompisgäng'}.</p>
 <div class="gva">${L.map(r=>`<label class="gvk"><input type="checkbox" data-gort="${r.id}" ${v.includes(r.id)?'checked':''}><span>${bild(r)}<b>${r.n}</b><small>${r.os?'Norge':'Sverige'}</small><span data-gfa="${r.id}">${gfakta(r,gstart())}</span></span></label>`).join('')}</div>
 <div class="row" style="margin-top:16px"><button type="button" class="b" data-g="fler">Fler förslag</button>${sokf('gso','Sök och lägg till ort')}</div></fieldset>
 <p class="gfel" role="alert"></p><div class="gbar"><span>${v.length} ${v.length==1?'ort vald':'orter valda'}</span><button class="b p" data-g="skapa">Skapa omröstning</button></div>
 <p class="mu sm">Vi sparar förnamn, startort och svar. Alla som har länken kan se dem. Allt raderas efter 90 dagar.</p></form>`}
const gspar=()=>{if(!$('#gfo'))return;gny={...gny,namn:$('#gn').value,fran:$('#gf').value,titel:$('#gti').value,nar:$('#gna').value}};
const gfel=t=>{const e=$('#gav .gfel');if(e){e.textContent=t;e.scrollIntoView({block:'center'})}else toast(t)};
const gkolla=(n,f)=>!n.trim()?'Skriv ditt förnamn.':!f.trim()?'Skriv vilken ort du åker från.':!hittaOrt(f)?'Vi hittar inte orten du åker från. Prova närmaste större stad.':'';
/* ---- rösta och resultat ---- */
const glankk=()=>new URL('vart-ska-vi-aka/#gang-'+gkod,document.baseURI).href;
async function gdela(){const u=glankk(),t=`${gdat.titel}: rösta på vart vi ska åka`;if(navigator.share)try{return await navigator.share({title:'Vart ska vi åka?',text:t,url:u})}catch(e){if(e.name=='AbortError')return}try{await navigator.clipboard.writeText(u);toast('Länken är kopierad')}catch(e){prompt('Kopiera länken',u)}}
const ghuvud=(d,kn)=>`<div class="ghu"><div><h1>${esc(d.titel)}</h1><p class="mu">Vart ska vi åka?${d.nar?` ${esc(d.nar[0].toUpperCase()+d.nar.slice(1))}.`:''} ${gantal(d)}</p></div>${kn?'<button class="b p" data-g="dela">Dela länken</button>':''}</div>`;
const gsvarat=d=>d.personer.filter(p=>Object.keys(p.svar).length),gantal=d=>{const n=gsvarat(d).length;return n?`${n} har röstat.`:'Ingen har röstat än.'};
function granka(d){const P=gsvarat(d);return d.orter.map((o,i)=>{const r=alt[o.ort];if(!r)return;const g=k=>P.filter(p=>p.svar[o.ort]===k),T=P.map(p=>({p,t:gt(r,p.fran)})).filter(x=>x.t!=null).sort((a,b)=>b.t-a.t);return{r,i,ja:g(2),kan:g(1),nej:g(0),tom:P.filter(p=>p.svar[o.ort]==null),T,max:T[0]?.t,av:d.personer.find(p=>p.id==o.av)}}).filter(Boolean).sort((a,b)=>(b.ja.length+b.kan.length)-(a.ja.length+a.kan.length)||b.ja.length-a.ja.length||(a.max??99)-(b.max??99)||a.i-b.i)}
function grita(){const d=gdat,m=mina()[gkod],jag=d.personer.find(p=>p.id==m?.person),E=$('#gav');
 if(glage=='rosta'&&!d.vald){const f=jag?.fran||S.gfran||'';E.innerHTML=`${ghuvud(d,!!m?.agare)}
  ${m?.agare&&!gsvarat(d).length?'<p class="im"><b>Omröstningen är skapad.</b> Dela länken med de andra och rösta själv här nedanför.</p>':''}
  <div class="g3 gro"><label class="f">Ditt förnamn<input id="gn" maxlength="30" autocomplete="given-name" value="${esc(jag?.namn??S.gnamn??'')}"></label><label class="f">Du åker från<input id="gf" list="gol" maxlength="40" autocomplete="off" placeholder="Till exempel Borås" value="${esc(f)}"></label></div><datalist id="gol">${ortlista()}</datalist>
  <div class="grl">${d.orter.map(o=>alt[o.ort]).filter(Boolean).map(r=>`<div class="grk"><a href="#${r.id}" aria-label="Läs om ${r.n}">${bild(r)}</a><div><h2><a href="#${r.id}">${r.n}</a></h2><p class="mu sm">${r.k==r.n||r.k==r.l?r.l:r.k+', '+r.l}, ${r.os?'Norge':'Sverige'}</p><div data-gfa="${r.id}">${gfakta(r,f)}</div>${lrad(r)}<div class="gsv" role="group" aria-label="Ditt svar om ${r.n}">${[2,1,0].map(k=>`<button class="${SVAR[k][1]}" data-gs="${r.id}|${k}" aria-pressed="${gval[r.id]===k}">${SVAR[k][0]}</button>`).join('')}</div></div></div>`).join('')}</div>
  <p class="gfel" role="alert"></p><div class="gbar"><span id="gkv"></span><button class="b p" data-g="spara">Spara mina svar</button></div>
  <p class="mu sm">Alla som har länken kan se namn, startort och svar. Allt raderas efter 90 dagar.${gsvarat(d).length?' <button class="gtx" data-g="visa">Visa resultatet utan att rösta</button>':''}</p>`;return gkvar()}
 const L=granka(d),P=gsvarat(d),T=L.filter(x=>x.max!=null&&x.T.length>1),rv=new Set(P.map(p=>p.fran)).size>1&&T.length>1?T.reduce((a,b)=>b.max<a.max?b:a):null,V=d.vald&&alt[d.vald],nm=a=>a.map(p=>esc(p.namn)).join(', ');
 E.innerHTML=`${ghuvud(d,1)}${V?`<div class="gvi">${bild(V)}<div><p>Det blev</p><h2><a href="#${V.id}">${V.n}</a></h2>${gfakta(V,jag?.fran)}${boka(V,'h3')}</div></div>`:''}
 ${P.length?`<ol class="gre">${L.map((x,i)=>{const n=P.length,seg=[['ja',x.ja],['kan',x.kan],['nej',x.nej]];return `<li><a class="gbi" href="#${x.r.id}" tabindex="-1" aria-hidden="true">${bild(x.r)}</a><div><h2><a href="#${x.r.id}">${x.r.n}</a></h2><p class="gka2">${x.ja.length+x.kan.length} av ${n} kan tänka sig${rv==x?'<em>Rättvisast restid</em>':''}</p><div class="gst2" aria-hidden="true">${seg.map(([k,a])=>a.length?`<i class="${k}" style="flex:${a.length}"></i>`:'').join('')}${x.tom.length?`<i style="flex:${x.tom.length}"></i>`:''}</div>
  <ul class="gnm">${seg.map(([k,a])=>a.length?`<li class="${k}"><b>${SVAR.find(s=>s[1]==k)[0]}:</b> ${nm(a)}</li>`:'').join('')}${x.tom.length?`<li><b>Inte svarat:</b> ${nm(x.tom)}</li>`:''}</ul>
  ${x.T.length?`<details><summary>Restid för alla</summary><p class="sm">${x.T.map(y=>`${esc(y.p.namn)} från ${esc(y.p.fran)}: <b>${ptim(y.t)}</b>`).join('<br>')}</p></details>`:''}${x.av?`<p class="mu sm">Föreslagen av ${esc(x.av.namn)}</p>`:''}${m?.agare&&!d.vald&&P.length>1?`<button class="b" data-gvalj="${x.r.id}">Vi åker hit</button>`:''}</div></li>`}).join('')}</ol>`:'<p>Ingen har röstat än. Dela länken så att alla kan vara med.</p>'}
 ${rv?`<p class="mu sm">Rättvisast restid är orten där den som har längst väg får kortast resa. Restiden är uppskattad med bil, utan pauser.</p>`:''}
 <p class="gfel" role="alert"></p><div class="row gkn">${d.vald?(m?.agare?'<button class="b" data-g="oppna">Öppna omröstningen igen</button>':''):`<button class="b ${jag&&Object.keys(jag.svar).length?'':'p'}" data-g="rosta">${jag&&Object.keys(jag.svar).length?'Ändra mina svar':'Rösta'}</button>${jag&&!d.orter.some(o=>o.av==jag.id)&&d.orter.length<10?sokf('gfs','Föreslå en ort till'):''}`}</div>
 ${m?.agare?`<details class="gad"><summary>Hantera omröstningen</summary>${d.personer.filter(p=>p.id!=m.person).map(p=>`<p>${esc(p.namn)} <button class="gtx" data-gbort="${p.id}">Ta bort</button></p>`).join('')}<p><button class="gtx" data-g="radera">Radera hela omröstningen</button></p></details>`:''}`}
const gkvar=()=>{const e=$('#gkv');if(e){const n=gdat.orter.length,k=gdat.orter.filter(o=>gval[o.ort]!=null).length;e.textContent=`${k} av ${n} besvarade`}};
/* flytta med orter från resultatet eller jämförelsen */
function gfraga(ids,typ){gny={...gny,typ:typ||gny.typ,orter:[...new Set(ids)].slice(0,6)};gfler=0;gkod=null;location.hash='gang'}
function gangBind(){const E=$('#gav');
 SF.gso={urval:()=>[...ALLA.se,...ALLA.no].filter(r=>!r.u&&!gny.orter.includes(r.id)),val:i=>{gspar();if(gny.orter.length>5)return toast('Välj högst sex orter');gny.orter=[...gny.orter,i];gskapa();toast(alt[i].n+' är med')}};
 SF.gfs={urval:()=>[...ALLA.se,...ALLA.no].filter(r=>!r.u&&!gdat.orter.some(o=>o.ort==r.id)),val:i=>gkor(async()=>{await gdb('gang_foresla',{p_kod:gkod,p_nyckel:mina()[gkod].nyckel,p_ort:i});await ghamtaNy('rosta');toast('Orten är med. Rösta på den också.')})};
 E.addEventListener('submit',e=>e.preventDefault());
 E.addEventListener('change',e=>{const t=e.target;if(t.name=='gtyp'){gspar();gny.typ=t.value;return gskapa()}
  if(t.dataset.gort){const i=t.dataset.gort;gspar();if(t.checked&&gny.orter.length>5){t.checked=false;return toast('Välj högst sex orter')}gny.orter=t.checked?[...gny.orter,i]:gny.orter.filter(x=>x!=i);const n=gny.orter.length;$('.gbar span',E).textContent=`${n} ${n==1?'ort vald':'orter valda'}`;return}
  if(t.id=='gf'){if($('#gfo'))gspar();$$('[data-gfa]',E).forEach(x=>x.innerHTML=gfakta(alt[x.dataset.gfa],t.value))}
});
 E.addEventListener('click',e=>{const b=e.target.closest('[data-g],[data-gs],[data-gvalj],[data-gbort]');if(!b)return;const D=b.dataset,m=mina()[gkod];
  if(D.gs){const[i,k]=D.gs.split('|');gval[i]=+k;$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x==b));return gkvar()}
  if(D.gvalj)return gkor(async()=>{await gdb('gang_styr',{p_kod:gkod,p_agare:m.agare,p_vad:'valj',p_varde:D.gvalj});await ghamtaNy('resultat');scrollTo(0,0)},b);
  if(D.gbort)return confirm('Ta bort personen och svaren?')&&gkor(async()=>{await gdb('gang_styr',{p_kod:gkod,p_agare:m.agare,p_vad:'tabort',p_varde:D.gbort});await ghamtaNy('resultat')},b);
  ({om:()=>ghamta(),dela:gdela,visa:()=>{glage='resultat';gangvy();scrollTo(0,0)},rosta:()=>{glage='rosta';const j=gdat.personer.find(p=>p.id==m?.person);gval={...j?.svar};gangvy();scrollTo(0,0)},fler:()=>{gspar();gfler+=6;gskapa()},
   oppna:()=>gkor(async()=>{await gdb('gang_styr',{p_kod:gkod,p_agare:m.agare,p_vad:'valj',p_varde:null});await ghamtaNy('resultat')},b),
   radera:()=>confirm('Radera omröstningen för alla? Det går inte att ångra.')&&gkor(async()=>{await gdb('gang_styr',{p_kod:gkod,p_agare:m.agare,p_vad:'radera',p_varde:null});delete mina()[gkod];keep();gdat=null;location.hash='gang';toast('Omröstningen är raderad')},b),
   skapa:()=>{gspar();const f=gkolla(gny.namn,gny.fran)||(gny.orter.length<2?'Välj minst två orter.':'');if(f)return gfel(f);const o=hittaOrt(gny.fran)[0],ti=gny.titel.trim()||(gny.typ=='familj'?'Familjens skidresa':'Gängets skidresa');
    gkor(async()=>{const x=await gdb('gang_skapa',{p_typ:gny.typ,p_titel:ti,p_nar:gny.nar.trim(),p_orter:gny.orter,p_namn:gny.namn.trim(),p_fran:o});mina()[x.kod]={agare:x.agare,nyckel:x.nyckel,person:x.person,titel:ti};S.gnamn=gny.namn.trim();S.gfran=o;keep();gny={typ:gny.typ,orter:[]};gfler=0;if(window.goatcounter?.count)window.goatcounter.count({path:'gang/skapad',title:'Omröstning skapad',event:true});location.hash='gang-'+x.kod},b)},
   spara:()=>{const n=$('#gn').value,fr=$('#gf').value,f=gkolla(n,fr)||(gdat.orter.some(o=>alt[o.ort]&&gval[o.ort]==null)?'Svara på alla orter, så blir resultatet rättvist.':'');if(f)return gfel(f);const sv={};gdat.orter.forEach(o=>{if(gval[o.ort]!=null)sv[o.ort]=gval[o.ort]});
    gkor(async()=>{const x=await gdb('gang_rosta',{p_kod:gkod,p_nyckel:m?.nyckel||null,p_namn:n.trim(),p_fran:hittaOrt(fr)[0],p_svar:sv});mina()[gkod]={...m,nyckel:x.nyckel,person:x.person,titel:gdat.titel};S.gnamn=n.trim();S.gfran=hittaOrt(fr)[0];keep();await ghamtaNy('resultat');scrollTo(0,0)},b)}})[D.g]?.()})}
async function ghamtaNy(l){glage=l;const d=await gdb('gang_hamta',{p_kod:gkod});if(!d)throw Error('Omröstningen finns inte längre.');gdat={...d,kod:gkod,s:JSON.stringify(d)};if(l=='rosta')gval={...d.personer.find(p=>p.id==mina()[gkod]?.person)?.svar};gangvy()}
async function gkor(f,b){if(b){if(b.disabled)return;b.disabled=true}try{await f()}catch(e){gfel(e.message)}finally{if(b)b.disabled=false}}
