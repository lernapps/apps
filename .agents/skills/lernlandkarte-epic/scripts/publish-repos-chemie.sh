#!/usr/bin/env bash
# Macht die acht neuen Repositories der Chemie-Explainer (Epic lernapps/apps#428) öffentlich und schaltet Pages ein.
# chemie-reaktionen (#419) und anorganische-chemie (#420) sind schon öffentlich und fehlen hier.
# Aufruf: bash publish-repos-chemie.sh                 alle acht Repos
#         bash publish-repos-chemie.sh stoffe redox    nur diese (Name ohne Präfix „chemie-“)
#         DRY=1 bash publish-repos-chemie.sh           zeigt nur, was passieren würde
# Voraussetzung: gh angemeldet mit Admin-Recht in lernapps.
# Je Repo: Sichtbarkeit public, Topics lernapps und chemie (vorhandene bleiben), Pages aus gh-pages, Wurzelordner.
# Mergt nichts. Läuft mehrfach ohne Schaden: was schon passt, bleibt.
set -euo pipefail
ORG=lernapps
DRY="${DRY:-}"
# run <Meldung> <Befehl …>
run() {
  local msg="$1"; shift
  if [[ -n "$DRY" ]]; then echo "  [DRY] $*"; return; fi
  if "$@"; then echo "  $msg"; else echo "  FEHLER bei: $msg" >&2; failed=1; fi
}

REPOS=(stoffe gleichungen bindung kohlenstoff ph-wert redox loesungen energie)
if [[ $# -gt 0 ]]; then
  for a in "$@"; do
    [[ " ${REPOS[*]} " == *" $a "* ]] || { echo "Unbekannter Repo-Name: '$a'. Erlaubt: ${REPOS[*]}" >&2; exit 1; }
  done
  REPOS=("$@")
fi

failed=0
for short in "${REPOS[@]}"; do
  repo="$ORG/chemie-$short"
  echo "== $repo"
  if ! visibility="$(gh api "repos/$repo" --jq .visibility 2>/dev/null)"; then
    echo "  nicht gefunden oder kein Zugriff – übersprungen" >&2; failed=1; continue
  fi

  if [[ "$visibility" == public ]]; then
    echo "  schon öffentlich"
  else
    run "öffentlich gemacht" gh api -X PATCH "repos/$repo" -f visibility=public --silent
  fi

  topics=()
  for t in $( { gh api "repos/$repo" --jq '.topics[]'; printf '%s\n' lernapps chemie; } | sort -u); do
    topics+=(-f "names[]=$t")
  done
  run "Topics gesetzt" gh api -X PUT "repos/$repo/topics" "${topics[@]}" --silent

  if [[ "$(gh api "repos/$repo" --jq .has_pages)" == true ]]; then
    echo "  Pages schon an"
  else
    run "Pages eingeschaltet" gh api -X POST "repos/$repo/pages" \
      -f build_type=legacy -f "source[branch]=gh-pages" -f "source[path]=/" --silent
  fi
done
if [[ "$failed" == 1 ]]; then echo "Fertig, aber mit Fehlern (siehe oben)." >&2; exit 1; fi
echo "Fertig."
