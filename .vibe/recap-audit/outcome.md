# Ergebnis: Intro und erste Lernseite abgestimmt (Stand 2026-12-01)

## Plattform

- app-templates#260 (Kasten „Worum geht es?“ auf der ersten Lernseite) gemergt, Release 0.35.0.
- tooling#355 (Warnung `recap-no-setting`, Skill-Abgrenzung `intro`/`recap`, Anhebung auf app-templates 0.35.0)
  gemergt, Release 0.21.0.

## Explainer (18 von 18 gemergt, je nach Haiku-Prüfung „green“ und grünen Prüfungen auf GitHub)

englisch-saetze-verbinden#10, englisch-geschichten#6, englisch-zeiten#11, englisch-adjektive-adverbien#6,
informatik-tabellen#7, informatik-internet#5, informatik-ki#7, informatik-digitale-welt#9, informatik-html-css#4,
informatik-automaten#7, informatik-dateien#9, mathe-muster-zaehlen#7, mathe-saetze-entdecken#7,
mathe-kreis-koerper#8, mathe-wurzeln-potenzgesetze#7, mathe-zuordnungen-funktionen#7,
informatik-datenstrukturen#8, mathe-arithmetik#26.

Mehrere Runden waren nötig bei informatik-ki (2), informatik-dateien (3), informatik-datenstrukturen (4),
mathe-kreis-koerper (2), mathe-wurzeln-potenzgesetze (2), mathe-arithmetik (2). Echte Befunde der Prüfer: Wörter vor
ihrer Erklärung benutzt, gelöschtes Beispiel, falsche Aufzählung („die ersten Quadratzahlen … 400“), fehlende
Dezimalform, Ausblick auf der recap-Seite, intro de/en nicht gleich.

## Offen (Folgeaufgaben)

- recap-Seiten späterer Kapitel mit Schauplatz und Figuren (zum Beispiel informatik-internet `src/webseite`,
  informatik-datenstrukturen `src/reihen`, informatik-digitale-welt `src/recht`, informatik-html-css `src/webseite`):
  die Warnung `recap-no-setting` prüft sie nicht, weil „Loslegen“ sie nicht überspringt.
- Verwaiste Bilddateien nach den Verschiebungen (zum Beispiel galerie-1.svg, anhaenger-leer.svg).
- Die Skill-Dateien `app-content/SKILL.md` einzelner Explainer beschreiben teils noch den alten Zustand der recap-Seite.
- 20 von 38 Explainern waren im Audit in Ordnung; 15 weitere Explainer ohne recap am Anfang sind nicht betroffen.
- Warnung für ein sehr langes `intro` (nicht umgesetzt).
