# Development Plan: apps (claude/quirky-newton-sc1ov9 branch)

*Generated on 2026-12-09 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Die Übersicht über die Explainer im Katalog verbessern (Auftrag Owner, 2026-12-09):
- Die Verknüpfung zwischen Katalog und Lernlandkarte ist dünn.
- Innerhalb einer Reihe kommt man nicht von einer App zur nächsten.
- Der Balken auf der Karte im Katalog braucht viel Platz und zeigt nicht, wo die App im Lehrplan steht.
Erster Schritt: mindestens zwei Vorschläge mit Mock-up und den nötigen Änderungen am Modell. Noch keine Umsetzung.

## Key Decisions
Aus den Kommentaren des Owners am Konzept Teil 2 (2026-12-09). Die Wahl des Gesamtwegs steht noch aus.

### KD-01: Die Folge einer Reihe kommt aus der Karte (Vorschlag Owner, geprüft)
App A steht vor App B, wenn mehr Bausteine von B auf A aufbauen als umgekehrt; nur Apps derselben Reihe zählen.
Geprüft an Mathekarte und Millbrook: je 15 von 17 Apps haben eine Nachfolgerin, kein Kreis, 2 fachliche Enden je
Reihe. Keine von Hand gepflegte Reihenfolge; `series.part` und `series.of` können entfallen.

### KD-02: „Weiter“ ist eine Auswahl aller Nachfolgerinnen (Owner)
Am Ende des Explainers: Auswahl mit allen Nachfolgerinnen der Reihe, die früheste Klassenstufe vorgewählt, bei
Gleichstand die mit den meisten Verbindungen. Meine Festlegung, noch nicht bestätigt: eine Nachfolgerin → direkt im
Knopf; keine → nur der Link zur Reihe.

### KD-03: Mit „Karten“ sind die Lernlandkarten gemeint (Owner)

### KD-04: Der Explainer liest seine Nachbarn aus einer Datei des Katalogs (Owner: „das passt so“)
Der Katalog schreibt bei jedem Bau je App `/apps/next/<id>.json`; die Laufzeit des Explainers liest sie, wenn die App
als Kopie unter `/apps/start/<id>/` läuft (gleiche Herkunft). Kein neuer Bau der Kopien. Die Laufzeit liegt in
lernapps/app-templates (anhängbar mit `add_repo`, noch nicht gelesen).

### KD-05: Die Reihe hat eine eigene Datei mit kleinem Schema (Owner)
`series/<id>.yaml`, Schema `series.v1`: `title`, `subject`, `summary` (kurzer Text für Lernende), `concept`
(Markdown, pädagogisches Konzept für Lehrkräfte und Eltern; kein HTML, keine fremden Bilder). Keine Liste der Apps;
der Eintrag nennt `series: <id>`. Mein Zusatz, noch nicht bestätigt: optionales `order` für Reihen, deren Apps keine
Bausteine haben. Vom Owner bestätigt: Eine App gehört zu höchstens einer Reihe.

### KD-06: Bauzeit ist ein eigenes Thema (Owner)
Der Owner hat dafür eine eigene Session starten lassen (Sonnet): session_016NmpwdX3LHVdnUiFZ7f3Vh. Messung eines
Laufs von `pages.yml`: 10 min 43 s, davon Bau und Prüfung der Seite 1 min 5 s. Nicht Teil dieses Vorhabens.

### KD-07: Die Lernlandkarte bleibt unter `/apps/map/`; die Fachseite bekommt eine eigene Adresse (Owner, 2026-12-09)
Hauptadressaten der Karte sind Lehrkräfte und Creators (Owner). Die Karte wird nicht umgebaut und nicht umgezogen
(Adressen stehen in Explainern, `llms.txt`, JSON; GitHub Pages hat keine Weiterleitung). Neu ist eine Fachseite für
Suchende, `/apps/subject/<fach>/`, und bessere Wege zur Karte: Reiter auf der
Fachseite, „Wo die App steht“, Schritt „Finde eine Lücke“ auf `/apps/build/`, Suche ohne Treffer.

