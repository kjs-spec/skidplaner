# Automatisk insamling

Körs av GitHub Actions (`.github/workflows/insamling.yml`) en gång i timmen. Resultatet läggs på grenen `data`, och webbplatsen läser det därifrån. Grenen `main` påverkas inte.

| Källa | Ger | Villkor |
|---|---|---|
| MET Norway | väder nu och prognos, alla orter | CC BY 4.0. Egen User-Agent, `Expires` och `If-Modified-Since` följs, stopp vid 403 och 429 |
| SMHI | uppmätt snödjup vid närmaste station, Sverige | CC BY 4.0. Hämtas högst var femte timme |
| Fnugg.no | öppna pister, liftar och snödjup, 20 norska orter | öppet API, källan ska anges, tjänsten får inte vara en kopia av fnugg.no |
| Orternas egna webbplatser | öppna pister, liftar och ibland snödjup, 17 svenska orter | öppna sidor, robots.txt kontrolleras vid varje hämtning, högst var tredje timme kl. 6–22, källa och länk visas vid varje ort. Vid nej från sidan pausas hämtningen ett dygn |

Snörapporten.se används inte. Innehållet får inte kopieras utan tillstånd av SLAO.

## Filer på grenen data

- `lage.json`: senaste värdena per ort. `status` (pister och liftar), `sno` (ortens snörapport), `station` (SMHI), `vader` (nu) och `prognos` hålls isär. Varje del har `source`, `source_timestamp`, `last_updated` där det finns, och `data_quality` för observationer. Saknade värden är `null` eller utelämnade.
- `detalj.json`: prognos dag för dag, liftlista och serier till diagram.
- `historik.json`: en rad per dag och ort: datum, öppna pister, öppna liftar, snödjup i pisten, natursnö, nysnö.
- `logg.json`: när varje källa senast fungerade, och de senaste felen.

Misslyckas en källa ligger förra värdet kvar med sin egen tid. Har källan varit nere i mer än sex timmar misslyckas körningen, och då mejlar GitHub.

## Lägg till en ort hos en källa som finns

Lägg till en rad i `kallor.json`: `"ortens-id": {"typ": "fnugg", "id": 4}`. Ortens id är det som står efter `#` i adressen.

## Lägg till en ny källa

1. Kontrollera villkor och `robots.txt`. Använd bara källor som tillåter det.
2. Skapa `leverantorer/namn.mjs` med `info` (namn, url, licens) och `hamta(ids, {get, raw, logg, vanta})`. Den ska returnera `{id: {status, sno, liftar}}` med samma fält som `fnugg.mjs`. Använd `null` för det som saknas.
3. Lägg till modulen i `LEV` i `hamta.mjs` och peka på den i `kallor.json`.
4. Lägg till ett test i `test.mjs`.

## Rätta en uppgift för hand

Skriv i `manuell.json`, exempel finns i filen. Datum och källa krävs. Ändringen loggas och märks som manuell på sidan.

## Orternas egna sidor

Sidorna finns i `leverantorer/egen.mjs`, kopplingen till orterna i `kallor.json`. Vill en ort inte vara med: ta bort ortens rad i `kallor.json`. Stöten har robotskydd och Orsa Grönklitt stänger ute hämtning i robots.txt, så de två hämtas inte utan ortens ja.

Genomgången gjordes 27 december 2026. Byggs en sida om hittas inte siffrorna, då loggas ett fel och det gamla värdet åldras ut.
