#!/usr/bin/env bash
# Kopiert die gemeinsamen Vorgaben eines Epics in den Branch `vorgaben` jedes Repos (force-push, nur dieser Branch).
# Sessions sehen oft nur ihr eigenes Repo; dort lesen sie Regeln, Komponenten-Vorlagen und Bilder.
# Aufruf: FACH=geschichte REPOS=repos.txt ./sync-vorgaben.sh
#   FACH       Name der Branches in app-templates: konzepte/$FACH (Regeln, Vorlagen) und bilder/$FACH (optional)
#   REPOS      Datei mit einem Repo-Namen je Zeile (ohne „lernapps/“); Zeilen mit # werden übersprungen
#   TEMPLATES  Klon von lernapps/app-templates (Standard: /home/user/app-templates)
#   DRY=1      zeigt nur, was passieren würde
# Löscht nichts: Jeder Lauf baut einen neuen Ordner unter ${TMPDIR:-/tmp}.
set -u
: "${FACH:?FACH fehlt}" "${REPOS:?REPOS fehlt}"
T="${TEMPLATES:-/home/user/app-templates}"
git -C "$T" fetch -q origin "konzepte/$FACH" || { echo "konzepte/$FACH fehlt" >&2; exit 1; }
K=$(git -C "$T" rev-parse --short FETCH_HEAD)
V="$(mktemp -d "${TMPDIR:-/tmp}/vorgaben-$FACH-$K-XXXX")"
git -C "$T" archive FETCH_HEAD docs/konzepte | tar -x -C "$V" && mv "$V/docs/konzepte" "$V/konzepte" && rmdir "$V/docs"
B="ohne"
if git -C "$T" fetch -q origin "bilder/$FACH" 2>/dev/null; then
  git -C "$T" archive FETCH_HEAD bilder | tar -x -C "$V"
  B=$(git -C "$T" rev-parse --short FETCH_HEAD)
fi
printf '# Vorgaben (%s)\n\nNur lesen, nie mergen. Stand: konzepte/%s %s, bilder/%s %s.\n' "$FACH" "$FACH" "$K" "$FACH" "$B" > "$V/README.md"
cd "$V" && git init -q -b vorgaben && git add . \
  && git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "docs: Vorgaben $FACH (konzepte $K, bilder $B)"
grep -v '^\s*#' "$REPOS" | grep -v '^\s*$' | while read -r n _; do
  n="${n#lernapps/}"
  if [[ -n "${DRY:-}" ]]; then echo "[DRY] push vorgaben → lernapps/$n"; continue; fi
  git push -qf "https://github.com/lernapps/$n" vorgaben >/dev/null 2>&1 && echo "$n ok" || echo "$n FEHLER"
done
