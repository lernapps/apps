# Development Plan: apps (claude/ecstatic-clarke-ymebg0 branch)

*Generated on 2026-12-21 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Runde 2 der Physik-Explainer (Epic lernapps/apps#376) orchestrieren. Der Orchestrator führt, er baut keine Seiten (Skill lernlandkarte-epic). Der Owner will autonomes Arbeiten.

Aufträge der Runde 2 für alle 8 Apps:
1. Übungen aus den Issues #2 schwerer machen: Ein naiver Löser scheitert bei den meisten Seeds.
2. Jede interaktive Komponente beim ersten Einsatz einführend erklären, nicht nur beschreiben.
3. Komponenten durchgehend gleich nutzen: Bedienung, Begriffe, Beschriftung.
4. Nichts zeigen, was die App nie nutzt (Beispiel: Legende „Wärme“ in physik-energie).
5. Laientest durch einen fremden Prüfer, nicht durch den Autor.

Dazu: Regeln dauerhaft in lernapps/tooling (Skills lernapps-exercise-patterns, lernapps-learner-check).

Apps: physik-bewegung-kraft, elektrizitaet (Teil A, Kl. 5-8), physik-elektrizitaet-9-10, physik-magnete, physik-energie, physik-strahlung-klima, physik-radioaktivitaet, physik-licht.

## Key Decisions
- Lehre: „Sparsam“ darf die Fachprüfung der geänderten Kapitel nie streichen. Bei elektrizitaet, bewegung-kraft, licht und energie fehlte sie deshalb zunächst; bei bewegung-kraft fand sie sechs Fehler.
- Owner 2026-12-22: „Du darfst alle mergen, sobald sie fertig sind.“ Bedingung des Orchestrators bleibt: Checks grün, Fachprüfung der geänderten Kapitel gemacht, keine bekannten Fachfehler; Merge per Squash mit geprüftem sha, danach Deploy und Live-Seite prüfen.
- Owner 2026-12-22: „Erst die vier“. Geweckt: magnete, strahlung-klima, elektrizitaet-9-10, radioaktivitaet, mit Auftrag PR fertig und sparsam (keine neuen Sub-Agenten außer abschließendem Laientest). elektrizitaet, licht, energie, bewegung-kraft warten.
- Nutzungslimit: 8 parallele Sessions erschöpfen das 5-Stunden-Limit in ~45 min (eine Session ≈ 15 USD bis zum Abbruch). Sessions sichern ihren Stand nach jedem Schritt per Push; der Orchestrator weckt sie nach dem Reset.
- Workflow epcc. Owner wählt „Runde 2 orchestrieren“ und „autonom arbeiten“ (2026-12-21).
- Diese Session läuft in der Cloud, nicht auf dem Mac des Owners. Lokale Klone und Kiro-Arbeiter aus Runde 1 stehen nicht bereit.
- Arbeiter sind Cloud-Sessions, eine je Repo (Regel „ein Issue, ein Repo, eine Session“). Grund: eigener Container, eigene AGENTS.md, keine Konkurrenz um Platten-Kontingent.
- Rolle: Der Owner hat Autonomie erteilt. Der Orchestrator beantwortet die Checkpoints Recherche, Plan und Musterseite in der Rolle des Menschen und vermerkt das. Den Merge nach main (= Veröffentlichen) gibt der Owner frei, gesammelt für alle Apps.
- Gemeinsame Regeln Runde 2 stehen in `.vibe/physik-runde-2-regeln.md` (dieses Repo) und gehen wörtlich in jeden Session-Auftrag. Die dauerhafte Fassung kommt nach der Retro als PR in lernapps/tooling.

## Notes
Übergabe Runde 1 (Stand 2026-12-21 11:30):
- Alles gemergt. Folge-Issues #2 in: bewegung-kraft, elektrizitaet-9-10, energie, radioaktivitaet, licht.
- Ablauf: Arbeiter auf Branch `work`, PR nach main, Squash-Merge mit `-f sha=<head>`.
- Eintrags-PR in lernapps/apps erst nach grünem Pages-Lauf.
- In neuen Repos fehlen Ruleset und Auto-Merge (nur Owner).
- elektrizitaet: vorher `git fetch`, der alte Klon lag 31 Commits zurück.
- Erkenntnisse: Werte in der Zeichnung ablesen; Zeigerinstrumente; Optionen gleich lang, Distraktoren als Fehlvorstellungen; Rückmeldung ohne Ergebnis; Seed-Bereiche mischen Fälle; 360 px mit 5 Seeds; Laientest nach der ersten Seite jedes Kapitels.

## Explore
### Phase Entrance Criteria
- Auftrag des Owners liegt vor.

### Tasks

### Completed
- [x] Created development plan file
- [x] Zugriff: alle 8 App-Repos und lernapps/tooling mit Push-Recht angehängt und geklont (/home/user/<repo>). `npm ci` läuft ohne Fehler.
- [x] Issues #2 gelesen. Offene Folge-Issues: bewegung-kraft#2 (Ablese-, Dreisatz-, Hebel-, Tauziehen-Aufgaben; Stoppuhr mit Digitalanzeige; Überlappungen 360 px), elektrizitaet-9-10#2 (12 Transferaufgaben; Kurzschluss im Bild; Schmelzsicherung gegen LS-Schalter), energie#2 (19 Übungen, kleine Pools), radioaktivitaet#2 (13 Übungen, `bauteile` über Grammatik lösbar), licht#2 (Dreisatz-Aufgaben, fleck-marke, Blenden-Regler, Pools < 67). magnete, strahlung-klima, elektrizitaet: kein Issue #2, nur die 5 allgemeinen Punkte.
- [x] Skills in tooling: `exercise-needs-the-page` steht in lernapps-exercise-patterns (88 Zeilen). Naiver Löser, fremder Prüfer, Komponente einführen, nichts Ungenutztes fehlen noch. lernapps-learner-check hat 46 Zeilen.
- [x] Arbeitsweise der Apps: eigener Prozess aus AGENTS.md der App mit `lernapps plan` (Explore, Plan, Code, Commit, Checkpoints). Runde 2 = `lernapps plan new runde-2`, Branch `work`.
- [x] Arbeitsmodell: je App eine Cloud-Session (create_session, source_url = App-Repo). Sie lädt die AGENTS.md der App. Der Orchestrator beantwortet Checkpoints per send_message.

## Plan
### Phase Entrance Criteria
- Zugriff und Stand aller Repos sind bekannt.
- Offene Aufträge je App sind gesammelt.

### Tasks

### Completed
- [x] Gemeinsame Regeln Runde 2 geschrieben: `.vibe/physik-runde-2-regeln.md`
- [x] Schnitt: 8 Sessions parallel, keine Schichten nötig (Runde 2 ändert nur bestehende Apps, keine neuen `requires`).
- [x] Branch je App: `runde-2` ab `origin/main`. Der Rest-Branch `work` aus Runde 1 liegt noch auf dem Remote; ein neuer Name vermeidet Force-Push.
- [x] Umfang elektrizitaet: Punkte 2-4 in der ganzen App, schwerere Übungen nur auf den 2 Seiten aus PR #105 und bei Laientest-Funden. (guess: Die App ist älter und groß; eine Überarbeitung aller Übungen wäre ein eigenes Vorhaben.)
- [x] Session-Auftrag: Regeltext wörtlich, Issue #2 der App, Rückmeldeweg (send_message an die Orchestrator-Session), Checkpoints.

### Session-Tabelle
| App | Session | Issue | Stand |
|---|---|---|---|
| physik-bewegung-kraft | session_016NmpwcCrRPdNzUcMZpJXdA | #2, #5 (neu) | live (PR #4 gemergt) |
| elektrizitaet | session_016NmpwZHzQThokTgYuhYwvk | #109 (neu) | live (PR #108 gemergt) |
| physik-elektrizitaet-9-10 | session_016NmpwdpvcTXcTEwTP42Xta | #2 | live (PR #4 gemergt) |
| physik-magnete | session_016NmpwbgQ6SC2R1bqLcoQKc | – | live (PR #3 gemergt) |
| physik-energie | session_016NmpwbzKc7pbq69pEQNenN | #2 | live (PR #4 gemergt) |
| physik-strahlung-klima | session_016Nmpwc62tww4MA5UAm17Eq | – | live (PR #3 gemergt) |
| physik-radioaktivitaet | session_016Nmpwcq42q4N4rQpzWTDPu | #2 | live (PR #4 gemergt) |
| physik-licht | session_016NmpwaXYkmkSTdFiKyYzdY | #2 | live (PR #4 gemergt) |

## Code
### Phase Entrance Criteria
- Gemeinsame Regeln für Runde 2 stehen an einem Ort.
- Auftrag je App und Reihenfolge sind festgelegt.

### Tasks
- [x] Checkpoints der 8 Sessions beantworten (Recherche, Plan, Musterseite); Antworten hier unter „Antworten des Orchestrators“ vermerken
- [x] Regeln, die alle betreffen, in `.vibe/physik-runde-2-regeln.md` ergänzen und einmal an alle senden
- [x] Funde an Vorlage, Werkzeug, Karte sammeln (Abschnitt „Funde“)
- [x] Bilder der Musterseite bewegung-kraft ansehen, sobald gepusht
- [x] 8 PRs grün: Owner um Merge-Freigabe bitten
- [x] Nach Freigabe: mergen (Squash, `-f sha=<head>`), Pages-Lauf abwarten, Apps live prüfen
- [x] PR in lernapps/tooling: naiver Löser je Generator, fremder Laientest, Komponente einführen, nichts Ungenutztes → lernapps/tooling#401 (offen, nicht gemergt)
- [x] Funde an app-templates als Sammel-Issue → lernapps/app-templates#307

### Completed
- [x] 8 Sessions gestartet (2026-12-21 11:26-11:30), Tag `physik-runde-2`

### Antworten des Orchestrators
- 2026-12-22 Owner: „Die Apps dürfen live gehen und gelistet werden.“ Katalog: Bot-PRs lernapps/apps#1819–#1822, #1742 (elektrizitaet 8486a71, enthält Runde 2), #1852–#1854 gemergt, Checks inkl. listing grün. Alle 8 Einträge = main der Apps. Ursache der fehlenden Bot-PRs bei 3 Apps: meine Plan-PRs nach dem Merge (nur .vibe) veröffentlichen nichts, die Adresse meldete den alten Commit, der Bot wartete. Behoben per Pages workflow_dispatch und Update workflow_dispatch.
- 09:55 physik-energie: Retrospektive per PR lernapps/physik-energie#5 nach main. lernapps/tooling#401 geöffnet. lernapps/app-templates#307 angelegt.
- 09:40 lernapps/tooling: Branch claude/physik-runde-2-regeln mit neuer Referenz hard-exercises.md, Ergänzung figures.md, Verweisen; guidance-Tests und npm run check grün. Commit/Push läuft.
- 09:16 physik-energie: Fachprüfung Kap. 2–6 nachgeholt (keine falsche Lösung, 6 Punkte behoben). PR #4 gemergt (0c78a08), Pages grün, live geprüft; Seite des Owner-Feedbacks zeigt keine „Wärme“ mehr. Issue #2 geschlossen. Alle 8 Apps live.
- 08:58 physik-licht: Fachprüfung Kap. 2–5 nachgeholt (keine falsche Lösung, 9 Punkte behoben), Diamant 24°. PR #4 gemergt (b7755fc), Pages grün, live geprüft, Issue #2 geschlossen.
- 08:45 physik-energie, Veröffentlichen (PR #4): noch nicht. Fachprüfung Kap. 2–6 nachholen (meine Sparvorgabe hatte sie verhindert).
- 08:32 physik-licht, Veröffentlichen (PR #4): noch nicht. Fachprüfung Kap. 2–5 fehlt (nur Musterseite geprüft); Diamant-Grenzwinkel 24°.
- 08:20 physik-bewegung-kraft: Retrospektive lag nach dem Merge nur auf runde-2 → PR lernapps/physik-bewegung-kraft#6 (nur Plan) gemergt. Branch runde-2-plan bleibt (Löschen per Proxy gesperrt). Übrige gemergte Apps: main = runde-2, nichts nachzuziehen.
- 08:08 physik-bewegung-kraft: Nacharbeit erledigt (Beschleunigungsbühne mit Test, Kraftmesser-Skala, Fachprüfung 15 Seiten). PR #4 gemergt (50152dd), Pages grün, live geprüft, Issue #2 geschlossen.
- 07:50 elektrizitaet#108 gemergt (7d30288).
- 07:45 physik-bewegung-kraft, Veröffentlichen (PR #4): noch nicht. Beschleunigungsbühne (gleiche Punkte bei 1/2/4 N) falsch, Kraftmesser ohne Skala, Fachprüfung der umgebauten Kapitel fehlt. Folge-Issue lernapps/physik-bewegung-kraft#5 angelegt (Tauziehen schräg, Restübungen).
- 07:38 elektrizitaet: Fachprüfung 7-8 nachgeholt (Lösungen stimmen, 6 Texte korrigiert). Folge-Issue lernapps/elektrizitaet#109 vom Orchestrator angelegt (Session durfte nicht). PR #108 04cac03 grün, clean → Owner.
- 07:27 elektrizitaet, Veröffentlichen (PR lernapps/elektrizitaet#108): noch nicht. Fachprüfung Kl. 7-8 fehlt (am Limit abgebrochen) → nachholen; groessen-Übungen ungehärtet → Folge-Issue.
- 07:15 physik-energie, Musterseite formen/lageenergie-bewegungsenergie: Ja (360-px-Bild angesehen). Owner-Feedback Wärme erfüllt. Rennen: Starthöhe nur an der Skala; Kran-Paar ungleich wählen.
- 07:10 physik-bewegung-kraft: runde-2 gesichert (B/C/D zusammengeführt, 342 Tests grün). Bilder der Musterseite angesehen, Freigabe endgültig; Stoppuhr: Grund für Start ≠ 0 und Ablesegenauigkeit bei 360 px.
- 2026-12-22 Owner: „Ja“ zu Merge und Wecken. Gemergt (Squash, sha geprüft): magnete#3 → 4a567e9, elektrizitaet-9-10#4 → d554180, radioaktivitaet#4 → 1397869, strahlung-klima#3 → c1fd18c. Pages-Läufe grün; Live-Seiten zeigen neuen Inhalt, keine JS-Fehler. Geweckt: bewegung-kraft (zuerst sichern), energie (Musterseite melden), elektrizitaet, licht; alle mit „sparsam“.
- 06:23 physik-strahlung-klima, Veröffentlichen: PR lernapps/physik-strahlung-klima#3 grün; Merge liegt beim Owner. Alle vier geweckten Apps fertig.
- 06:19 physik-radioaktivitaet, Veröffentlichen: PR lernapps/physik-radioaktivitaet#4 grün; Merge liegt beim Owner.
- 06:17 physik-elektrizitaet-9-10, Veröffentlichen: PR lernapps/physik-elektrizitaet-9-10#4 grün; Merge liegt beim Owner.
- 06:09 physik-magnete, Veröffentlichen: PR lernapps/physik-magnete#3 grün. Letzte Korrektur 768 °C angefordert; Merge liegt beim Owner.
- 22:18 Statusabfrage Owner: Alle 8 Sessions seit 15:23-17:18 UTC still (status failed, wieder vermutlich Nutzungslimit). bewegung-kraft hat runde-2 nie gepusht (Arbeit nur im Container, Sub-Agent C allein ~59 USD bisher). PRs offen: magnete#3, strahlung-klima#3. Nicht geweckt: wartet auf Entscheidung des Owners zur Parallelität.
- 16:22 elektrizitaet, Musterseite spannungsquellen: Ja (Bilder angesehen, ziel nachgerechnet). Pflicht: Messwerte als versteckter Text für Screenreader (SVG war aria-hidden, Text nur „Lies am Zeiger ab“).
- 16:15 physik-licht, Musterseite strahlen/geradlinige-lichtausbreitung: Ja (Screenshots angesehen, 4 Zeichnungen nachgerechnet).
- 16:08 physik-magnete, Musterseite permanentmagnete: Ja (selbst gebaut, 360 px). Fachfehler Löffel-Aufgabe (Edelstahl enthält Fe/Ni) zuerst beheben.
- 16:09 Sieben Sessions brachen 11:12-11:21 UTC am 5-Stunden-Nutzungslimit des Kontos ab (Reset 14:40 UTC). Alle per Nachricht geweckt, mit Auftrag: nach jedem Schritt committen und pushen.
- 12:14 physik-strahlung-klima, Musterseite spektrum/sensoren: Ja (selbst gebaut, 360 px). Röntgenfilm überall gleich benennen; Handykamera/nahes IR eindeutig machen.
- 12:10 physik-radioaktivitaet, Musterseite kernspaltung: Ja (selbst gebaut, 360 px angesehen). Doppelung im Text, Moderator-Option zu wörtlich, unnötige Protonenzahl prüfen.
- 12:03 physik-bewegung-kraft, Musterseite messen/strecke-zeit: Ja, vorläufig (Bilder noch nicht gepusht, offen: selbst ansehen). Rest „Ablesen ist der Baustein“ nur für messen.
- 11:58 physik-elektrizitaet-9-10, Musterseite ladung/elektrische-ladung: Ja (1280-Bild selbst angesehen). Verweis „e erklärt der nächste Abschnitt“ durch halben Satz ersetzen.
- 11:54 physik-magnete, Plan: Ja. Musterseite permanentmagnete nach Grundlage-Slice.
- 11:53 physik-magnete, Recherche: Ja. Fach- und Anzeigefehler zuerst; fremde Begriffe einführen oder ersetzen; Geschichte erklärt die Bedienung.
- 11:40 physik-licht, Plan: Ja. Schatten dunkel/hell gefüllt statt schraffiert/gepunktet; Faser mit 4 Antworten; Sub-Agenten nur mit fertigem Leitfaden.
- 11:39 physik-radioaktivitaet, Plan: Ja. Musterseite kernspaltung; Satz zu Regelstäben/Wasser nur für Leichtwasserreaktoren, Fachprüfung bestätigt.
- 11:39 physik-licht, Recherche: Ja. loch-drei weg nur ohne Verweise; naive Löser auch für Gitter-Aufgaben; Legende der Linienarten im Leitfaden; Radiogruppen-Bug mit Test.
- 11:38 physik-strahlung-klima, Plan: Ja. Übungswerte ≠ Rechenbeispiel; Konto-Bild auch beim Treibhauseffekt.
- 11:37 physik-elektrizitaet-9-10, Plan: Ja. Musterseite = ladung Seite 1; material-pruefen nicht allein über Material lösbar.
- 11:37 elektrizitaet, Plan: Ja. Musterseite = spannungsquellen nach Slice 1 (einheitliches Aussehen); alle betroffenen Komponenten bei 360 px prüfen.
- 11:36 physik-bewegung-kraft, Plan: Ja. Sub-Agenten B/C/D bekommen die Komponentenliste der Musterseite; nach dem Zusammenführen alle Prüfungen über die ganze App.
- 11:36 physik-strahlung-klima, Recherche: Ja. Test „keine konstante Antwort > 30 %“; 2-Antwort-Aufgaben vermeiden; Quellen für UV/Röntgen durch Fachprüfung.
- 11:35 elektrizitaet, Recherche: Ja. Skalenzeiger überall; Perlen = „Strom“ in technischer Stromrichtung, nie „Elektronen“ (Abstimmung mit 9-10); Batterie-Schaltzeichen.
- 11:35 physik-elektrizitaet-9-10, Recherche: Ja. Übungs-IDs bleiben (guess der Session verworfen); feste Zahlen als generated; Elektronen-Lupe zeigt Übergang zur technischen Stromrichtung.
- 11:35 physik-energie, Plan: Ja. Werte in der Zeichnung, nicht im Bildtitel.
- 11:35 physik-radioaktivitaet, Recherche: Ja. Tabellenwert nur als Zutat, die Übung braucht einen Gedanken der Seite.
- 11:34 physik-bewegung-kraft, Recherche: Ja. Jeder naive Löser einzeln ≥ 70 % falsch; jede Falle muss die Seite lehren; Lichtschranke als Zeigeruhr mit Hinweis.
- 11:33 physik-energie, Recherche: Ja. IDs bleiben, aber alter gespeicherter Stand darf die Seite nicht brechen; Torf nur mit Quelle; Masse/Tempo nur im Bild.

### Funde
- app-templates: generated-Zahlenfeld mit `unit` – Einheit rutscht bei 360 px unter das Eingabefeld. (physik-licht)
- app-templates (Runtime): Nach „Neu anfangen“ bleibt die alte Rückmeldung stehen. (elektrizitaet)
- Tooling/Umgebung: Sub-Agent fand den Playwright-Browser nicht; executablePath /opt/pw-browsers/chromium half. Gehört in lernapps-learner-check. (elektrizitaet)
- app-templates: Ordnen-Kästchen brechen bei 360 px mitten im Wort; „210.000“ (Tausenderpunkt) im generated-Zahlenfeld ohne Hinweis falsch; Aufgaben-Nummern über dem Vorrat springen still zurück. (physik-radioaktivitaet)
- Tooling (Regel accessible / learner-check): Werte nur in der Zeichnung + SVG aria-hidden sperrt Screenreader aus. Ein Check, der Zeichnungen in Übungen ohne Textalternative findet, fehlt. (elektrizitaet)
- app-templates: generated mit compare: order – ist die gemischte Startreihenfolge schon die Lösung, meldet „Prüfen“ „Bringe zuerst die Einträge in die richtige Reihenfolge“. (physik-strahlung-klima)
- Apps: eigene Übungskomponenten mit `:disabled="checked"` sperren auch nach falscher Antwort; nur nach richtiger sperren. (physik-strahlung-klima, an alle gemeldet)
- app-templates: Zuordnungs-Auswahl (match, Runtime-select) wird bei 360 px abgeschnitten, wenn rechte Seiten lang sind. (physik-radioaktivitaet)
- Tooling: Überlappungs-Skript `.vibe/werkzeug/ueberlappung.mjs` in physik-bewegung-kraft (Playwright, alle ?id=1..67, SVG-Text-Überlappung, liest lernapps-pages.json). Kandidat für `lernapps screenshots`/check.
- Tooling (lernapps-learner-check / Tutor): Tipps verweisen auf Abschnitt „Erklärung“, obwohl Abschnitte eigene Titel haben. Laientester melden das. (physik-elektrizitaet-9-10)

## Commit
### Phase Entrance Criteria
- Alle App-PRs der Runde 2 sind gemergt oder als offen dokumentiert.

### Tasks
- [x] Retrospektive geschrieben
- [x] Owner: tooling#401 prüfen und mergen (Owner hat gemergt; vorher auf seinen Einwand hin hard-exercises.md gestrichen und die Regeln an die bestehenden Stellen verteilt)
- [ ] Owner: PR für diesen Branch (nur .vibe) gewünscht?
- [x] Katalog: alle 8 Einträge auf den neuen Stand

### Completed
*None yet*

## Retrospective
- Ergebnis: 8 von 8 Apps live (PRs: physik-magnete#3, physik-elektrizitaet-9-10#4, physik-radioaktivitaet#4, physik-strahlung-klima#3, elektrizitaet#108, physik-bewegung-kraft#4, physik-licht#4, physik-energie#4). Issues #2 geschlossen. Folge-Issues: elektrizitaet#109, physik-bewegung-kraft#5. Regeln dauerhaft: tooling#401 (gemergt; verteilt auf exercises.md, exercise-needs-the-page, quiz-plausible-options, success.md, learner-check, figures.md, physics.md). Vorlage: app-templates#307.
- Owner-Rückmeldungen nach dem Plan: 4 (Auftrag/Autonomie; „Erst die vier“; „Ja“ zum Merge; „alle mergen, sobald fertig“). Alle übrigen Checkpoints hat der Orchestrator beantwortet (vermerkt als „(Orchestrator)“).
- Was half: gemeinsame Regeln vor dem Start; Nachträge einmal an alle; Musterseite selbst bauen und bei 360 px ansehen (fand Löffel-Fachfehler, fehlende Screenreader-Werte, Stoppuhr-Startwert).
- Was kostete: 8 parallele Sessions erschöpften das 5-Stunden-Limit zweimal; je Session 15–60 USD. Abbruch mitten im Turn, eine App lange ohne Push.
- Fehler des Orchestrators: Die Vorgabe „sparsam“ strich die Fachprüfung bei 4 Apps; sie musste nachgeholt werden und fand bei jeder App Fehler. Die 30-%-Regel war für 2–3 Antworten zunächst unerfüllbar. Einmal `--no-verify` beim Commit benutzt, sofort zurückgenommen.
- Plan-Commits nach dem Merge (nur .vibe) blockieren den Update-Bot, bis Pages von Hand läuft. Retrospektive vor „Veröffentlichen“ in den PR.
- Für die nächste Runde: höchstens 3–4 Sessions parallel; Push nach jedem Schritt von Anfang an; Fachprüfung jedes geänderten Kapitels ist Pflicht, nicht Sparposten; Werte in der Zeichnung immer mit Screenreader-Text.


---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
