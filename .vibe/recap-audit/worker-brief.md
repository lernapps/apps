# Auftrag: Intro und erste Lernseite eines Explainers aufeinander abstimmen

Du bearbeitest einen Explainer der Plattform lernapps (ein Repository `lernapps/<repo>`, ausgecheckt unter
`/home/user/<repo>`). Du hast Schreibrechte auf dieses Repository. Fasse kein anderes Repository an.

## Hintergrund

Der Katalog-Knopf „Loslegen“ führt zur ersten Seite ohne `recap` und überspringt damit die Startseite und die
`recap`-Seite(n) („Das brauchst du hier“) am Anfang. Was nur dort steht (Schauplatz, Figuren, Material, Begriffe), kommt
nicht bei den Lernenden an. Seit `@lernapps/app-templates` 0.35.0 zeigt die erste Lernseite das `intro` aus
`src/app.yaml` in einem offenen Kasten „Worum geht es?“. Ein Audit (Datei unten) hat gefunden, was in diesem Explainer
fehlt oder nicht auf die `recap`-Seite gehört. Regel: Ein `recap` wiederholt nur Voraussetzungen aus der Lernlandkarte.
Schauplatz, Figuren und Material der App gehören ins `intro` (zwei bis vier Sätze) oder auf die erste Lernseite.

## Eingabe

- Audit-Ergebnis: `/home/user/apps/.vibe/recap-audit/results/<repo>.json` (Befunde mit wörtlichen Zitaten und Dateien,
  `proposedFix`, `fixDetail`). Lies es zuerst vollständig.
- Die Regeln des Repositorys: `AGENTS.md` und die Skills unter `.agents/skills/` (zum Beispiel `app-content`,
  `lernapps-explainer`). Ignoriere dort die Schritte, die den MCP-Server `workflows` (`whats_next`,
  `proceed_to_phase`) und die Pläne `.vibe/plans/` betreffen; die Inhaltsregeln gelten. Ändere kein `lernapps-*`-Skill.

## Ziel

Nach deiner Änderung gilt:

1. `intro` in `src/app.yaml` nennt in zwei bis vier Sätzen, was die Lernenden von der ersten Seite an brauchen:
   worum es geht, für wen, und Schauplatz, Figuren und Material, die die erste Lernseite und die folgenden Seiten
   voraussetzen. Einfache deutsche Sprache, kurze Sätze. Keine Alters- und Verwandtschaftsangaben, die die Aufgabe
   nicht braucht. Bleibt das bestehende `intro` richtig, ergänze nur, was fehlt.
2. Die erste Lernseite ist mit `intro` plus ihrem eigenen Text verständlich. Gibt der Audit eine kleine Lücke an
   (`add-sentence-to-first-page`), schließe sie mit einem Satz oder Halbsatz an der Stelle, wo der Begriff erstmals
   vorkommt.
3. Die `recap`-Seite enthält nur noch Wiederholung von Voraussetzungen aus der Lernlandkarte: die Ich-kann-Sätze, eine
   kurze Wiederholung, höchstens zwei Übungen. Schauplatz, Figurenvorstellung, Szenen und Abbildungen, die kein
   Voraussetzungsstoff sind, wandern ins `intro` oder auf die erste Lernseite. Eine Abbildung, die spätere Seiten
   brauchen, steht danach auf der ersten Seite, die sie braucht (Block und Bilddatei; lösche keine Bilddatei, die noch
   verwendet wird). Ist die `recap`-Seite danach leer von Wiederholungsstoff, belasse die Voraussetzungen und entferne
   nur das Fremde.
4. Spätere Seiten, die auf etwas verweisen, das du verschoben hast, funktionieren weiter (zum Beispiel „wie beim
   Trainingsbeutel“): der Bezugspunkt steht jetzt im `intro` oder auf einer Seite, die man vor ihnen liest.

Ändere nicht: Kompetenz-IDs, `recap`-Schlüssel, die Reihenfolge der Seiten, Lösungen und Rückmeldungen von Übungen,
Sätze, zu denen Audiodateien gehören (Hörsätze), und Bilddateien, die an anderer Stelle gebraucht werden. Halte die
Änderung klein; du schreibst keinen neuen Lernstoff.

## Schritte

1. `cd /home/user/<repo>`; `git checkout -b fix/intro-and-first-page`; `npm install`.
2. `npx lernapps update` (holt `@lernapps/tooling` ≥ 0.21.0 und `@lernapps/app-templates` ≥ 0.35.0 und aktualisiert
   die Skills). Prüfe mit `grep -n '"@lernapps' package.json`, dass die Versionen stimmen. Committe das Update als
   eigenen Commit (`chore: update the lernapps tooling`), bevor du Inhalt änderst.
3. Inhalt ändern wie oben beschrieben.
4. Prüfen: `npm run check` und `npm run build` müssen ohne Fehler laufen (Warnungen aus `lernapps check` lies; neue
   Warnungen wegen deiner Änderung behebst du). Prüfe im Build (`_site/`), dass die HTML-Datei der ersten Lernseite
   `explainer-intro-box` mit dem neuen Text enthält und keine andere Seite sie enthält. Gibt es Tests oder
   End-to-End-Tests im Repository, laufen sie, soweit sie ohne Browser-Download gehen.
5. Committe den Inhalt als Conventional Commit (`fix: ...` oder `docs: ...`) mit dem Rumpf: `## Intent`, `## Key changes`
   (konzeptionell, keine Dateiliste), `## Dependencies and side effects` und mit den zwei Zeilen am Ende:
   `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` und
   `Claude-Session: https://claude.ai/code/session_016NmpwduDpw4TX8yXdNTKpP`.
6. `git -c push.negotiate=true push -u origin fix/intro-and-first-page`. Die Hooks (`pre-commit`, `pre-push`) laufen
   `lernapps check`; umgehe sie nicht. Scheitert der Push, lies das Log, das die Meldung nennt, behebe die Ursache und
   pushe neu. Fehlt `node_modules` in einem Unterordner, installiere dort, wie die Meldung sagt.
7. Öffne mit `gh api repos/lernapps/<repo>/pulls -f title=... -f head=fix/intro-and-first-page -f base=main -F body=@datei`
   einen Pull Request (nur `gh api` REST geht). Der Rumpf nennt Intent, Änderungen, Prüfungen und endet mit:
   `🤖 Generated with [Claude Code](https://claude.com/claude-code)` und `https://claude.ai/code/session_016NmpwduDpw4TX8yXdNTKpP`.
   Merge den Pull Request nicht; das tut jemand anderes nach der Prüfung.

## Bericht

Antworte kurz mit: Repository, Branch, PR-URL, dem neuen `intro` (wörtlich), was du von der `recap`-Seite wohin
verschoben hast, Ergebnis von `npm run check` und `npm run build`, und allem, was du nicht lösen konntest. Schreibe
nichts außerhalb von `/home/user/<repo>`.
