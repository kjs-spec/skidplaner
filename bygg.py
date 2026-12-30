#!/usr/bin/env python3
"""Skapar undersidorna för sökmotorer och sitemap.xml ur index.html och ortsdatabasen. Kör efter varje ändring: python3 bygg.py (kräver node).
Byt BAS när domänen skidplaner.se är kopplad (och canonical i index.html)."""
import re,os,json,subprocess
BAS='https://skidplaner.se/'
MALL=open('index.html',encoding='utf8').read()
# undersidorna delar en stilfil, så att de blir små
VER=re.search(r'app\.js\?v=(\d+)',MALL).group(1);STIL=re.search(r'<style>\n(.*?)</style>',MALL,re.S).group(1).replace('url(img/','url(../img/')
open('stil.css','w',encoding='utf8').write(STIL);MALL=re.sub(r'<!--dela-->.*?<!--/dela-->','',MALL,flags=re.S);MALL=re.sub(r'<style>\n.*?</style>',lambda m:f'<link rel="stylesheet" href="stil.css?v={VER}">',MALL,count=1,flags=re.S)
R=[r for r in json.loads(subprocess.check_output(['node','orter.mjs'])) if not r['u']]
sidor=['']
def sida(mapp,T,D,vy,attr='',byt=(),ld=None,bild='img/sverige-2.jpg',index=True,pl=True):
    t=MALL
    def r(a,b):
        nonlocal t
        assert t.count(a)==1,(mapp,a);t=t.replace(a,b)
    t=re.sub(r'<title>.*?</title>',lambda m:'<base href="'+'../'*(mapp.count('/')+1)+'"><title>'+T+'</title>',t,count=1)
    t=re.sub(r'<meta name="description" content="[^"]*">',lambda m:'<meta name="description" content="'+D+'"><meta property="og:title" content="'+T+'"><meta property="og:description" content="'+D+'"><meta property="og:type" content="website"><meta property="og:url" content="'+BAS+mapp+'/"><meta property="og:image" content="'+BAS+bild+'"><meta name="twitter:card" content="summary_large_image">'+('' if index else '<meta name="robots" content="noindex">'),t,count=1)
    r('<link rel="canonical" href="'+BAS+'">','<link rel="canonical" href="'+BAS+mapp+'/">')
    r('<body>','<body data-vy="'+vy+'"'+(' class="pl0"' if pl else '')+attr+'>');r('<div id="v-start">','<div id="v-start" hidden>');r('<div id="v-'+vy+'" hidden>','<div id="v-'+vy+'">')
    for a,b in byt:r(a,b)
    if ld:r('</head>','<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org',**ld},ensure_ascii=False)+'</script></head>')
    os.makedirs(mapp,exist_ok=True);open(mapp+'/index.html','w',encoding='utf8').write(t);index and sidor.append(mapp+'/')
fr=re.findall(r'<h3>([^<]*\?)</h3><p>(.*?)</p>',MALL[MALL.index('id="v-planera"'):MALL.index('id="v-resultat"')])
sida('satt-ihop-min-skidresa','Hitta din perfekta skidresa – jämför skidorter i Sverige och Norge | Skidplaner.se','Svara på några frågor om restid, budget, fallhöjd och nivå, så får du skidorterna i Sverige och Norge som passar dig bäst, med matchning i procent.','planera',ld={'@type':'FAQPage','mainEntity':[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in fr]})
sida('vart-ska-vi-aka','Vart ska vi åka? Rösta om skidresan | Skidplaner.se','Välj några skidorter, skicka länken och låt familjen eller kompisgänget rösta. Se restiden för alla. Gratis och utan konto.','gang')
# sidor med dagsläget: listan fylls med aktuella uppgifter i webbläsaren, texten förklarar hur den ska läsas
rub=re.search(r'(?<=id="lgh">).*?</h1><p>.*?</p>',MALL).group(0)
def lage(mapp,T,D,h,ing,sort,land,txt):
    sida(mapp,T,D,'lage',f' data-lsort="{sort}" data-lland="{land}"',[(rub,rub[:rub.index('<h1>')]+f'<h1>{h}</h1><p>{ing}</p>'),('<div id="lgt"></div>','<div id="lgt" class="pi0">'+''.join(f'<h2>{a}</h2><p>{b}</p>' for a,b in txt)+'</div>')])
