"use strict";
// Wochenplan, Plan-Editor, Übungsauswahl, laufendes Training und Pausentimer. Wird vor app.js geladen.
const FARBEN = { koralle: "Koralle", gruen: "Grün", blau: "Blau", lila: "Lila", pink: "Pink", petrol: "Petrol" }; // Farbwerte je Design stehen als --f-… in index.html
const farbe = k => `var(--f-${FARBEN[k] ? k : "gruen"})`;
const TAGE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], TAGELANG = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const GRUPPEN = Object.keys(ROH);
const alleUebungen = () => [...S.eigene, ...UEBUNGEN];
const findeUebung = name => alleUebungen().find(u => u.name === name) || { name, gruppe: "Ganzkörper", geraet: "", einheit: "wdh" };
const EINHEIT = { wdh: ["kg", "Wdh."], sek: ["kg", "Sek."], min: ["km", "Min."] };
const satzText = (s, e = "wdh") => (s.auf ? "Aufwärmen " : "") + (s.kg ? fmt(s.kg, 2) + " " + EINHEIT[e][0] + (e === "wdh" ? " × " : ", ") : "") + fmt(s.wdh) + (e === "wdh" && s.kg ? "" : " " + EINHEIT[e][1]);
// Gleiche Sätze hintereinander zusammenfassen: „3 Mal 80 kg × 8“
const saetzeText = u => u.saetze.map(s => satzText(s, u.einheit)).reduce((r, t) => { if (r.at(-1)?.t === t) r.at(-1).n++; else r.push({ t, n: 1 }); return r; }, []).map(x => (x.n > 1 ? x.n + " Mal " : "") + x.t).join(" · ");

