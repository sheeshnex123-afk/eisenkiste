"use strict";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const fmt = (n, d = 0) => Number(n).toLocaleString("de-DE", { maximumFractionDigits: d });
const feld = n => n == null ? "" : String(Math.round(n * 10) / 10).replace(".", ",");
const id = () => crypto.randomUUID();
const datum = (d, o = { day: "numeric", month: "short" }) => new Date(d).toLocaleDateString("de-DE", o);
const vonTag = t => new Date(t + "T12:00");

/* ---------- Speicher ---------- */
// shortcut: alles liegt als ein JSON im localStorage (ca. 5 MB, reicht für viele Jahre), bei mehr Daten auf IndexedDB umstellen.
const PLATZ = "eisenkiste";
const vorlage = (name, f, ueb) => ({ id: id(), name, farbe: f, ueb: ueb.map(n => ({ name: n, einheit: "wdh", pause: 90, saetze: [1, 2, 3].map(() => ({ kg: 0, wdh: 10 })) })) });
const leer = () => {
  const plaene = [
    vorlage("Push", "koralle", ["Bankdrücken", "Schrägbankdrücken Kurzhantel", "Schulterdrücken Kurzhantel", "Seitheben Kurzhantel", "Trizepsdrücken am Seil"]),
    vorlage("Pull", "blau", ["Klimmzüge", "Langhantelrudern", "Latzug breit", "Face Pulls", "Bizepscurls Kurzhantel"]),
    vorlage("Beine", "lila", ["Kniebeugen", "Rumänisches Kreuzheben", "Beinpresse", "Beinbeuger liegend", "Wadenheben stehend Maschine"]),
  ], [push, pull, beine] = plaene.map(p => p.id);
  return { einst: { ...L.STANDARD }, profil: null, ziele: null, essen: [], trainings: [], aktiv: null, pause: null, gewicht: [], key: "", gesichert: 0, eigene: [], wasser: {}, notizen: {}, plaene, woche: [push, null, pull, null, beine, null, null] };
};
function laden() {
  const roh = localStorage.getItem(PLATZ);
  if (!roh) return leer();
  try { const j = JSON.parse(roh); return { ...leer(), ...j, einst: { ...L.STANDARD, ...j.einst } }; }
  catch { localStorage.setItem(PLATZ + "-defekt", roh); return leer(); }
}
let S = laden();
function speichern() {
  try { localStorage.setItem(PLATZ, JSON.stringify(S)); return true; }
  catch { melde("Speichern hat nicht geklappt, der Speicher ist voll. Mach jetzt eine Sicherung unter Profil."); return false; }
}
// App und Browser-Tab gleichzeitig offen: den neueren Stand übernehmen statt ihn zu überschreiben.
addEventListener("storage", e => { if (e.key === PLATZ) { S = laden(); aussehen(); zeige(); pauseTakt(); } });

