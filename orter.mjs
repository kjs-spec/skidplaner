/* skriver ut orterna som JSON åt bygg.py, ur samma databas som webbplatsen */
import{orter}from'./insamling/hamta.mjs';import fs from'node:fs';import vm from'node:vm';const l=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const G=process.argv[2]=='guider'?vm.runInNewContext(l('data.js')+l('norge.js')+l('guider.js')+';JSON.stringify({o:goversikt(),g:GUIDER.map(g=>({slug:g.slug,n:g.n,t:g.t,i:g.i,id:g.id,b:g.b[0],h:gartikel(g)}))})'):null;process.stdout.write(G||orter());