/* ---------- Bilder ---------- */
// Titelfigur: Grundbild plus je Muskelgruppe eine Leuchtschicht. Nicht jede Gruppe ist von beiden Seiten zu sehen.
const SCHICHTEN = { "Brust": ["brust", 1, 0], "Rücken": ["ruecken", 0, 1], "Schultern": ["schultern", 1, 1], "Bizeps": ["bizeps", 1, 0], "Trizeps": ["trizeps", 0, 1], "Unterarme": ["unterarme", 1, 1], "Bauch": ["bauch", 1, 0], "Beine vorne": ["beine-vorne", 1, 0], "Beine hinten": ["beine-hinten", 0, 1], "Po": ["po", 0, 1], "Waden": ["waden", 0, 1] };
function figur(gruppen, vonHinten) {
  const l = [].concat(gruppen).flatMap(g => SCHICHTEN[g] ? [SCHICHTEN[g]] : ["Brust", "Bauch", "Beine vorne"].map(x => SCHICHTEN[x]));
  const seite = vonHinten ?? l.filter(x => x[2]).length > l.filter(x => x[1]).length ? 2 : 1, name = seite === 2 ? "hinten" : "vorn";
  const beine = l.length && l.filter(x => /beine|po|waden/.test(x[0])).length > l.length / 2;
  return `<span class="figur${beine ? " beine" : ""}" aria-hidden="true">${[name, ...new Set(l.filter(x => x[seite]).map(x => name + "-" + x[0]))].map(n => `<img src="bilder/titel/${n}.webp" alt="">`).join("")}</span>`;
}
const mini = u => { const b = BILDER[u.name]; return b ? `<i class="mini" style="background-position:${b[1] % 20 / 19 * 100}% ${Math.floor(b[1] / 20) / (KLEINZEILEN - 1) * 100}%"></i>` : `<i class="mini leer">${figur(u.gruppe)}</i>`; };
const MUSKEL = { brust: "Brust", lat: "breiter Rücken", mitte: "oberer Rücken", nacken: "Nacken", unten: "unterer Rücken", schulter: "Schultern", schulterh: "hintere Schultern", bizeps: "Bizeps", trizeps: "Trizeps", unterarm: "Unterarme", bauch: "Bauch", seite: "seitlicher Bauch", quad: "vordere Oberschenkel", innen: "innere Oberschenkel", ham: "hintere Oberschenkel", po: "Po", wade: "Waden", schienbein: "Schienbein", huefte: "seitlicher Po" };
const GRUPPE = { brust: "Brust", lat: "Rücken", mitte: "Rücken", nacken: "Rücken", unten: "Rücken", schulter: "Schultern", schulterh: "Schultern", bizeps: "Bizeps", trizeps: "Trizeps", unterarm: "Unterarme", bauch: "Bauch", seite: "Bauch", quad: "Beine vorne", innen: "Beine vorne", ham: "Beine hinten", po: "Po", huefte: "Po", wade: "Waden", schienbein: "Waden" };
const gruppenVon = name => { const b = BILDER[name], u = findeUebung(name), g = t => t.split(" ").filter(Boolean).map(m => GRUPPE[m]); return u.einheit === "min" ? { haupt: [], hilf: [] } : b ? { haupt: g(b[3]), hilf: g(b[4]) } : { haupt: SCHICHTEN[u.gruppe] ? [u.gruppe] : [], hilf: [] }; };
const muskeln = t => `<span class="marken">${t.split(" ").filter(Boolean).map(m => `<span>${MUSKEL[m]}</span>`).join("")}</span>`;
// Bilder der eigenen Pläne schon vorher holen, damit sie im Gym auch ohne Netz da sind.
const geholt = new Set();
function vorladen() {
  if (navigator.connection?.saveData) return;
  for (const u of [...S.plaene, S.aktiv].flatMap(p => p?.ueb || [])) { const b = BILDER[u.name]; if (b && !geholt.has(b[0])) { geholt.add(b[0]); fetch(`bilder/${b[0]}.webp`).catch(() => geholt.delete(b[0])); } }
}
function uebInfo(name, inWahl) {
  const u = findeUebung(name), b = BILDER[name], a = ANLEITUNG[name], an = inWahl && wahlZustand.an.has(name);
  if (inWahl && fenster.dataset.art === "wahl") wahlZustand.scroll = fenster.scrollTop;
  oeffne(inWahl ? "wahlinfo" : "info", `<div class="kopf schwebt">${inWahl ? '<button class="schlicht" data-a="wahlzurueck">‹ Zurück</button>' : "<span></span>"}<button class="schlicht" data-a="zu">Schließen</button></div>
    ${b ? `<button class="buehne" data-a="film" aria-label="Bewegung anhalten oder abspielen">${mini(u)}<i class="film${["", " kreis", " lang"][b[2]]}" style="background-image:url(bilder/${b[0]}.webp)"></i></button>` : `<div class="buehne eigen">${figur(u.gruppe)}</div>`}
    <h2 class="infotitel">${esc(name)}</h2><p class="leise">${esc([u.gruppe, u.geraet].filter(Boolean).join(", "))}</p>
    ${b ? `<div class="muskeln"><p class="an"><b>Trainiert</b>${muskeln(b[3])}</p>${b[4] ? `<p><b>Hilft mit</b>${muskeln(b[4])}</p>` : ""}</div>` : ""}
    ${a ? `<p>${esc(a.hinweis)}</p><h3>So geht’s</h3><ol class="schritte">${a.schritte.map(x => `<li>${esc(x)}</li>`).join("")}</ol><h3>Achte darauf</h3><ul class="tipps">${a.tipps.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>Das ist deine eigene Übung. Dafür gibt es keine Anleitung.</p>`}
    ${inWahl ? `<div class="wahlfuss"><button class="haupt voll" data-a="wahlinfo" data-v="${esc(name)}">${an ? "Wieder entfernen" : "Übung auswählen"}</button></div>` : ""}`);
}

/* ---------- Woche ---------- */
const plan = v => S.plaene.find(p => p.id === v);

function woche() {
  const heute = L.wochentag();
  return `<div class="woche">${TAGE.map((t, i) => {
    const d = L.montag(); d.setDate(d.getDate() + i);
    const p = plan(S.woche[i]), da = S.trainings.some(x => L.tagKey(new Date(x.start)) === L.tagKey(d));
    return `<button data-a="tagplan" data-v="${i}" class="${i === heute ? "heute" : ""}" aria-label="${TAGELANG[i]}: ${p ? esc(p.name) : "Ruhetag"}${da ? ", trainiert" : ""}"><span>${t}</span><b class="${p || da ? "" : "frei"}" ${p || da ? `style="background:${farbe(p?.farbe)}"` : ""}>${da ? "✓" : p ? esc([...p.name][0]) : ""}</b><small>${p ? esc(p.name) : "frei"}</small></button>`;
  }).join("")}</div>`;
}
const lang = n => n.length > 11 ? ' class="lang"' : ""; // lange Namen kleiner, damit sie nicht in die Figur ragen
function heuteKarte() {
  if (S.aktiv) return `<section class="held" style="--pf:${farbe(plan(S.aktiv.plan)?.farbe)}"><p>Training läuft</p><h2>${esc(S.aktiv.name)}</h2><p>${S.aktiv.ueb.flatMap(u => u.saetze).filter(s => s.fertig).length} Sätze geschafft</p><button data-a="tab" data-v="training">Weiter trainieren</button></section>`;
  const p = plan(S.woche[L.wochentag()]), da = S.trainings.find(t => L.tagKey(new Date(t.start)) === L.tagKey());
  if (da) return `<section class="held" style="--pf:${farbe(plan(da.plan)?.farbe)}">${figur(da.ueb.map(u => findeUebung(u.name).gruppe))}<p>Für heute geschafft</p><h2${lang(da.name)}>${esc(da.name)}</h2><p>${da.ueb.flatMap(u => u.saetze).length === 1 ? "1 Satz" : da.ueb.flatMap(u => u.saetze).length + " Sätze"} in ${dauer(da)} Stark!</p></section>`;
  if (!p) return `<section class="held ruhe"><p>Heute</p><h2>Ruhetag</h2><p>Erholung gehört dazu. Lust auf mehr?</p><button data-a="tab" data-v="training">Trotzdem trainieren</button></section>`;
  return `<section class="held" style="--pf:${farbe(p.farbe)}">${figur(p.ueb.map(u => findeUebung(u.name).gruppe))}<p>Heute steht an</p><h2${lang(p.name)}>${esc(p.name)}</h2><p>${p.ueb.length} Übungen, ${p.ueb.flatMap(u => u.saetze).length} Sätze</p>
    <button data-a="start" data-v="${esc(p.id)}">Los geht’s</button></section>`;
}
const dauer = t => `${Math.max(1, Math.round((t.ende - t.start) / 6e4))} Min.`;

/* ---------- Trainingsseite ---------- */
let planId = null; // offener Plan im Editor
let altes = null; // Kopie eines vergangenen Trainings, das gerade geändert wird
let monat = 0; // Kalender: 0 = dieser Monat, -1 = der davor
function muskelWoche() {
  const seit = +L.montag(), r = L.muskelsaetze(S.trainings.filter(t => t.start >= seit), gruppenVon), l = Object.keys(SCHICHTEN).filter(g => r[g]).sort((a, b) => r[b] - r[a]);
  if (!l.length) return "";
  const offen = Object.keys(SCHICHTEN).filter(g => !r[g]);
  return `<h2>Deine Muskeln diese Woche</h2><section class="kasten"><div class="muskelwoche"><div>${figur(l, false)}${figur(l, true)}</div><ul>${l.map(g => `<li><span>${g}</span><b class="zahl">${fmt(r[g], 1)}</b><div class="balken"><i style="width:${Math.min(100, r[g] * 10)}%"></i></div></li>`).join("")}</ul></div>
    <p class="leise">Sätze je Muskel, Hilfsmuskeln zählen halb. Ein voller Balken sind 10 Sätze, ein guter Richtwert zum Aufbauen.${offen.length ? ` Noch offen: ${offen.join(", ")}.` : ""}</p></section>`;
}
function kalender() {
  const a = new Date(); a.setHours(0, 0, 0, 0); a.setMonth(a.getMonth() + monat, 1);
  const tage = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate(), serie = L.serie(S.trainings), heute = L.tagKey();
  const liste = S.trainings.filter(t => { const d = new Date(t.start); return d.getMonth() === a.getMonth() && d.getFullYear() === a.getFullYear(); }).sort((x, y) => y.start - x.start);
  return `<h2>Vergangene Trainings</h2><section class="kasten"><div class="kopf"><button class="schlicht gross" data-a="monat" data-v="-1" aria-label="Monat zurück">‹</button><h3>${a.toLocaleDateString("de-DE", { month: "long", year: "numeric" })}</h3><button class="schlicht gross" data-a="monat" data-v="1" aria-label="Monat vor" ${monat ? "" : "disabled"}>›</button></div>
    <div class="kalender">${TAGE.map(t => `<small>${t}</small>`).join("")}${"<i></i>".repeat(L.wochentag(a))}${Array.from({ length: tage }, (_, i) => { const k = L.tagKey(new Date(a.getFullYear(), a.getMonth(), i + 1)), t = liste.find(x => L.tagKey(new Date(x.start)) === k); return `<span class="${k === heute ? "heute" : ""}" ${t ? `style="background:${farbe(plan(t.plan)?.farbe)};color:var(--tinte)" aria-label="${i + 1}. trainiert"` : ""}>${i + 1}</span>`; }).join("")}</div>
    <p class="leise">${liste.length === 1 ? "1 Training" : liste.length + " Trainings"} in diesem Monat${serie > 1 ? `, ${serie} Wochen in Folge dabei` : ""}.</p></section>
  ${liste.map(t => `<details class="kasten"><summary><span><b>${esc(t.name)}</b><br><span class="leise">${datum(t.start, { weekday: "short", day: "numeric", month: "short" })}, ${dauer(t)}</span></span><span aria-hidden="true">▾</span></summary>
    ${t.ueb.map(u => `<p><b>${esc(u.name)}</b><br>${saetzeText(u)}</p>`).join("")}<div class="reihe"><button data-a="start" data-t="${esc(t.id)}">Nochmal</button><button data-a="aendern" data-v="${esc(t.id)}">Ändern</button></div><button class="weg voll" data-a="trainingweg" data-v="${esc(t.id)}">Training löschen</button></details>`).join("")}`;
}
function seiteAltes() {
  return `<div class="kopf"><button class="schlicht" data-a="altzu">‹ Abbrechen</button><button class="haupt" data-a="altfertig">Speichern</button></div>
  <h1>${esc(altes.name)}</h1><p class="leise">${datum(altes.start, { dateStyle: "full" })}</p>${altes.ueb.map((u, i) => uebKarte("alt", u, i)).join("")}
  <button class="voll" data-a="waehlen" data-wo="alt">Übungen hinzufügen</button>`;
}
function seiteTraining() {
  vorladen();
  if (S.aktiv) return seiteAktiv();
  if (altes) return seiteAltes();
  if (planId && plan(planId)) return seitePlan(plan(planId));
  const namen = [...new Set(S.trainings.flatMap(t => t.ueb.map(u => u.name)))].sort((a, b) => a.localeCompare(b, "de"));
  return `<h1>Training</h1>${woche()}<p class="leise">Tippe auf einen Tag, um deinen Plan dafür zu wählen.</p>
  <h2>Deine Pläne</h2>
  ${S.plaene.map(p => { const tage = TAGE.filter((_, i) => S.woche[i] === p.id);
    return `<section class="kasten plankarte" style="--pf:${farbe(p.farbe)}"><button class="planoeffnen" data-a="plan" data-v="${esc(p.id)}">${figur(p.ueb.map(u => findeUebung(u.name).gruppe))}<span><h3>${esc(p.name)}</h3><span class="leise">${tage.length ? tage.join(", ") : "Kein fester Tag"}<br>${p.ueb.length} Übungen, ${p.ueb.flatMap(u => u.saetze).length} Sätze</span></span><span class="pfeil" aria-label="Bearbeiten">Ändern</span></button>
    ${p.ueb.length ? `<div class="vorschau">${p.ueb.slice(0, 5).map(u => `<button data-a="uebinfo" data-v="${esc(u.name)}" aria-label="${esc(u.name)}: Anleitung">${mini(findeUebung(u.name))}</button>`).join("")}${p.ueb.length > 5 ? `<span class="leise">+${p.ueb.length - 5}</span>` : ""}</div>` : ""}
    <button class="voll" data-a="start" data-v="${esc(p.id)}" ${p.ueb.length ? "" : "disabled"}>Starten</button></section>`; }).join("")}
  <div class="reihe"><button data-a="plan" data-v="">Neuer Plan</button><button data-a="start" data-v="">Freies Training</button></div>
  ${muskelWoche()}
  ${namen.length ? `<h2>Fortschritt</h2><div class="kasten"><ul class="liste">${namen.map(n => { const v = L.verlauf(S.trainings, n); if (!v.length) return ""; const b = Math.max(...v.map(x => x.y));
    return `<li><button class="zeile" data-a="fortschritt" data-v="${esc(n)}"><span>${esc(n)}<small>${v.length} Mal trainiert</small></span><span class="zahl">${fmt(b, 1)} ${v[0].mitKg ? "kg" : EINHEIT[v[0].einheit][1]}</span></button></li>`; }).join("")}</ul></div>
    <p class="leise">Bei Übungen mit Gewicht ist das dein geschätztes Maximum für eine Wiederholung.</p>
  ${kalender()}` : ""}`;
}

/* ---------- Sätze, gemeinsam für Plan und laufendes Training ---------- */
const quelle = wo => wo === "aktiv" ? S.aktiv : wo === "alt" ? altes : plan(planId);
const eingabe = v => v ? String(v).replace(".", ",") : "";
function satzZeile(wo, i, j, s, e, nr) {
  const teil = (k, name) => `<span class="stufe"><button data-a="stufe" data-wo="${wo}" data-i="${i}" data-j="${j}" data-k="${k}" data-v="-1" aria-label="${name} weniger">−</button><input inputmode="decimal" data-satz="${k}" data-wo="${wo}" data-i="${i}" data-j="${j}" value="${esc(eingabe(s[k]))}" placeholder="–" aria-label="Satz ${j + 1}, ${name}"><button data-a="stufe" data-wo="${wo}" data-i="${i}" data-j="${j}" data-k="${k}" data-v="1" aria-label="${name} mehr">+</button></span>`;
  return `<div class="satz ${s.fertig ? "fertig" : ""}"><button class="nr" data-a="aufsatz" data-wo="${wo}" data-i="${i}" data-j="${j}" aria-pressed="${!!s.auf}" aria-label="${s.auf ? "Aufwärmsatz, zum normalen Satz machen" : `Satz ${nr}, zum Aufwärmsatz machen`}">${s.auf ? "A" : nr}</button>${teil("kg", EINHEIT[e][0])}${teil("wdh", EINHEIT[e][1])}
    ${wo === "aktiv" ? `<button class="haken" data-a="haken" data-i="${i}" data-j="${j}" aria-pressed="${!!s.fertig}" aria-label="Satz ${j + 1} geschafft">✓</button>` : `<button class="schlicht" data-a="satzweg" data-wo="${wo}" data-i="${i}" data-j="${j}" aria-label="Satz ${j + 1} löschen">✕</button>`}</div>`;
}
function uebKarte(wo, u, i, anzahl) {
  const vor = wo === "aktiv" ? L.arbeit(L.letzte(S.trainings, u.name)) : [], f = findeUebung(u.name), notiz = S.notizen[u.name], gruppe = u.super && quelle(wo).ueb[i + 1];
  const tipp = vor.length && S.einst.steigern && u.einheit === "wdh" && !L.arbeit(u.saetze).some(s => s.fertig) && L.steigern(vor, S.einst.wdh, S.einst.schritt), t0 = tipp && tipp.saetze[0];
  const uebernommen = tipp && L.arbeit(u.saetze).every((s, j) => { const t = tipp.saetze[j] || tipp.saetze.at(-1); return (L.num(s.kg) ?? 0) === t.kg && L.num(s.wdh) === t.wdh; });
  return `<section class="kasten uebkarte"><div class="uebkopf"><button class="uebbild" data-a="uebinfo" data-v="${esc(u.name)}">${mini(f)}<span><h3>${esc(u.name)}</h3><small>${esc([f.gruppe, f.geraet].filter(Boolean).join(", "))}</small><small class="gehts">So geht’s</small></span></button>
      <button class="schlicht" data-a="uebmenue" data-wo="${wo}" data-i="${i}" aria-label="${esc(u.name)}: Notiz, Scheiben, Aufwärmen und mehr">⋯</button></div>
    ${notiz ? `<button class="notiz" data-a="uebmenue" data-wo="${wo}" data-i="${i}">${esc(notiz)}</button>` : ""}
    ${vor.length ? `<p class="vorher">Letztes Mal: ${saetzeText({ ...u, saetze: vor })}</p>` : ""}
    ${tipp && !uebernommen ? `<button class="tipp" data-a="steigern" data-i="${i}"><span>${tipp.schwerer ? `Heute mehr: ${satzText(t0)}` : "Versuch heute 1 Wiederholung mehr"}</span><b>Übernehmen</b></button>` : ""}
    <div class="satz kopfzeile" aria-hidden="true"><span></span><span>${EINHEIT[u.einheit][0]}</span><span>${EINHEIT[u.einheit][1]}</span><span></span></div>
    ${u.saetze.map((s, j) => satzZeile(wo, i, j, s, u.einheit, L.arbeit(u.saetze.slice(0, j)).length + 1)).join("")}
    <div class="satzfuss"><button data-a="satzplus" data-wo="${wo}" data-i="${i}">+ Satz</button>
      ${wo === "alt" ? "" : gruppe ? `<span class="leise">Keine Pause</span>` : `<span class="pausenwahl"><button data-a="pausewert" data-wo="${wo}" data-i="${i}" data-v="-15" aria-label="Pause kürzer">−</button><span>Pause <b>${u.pause ? L.uhr(u.pause) : "aus"}</b></span><button data-a="pausewert" data-wo="${wo}" data-i="${i}" data-v="15" aria-label="Pause länger">+</button></span>`}</div></section>${gruppe ? `<p class="supersatz">Supersatz: direkt weiter mit ${esc(gruppe.name)}</p>` : ""}`;
}

function seitePlan(p) {
  return `<div class="kopf"><button class="schlicht" data-a="planzu">‹ Zurück</button><button class="haupt" data-a="planzu">Fertig</button></div>
  <section class="held klein" style="--pf:${farbe(p.farbe)}"><label for="planname">Name</label><input id="planname" value="${esc(p.name)}" maxlength="40" autocomplete="off">
    <div class="farben" role="group" aria-label="Farbe">${Object.entries(FARBEN).map(([k, n]) => `<button data-a="planfarbe" data-v="${k}" style="background:${farbe(k)}" aria-label="${n}" aria-pressed="${p.farbe === k}"></button>`).join("")}</div></section>
  <h2>Trainingstage</h2><div class="chips">${TAGE.map((t, i) => { const an = S.woche[i] === p.id, belegt = !an && plan(S.woche[i]); return `<button data-a="plantag" data-v="${i}" aria-pressed="${an}" aria-label="${TAGELANG[i]}${belegt ? ", bisher " + esc(belegt.name) : ""}">${t}</button>`; }).join("")}</div>
  <h2>Übungen</h2>${p.ueb.length ? p.ueb.map((u, i) => uebKarte("plan", u, i)).join("") : `<p class="leise">Noch leer. Such dir aus ${alleUebungen().length} Übungen deine Favoriten aus.</p>`}
  <button class="haupt voll" data-a="waehlen" data-wo="plan">Übungen hinzufügen</button>
  <button class="weg voll" data-a="planweg">Plan löschen</button>`;
}

function seiteAktiv() {
  const a = S.aktiv, alle = a.ueb.flatMap(u => u.saetze), fertig = alle.filter(s => s.fertig).length;
  return `<section class="held klein" style="--pf:${farbe(plan(a.plan)?.farbe)}"><div class="kopf"><h1>${esc(a.name)}</h1><button data-a="ende">Beenden</button></div>
    <p>${fertig} von ${alle.length} Sätzen, seit ${new Date(a.start).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })} Uhr</p><div class="balken"><i style="width:${alle.length ? fertig / alle.length * 100 : 0}%"></i></div></section>
  ${a.ueb.map((u, i) => uebKarte("aktiv", u, i)).join("")}
  <button class="voll" data-a="waehlen" data-wo="aktiv">Übungen hinzufügen</button>
  <button class="weg voll" data-a="abbrechen">Training verwerfen</button>`;
}

/* ---------- Übungen auswählen ---------- */
let wahlZustand = null;
const klein = s => s.toLowerCase().replace(/[-\s]+/g, " ");
function wahlListe() {
  const { q, gruppe, geraet, an } = wahlZustand, worte = klein(q).split(" ").filter(Boolean);
  const meine = new Set([...S.trainings, ...S.plaene].flatMap(t => t.ueb.map(u => u.name)));
  const liste = alleUebungen().filter(u => (!gruppe || (gruppe === "Meine" ? meine.has(u.name) : u.gruppe === gruppe)) && (!geraet || u.geraet === geraet) && worte.every(w => klein(`${u.name} ${u.such} ${u.gruppe} ${u.geraet}`).includes(w)));
  $("#wahlliste").innerHTML = liste.length ? liste.map(u => `<div class="wahlzeile"><button class="bildknopf" data-a="wahlbild" data-v="${esc(u.name)}" aria-label="${esc(u.name)}: Anleitung">${mini(u)}</button><button class="wahl" data-a="wahl" data-v="${esc(u.name)}" aria-pressed="${an.has(u.name)}"><span>${esc(u.name)}<small>${esc(u.gruppe)}, ${esc(u.geraet)}</small></span><b aria-hidden="true">${an.has(u.name) ? "✓" : "+"}</b></button></div>`).join("")
    : `<p class="leise">Nichts gefunden. Leg sie mit „Eigene Übung“ selbst an.</p>`;
  $("#wahlzahl").textContent = `${liste.length} Übungen`;
  wahlKnopf();
}
const wahlKnopf = () => { const n = wahlZustand.an.size, k = $("#wahlfertig"); k.disabled = !n; k.textContent = wahlZustand.tausch != null ? (n ? "Übung tauschen" : "Neue Übung antippen") : n ? `${n} ${n === 1 ? "Übung" : "Übungen"} hinzufügen` : "Übungen antippen"; };
function wahlFenster() {
  const z = wahlZustand;
  oeffne("wahl", `<div class="wahlkopf">${kopf("Übungen")}<input id="wahlq" type="search" placeholder="Suchen, z. B. Bankdrücken" aria-label="Übung suchen" autocomplete="off" value="${esc(z.q)}">
    <div class="chips rollen">${["", "Meine", ...GRUPPEN].map(g => `<button data-a="wahlgruppe" data-v="${g}" aria-pressed="${z.gruppe === g}">${g || "Alle"}</button>`).join("")}</div>
    <div class="kopf"><select id="wahlgeraet" aria-label="Gerät"><option value="">Alle Geräte</option>${[...new Set(alleUebungen().map(u => u.geraet))].sort().map(g => `<option ${z.geraet === g ? "selected" : ""}>${esc(g)}</option>`).join("")}</select><button data-a="eigene" style="flex:none">Eigene Übung</button></div>
    <span class="leise"><span id="wahlzahl"></span>. Tippe auf ein Bild für die Anleitung.</span></div><div id="wahlliste"></div><div class="wahlfuss"><button class="haupt voll" id="wahlfertig" data-a="wahlfertig"></button></div>`);
  fenster.querySelector(".rollen [aria-pressed=true]").scrollIntoView({ inline: "center", block: "nearest" });
  wahlListe();
}
function neueUebung(name) {
  const f = findeUebung(name), vor = L.letzte(S.trainings, name), std = { wdh: S.einst.wdh, sek: 45, min: 20 }[f.einheit];
  return { name, einheit: f.einheit, pause: f.einheit === "min" ? 0 : S.einst.pause, saetze: vor.length ? vor.map(s => ({ ...s })) : Array.from({ length: f.einheit === "min" ? 1 : S.einst.saetze }, () => ({ kg: 0, wdh: std })) };
}

/* ---------- Scheibenrechner ---------- */
function scheibenZeigen() {
  const kg = L.num($("#scheibenkg").value), ziel = $("#scheiben"); if (kg === null) return ziel.innerHTML = "";
  const { je, rest } = L.scheiben(kg, S.einst.stange);
  ziel.innerHTML = rest < 0 ? `<p class="hinweis">Das ist leichter als die Stange.</p>` : `<div class="hantel" aria-hidden="true"><i class="ende"></i>${[...je].reverse().map(s => `<i style="height:${44 + s * 3.4}px;width:${s > 5 ? 26 : 20}px"></i>`).join("")}<i class="stab"></i></div>
    <p><b>${je.length ? `Auf jede Seite: ${[...new Set(je)].map(s => `${je.filter(x => x === s).length} × ${fmt(s, 2)} kg`).join(", ")}` : "Nur die Stange, ohne Scheiben"}</b></p>${rest ? `<p class="leise">Genau geht es nicht auf, es fehlen ${fmt(rest, 2)} kg.</p>` : ""}`;
}

/* ---------- Pausentimer ---------- */
let klang = null, wachSperre = null;
function klangBereit() { // Browser erlauben Ton erst nach einem Antippen
  if (!S.einst.ton) return;
  try { klang ||= new AudioContext(); klang.resume(); } catch {}
}
function signal() {
  if (S.einst.vibration) navigator.vibrate?.([250, 120, 250, 120, 400]);
  if (!S.einst.ton || !klang) return;
  [660, 660, 990].forEach((hz, i) => {
    const o = klang.createOscillator(), g = klang.createGain(), t = klang.currentTime + i * 0.24;
    o.frequency.value = hz; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g).connect(klang.destination); o.start(t); o.stop(t + 0.24);
  });
}
function pauseStart(sek) { S.pause = sek > 0 ? { bis: Date.now() + sek * 1000, dauer: sek } : null; speichern(); pauseTakt(); }
function pauseTakt() {
  const el = $("#pause"), p = S.pause;
  el.hidden = !p; document.body.classList.toggle("mitpause", !!p);
  if (!p) return;
  const rest = Math.ceil((p.bis - Date.now()) / 1000);
  if (rest <= 0) {
    pauseStart(0);
    if (rest > -30) signal(); // nach langer Unterbrechung nicht mehr nachträglich klingeln
    return melde("Pause vorbei. Auf zum nächsten Satz!");
  }
  $("#pausezeit").textContent = L.uhr(rest); $("#pausebalken").style.width = Math.min(100, rest / p.dauer * 100) + "%";
}
async function wachhalten() {
  const soll = !!S.aktiv && S.einst.wach && !document.hidden;
  if (soll && (!wachSperre || wachSperre.released)) { try { wachSperre = await navigator.wakeLock.request("screen"); } catch {} }
  else if (!soll && wachSperre) { wachSperre.release().catch(() => {}); wachSperre = null; }
}

