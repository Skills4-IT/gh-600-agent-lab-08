# Doel
Declaraties krijgen `manager`-goedkeuring wanneer het uit te keren bedrag hoger is dan €250; anders blijft het goedkeuringsniveau `teamleider`.

# Analyse
`berekenVergoeding` verwerkt niet-kilometerdeclaraties door eerst het ingediende bedrag te parsen en vervolgens het maximum per categorie toe te passen. De berekening voor kilometers retourneert eerder. Beide paden moeten dus het goedkeuringsniveau bepalen aan de hand van hun uiteindelijke `uitTeKeren`-bedrag en dat niveau opnemen in `opbouw.goedkeuring`. De categoriegrenzen staan in `src/vergoeding/tarieven.js`; de bestaande unit tests staan in `test/vergoeding.test.js` en gebruiken `node:test` en `node:assert/strict`. De instructies voor vergoeding vragen tests op €250,00 en €250,01 en dat nieuwe berekeningsstappen in `opbouw` zichtbaar zijn.

# Stappen
1. Voeg in `src/vergoeding/tarieven.js` de constante `GOEDKEURING_DREMPEL` met waarde €250 toe.
2. Pas `src/vergoeding/bereken.js` aan zodat na het bepalen van het definitieve uit te keren bedrag het goedkeuringsniveau wordt vastgesteld (`manager` alleen bij een bedrag hoger dan de drempel; anders `teamleider`) en als `goedkeuring` aan `opbouw` wordt toegevoegd. Pas dit toe op zowel kilometer- als overige declaraties.
3. Voeg in `test/vergoeding.test.js` grenswaardetests toe voor €250,00 (`teamleider`) en €250,01 (`manager`), een hoteldeclaratie van €300 die na aftopping tot €250 `teamleider` krijgt, een opleidingsdeclaratie van €1.000 (`manager`) en een declaratie van 200 kilometer (`teamleider`). Controleer in die tests ook `opbouw.goedkeuring`.
4. Voer `npm run check` uit en controleer de wijzigingen op scope en correcte aftopping vóór goedkeuring.

# Tests
- Unit tests voor precies €250,00 en €250,01, bijvoorbeeld met een categorie zonder maximum.
- Unit test voor hotel €300: uit te keren bedrag €250 en goedkeuring `teamleider`, waarmee wordt gecontroleerd dat de drempel ná de categorieaftopping wordt toegepast.
- Unit test voor opleiding €1.000 met goedkeuring `manager`.
- Unit test voor 200 kilometer met goedkeuring `teamleider`.
- Voer de volledige bestaande controle uit met `npm run check` (lint en `node --test`).

# Buiten scope
Geen wijzigingen aan workflows, `package.json`, dependencies, declaratieverwerking buiten `src/vergoeding/` of andere goedkeuringsregels.

# Risico's en open vragen
- De kilometerberekening gebruikt een afzonderlijk return-pad; als dat pad wordt gemist, ontbreekt `opbouw.goedkeuring` voor kilometerdeclaraties.
- De regel is strikt “hoger dan €250”: precies €250 moet dus `teamleider` blijven.
