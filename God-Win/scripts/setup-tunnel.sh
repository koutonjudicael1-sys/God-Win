#!/usr/bin/env bash
# ==================================================================
# Configuration guidée du tunnel Cloudflare vers le baromètre.
#
#   1. npm run tunnel:install   → installe cloudflared (1 fois)
#   2. npm run tunnel:setup     → crée le tunnel, la config et la route DNS
#   3. npm run tunnel:run       → démarre le tunnel (à garder actif)
#
# Prérequis : un domaine dans Cloudflare (gratuit : plan free suffit).
# Les étapes de connexion (login) ouvrent votre navigateur : à faire
# UNE fois, par vous, de manière interactive.
# ==================================================================
set -euo pipefail

CFD="cloudflared"
if [ -x ./cloudflared.exe ]; then CFD="./cloudflared.exe"; fi
if ! command -v "$CFD" >/dev/null 2>&1; then
  echo "❌ cloudflared introuvable. Lancez d'abord :  npm run tunnel:install"
  exit 1
fi

echo "═══ Étape 1/4 — Connexion à Cloudflare (ouvre le navigateur) ═══"
echo "Authentifiez-vous avec le compte qui possède le domaine du site."
"$CFD" tunnel login

echo ""
echo "═══ Étape 2/4 — Création du tunnel ═══"
read -rp "Nom du tunnel [barometre] : " TUNNEL_NAME
TUNNEL_NAME="${TUNNEL_NAME:-barometre}"
"$CFD" tunnel create "$TUNNEL_NAME"

# Récupère l'identifiant du tunnel (UUID) créé à l'étape précédente
TUNNEL_ID="$("$CFD" tunnel info -o json "$TUNNEL_NAME" 2>/dev/null | \
  node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{try{console.log(JSON.parse(d).id)}catch{console.log('')}})" || true)"
if [ -z "$TUNNEL_ID" ]; then
  # Repli : le fichier de credentials porte le nom de l'UUID
  TUNNEL_ID="$(ls -t "$HOME"/.cloudflared/*.json 2>/dev/null | head -1 | xargs -n1 basename 2>/dev/null | sed 's/\.json$//' || true)"
fi
if [ -z "$TUNNEL_ID" ]; then
  echo "⚠️  Impossible de lire l'identifiant du tunnel — lisez la sortie ci-dessus."
  read -rp "Identifiant du tunnel (UUID) : " TUNNEL_ID
fi

echo ""
echo "═══ Étape 3/4 — Configuration (cloudflared/config.yml) ═══"
read -rp "Sous-domaine public (ex : barometre.mondomaine.fr) : " HOSTNAME
if [ -z "$HOSTNAME" ]; then
  echo "❌ Un sous-domaine est requis."
  exit 1
fi
mkdir -p cloudflared
cat > cloudflared/config.yml <<EOF
# Configuration du tunnel Cloudflare — générée par scripts/setup-tunnel.sh
tunnel: ${TUNNEL_ID}
credentials-file: ${HOME}/.cloudflared/${TUNNEL_ID}.json

ingress:
  - hostname: ${HOSTNAME}
    service: http://127.0.0.1:3000
  - service: http_status:404
EOF
echo "✅ Config écrite : cloudflared/config.yml"

echo ""
echo "═══ Étape 4/4 — Route DNS (barometre.mondomaine.fr → tunnel) ═══"
"$CFD" tunnel route dns "$TUNNEL_NAME" "$HOSTNAME"

echo ""
echo "════════════════════════════════════════════════════════════"
echo "✅ Tunnel prêt ! Démarrez-le avec :"
echo ""
echo "   npm run tunnel:run"
echo ""
echo "Le site sera accessible en HTTPS sur :  https://${HOSTNAME}"
echo ""
echo "💡 Pour le garder actif en permanence (démon) :"
echo "   systemctl enable --now cloudflared  (Linux avec le service officiel)"
echo "════════════════════════════════════════════════════════════"
