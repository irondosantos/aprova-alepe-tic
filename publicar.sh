#!/bin/sh
# Republica a pasta app/ na branch gh-pages (GitHub Pages serve essa branch na raiz).
# Uso: sh publicar.sh   (depois de commitar as mudanças na main)
set -e
git push origin main
git push origin "$(git subtree split --prefix app main)":refs/heads/gh-pages --force
echo "Publicado: https://irondosantos.github.io/aprova-alepe-tic/"
