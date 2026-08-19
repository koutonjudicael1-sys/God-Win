#!/bin/sh
# ==================================================================
# Baromètre — point d'entrée du conteneur Docker
#
# Sur les plateformes cloud (Fly.io, Railway, Render…), le volume
# persistant monté sur /app/data appartient à root au premier
# démarrage. Le serveur tourne pourtant en tant qu'utilisateur
# « node » (non-root) : on redonne les droits avant de lancer l'app.
# ==================================================================
set -e

if [ -d /app/data ]; then
  chown -R node:node /app/data 2>/dev/null || true
fi

exec "$@"