/* ---------- Knöpfe ---------- */
const TA = {
  tagplan: d => { const i = Number(d.v); oeffne("tagplan", `${kopf(TAGELANG[i])}<p class="leise">Was trainierst du an diesem Tag?</p>${[...S.plaene, null].map(p => `<button class="wahl" data-a="tagsetzen" data-i="${i}" data-v="${esc(p?.id)}" aria-pressed="${(S.woche[i] || "") === (p?.id || "")}"><i class="punkt" style="background:${p ? farbe(p.farbe) : "var(--linie)"}"></i><span>${p ? esc(p.name) : "Ruhetag"}</span><b aria-hidden="true">${(S.woche[i] || "") === (p?.id || "") ? "✓" : ""}</b></button>`).join("")}`); },
  tagsetzen: d => { S.woche[d.i] = d.v || null; speichern(); fenster.close(); zeige(); },
  plan: d => {
    if (!d.v) { const k = Object.keys(FARBEN), p = { id: id(), name: "Neuer Plan", farbe: k[S.plaene.length % k.length], ueb: [] }; S.plaene.push(p); speichern(); planId = p.id; } else planId = d.v;
    history.pushState({}, ""); zeige(); scrollTo(0, 0); // damit die Zurück-Taste zur Übersicht führt
  },
  planzu: () => history.back(),
  planfarbe: d => { plan(planId).farbe = d.v; speichern(); zeige(); },
  plantag: d => { S.woche[d.v] = S.woche[d.v] === planId ? null : planId; speichern(); zeige(); },
  planweg: () => { if (confirm("Diesen Plan löschen? Vergangene Trainings bleiben erhalten.")) { S.plaene = S.plaene.filter(p => p.id !== planId); S.woche = S.woche.map(w => w === planId ? null : w); speichern(); history.back(); } },
  waehlen: d => { wahlZustand = { wo: d.wo, q: "", gruppe: "", geraet: "", an: new Set() }; wahlFenster(); },
  wahlgruppe: (d, b) => { wahlZustand.gruppe = d.v; b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); wahlListe(); fenster.scrollTop = 0; },
  wahl: (d, b) => { const an = wahlZustand.an, neu = !an.delete(d.v); if (neu && wahlZustand.tausch != null) { an.clear(); an.add(d.v); return wahlListe(); } if (neu) an.add(d.v); b.setAttribute("aria-pressed", neu); b.lastElementChild.textContent = neu ? "✓" : "+"; wahlKnopf(); },
  wahlbild: d => uebInfo(d.v, true),
  uebinfo: d => uebInfo(d.v),
  film: (d, b) => b.classList.toggle("halt"),
  wahlzurueck: () => { wahlFenster(); fenster.scrollTop = wahlZustand.scroll || 0; },
  wahlinfo: d => { const an = wahlZustand.an; if (!an.delete(d.v)) { if (wahlZustand.tausch != null) an.clear(); an.add(d.v); } TA.wahlzurueck(); },
  wahlfertig: () => {
    const l = quelle(wahlZustand.wo).ueb, neu = [...wahlZustand.an].map(neueUebung), i = wahlZustand.tausch;
    if (i != null) l.splice(i, 1, { ...neu[0], pause: l[i].pause, super: l[i].super }); else l.push(...neu);
    speichern(); fenster.close(); zeige();
  },
  tauschen: d => { const u = quelle(d.wo).ueb[d.i], g = findeUebung(u.name).gruppe; if (u.saetze.some(s => s.fertig)) return melde("Du hast hier schon Sätze abgehakt. Füg die andere Übung einfach dazu."); wahlZustand = { wo: d.wo, q: "", gruppe: GRUPPEN.includes(g) ? g : "", geraet: "", an: new Set(), tausch: Number(d.i) }; wahlFenster(); },
  super: d => { const u = quelle(d.wo).ueb[d.i]; u.super = !u.super; speichern(); fenster.close(); zeige(); },
  aufwaermen: d => { const u = quelle(d.wo).ueb[d.i], kg = L.num(L.arbeit(u.saetze)[0]?.kg) ?? 0, neu = L.aufwaermen(kg, S.einst.schritt); if (!neu.length) return melde("Trag zuerst dein Gewicht beim ersten Satz ein."); u.saetze = [...neu, ...u.saetze.filter(s => !s.auf || s.fertig)]; speichern(); fenster.close(); zeige(); },
  aufsatz: d => { const s = quelle(d.wo).ueb[d.i].saetze[d.j]; if (s.auf) delete s.auf; else s.auf = true; speichern(); zeige(); },
  steigern: d => { const u = S.aktiv.ueb[d.i], t = L.steigern(L.letzte(S.trainings, u.name), S.einst.wdh, S.einst.schritt).saetze; L.arbeit(u.saetze).forEach((s, j) => Object.assign(s, t[j] || t.at(-1))); speichern(); zeige(); },
  scheiben: d => { const l = L.arbeit(quelle(d.wo).ueb[d.i].saetze), s = l.find(x => !x.fertig) || l[0]; oeffne("scheiben", `${kopf("Scheiben auflegen")}<div class="gitter"><label class="feld">Gesamtgewicht in kg<input id="scheibenkg" inputmode="decimal" value="${esc(eingabe(s?.kg))}"></label>${einstWahl("stange", "Stange", [["20", "20 kg"], ["15", "15 kg"], ["10", "10 kg"], ["7.5", "7,5 kg"], ["0", "Ohne"]])}</div><div id="scheiben" aria-live="polite"></div>`); scheibenZeigen(); },
  monat: d => { monat = Math.min(0, monat + Number(d.v)); const y = scrollY; zeige(); scrollTo(0, y); },
  aendern: d => { altes = structuredClone(S.trainings.find(t => t.id === d.v)); zeige(); scrollTo(0, 0); },
  altzu: () => { altes = null; zeige(); },
  altfertig: () => {
    const ueb = altes.ueb.map(u => ({ name: u.name, einheit: u.einheit, saetze: u.saetze.map(s => ({ kg: L.num(s.kg) ?? 0, wdh: L.num(s.wdh) ?? 0, ...(s.auf && { auf: true }) })).filter(s => s.wdh > 0) })).filter(u => u.saetze.length);
    if (!ueb.length) return melde("Mindestens ein Satz muss bleiben. Zum Löschen geh zurück.");
    S.trainings = S.trainings.map(t => t.id === altes.id ? { ...t, ueb } : t);
    if (speichern()) { altes = null; zeige(); melde("Training geändert."); }
  },
  eigene: () => oeffne("eigene", `${kopf("Eigene Übung")}<form data-f="eigene"><label class="feld">Name<input name="name" required maxlength="80" value="${esc(wahlZustand.q)}"></label>
    <label class="feld">Muskelgruppe${wahl("gruppe", GRUPPEN.map(g => [g, g]), wahlZustand.gruppe)}</label><label class="feld">Was zählst du?${wahl("einheit", [["wdh", "Gewicht und Wiederholungen"], ["sek", "Gewicht und Sekunden"], ["min", "Kilometer und Minuten"]])}</label><button class="haupt voll">Anlegen</button></form>`),
  uebmenue: d => { const l = quelle(d.wo).ueb, i = Number(d.i), u = l[i], g = findeUebung(u.name).geraet, k = (a, t, aus) => `<button class="voll abstand" data-a="${a}" data-wo="${d.wo}" data-i="${i}" ${aus ? "disabled" : ""}>${t}</button>`; oeffne("menue", `${kopf(esc(u.name))}
    <form data-f="notiz" data-name="${esc(u.name)}"><label class="feld">Deine Notiz<input name="notiz" maxlength="120" value="${esc(S.notizen[u.name])}" placeholder="z. B. Sitz auf Stufe 4" autocomplete="off"></label><button class="haupt voll abstand">Notiz speichern</button></form>
    ${u.einheit === "wdh" ? k("aufwaermen", "Aufwärmsätze einfügen") : ""}${["Langhantel", "SZ-Stange", "Multipresse"].includes(g) ? k("scheiben", "Scheiben berechnen") : ""}
    ${d.wo === "alt" ? "" : k("super", u.super && l[i + 1] ? "Supersatz lösen" : "Supersatz mit der nächsten Übung", !l[i + 1])}${k("tauschen", "Andere Übung nehmen")}${[["Nach oben", -1], ["Nach unten", 1]].map(([t, v]) => `<button class="voll abstand" data-a="uebschieben" data-wo="${d.wo}" data-i="${i}" data-v="${v}" ${l[i + v] ? "" : "disabled"}>${t}</button>`).join("")}<button class="weg voll" data-a="uebweg" data-wo="${d.wo}" data-i="${i}">Übung entfernen</button><p class="leise">Tippe auf die Nummer vor einem Satz, um ihn als Aufwärmsatz zu markieren.</p>`); },
  uebschieben: d => { const l = quelle(d.wo).ueb, i = Number(d.i), k = i + Number(d.v); [l[i], l[k]] = [l[k], l[i]]; for (const x of [Math.min(i, k) - 1, i, k]) if (l[x]) l[x].super = false; speichern(); fenster.close(); zeige(); }, // Supersätze gelten nur für die alte Reihenfolge
  uebweg: d => { const l = quelle(d.wo).ueb; if (l[d.i].saetze.some(s => s.fertig) && !confirm("Übung mit abgehakten Sätzen entfernen?")) return; if (l[d.i - 1]) l[d.i - 1].super = false; l.splice(d.i, 1); speichern(); fenster.close(); zeige(); },
  satzplus: d => { const u = quelle(d.wo).ueb[d.i], l = u.saetze.at(-1) || neueUebung(u.name).saetze[0]; u.saetze.push({ kg: l.kg, wdh: l.wdh }); speichern(); zeige(); },
  satzweg: d => { quelle(d.wo).ueb[d.i].saetze.splice(d.j, 1); speichern(); zeige(); },
  stufe: (d, b) => {
    const u = quelle(d.wo).ueb[d.i], s = u.saetze[d.j], um = d.k === "kg" ? (u.einheit === "min" ? 0.5 : S.einst.schritt) : u.einheit === "sek" ? 5 : 1;
    // Leeres Feld plus: zuerst den Wert des vorigen Satzes übernehmen.
    const vor = !L.num(s[d.k]) && d.v > 0 && d.j > 0 ? L.num(u.saetze[d.j - 1][d.k]) : 0;
    s[d.k] = vor || Math.round(Math.max(0, (L.num(s[d.k]) ?? 0) + um * d.v) * 100) / 100;
    b.parentElement.querySelector("input").value = eingabe(s[d.k]); speichern();
  },
  pausewert: (d, b) => { const u = quelle(d.wo).ueb[d.i]; u.pause = Math.min(900, Math.max(0, u.pause + Number(d.v))); b.parentElement.querySelector("b").textContent = u.pause ? L.uhr(u.pause) : "aus"; speichern(); },
  start: d => {
    const alt = d.t && S.trainings.find(t => t.id === d.t), p = plan(alt ? alt.plan : d.v); planId = null; klangBereit();
    S.aktiv = { plan: p?.id || null, name: alt?.name || p?.name || "Freies Training", start: Date.now(), ueb: ((alt || p)?.ueb || []).map(u => { const vor = L.arbeit(L.letzte(S.trainings, u.name)); return { pause: S.einst.pause, ...u, saetze: u.saetze.map((s, j) => s.auf ? { ...s } : { ...s, kg: L.num(s.kg) || vor[L.arbeit(u.saetze.slice(0, j)).length]?.kg || 0 }) }; }) }; // ohne Gewicht im Plan zählt das vom letzten Mal
    speichern(); tab = "training"; zeige(); scrollTo(0, 0); wachhalten();
  },
  haken: d => {
    const u = S.aktiv.ueb[d.i], s = u.saetze[d.j];
    if (!s.fertig && !(L.num(s.wdh) > 0)) return melde(`Trag zuerst ${u.einheit === "wdh" ? "die Wiederholungen" : "die Zeit"} ein.`);
    if (!s.fertig && String(s.kg).trim() && L.num(s.kg) === null) return melde("Das Gewicht ist keine gültige Zahl.");
    s.fertig = !s.fertig; klangBereit(); speichern(); zeige();
    if (s.fertig) {
      if (S.einst.vibration) navigator.vibrate?.(40);
      const satz = x => ({ kg: L.num(x.kg) ?? 0, wdh: L.num(x.wdh) ?? 0 }), heute = u.saetze.filter(x => x.fertig && x !== s && !x.auf).map(satz);
      if (!s.auf && rekord(heute.length ? [...S.trainings, { start: 0, ueb: [{ name: u.name, einheit: u.einheit, saetze: heute }] }] : S.trainings, { start: 1, ueb: [{ name: u.name, einheit: u.einheit, saetze: [satz(s)] }] }, u.name)) melde(`Neuer Rekord bei ${u.name}!`);
      const naechste = u.super && S.aktiv.ueb[Number(d.i) + 1];
      if (naechste?.saetze.some(x => !x.fertig)) return document.querySelectorAll(".uebkarte")[Number(d.i) + 1].scrollIntoView({ behavior: "smooth", block: "center" });
      if (S.einst.autopause && u.pause && S.aktiv.ueb.some(x => x.saetze.some(y => !y.fertig))) pauseStart(u.pause);
    }
  },
  pauseplus: d => { const p = S.pause; if (!p) return; p.bis += d.v * 1000; p.dauer = Math.max(p.dauer, Math.ceil((p.bis - Date.now()) / 1000)); speichern(); pauseTakt(); },
  pauseende: () => pauseStart(0),
  pausejetzt: () => { klangBereit(); pauseStart(S.einst.pause); },
  tontest: () => { klangBereit(); signal(); if (!S.einst.ton && !S.einst.vibration) melde("Ton und Vibration sind ausgeschaltet."); },
  abbrechen: () => { if (confirm("Dieses Training wirklich verwerfen?")) { S.aktiv = null; pauseStart(0); zeige(); wachhalten(); } },
  ende: () => {
    const a = S.aktiv, ueb = a.ueb.map(u => ({ name: u.name, einheit: u.einheit, saetze: u.saetze.filter(s => s.fertig).map(s => ({ kg: L.num(s.kg) ?? 0, wdh: L.num(s.wdh) ?? 0, ...(s.auf && { auf: true }) })) })).filter(u => u.saetze.length);
    if (!ueb.length) return melde("Hake zuerst mindestens einen Satz ab.");
    const offeneSaetze = a.ueb.flatMap(u => u.saetze).filter(s => !s.fertig).length;
    if (offeneSaetze && !confirm(`Nicht abgehakte Sätze: ${offeneSaetze}. Sie werden nicht gespeichert. Training beenden?`)) return;

    const t = { id: id(), plan: a.plan, name: a.name, start: a.start, ende: Date.now(), ueb }, vorher = { trainings: S.trainings, plaene: S.plaene };
    const rekorde = [...new Set(ueb.map(u => u.name))].filter(n => rekord(S.trainings, t, n)), serie = L.serie([...S.trainings, t]);
    S.trainings = [...S.trainings, t]; S.aktiv = null; S.pause = null;
    if (S.einst.planlernen && a.plan) S.plaene = S.plaene.map(p => p.id === a.plan ? L.planLernen(p, a) : p);
    if (!speichern()) { Object.assign(S, vorher, { aktiv: a }); return; }
    pauseTakt(); wachhalten(); tab = "heute"; zeige(); scrollTo(0, 0);
    const bewegt = ueb.filter(u => u.einheit === "wdh").flatMap(u => L.arbeit(u.saetze)).reduce((x, s) => x + s.kg * s.wdh, 0);
    oeffne("geschafft", `<div class="geschafft">${figur(ueb.map(u => findeUebung(u.name).gruppe))}<h2>Stark gemacht!</h2><p>${esc(a.name)} ist im Kasten.</p>
      <div class="werte"><div><b class="zahl">${dauer(t)}</b><small>Dauer</small></div><div><b class="zahl">${ueb.flatMap(u => u.saetze).length}</b><small>${ueb.flatMap(u => u.saetze).length === 1 ? "Satz" : "Sätze"}</small></div>${bewegt ? `<div><b class="zahl">${fmt(bewegt)}</b><small>kg bewegt</small></div>` : ""}</div>
      ${rekorde.length ? `<p class="hinweis"><b>Neuer Rekord:</b> ${rekorde.map(esc).join(", ")}</p>` : ""}${serie > 1 ? `<p>${serie} Wochen in Folge dabei. Weiter so!</p>` : ""}<button class="haupt voll" data-a="zu">Fertig</button></div>`);
  },
  trainingweg: d => { if (confirm("Dieses Training endgültig löschen?")) { S.trainings = S.trainings.filter(t => t.id !== d.v); speichern(); zeige(); } },
  fortschritt: d => {
    const v = L.verlauf(S.trainings, d.v), e = v[0].mitKg ? "kg" : EINHEIT[v[0].einheit][1];
    oeffne("fortschritt", `${kopf(esc(d.v))}<p class="leise">${v[0].mitKg ? "Geschätztes Maximum für eine Wiederholung, berechnet aus deinem besten Satz." : v[0].einheit === "wdh" ? "Meiste Wiederholungen in einem Satz." : "Deine längste Zeit."}</p>${kurve(v, e)}
      <ul class="liste">${[...S.trainings].sort((a, b) => b.start - a.start).filter(t => t.ueb.some(u => u.name === d.v)).map(t => `<li class="zeile"><span>${t.ueb.filter(u => u.name === d.v).map(saetzeText).join(" · ")}<small>${datum(t.start, { dateStyle: "medium" })}</small></span></li>`).join("")}</ul>`);
  },
};
// Neuer Bestwert gegenüber den bisherigen Trainings? Beim allerersten Mal nicht.
function rekord(bisher, neu, name) {
  const best = liste => { const v = L.verlauf(liste, name); return v.length ? { y: Math.max(...v.map(x => x.y)), mitKg: v[0].mitKg } : null; };
  const a = best(bisher), b = best([neu]);
  return !!a && !!b && a.mitKg === b.mitKg && b.y > a.y;
}
const TF = {
  notiz: (f, form) => { const t = f.notiz.value.trim(), n = form.dataset.name; if (t) S.notizen[n] = t; else delete S.notizen[n]; if (speichern()) { fenster.close(); zeige(); } },
  eigene: f => {
    const name = f.name.value.trim(); if (!name) return;
    if (alleUebungen().some(u => u.name.toLowerCase() === name.toLowerCase())) return melde("Diese Übung gibt es schon.");
    S.eigene.push({ name, gruppe: f.gruppe.value, geraet: "Eigene Übung", such: "", einheit: f.einheit.value }); speichern();
    wahlZustand.an.add(name); wahlZustand.q = ""; wahlFenster();
  },
};
