#!/usr/bin/env bash
# Macht die Repositories der Geschichte-Explainer (Epic lernapps/apps#546) öffentlich und schaltet Pages ein.
# Die Repos hat der Orchestrator privat angelegt, mit main und .claude/settings.json.
# Aufruf: ./publish-repos-geschichte.sh            alle 24 Repos
#         ./publish-repos-geschichte.sh rom aegypten  nur diese (Name ohne Präfix „geschichte-“)
#         DRY=1 ./publish-repos-geschichte.sh      zeigt nur, was passieren würde
# Voraussetzung: gh angemeldet mit Admin-Recht in lernapps.
# Je Repo: Sichtbarkeit public, Topics lernapps und geschichte, Branch gh-pages (zeigt zuerst auf main) und Pages aus
# gh-pages, Wurzelordner. Läuft mehrfach ohne Schaden: was schon passt, bleibt.
set -euo pipefail
ORG=lernapps
DRY="${DRY:-}"
run() { if [[ -n "$DRY" ]]; then echo "  [DRY] $*"; else "$@"; fi; }

REPOS=(
  zeit-und-quellen griechenland steinzeit aegypten rom frankenreich religionen-mittelalter leben-im-mittelalter
  koenig-papst-fuersten neue-welten reformation absolutismus aufklaerung-revolution industrialisierung
  einheit-und-freiheit imperialismus erster-weltkrieg
  weimarer-republik ns-diktatur zweiter-weltkrieg holocaust neubeginn-und-teilung kalter-krieg zwei-deutsche-staaten
)
if [[ $# -gt 0 ]]; then
  for a in "$@"; do
    [[ " ${REPOS[*]} " == *" $a "* ]] || { echo "Unbekannter Repo-Name: '$a'. Erlaubt: ${REPOS[*]}" >&2; exit 1; }
  done
  REPOS=("$@")
fi

for short in "${REPOS[@]}"; do
  name="geschichte-$short"
  echo "== $ORG/$name"
  if ! gh api "repos/$ORG/$name" --silent 2>/dev/null; then echo "  fehlt – übersprungen"; continue; fi

  if [[ "$(gh api "repos/$ORG/$name" --jq .visibility)" == public ]]; then
    echo "  schon öffentlich"
  else
    run gh api -X PATCH "repos/$ORG/$name" -f visibility=public --silent
    echo "  öffentlich gemacht"
  fi

  run gh api -X PUT "repos/$ORG/$name/topics" -f "names[]=lernapps" -f "names[]=geschichte" --silent
  echo "  Topics gesetzt"

  if gh api "repos/$ORG/$name/branches/gh-pages" --silent 2>/dev/null; then
    echo "  gh-pages vorhanden"
  else
    sha="$(gh api "repos/$ORG/$name/git/ref/heads/main" --jq .object.sha)"
    run gh api -X POST "repos/$ORG/$name/git/refs" -f ref=refs/heads/gh-pages -f sha="$sha" --silent
    echo "  gh-pages angelegt (von main)"
  fi

  if gh api "repos/$ORG/$name/pages" --silent 2>/dev/null; then
    echo "  Pages schon an"
  else
    run gh api -X POST "repos/$ORG/$name/pages" -f build_type=legacy -f "source[branch]=gh-pages" -f "source[path]=/" --silent \
      && echo "  Pages eingeschaltet" || echo "  Pages nicht änderbar – prüfen: Settings, Pages"
  fi
done
echo "Fertig."
