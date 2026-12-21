# Physik-Explainer Runde 2: gemeinsame Regeln

Epic lernapps/apps#376. Gilt für alle 8 Apps: physik-bewegung-kraft, elektrizitaet (Kl. 5-8: Punkte 2-4 in der ganzen App; Übungen schwerer auf den 2 Seiten aus PR #105 und dort, wo der Laientest es meldet. Seiten-IDs, URLs und Tutorregeln bleiben.), physik-elektrizitaet-9-10, physik-magnete, physik-energie, physik-strahlung-klima, physik-radioaktivitaet, physik-licht.

Diese Regeln ergänzen die AGENTS.md der App und die `lernapps-*`-Skills. Bei Widerspruch gilt die AGENTS.md der App. Neue Erkenntnisse meldet die Session dem Orchestrator. Er ergänzt sie hier und schickt sie einmal an alle.

## Auftrag (5 Punkte)

1. **Schwerere Übungen.** Alle Übungen aus dem Issue #2 der App, dazu jede Übung, die der fremde Laientest als „ohne die Seite lösbar“ meldet.
2. **Komponente einführen.** Jede interaktive Komponente wird beim ersten Einsatz in der App mit einer kleinen Geschichte eingeführt, nicht nur beschrieben. Beispiel: „Stell dir vor, ein Auto fährt an einer Kamera vorbei, die in gleichen Zeitabständen blitzt.“ Danach erst: was man sieht, was man bedient.
3. **Komponenten gleich nutzen.** Gleiche Komponente, gleiche Bedienung, gleiche Begriffe, gleiche Beschriftung in der ganzen App. Eine Liste je Komponente in `.agents/skills/app-content/SKILL.md` hält fest: Name, Bedienung, Begriffe, Beschriftung, Seite der Einführung.
4. **Nichts Ungenutztes.** Keine Legende, kein Regler, keine Größe, kein Begriff, den die App nie nutzt. Beispiel (Owner, physik-energie, Seite formen/lageenergie-bewegungsenergie, Block 2): Legende „Lage / Bewegung / Wärme“, obwohl die Komponente dort nie Wärme zeigt. Prüfe jede Komponente: Was sie zeigen kann, muss auf dieser Seite vorkommen.
5. **Fremder Laientest.** Ein Sub-Agent ohne deinen Kontext prüft als Lernender (Skill `lernapps-learner-check`). Er bekommt nur Adresse, Klassenstufe und die Brief-Vorlage, keine Lösungen, keine Erklärung deiner Absicht. Ein zweiter Sub-Agent prüft fachlich. Du schreibst ihre Funde in `.vibe/laientest.md` (Abschnitt „Runde 2“) und behebst sie.

## Übungen

