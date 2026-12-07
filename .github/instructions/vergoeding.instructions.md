---
applyTo: "src/vergoeding/**,test/vergoeding.test.js"
---

# Vergoedingsberekening

- Volgorde: eerst het bedrag inlezen (parseBedrag), dan het maximum per categorie, daarna pas regels die op het uit te keren bedrag gelden.
- Afronden gebeurt één keer, aan het eind, op hele centen (rondAf).
- Elke nieuwe regel krijgt tests op de grenswaarden (€ 250,00 en € 250,01, of 149, 150 en 151 km).
- opbouw in het resultaat laat elke stap zien. Voeg nieuwe stappen daar ook aan toe.