/* Bokningslänkar per skidort. Nyckeln är ortens id (samma som i adressen, #id).
   Fälten: boende, liftkort, hyra, paket, skidskola. Utelämna ett fält om länk saknas, då visas ingen knapp.
   Ett fält är antingen en adress eller {u:'adress', annons:true, partner:'Namn'} för en spårad länk.
   Kontrollerade på orternas egna webbplatser 27 och 28 december 2026. */
const SKISTAR={boende:'https://www.skistar.com/sv/boende/',liftkort:'https://www.skistar.com/sv/vinter/skipass/',hyra:'https://www.skistar.com/sv/vinter/skidhyra/'};
const BOKNING={
are:SKISTAR,'duved-och-tegefjall':SKISTAR,lindvallen:SKISTAR,hogfjallet:SKISTAR,tandadalen:SKISTAR,hundfjallet:SKISTAR,vemdalsskalet:SKISTAR,bjornrike:SKISTAR,'klovsjo-och-storhogna':SKISTAR,trysil:SKISTAR,hemsedal:SKISTAR,
'idre-fjall':{boende:'https://www.idrefjall.se/boka/',liftkort:'https://www.idrefjall.se/boka/search/1001',hyra:'https://www.idrefjall.se/boka/search/1029',paket:'https://www.idrefjall.se/boka/search/1019'},
'idre-himmelfjall':{skidskola:'https://www.idrehimmelfjall.se/boka/product/skidskola-1003',boende:'https://www.idrehimmelfjall.se/boka/product/boende-1000',liftkort:'https://www.idrehimmelfjall.se/boka/product/skipass-1001',hyra:'https://www.idrehimmelfjall.se/boka/product/skidhyra-1002',paket:'https://www.idrehimmelfjall.se/erbjudanden'},
stoten:{boende:'https://www.stoten.se/boka/search/1001',liftkort:'https://www.stoten.se/boka/search/1005',hyra:'https://www.stoten.se/boka/search/1008',paket:'https://www.stoten.se/boka/search/1004'},
klappen:{boende:'https://www.klappen.se/boka/',liftkort:'https://www.klappen.se/skipass/',hyra:'https://www.klappen.se/hyra-butik/skidhyra/'},
branas:{skidskola:'https://www.branas.se/bokning/#/skidskola/oversikt?type=group',boende:'https://www.branas.se/bokning/#/boenden',liftkort:'https://ladda.branas.se',hyra:'https://hyra.branas.se/vinter/#/'},
kungsberget:{skidskola:'https://www.kungsberget.se/bokning/#/skidskola/oversikt?type=group',boende:'https://www.kungsberget.se/bokning/#/boenden',liftkort:'https://ladda.kungsberget.se/',hyra:'https://hyra.kungsberget.se/vinter/#/'},
'romme-alpin':{skidskola:'https://mittromme.rommealpin.se/booking/ski-school?order=new',boende:'https://mittromme.rommealpin.se/booking/rooms?order=new',liftkort:'https://mittromme.rommealpin.se/booking/skipass?order=new',hyra:'https://mittromme.rommealpin.se/booking/rental?order=new'},
jarvsobacken:{boende:'https://www.jarvsobacken.se/boende-jarvsobacken/',liftkort:'https://www.jarvsobacken.se/boka-har/#search/1001',hyra:'https://www.jarvsobacken.se/boka-har/#search/1002'},
'orsa-gronklitt':{boende:'https://www.orsagronklitt.se/boende/boka/',liftkort:'https://www.orsagronklitt.se/boende/boka#search/skipass-och-sparkort-1001',hyra:'https://www.orsagronklitt.se/skidaakning/sportshop-skiduthyrning/hyra-av-skidutrustning',paket:'https://www.orsagronklitt.se/boende/paket-och-erbjudande/'},
lofsdalen:{boende:'https://www.lofsdalen.com/sv/stays',liftkort:'https://www.lofsdalen.com/sv/skipass',hyra:'https://www.lofsdalen.com/sv/skiduthyrning',paket:'https://www.lofsdalen.com/boka/paket'},
bjorkliden:{boende:'https://bjorkliden.com/bo-resa/boendealternativ-norrsken/',liftkort:'https://laplandresorts.axess.shop/sv/Products/Tickets/',hyra:'https://bjorkliden.com/utbud-upplevelser/sportshop-uthyrning/',paket:'https://bjorkliden.com/kampanjer/'},
riksgransen:{boende:'https://riksgransen.se/bo-resa/boendealternativ/',liftkort:'https://laplandresorts.axess.shop/sv/Products/Tickets/',hyra:'https://riksgransen.se/sportshop-uthyrning/',paket:'https://riksgransen.se/kampanjer/'},
isaberg:{boende:'https://www.isaberg.com/sv/boende/boka-boende/',liftkort:'https://www.isaberg.com/sv/aktiviteter/skidakning/ladda-kop-ditt-skipass/',hyra:'https://www.isaberg.com/sv/aktiviteter/skidakning/skiduthyrning/',paket:'https://www.isaberg.com/sv/boende/boendepaket/'},
'skibikehike-ulricehamn':{boende:'https://skibikehike.se/boende/',liftkort:'https://boka.skibikehike.se/se/se-gora/2459230/k%C3%B6p-skipass-f%C3%B6r-s%C3%A4songen-2627/detaljer',hyra:'https://skibikehike.se/skidor/hyra-skidor/'},
ramundberget:{liftkort:'https://www.ramundberget.se/sv/skidakning/liftkort',boende:'https://www.ramundberget.se/sv/boka/search/1000'},
funasdalsberget:{liftkort:'https://funasdalen.se/vinter/skidakning/liftkort/',skidskola:'https://funasdalen.se/vinter/skidakning/skidskola/',boende:'https://funasdalen.se/boende/'},
hafjell:{skidskola:'https://www.alpinco.com/no/hafjell/skiskole',boende:'https://www.alpinco.com/no/hafjell/overnatting',liftkort:'https://www.alpinco.com/no/hafjell/kjop-dagskort-1-8-dager',hyra:'https://www.alpinco.com/no/hafjell/skiutleie'},
kvitfjell:{boende:'https://www.alpinco.com/no/kvitfjell/overnatting',liftkort:'https://www.alpinco.com/no/kvitfjell/kjop-dagskort-1-8-dager',hyra:'https://www.alpinco.com/no/kvitfjell/skiutleie'},
oppdal:{skidskola:'https://www.alpinco.com/no/oppdal/skiskole',boende:'https://www.alpinco.com/no/oppdal/overnatting',liftkort:'https://www.alpinco.com/no/oppdal/kjop-dagskort-1-8-dager',hyra:'https://www.alpinco.com/no/oppdal/skiutleie'},
gausta:{skidskola:'https://www.gausta.com/skiskole/',boende:'https://stays.gausta.com/nb/stays',paket:'https://booking.gausta.com/no/pakker'},
geilo:{boende:'https://www.skigeilo.no/overnatting-pa-geilo',hyra:'https://www.skigeilo.no/vinter/skiutleie',skidskola:'https://www.skigeilo.no/vinter/skiskole',paket:'https://www.skigeilo.no/bestill/pakker',liftkort:'https://www.skigeilo.no/sv/skipass'},
hovden:{boende:'https://visithovden.com/stays',liftkort:'https://hovden.com/hovden-alpinsenter/heiskort',hyra:'https://hovden.com/skiutleie'},
norefjell:{boende:'https://www.norefjell.com/stays',liftkort:'https://www.norefjell.com/skipass',paket:'https://www.norefjell.com/pakker'},
myrkdalen:{boende:'https://www.norwaysbest.com/no/myrkdalen/overnatting'},
strandafjellet:{skidskola:'https://www.strandafjellet.no/no/skiskole',boende:'https://www.strandafjellet.no/no/overnatting',hyra:'https://www.strandafjellet.no/no/skiutleie'},
skeikampen:{boende:'https://skeikampen.no/overnatting/',skidskola:'https://skeikampen.no/aktiviteter/vinter/skeikampen-snowsports-academy/',liftkort:'https://skei.skiperformance.com/no/',hyra:'https://skeikampen.no/aktiviteter/vinter/skiutleie/'},
tanndalen:{boende:'https://www.tanndalen.com/boende/boka#search/1007',liftkort:'https://www.tanndalen.com/skidaakning/liftkort/',hyra:'https://www.tanndalen.com/hyra-sportshop/skiduthyrning/',skidskola:'https://www.tanndalen.com/skidaakning/skidskola/'},
bydalsfjallen:{boende:'https://www.bydalsfjallen.se/boende-bydalen/',liftkort:'https://hoglekardalen.com/skipass-bydalsfjallen/',hyra:'https://www.bydalsfjallen.se/skiduthyrning/',skidskola:'https://www.bydalsfjallen.se/skidskola/'},
kittelfjall:{boende:'https://kittelfjall.com/bo/boende',liftkort:'https://kittelfjall.axess.shop/',hyra:'https://kittelfjall.axess.shop/sv/Rental'},
hemavan:{boende:'https://boka.hemavan.nu/stays',liftkort:'https://hemavan.nu/skidakning/liftkort/',hyra:'https://hemavan.nu/skidakning/skidhyra/',skidskola:'https://hemavan.nu/skidakning/skidskola/'},
tarnaby:{boende:'https://hemavan.nu/bo/',liftkort:'https://hemavan.nu/skidakning/liftkort/'},
storlien:{boende:'https://boende.storlienhogfjallshotell.se/accommodation',liftkort:'https://www.storlienhogfjallshotell.se/skipass.html',paket:'https://boende.storlienhogfjallshotell.se/package'},
trillevallen:{boende:'https://trillevallen.se/boende/',liftkort:'https://trillevallen.skiperformance.com/sv/',hyra:'https://trillevallen.se/boka/hyra-skidor-trillevallen/',skidskola:'https://trillevallen.se/boka/bokningsforfragan-skidskola/',paket:'https://trillevallen.se/utbud/skidresa-familjepaket/'},
bjursas:{boende:'https://boka.bjursas.com/stays',liftkort:'https://www.bjursas.com/vinter/skidakning/skipass/',hyra:'https://www.bjursas.com/vinter/skidakning/skiduthyrning/',skidskola:'https://www.bjursas.com/vinter/skidakning/skidskola/'},
klimpfjall:{boende:'https://klimpfjall.se/boende-for-din-fjallsemester/',paket:'https://klimpfjall.se/paket-erbjudanden/'},
safsen:{boende:'https://safsen.se/boka/',liftkort:'https://safsen.se/skidsemester/utforsakning/liftkort/',hyra:'https://safsen.se/skidsemester/utforsakning/hyr-skidutrustning/',skidskola:'https://safsen.se/skidsemester/skidskola/',paket:'https://safsen.se/erbjudanden-paket-safsen-resort/'},
fjatervalen:{boende:'https://fjatervalen.se/boka-direkt/search/boende-1000',liftkort:'https://fjatervalen.axess.shop/sv/Products/Tickets/',hyra:'https://fjatervalen.se/boka-direkt/search/skidhyra-1002',skidskola:'https://fjatervalen.se/skidskola/'},
'hassela-ski-resort':{boende:'https://hasselaski.se/onlinebokning/#search/1009',liftkort:'https://hasselaski.se/onlinebokning/#search/1006',hyra:'https://hasselaski.se/skiduthyrning/',skidskola:'https://hasselaski.se/onlinebokning/#search/1001',paket:'https://hasselaski.se/onlinebokning/#search/1005'},
storklinten:{boende:'https://book.storklinten.se/stays',liftkort:'https://www.storklinten.se/skipass/',hyra:'https://www.storklinten.se/skiduthyrning/',skidskola:'https://www.storklinten.se/skidskola/'},
tannaskroket:{boende:'https://book.tannaskroket.se/stays'},
kappruet:{boende:'https://kappruet.se/bokning-2/#search/boende-1000'},
edsasdalen:{boende:'https://edsasdalen.se/boende-i-edsasdalen/',liftkort:'https://edsasdalen.se/aktiviteter/liftkort-i-edsasdalen/',hyra:'https://edsasdalen.se/aktiviteter/skiduthyrning/',skidskola:'https://edsasdalen.se/aktiviteter/alpin-skidskola-i-edsasdalen/'},
grovelfjall:{liftkort:'https://grovelfjall.axess.shop/',hyra:'https://grovelfjall.se/skiduthyrning/',skidskola:'https://grovelfjall.se/skidskola/'},
dundret:{boende:'https://www.dundretgallivare.se/r360#search/boende-1000',liftkort:'https://www.dundretgallivare.se/r360#search/1001',hyra:'https://www.dundretgallivare.se/r360#search/uthyrning-alpint-1005'},
valfjallet:{boende:'https://www.valfjallet.se/boende',liftkort:'https://www.valfjallet.se/vinter/skidakning/kop-liftkort',hyra:'https://www.valfjallet.se/vinter/skidakning/skiduthyrning',skidskola:'https://www.valfjallet.se/vinter/skidakning/valkommen-till-valfjallets-skidskola'},
gesundaberget:{liftkort:'https://gesundaberget.se/liftkort/',hyra:'https://gesundaberget.se/uthyrning/'},
agnasbacken:{liftkort:'https://agnasbacken.skiperformance.com/sv/store',hyra:'https://www.agnasbacken.se/skidhyra/'},
'voss-resort':{boende:'https://www.vossresort.no/overnatting-i-voss/',liftkort:'https://booking.vossresort.no/n/bestill/se-gjore/2466041/kj%C3%B8p-skikort/showdetails',paket:'https://www.vossresort.no/pakkeopplevingar/'},
bjorli:{boende:'https://bjorli.no/overnatting/',liftkort:'https://bjorli.skiperformance.com/no/shopp',hyra:'https://bjorli.no/skiutleie/'},
'sogn-skisenter':{boende:'https://www.sognskisenter.no/overnatting',liftkort:'https://sogn.skiperformance.com/no/shopp'},
'tyin-filefjell':{boende:'https://book.tyinfilefjell.no/',liftkort:'https://www.tyinfilefjell.no/skisenter/kjoep-heiskort/',hyra:'https://www.tyinfilefjell.no/skisenter/skiutleie/',skidskola:'https://www.tyinfilefjell.no/skisenter/skiskole/',paket:'https://www.tyinfilefjell.no/pakker/'},
uvdal:{boende:'https://uvdal.no/overnatting-2/'},
kabdalis:{boende:'https://www.kabdalis.com/boende/'},
rauland:{boende:'https://www.rauland.no/overnatting'},
hovfjallet:{boende:'https://hovfjallet.se/hovfjallstoppen'}
};
/* Vem som driver sidan. Fyll i när sidan ska tjäna pengar, då krävs namn, adress, e-post och organisationsnummer.
   Så länge namn är tomt visas inget. När det är ifyllt visas raden längst ner på alla sidor och under Integritet. */