lage('skidforhallanden','Skidförhållanden just nu i Sverige och Norge – väder, snö och pister | Skidplaner.se','Aktuellt skidväder, snödjup och prognos för svenska och norska skidorter, med öppna pister och liftar där orten rapporterar. Uppdateras varje timme.','Skidförhållanden just nu','Väder, snö och öppna pister på skidorter i Sverige och Norge. Hämtas automatiskt varje timme.','prog','alla',[
 ('Så läser du listan','Temperatur och prognos gäller toppen av backen och kommer från MET Norway. Snödjup i pisten är ortens egen rapport. Snödjup på marken är uppmätt av SMHI vid en station i närheten, och är oftast lägre än i pister med konstsnö.'),
 ('Uppmätt snö och prognos är olika saker','Snö i prognosen har inte fallit än. Den räknas om från millimeter nederbörd till centimeter, och mängden kan bli både större och mindre beroende på hur kall snön är.'),
 ('Varför saknas uppgifter för vissa orter?','Vi visar bara uppgifter som vi får använda och som är aktuella. Saknas något står det, i stället för en gissning.')])
lage('oppna-skidbackar','Öppna skidbackar just nu – flest öppna pister och liftar | Skidplaner.se','Se vilka skidorter som har flest öppna pister och liftar just nu, med andel öppet, snödjup och väder. Uppdateras varje timme.','Öppna skidbackar just nu','Skidorterna med flest öppna pister och liftar, sorterade efter vad de själva rapporterar.','pist','alla',[
 ('Vad betyder statusen?','Hela skidområdet öppet betyder att alla pister är öppna. Bra tillgång är minst 60 procent, begränsad skidåkning minst 25 procent och få pister öppna mindre än så. Statusen räknas ut från ortens egen rapport.'),
 ('Svenska skidorter','Uppgifterna hämtas från orternas egna webbplatser några gånger om dagen, och varje ort länkar till sin källa. I Sälen har Lindvallen, Högfjället, Tandådalen och Hundfjället egna siffror. För Åre och Vemdalen visas en gemensam siffra för hela området.'),
 ('Kontrollera innan du åker','Vind, kyla och preparering kan stänga pister och liftar med kort varsel.')])
lage('mest-sno','Mest snö just nu och i prognosen – skidorter i Sverige och Norge | Skidplaner.se','Här väntas mest snö de närmaste tre dagarna bland svenska och norska skidorter. Sortera också efter snödjup i pisten och uppmätt natursnö.','Här väntas mest snö','Skidorterna med mest snö i prognosen de närmaste tre dagarna.','prog','alla',[
 ('Byt sortering för snön som redan ligger','Välj djupast snö i pisten för orternas egna rapporter, eller mest natursnö för SMHI:s mätstationer i Sverige.'),
 ('Snödjup i Sälen','Skidområdena i Sälen har egna sidor med snödjup i pisten och i terrängen: <a href="#lindvallen">Lindvallen</a>, <a href="#hogfjallet">Högfjället</a>, <a href="#tandadalen">Tandådalen</a>, <a href="#hundfjallet">Hundfjället</a> och <a href="#klappen">Kläppen</a>. För Stöten och Åre visas väder, prognos och snödjup vid närmaste mätstation.'),
 ('Så räknas snön','Nederbörden i prognosen räknas som snö när vädret är snöfall eller temperaturen är högst en halv plusgrad. En millimeter blir ungefär en centimeter snö.')])
# listor ur databasen, färdiga i sidan
nf=lambda v:f'{v:,}'.replace(',','\u00a0')
def lista(mapp,T,D,h,ing,rader,rad,txt):
    li=''.join(f'<li><a href="#{r["id"]}">{r["n"]}</a><span>{rad(r)}</span><span class="mu sm">{r["k"] if r["k"]==r["l"] else r["k"]+", "+r["l"]}, {"Norge" if r["land"]=="no" else "Sverige"}</span></li>' for r in rader)
    sida(mapp,T,D,'topp','',[('<div id="v-topp">',f'<div id="v-topp"><div class="tb"><img src="img/sverige-2.jpg" alt="" style="object-position:60% 40%"><div class="w"><h1>{h}</h1><p>{ing}</p></div><p class="fo">Foto av Skidplaner.se</p></div><section><div class="w pw"><ol class="tl0">{li}</ol>'+''.join(f'<h2>{a}</h2><p>{b}</p>' for a,b in txt)+'<p><a class="b p" href="#planera">Sätt ihop min skidresa</a></p></div></section>')],
      {'@type':'ItemList','name':h,'itemListElement':[{'@type':'ListItem','position':i+1,'name':r['n'],'url':BAS+'#'+r['id']} for i,r in enumerate(rader)]})
