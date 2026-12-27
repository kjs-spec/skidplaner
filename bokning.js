/* Bokningslänkar per skidort. Nyckeln är ortens id (samma som i adressen, #id).
   Fälten: boende, liftkort, hyra, paket, skidskola. Utelämna ett fält om länk saknas, då visas ingen knapp.
   Ett fält är antingen en adress eller {u:'adress', annons:true, partner:'Namn'} för en spårad länk.
   Kontrollerade på orternas egna webbplatser 27 december 2026. */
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
ramundberget:{boende:'https://www.ramundberget.se/sv/boka/search/1000'},
funasdalsberget:{boende:'https://funasdalen.se/boende/'},
hafjell:{skidskola:'https://www.alpinco.com/no/hafjell/skiskole',boende:'https://www.alpinco.com/no/hafjell/overnatting',liftkort:'https://www.alpinco.com/no/hafjell/kjop-dagskort-1-8-dager',hyra:'https://www.alpinco.com/no/hafjell/skiutleie'},
kvitfjell:{boende:'https://www.alpinco.com/no/kvitfjell/overnatting',liftkort:'https://www.alpinco.com/no/kvitfjell/kjop-dagskort-1-8-dager',hyra:'https://www.alpinco.com/no/kvitfjell/skiutleie'},
oppdal:{skidskola:'https://www.alpinco.com/no/oppdal/skiskole',boende:'https://www.alpinco.com/no/oppdal/overnatting',liftkort:'https://www.alpinco.com/no/oppdal/kjop-dagskort-1-8-dager',hyra:'https://www.alpinco.com/no/oppdal/skiutleie'},
gausta:{skidskola:'https://www.gausta.com/skiskole/',boende:'https://stays.gausta.com/nb/stays',paket:'https://booking.gausta.com/no/pakker'},
geilo:{liftkort:'https://www.skigeilo.no/sv/skipass'},
hovden:{boende:'https://visithovden.com/stays',liftkort:'https://hovden.com/hovden-alpinsenter/heiskort',hyra:'https://hovden.com/skiutleie'},
norefjell:{boende:'https://www.norefjell.com/stays',liftkort:'https://www.norefjell.com/skipass',paket:'https://www.norefjell.com/pakker'},
myrkdalen:{boende:'https://www.norwaysbest.com/no/myrkdalen/overnatting'},
strandafjellet:{skidskola:'https://www.strandafjellet.no/no/skiskole',boende:'https://www.strandafjellet.no/no/overnatting',hyra:'https://www.strandafjellet.no/no/skiutleie'},
skeikampen:{skidskola:'https://skeikampen.no/aktiviteter/vinter/skeikampen-snowsports-academy/',liftkort:'https://skei.skiperformance.com/no/',hyra:'https://skeikampen.no/aktiviteter/vinter/skiutleie/'}
};
/* Affiliate: lägg in en rad per webbplats när avtalet är klart, så blir alla länkar dit spårade och märkta "Annons".
   {url} byts mot den vanliga adressen. Exempel: 'www.stoten.se':{mall:'https://spar.exempel.se/?id=123&url={url}',partner:'Stöten'} */
const AFFILIATE={};
/* UTM-märkning, så att orten ser i sin statistik att besöket kom härifrån. Sätt till null för att stänga av. */
const UTM={utm_source:'skidplaner.se',utm_medium:'lank',utm_campaign:'bokning'};
const utm=(u,k)=>{if(!UTM)return u;const x=new URL(u);for(const n in UTM)x.searchParams.has(n)||x.searchParams.set(n,UTM[n]);x.searchParams.set('utm_content',k);return x.href};
const BOKKAT=[['boende','Boka boende'],['liftkort','Köp liftkort'],['hyra','Hyr skidutrustning'],['skidskola','Boka skidskola'],['paket','Boka skidresa som paket']];
/* ger [{k,namn,u,annons,partner}], bara kategorier som har en riktig https-länk */
const boklank=id=>BOKKAT.map(([k,namn])=>{let f=BOKNING[id]?.[k];if(!f)return;if(typeof f=='string')f={u:f};let h;try{const x=new URL(f.u);if(x.protocol!='https:')return;h=x.hostname}catch(e){return}const a=!f.annons&&AFFILIATE[h];if(!f.annons)f={...f,u:utm(f.u,k)};return a?{k,namn,u:a.mall.replace('{url}',encodeURIComponent(f.u)),annons:true,partner:a.partner}:{k,namn,...f}}).filter(Boolean);
