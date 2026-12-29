/* ---- lägg till sidan som app på hemskärmen ---- */
(()=>{const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1,ANDR=/Android/.test(UA),
 INNE=/FBAN|FBAV|Instagram|Snapchat|TikTok|musical_ly|LinkedInApp|; wv\)/i.test(UA)||IOS&&!/Safari\//.test(UA);
if(matchMedia('(display-mode:standalone)').matches||navigator.standalone||!(IOS||ANDR))return;
const S=(d,s=22)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${d}</svg>`,
 HEM=S('<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M12 7.500v7M9 11.700l3 3 3-3"/>'),DELA=S('<path d="M12 15V3.500M8 7l4-4 4 4M7.500 10.500H5.500v10h13v-10h-2"/>'),PLUS=S('<rect x="4" y="4" width="16" height="16" rx="3.500"/><path d="M12 8.500v7M8.500 12h7"/>'),
 PR=S('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>'),PRL=S('<path d="M12 5v.01M12 12v.01M12 19v.01" stroke-width="3"/>');
const LADDA='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><circle cx="12" cy="12" r="9.500"/><path d="M12 7v9M8.500 12.700l3.500 3.500 3.500-3.500"/></svg>';
let fraga=null;const rk=t=>window.goatcounter?.count?.({path:'app/'+t,title:'Lägg till som app',event:true});
const hem=()=>'https://'+(LIVE&&!/^(localhost|127)/.test(location.hostname)?location.host:'skidplaner.se')+'/';
const steg=()=>INNE?`<p>Du är inne i en annan app. Öppna Skidplaner.se i ${IOS?'Safari':'Chrome'} först, så går det att lägga till.</p><div class="row"><button class="b p" data-kop="${hem()}">Kopiera adressen</button></div>`
 :IOS?`<ol class="ins"><li>Tryck på ${DELA} <b>Dela</b>. Syns den inte, tryck först på ${PR}</li><li>Rulla ner och välj ${PLUS} <b>Lägg till på hemskärmen</b></li><li>Tryck på <b>Lägg till</b>.</li></ol>`
 :`<ol class="ins"><li>Tryck på ${PRL} i webbläsaren.</li><li>Välj <b>Lägg till på startskärmen</b> eller <b>Installera app</b>.</li><li>Bekräfta.</li></ol>`;
const visa=async()=>{rk('klick');if(fraga){const f=fraga;fraga=null;f.prompt();const v=await f.userChoice.catch(()=>null);if(v?.outcome=='accepted')bort();return}
 const D=$('#dd');D.setAttribute('aria-label','Lägg till som app');D.innerHTML=`<div class="insh"><img src="img/ikon-192.png?v=66" alt=""><h2>Skidplaner på hemskärmen</h2></div>${steg()}<p class="mu sm">Du får en egen ikon och sidan öppnas i helskärm. Den behöver internet, precis som vanligt.</p><div class="row"><button class="gtx" data-stang="1">Stäng</button></div>`;D.showModal();D.scrollTop=0};
const bort=()=>$$('[data-insr]').forEach(e=>e.hidden=true);
$('#ft').insertAdjacentHTML('afterbegin','<p data-insr hidden></p>');
$$('[data-insr]').forEach(e=>{e.innerHTML=e.dataset.insr?`<button class="insk"><img src="img/ikon-192.png?v=66" alt=""><span><b>Skidplaner som app</b><small>Lägg till på hemskärmen</small></span>${LADDA}</button>`:`<button class="insb">${HEM}Lägg till som app</button>`;e.hidden=false;e.firstChild.onclick=visa});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();fraga=e});
addEventListener('appinstalled',()=>{rk('klar');bort();toast('Appen är tillagd')})})();
