// Start: node test.js
const assert = require("assert"), L = require("./logik.js");

assert.equal(L.num("82,5"), 82.5); assert.equal(L.num(""), null); assert.equal(L.num("abc"), null); assert.equal(L.num("-3"), null); assert.equal(L.num("0"), 0);
assert.equal(L.tagKey(new Date(2026, 0, 5, 0, 30)), "2026-01-05");
assert.deepEqual(L.summe([{ g: 200, kcal: 100, p: 10, c: 5, f: 2 }, { g: 50, kcal: 400, p: 0, c: 100, f: 0 }]), { kcal: 400, p: 20, c: 60, f: 4 });

// Mifflin-St Jeor: 80 kg, 180 cm, 30 Jahre, männlich = 1780 Grundumsatz
const pr = { sex: "m", geb: 1996, cm: 180, kg: 80, akt: 1.5 };
assert.equal(L.ziel({ ...pr, richtung: "halten" }, 2026).kcal, 2670);
assert.equal(L.ziel({ ...pr, richtung: "ab" }, 2026).kcal, 2140);
assert.equal(L.ziel({ ...pr, akt: 1.2, richtung: "ab" }, 2026).kcal, 1780); // nie unter Grundumsatz
assert.equal(L.ziel({ ...pr, richtung: "auf" }, 2026).kcal, 2920);
const jung = L.ziel({ ...pr, geb: 2010, richtung: "ab" }, 2026);
assert.ok(jung.gesperrt); assert.equal(jung.kcal, L.ziel({ ...pr, geb: 2010, richtung: "halten" }, 2026).kcal);
assert.ok(L.ziel({ ...pr, kg: 55, richtung: "ab" }, 2026).gesperrt); // Untergewicht

const ki = L.kiAntwort('```json\n{"zutaten":[{"name":"Reis","g":180,"g_min":150,"g_max":220,"kcal":130,"p":2.7,"c":28,"f":0.3},{"name":"Öl","g":"10","p":0,"c":0,"f":100},{"name":"","g":5},{"name":"Falsch","g":100,"kcal":5000,"p":1,"c":1,"f":1}],"fragen":["Öl?"]}\n```');
assert.equal(ki.zutaten.length, 3);
assert.deepEqual([ki.zutaten[0].min, ki.zutaten[0].max, ki.zutaten[0].unsicher], [150, 220, false]);
assert.equal(ki.zutaten[1].kcal, 900); assert.equal(ki.zutaten[1].max, 10);
assert.equal(ki.zutaten[2].kcal, 900); assert.ok(ki.zutaten[2].unsicher);
assert.equal(L.kiAntwort("kein JSON"), null); assert.equal(L.kiAntwort('{"a":1}'), null); assert.equal(L.kiAntwort("{kaputt}"), null);

const prod = L.produkt({ product_name: "Quark", brands: ["xx:penny"], nutriments: { "energy-kj_100g": 281, "proteins_100g": 12 } });
assert.deepEqual(prod, { name: "Quark", g: 100, kcal: 67, p: 12, c: null, f: null });

assert.equal(L.kraft({ kg: 100, wdh: 1 }), 100); assert.equal(L.kraft({ kg: 90, wdh: 10 }), 120); assert.equal(L.kraft({ kg: 0, wdh: 12 }), 12);
const tr = [{ start: 2, ueb: [{ name: "Dips", saetze: [{ kg: 10, wdh: 5 }, { kg: 0, wdh: 20 }] }] }, { start: 1, ueb: [{ name: "Dips", saetze: [{ kg: 0, wdh: 15 }] }] }];
assert.deepEqual(L.verlauf(tr, "Dips").map(v => v.x), [2]); // 20 Wdh ohne Gewicht dürfen nicht als 20 kg zählen
assert.deepEqual(L.letzte(tr, "Dips")[0], { kg: 10, wdh: 5 }); assert.deepEqual(L.letzte(tr, "Neu"), []);

