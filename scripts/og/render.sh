#!/usr/bin/env bash
# Regenera las imágenes para compartir de los casos (public/og/*.png, 1200x630) desde template.html.
# La de la portada, home.png, es una captura de su primera pantalla.
# Uso: CHROME=/ruta/a/chrome bash scripts/og/render.sh
set -euo pipefail
cd "$(dirname "$0")"
chrome="${CHROME:?Indica la ruta de Chrome en la variable CHROME}"
out="$(cd ../../public && pwd)/og"
mkdir -p "$out"
for slug in chamo; do
  "$chrome" --headless --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 \
    --virtual-time-budget=4000 --screenshot="$out/$slug.png" "file://$PWD/template.html#$slug" 2>/dev/null
done
ls -l "$out"
