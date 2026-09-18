#!/usr/bin/env bash
# Melek'çe Güzellik — Komplett-ZIP Builder
# Erstellt public/melekce-guzellik-komplett-paket.zip mit ALLEN Daten:
#   • alle git-getrackten Projektdateien (kein Sandbox-Müll)
#   • lokale SQLite-DB (db/custom.db, geseedet)
#   • OKUBENI-KOMPLETT.txt (türkische Anleitung) im Paket-Root
# Wiederverwendbar:  bash scripts/build-komplett-zip.sh
set -euo pipefail
cd "$(dirname "$0")/.."

ZIP_NAME="melekce-guzellik-komplett-paket.zip"
STAGE="$(mktemp -d)/melekce-guzellik-komplett"
mkdir -p "$STAGE"

# 1) Alle git-getrackten Dateien ins Staging kopieren
#    (media-work/ = Rohmaterial der Videoproduktion, Finalvideos liegen in public/)
git ls-files -z | tar --null --exclude='media-work/*' -T - -cf - | tar -xf - -C "$STAGE"

# 2) Lokale, geseedete Datenbank beilegen (läuft sofort)
mkdir -p "$STAGE/db"
cp db/custom.db "$STAGE/db/custom.db"

# 3) Türkische Anleitung ins Paket-Root
cp public/OKUBENI-KOMPLETT.txt "$STAGE/OKUBENI-KOMPLETT.txt"

# 4) Komprimieren (alte Datei ersetzen)
rm -f "public/$ZIP_NAME"
( cd "$(dirname "$STAGE")" && zip -rq -9 "$OLDPWD/public/$ZIP_NAME" "melekce-guzellik-komplett" )

echo "OK: public/$ZIP_NAME — $(du -h "public/$ZIP_NAME" | cut -f1), $(unzip -l "public/$ZIP_NAME" | tail -1 | awk '{print $2}') Dateien"