assert.throws(() => L.sicherung({ app: "plattenkiste" })); assert.throws(() => L.sicherung({ app: "eisenkiste", daten: { essen: [{ tag: "<b>" }] } }));
assert.equal(L.sicherung({ app: "eisenkiste", daten: { essen: [{ tag: "2026-01-01", name: "A", g: "x" }] } }).essen[0].g, 0);
// Plan übernimmt geschaffte Sätze, lässt ausgelassene stehen und wächst mit zusätzlichen Sätzen.
const lern = L.planLernen({ name: "Push", ueb: [{ name: "Dips", pause: 60, saetze: [{ kg: 0, wdh: 8 }, { kg: 0, wdh: 8 }] }, { name: "X", saetze: [{ kg: 5, wdh: 5 }] }] },
  { ueb: [{ name: "Dips", saetze: [{ kg: "2,5", wdh: "9", fertig: true }, { kg: "9", wdh: "9" }, { kg: "", wdh: 7, fertig: true }] }] });
assert.deepEqual(lern.ueb[0], { name: "Dips", pause: 60, saetze: [{ kg: 2.5, wdh: 9 }, { kg: 0, wdh: 8 }, { kg: 0, wdh: 7 }] }); assert.deepEqual(lern.ueb[1].saetze, [{ kg: 5, wdh: 5 }]);
assert.equal(L.wochentag(new Date(2026, 11, 28)), 0); assert.equal(L.wochentag(new Date(2027, 0, 3)), 6); assert.equal(L.uhr(95), "1:35");
assert.deepEqual(L.verlauf([{ start: 1, ueb: [{ name: "Plank", einheit: "sek", saetze: [{ kg: 10, wdh: 60 }, { kg: 0, wdh: 90 }] }] }], "Plank").map(v => v.y), [90]);
const ein = L.sicherung({ app: "eisenkiste", daten: { einst: { pause: "x", ton: false }, woche: ["a"] } });
assert.equal(ein.einst.pause, 90); assert.equal(ein.einst.ton, false); assert.deepEqual(ein.woche, ["a", null, null, null, null, null, null]);

