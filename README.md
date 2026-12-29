# Skidplaner.se

Webbapp med 241 alpina skidanläggningar i Sverige och de 20 största skidorterna i Norge: fakta, karta, priser, jämförelse, matchning, reseplanerare och aktuella skidförhållanden.

- `data.js` och `norge.js`: alla fasta uppgifter om orterna. Ändra priser, datum och texter här.
- `bokning.js`: bokningslänkar, UTM-märkning och affiliate.
- `lage.js`: skidförhållanden, väder och datakvalitet.
- `gang.js`: omröstningen "Vart ska vi åka?". Databasen ligger i Supabase och skapas av `databas/uppsattning.sql`.
- `guider.js`: reseguiden. Kör `bygg.py` efter ändring.
- `plan.js`: "Sätt ihop min skidresa" och matchningen.
- `app.js`: övriga funktioner. `index.html`: sida och utseende.
- `bygg_orter.py`: skapar delningsbilder och text till en sida per ort (`ort/`). Kör den och sedan `bygg.py` när uppgifter om orterna ändras (kräver playwright).
- `bygg.py`: skapar undersidorna för sökmotorer och `sitemap.xml`. Kör `python3 bygg.py` efter ändringar i `index.html`, `data.js` eller `norge.js` (kräver node).
- `insamling/`: automatisk insamling, se `insamling/README.md`.

## Källor och licenser

- Anläggningslistan är bearbetad från svenska Wikipedia, "Lista över alpina skidanläggningar i Sverige", CC BY-SA 4.0. Den bearbetade listan delas under samma licens.
- Karta © OpenStreetMap, ODbL. Pistlager från OpenSnowMap.
- Väder från MET Norway, CC BY 4.0. Uppmätt snödjup från SMHI, CC BY 4.0. Öppna pister och liftar i Norge från Fnugg.no och i Sverige från orternas egna webbplatser, med källa och länk vid varje ort.
- Foton: upphov och licens står i `data.js`, `norge.js` och på sidan.

Kartlägen är ungefärliga. Kontrollera alltid öppettider hos anläggningen.

## Innan sidan börjar tjäna pengar

1. Fyll i `AGARE` i `bokning.js` (namn, organisationsnummer, adress, e-post). Raden visas då på alla sidor och under Integritet.
2. Flytta sidan från gratis GitHub Pages till en värd som tillåter företag. Alla filer är statiska, så det räcker att peka om domänen.
3. Lägg in avtalen i `AFFILIATE` i `bokning.js`. Länkarna märks "Annons" och texten om hur sidan finansieras byts av sig själv.
4. Byt karttjänst om trafiken växer. OpenStreetMaps egen server ger ingen garanti för företag.
5. Alla foton är antingen egna eller får användas kommersiellt. Lägg aldrig in bilder med NC eller ND i licensen.
