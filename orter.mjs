/* skriver ut orterna som JSON åt bygg.py, ur samma databas som webbplatsen */
import{orter}from'./insamling/hamta.mjs';process.stdout.write(orter());