function aussehen() {
  const h = document.documentElement, dunkel = S.einst.design === "dunkel" || (S.einst.design === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  h.dataset.design = dunkel ? "dunkel" : "hell"; h.style.setProperty("--akz", farbe(S.einst.farbe));
  $("meta[name=theme-color]").content = dunkel ? "#100f0e" : "#e9decd";
}
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", aussehen);

let meldeUhr;
function melde(text) {
  const m = $("#meldung");
  if (m.matches(":popover-open")) m.hidePopover(); // neu öffnen, damit sie über einem offenen Fenster liegt
  m.textContent = text; m.showPopover();
  clearTimeout(meldeUhr); meldeUhr = setTimeout(() => m.hidePopover(), 4500);
}

/* ---------- Fenster ---------- */
const fenster = $("#fenster");
function oeffne(art, html) {
  kameraAus();
  fenster.dataset.art = art; fenster.innerHTML = html;
  if (!fenster.open) fenster.showModal();
  fenster.scrollTop = 0;
}
const kopf = t => `<div class="kopf"><h2 style="margin:0">${t}</h2><button class="schlicht" data-a="zu">Schließen</button></div>`;
fenster.addEventListener("close", () => { if (fenster.open) return; kameraAus(); fenster.innerHTML = ""; fenster.dataset.art = ""; });
fenster.addEventListener("cancel", e => { if (fenster.dataset.art === "wahlinfo") { e.preventDefault(); TA.wahlzurueck(); } }); // Zurück-Taste führt zur Auswahl
fenster.addEventListener("click", e => { if (e.target === fenster) fenster.close(); });

/* ---------- Ansichten ---------- */
let tab = S.aktiv ? "training" : "heute", tag = L.tagKey();
const seiten = { heute: seiteHeute, essen: seiteEssen, training: seiteTraining, koerper: seiteKoerper, profil: seiteProfil };
function zeige() {
  document.querySelectorAll("nav button").forEach(b => b.dataset.v === tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  $("#seite").innerHTML = seiten[tab]();
}

const ring = (anteil, klasse = "") => { const u = 2 * Math.PI * 88; return `<svg class="${klasse}" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" fill="none" stroke="var(--hoch)" stroke-width="18"/><circle class="bogen" cx="100" cy="100" r="88" fill="none" stroke="var(--akz)" stroke-width="18" stroke-linecap="round" stroke-dasharray="${u}" stroke-dashoffset="${u * (1 - anteil)}" ${anteil ? "" : 'opacity="0"'} transform="rotate(-90 100 100)"/></svg>`; };
function seiteHeute() {
  const s = L.summe(S.essen.filter(e => e.tag === L.tagKey())), z = S.ziele, rest = z ? Math.round(z.kcal - s.kcal) : 0, h = new Date().getHours(), kg = letztesGewicht();
  const gruss = h < 5 || h >= 22 ? "Noch wach" : h < 11 ? "Guten Morgen" : h < 18 ? "Hallo" : "Guten Abend", name = S.einst.name.trim();
  return `<p class="leise" style="margin:0">${datum(Date.now(), { weekday: "long", day: "numeric", month: "long" })}</p><h1>${gruss}${name ? ", " + esc(name) : ""}${gruss === "Noch wach" ? "?" : "!"}</h1>
  ${woche()}${heuteKarte()}
  <section class="kasten essenkarte"><button class="planoeffnen" data-a="tab" data-v="essen">${ring(z?.kcal ? Math.min(1, s.kcal / z.kcal) : 0, "miniring")}<span>${z ? `<b class="zahl">${fmt(Math.abs(rest))} kcal</b><span class="leise">${rest < 0 ? "über deinem Ziel" : "hast du heute noch"}<br>Eiweiß ${fmt(s.p)} von ${fmt(z.p)} g</span>` : `<b class="zahl">${fmt(s.kcal)} kcal</b><span class="leise">heute gegessen</span>`}</span></button>
    <button class="haupt voll" data-a="kiheute">${KAMERA}Essen fotografieren</button>${z ? "" : `<button class="voll abstand" data-a="tab" data-v="profil">Tagesziel festlegen</button>`}</section>
  <button class="kasten zeile" data-a="tab" data-v="koerper"><span>Gewicht<small>${kg ? "Zuletzt eingetragen" : "Noch kein Eintrag"}</small></span><span class="zahl">${kg ? fmt(kg, 1) + " kg" : "Eintragen"}</span></button>`;
}
const MAHLZEITEN = ["Frühstück", "Mittagessen", "Abendessen", "Snacks"];
const mahlVon = e => e.mahl ?? L.mahlzeit(e.zeit); // ältere Einträge haben nur eine Uhrzeit
const verschobenerTag = (t, um) => { const d = vonTag(t); d.setDate(d.getDate() + um); return L.tagKey(d); };
function mahlzeiten(liste) {
  const heute = tag === L.tagKey(), vortag = S.essen.filter(e => e.tag === verschobenerTag(tag, -1));
  return MAHLZEITEN.map((n, i) => { const l = liste.filter(e => mahlVon(e) === i), k = l.length ? `<small>${fmt(L.summe(l).kcal)} kcal</small>` : "";
    return `<section class="kasten mahl"><div class="kopf"><span><h3>${n}</h3>${k}</span>${!l.length && vortag.some(e => mahlVon(e) === i) ? `<button data-a="kopieren" data-m="${i}" data-von="${verschobenerTag(tag, -1)}" data-nach="${tag}">${heute ? "Wie gestern" : "Wie am Vortag"}</button>` : ""}${l.length && !heute ? `<button data-a="kopieren" data-m="${i}" data-von="${tag}" data-nach="${L.tagKey()}">Heute nochmal</button>` : ""}<button class="plus" data-a="suche" data-m="${i}" aria-label="${n}: etwas eintragen">+</button></div>
    ${l.length ? `<ul class="liste">${l.map(e => `<li><button class="zeile" data-a="bearbeiten" data-v="${esc(e.id)}"><span>${esc(e.name)}<small>${fmt(e.g)} g, ${fmt(L.portion(e).p)} g Eiweiß</small></span><span class="zahl">${fmt(L.portion(e).kcal)}</span></button></li>`).join("")}</ul>` : ""}</section>`; }).join("");
}
function wasserKarte() {
  const ziel = S.einst.wasser, ml = S.wasser[tag] || 0;
  return ziel ? `<section class="kasten"><div class="kopf"><span><h3>Wasser</h3><span class="leise">${fmt(ml / 1000, 2)} von ${fmt(ziel / 1000, 2)} Litern</span></span><span><button class="plus" data-a="trinken" data-v="-1" aria-label="Ein Glas weniger" ${ml ? "" : "disabled"}>−</button> <button class="plus" data-a="trinken" data-v="1" aria-label="Ein Glas mehr, ${S.einst.glas} Milliliter">+</button></span></div><div class="balken"><i style="background:var(--f-blau);width:${Math.min(100, ml / ziel * 100)}%"></i></div></section>` : "";
}
function wochenBalken() {
  const t = Array.from({ length: 7 }, (_, i) => { const k = verschobenerTag(L.tagKey(), i - 6); return { k, kcal: L.summe(S.essen.filter(e => e.tag === k)).kcal }; }), da = t.filter(x => x.kcal > 0 && x.k !== L.tagKey()); // der angefangene Tag würde den Schnitt drücken
  if (!da.length) return "";
  const z = S.ziele?.kcal || 0, max = Math.max(z, ...t.map(x => x.kcal)) * 1.05;
  return `<h2>Letzte 7 Tage</h2><section class="kasten"><p>Im Schnitt <b>${fmt(da.reduce((a, x) => a + x.kcal, 0) / da.length)} kcal</b> <span class="leise">am Tag, ohne heute</span></p>
    <div class="wochenbalken">${z ? `<hr style="bottom:${z / max * 100}%">` : ""}${t.map(x => `<button data-a="zutag" data-v="${x.k}" aria-label="${datum(vonTag(x.k), { weekday: "long" })}: ${fmt(x.kcal)} kcal" ${x.k === tag ? 'aria-current="date"' : ""}><i style="height:${x.kcal / max * 100}%"></i></button>`).join("")}</div>
    <div class="wochentage" aria-hidden="true">${t.map(x => `<small>${datum(vonTag(x.k), { weekday: "short" })}</small>`).join("")}</div>${z ? `<p class="leise">Die Linie ist dein Tagesziel. Tippe auf einen Balken, um den Tag zu öffnen.</p>` : ""}</section>`;
}
const MAKROS = [["p", "Eiweiß", "--m-p"], ["c", "Kohlenhydrate", "--m-c"], ["f", "Fett", "--m-f"]];
function seiteEssen() {
  const liste = S.essen.filter(e => e.tag === tag).sort((a, b) => a.zeit.localeCompare(b.zeit));
  const s = L.summe(liste), z = S.ziele, heute = tag === L.tagKey();
  const rest = z ? Math.round(z.kcal - s.kcal) : 0, anteil = z && z.kcal ? Math.min(1, s.kcal / z.kcal) : 0;
  const name = heute ? "Heute" : datum(vonTag(tag), { weekday: "short", day: "numeric", month: "short" });
  return `<div class="kopf"><button class="schlicht" data-a="tagweiter" data-v="-1" style="font-size:30px" aria-label="Tag zurück">‹</button><h1>${name}</h1>
    <button class="schlicht" data-a="tagweiter" data-v="1" style="font-size:30px" aria-label="Tag vor" ${heute ? "disabled" : ""}>›</button></div>
  <section class="kasten"><div class="scheibe">${ring(anteil)}
    <div class="mitte">${z ? `<span class="zahl">${fmt(Math.abs(rest))}</span><span>kcal ${rest < 0 ? "über dem Ziel" : "übrig"}</span><span class="leise">${fmt(s.kcal)} von ${fmt(z.kcal)}</span>`
      : `<span class="zahl">${fmt(s.kcal)}</span><span>kcal gegessen</span><button class="schlicht" data-a="tab" data-v="profil">Ziel festlegen</button>`}</div></div>
  <div class="makros">${MAKROS.map(([k, n, f]) => `<div><small>${n}</small><div class="zahl">${fmt(s[k])}<small> ${z ? `/ ${fmt(z[k])} ` : ""}g</small></div>
    <div class="balken"><i style="background:var(${f});width:${z && z[k] ? Math.min(100, s[k] / z[k] * 100) : 0}%"></i></div></div>`).join("")}</div></section>
  <button class="haupt voll" data-a="ki">${KAMERA}Foto-Analyse</button>
  <div class="reihe"><button data-a="barcode">Barcode</button><button data-a="suche">Suchen</button></div>
  ${mahlzeiten(liste)}${wasserKarte()}${wochenBalken()}`;
}
const KAMERA = `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13.5" r="3.5"/></svg>`;

let spanne = 90; // Tage im Gewichtsdiagramm, 0 = alles
function verbrauchKarte(trend) {
  const v = L.verbrauch(S.essen, S.gewicht);
  if (!v.kcal) return `<h2>Dein echter Verbrauch</h2><section class="kasten"><p>Wenn du dein Essen vollständig einträgst und dich regelmäßig wiegst, rechnet die App aus, wie viele Kalorien du wirklich verbrauchst. Das ist genauer als jede Formel.</p>
    <div class="fortschritt"><span>Tage mit Essen</span><b class="zahl">${Math.min(14, v.tage)} von 14</b></div><div class="balken"><i style="background:var(--akz);width:${Math.min(100, v.tage / 14 * 100)}%"></i></div>
    <div class="fortschritt"><span>Gewogen, über mindestens 2 Wochen</span><b class="zahl">${Math.min(6, v.wiegen)} von 6</b></div><div class="balken"><i style="background:var(--akz);width:${Math.min(100, v.wiegen / 6 * 100)}%"></i></div></section>`;
  const neu = S.profil && L.ziel({ ...S.profil, kg: trend }, undefined, v.kcal);
  return `<h2>Dein echter Verbrauch</h2><section class="kasten"><p><b class="zahl" style="font-size:32px">${fmt(v.kcal)} kcal</b> <span class="leise">am Tag</span></p><p class="leise">Gemessen aus deinem Essen und deinem Gewicht der letzten 4 Wochen. Stimmt nur, wenn du an den ${v.tage} Tagen alles eingetragen hast.</p>
    ${!neu ? `<button class="voll" data-a="tab" data-v="profil">Tagesziel berechnen</button>` : Math.abs(neu.kcal - (S.ziele?.kcal || 0)) >= 50 ? `<button class="haupt voll" data-a="zielanpassen" data-v="${v.kcal}">Tagesziel auf ${fmt(neu.kcal)} kcal anpassen</button>` : `<p>Dein Tagesziel von ${fmt(S.ziele.kcal)} kcal passt dazu.</p>`}</section>`;
}
function seiteKoerper() {
  const g = L.trend(S.gewicht), heute = g.find(x => x.tag === L.tagKey()), tempo = L.tempo(S.gewicht), t = g.at(-1)?.trend;
  const ab = spanne ? verschobenerTag(L.tagKey(), -spanne) : "", sicht = g.filter(x => x.tag >= ab);
  return `<h1>Gewicht</h1>
  <form class="reihe" data-f="wiegen"><input name="kg" inputmode="decimal" placeholder="Heute, z. B. 78,4" aria-label="Gewicht heute in kg" value="${heute ? feld(heute.kg) : ""}" required><button class="haupt" style="flex:none">Speichern</button></form>
  ${g.length > 2 ? `<section class="kasten werte trendwerte"><div><b class="zahl">${fmt(t, 1)} kg</b><small>Trend</small></div>${tempo === null ? "" : `<div><b class="zahl">${Math.abs(tempo * 7) < 0.05 ? "±0" : (tempo > 0 ? "+" : "−") + fmt(Math.abs(tempo * 7), 1)} kg</b><small>pro Woche</small></div>`}</section>
  <div class="chips spanne">${[[30, "30 Tage"], [90, "90 Tage"], [0, "Alles"]].map(([v, n]) => `<button data-a="spanne" data-v="${v}" aria-pressed="${spanne === v}">${n}</button>`).join("")}</div>` : ""}
  ${g.length > 1 ? (sicht.length > 1 ? kurve(sicht.map(x => ({ x: +vonTag(x.tag), y: x.kg, t: x.trend })), "kg") + `<p class="leise">Punkte sind deine Messungen, die Linie zeigt den Trend ohne tägliche Schwankungen.</p>` : `<p class="leise">In diesem Zeitraum gibt es zu wenige Einträge.</p>`) : `<p class="leise">Ab dem zweiten Eintrag siehst du hier deinen Verlauf. Wiege dich am besten morgens und immer unter gleichen Bedingungen.</p>`}
  ${verbrauchKarte(t)}
  ${g.length ? `<h2>Einträge</h2><div class="kasten"><ul class="liste">${sicht.reverse().map(x => `<li class="zeile" style="align-items:center"><span>${datum(vonTag(x.tag), { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</span><span class="zahl">${fmt(x.kg, 1)} kg <button class="schlicht" data-a="gewichtweg" data-v="${esc(x.tag)}" aria-label="Eintrag löschen">✕</button></span></li>`).join("")}</ul></div>` : ""}`;
}

const wahl = (name, optionen, wert) => `<select name="${name}">${optionen.map(([v, t]) => `<option value="${v}" ${String(wert) === v ? "selected" : ""}>${t}</option>`).join("")}</select>`;
const letztesGewicht = () => [...S.gewicht].sort((a, b) => b.tag.localeCompare(a.tag))[0]?.kg;
const schalter = (k, t, u = "") => `<label class="schalter"><span>${t}${u ? `<small>${u}</small>` : ""}</span><input type="checkbox" role="switch" data-e="${k}" ${S.einst[k] ? "checked" : ""}></label>`;
const einstWahl = (k, t, o) => `<label class="feld">${t}${wahl(k, o, S.einst[k]).replace("<select", `<select data-e="${k}"`)}</label>`;
function einstellungen() {
  const zeiten = [30, 45, 60, 75, 90, 120, 150, 180, 240, 300], zahlen = (...z) => z.map(n => [String(n), fmt(n, 2)]);
  return `<h2>Aussehen</h2><div class="kasten"><label class="feld">Wie heißt du?<input data-e="name" value="${esc(S.einst.name)}" maxlength="30" placeholder="Für die Begrüßung" autocomplete="off"></label>
    ${einstWahl("design", "Design", [["dunkel", "Dunkel"], ["hell", "Hell"], ["auto", "Wie das Handy"]])}
    <span class="leise">Farbe der App</span><div class="farben">${Object.entries(FARBEN).map(([k, n]) => `<button data-a="appfarbe" data-v="${k}" style="background:${farbe(k)}" aria-label="${n}" aria-pressed="${S.einst.farbe === k}"></button>`).join("")}</div></div>
  <h2>Pausentimer</h2><div class="kasten">${einstWahl("pause", "Pause für neue Übungen", zeiten.map(z => [String(z), L.uhr(z) + " Min."]))}<button class="voll abstand" data-a="pauseueberall">Für alle Übungen in allen Plänen übernehmen</button>
    ${schalter("autopause", "Timer startet von selbst", "Sobald du einen Satz abhakst")}${schalter("ton", "Ton am Ende der Pause")}${schalter("vibration", "Vibration")}${schalter("wach", "Bildschirm im Training anlassen", "Nur bei eingeschaltetem Bildschirm meldet sich der Timer pünktlich")}
    <div class="reihe"><button data-a="tontest">Signal testen</button><button data-a="pausejetzt">Timer starten</button></div></div>
  <h2>Training</h2><div class="kasten"><div class="gitter">${einstWahl("schritt", "Plus und Minus in kg", zahlen(0.5, 1, 1.25, 2, 2.5, 5, 10))}${einstWahl("saetze", "Sätze je neuer Übung", zahlen(1, 2, 3, 4, 5, 6))}${einstWahl("wdh", "Ziel-Wiederholungen", zahlen(5, 6, 8, 10, 12, 15, 20))}</div>
    ${schalter("steigern", "Tipps zum Steigern", "Schlägt mehr Gewicht vor, wenn du überall deine Ziel-Wiederholungen schaffst")}
    ${schalter("planlernen", "Plan lernt mit", "Geschaffte Gewichte stehen beim nächsten Mal schon drin")}</div>
  <h2>Wasser</h2><div class="kasten"><div class="gitter">${einstWahl("wasser", "Ziel am Tag", [["0", "Nicht anzeigen"], ...[1500, 2000, 2500, 3000, 3500, 4000].map(m => [String(m), fmt(m / 1000, 1) + " Liter"])])}${einstWahl("glas", "Ein Tipp auf Plus", [150, 200, 250, 300, 330, 500, 750, 1000].map(m => [String(m), m + " ml"]))}</div></div>`;
}
function seiteProfil() {
  const p = S.profil || {}, z = S.ziele || {};
  return `<h1>Profil</h1>${einstellungen()}
  <h2>Dein Tagesziel</h2>
  <form class="kasten" data-f="rechnen"><div class="gitter">
    <label class="feld">Geschlecht${wahl("sex", [["m", "männlich"], ["w", "weiblich"], ["x", "keine Angabe"]], p.sex)}</label>
    <label class="feld">Geburtsjahr<input name="geb" inputmode="numeric" value="${feld(p.geb)}" required></label>
    <label class="feld">Größe in cm<input name="cm" inputmode="numeric" value="${feld(p.cm)}" required></label>
    <label class="feld">Gewicht in kg<input name="kg" inputmode="decimal" value="${feld(letztesGewicht())}" required></label></div>
    <label class="feld">Alltag und Sport zusammen${wahl("akt", [["1.3", "Viel sitzen, kaum Sport"], ["1.45", "Viel sitzen, 2 bis 3 Mal Training"], ["1.6", "Viel sitzen, 4 bis 6 Mal Training"], ["1.75", "Viel auf den Beinen und Training"]], p.akt ?? 1.45)}</label>
    <label class="feld">Ziel${wahl("richtung", [["halten", "Gewicht halten"], ["ab", "Abnehmen"], ["auf", "Muskeln aufbauen"]], p.richtung)}</label>
    <button class="haupt" style="width:100%">Ziel berechnen</button></form>
  <form class="kasten" data-f="ziele"><p class="leise">Berechnet oder selbst eingetragen, zum Beispiel nach Absprache mit Trainer oder Arzt:</p><div class="gitter">
    <label class="feld">Kalorien<input name="kcal" inputmode="numeric" value="${feld(z.kcal)}" required></label><label class="feld">Eiweiß in g<input name="p" inputmode="numeric" value="${feld(z.p)}" required></label>
    <label class="feld">Kohlenhydrate in g<input name="c" inputmode="numeric" value="${feld(z.c)}" required></label><label class="feld">Fett in g<input name="f" inputmode="numeric" value="${feld(z.f)}" required></label></div>
    <button style="width:100%">Ziel speichern</button></form>
  <h2>Foto-Analyse</h2>
  <form class="kasten" data-f="key"><p>${S.key ? "Eingerichtet. Du kannst den Schlüssel hier austauschen." : "Dafür brauchst du einen kostenlosen Gemini-Schlüssel von Google."}</p>
    <button type="button" style="width:100%;margin-bottom:12px" data-a="keyholen">Aus der Plattenkiste übernehmen</button>
    <label class="feld">Oder Schlüssel einfügen<input name="key" type="password" autocomplete="off" value="${esc(S.key)}"></label>
    <p class="leise">Einen neuen gibt es auf <a style="color:inherit" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>. Er bleibt auf deinem Handy. Deine Essensfotos gehen zur Analyse an Google. Im kostenlosen Tarif darf Google sie zur Verbesserung seiner Produkte nutzen.</p>
    <button style="width:100%">Speichern und testen</button></form>
  <h2>Sicherung</h2>
  <div class="kasten"><p>Deine Daten liegen nur auf diesem Handy. Letzte Sicherung: <b>${S.gesichert ? datum(S.gesichert, { dateStyle: "medium" }) : "noch keine"}</b></p>
    <div class="reihe"><button data-a="sichern">Sichern</button><label class="knopf">Einspielen<input class="versteckt" type="file" accept=".json,application/json" data-c="einspielen"></label></div>
    <p class="leise">Die Datei enthält auch deinen Gemini-Schlüssel. Gib sie nicht weiter.</p></div>
  <p class="leise">Produktdaten von <a style="color:inherit" href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a> (ODbL). Kalorienziel nach Mifflin-St Jeor, ein Richtwert und keine medizinische Beratung.</p>`;
}

/* ---------- Diagramm ---------- */
let punkte = [], einheit = "";
function kurve(daten, e) {
  const xs = daten.map(d => d.x), ys = daten.flatMap(d => d.t ? [d.y, d.t] : [d.y]), x0 = Math.min(...xs), x1 = Math.max(...xs);
  const rand = Math.max(1, (Math.max(...ys) - Math.min(...ys)) * 0.15), y0 = Math.max(0, Math.min(...ys) - rand), y1 = Math.max(...ys) + rand;
  einheit = e;
  const hoehe = y => 160 - (y - y0) / (y1 - y0) * 145;
  punkte = daten.map(d => ({ ...d, px: 40 + (x1 > x0 ? (d.x - x0) / (x1 - x0) : 0.5) * 290, py: hoehe(d.y), pt: hoehe(d.t ?? d.y) })); // t: geglätteter Wert, dann zeigt die Linie ihn und Punkte die Messungen
  const l = punkte.at(-1), linien = [y0 + rand, (y0 + y1) / 2, y1 - rand];
  return `<div class="kasten"><p id="ablesen" aria-live="polite">${ablesen(l)}</p><svg class="kurve" viewBox="0 0 345 185" role="img" aria-label="Verlauf von ${fmt(daten[0].y, 1)} auf ${fmt(l.y, 1)} ${e}">
    ${linien.map(y => { const p = hoehe(y); return `<path d="M40 ${p}H330" stroke="var(--linie)"/><text x="34" y="${p + 4}" text-anchor="end">${fmt(y, 1)}</text>`; }).join("")}
    <text x="40" y="181">${datum(x0)}</text>${x1 > x0 ? `<text x="330" y="181" text-anchor="end">${datum(x1)}</text>` : ""}
    <path id="faden" d="M${l.px} 10V160" stroke="var(--leise)"/>
    <polygon points="${punkte[0].px},160 ${punkte.map(p => p.px + "," + p.pt).join(" ")} ${l.px},160" fill="var(--akz)" opacity=".14"/>
    ${daten[0].t ? punkte.map(p => `<circle cx="${p.px}" cy="${p.py}" r="2.5" fill="var(--leise)"/>`).join("") : ""}
    <polyline points="${punkte.map(p => p.px + "," + p.pt).join(" ")}" fill="none" stroke="var(--akztext)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle id="punkt" cx="${l.px}" cy="${l.py}" r="5" fill="var(--akztext)" stroke="var(--flaeche)" stroke-width="2"/></svg></div>`;
}
const ablesen = p => `<span class="zahl" style="font-size:26px">${fmt(p.y, 1)} ${einheit}</span> <span class="leise">am ${datum(p.x, { day: "numeric", month: "short", year: "numeric" })}${p.t ? `, Trend ${fmt(p.t, 1)} kg` : ""}</span>`;
for (const art of ["pointermove", "pointerdown"]) document.addEventListener(art, e => {
  const svg = e.target.closest?.(".kurve"); if (!svg) return;
  const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 345;
  const p = punkte.reduce((a, b) => Math.abs(b.px - x) < Math.abs(a.px - x) ? b : a);
  $("#faden").setAttribute("d", `M${p.px} 10V160`); $("#punkt").setAttribute("cx", p.px); $("#punkt").setAttribute("cy", p.py); $("#ablesen").innerHTML = ablesen(p);
});

/* ---------- Essen eintragen ---------- */
const jetzt = () => new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
let offen = null; // Eintrag, der gerade im Fenster bearbeitet wird
let mahl = null; // Mahlzeit, für die gerade eingetragen wird; null = nach Uhrzeit
const mahlJetzt = () => mahl ?? L.mahlzeit(jetzt());
const mahlMerken = d => { mahl = d.m === undefined ? null : Number(d.m); };
function eintragFenster(e) {
  offen = e;
  const f = (k, t) => `<label class="feld">${t}<input name="${k}" inputmode="decimal" value="${feld(e[k])}" ${k === "kcal" || k === "g" ? "required" : ""}></label>`;
  oeffne("eintrag", `${kopf(e.id ? "Eintrag ändern" : "Eintragen")}<form data-f="eintrag">
    <label class="feld">Was?<input name="name" value="${esc(e.name)}" required maxlength="80"></label><div class="gitter">${f("g", "Menge in Gramm")}<label class="feld">Mahlzeit${wahl("mahl", MAHLZEITEN.map((n, i) => [String(i), n]), e.id ? mahlVon(e) : mahlJetzt())}</label></div>
    <p class="leise">Nährwerte pro 100 g. Kennst du nur die Gesamtkalorien, lass die Menge auf 100.</p>
    <div class="gitter">${f("kcal", "Kalorien")}${f("p", "Eiweiß in g")}${f("c", "Kohlenhydrate in g")}${f("f", "Fett in g")}</div>
    <p id="gesamt" class="zahl" style="font-size:26px"></p>
    <button class="haupt" style="width:100%">${e.id ? "Speichern" : "Eintragen"}</button>${e.id ? `<button type="button" class="weg" style="width:100%" data-a="eintragweg">Löschen</button>` : ""}</form>`);
  gesamt();
}
function eintragWerte() {
  const f = $("[data-f=eintrag]"), w = k => L.num(f.elements[k].value);
  return { g: w("g"), kcal: w("kcal"), p: w("p") ?? 0, c: w("c") ?? 0, f: w("f") ?? 0 };
}
function gesamt() { const w = eintragWerte(); $("#gesamt").textContent = w.g !== null && w.kcal !== null ? `Zusammen ${fmt(L.portion(w).kcal)} kcal` : ""; }

const bekannt = q => { // zuletzt gegessen, jedes nur einmal
  const m = new Map();
  for (const e of [...S.essen].reverse()) if (!m.has(e.name) && e.name.toLowerCase().includes(q.toLowerCase())) m.set(e.name, e);
  return [...m.values()].slice(0, 20);
};
let treffer = [];
// Schon einmal Gegessenes (mit id) lässt sich mit Plus in derselben Menge sofort eintragen.
const trefferListe = liste => { treffer = liste; return `${liste[0]?.id ? "<h3>Zuletzt gegessen</h3>" : ""}<ul class="liste">${liste.map((e, i) => `<li class="treffer"><button type="button" class="zeile" data-a="nimm" data-i="${i}"><span>${esc(e.name)}<small>${e.id ? `${fmt(e.g)} g, ${fmt(L.portion(e).kcal)} kcal` : e.kcal == null ? "keine Kalorien hinterlegt" : fmt(e.kcal) + " kcal pro 100 g"}</small></span></button>${e.id ? `<button type="button" class="plus" data-a="schnell" data-i="${i}" aria-label="${esc(e.name)} sofort eintragen">+</button>` : ""}</li>`).join("")}</ul>`; };

const HOLFEHLER = "Die Produktdatenbank antwortet nicht. Prüfe dein Internet oder trag es selbst ein.";
async function hole(url) { const r = await fetch(url, { signal: AbortSignal.timeout(15000) }); if (r.status === 404) return null; if (!r.ok) throw new Error(r.status); return r.json(); }
async function produktHolen(code) {
  if (!/^\d{8,14}$/.test(code)) return melde("Ein Barcode hat 8 bis 14 Ziffern.");
  oeffne("laden", kopf("Barcode") + `<p>Suche Produkt ${code} …</p><div class="laeuft"><i></i></div>`);
  let j;
  try { j = await hole(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=product_name,product_name_de,brands,serving_quantity,nutriments`); }
  catch { if (fenster.dataset.art === "laden") { fenster.close(); melde(HOLFEHLER); } return; }
  if (fenster.dataset.art !== "laden") return;
  const p = j?.product ? L.produkt(j.product) : { name: "", g: 100 };
  eintragFenster(p);
  if (!j?.product) melde("Dieses Produkt ist nicht in der Datenbank. Trag die Werte von der Packung ein oder fotografiere die Nährwerttabelle.");
  else if (p.kcal == null) melde("Zu diesem Produkt fehlen Nährwerte. Bitte von der Packung ergänzen.");
}

let strom = null;
function kameraAus() { strom?.getTracks().forEach(t => t.stop()); strom = null; }
async function barcode() {
  oeffne("barcode", `${kopf("Barcode scannen")}<div id="sucher"></div><form class="reihe" data-f="code"><input name="code" inputmode="numeric" placeholder="Oder Nummer eintippen" aria-label="Barcode-Nummer" required><button style="flex:none">Suchen</button></form>`);
  const sagen = t => { if ($("#sucher")) $("#sucher").innerHTML = `<p>${t}</p>`; };
  if (!("BarcodeDetector" in window)) return sagen("Dieser Browser kann keine Barcodes scannen. Tipp die Nummer unter den Strichen ein.");
  let s;
  try { s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1280 } } }); }
  catch { return sagen("Kein Zugriff auf die Kamera. Erlaube ihn in den Einstellungen des Browsers oder tipp die Nummer ein."); }
  if (fenster.dataset.art !== "barcode") return s.getTracks().forEach(t => t.stop());
  strom = s;
  const v = document.createElement("video"); v.muted = v.playsInline = true; v.srcObject = s; $("#sucher").append(v);
  await v.play().catch(() => {});
  const leser = new BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] });
  while (strom === s) {
    const [c] = await leser.detect(v).catch(() => []);
    if (c && strom === s) { navigator.vibrate?.(60); return produktHolen(c.rawValue); }
    await new Promise(r => setTimeout(r, 150));
  }
}

/* ---------- Foto-Analyse (Gemini) ---------- */
// Genaueste kostenlose Modelle zuerst. Ist eins aufgebraucht, überlastet oder abgeschaltet, kommt das nächste dran.
const MODELLE = ["gemini-helium", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-flash-latest", "gemini-3.5-flash-lite", "gemini-flash-lite-latest"];
const GEMINI = "https://generativelanguage.googleapis.com/v1beta/models";
const AUFTRAG = `Du bist Ernährungsfachkraft und schätzt eine Mahlzeit für ein Kalorientagebuch so genau wie möglich.
Vorgehen:
1. Liste jede Zutat einzeln auf, auch wahrscheinliche unsichtbare: Bratfett, Soße, Dressing, Butter, Zucker, Käse im Inneren.
2. Suche Größenvergleiche im Bild (Gabel etwa 20 cm, Essteller etwa 27 cm, Hand, Dose, Verpackung). Schätze damit Fläche und Höhe jeder Zutat, daraus das Volumen und über die Dichte das Gewicht in Gramm.
3. Mehrere Fotos zeigen dieselbe Mahlzeit aus verschiedenen Winkeln. Zähle nichts doppelt.
4. Angaben der Person gehen vor dem Bild. Genannte Gewichte übernimmst du genau, dann ist g_min = g_max = g.
5. Ist eine Nährwerttabelle oder Packung lesbar, nimm deren Werte statt einer Schätzung.
6. Nährwerte immer pro 100 g im gezeigten Zustand (gekochter Reis ist nicht roher Reis). Prüfe: kcal passt zu 4 x Eiweiß + 4 x Kohlenhydrate + 9 x Fett.
7. g_min und g_max geben ehrlich an, wie unsicher das Gewicht ist.
8. "fragen": höchstens 3 kurze Fragen, deren Antwort die Kalorien am stärksten verändern würde. Leer, wenn alles klar ist.
Ist kein Essen erkennbar, gib "zutaten": [] zurück.
Antworte nur mit JSON auf Deutsch, Zahlen als Zahlen:
{"zutaten":[{"name":"Reis, gekocht","g":180,"g_min":150,"g_max":210,"kcal":130,"p":2.7,"c":28,"f":0.3}],"fragen":[]}`;

async function verkleinern(datei) {
  const bild = await createImageBitmap(datei, { imageOrientation: "from-image" }), k = Math.min(1, 1600 / Math.max(bild.width, bild.height));
  const c = document.createElement("canvas"); c.width = Math.round(bild.width * k); c.height = Math.round(bild.height * k);
  c.getContext("2d").drawImage(bild, 0, 0, c.width, c.height); bild.close();
  return c.toDataURL("image/jpeg", 0.88);
}
async function geminiFragen(fotos, text) {
  const body = JSON.stringify({
    contents: [{ parts: [...fotos.map(f => ({ inline_data: { mime_type: "image/jpeg", data: f.split(",")[1] } })), { text: AUFTRAG + (text ? `\n\nAngaben der Person zur Mahlzeit: ${text}` : "") }] }],
    generationConfig: { responseMimeType: "application/json" },
  });
  let voll = false;
  for (const m of MODELLE) {
    let r, j;
    try {
      r = await fetch(`${GEMINI}/${m}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": S.key }, body, signal: AbortSignal.timeout(90000) });
      j = await r.json();
    } catch { if (!navigator.onLine) throw new Error("netz"); continue; }
    if (r.ok) { const a = L.kiAntwort((j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join("")); if (a) return a; continue; }
    if (r.status === 403 || r.status === 401 || /API.?key/i.test(j.error?.message || "")) throw new Error("key");
    if (r.status === 429) voll = true;
  }
  throw new Error(voll ? "voll" : "fehler");
}
const KIFEHLER = {
  netz: "Keine Internetverbindung. Deine Fotos bleiben hier, versuch es gleich noch einmal.",
  key: "Google nimmt den Gemini-Schlüssel nicht an. Prüfe ihn unter Profil.",
  voll: "Das kostenlose Kontingent ist gerade aufgebraucht. Warte eine Minute, sonst geht es morgen Vormittag weiter.",
  fehler: "Die Analyse hat nicht geklappt. Versuch es noch einmal.",
};
const kiLeer = () => ({ fotos: [], text: "", ergebnis: null, laeuft: false, fehler: "" });
let ki = kiLeer(); // bleibt beim Schließen des Fensters erhalten
const kiSumme = () => {
  const z = ki.ergebnis.zutaten, s = k => z.reduce((a, x) => a + x.kcal * x[k] / 100, 0);
  return `<span class="zahl" style="font-size:40px">${fmt(s("g"))} kcal</span><br><span class="leise">${s("max") - s("min") > 10 ? `wahrscheinlich zwischen ${fmt(s("min"))} und ${fmt(s("max"))}` : "Mengen sind genau angegeben"}</span>`;
};
function kiFenster() {
  if (!S.key) return oeffne("key", `${kopf("Foto-Analyse einrichten")}<p>Einmalig brauchst du einen kostenlosen Gemini-Schlüssel. Den aus deiner Plattenkiste kannst du hier weiterverwenden.</p>
    <button class="haupt" style="width:100%" data-a="keyholen">Aus der Plattenkiste übernehmen</button><button style="width:100%;margin-top:10px" data-a="tab" data-v="profil">Schlüssel selbst eintragen</button>`);
  const e = ki.ergebnis;
  oeffne("ki", `${kopf("Foto-Analyse")}
  ${ki.fotos.length ? `<div class="fotos">${ki.fotos.map((f, i) => `<img src="${f}" alt="Foto ${i + 1}">`).join("")}</div>` : `<p class="leise">Am genauesten wird es mit zwei Fotos: eins von oben, eins schräg von der Seite, mit Gabel oder Hand als Größenvergleich.</p>`}
  ${ki.laeuft ? `<p role="status">Analysiere Zutaten und Mengen. Das kann bis zu einer Minute dauern.</p><div class="laeuft"><i></i></div>` : `
  ${ki.fotos.length < 4 ? `<div class="reihe"><label class="knopf">${KAMERA}Kamera<input class="versteckt" type="file" accept="image/*" capture="environment" data-c="foto"></label><label class="knopf">Galerie<input class="versteckt" type="file" accept="image/*" multiple data-c="foto"></label></div>` : ""}
  ${ki.fehler ? `<p class="hinweis" role="alert">${esc(ki.fehler)}</p>` : ""}
  ${e ? (e.zutaten.length ? `<div id="kisumme">${kiSumme()}</div>${e.zutaten.map((z, i) => `<div class="zutat"><b>${esc(z.name)}</b>${z.unsicher ? ` <span class="leise">Werte bitte prüfen</span>` : ""}
      <div class="unten"><input inputmode="decimal" data-menge="${i}" value="${feld(z.g)}" aria-label="${esc(z.name)}, Menge in Gramm"><span class="leise">g, <span id="zk${i}">${fmt(L.portion(z).kcal)}</span> kcal</span><button class="schlicht" data-a="zutatweg" data-i="${i}" aria-label="${esc(z.name)} entfernen">✕</button></div></div>`).join("")}`
      : `<p class="hinweis">Kein Essen erkannt. Nimm ein helleres Foto auf oder beschreib die Mahlzeit.</p>`) : ""}
  ${e?.fragen.length ? `<div class="hinweis"><b>Damit es genauer wird:</b><br>${e.fragen.map(esc).join("<br>")}</div>` : ""}
  <label class="feld">${e ? "Antwort oder Korrektur" : "Was die Kamera nicht sieht (hilft sehr)"}<textarea id="kitext" maxlength="600" placeholder="z. B. 1 EL Öl zum Braten, 200 g Hähnchen gewogen">${esc(ki.text)}</textarea></label>
  ${e?.zutaten.length ? `<button class="haupt" style="width:100%" data-a="kieintragen">Eintragen</button><div class="reihe"><button data-a="kistart">Neu berechnen</button><button data-a="kineu">Verwerfen</button></div>`
    : `<button class="haupt" style="width:100%" data-a="kistart">Analysieren</button><p class="leise" style="margin-top:10px">Geht auch ohne Foto: einfach beschreiben, was du gegessen hast.</p>`}`}`);
}

// Beide Apps liegen unter derselben Adresse, deshalb ist die Datenbank der Plattenkiste hier lesbar.
async function keyAusPlattenkiste() {
  if (!(await indexedDB.databases()).some(d => d.name === "plattenkiste")) return "";
  return new Promise(fertig => {
    const auf = indexedDB.open("plattenkiste");
    auf.onerror = () => fertig("");
    auf.onsuccess = () => {
      const db = auf.result;
      if (!db.objectStoreNames.contains("kv")) { db.close(); return fertig(""); }
      const r = db.transaction("kv").objectStore("kv").get("settings");
      r.onsuccess = () => { db.close(); fertig((r.result?.geminiKey || "").trim()); };
      r.onerror = () => { db.close(); fertig(""); };
    };
  });
}

/* ---------- Knöpfe ---------- */
const A = {
  ...TA,
  kiheute: () => { tag = L.tagKey(); mahl = null; kiFenster(); },
  zutag: d => { tag = d.v; zeige(); scrollTo(0, 0); },
  trinken: d => { S.wasser[tag] = Math.max(0, (S.wasser[tag] || 0) + d.v * S.einst.glas); speichern(); zeige(); },
  kopieren: d => {
    const l = S.essen.filter(e => e.tag === d.von && mahlVon(e) === Number(d.m));
    S.essen.push(...l.map(e => ({ ...e, id: id(), tag: d.nach, mahl: Number(d.m) })));
    if (speichern()) { zeige(); melde(`${MAHLZEITEN[d.m]} ${d.nach === L.tagKey() ? "für heute " : ""}eingetragen.`); }
  },
  schnell: d => { const { name, g, kcal, p, c, f } = treffer[d.i]; S.essen.push({ id: id(), tag, zeit: jetzt(), name, g, kcal, p, c, f, mahl: mahlJetzt() }); if (speichern()) { zeige(); melde(`${name} eingetragen.`); } },
  spanne: d => { spanne = Number(d.v); zeige(); },
  zielanpassen: d => { const { gesperrt, ...z } = L.ziel({ ...S.profil, kg: L.trend(S.gewicht).at(-1).trend }, undefined, Number(d.v)); S.ziele = z; if (speichern()) { zeige(); melde(`Dein neues Tagesziel: ${fmt(z.kcal)} kcal.`); } },
  appfarbe: d => { S.einst.farbe = d.v; speichern(); aussehen(); document.querySelectorAll("[data-a=appfarbe]").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === d.v)); },
  pauseueberall: () => { S.plaene = S.plaene.map(p => ({ ...p, ueb: p.ueb.map(u => u.einheit === "min" ? u : { ...u, pause: S.einst.pause }) })); if (speichern()) melde(`Alle Übungen haben jetzt ${L.uhr(S.einst.pause)} Min. Pause.`); },
  tab: d => { if (altes && !confirm("Deine Änderungen am alten Training verwerfen?")) return; if (fenster.open) fenster.close(); planId = altes = null; tab = d.v; zeige(); scrollTo(0, 0); },
  zu: () => fenster.close(),
  tagweiter: d => { const t = vonTag(tag); t.setDate(t.getDate() + Number(d.v)); tag = L.tagKey(t); zeige(); },
  bearbeiten: d => eintragFenster(S.essen.find(e => e.id === d.v)),
  eintragweg: () => { S.essen = S.essen.filter(e => e.id !== offen.id); speichern(); fenster.close(); zeige(); },
  suche: d => { mahlMerken(d); const m = mahl === null ? "" : `data-m="${mahl}"`; oeffne("suche", `${kopf(mahl === null ? "Suchen oder eintragen" : MAHLZEITEN[mahl])}${mahl === null ? "" : `<div class="reihe"><button data-a="ki" ${m}>${KAMERA}Foto</button><button data-a="barcode" ${m}>Barcode</button></div>`}<form data-f="suche"><input name="q" id="q" placeholder="z. B. Magerquark" aria-label="Lebensmittel" autocomplete="off" maxlength="80"><div class="reihe"><button class="haupt">Suchen</button><button type="button" data-a="selbst">Selbst eintragen</button></div></form><div id="treffer">${trefferListe(bekannt(""))}</div>`); },
  selbst: () => eintragFenster({ name: $("#q").value.trim(), g: 100 }),
  nimm: d => { const e = treffer[d.i]; eintragFenster({ name: e.name, g: e.g, kcal: e.kcal, p: e.p, c: e.c, f: e.f }); },
  barcode: d => { mahlMerken(d); barcode(); }, ki: d => { mahlMerken(d); kiFenster(); },
  kistart: async () => {
    if (!ki.fotos.length && !ki.text.trim()) return melde("Mach zuerst ein Foto oder beschreib die Mahlzeit.");
    const lauf = ki; lauf.laeuft = true; lauf.fehler = ""; kiFenster();
    try { lauf.ergebnis = await geminiFragen(lauf.fotos, lauf.text.trim()); }
    catch (e) { lauf.fehler = KIFEHLER[e.message] || KIFEHLER.fehler; }
    lauf.laeuft = false;
    if (fenster.dataset.art === "ki") kiFenster(); else melde(lauf.fehler || "Deine Foto-Analyse ist fertig.");
  },
  zutatweg: d => { ki.ergebnis.zutaten.splice(d.i, 1); kiFenster(); },
  kineu: () => { ki = kiLeer(); kiFenster(); },
  kieintragen: () => {
    const zeit = jetzt();
    S.essen.push(...ki.ergebnis.zutaten.filter(z => z.g > 0).map(({ name, g, kcal, p, c, f }) => ({ id: id(), tag, zeit, name, g, kcal, p, c, f, mahl: mahlJetzt() })));
    if (!speichern()) return;
    ki = kiLeer(); fenster.close(); zeige(); melde("Eingetragen.");
  },
  keyholen: async () => {
    const k = await keyAusPlattenkiste().catch(() => "");
    if (!k) return melde("In der Plattenkiste auf diesem Gerät ist kein Schlüssel gespeichert.");
    const imFenster = fenster.open;
    S.key = k; speichern(); zeige(); if (imFenster) kiFenster(); melde("Schlüssel übernommen.");
  },
  gewichtweg: d => { if (confirm("Diesen Eintrag löschen?")) { S.gewicht = S.gewicht.filter(g => g.tag !== d.v); speichern(); zeige(); } },
  sichern: () => {
    const { aktiv, pause, gesichert, ...daten } = S, a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: "eisenkiste", am: Date.now(), daten })], { type: "application/json" }));
    a.download = `eisenkiste-${L.tagKey()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    S.gesichert = Date.now(); speichern(); zeige();
  },
};
document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b) A[b.dataset.a](b.dataset, b); });

/* ---------- Formulare und Eingaben ---------- */
const setzeGewicht = kg => { S.gewicht = [...S.gewicht.filter(g => g.tag !== L.tagKey()), { tag: L.tagKey(), kg }]; };
const F = {
  ...TF,
  eintrag: f => {
    const w = eintragWerte();
    if (!w.g || w.kcal === null) return melde("Menge und Kalorien müssen Zahlen sein.");
    const e = { id: offen.id || id(), tag: offen.tag || tag, zeit: offen.zeit || jetzt(), name: f.name.value.trim(), mahl: Number(f.mahl.value), ...w };
    if (offen.id) S.essen = S.essen.map(x => x.id === e.id ? e : x); else S.essen.push(e);
    if (speichern()) { fenster.close(); zeige(); }
  },
  suche: async f => {
    const q = f.q.value.trim(); if (!q) return;
    const ziel = $("#treffer"); ziel.innerHTML = `<div class="laeuft"><i></i></div>`;
    try {
      const j = await hole("https://search.openfoodfacts.org/search?langs=de&page_size=20&fields=code,product_name,product_name_de,brands,nutriments&q=" + encodeURIComponent(q));
      const liste = (j?.hits || []).map(L.produkt).filter(p => p.name && p.kcal != null);
      ziel.innerHTML = liste.length ? trefferListe(liste) : `<p>Nichts gefunden. Trag es selbst ein oder beschreib es in der Foto-Analyse.</p>`;
    } catch { ziel.innerHTML = `<p>${HOLFEHLER}</p>`; }
  },
  code: f => produktHolen(f.code.value.trim()),
  wiegen: f => { const kg = L.num(f.kg.value); if (!(kg >= 25 && kg <= 350)) return melde("Bitte ein Gewicht in kg eintragen, zum Beispiel 78,4."); setzeGewicht(kg); speichern(); zeige(); },
  rechnen: f => {
    const p = { sex: f.sex.value, geb: L.num(f.geb.value), cm: L.num(f.cm.value), akt: L.num(f.akt.value), richtung: f.richtung.value }, kg = L.num(f.kg.value), jahr = new Date().getFullYear();
    if (!(p.geb >= jahr - 100 && p.geb <= jahr - 12 && p.cm >= 120 && p.cm <= 230 && kg >= 25 && kg <= 350)) return melde("Bitte Geburtsjahr, Größe und Gewicht prüfen.");
    const { gesperrt, ...z } = L.ziel({ ...p, kg });
    if (kg !== letztesGewicht()) setzeGewicht(kg);
    S.profil = p; S.ziele = z; speichern(); zeige();
    melde(gesperrt ? "Unter 18 oder bei niedrigem Gewicht rechnet die App kein Defizit. Dein Ziel ist, das Gewicht zu halten." : `Dein Ziel: ${fmt(z.kcal)} kcal am Tag.`);
  },
  ziele: f => {
    const z = Object.fromEntries(["kcal", "p", "c", "f"].map(k => [k, L.num(f[k].value)]));
    if (!z.kcal || Object.values(z).includes(null)) return melde("Bitte überall Zahlen eintragen.");
    S.ziele = z; speichern(); melde("Ziel gespeichert.");
  },
  key: async f => {
    S.key = f.key.value.trim(); speichern(); if (!S.key) return zeige();
    try { const r = await fetch(GEMINI, { headers: { "x-goog-api-key": S.key }, signal: AbortSignal.timeout(15000) }); melde(r.ok ? "Der Schlüssel funktioniert." : r.status === 429 ? "Gespeichert. Google bremst gerade, versuch es später." : KIFEHLER.key); }
    catch { melde("Gespeichert, aber ohne Internet nicht getestet."); }
  },
};
document.addEventListener("submit", e => { e.preventDefault(); F[e.target.dataset.f](e.target.elements, e.target); });

document.addEventListener("input", e => {
  const t = e.target, d = t.dataset;
  if (d.satz) { quelle(d.wo).ueb[d.i].saetze[d.j][d.satz] = t.value; speichern(); }
  else if (t.id === "planname") { plan(planId).name = t.value.trim() || "Plan"; speichern(); }
  else if (t.id === "wahlq") { wahlZustand.q = t.value; wahlListe(); }
  else if (t.id === "scheibenkg") scheibenZeigen();
  else if (t.id === "kitext") ki.text = t.value;
  else if (t.id === "q") $("#treffer").innerHTML = trefferListe(bekannt(t.value));
  else if (d.menge) { const z = ki.ergebnis.zutaten[d.menge]; z.g = z.min = z.max = Math.min(5000, L.num(t.value) ?? 0); $("#zk" + d.menge).textContent = fmt(L.portion(z).kcal); $("#kisumme").innerHTML = kiSumme(); }
  else if (t.closest("[data-f=eintrag]")) gesamt();
});

document.addEventListener("change", async e => {
  if (e.target.id === "wahlgeraet") { wahlZustand.geraet = e.target.value; return wahlListe(); }
  const ek = e.target.dataset.e;
  if (ek) { S.einst[ek] = { boolean: e.target.checked, number: Number(e.target.value), string: e.target.value }[typeof L.STANDARD[ek]]; speichern(); aussehen(); if (ek === "stange") scheibenZeigen(); return wachhalten(); }
  const art = e.target.dataset.c, dateien = [...(e.target.files || [])]; if (!art || !dateien.length) return;
  e.target.value = "";
  if (art === "foto") {
    try { for (const d of dateien.slice(0, 4 - ki.fotos.length)) ki.fotos.push(await verkleinern(d)); }
    catch { melde("Dieses Bild lässt sich nicht öffnen. Nimm ein anderes."); }
    ki.ergebnis = null; ki.fehler = ""; if (fenster.dataset.art === "ki") kiFenster();
  } else {
    let neu;
    try { neu = L.sicherung(JSON.parse(await dateien[0].text())); } catch { return melde("Das ist keine gültige Eisenkiste-Sicherung."); }
    if (!confirm(`Sicherung mit ${neu.trainings.length} Trainings und ${neu.essen.length} Mahlzeiten-Einträgen einspielen? Sie ersetzt alles, was jetzt in der App steht.`)) return;
    const alt = S; S = { ...leer(), ...neu, key: neu.key || alt.key, gesichert: alt.gesichert, aktiv: alt.aktiv };
    if (speichern()) { aussehen(); zeige(); melde("Sicherung eingespielt."); } else S = alt;
  }
});

/* ---------- Start ---------- */
aussehen(); zeige(); pauseTakt(); setInterval(pauseTakt, 250); wachhalten(); vorladen();
addEventListener("popstate", () => { if (planId) { planId = null; zeige(); scrollTo(0, 0); } });
document.addEventListener("visibilitychange", wachhalten);
// Nach Mitternacht nicht versehentlich auf gestern eintragen.
let gestartet = L.tagKey();
document.addEventListener("visibilitychange", () => { const h = L.tagKey(); if (!document.hidden && h !== gestartet) { gestartet = tag = h; zeige(); } });
navigator.storage?.persist?.();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
if (S.essen.length + S.trainings.length > 20 && Date.now() - S.gesichert > 30 * 864e5) melde("Zeit für eine Sicherung: unter Profil auf „Sichern“ tippen.");
