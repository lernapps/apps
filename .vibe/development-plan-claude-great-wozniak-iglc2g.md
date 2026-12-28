# Development Plan: apps (claude/great-wozniak-iglc2g branch)

*Generated on 2026-12-28 by Vibe Feature MCP*
*Workflow: [greenfield](https://codemcp.github.io/workflows/workflows/greenfield)*

## Goal
Eine interaktive App, mit der absolute Anfänger jeden Alters Klavier lernen: vom ersten Ton bis zum flüssigen
beidhändigen Spiel einfacher Stücke. Die App hört zu und sagt bei jedem Ton, was stimmt und was nicht.

## Key Decisions
Von der Person, die den Auftrag gab, entschieden (2026-12-28):

- KD-1 Zielgruppe: alle, die noch nicht Klavier spielen, Kinder und Erwachsene.
- KD-2 Eingabe: Tasten auf dem Bildschirm, E-Piano per MIDI, echtes Klavier per Mikrofon.
- KD-3 Ziel der ersten Version: beidhändig spielen.
- KD-4 Eigenes Repo `mrsimpson/Piano`, nicht unter `lernapps`. Der Katalog bekommt später nur einen Eintrag, wie bei
  „Intervall-Garten“ (`mrsimpson/intervalle-wiese`).

Vorschläge, noch nicht bestätigt:

- V-1 Archetyp `interactive`: Die Lernenden handeln in Echtzeit; ein Trainer ist nie ein `explainer` (Skill `lernapps-app`).
- V-2 Sechs Etappen (siehe Notes). Gebaut wird zuerst ein Stück durch alle Schichten, dann Etappe für Etappe.
- V-3 Zwei Spielweisen je Stück: „Warten“ (die App wartet auf den richtigen Ton) und „Im Takt“ (Metronom, Tempo wählbar).
- V-4 Aussehen: ruhig und erwachsen, ohne Figuren und Punktejagd, damit es Kindern und Erwachsenen passt.
- V-6 `pianobuddy` ersetzen, nicht darauf aufbauen. Seine Idee lebt als Modus „Bunt“ weiter (siehe Notes). `pianobuddy`
  bleibt online, bis der Modus alles kann, was Kinder dort heute tun.
- V-7 Farbe ist eine Hilfe, die sich abschalten lässt: im Modus „Bunt“ immer an, im Kurs blendet sie sich schrittweise aus.
- V-5 Sprache: erst Deutsch; die Texte liegen in Nachrichtendateien, Englisch kann folgen.

## Notes
### Einordnung in Plattform-Design und Architektur
- Erlebnis: `x-child-struggles` („Understand a topic at one's own pace“). Das Plattform-Design denkt an Schule; Erwachsene
  ohne Schulbezug sind dort keine eigene Rolle. Der Eintrag verlangt `grades` (1 bis 13), „Erwachsene“ kann er nicht sagen.
- Baustein: App im Repo ihres Autors, gebaut mit `@lernapps/app-templates` und `@lernapps/tooling`. Der Katalog liefert
  eine Kopie aus (KD-21).
- Regeln: kein Konto, kein Tracking, nichts verlässt das Gerät, bedienbar bei 360 px, WCAG 2.1 AA, Abweichungen in `limits`.
- Lernlandkarte Musik, passende Bausteine: `klaviatur-tasten`, `oktave`, `notensystem`, `noten-benennen`, `bassschluessel`,
  `vorzeichen-lesen`, `melodie-lesen`, `notenwerte-erkennen`, `rhythmus-lesen`, `spieltechnik-instrument`, `ueben-strategien`,
  `dreiklang`. Beidhändiges Spiel und Fingersatz kennt die Karte nicht.

### Abgrenzung
- Keine App im Katalog lehrt das Klavierspielen. „Musik erleben“, „Intervall-Garten“ und zwei Apps zur Notenlehre behandeln
  Hören, Noten, Rhythmus und Intervalle.
- Aus `lernapps/musik` (MIT-Lizenz) lassen sich Klavierklang, Notenzeile, Klaviatur, Tonhöhenerkennung
  und die Tonfreigabe auf dem iPhone als Vorlage nutzen.

### Bestandsaufnahme `mrsimpson/pianobuddy` (geprüft 2026-12-28)
- Ziel damals: bunter, einfacher Einstieg für kleine Kinder. Didaktik fehlt (Angabe der Person, die den Auftrag gab).
- Zustand: MIT, Vue 3, rund 7100 Zeilen in `src` mit Tests. Typprüfung und Build laufen; 129 Tests grün, 34 übersprungen.
- Gut: farbige Noten im Klaviersystem (OpenSheetMusicDisplay), farbige Balken nach Tonlänge, Import von MusicXML, Druck.
- Es fehlt die Grundlage für den Kurs: Noten sind je System eine einfache Liste ohne Startzeit. Akkorde klingen nacheinander,
  Haltebögen und gleichzeitige Stimmen gehen verloren, abgespielt wird nur ein System. Keine Eingabe über MIDI oder Mikrofon.
- Fehler: Die Tondauer rechnet fest mit 4 Einheiten je Viertel (`src/utils/durationUtils.ts`). Dateien mit 1 oder 2
  Einheiten spielen vier- oder zweimal zu schnell. Punktierung fehlt in der Balkenlänge.
- Eigenes Gerüst mit Dexie statt `@lernapps/app-templates`; der Umbau berührt fast jede Schicht.
- Übernehmen: Farbzuordnung, Balkenansicht, Druck, Entpacken von MXL; als Vorlage, nicht als Kopie.
- Rechte: „Alle meine Entchen“ nennt einen Arrangeur, eine Rechteinhaberin und MuseScore als Quelle, „Alle Jahre wieder“ MuseScore.
  Eine Lizenz steht nicht dabei. Nicht übernehmen, eigene Sätze schreiben.

### Lernweg (Vorschlag)
1. Ankommen: Sitz und Handhaltung, Fingerzahlen, das C finden, erste Töne nach Gehör.
2. Rechte Hand: fünf Töne C bis G, Violinschlüssel, Viertel, Halbe, Ganze; erste Lieder.
3. Linke Hand: fünf Töne, Bassschlüssel; Lieder für links.
4. Hände im Wechsel: Eine Melodie wandert von Hand zu Hand.
5. Hände zusammen: erst gehaltene Töne links, dann Quinten und Dreiklänge, dann eigene Bewegung.
6. Flüssig spielen: Daumenuntersatz, Tonleiter, schwarze Tasten, Achtel, ganze Stücke im Tempo.

Jede Einheit: hören, sehen, langsam spielen, im Takt spielen. Schwere Takte lassen sich einzeln und nach Händen getrennt üben.
„Flüssig“ heißt hier: ein einfaches Stück beidhändig, ohne Stocken, im Zieltempo.

### Grenzen der Eingaben
- Bildschirm: Zwei Hände brauchen ein Tablet oder einen Touch-Monitor. Auf dem Handy übt man eine Hand, die App spielt die andere.
  Fingertechnik und Anschlag lernt man dort nicht.
- MIDI: Safari kann es weder auf dem iPhone noch auf dem iPad (geprüft 2026-12-28, caniuse.com/midi, WebKit-Fehler 107250 offen).
- Mikrofon: Die App kennt die erwarteten Töne und muss sie nur bestätigen, nicht frei erkennen. Ob das für beide Hände zugleich
  reicht, ist UNGEPRÜFT und das größte Risiko. Kandidat: `@spotify/basic-pitch` (Apache-2.0), Verzögerung ungeprüft.
- Haltung und Fingersatz kann keine der drei Eingaben prüfen; die App zeigt sie nur.

### Nicht in der ersten Version
Pedal, Dynamik als Bewertung, eigene Noten hochladen, Konto, Rangliste, geschützte Lieder.

### Quellen für Stücke
Nur gemeinfreie Lieder und Stücke, eigene Sätze; Quelle je Stück nennen.

### Verfahren
Dieser Plan liegt vorläufig hier. Sobald das neue Repo steht, zieht er dorthin um; dort gilt zusätzlich der Plan von
`@lernapps/tooling`.

## Ideation
### Tasks
- [ ] Vorschläge V-1 bis V-7 und den Lernweg bestätigen lassen
- [ ] Anzeigenamen der App festlegen (Vorschlag: „Zwei Hände“)

### Completed
- [x] Created development plan file
- [x] Zielgruppe, Eingabe, Lernziel und Ort erfragt
- [x] Katalog, Lernlandkarte, Plattformregeln und Archetypen geprüft
- [x] Namen des Repos festgelegt: `mrsimpson/Piano`
- [x] `pianobuddy` geprüft: ersetzen, Idee als Modus behalten (V-6)
- [x] Lernweg, Umfang und Grenzen entworfen

## Architecture
### Entrance Criteria
- [ ] Ziel, Zielgruppe, Lernweg und Umfang der ersten Version sind von der Person, die den Auftrag gab, bestätigt
- [ ] Einordnung in Plattform-Design und Lernlandkarte ist beschrieben
- [ ] Offene Fragen der Ideation sind entschieden

### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*

## Plan
### Entrance Criteria
- [ ] Eingabe, Taktmessung und Lernstand sind entworfen, mit Begründung der Entscheidungen
- [ ] Ein Versuch zeigt, was das Mikrofon beim beidhändigen Spiel leistet
- [ ] Repo `mrsimpson/Piano` existiert, der Plan ist dorthin umgezogen

### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*

## Code
### Entrance Criteria
- [ ] Aufgaben sind in lauffähige Schritte geschnitten; der erste führt ein Stück durch alle Schichten
- [ ] Lieder und Quellen (gemeinfrei) stehen fest
- [ ] Plan ist bestätigt

### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*

## Finalize
### Entrance Criteria
- [ ] `lernapps check` und alle Tests laufen ohne Fehler
- [ ] Jeder Bildschirm ist bei 360 px, auf dem Tablet und am Desktop geprüft
- [ ] MIDI und Mikrofon sind an echten Instrumenten geprüft; das kann nur ein Mensch

### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*



---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
