#!/usr/bin/env bash
# Legt die Repositories der Deutsch-Explainer (Epic lernapps/apps#488) in der Organisation lernapps an (leer, öffentlich).
# Aufruf: ./create-repos-deutsch.sh            alle 31
#         ./create-repos-deutsch.sh 1          nur Welle 1 (ebenso 2 und 3)
#         ./create-repos-deutsch.sh 2 3        Welle 2 und 3 in einem Lauf
#         DRY=1 ./create-repos-deutsch.sh      zeigt nur, was angelegt würde
# Voraussetzung: gh angemeldet mit dem Recht, in lernapps Repositories anzulegen.
# main entsteht mit der Regel-Datei .claude/settings.json; gh-pages (zeigt zuerst auf main) und Pages werden hier
# eingeschaltet, die Sessions legen sie nicht selbst an.
# Läuft auch für schon vorhandene Repositories (legt dort main mit der Regel-Datei an, falls main fehlt;
# ein vorhandenes main wird nie verändert).
# Abgeleitet von create-repos-mathe.sh; Unterschiede: Fach, Repo-Liste, Wellen nach Stufe.
set -euo pipefail
ORG=lernapps
TOPICS=(lernapps deutsch)
DRY="${DRY:-}"

# Erster Commit auf main: .claude/settings.json mit den Befehlen, die die lernapps-Skills brauchen.
# Sessions mit nur einem Repository lesen die Datei beim Start (Cloud-Sessions fragen sonst bei jedem npx und git push).
# Nie auf main pushen: Die Regeln nennen nur work und increment/*.
SETTINGS='{
  "permissions": {
    "allow": [
      "Bash(npx --yes @lernapps/tooling *)",
      "Bash(npx --no -- lernapps *)",
      "Bash(npx vp *)",
      "Bash(npm install*)",
      "Bash(npm ci*)",
      "Bash(npm run *)",
      "Bash(git push -u origin work)",
      "Bash(git push -q -u origin work)",
      "Bash(git push origin work)",
      "Bash(git -c push.negotiate=true push -u origin work)",
      "Bash(git -c push.negotiate=true push origin work)",
      "Bash(git push -u origin increment/*)",
      "Bash(git push -q -u origin increment/*)",
      "Bash(git push origin increment/*)",
      "Bash(git -c push.negotiate=true push -u origin increment/*)",
      "Bash(git -c push.negotiate=true push -q -u origin increment/*)",
      "Bash(git -c push.negotiate=true push origin increment/*)",
      "Bash(gh api *)",
      "Bash(gh run *)"
    ]
  }
}
'

run() { if [[ -n "$DRY" ]]; then echo "  [DRY] $*"; else "$@"; fi; }

ensure_settings() {  # $1 = Repository
  if [[ -z "$DRY" ]] && gh api "repos/$ORG/$1/branches/main" --silent 2>/dev/null; then
    echo "  main vorhanden: $1 (Regel-Datei nicht angelegt)"
  else
    run gh api -X PUT "repos/$ORG/$1/contents/.claude/settings.json" -f message="chore: Berechtigungen für die Skills der Sessions" \
      -f content="$(printf '%s' "$SETTINGS" | base64 -w0)" --silent
    echo "  main angelegt mit .claude/settings.json: $1"
  fi
}

ensure_pages() {  # $1 = Repository: Branch gh-pages (zeigt zuerst auf main) und Pages aus gh-pages, Wurzelordner
  if [[ -n "$DRY" ]]; then echo "  [DRY] gh-pages und Pages: $1"; return; fi
  if ! gh api "repos/$ORG/$1/branches/gh-pages" --silent 2>/dev/null; then
    sha="$(gh api "repos/$ORG/$1/git/ref/heads/main" --jq .object.sha)"
    gh api -X POST "repos/$ORG/$1/git/refs" -f ref="refs/heads/gh-pages" -f sha="$sha" --silent
    echo "  gh-pages angelegt: $1"
  fi
  gh api -X POST "repos/$ORG/$1/pages" -f build_type=legacy -f "source[branch]=gh-pages" -f "source[path]=/" --silent 2>/dev/null \
    && echo "  Pages eingeschaltet: $1" || echo "  Pages schon an oder nicht änderbar: $1 (prüfen: Settings, Pages)"
}

