/* Reseguiden. Varje guide: id och adress (guide/<slug>/), rubrik, ingress, bild, tre korta punkter och avsnitt [rubrik, [stycken], källor ur SRC, viktigt].
   Efter ändring: kör python3 bygg.py så att de färdiga sidorna för sökmotorer följer med. */
const GDATUM='27 december 2026',NYTT=['are','vemdalsskalet','stoten','idre-himmelfjall','hemsedal','geilo'];
const GUIDER=[
{id:'resa',s:'Tåg, bil och gränspassage',slug:'resa-till-fjallen',k:'Resan',n:'Så tar du dig till fjällen',i:'Tåg, bil och gränspassage. Så kommer du till skidorterna i Sverige och Norge, och det här behöver du ha koll på när det är vinter på vägarna.',
 b:['img/norge.jpg?v=1','Sol över vinterfjället','50% 62%'],
 p:['Åre, Duved och Storlien nås med tåg utan bilresa på slutet','Vinterdäck krävs vid vinterväglag från 1 december till 31 mars','I Norge kan fjällvägar stänga med kort varsel'],
 a:[['Tåg till de svenska fjällen',['SJ kör nattåg mellan Stockholm och Duved. Snälltåget går från Malmö via Göteborg och Stockholm till Åre, Duved och Storlien i vinter.','Ska du till Vemdalen går Snälltågets nattåg till Röjan, med transfer till skidområdena, under perioden 18 december till 4 april. Till Sälen och Idre åker du tåg till Mora och byter till buss eller transfer.','Längst i norr har Riksgränsen, Björkliden och Abisko egna stationer på linjen mellan Kiruna och Narvik.'],['sj','sw']],
 ['Tåg till de norska fjällen',['Geilo och Voss ligger på Bergensbanen mellan Oslo och Bergen. Oppdal och Kvitfjell har stationer på Dovrebanen, och Bjorli på Raumabanen. Från Göteborg går tåg till Oslo, där du byter.'],['kw']],
 ['Bil på vintern',['Vinterdäck är krav i Sverige vid vinterväglag mellan 1 december och 31 mars. Ha skyffel, pannlampa, filt och varma kläder i bilen, även om resan är kort.','Kör du elbil behöver du ladda oftare än vanligt, eftersom räckvidden sjunker i kyla.'],[]],
 ['Med bil till Norge',['Till Trysil kör du genom Värmland eller Dalarna. Till de flesta andra orter går vägen via Oslo. Räkna med längre tid än kilometrarna antyder, för vägarna väster om Oslo är kurviga och går över fjäll.','Bilen måste ha tillräckligt väggrepp, och på snö och is betyder det vinterdäck. På vintern ska mönstret vara minst 3 millimeter djupt. Dubbdäck är tillåtna, men några städer tar en avgift.','Norge har många automatiska tullstationer. Du behöver inte stanna. Kameran läser av registreringsnumret och räkningen kommer hem i efterhand.'],['kt']],
 ['Kontrollera fjällvägarna innan du åker',['Vid storm stängs vägar över till exempel Hemsedalsfjellet, Filefjell och Vikafjellet, eller så kör man i kolonn bakom plogbil. Aktuellt läge finns hos Statens vegvesen, telefon 175 i Norge.'],['kt'],1],
 ['Över gränsen',['Nordiska medborgare behöver inte pass, men ta med giltig legitimation. Det finns gränser för hur mycket mat, alkohol och tobak du får ta med. Hundar behöver behandling mot dvärgbandmask före resan. Kontrollera reglerna hos norska Tolletaten och Mattilsynet.'],[]]],
 o:['Orter med tåg nära',r=>r.t.includes('tag')]},
{id:'boka',s:'När det är billigast och lugnast',slug:'liftkort-och-budget',k:'Budget',n:'Liftkort och budget',i:'Var det är billigast, när det är lugnast och hur du får mer skidåkning för pengarna.',
 b:['img/sverige-2.jpg','Stolslift i vintersol','50% 42%'],
 p:['Dagskort kostar 260–835 kr i Sverige och ungefär 527–907 kr i Norge','Köp på nätet i förväg, det är ofta billigare än i kassan','Januari och mars utanför loven är lugnast'],
 a:[['Vad kostar ett liftkort?',['Ett dagskort för vuxen kostar 260–835 kronor vecka 8 på de svenska orter som Freeride har jämfört. Åre är dyrast. På de 20 största norska orterna är spannet ungefär 527–907 svenska kronor, med Trysil och Hemsedal i topp.','De norska priserna är omräknade och följer kursen. Trysil, Hemsedal och Geilo har dessutom rörliga priser, så där lönar det sig extra att köpa tidigt.'],['fr','kp','kh']],
 ['Köp i förväg',['Många orter tar mer betalt i kassan än på nätet, och priset beror på vecka. Köp därför liftkortet när du har bestämt dagarna.'],[]],
 ['Billigare områdespass',['Behöver ni inte hela systemet finns mindre kort. Högfjället kostar 295 kronor per dag, Klövsjö och Storhogna 395 och Duved och Tegefjäll 495. De passar nybörjare och familjer.'],['om']],
 ['Ett kort, flera berg i Norge',['Telemark SuperSki gäller för Gausta, Rauland, Vrådal, Lifjell och Haukelifjell. Hafjell, Kvitfjell och Oppdal har gemensamma priser, och liftkortet gäller på alla tre anläggningarna.'],['ko','kx']],
 ['När är det lugnast?',['Veckorna 2–5 och tiden efter sportloven har ofta lägre pris och kortare köer. Mars ger mest sol, och norra fjällen har bäst snö i mars och april.','Vecka 8 har större delen av Norge vinterlov samtidigt som flera svenska län har sportlov. I påsk är de norska fjällen fulla.'],['kf']],
 ['Mat och betalning i Norge',['Kort fungerar nästan överallt, även i värmestugor. Mat och restaurang kostar oftast mer än i Sverige, så många handlar innan gränsen.'],[]],
 ['Avbokning och försäkring',['Boende har ofta sträng avbokning under sportlov. Se om hemförsäkringen täcker skidolyckor, stöld och avbeställning.'],[]]],
 l:['#resa','Räkna på din resa'],o:['Orter med lägre pris på liftkort',r=>r.d&&r.ba>=8,(a,b)=>a.d-b.d]},
{id:'offpist',s:'Läs prognosen och välj rätt',slug:'offpist-och-laviner',k:'Säkerhet',n:'Offpist och lavinsäkerhet',i:'Det finaste som finns, när det är rätt dag och rätt sällskap. Så läser du prognosen, väljer terräng och agerar om något händer.',
 b:['img/hemsedal-1.jpg','Vinterfjäll i Hemsedal','50% 60%'],
 p:['Läs lavinprognosen varje dag innan du lämnar pisten','Alla i gruppen ska ha transceiver, spade och sond, och kunna använda dem','Vid lavin: ring 112 i både Sverige och Norge'],
 a:[['Läs prognosen varje dag',['I Sverige ger Naturvårdsverket prognoser på lavinprognoser.se för sju områden: Abisko- och Riksgränsenfjällen, Kebnekaisefjällen, Västra Vindelfjällen, Södra Lapplandsfjällen, Skäcker- och Offerdalsfjällen, Södra Jämtlandsfjällen och Västra Härjedalsfjällen. De två nordligaste startar först i januari och februari. Resten av fjällen har ingen daglig prognos.','I Norge ger varsom.no prognoser för fjällregionerna under vintern. Västlandet, Sunnmøre, Romsdalen, Hallingdal och Jotunheimen har ofta förhöjd risk efter snöfall och vind.'],['la','kv'],1],
 ['Skalan från 1 till 5',['Risken stiger snabbt för varje steg. Redan vid 3, betydande, kan en enda åkare lösa ut en lavin. Vid 4 och 5 ska du hålla dig borta från lavinterräng.'],['la']],
 ['Utrustning för alla i gruppen',['Transceiver, spade och sond, samt kunskap att använda dem. Öva sökning innan ni åker. Utrustningen skyddar inte mot själva lavinen.'],[]],
 ['Så känner du igen farlig terräng',['Laviner släpper oftast i lutningar mellan 30 och 45 grader. Undvik raviner, läsidor med vindpackad snö och sluttningar ovanför klippor. Åk en i taget och stanna på säker plats.'],[]],
 ['Om lavinen går',['Ring 112. I Sverige begär du fjällräddning, i Norge är det polisen som leder räddningen. Sök direkt med transceiver, sondera och gräv. De första 15 minuterna är avgörande.'],[],1]],
 o:['Orter med offpist',r=>r.t.includes('off')]},
{id:'barn',s:'Skidskola, kläder och pauser',slug:'skidresa-med-barn',k:'Familj',n:'Skidresa med barn',i:'Korta pass, rätt utrustning och varm choklad. Så blir första skidveckan något barnen vill göra om.',
 b:['img/stoten-2.jpg','Solig dag i Stöten','50% 22%'],
 p:['Boka skidskolan tidigt, särskilt till loven','Små barn åker ofta gratis med hjälm','Håll passen korta och värm er inne ofta'],
 a:[['Första dagen i backen',['Boka skidskola tidigt, håll passen korta och ta pauser med varm choklad. Börja i gröna backar även om ni åkte förra året.'],[]],
 ['Små barn åker ofta gratis',['På många svenska orter åker barn till och med sex år gratis med hjälm. I Hafjell, Kvitfjell och Oppdal gäller samma sak, och i Gausta åker alla under åtta år gratis. Gränsen varierar, så kontrollera innan.'],['ko','ky']],
 ['Hyr utrustningen',['Barn växer ur pjäxor varje år, så hyra eller begagnat lönar sig nästan alltid. Boka i förväg, särskilt till sportlovet.'],[]],
 ['Kläder och kyla',['Vind gör kylan mycket farligare. Kontrollera barnens kinder, fingrar och tår ofta och värm er inne regelbundet. Vita hudfläckar är tecken på förfrysning.'],[],1],
 ['Välj rätt ort',['Leta efter gröna backar nära boendet, eget barnområde och skidskola. Bor ni intill backen blir pauserna enklare. Ett mindre områdespass räcker ofta långt första åren.'],[]]],
 l:['#planera','Hitta en ort som passar er'],o:['Orter som passar barnfamiljer',r=>r.t.includes('barn')]},
{id:'sakerhet',s:'Vett, pistfärger och nödnummer',slug:'trygg-i-backen',k:'Säkerhet',n:'Trygg i backen',i:'Vett, färger och nödnummer. Det som gör dagen lugn för både dig och alla andra.',
 b:['img/stoten-1.jpg','Nypistat i Stöten','50% 55%'],
 p:['Den som kommer bakifrån har ansvaret','Sverige: 112. Norge: 113 för ambulans','Spara numret till pistjouren, det står på pistkartan'],
 a:[['Vad pisternas färger betyder',['Grön är lättast, sedan blå, röd och svart. Färgen anger svårighet på just den anläggningen, så en röd pist i söder kan vara lättare än en blå i fjällen.'],[]],
 ['Vett i backen',['Den som kommer bakifrån har ansvaret. Stanna vid sidan, aldrig bakom ett krön. Titta uppåt innan du startar eller korsar pisten.'],[]],
 ['Om olyckan är framme',['Markera platsen med korsade skidor ovanför den skadade. Ring anläggningens pistjour, i Norge kallad skidpatrull. Numret står på liftkort och pistkarta.','Vid fara för livet ringer du 112 i Sverige och 113 i Norge.'],[],1],
 ['Norska nödnummer',['113 går till ambulans, 112 till polis och räddning och 110 till brand. De skiljer sig från Sverige, så spara dem i telefonen.'],[]],
 ['Vård i Norge',['Ta med legitimation och det europeiska sjukförsäkringskortet. Du betalar samma patientavgift som norrmän. Se om hemförsäkringen täcker hemtransport och skidolyckor.'],[]]]},
{id:'utrustning',s:'Pjäxan avgör mer än skidan',slug:'hyra-eller-kopa-skidor',k:'Utrustning',n:'Hyra eller köpa skidor?',i:'Pjäxan avgör mer än skidan. Så väljer du rätt, och då lönar det sig att hyra.',
 b:['img/hemsedal-2.jpg','Utsikt över fjället i Hemsedal','50% 40%'],
 p:['Hyr på orten och boka i förväg','Pjäxan är viktigast, prova ut den ordentligt','Låt en verkstad ställa in bindningarna'],
 a:[['När hyra är bäst',['Åker du någon vecka om året är hyra enklast. Du slipper frakt, service och utrustning som blir omodern. Hyr på orten och boka i förväg. För barn, som växer ur pjäxor varje år, lönar sig hyra eller begagnat nästan alltid.'],[]],
 ['Pjäxan är viktigast',['Hälen ska sitta stilla och tårna precis nudda när du står rak. Ha bara en strumpa i varje pjäxa. Ska du köpa en enda sak själv, börja med pjäxorna.'],[]],
 ['Ställ in bindningarna',['Låt en verkstad ställa in bindningarna efter vikt, längd och nivå. Det minskar risken för knäskador.'],[],1]]},
{id:'nytt',s:'Nya liftar, pister och garantier',slug:'nytt-i-skidbackarna',k:'Vintern 2026/27',n:'Nytt i backarna i vinter',i:'Nya liftar, snökanoner och snögarantier i Sverige och Norge vintern 2026/27.',
 b:['img/hemsedal-3.jpg','Norrsken över Hemsedal','50% 55%'],
 p:['1000-metersliften i Åre är tillbaka','Vemdalen har fått 202 nya snökanoner','Idre Himmelfjäll har byggt sju nya nedfarter','Snögaranti i Åre, Vemdalen och Hemsedal till 4 april'],
 a:[['Åre',['1000-metersliften är tillbaka på Åreskutan. Snögarantin lovar minst 30 öppna nedfarter från 18 december till 4 april.'],['ar']],
 ['Vemdalen',['202 nya snökanoner och en garanti om minst 20 öppna backar från 18 december till 4 april.'],['ny']],
 ['Sälen',['Stöten bygger om Skidtorget och får en ny sexstolslift. I Lindvallen blir Ulla och Johan en enda bred pist som heter Jullan.'],['da']],
 ['Idre Himmelfjäll',['Ett nytt område i söder med sju nya nedfarter och sexstolsliften Sydexpressen, som är 1 240 meter lång. Orten har nu 31 nedfarter, mot 24 förra vintern.'],['ih','siln']],
 ['Hemsedal',['13 nya snökanoner och en starkare snögaranti, med minst 13 öppna backar från 18 december till 4 april. Det finns också en ny resa med Snälltåget från Sverige och Danmark till Oslo utan byte, med buss vidare till Hemsedal.'],['kn']],
 ['Geilo',['Från 5 februari har liftarna öppet en timme längre, till 16.30.'],['kg']],
 ['Tidig start i Norge',['Tolv av de 20 största norska orterna planerade premiär sista helgen i november. Bjorli och Uvdal var redan i gång.'],['kb']]],
 l:['#lage','Se skidförhållandena just nu'],o:['Orterna i guiden',r=>NYTT.includes(r.id),(a,b)=>NYTT.indexOf(a.id)-NYTT.indexOf(b.id),6],d:'29 december 2026'}
];
const gimg=(g,c='',lat=1)=>`<img class="${c}" src="${g.b[0]}" alt="${g.b[1]}" ${lat?'loading="lazy" ':''}style="object-position:${g.b[2]}">`;
const gkort=(g,c='')=>`<a class="gc ${c}" href="#g-${g.id}">${gimg(g)}<div><span class="gka">${g.k}</span><h3>${g.n}</h3><p>${g.i}</p></div></a>`;
const gkalla=k=>`<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`;
/* ren text och html, används både i webbläsaren och av bygg.py */
const grad=g=>`<a class="rad" href="#g-${g.id}">${gimg(g)}<span><b>${g.n}</b><small>${g.s}</small></span><svg class="pil" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>`;
const GGRUPP=[['Innan ni åker',['resa','boka','utrustning','barn']],['På plats',['sakerhet','offpist']],['Den här vintern',['nytt']]];
const goversikt=()=>GGRUPP.map(([h,l])=>`<div class="gru"><h2>${h}</h2><div>${l.map(i=>grad(GUIDER.find(g=>g.id==i))).join('')}</div></div>`).join('');
const gartikel=g=>{const K=[...new Set(g.a.flatMap(x=>x[2]))];return `<div class="tb">${gimg(g,'',0).replace(/alt="[^"]*"/,'alt=""')}<div class="w"><nav class="gb" aria-label="Du är här"><a href="#guider">Reseguide</a></nav><h1>${g.n}</h1><p>${g.i}</p></div><p class="fo">${g.b[1]}. Foto av Skidplaner.se</p></div><section><div class="w"><article class="ga">
<div class="gl0"><aside><div class="gk0"><h2>I korthet</h2><ul>${g.p.map(x=>`<li>${x}</li>`).join('')}</ul></div></aside><div class="gt">${g.a.map(([h,p,s,v])=>`<section${v?' class="gv"':''}><h2>${h}</h2>${p.map(x=>`<p>${x}</p>`).join('')}</section>`).join('')}
${g.l?`<p><a class="b p" href="${g.l[0]}">${g.l[1]}</a></p>`:''}<p class="mu sm gs">Uppdaterad ${g.d||GDATUM}.${K.length?` Källor: ${K.map(gkalla).join(', ')}.`:''} Priser och regler kan ändras, så kontrollera alltid innan du åker.</p></div></div><div class="gor"></div><div class="gmer gru"><h2>Läs också</h2><div>${[1,2,3].map(i=>grad(GUIDER[(GUIDER.indexOf(g)+i)%GUIDER.length])).join('')}</div></div></article></div></section>`};
const glank=(id,t)=>`<p><a class="gll" href="#g-${id}">${t}</a></p>`;