P=sorted([r for r in R if r.get('d')],key=lambda r:(r['d'],-(r['fh'] or 0)))
bk=lambda r:f'{r["ba"]} backar' if r['ba']!=1 else '1 backe'
lista('billigaste-skidorterna','Billigaste skidorterna vintern 2026/27 – pris på liftkort | Skidplaner.se','Skidorterna i Sverige och Norge med lägst pris på liftkort vintern 2026/27, med fallhöjd och antal backar så att du ser vad du får för pengarna.','Billigaste skidorterna 2026/27',f'Lägst pris på dagskort för en vuxen, bland de {len(P)} orter där vi har prisuppgift.',P[:20],lambda r:f'<b>Liftkort från {r["d"]} kr</b>, {nf(r["fh"]) if r["fh"] else "okänd"} m fallhöjd, {bk(r)}',[('Så är priserna jämförda','Svenska priser gäller en vuxen i vecka 8. Norska är omräknade från norska kronor med en kurs på ungefär 1,07. Köper du flera dagar eller i förväg blir det ofta billigare per dag. Kontrollera alltid priset hos orten.'),('Räkna på hela resan','Liftkortet är bara en del. Boende och bilresa kostar ofta mer. I <a href="#resa">Min resa</a> räknar du ihop allt.')])
H=sorted([r for r in R if r['fh']],key=lambda r:-r['fh'])
lista('storst-fallhojd','Störst fallhöjd – skidorter i Sverige och Norge | Skidplaner.se','De 20 skidorterna i Sverige och Norge med störst fallhöjd från topp till dal, med topphöjd och antal backar.','Skidorterna med störst fallhöjd','De 20 orterna med mest höjdskillnad mellan toppen och dalen.',H[:20],lambda r:f'<b>{nf(r["fh"])} m fallhöjd</b>, {"topp på "+nf(r["to"])+" m, " if r["to"] else ""}{bk(r)}',[('Vad fallhöjden säger','Den visar hur långt ned du kan åka från högsta till lägsta punkt. Ibland krävs flera liftar för att utnyttja hela höjden, och alla pister går inte från toppen.')])
B=sorted([r for r in R if 'barn' in r['t']],key=lambda r:(r['land']!='se',-(r['ba'] or 0)))
sista=B[:30]
lista('skidorter-for-barn','Skidorter för barnfamiljer i Sverige och Norge | Skidplaner.se','Skidorter i Sverige och Norge som brukar passa barnfamiljer, med antal backar, fallhöjd och pris på liftkort.','Skidorter för barnfamiljer','Orter som är utpekade som familjevänliga i vår databas. Svenska först, sedan norska, med flest backar överst.',sista,lambda r:f'<b>{bk(r)}</b>, {nf(r["fh"]) if r["fh"] else "okänd"} m fallhöjd'+(f', liftkort från {r["d"]} kr' if r.get('d') else ''),[('Tänk på det här med barn','Kontrollera barnområde, skidskola och om små barn åker gratis hos orten. Bo gärna nära backen, det gör pauserna enklare.')])
# reseguiden: färdig text i sidorna
G=json.loads(subprocess.check_output(['node','orter.mjs','guider']))
tom='<div id="v-%s"><section><div class="w" id="%s">'
sida('guide','Reseguide för skidresan i Sverige och Norge | Skidplaner.se','Reseguider för skidresan: boka rätt, försäkring, tåg och bil till fjällen, liftkort och budget, offpist och laviner, skidresa med barn och säkerhet i backen.','guider',byt=[('<div class="w" id="gdo">','<div class="w" id="gdo">'+G['o'])])
for g in G['g']:
    sida('guide/'+g['slug'],(g.get('t') or g['n'])+' | Skidplaner.se',g['i'],'guide',f' data-guide="{g["id"]}"',[('<div id="gda">','<div id="gda">'+g['h'])],{'@type':'Article','headline':g['n'],'description':g['i'],'image':BAS+g['b'],'dateModified':'2026-12-30' if g['id']=='bokning' else '2026-12-27','inLanguage':'sv','author':{'@type':'Organization','name':'Skidplaner.se'},'mainEntityOfPage':BAS+'guide/'+g['slug']+'/'})