// Mahlzeiten, Gewichtstrend und gemessener Verbrauch
assert.deepEqual(["07:10", "12:30", "19:00", "23:30", "16:00", "02:00"].map(L.mahlzeit), [0, 1, 2, 3, 3, 3]);
const tagV = n => L.tagKey(new Date(2026, 5, 1 + n)), wieg = Array.from({ length: 28 }, (_, i) => ({ tag: tagV(i), kg: 80 - i * 0.05 }));
assert.ok(Math.abs(L.trend([{ tag: "2026-06-02", kg: 81 }, { tag: "2026-06-01", kg: 80 }])[1].trend - 80.1) < 1e-9);
assert.ok(Math.abs(L.tempo(wieg, tagV(27)) + 0.05) < 1e-9); assert.equal(L.tempo(wieg.slice(0, 5), tagV(5)), null);
const mampf = Array.from({ length: 27 }, (_, i) => ({ tag: tagV(i), g: 100, kcal: i === 3 ? 300 : 2200 })); // ein fast leerer Tag zählt nicht mit
assert.deepEqual(L.verbrauch(mampf, wieg, tagV(27)), { tage: 26, wiegen: 28, kcal: 2590 }); // 2200 + 0,05 kg x 7700 = 2585
assert.equal(L.verbrauch(mampf.slice(0, 10), wieg, tagV(27)).kcal, null); assert.equal(L.verbrauch([], [], tagV(27)).kcal, null);
assert.equal(L.ziel({ ...pr, richtung: "halten" }, 2026, 2400).kcal, 2400); assert.equal(L.ziel({ ...pr, richtung: "halten" }, 2026, 1200).kcal, 1960);
// Steigern, Aufwärmen, Scheiben
const s3 = (kg, ...w) => w.map(wdh => ({ kg, wdh }));
assert.deepEqual(L.steigern([{ kg: 20, wdh: 8, auf: true }, ...s3(60, 10, 11, 10)], 10, 2.5), { schwerer: true, saetze: s3(62.5, 8, 8, 8) });
assert.deepEqual(L.steigern(s3(60, 10, 9, 8), 10, 2.5).saetze, s3(60, 10, 10, 9)); assert.deepEqual(L.steigern(s3(0, 12), 10, 2.5).saetze, s3(0, 13));
assert.equal(L.steigern([...s3(60, 10), ...s3(50, 10)], 10, 2.5), null); assert.equal(L.steigern([], 10, 2.5), null);
assert.deepEqual(L.aufwaermen(100, 2.5).map(s => s.kg), [50, 70, 85]); assert.deepEqual(L.aufwaermen(5, 2.5).map(s => s.kg), [2.5]); assert.deepEqual(L.aufwaermen(0, 2.5), []);
assert.deepEqual(L.scheiben(102.5, 20), { je: [25, 15, 1.25], rest: 0 }); assert.deepEqual(L.scheiben(61, 20), { je: [20], rest: 1 }); assert.ok(L.scheiben(10, 20).rest < 0);
// Aufwärmsätze: kein Rekord, Plan lernt sie getrennt
assert.deepEqual(L.verlauf([{ start: 1, ueb: [{ name: "A", saetze: [{ kg: 200, wdh: 1, auf: true }, { kg: 50, wdh: 1 }] }] }], "A").map(v => v.y), [50]);
assert.deepEqual(L.planLernen({ ueb: [{ name: "A", saetze: s3(50, 8, 8) }] }, { ueb: [{ name: "A", saetze: [{ kg: 30, wdh: 5, auf: true, fertig: true }, { kg: 55, wdh: 8, fertig: true }, { kg: 55, wdh: 8 }] }] }).ueb[0].saetze, [{ kg: 30, wdh: 5, auf: true }, { kg: 55, wdh: 8 }, { kg: 50, wdh: 8 }]);
assert.deepEqual(L.muskelsaetze([{ ueb: [{ name: "A", saetze: [{}, {}, { auf: true }] }] }], () => ({ haupt: ["Brust", "Brust"], hilf: ["Trizeps", "Brust"] })), { Brust: 2, Trizeps: 1 });
const wo = (...t) => t.map(([m, d]) => ({ start: +new Date(2026, m, d, 18) }));
assert.equal(L.serie(wo([11, 16], [11, 23], [11, 29]), new Date(2026, 11, 30)), 3); assert.equal(L.serie(wo([11, 16], [11, 23]), new Date(2026, 11, 30)), 2); assert.equal(L.serie(wo([11, 9]), new Date(2026, 11, 30)), 0);
// Neue Felder überstehen eine Sicherung
const neuS = L.sicherung({ app: "eisenkiste", daten: { essen: [{ tag: "2026-01-01", mahl: 2 }, { tag: "2026-01-01", mahl: 9 }], wasser: { "2026-01-01": 500 }, notizen: { Dips: "Griff eng" }, plaene: [{ ueb: [{ name: "Dips", super: true, saetze: [{ kg: 1, wdh: 2, auf: true }] }] }] } });
assert.deepEqual([neuS.essen[0].mahl, "mahl" in neuS.essen[1], neuS.wasser["2026-01-01"], neuS.notizen.Dips, neuS.plaene[0].ueb[0].super, neuS.plaene[0].ueb[0].saetze[0].auf], [2, false, 500, "Griff eng", true, true]);
assert.throws(() => L.sicherung({ app: "eisenkiste", daten: { wasser: { "<b>": 1 } } }));

const U = require("./uebungen.js");
assert.ok(U.length > 300); assert.equal(new Set(U.map(u => u.name)).size, U.length); assert.ok(U.every(u => u.name && u.geraet && !u.name.includes("!")));
// Jede Übung hat Bild und Anleitung, und jede Bilddatei ist wirklich da.
const { ANLEITUNG } = require("./anleitung.js"), BILDER = require("./bilder.js"), { existsSync } = require("node:fs");
for (const u of U) { assert.ok(ANLEITUNG[u.name]?.schritte.length >= 2 && ANLEITUNG[u.name].hinweis, "Anleitung fehlt: " + u.name); assert.ok(BILDER[u.name] && existsSync(`${__dirname}/bilder/${BILDER[u.name][0]}.webp`), "Bild fehlt: " + u.name); }
for (const d of require("node:fs").readFileSync(__dirname + "/sw.js", "utf8").match(/"(vorn|hinten)[a-z-]*"/g)) assert.ok(existsSync(`${__dirname}/bilder/titel/${d.slice(1, -1)}.webp`), d);
console.log("Alle Tests bestanden");