### KD-09: Pfade sind englisch (Owner, 2026-12-09)
`/apps/subject/<fach>/`, `/apps/series/<id>/`, `/apps/next/<id>.json`. `subject`, `series`, `next` und `map` kommen in
`SITE_PATHS`.

### KD-08: Start des Katalogs: Suche und Fächer mit Apps (Owner)
Fächer ohne App stehen nicht einzeln da, sondern als eine gemeinsame gestrichelte Kachel „Für andere Fächer bauen“.
Bedienbares Mock-up mit echten Daten im Konzept Teil 2, Abschnitt „Mock-up: Suche und Fach-Fokus“.

### KD-10: Umsetzung als Epic mit drei Sub-Issues durch Sonnet-Sessions (Owner, 2026-12-09)
Epic lernapps/apps#1296; Sub-Issues #1297 (Lage statt Balken), #1298 (Fachseite, Start nach Fach, Wege zur Karte),
#1299 (Reihe für Lernende, `/apps/next/`, Laufzeit in app-templates). Reihenfolge: #1297 zuerst, #1298 und #1299
bauen auf seinem Zweig auf. Diese Session führt das Epic und baut nicht selbst.
- #1297: session_016NmpwaA1DYnt6VsrUDG6mu, Zweig `feat/app-place-on-map`, Entwurfs-PR #1300 (von dieser Session
  eröffnet, weil die Session einen PR nur auf Wort des Owners öffnet). Erstes Review am lokalen Bau von 6035231cb:
  vier Punkte zurückgegeben (Karte bei 360 px, Zeile „Im Lehrplan“ ohne erfassten Lehrplan, voller Testlauf,
  E2E-Tests für Lageplan und „Wo die App steht“).
- #1298: session_016NmpwZUDK5gBpBe7rbX2NE, Zweig `feat/subject-pages` auf `feat/app-place-on-map`, gestartet.
- #1299: session_016Nmpwbcp3MSKuzAvAyh8aK, Zweig `feat/series-for-learners` auf `feat/app-place-on-map`, gestartet;
  Teil B (app-templates) erst nach Teil A.
Die Sessions melden sich mit `send_message`; die PRs für #1298 und #1299 öffnet diese Session.
Stand 2026-12-09, 10:25 UTC:
- #1300: Vier Review-Punkte erledigt (9ffa1a4), CI grün, war bereit für den Owner. Dann Fund des Owners am iPhone:
  „Wo die App steht“ überlappt zwischen etwa 380 und 700 px (nachgestellt bei 393, 430, 600 px). Zurück auf Entwurf,
  Korrektur bei der Session. Lehre für alle Reviews: acht Breiten ansehen (320, 360, 375, 393, 430, 600, 768, 1100).
- #1299 Teil A: gepusht (58c749f), Entwurfs-PR #1301, gestapelt auf `feat/app-place-on-map`. Review: Aufbau und
  Daten in Ordnung; Texte für Lernende zurückgegeben (`summary`, Absatz über der Liste), dazu ein Test mit `concept`.
Stand 2026-12-09, 11:00 UTC:
- #1300: Korrektur 0452a61 an der Vorschau bei acht Breiten gemessen, CI grün, beim Owner zum Review.
- #1302 (#1298, Fachseite): Entwurf eröffnet, vier Punkte zurück (Reihenfolge in der Gruppe nach der Karte, Namen der
  Trefferzeilen, Überlauf bei 320 px, acht Breiten). Erledigt mit aa47ba4, an der Vorschau geprüft, beim Owner.
- #1301 (#1299 Teil A): Texte für Lernende erledigt (e331f2a); dann Zwischenüberschriften nach Klasse durch eine
  durchgehende Liste mit Filter ersetzt (531dded), weil die abgeleitete Folge nicht nach Klasse aufsteigt. Prüfung
  `listing` einmal rot (zwei Audiodateien der Live-Apps mit 503, nicht von der Änderung), einmal neu gestartet.