# en sida per skidort. Text och bild kommer från bygg_orter.py
import html as H_
KAM=dict(re.findall(r"^'([^']+)':'([^']+)'",open('kamera.js',encoding='utf8').read(),re.M));TIPS=json.loads(re.search(r'const TIPS=(.*);\s*$',open('tips.js',encoding='utf8').read(),re.S).group(1));KIK=re.search(r"const KIK='(.*?)';",open('lage.js',encoding='utf8').read()).group(1);O=json.load(open('ort/data.json',encoding='utf8'));SALEN=[('lindvallen','Lindvallen'),('hogfjallet','Högfjället'),('tandadalen','Tandådalen'),('hundfjallet','Hundfjället')]
def tipsdel(o):
    e=H_.escape;t=TIPS[o['id']];n=e(o['n'].split(',')[0]);L=lambda a:'<ul>'+''.join(f'<li><b>{e(x[-2])}</b>: {e(x[-1])}</li>' for x in a)+'</ul>'
    return f'<h2>Missa inte i {n}</h2>'+L(t['miss'])+f'<h2>Restauranger i {n}</h2><h3>På berget</h3>'+L(t['berg'])+'<h3>Middag och fika</h3>'+L(t['kvall'])+f'<h3>Afterski</h3><p>{e(t["after"])}</p><h2>Lokala tips</h2><ul>'+''.join(f'<li>{e(x)}</li>' for x in t['tips'])+'</ul>'
for o in O:
    e=H_.escape;d=o['kort'] if len(o['kort'])<=155 else o['kort'][:150].rsplit(' ',1)[0]+' …'
    fakta=''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a,b in o['fakta'])
    inn=f'<div id="v-ort"><section><div class="w pw"><h1>{e(o["n"])}</h1><p class="mu">{e(o["plats"])}</p>'+''.join(f'<p>{e(x)}</p>' for x in o['text'])+(('<h2>Skidområdena i Sälen</h2><p>'+', '.join(f'<a href="ort/{i}/">{n}</a>' for i,n in SALEN if i!=o['id'])+' hör ihop med '+e(o['n'])+' och har egna sidor med öppna backar, snödjup och väder.</p>') if o['id'] in dict(SALEN) else '')+f'<dl>{fakta}</dl>'+(tipsdel(o) if o['id'] in TIPS else '')+(f'<p><a href="{KAM[o["id"]]}" target="_blank" rel="noopener">{KIK}Se webbkamerorna på ortens egen sida</a></p>' if o['id'] in KAM else '')+f'<p><a href="#lage">Se skidförhållanden</a>, <a href="#guider">läs reseguiden</a> eller <a href="#gang">låt gänget rösta</a>.</p></div></section></div>'
    sida('ort/'+o['id'],e(o['n'].split(',')[0]+' – skidåkning, väder och snöläge | Skidplaner.se'),e(d),'hitta',f' data-ort="{o["id"]}"',[('<div id="v-start" hidden>',inn+'<div id="v-start" hidden>')],{'@type':'SkiResort','name':o['n'],'description':o['kort'],'url':BAS+'ort/'+o['id']+'/','image':BAS+'ort/bild/'+o['id']+'.jpg','geo':{'@type':'GeoCoordinates','latitude':o['lat'],'longitude':o['lon']},'address':{'@type':'PostalAddress','addressLocality':o['k'],'addressRegion':o['l'],'addressCountry':'NO' if o['land']=='no' else 'SE'}},'ort/bild/'+o['id']+'.jpg',not o['u'],False)
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{BAS}{u}</loc></url>' for u in sidor)+'</urlset>\n')
print(len(sidor),'sidor',len(P),'med pris',len(B),'för barn')
