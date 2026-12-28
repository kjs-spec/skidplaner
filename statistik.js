/* Klickstatistik i GoatCounter. Fasta knappar och länkar har data-goatcounter-click i index.html, resten räknas här med goatcounter.count().
   Skicka aldrig söktext, namn, startort, svar eller omröstningens kod. GoatCounter räknar en besökare en gång per händelse och åtta timmar,
   utom när varje=1: då räknas varje gång, så att flera i samma hushåll inte slås ihop. */
const statko=[];
function mat(path,title,varje){const g=window.goatcounter;if(!g)return;const v={path,title,event:true,...(varje?{no_session:true}:{})};g.count?g.count(v):statko.length<30&&statko.push(v)}
/* körs när GoatCounters skript har laddats */
function statKlar(){const g=window.goatcounter;g.bind_events?.();statko.splice(0).forEach(v=>g.count(v))}
const statland=r=>r.os?'norge':'sverige';
/* länkar som ritas om av sidan: ett enda lyssnarpar för hela dokumentet, så att inget räknas dubbelt */
const statklick=e=>{if(e.type=='auxclick'&&e.button!=1)return;const k=e.target.closest?.('[data-bok]');if(k){const[i,v]=k.dataset.bok.split('/');return mat('bokning/'+k.dataset.bok,`Bokning: ${alt[i].n}, ${BNA[v].toLowerCase()}`)}
 const a=e.target.closest?.('a[href^="#"],[data-fraga]');if(!a||a.dataset.goatcounterClick)return;
 if(a.dataset.fraga)return mat('vart_ska_vi_aka/resultat','Vart ska vi åka? från planerarens resultat');
 const h=a.getAttribute('href').slice(1),r=alt[h];if(r)return mat(`oppna_skidort/${statland(r)}/${r.id}`,`Öppna skidort: ${r.n} (${r.os?'Norge':'Sverige'})`);
 if(h=='planera')mat('start_skidresa/ovrigt','Sätt ihop min skidresa, övriga länkar');else if(h=='lage')mat('aktuella_skidforhallanden/ovrigt','Aktuella skidförhållanden, övriga länkar');else if(h=='gang'&&!a.closest('#v-gang'))mat('vart_ska_vi_aka/ovrigt','Vart ska vi åka?, övriga länkar')};
document.addEventListener('click',statklick,true);document.addEventListener('auxclick',statklick,true);
/* listans sökfält: räknas när besökaren har skrivit klart, utan texten */
document.addEventListener('change',e=>{if(e.target.id=='q'&&e.target.value.trim())mat('anvand_sokfunktion/lista','Sökfältet i listan')});
/* planeraren: ett steg räknas när det är klart. Den som ändrar ett färdigt svar räknas för sig, så att tratten blir rätt. */
let statandra=false,statborjat=false;
const statborja=()=>{if(statandra||statborjat)return;statborjat=true;mat('paborjad_skidplanering','Planeraren påbörjad')};
const statsteg=i=>{if(statandra)return;statborja();mat(`skidplanering_steg/${i+1}_${slug(PF[i].t)}`,`Planeraren, steg ${i+1} klart: ${PF[i].t}`)};
const statslut=()=>{if(!statandra)mat('slutford_skidplanering','Planeraren slutförd');statandra=statborjat=false};
const statandring=()=>{if(!plan().klar)return;if(!statandra)mat('andra_skidplanering','Ändrar svar i planeraren');statandra=true};