Stand 2026-12-09, 12:00 UTC: alle drei PRs beim Owner zum Review, CI grün, an den Vorschauen geprüft.
- #1300 (22ac65d): Lageplan gedreht (KD-12) und auf der Karte schmal (höchstens 12 px je Spalte).
- #1302 (255e4e3): gedrehten Lageplan eingemergt.
- #1301 (f2c4924): Scrollen zur App aus `?from=` (Wunsch Owner), gedrehten Lageplan eingemergt; `listing` grün.
- Befund: GitHub Pages bricht eine laufende Verteilung bei jedem Push auf `gh-pages` ab; sie dauerte zuletzt
  11 Minuten. Mit drei PRs, die Vorschauen pushen, kam fast eine Stunde nichts durch. An die Session zur Bauzeit
  weitergegeben. Für Reviews: `last-modified` der Vorschau prüfen, bevor man ihr glaubt.
- Offen beim Owner: Zugriff auf lernapps/app-templates und lernapps/tooling (Teil B von #1299); eigenes Issue für
  den Überlauf der App-Seite bei 320 px (12 px, Ursache ungeklärt: Link-Feld oder Abschnitt „Wo die App steht“).
Stand 2026-12-09, 12:50 UTC: Der Owner hat alle drei PRs freigegeben („Passt alles. PRs mergen“). Gemergt per Squash:
#1300 → 142e15a, #1301 → f6850fe, #1302 → 1abd001. #1297 und #1298 sind geschlossen. #1299 wurde beim Merge von
#1301 mitgeschlossen und wieder geöffnet, weil Teil B (Laufzeit in app-templates) und das Issue in tooling offen sind.
Nach dem Squash von #1300 hatten #1301 und #1302 Konflikte mit `main`; beide Sessions haben `main` eingemergt, #1302
dabei mit den Reihen abgeglichen (Titel und Kurztext aus der Datei der Reihe, Link zur Seite der Reihe).
Stand 2026-12-09, 16:20 UTC:
- KD-13 (Owner): Im Deutschen heißt eine Serie von Apps „Serie“, nicht „Reihe“ („Reihe“ hat andere Bedeutungen und
  liegt weiter vom Feldnamen `series`). Nur Texte; Feldnamen, Schema und Adressen bleiben. Filter `?serie=`.
- KD-14 (Owner): Die 12 Apps `informatik-*` und `coding` bilden die Serie „Lernlandkarte Informatik“
  (`series/lernlandkarte-informatik.yaml`), Konzept aus #509. Abgeleitete Folge: Computer, Daten codieren, KI,
  Dateien, Automaten, Internet, coding, Tabellen, Algorithmen, Datenstrukturen, HTML/CSS, Datenbanken, Digitale Welt.
- PR #1307 (beides) vom Owner selbst gemergt: Squash 42a44cb. Ohne Vorschau, weil die Pages-Verteilung fehlschlug.
- GitHub Pages: Der Schritt „Deploy to GitHub Pages“ läuft wiederholt in den Timeout (600 s): 12:57 (zwei Versuche),
  15:33. #1302 kam erst mit der Verteilung von 13:43 live. An die Session zur Bauzeit weitergegeben.
- #1299 Teil B und das Issue in lernapps/tooling: blockiert. `add_repo` mit Schreibzugriff auf lernapps/tooling
  wurde in der Session und in dieser Session abgelehnt (Berechtigungsprüfung). Entscheidung des Owners nötig.

### KD-11: Pull Requests und Review (Owner, 2026-12-09)
Jede Session öffnet einen Pull Request, sobald ihr Stand reviewbar ist. Das erste Review macht diese Session auf
Basis der Vorschau (`https://lernapps.net/apps/pr-preview/pr-<n>/`). Erst wenn sie zufrieden ist, prüft der Owner;
er entscheidet über den Merge. Die Umgebung „lernapps Plattform“ erreicht dafür jetzt `lernapps.net`.
Geprüft vor dem Epic: Die Laufzeit der Explainer (lernapps/app-templates) lädt für das Vorlesen schon Dateien von
lernapps.net gleicher Herkunft (`read-aloud.ts`, `PIPER_BASE_URL`); der Abruf von `/apps/next/<id>.json` folgt diesem
Muster. In lernapps/docs kommt „series“ bisher nicht vor (Glossar, Bausteine): Nachtrag nach den Sub-Issues.

### KD-12: Der Lageplan ist ein verkleinertes Bild der Fach-Karte (Owner, 2026-12-09)
Stränge als Spalten in der Folge der Karte, Klassenstufen als Zeilen, wie `/map/<fach>/` („Klasse ↓ · Strang →“).
Die Skizzen zeigten es umgekehrt; das war ein Fehler der Skizzen. Auf der App-Seite entfallen die Namen der Stränge
am Raster, der Lageplan verlinkt die Fach-Karte. Umsetzung in #1300; #1301 und #1302 mergen es ein. Die Mock-ups in
`.vibe/mockups/` zeigen noch die alte Richtung.

### Vorschläge, noch nicht entschieden
- Fach-Fokus (Wunsch Owner): Start des Katalogs zeigt Suche und Fächer; die Fachseite ist Katalog und Karte des Fachs
  in einem (Suche im Fach, Klasse, Apps nach Strang, Reihe als Einstieg). Offen: Adresse (`/apps/map/<fach>/` oder
  neu) und ob Fächer ohne App auf dem Start stehen.
  Mehrere Reihen je Fach: Abschnitt „Reihen in <Fach>“, Marke je App, Filter je Reihe.
- Fächer mit `explainerFocus: competency` (Englisch, DaF …) gruppieren nach Klassenstufe statt nach Strang, weil
  8 von 17 Millbrook-Apps und 2 von 5 DaF-Apps keinen einzelnen Strang haben.

## Notes
- Mock-ups und Vergleich: https://claude.ai/artifact/2mgshwm4ybhvDVfNMwzEKM (Vorschlag A „Reihe als Lernweg“,
  Vorschlag B „Karte als Wegweiser“, Empfehlung: B als Grundlage, aus A die Seite der Reihe mit „Weiter“).