const AGARE={namn:'',orgnr:'',adress:'',epost:''};
const agare=()=>AGARE.namn?['Skidplaner.se drivs av '+AGARE.namn,AGARE.orgnr&&'org.nr '+AGARE.orgnr,AGARE.adress,AGARE.epost].filter(Boolean).join(', ')+'.':'';
/* sant så fort någon länk är en annons, då byts texten om hur sidan finansieras */
const harAnnons=()=>Object.keys(AFFILIATE).length>0||Object.values(BOKNING).some(b=>Object.values(b).some(f=>f?.annons));
/* Affiliate: lägg in en rad per webbplats när avtalet är klart, så blir alla länkar dit spårade och märkta "Annons".
   {url} byts mot den vanliga adressen. Exempel: 'www.stoten.se':{mall:'https://spar.exempel.se/?id=123&url={url}',partner:'Stöten'} */
const AFFILIATE={};
/* UTM-märkning, så att orten ser i sin statistik att besöket kom härifrån. Sätt till null för att stänga av. */
const UTM={utm_source:'skidplaner.se',utm_medium:'lank',utm_campaign:'bokning'};
const utm=(u,k)=>{if(!UTM)return u;const x=new URL(u);for(const n in UTM)x.searchParams.has(n)||x.searchParams.set(n,UTM[n]);x.searchParams.set('utm_content',k);return x.href};
const BOKKAT=[['boende','Boka boende'],['liftkort','Köp liftkort'],['hyra','Hyr skidutrustning'],['skidskola','Boka skidskola'],['paket','Boka skidresa som paket']];
/* ger [{k,namn,u,annons,partner}], bara kategorier som har en riktig https-länk */
const boklank=id=>BOKKAT.map(([k,namn])=>{let f=BOKNING[id]?.[k];if(!f)return;if(typeof f=='string')f={u:f};let h;try{const x=new URL(f.u);if(x.protocol!='https:')return;h=x.hostname}catch(e){return}const a=!f.annons&&AFFILIATE[h];if(!f.annons)f={...f,u:utm(f.u,k)};return a?{k,namn,u:a.mall.replace('{url}',encodeURIComponent(f.u)),annons:true,partner:a.partner}:{k,namn,...f}}).filter(Boolean);