# Welle|Issue|Repository|Beschreibung
# Welle = Richtstufe des Explainers: 1 = 5-6, 2 = 7-8, 3 = 9-10. Jeder Explainer liegt in genau einer Richtstufe,
# es gibt keine Inkremente. Reihenfolge in der Welle: lernapps/apps#488, Kommentar „Plan des Epics“.
REPOS=(
  "1|1477|deutsch-wortarten|Wortarten (Explainer Deutsch)"
  "1|1478|deutsch-saetze-bauen|Sätze bauen (Explainer Deutsch)"
  "1|1479|deutsch-zeitformen|Zeitformen (Explainer Deutsch)"
  "1|1476|deutsch-satzzeichen|Satzzeichen (Explainer Deutsch)"
  "1|1480|deutsch-silben-und-laute|Silben und Laute (Explainer Deutsch)"
  "1|1481|deutsch-verwandte-woerter-grossschreibung|Verwandte Wörter, Großschreibung, Nachschlagen (Explainer Deutsch)"
  "1|1482|deutsch-woerter-und-sprachebenen|Wörter und Sprachebenen (Explainer Deutsch)"
  "1|1483|deutsch-miteinander-sprechen-und-ueberzeugen|Miteinander sprechen und überzeugen (Explainer Deutsch)"
  "1|1484|deutsch-vortragen-und-szenen-spielen|Vortragen und Szenen spielen (Explainer Deutsch)"
  "1|1485|deutsch-schreiben-planen-beschreiben|Schreiben planen, beschreiben, berichten (Explainer Deutsch)"
  "1|1486|deutsch-eine-erzaehlung-schreiben|Eine Erzählung schreiben (Explainer Deutsch)"
  "1|1487|deutsch-lesestrategien|Lesestrategien (Explainer Deutsch)"
  "1|1488|deutsch-medien-entdecken|Medien entdecken (Explainer Deutsch)"
  "1|1489|deutsch-geschichten-verstehen|Geschichten verstehen (Explainer Deutsch)"
  "1|1490|deutsch-maerchen-fabeln-sagen|Märchen, Fabeln, Sagen (Explainer Deutsch)"
  "1|1491|deutsch-gedichte|Gedichte (Explainer Deutsch)"
  "2|1492|deutsch-satz-und-verb|Satz und Verb (Explainer Deutsch)"
  "2|1493|deutsch-schwierige-faelle|Schwierige Fälle: Komma und Rechtschreibung (Explainer Deutsch)"
  "2|1494|deutsch-sprache-in-gebrauch|Sprache in Gebrauch (Explainer Deutsch)"
  "2|1495|deutsch-sachlich-schreiben|Sachlich schreiben (Explainer Deutsch)"
  "2|1496|deutsch-figuren-und-innere-welt|Figuren und innere Welt (Explainer Deutsch)"
  "2|1497|deutsch-erzaehler-kurzgeschichte-ballade|Erzähler, Kurzgeschichte, Ballade (Explainer Deutsch)"
  "2|1498|deutsch-argumentieren-und-diskutieren|Argumentieren und diskutieren (Explainer Deutsch)"
  "2|1499|deutsch-recherche-referat-lesen|Recherchieren, Interview, Referat, tiefer lesen (Explainer Deutsch)"
  "2|1500|deutsch-zeitung-werbung-film-theater|Zeitung, Reportage, Werbung, Film, Theater (Explainer Deutsch)"
  "3|1501|deutsch-sprache-und-wirkung|Sprache und Wirkung (Explainer Deutsch)"
  "3|1502|deutsch-schule-und-beruf|Schule und Beruf (Explainer Deutsch)"
  "3|1503|deutsch-texte-und-quellen|Texte und Quellen (Explainer Deutsch)"
  "3|1504|deutsch-eroertern-debattieren|Erörtern, debattieren, Argumentation untersuchen (Explainer Deutsch)"
  "3|1505|deutsch-erzaehltexte-deuten|Erzähltexte deuten (Explainer Deutsch)"
  "3|1506|deutsch-gedichte-novelle-drama|Gedichte, Novelle, Drama analysieren (Explainer Deutsch)"
)

waves=" $* "   # leer = alle; sonst die genannten Wellen 1, 2, 3

for row in "${REPOS[@]}"; do
  IFS='|' read -r layer issue name desc <<<"$row"
  [[ "$waves" != "  " && "$waves" != *" $layer "* ]] && continue
  if [[ -z "$DRY" ]] && gh api "repos/$ORG/$name" --silent 2>/dev/null; then
    echo "vorhanden: $ORG/$name (Issue #$issue)"
    ensure_settings "$name"
    ensure_pages "$name"
    continue
  fi
  run gh api "orgs/$ORG/repos" -f name="$name" -f description="$desc. Issue lernapps/apps#$issue" -f visibility=public --silent
  topic_args=(); for t in "${TOPICS[@]}"; do topic_args+=(-f "names[]=$t"); done
  run gh api -X PUT "repos/$ORG/$name/topics" "${topic_args[@]}" --silent || true
  echo "angelegt:  $ORG/$name (Issue #$issue)"
  ensure_settings "$name"
  ensure_pages "$name"
done
echo "Fertig."