- Befund (Stand main 229fbe8, Seitenlisten aus `gh-pages:start/<id>/lernapps-pages.json`):
  - 68 Apps, flache Liste. 2 Reihen (Mathekarte, Millbrook) mit je 17 Apps; `series.part` ist eine Etappe (bis zu
    7 Apps je Nummer), kein Platz. Millbrook sagt `of: 6`, hat aber nur Teile 1 bis 5.
  - 59 Apps haben Bausteine, 25 davon keine Reihe (Informatik 13, DaF 5, andere 7). 9 Apps haben keine Bausteine.
  - Keine Seite je Reihe, kein Link App zu App, die Karte im Katalog verlinkt die Lernlandkarte nicht.
  - Balken (`positionOf`, `lib/map.js`): Spanne der Schritte über alle Stränge, ohne sichtbare Beschriftung; bei
    Apps über viele Schritte ohne Aussage (z. B. mathe-daten 3–17 von 22).
  - Aus `requires` lässt sich „App baut auf App auf“ ableiten (Zahl der Kanten als Gewicht). Es gibt einen
    wechselseitigen Fall (coding und informatik-algorithmen) und Widersprüche zu `series.part`
    (mathe-zuordnungen-funktionen ist Teil 3, baut aber direkt auf Teil 2 mathe-algebra auf, Klasse 5–8).
  - `grades` des Eintrags weicht teils von den Klassenstufen der Bausteine ab (musik-rhythmus-takt: 8 statt 5/6).
