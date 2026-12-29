#!/usr/bin/env python3
"""Skapar ort/data.json och delningsbilderna ort/bild/<id>.jpg (1200x630). Behövs bara när uppgifter om orterna ändras. Kräver playwright.
Kör sedan bygg.py. Bilderna är sidans egna tecknade berg eller egna foton, så de får användas fritt."""
import http.server,threading,functools,json,os,sys
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='.');http.server.SimpleHTTPRequestHandler.log_message=lambda*a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8199),H);threading.Thread(target=s.serve_forever,daemon=True).start()
EGNA={'branas':('img/branas-1.jpg','38% 50%'),'isaberg':('img/isaberg-1.jpg','50% 58%'),'skibikehike-ulricehamn':('img/ulricehamn-1.jpg','50% 30%'),'trysil':('img/trysil-1.jpg','50% 45%'),'stoten':('img/stoten-1.jpg','50% 45%'),'hemsedal':('img/hemsedal-1.jpg','50% 55%')}
JS='''()=>R.map(r=>({id:r.id,n:r.n,k:r.k,l:r.l,lat:r.lat,lon:r.lon,u:!!r.u,land:LD,plats:(r.k==r.n||r.k==r.l?r.l:r.k+', '+r.l)+', '+LN,
 text:[r.x,ME[r.n],om(r)].filter(Boolean),kort:r.x||`${r.n.split(',')[0]} i ${r.l}${r.ba?`, ${r.ba==1?'en backe':r.ba+' backar'}`:''}${r.fh?` och ${r.fh} meters fallhöjd`:''}. Se väder, snö, pistkarta, boende och restid.`,
 fakta:[['Fallhöjd',r.fh&&nf(r.fh)+' m'],['Topp',r.to&&nf(r.to)+' m över havet'],['Backar',r.ba],['Liftar',r.li],['Säsong',r.p],['Liftkort från',r.d&&kr(r.d)]].filter(x=>x[1]).map(x=>[x[0],String(x[1])]),
 rad:[r.fh&&nf(r.fh)+' m fallhöjd',r.ba&&(r.ba==1?'1 backe':r.ba+' backar'),r.li&&(r.li==1?'1 lift':r.li+' liftar')].filter(Boolean),svg:prof(r,1)}))'''
os.makedirs('ort/bild',exist_ok=True);bara=set(sys.argv[1:])
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport=dict(width=1200,height=630));g.route(lambda u:'127.0.0.1' not in u,lambda r:r.abort());O=[]
    for l in('se','no'):g.goto(f'http://127.0.0.1:8199/?land={l}#hitta');g.wait_for_timeout(500);O+=g.evaluate(JS)
    g.goto('http://127.0.0.1:8199/README.md')
    for o in O:
        if not bara or o['id'] in bara:
            e=EGNA.get(o['id']);bild=f'<img class="b" src="http://127.0.0.1:8199/{e[0]}" style="object-position:{e[1]}">' if e else o['svg']
            g.set_content('''<style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;font-family:Overpass,sans-serif}svg,.b{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.s{position:absolute;inset:0;background:linear-gradient(#0b2a4412 25%,#0b2a44d9)}.t{position:absolute;left:64px;right:64px;bottom:54px;color:#fff}h1{font:800 104px/1.02 Montserrat;letter-spacing:-.035em;margin:0;text-wrap:balance}h1.l{font-size:76px}p{font-size:36px;font-weight:600;margin:16px 0 0}.g{position:absolute;left:0;top:0;background:#fff;padding:22px 34px 18px 64px;border-radius:0 0 28px 0}.g img{display:block;width:300px}</style>'''+bild+f'<div class="s"></div><div class="g"><img src="http://127.0.0.1:8199/img/logga.png"></div><div class="t"><h1 class="{"l" if len(o["n"])>17 else ""}">{o["n"]}</h1><p>{", ".join(o["rad"]) or o["plats"]}</p></div>')
            g.evaluate("Promise.all([...document.images].map(i=>i.decode()))");g.screenshot(path=f'ort/bild/{o["id"]}.jpg',type='jpeg',quality=80)
        o.pop('svg');o.pop('rad')
json.dump(O,open('ort/data.json','w',encoding='utf8'),ensure_ascii=False,indent=0);print(len(O),'orter')
