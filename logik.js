// Reine Rechenlogik ohne Oberfläche, geprüft durch test.js (node test.js).
const L = {
  STANDARD: { name: "", design: "dunkel", farbe: "koralle", pause: 90, autopause: true, ton: true, vibration: true, wach: true, schritt: 2.5, saetze: 3, wdh: 10, planlernen: true, steigern: true, stange: 20, wasser: 2000, glas: 250 },

  // Zahl aus deutscher oder englischer Eingabe ("82,5"); ungültig oder negativ wird null.
  num(s) {
    const t = String(s ?? "").trim().replace(",", ".");
    if (!t) return null;
    const n = Number(t);
    return Number.isFinite(n) && n >= 0 ? n : null;
  },

  tagKey: (d = new Date()) => d.toLocaleDateString("sv-SE"), // JJJJ-MM-TT in Ortszeit

  // Einträge speichern Nährwerte pro 100 g plus Menge.
  portion: e => ({ kcal: e.kcal * e.g / 100, p: e.p * e.g / 100, c: e.c * e.g / 100, f: e.f * e.g / 100 }),
  summe(liste) {
    return liste.map(L.portion).reduce((a, x) => ({ kcal: a.kcal + x.kcal, p: a.p + x.p, c: a.c + x.c, f: a.f + x.f }), { kcal: 0, p: 0, c: 0, f: 0 });
  },

  // Welche Mahlzeit zur Uhrzeit passt: 0 Frühstück, 1 Mittag, 2 Abend, 3 Snack.
  mahlzeit(zeit) { const h = parseInt(zeit); return h >= 4 && h < 11 ? 0 : h >= 11 && h < 15 ? 1 : h >= 17 && h < 22 ? 2 : 3; },

  // Geglättetes Gewicht: jeder Tag zählt 10 %, nach Lücken entsprechend mehr. So verschwinden Wasserschwankungen.
  trend(gewicht) {
    let t, vor;
    return [...gewicht].sort((a, b) => a.tag.localeCompare(b.tag)).map(g => {
      const x = L.tagNr(g.tag);
      t = t === undefined ? g.kg : t + (g.kg - t) * (1 - 0.9 ** (x - vor)); vor = x;
      return { ...g, trend: t };
    });
  },
  tagNr: t => Math.round(Date.parse(t + "T00:00Z") / 864e5),

  // Kilo pro Tag aus den letzten 28 Tagen (Ausgleichsgerade); null, wenn weniger als 7 Tage abgedeckt sind.
  tempo(gewicht, heute = L.tagKey()) {
    const h = L.tagNr(heute), p = gewicht.map(g => ({ x: L.tagNr(g.tag), y: g.kg })).filter(g => g.x > h - 28 && g.x <= h);
    if (p.length < 3 || Math.max(...p.map(a => a.x)) - Math.min(...p.map(a => a.x)) < 7) return null;
    const mx = p.reduce((a, b) => a + b.x, 0) / p.length, my = p.reduce((a, b) => a + b.y, 0) / p.length;
    return p.reduce((a, b) => a + (b.x - mx) * (b.y - my), 0) / p.reduce((a, b) => a + (b.x - mx) ** 2, 0);
  },

  // Echter Verbrauch aus gegessenen Kalorien und Gewichtsverlauf (1 kg Körpergewicht entspricht rund 7700 kcal).
  // Kaum ausgefüllte Tage zählen nicht, sonst käme zu wenig heraus. kcal ist null, solange die Daten nicht reichen.
  verbrauch(essen, gewicht, heute = L.tagKey()) {
    const h = L.tagNr(heute), jeTag = {};
    for (const e of essen) { const x = L.tagNr(e.tag); if (x >= h - 28 && x < h) jeTag[x] = (jeTag[x] || 0) + L.portion(e).kcal; }
    const alle = Object.values(jeTag).filter(k => k > 0).sort((a, b) => a - b), voll = alle.filter(k => k >= alle[alle.length >> 1] / 2);
    const g = gewicht.map(x => L.tagNr(x.tag)).filter(x => x > h - 28 && x <= h), tempo = L.tempo(gewicht, heute);
    const genug = voll.length >= 14 && g.length >= 6 && Math.max(...g) - Math.min(...g) >= 14;
    const kcal = genug ? Math.round((voll.reduce((a, b) => a + b, 0) / voll.length - tempo * 7700) / 10) * 10 : null;
    return { tage: voll.length, wiegen: g.length, kcal: kcal >= 1000 && kcal <= 7000 ? kcal : null };
  },

  // Tagesziel nach Mifflin-St Jeor oder mit gemessenem Verbrauch. Kein Defizit unter 18 oder bei Untergewicht, nie unter dem Grundumsatz.
  ziel({ sex, geb, cm, kg, akt, richtung }, jahr = new Date().getFullYear(), gemessen = null) {
    const alter = jahr - geb, m2 = (cm / 100) ** 2;
    const grund = 10 * kg + 6.25 * cm - 5 * alter + ({ m: 5, w: -161 }[sex] ?? -78);
    const verbrauch = gemessen ? Math.max(grund * 1.1, gemessen) : grund * akt; // weniger als das wäre nur lückenhaft eingetragen
    const gesperrt = richtung === "ab" && (alter < 18 || kg / m2 < 18.5);
    const ab = richtung === "ab" && !gesperrt;
    const kcal = Math.round((ab ? Math.max(grund, verbrauch * 0.8) : richtung === "auf" ? verbrauch + 250 : verbrauch) / 10) * 10;
    const p = Math.round((ab ? 2 : 1.8) * Math.min(kg, 27 * m2));
    const f = Math.round(kcal * 0.25 / 9);
    return { kcal, p, f, c: Math.max(0, Math.round((kcal - p * 4 - f * 9) / 4)), gesperrt };
  },

  // Liest die KI-Antwort und lässt nur plausible Zahlen durch. null = nicht lesbar.
  kiAntwort(text) {
    const m = String(text).match(/\{[\s\S]*\}/);
    if (!m) return null;
    let j;
    try { j = JSON.parse(m[0]); } catch { return null; }
    if (!Array.isArray(j.zutaten)) return null;
    const z = (v, max) => Math.min(max, L.num(v) ?? 0);
    const zutaten = j.zutaten.filter(x => x && x.name && L.num(x.g) > 0).map(x => {
      const g = z(x.g, 5000), p = z(x.p, 100), c = z(x.c, 100), f = z(x.f, 100);
      const ausMakros = 4 * p + 4 * c + 9 * f;
      const kcal = L.num(x.kcal) === null ? Math.min(900, ausMakros) : z(x.kcal, 900);
      return {
        name: String(x.name).slice(0, 80), g, p, c, f, kcal,
        min: Math.min(g, L.num(x.g_min) ?? g), max: Math.max(g, z(x.g_max ?? g, 5000)),
        // Kalorien und Makros widersprechen sich deutlich (Alkohol und Ballaststoffe erklären kleine Abweichungen).
        unsicher: Math.abs(kcal - ausMakros) > Math.max(40, kcal * 0.3),
      };
    });
    return { zutaten, fragen: (Array.isArray(j.fragen) ? j.fragen : []).slice(0, 3).map(q => String(q).slice(0, 200)) };
  },

  // Open Food Facts liefert Nährwerte pro 100 g; ohne kcal wird aus kJ umgerechnet.
  produkt(p) {
    const n = p.nutriments || {}, w = k => L.num(n[k + "_100g"]);
    const kj = w("energy-kj") ?? w("energy");
    const marke = [].concat(p.brands || [])[0];
    return {
      name: [p.product_name_de || p.product_name || "", marke && !/^xx:/.test(marke) ? String(marke).split(",")[0] : ""].filter(Boolean).join(", ").slice(0, 80),
      g: L.num(p.serving_quantity) || 100,
      kcal: w("energy-kcal") ?? (kj === null ? null : Math.round(kj / 4.184)),
      p: w("proteins"), c: w("carbohydrates"), f: w("fat"),
    };
  },

  // Geschätztes Maximum für eine Wiederholung (Epley). Ohne Gewicht zählen die Wiederholungen.
  kraft: s => s.kg > 0 ? (s.wdh === 1 ? s.kg : s.kg * (1 + s.wdh / 30)) : s.wdh,
  arbeit: saetze => saetze.filter(s => !s.auf), // Aufwärmsätze zählen nicht für Rekorde, Tipps und Übersichten
  // Verlauf einer Übung: je Training der beste Satz. Sätze mit Gewicht haben Vorrang vor solchen ohne.
  // Bei Zeit- und Ausdauerübungen (einheit sek/min) zählt die längste Zeit.
  verlauf(trainings, name) {
    const treffer = trainings.map(t => ({ t, saetze: L.arbeit(t.ueb.filter(u => u.name === name).flatMap(u => u.saetze)) })).filter(x => x.saetze.length);
    const einheit = trainings.flatMap(t => t.ueb).find(u => u.name === name)?.einheit || "wdh";
    if (einheit !== "wdh") return treffer.map(x => ({ x: x.t.start, y: Math.max(...x.saetze.map(s => s.wdh)), mitKg: false, einheit })).sort((a, b) => a.x - b.x);
    const mitKg = treffer.some(x => x.saetze.some(s => s.kg > 0));
    return treffer.map(x => ({ start: x.t.start, saetze: x.saetze.filter(s => !mitKg || s.kg > 0) })).filter(x => x.saetze.length)
      .map(x => ({ x: x.start, y: Math.max(...x.saetze.map(L.kraft)), mitKg, einheit })).sort((a, b) => a.x - b.x);
  },
  letzte(trainings, name) {
    const t = trainings.filter(t => t.ueb.some(u => u.name === name)).sort((a, b) => b.start - a.start)[0];
    return t ? t.ueb.find(u => u.name === name).saetze : [];
  },

  // Vorschlag fürs nächste Mal: erst in allen Sätzen die Zielwiederholungen schaffen, dann mehr Gewicht mit 2 Wiederholungen weniger.
  // Bei unterschiedlichen Gewichten (Pyramide) gibt es keinen Vorschlag.
  steigern(vor, ziel, schritt) {
    const a = L.arbeit(vor);
    if (!a.length || a.some(s => s.kg !== a[0].kg)) return null;
    if (a[0].kg > 0 && a.every(s => s.wdh >= ziel)) { const wdh = Math.max(1, Math.min(...a.map(s => s.wdh)) - 2); return { schwerer: true, saetze: a.map(s => ({ kg: s.kg + schritt, wdh })) }; }
    return { schwerer: false, saetze: a.map(s => ({ kg: s.kg, wdh: s.kg > 0 && s.wdh >= ziel ? s.wdh : s.wdh + 1 })) };
  },
  aufwaermen: (kg, schritt) => [[0.5, 8], [0.7, 5], [0.85, 3]].map(([teil, wdh]) => ({ kg: Math.round(kg * teil / schritt) * schritt, wdh, auf: true })).filter((s, i, l) => s.kg > 0 && s.kg < kg && s.kg !== l[i - 1]?.kg),
  // Scheiben je Seite, schwerste zuerst. rest = kg, die sich nicht auflegen lassen (negativ: leichter als die Stange).
  scheiben(kg, stange) {
    let g = Math.round((kg - stange) * 500); // Gramm je Seite
    const je = [];
    for (const s of [25, 20, 15, 10, 5, 2.5, 1.25]) while (g >= s * 1000) { je.push(s); g -= s * 1000; }
    return { je, rest: g / 500 };
  },
  // Sätze je Muskelgruppe: Hauptmuskeln zählen ganz, Hilfsmuskeln halb. von(name) liefert { haupt, hilf }.
  muskelsaetze(trainings, von) {
    const r = {};
    for (const u of trainings.flatMap(t => t.ueb)) {
      const n = L.arbeit(u.saetze).length, { haupt, hilf } = von(u.name);
      for (const g of new Set(haupt)) r[g] = (r[g] || 0) + n;
      for (const g of new Set(hilf)) if (!haupt.includes(g)) r[g] = (r[g] || 0) + n / 2;
    }
    return r;
  },
  montag(d = new Date()) { const m = new Date(d); m.setHours(0, 0, 0, 0); m.setDate(m.getDate() - L.wochentag(m)); return m; },
  // Wochen in Folge mit mindestens einem Training. Die laufende Woche darf noch leer sein.
  serie(trainings, jetzt = new Date()) {
    const wochen = new Set(trainings.map(t => L.tagKey(L.montag(new Date(t.start))))), m = L.montag(jetzt);
    let n = 0;
    if (!wochen.has(L.tagKey(m))) m.setDate(m.getDate() - 7);
    while (wochen.has(L.tagKey(m))) { n++; m.setDate(m.getDate() - 7); }
    return n;
  },

  wochentag: (d = new Date()) => (d.getDay() + 6) % 7, // Montag = 0
  // Geschaffte Sätze werden zur neuen Vorgabe im Plan, ausgelassene behalten die alte.
  planLernen(plan, aktiv) {
    return { ...plan, ueb: plan.ueb.map(u => {
      const a = aktiv.ueb.find(x => x.name === u.name);
      if (!a || !a.saetze.some(s => s.fertig)) return u;
      const lernen = auf => { // Aufwärm- und Arbeitssätze getrennt, sonst verrutschen sie gegeneinander
        const alt = u.saetze.filter(s => !!s.auf === auf), neu = a.saetze.filter(s => !!s.auf === auf), r = [];
        for (let i = 0; i < Math.max(alt.length, neu.length); i++) {
          const s = neu[i];
          if (s?.fertig) r.push({ kg: L.num(s.kg) ?? 0, wdh: L.num(s.wdh), ...(auf && { auf }) }); else if (alt[i]) r.push(alt[i]);
        }
        return r;
      };
      return { ...u, saetze: [...lernen(true), ...lernen(false)] };
    }) };
  },
  uhr: s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"),

  // Prüft eine Sicherungsdatei und baut sie aus bekannten Feldern neu auf. Wirft bei falschem Format.
  sicherung(j) {
    if (!j || j.app !== "eisenkiste" || !j.daten) throw new Error("format");
    const d = j.daten, n = v => L.num(v) ?? 0, s = v => String(v ?? "").slice(0, 200), a = v => Array.isArray(v) ? v : [];
    const tag = v => { if (!/^\d{4}-\d\d-\d\d$/.test(v)) throw new Error("format"); return v; };
    const art = v => ["sek", "min"].includes(v) ? v : "wdh";
    const ueb = u => ({ name: s(u.name), einheit: art(u.einheit), saetze: a(u.saetze).map(x => ({ kg: n(x.kg), wdh: n(x.wdh), ...(x.auf && { auf: true }) })) });
    return {
      profil: d.profil ? { sex: s(d.profil.sex), geb: n(d.profil.geb), cm: n(d.profil.cm), akt: n(d.profil.akt), richtung: s(d.profil.richtung) } : null,
      ziele: d.ziele ? { kcal: n(d.ziele.kcal), p: n(d.ziele.p), c: n(d.ziele.c), f: n(d.ziele.f) } : null,
      essen: a(d.essen).map(e => ({ id: s(e.id), tag: tag(e.tag), zeit: s(e.zeit), name: s(e.name), g: n(e.g), kcal: n(e.kcal), p: n(e.p), c: n(e.c), f: n(e.f), ...([0, 1, 2, 3].includes(e.mahl) && { mahl: e.mahl }) })),
      wasser: Object.fromEntries(Object.entries(d.wasser || {}).map(([k, v]) => [tag(k), n(v)])),
      notizen: Object.fromEntries(Object.entries(d.notizen || {}).map(([k, v]) => [s(k), s(v)])),
      plaene: a(d.plaene).map(p => ({ id: s(p.id), name: s(p.name), farbe: s(p.farbe), ueb: a(p.ueb).map(u => ({ ...ueb(u), pause: n(u.pause), ...(u.super && { super: true }) })) })),
      woche: Array.from({ length: 7 }, (_, i) => d.woche?.[i] ? s(d.woche[i]) : null),
      eigene: a(d.eigene).map(e => ({ name: s(e.name), gruppe: s(e.gruppe), geraet: "Eigene Übung", such: "", einheit: art(e.einheit) })),
      einst: Object.fromEntries(Object.entries(L.STANDARD).map(([k, v]) => [k, typeof d.einst?.[k] === typeof v ? d.einst[k] : v])),
      trainings: a(d.trainings).map(t => ({ id: s(t.id), plan: t.plan ? s(t.plan) : null, name: s(t.name), start: n(t.start), ende: n(t.ende), ueb: a(t.ueb).map(ueb) })),
      gewicht: a(d.gewicht).map(g => ({ tag: tag(g.tag), kg: n(g.kg) })),
      key: s(d.key),
    };
  },
};
if (typeof module !== "undefined") module.exports = L;
