# Gemeinsame Regeln des Epics Informatik (lernapps/apps#509)

> Abschrift der Kommentare in #509 für Sessions ohne Zugriff auf die Issue-API. Stand: 2026-11-29. Bei Abweichung gilt #509.

## Gemeinsame Regeln für alle Sessions des Epics

> Gilt für jede Session eines Explainers aus diesem Epic und für `lernapps/coding` (#869). Nachträge stehen unten mit Datum; der Orchestrator meldet jeden Nachtrag einmal an alle laufenden Sessions. Bei Widerspruch gilt diese Liste vor dem Text des einzelnen Issues.

### 1. Zuschnitt

| Issue | Repo | Strang | Welle 1 (5-6) | Welle 2 (7-8) | Welle 3 (9-10) |
|---|---|---|---|---|---|
| #490 | `informatik-computer` | `informatik/informatiksysteme` | ✓ | | |
| #491 | `informatik-daten-codieren` | `informatik/daten` | ✓ | ✓ | ✓ |
| #492 | `informatik-dateien` | `informatik/informatiksysteme` | ✓ | ✓ | |
| #493 | `informatik-ki` | `informatik/daten` | ✓ | | ✓ |
| #500 | `informatik-automaten` | `informatik/sprachen-automaten` | ✓ | | ✓ |
| #505 | `informatik-digitale-welt` | `informatik/gesellschaft` | ✓ | ✓ | ✓ |
| #495 | `informatik-algorithmen` | `informatik/algorithmen` | | ✓ | ✓ |
| #496 | `informatik-datenstrukturen` | `informatik/daten` | | ✓ | ✓ |
| #502 | `informatik-internet` | `informatik/informatiksysteme` | | ✓ | |
| #494 | `informatik-tabellen` | `informatik/daten` | | | ✓ |
| #498 | `informatik-datenbanken` | `informatik/daten` | | | ✓ |
| #504 | `informatik-html-css` | `informatik/sprachen-automaten` | | | ✓ |

- **Ein Issue, ein Repo, eine Session.** Eine Welle baut nur die Kapitel ihrer Stufe. Höhere Stufen kommen später als Inkrement im selben Repo.
- „Fertig, wenn … alle Bausteine“ im Issue gilt erst nach der letzten Welle des Explainers. Für eine Welle gilt: alle Bausteine **dieser Stufe**.
- **Was ein Kapitel von einem anderen Explainer braucht**, wiederholst du kompakt auf einer Sammel-Wiederholung (`recap`) am Anfang des Kapitels. Du baust es nicht nach.
- **Ändere die Lernlandkarte nicht.** Funde notierst du im Issue mit dem Label `map-review`.

### 2. Begriffe und Schreibweisen

- **Jede App in Deutsch und Englisch** (Nachtrag 1). Deutsch in einfacher Sprache (ISO 24495), Lernende mit „du“ anreden. Fachwörter beim ersten Auftreten erklären und ins Glossar aufnehmen.
- Fachbegriffe wie die GI-Bildungsstandards 2025: Informatiksystem, EVA-Prinzip (Eingabe, Verarbeitung, Ausgabe), Algorithmus, Bit, Byte, Datei, Ordner, Pfad, Zustand, Übergang.
- Einheiten: 1 Byte = 8 Bit. Bei Vielfachen das Kilobyte als 1000 Byte; Kibibyte nur, wo der Unterschied das Thema ist.
- **Produktnamen nur als Beispiel.** Der Begriff steht im Vordergrund: „Tabellenkalkulation“, nicht „Excel“; „Sprachassistent“, nicht eine Marke.
- **Struktogramm und Pseudocode mit deutschen Schlüsselwörtern:** `wiederhole … mal`, `solange … tue`, `wenn … dann … sonst`. Struktogramme nach DIN 66261.
- SQL, HTML und CSS im Original, Bedeutung auf Deutsch daneben.
- **Wiederkehrende Bilder der Issues** werden in jedem Explainer gleich gezeigt und benannt (festgelegte siehe Nachtrag 2):
  - die Klassenfahrt-Nachricht (#491),
  - der Baum (#491, #492, #496),
  - Mias Tablet (#492),
  - der Roboter auf dem Spielfeld (#495, `coding`),
  - die Kasse des Schulfests (#494),
  - die Bibliothek (#498).

  Wer ein Bild zuerst baut, legt Name und Aussehen fest und meldet es dem Orchestrator; der Nachtrag geht an alle.

### 3. Aufgaben und Rückmeldungen

- Jede Seite außer einer Wiederholung hat eine Pflichtübung (Frage oder `generated`), wie die Runtime es verlangt.
- **Rückmeldung sagt, warum.** Jede falsche Antwort mit typischem Fehler bekommt einen eigenen Hinweis.
- **Unplugged-Aktivitäten** (Karten, Rollenspiel) stehen als Anleitung für die Klasse oder zu Hause auf der Seite. Die Prüfung macht trotzdem eine Übung der Seite.
- **Interaktive Umgebungen** sind Vue-Komponenten im Explainer, innerhalb des Budgets der Runtime (20 kB gzip). Eine Komponente aus einem anderen Explainer darfst du kopieren; nenne die Herkunft im Kopf der Datei.
- **Programmieren mit Blöcken baut kein Explainer selbst.** Dafür gibt es die Programmierwerkstatt `lernapps/coding` (#869). Ein Explainer verlinkt dort Challenges im Format ihres Schemas, ab Welle 2.
- **Nichts außerhalb der App nötig:** keine Konten, keine fremden Websites, keine Installation. Beispiele mit Personen sind erfunden, auch Fotos, Chats und Passwörter.
- Fälle zu Sicherheit und Recht (#492, #505) zeigen keine Anleitung zum Angriff, nur, wie man sich schützt.

### 4. Quellen

- **Fachlich:** die Lernlandkarte, die GI-Bildungsstandards Sek I (2025) und die Lehrpläne aus der Recherche (`.vibe/research-informatik.md` in lernapps/apps). Weitere Fakten nur aus Primärquellen (Normen, RFCs, Herstellerdokumentation, Behörden wie BSI und Datenschutzbeauftragte), mit Link.
- **Bilder:** selbst gezeichnet (SVG) oder mit freier Lizenz und Nachweis. Keine Screenshots fremder Software.

### 5. Ablauf, Rechte, Meldungen

- **Branches:** Welle 1 auf `work`, Inkremente auf `increment/<stufe>` (z. B. `increment/7-8`). Nie auf `main` pushen.
- **Vorschau-PR:** Push und Vorschau-PR nach `main` darfst du selbst anlegen. Merge und Katalogeintrag machen Mensch und Orchestrator. Den Schritt 4 „Eintragen“ des Issues machst du nicht.
- **Checkpoints:** Melde dem Orchestrator an diesen vier Punkten mit `send_message` und warte auf Antwort:
  - **Recherche:** was du gelesen hast, offene Fragen.
  - **Plan:** Kapitel, Seiten, Bausteine, Komponenten.
  - **Musterseite:** eine Seite fertig und als Lernender geprüft, mit Link zur Vorschau.
  - **Veröffentlichen:** Vorschau-PR grün.
- **Prüfen durch Dritte:** Zwei Prüfer startest du selbst, bevor du „Veröffentlichen“ meldest. Einer prüft in der Rolle der Lernenden (Altersstufe der Welle), einer fachlich (Informatik). Ihre Funde und was du geändert hast, stehen im PR.
- **Funde an Vorlage, Werkzeug und Karte** behebst du nicht selbst. Melde sie dem Orchestrator; er sammelt sie als Issues.
- **Kurz berichten:** Entscheidung und Grund. Ungeprüftes nennst du als ungeprüft.

### Nachträge

**1 · 2026-11-26 · Deutsch und Englisch (Mensch)**
- **Jede App hat zwei Sprachen**, Deutsch und Englisch, mit einem Seitenbaum je Sprache, wie die Runtime es anbietet. Das gilt für alle Explainer und für `coding`.
- **Deutsch ist die Ausgangssprache.** Englisch ist eine vollständige Übersetzung: Texte, Übungen, Rückmeldungen, Hinweise, Glossar, Bildbeschriftungen, Texte für Lesende ohne JavaScript. Englisch in einfacher Sprache (plain English), Lernende mit „you“.
- **Englische Fachbegriffe wie im Unterricht in England** (Computing curriculum): input – process – output, bit, byte, file, folder, path, algorithm, state, transition.
- **Pseudocode und Blöcke auf Englisch** mit englischen Schlüsselwörtern: `repeat … times`, `while … do`, `if … then … else`.
- **Wiederkehrende Bilder:** Namen von Figuren und Orten bleiben gleich. Text in Bildern und Nachrichten wird übersetzt, zum Beispiel die Klassenfahrt-Nachricht.
- **Prüfen:** Der Prüfer in der Rolle der Lernenden prüft beide Sprachen; `lernapps check` muss für beide Sprachbäume ohne Fehler sein.

**2 · 2026-11-26 · Festgelegte Bilder (Orchestrator, aus den Musterseiten von #490 und #491)**

Kopieren ist erlaubt, mit Herkunft im Dateikopf. Farben, Namen und Aussehen ändert niemand ohne Rücksprache.

- **Klasse 6b**, Datei [`klasse-6b.svg`](https://github.com/lernapps/informatik-computer/blob/work/src/images/klasse-6b.svg) in `informatik-computer` (defs `#jona`, `#selin`, `#mia`; Kopf, runder Körper, Umriss #333, keine Arme oder Beine):
  - **Jona (11):** kurze rotblonde Haare #c8642a, helle Haut #f3d2b3, grüner Kapuzenpulli #2e8b57.
  - **Selin (11):** lange dunkelbraune Haare mit Pferdeschwanz #3b2314, Haut #d9a27a, orange Jacke #e07b24.
  - **Mia (11):** schwarze Locken #222, runde Brille, Haut #8d5a3b, lila Jacke #7b4fb8.
- **EVA-Bild** (#490, Komponente `EvaBild.vue`, Beschriftung je Sprache als Props): drei Kästen mit Pfeilen, **E Eingabe** blau #2f5fb3, **V Verarbeitung** grün #23704a (darin „Prozessor und Arbeitsspeicher“), **A Ausgabe** orange #a4500f, je mit Buchstaben-Abzeichen. Unter V (schmal: daneben) eine grün gestrichelte Schublade **„Speicher – hebt auf“** / „storage – keeps“ mit ⇅ und „Festspeicher“. Englisch I/P/O, Input/Process/Output. Breit nebeneinander, unter 30rem untereinander.
- **Gläserner Computer** (#490, `glaeserner-computer.svg`, folgt mit der Seite „bestandteile“): Tablet hellblau #cfe6f7, Rand #2b5d8a; Prozessor dunkelgrauer Chip, Arbeitsspeicher grüner Riegel, Festspeicher oranges Kästchen.
- **Bit-Karten** (#491, `bit-karten-13.svg`, `bit-karten-22.svg`, Komponenten `BitReihe`, `BitKarten`): Karten nebeneinander, größte links, Wert darüber; offen = weiß mit Punkten, „1“ darunter; verdeckt = graue Rückseite, „0“.
- **Klassenfahrt** (#491): Klasse 6b, Montag, 11. Mai, 8 Uhr, Bahnhof, Jugendherberge „Am Seeberg“. Nachricht „TREFFEN MONTAG ACHT UHR AM BAHNHOF“ / „MEET ON MONDAY AT EIGHT AT THE STATION“.
- **Baum** (#491, folgt mit Kapitel 1): Wurzel oben, Knoten als abgerundete Rechtecke, Blätter gestrichelt, Beschriftung Wurzel/Knoten/Kante/Blatt.


## Gemeinsame Regeln – Nachträge 3 bis 5

> Fortsetzung des Kommentars „Gemeinsame Regeln“ oben. Die Nachträge gelten für alle Sessions des Epics, ab sofort auch für neue Sessions.

**3 · 2026-11-26 · Rechteinhaber (Mensch)**
- Rechteinhaber jeder App ist **Oliver Jägle**: „Copyright (c) 2026 Oliver Jägle“ in `LICENSE`.
- `lernapps create` schreibt dort fälschlich „Claude“. Ändere das, ebenso an jeder anderen Stelle, die einen Urheber nennt.
- Lizenzhinweise fremder Werke bleiben unverändert.

**4 · 2026-11-26/27 · Festgelegte Bilder und Figuren (Orchestrator)**
- **Klasse je Welle:** 5-6 ist die **6b** (alle 11), 7-8 die **7b** (alle 12), 9-10 die **9b** (alle 14). Es sind immer dieselben Kinder: Jona, Selin, Mia, dazu Tom, Ben, Ali, Lea und die Klassenlehrerin Frau Berg. Die Parallelklasse ist die 6c.
- **Geschichte ab Welle 2:** ein Klassenchat als Textblock mit Zeilen „**Selin:** …“, ohne eigene Komponente.
- **Klassenfahrt (#491):** Jugendherberge „Am Seeberg“, Anreise mit dem Zug. Zimmer 13: Jona und Tom. Zimmer 22: Selin und Mia. Zimmer 9: Ben und Ali.
- **Mias Tablet (#492):** türkise Hülle #2a9d8f, gelber Stern #f2c14e unten rechts, Bildschirm #1f2a36. Ordnerbaum mit der Wurzel „Mias Tablet“, Pfade mit `/`.
- **Trainingsbeutel (#493):** Stoffbeutel in Petrol #3a8fa3 mit Kordel #1f5e6b und gelbem Pfoten-Aufnäher #f4c542, ohne Text. Merksatz: „Was in den Beutel kommt, bestimmt, was herauskommt.“
- **Automaten-Simulator (#500):**
  - Der aktive Zustand ist grün (#23704a).
  - Am Pfeil steht die Eingabe blau (#2f5fb3), dann „/“, dann die Ausgabe orange (#a4500f).
- **Urteilsskala (#505):**
  - Fünf Stufen mit den Farben #b5473a, #bf7537, #a67c2a, #7c9052, #2e7d6b. Zu jeder Stufe gehören eine Zahl und ein Wort, Text steht nie auf der Farbe.
  - Jeder Grund „zählt dafür“, „zählt dagegen“ oder „zählt nicht“.
- **Kiko (`coding`):** der Roboter, `/coding/kiko.svg`.
  - Aussehen: orange #e8590c, dunkelblaues Visier, gelbe Antennenlampe, gelbes Richtungsdreieck.
  - Blockfarben: Befehle blau #2f5d8a, Schleifen grün #2e6b30, Entscheidungen lila #6f3a96.
- **Kein übersetzbarer Text im SVG.** Dafür gibt es drei Wege: `image` als `{ de, en }` (ab app-templates 0.24), `labelled-figure` mit Legende oder eine Anzeige-Komponente mit Texten als Props.

**5 · 2026-11-27 · Aus den Retrospektiven (Orchestrator)**
- **Werkzeug:** tooling ab 0.20.2 mit app-templates 0.24. `lernapps update` zu Beginn jedes Inkrements. Der Build schreibt nach `_site`.
- **Gerüst:** `init` mit **genau dem Repo-Namen**, denn er wird die id der App und das Präfix ihres Speichers. #500 musste das nachträglich ändern. Wird `init` gesperrt, lege keine Vorlagendateien von Hand an.
- **Prüfen über Eigenschaften:**
  - Probiere vor dem Lesen per Skript alle möglichen Antworten durch. Bei #500 bestanden 55 falsche Entwürfe.
  - Testfolgen und Testfälle laufen zusammen über jeden Übergang bzw. Fall.
  - „Prüfen“ testet zusätzlich verdeckte Fälle.
- **Übungen allein verständlich:** Dieselbe Übung steht auch in der Selbsteinschätzung und auf der Tutor-Seite. Darum kein „oben“, kein „drück Prüfen“, keine Antwort vor der ersten Eingabe.
- **Geteilte Komponenten:** Nach jeder Änderung alle Kapitel bei 360 und 1280 px ansehen, am besten mit kleinen Playwright-Skripten.
- **Chat-Zeilen:** zwischen den Zeilen eine Leerzeile, sonst laufen sie zu einem Absatz zusammen. Prüfe den gerenderten Text, nicht das YAML.
- **Begriffe früh klären:** Frag den fachlichen Prüfer schon in der Planphase nach den Kernbegriffen, z. B. „eindeutig“ und „deterministisch“ oder „Übergang“ und „Pfeil“.
- **Melden:** Checkpoints immer mit `send_message` an den Orchestrator, nicht nur im eigenen Verlauf.


## Gemeinsame Regeln – Nachträge 6 und 7

> Fortsetzung der Nachträge 3 bis 5. Sie gelten für alle Sessions des Epics, ab sofort auch für neue Sessions.

**6 · 2026-11-29 · Aus den Retrospektiven der Wellen 2 und 3 (Orchestrator)**
- **Werkzeug:** app-templates ab **0.30.4**. `lernapps update` hebt app-templates nicht immer mit; prüf die Version und installiere sie bei Bedarf mit `npm install -D @lernapps/app-templates@^0.30.4`.
- **Prüfen über Eigenschaften:**
  - Prüf alle Antworten per Skript, nicht nur Stichproben. Das dauert meist unter einer Minute.
  - Leite falsche Antworten aus der richtigen ab: ein Schritt zu viel, Vergleich ±1, AND↔OR, fehlendes `$`, abgetippte Werte. Jede muss scheitern.
  - Typische Fehler müssen paarweise unterscheidbar sein, sonst bekommt einer die falsche Rückmeldung.
  - Verdeckte Fälle brauchen Grenzwerte, sonst bestehen falsche Lösungen zufällig.
  - Seed mischen (`Math.imul(seed, 2654435761)`) und Aufgaben über den Seed der Reihe nach vergeben. Sonst sind bei `tasks: { start: first }` Aufgabe 1–3 fast gleich.
- **Prüfer:**
  - Prüfer über die Musterseite **und** über die ganze App laufen lassen, die meisten Funde liegen zwischen den Seiten.
  - Bei Werkstatt-Aufgaben prüft der Prüfer jede Aufgabe einzeln.
  - Den Fachprüfer schon im Plan nach den Kernbegriffen fragen.
- **Geschichte:**
  - Figuren, Geräte, Orte, Zahlen und Netze der Geschichte vor dem Bauen im Inhaltsleitfaden festlegen, als Tabelle.
  - Lies jede Seite gegen ihre Nachbarseiten: Chat-Ende ↔ Chat-Anfang, dieselbe Klasse, dasselbe Gerät.
  - Figuren auf der ersten Seite vorstellen (Alter, Klasse, Frau Berg als Klassenlehrerin), jede neue Person beim ersten Auftreten.
- **Seiten werden einzeln geöffnet:** Fachwörter beim ersten Vorkommen **auf jeder Seite** kurz erklären.
- **Übungen:**
  - Ein Bild, das zur Übung gehört, kommt als `material` in die Frage.
  - Beispiele im Lesetext dürfen keine Lösung einer Übung verraten.
  - Eine Bauaufgabe braucht eine Deutungsfrage daneben.
- **Schreiben in YAML und Markdown:**
  - `\$` und `\*` in Übungstexten von Anfang an.
  - Ein `#` in YAML ohne Anführungszeichen schneidet den Rest ab.
  - Bei `{ de, en }` mit Komma lieber Blockform.
- **Platz:**
  - Die CI-Schrift ist breiter. Lange Wörter oder URLs in `matching` und in Optionen unter etwa 300 px Textbreite halten; `matching` zeigt rechts bei 360 px nur etwa 24 Zeichen.
  - SVG-Beschriftungen messen; unten rechts etwa 35 Einheiten frei lassen für das Lizenz-Abzeichen.
- **Komponenten:**
  - Jede `.vue` in `src/components/` gilt als Block-Komponente: Prop-Typen lokal, kein `x | undefined`, `/** @verbatim */` für ids.
  - Eine Umgehung eines Plattformfehlers bekommt `TODO(app-templates …)` und eine Meldung an den Orchestrator.
- **Inkremente:** Bei jedem Inkrement Einleitung und Klassenangabe in `app.yaml` mitziehen.
- **Plan:** Den fertigen Plan als PR von `increment/plan` (nur `.vibe/`) anlegen; der Orchestrator merged.

**7 · 2026-11-29 · Festgelegte Bilder und Bausteine der Welle 3 (Orchestrator)**
- **Klasse 9b** (`informatik-datenbanken`, `src/images/klasse-9b.svg`, „Die Klasse 9b in der Schulbibliothek“): Jona, Selin, Mia wie bisher; Tom kurze dunkelblonde Haare #8a6a3a, dunkelblauer Pulli #1f3a5f; Ben schwarze kurze Haare, eckige Brille, graue Jacke #6b7280; Ali dunkelbraune Locken #2a1a10, gelber Pulli #e0b324; Lea lange hellbraune Haare mit Zopf #a0703a, türkise Jacke #1b9aaa; Frau Berg graue kurze Haare #9a9a9a, Brille, petrolfarbener Blazer #24566b. Frau Berg ist Klassenlehrerin und unterrichtet Informatik.
- **Kasse des Schulfests** (`informatik-tabellen`, `kassenstand-9b.svg`): Stand mit Markise, Preistafel mit Piktogrammen (Waffel, Saft, Kuchen, Los), Geldkassette.
- **Datentypen-Farben** (#494, #498): Zahl # blau #2f5fb3, Text Abc violett #6a4c93, Wahrheitswert ✓/✗ grün #23704a, Fehler ! rot #b3261e; Bezugspfeile orange #a4500f.
- **Datenmodell** (#498): Kasten wie UML-Klasse ohne Methoden, Primärschlüssel unterstrichen, Linie mit Verb und „1“/„n“; Begriff **Objekttyp** (auch Entitätstyp, Klasse).
- **Bausteine der Plattform** (app-templates):
  - **SQL:** `engines: [sql]`, DuckDB-WASM 1.32.0, nur CSV und `.csv.gz`, `SqlQuery` und `sqlExercise`; Datensätze in `src/datasets/<db>/`.
  - **HTML/CSS:** in `coding`, Welt `html` mit Zielbild und Syntaxprüfung.
- **Kein Produktname** für Tabellenkalkulation, Datenbanksystem, Browser.
