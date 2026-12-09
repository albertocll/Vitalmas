#!/usr/bin/env bash
# Monta en _site/ la web de GitHub Pages: la landing, sus imágenes y la demo.
# Uso (desde la raíz del repo, con la demo ya compilada en frontend/dist):
#   npm --prefix frontend run build:demo && bash web/montar.sh
set -euo pipefail
SITE="${1:-_site}"
rm -rf "$SITE"
mkdir -p "$SITE/img"
cp web/index.html web/404.html "$SITE/"
cp frontend/public/brand/favicon.svg "$SITE/favicon.svg"
cp frontend/public/brand/vitalmas-logo.svg frontend/public/brand/vitalmas-mark.svg "$SITE/img/"
cp docs/img/enfermedades.png docs/img/detalle.png docs/img/busqueda.png docs/img/swagger.png \
   docs/img/mockup.png docs/img/qr-demo.png "$SITE/img/"
cp -r frontend/dist "$SITE/demo"
touch "$SITE/.nojekyll"
echo "Sitio montado en $SITE"