- Teil 2 (Rückfragen des Owners, 2026-12-09): https://claude.ai/artifact/RSACF43uKEjXy5kvUzECD9
  - Einfacher Weg ausgearbeitet: Lageplan auf der Karte, Gruppen nach Strang bei gewähltem Fach, Link zur Karte über
    den Treffern, „Wo die App steht“ direkt unter dem Kopf der App-Seite.
  - Lernende: Der Explainer endet heute ohne „Weiter“ (gesehen an der Kopie `start/mathe-algebra/`, letzte Seite:
    nur „Zurück“ und Fußzeile). Vorschlag: Der Katalog schreibt beim Veröffentlichen `lernapps-next.json` neben die
    Kopie; die Laufzeit (lernapps/app-templates, nicht geprüft) zeigt „Weiter“ am Ende und die Reihe am Anfang.
  - Geprüft: Eine Regel für genau eine nächste App aus `requires` (Nachfolger mit späterem mittlerem Schritt,
    frühester zuerst) ergibt keinen Weg durch die Reihe: 3 von 17 Apps der Mathekarte und 4 von 17 in Millbrook
    haben keinen Nachfolger. Ein Weg für Lernende braucht eine von Hand festgelegte Reihenfolge (`series/<id>.yaml`).
  - Lernlandkarte: nur über einen Satz am Ende des Katalogs erreichbar; die Fachseite spricht zu Menschen, die bauen
    (abgedeckt, Lücke). Vorschlag: Startansicht je Fach zeigt Apps nach Klasse und Strang, Bausteine als zweite
    Ansicht; Reiter „Nach Fach und Klasse stöbern“ im Kopf des Katalogs.
  - Annahme: Mit „Karten“ meint der Owner die Lernlandkarten. Vorgeschlagene Folge: 1 einfacher Weg, 2 Karte zuerst
    mit Apps, 3 Reihe für Lernende (betrifft app-templates und die Einträge).
- Nebenbefund: `map` fehlt in `SITE_PATHS` (`schemas/reserved.js`); ein Eintrag mit der Id `map` würde mit der Karte
  kollidieren. Mit `fach`/`subject`, `reihe`/`series` und `next` zusammen ergänzen.
- lernapps/docs, lernapps/app-templates und lernapps/tooling lassen sich mit `add_repo` anhängen (list_repos).
- Offen: Einordnung in Plattform-Design und Architektur (lernapps/docs, Skill pdt) – das Repository ist in dieser
  Sitzung nicht erreichbar. Vor der Umsetzung nachholen.
- Lokal bauen ohne Netz zu lernapps.net: Seitenlisten aus `gh-pages` holen und `LERNAPPS_PAGES=<dir> npm run build`.

## Explore
### Phase Entrance Criteria
- [x] Auftrag des Owners liegt vor.

### Tasks
- [ ] Sub-Issues #1297, #1298, #1299 durch Sessions umsetzen lassen und Ergebnisse prüfen
- [ ] Nachtrag in lernapps/docs (Glossar: Reihe, Fachseite; Baustein Katalog: Schnittstelle `next`)

### Completed
- [x] Created development plan file
- [x] Modell gelesen: `schemas/entry.js`, `lib/series.js`, `lib/map.js`, `docs/learning-map-contract.md`
- [x] Ansichten gelesen und aufgenommen: Katalog, App-Seite, Fach, Strang, Baustein
- [x] Echte Daten ausgewertet: Reihen, Bausteine je App, Nachbarn über `requires`
- [x] Zwei Vorschläge mit Mock-ups und Modell-Änderungen veröffentlicht
- [x] Owner hat gewählt (KD-01 bis KD-10); Epic #1296 mit drei Sub-Issues angelegt

## Plan
### Phase Entrance Criteria
- [ ] Der Owner hat einen Vorschlag gewählt.
- [ ] Die offenen Fragen sind beantwortet (Weiter im Explainer, Rolle der Reihe, `grades`).
- [ ] Die Einordnung in Plattform-Design und Architektur ist geklärt.

### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*

## Code
### Phase Entrance Criteria
- [ ] Der Plan steht und der Owner hat ihm zugestimmt.

### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*

## Commit
### Phase Entrance Criteria
- [ ] `npm test`, `npm run build` und `npm run check` sind grün.

### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*



---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
