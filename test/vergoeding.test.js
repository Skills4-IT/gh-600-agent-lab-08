import { test } from 'node:test';
import assert from 'node:assert/strict';
import { berekenVergoeding, vergoedeKilometers, parseBedrag, VergoedingFout } from '../src/vergoeding/bereken.js';

test('maaltijd onder het maximum wordt volledig vergoed', () => {
  const { uitTeKeren } = berekenVergoeding({ categorie: 'maaltijd', bedrag: 18.5 });
  assert.equal(uitTeKeren, 18.5);
});

test('nul kilometer geeft geen vergoeding', () => {
  assert.equal(vergoedeKilometers(0), 0);
});

for (const [kilometers, vergoed, bedrag] of [
  [1, 1, 0.23],
  [10, 10, 2.30],
  [149, 149, 34.27],
  [150, 150, 34.50],
  [151, 150, 34.50],
]) {
  test(`${kilometers} kilometer wordt correct vergoed`, () => {
    const resultaat = berekenVergoeding({ categorie: 'kilometers', kilometers });
    assert.equal(resultaat.uitTeKeren, bedrag);
    assert.equal(resultaat.opbouw.vergoedeKilometers, vergoed);
    assert.equal(vergoedeKilometers(kilometers), vergoed);
  });
}

test('maximaal 150 kilometer per declaratie', () => {
  assert.equal(vergoedeKilometers(200), 150);
});

test('bedrag met een komma wordt goed gelezen', () => {
  assert.equal(parseBedrag('12,50'), 12.5);
});

test('euroteken en spaties worden genegeerd', () => {
  assert.equal(parseBedrag(' € 7,95'), 7.95);
});

test('maaltijd boven het maximum wordt afgetopt, ov niet', () => {
  const maaltijd = berekenVergoeding({ categorie: 'maaltijd', bedrag: 45 });
  assert.equal(maaltijd.uitTeKeren, 30);
  assert.equal(maaltijd.opbouw.afgetopt, true);
  assert.equal(berekenVergoeding({ categorie: 'ov', bedrag: 45 }).uitTeKeren, 45);
});

test('vergoeding van precies 250 euro wordt goedgekeurd door de teamleider', () => {
  const resultaat = berekenVergoeding({ categorie: 'ov', bedrag: 250 });
  assert.equal(resultaat.uitTeKeren, 250);
  assert.equal(resultaat.opbouw.goedkeuring, 'teamleider');
});

test('vergoeding boven 250 euro wordt goedgekeurd door de manager', () => {
  const resultaat = berekenVergoeding({ categorie: 'ov', bedrag: 250.01 });
  assert.equal(resultaat.uitTeKeren, 250.01);
  assert.equal(resultaat.opbouw.goedkeuring, 'manager');
});

test('goedkeuring van hoteldeclaratie volgt het afgetopte bedrag', () => {
  const resultaat = berekenVergoeding({ categorie: 'hotel', bedrag: 300 });
  assert.equal(resultaat.uitTeKeren, 250);
  assert.equal(resultaat.opbouw.goedkeuring, 'teamleider');
});

test('opleiding van 1000 euro wordt goedgekeurd door de manager', () => {
  const resultaat = berekenVergoeding({ categorie: 'opleiding', bedrag: 1000 });
  assert.equal(resultaat.uitTeKeren, 1000);
  assert.equal(resultaat.opbouw.goedkeuring, 'manager');
});

test('kilometerdeclaratie wordt goedgekeurd door de teamleider', () => {
  const resultaat = berekenVergoeding({ categorie: 'kilometers', kilometers: 200 });
  assert.equal(resultaat.uitTeKeren, 34.5);
  assert.equal(resultaat.opbouw.goedkeuring, 'teamleider');
});

test('onbekende categorie wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'cadeau', bedrag: 20 }), VergoedingFout);
});

test('bedrag van nul wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'hotel', bedrag: '0,00' }), VergoedingFout);
});