- **Naiver Löser je Generator.** Jeder generated-Generator exportiert `naiv(task)`: die Antwort ohne die Seite, also aus Alltag, Titel, der größten oder ersten Zahl, dem Raten einer Richtung. Ein Test prüft über 67 Seeds: Der naive Löser liegt bei mindestens 70 % falsch. Muster: `physik-bewegung-kraft/src/components/MessgeraetAufgabe.test.ts`.
- **Statische Übungen** (choice, order, match …) prüft der fremde Laientest. Was er ohne Seite löst, wird schwerer oder fliegt raus. Ein Rest bleibt nur mit Begründung je Aufgabe im Bericht.
- Gibt es eine Zeichnung, liest man die Werte dort ab. Im Aufgabentext steht keine Zahl, die in der Zeichnung steht.
- Messgeräte haben Zeiger und Skala, keine Digitalanzeige.
- Werte nur in der Zeichnung gilt für Sehende. Screenreader bekommen dieselben Angaben als visuell versteckten Text (Regel `accessible`): Zeigerstand mit Skala, Längen, Spannungen, Beschriftungen. Eine Zeichnung mit `aria-hidden` ohne solchen Text sperrt blinde Lernende aus. (Nachtrag 16:22, aus elektrizitaet)
- Optionen sind ähnlich lang und grammatisch gleich gebaut. Die richtige steht an wechselnden Stellen. Distraktoren sind echte Fehlvorstellungen der Stufe.
- Die Rückmeldung nennt Fehler und Weg, nie das Ergebnis. Auch nicht verdeckt: Bei wenigen Antworten verrät „das Gegenteil der gewählten Antwort“ die Lösung. (Nachtrag 11:53, aus physik-magnete)
- Seed-Bereiche mischen die Fälle; kein Pool unter 67 verschiedenen Aufgaben, wo der Generator mehr hergibt.
- Jede Falle lehrt die Seite vorher. Schwerer heißt: Die Übung braucht einen Gedanken der Seite, nicht einen Trick, den die Seite nie zeigt. Fehlt der Gedanke, kommt ein kurzer Block auf die Seite, oder die Falle fliegt raus. (Nachtrag 11:34)
- Mehrere naive Löser je Generator sind erlaubt (Alltag, Dreisatz …). Jeder liegt einzeln bei ≥ 70 % falsch. (Nachtrag 11:34)
- Zusatztest je Generator: Keine konstante Antwort und nicht „die größte Zahl“ trifft bei mehr als 30 % der Seeds. Daraus folgt: Generierte Auswahl braucht mindestens 4 etwa gleich oft richtige Antworten. Bei 2 oder 3 möglichen Antworten wird die Aufgabe eine Zahl, eine Reihenfolge oder eine Auswahl aus mehreren Teilen. (Nachtrag 11:36/11:41, aus physik-strahlung-klima)
- Keine trivialen Übungen. Zu leicht ist: „Wer ist älter: 1950 oder 2000 geboren?“
- Animationen laufen in Echtzeit (Takt 2 s = 2 s).

- Tipps und Rückmeldungen nennen einen Abschnitt mit seinem echten Titel, nie „die Erklärung“. (Nachtrag 11:58)
- Zahlenfelder lesen auch „6 e“, „+6“, „−2“ (Minuszeichen U+2212) und Komma. (Nachtrag 11:58)

## Prüfen

- Jede geänderte Komponente bei 360 px mit 5 Seeds ansehen: nichts überlappt.
- Reihenfolge: erst naiver Löser (Tests grün), dann Laientest.
- Laientest gleich nach der ersten überarbeiteten Seite jedes Kapitels, nicht erst am Ende.
- LLM-Laientester lösen viel durch Nachdenken. Ein Rest bleibt; er wird pro Aufgabe im Bericht begründet.
- Seiten-IDs, URLs und Tutorregeln bleiben gleich (bestehende Links und Fortschritt der Lernenden).
- Übungs-IDs bleiben, auch wenn die Art einer Übung wechselt. Dann prüfen: Ein gespeicherter Stand der alten Art bricht die Seite nicht. (Nachtrag 11:33, aus physik-energie)

## Ablauf und Rechte

- Plan: `npx --no -- lernapps plan new runde-2`. Ziel, Entscheidungen und Funde in der Sprache des Owners (Deutsch).
- Checkpoints (Recherche, Plan, Musterseite): Melde sie dem Orchestrator, nicht dem Owner. Der Orchestrator antwortet in der Rolle des Owners; vermerke das bei `plan done --answer` als „(Orchestrator)“.
- Branch `runde-2`, neu ab `origin/main`. Der alte Branch `work` aus Runde 1 bleibt unberührt. Push nur auf `runde-2`, nie auf `main`. Immer `git push origin runde-2`, nie bloß `git push`. Nie `--no-verify`.
- Am Ende: PR `runde-2` → `main`, Checks grün, dann Checkpoint „Veröffentlichen“ an den Orchestrator. Nicht selbst mergen. Den Merge gibt der Owner frei.
- Funde an Vorlage, Werkzeug (`lernapps/tooling`) oder Karte nicht selbst beheben. Melde sie dem Orchestrator.
- Commits ohne Signatur, wenn GPG fehlt.
