#!/usr/bin/env python3
"""Skapar satt-ihop-min-skidresa/index.html och sitemap.xml ur index.html. Kör efter varje ändring i index.html.
Byt BAS när domänen skidplaner.se är kopplad (och canonical i index.html)."""
import re,os,json
BAS='https://kjs-spec.github.io/skidplaner/'
t=open('index.html',encoding='utf8').read()
def r(a,b):
    global t
    assert t.count(a)==1,a;t=t.replace(a,b)
T='Hitta din perfekta skidresa – jämför skidorter i Sverige och Norge | Skidplaner.se'
D='Svara på några frågor om restid, budget, fallhöjd och nivå, så får du skidorterna i Sverige och Norge som passar dig bäst, med matchning i procent.'
t=re.sub(r'<title>.*?</title>','<base href="../"><title>'+T+'</title>',t,count=1)
t=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="'+D+'"><meta property="og:title" content="'+T+'"><meta property="og:description" content="'+D+'"><meta property="og:type" content="website"><meta property="og:image" content="'+BAS+'img/sverige-2.jpg">',t,count=1)
r('<link rel="canonical" href="'+BAS+'">','<link rel="canonical" href="'+BAS+'satt-ihop-min-skidresa/">')
fr=re.findall(r'<h3>([^<]*\?)</h3><p>(.*?)</p>',t[t.index('id="v-planera"'):t.index('id="v-resultat"')])
r('</head>','<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org','@type':'FAQPage','mainEntity':[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in fr]},ensure_ascii=False)+'</script></head>')
r('<body>','<body data-vy="planera" class="pl0">');r('<div id="v-start">','<div id="v-start" hidden>');r('<div id="v-planera" hidden>','<div id="v-planera">')
os.makedirs('satt-ihop-min-skidresa',exist_ok=True);open('satt-ihop-min-skidresa/index.html','w',encoding='utf8').write(t)
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{BAS}{u}</loc></url>' for u in('','satt-ihop-min-skidresa/'))+'</urlset>\n')
