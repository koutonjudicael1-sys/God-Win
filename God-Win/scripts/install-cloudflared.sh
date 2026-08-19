#!/usr/bin/env bash
# ==================================================================
# Installation de cloudflared (Cloudflare Tunnel)
# Télécharge la version officielle adaptée à votre OS / architecture.
#
#   npm run tunnel:install
# ==================================================================
set -euo pipefail

VERSION="latest"
URL_BASE="https://github.com/cloudflare/cloudflared/releases/${VERSION}/download"

OS="$(uname -s)"
ARCH="$(uname -m)"

case "${OS}" in
  Linux)
    case "${ARCH}" in
      x86_64|amd64)  ASSET="cloudflared-linux-amd64" ;;
      aarch64|arm64) ASSET="cloudflared-linux-arm64" ;;
      armv7l)        ASSET="cloudflared-linux-arm" ;;
      *) echo "Architecture non supportée : ${ARCH}" >&2; exit 1 ;;
    esac
    ;;
  Darwin)
    case "${ARCH}" in
      x86_64)  ASSET="cloudflared-darwin-amd64.tgz" ;;
      arm64)   ASSET="cloudflared-darwin-arm64.tgz" ;;
      *) echo "Architecture non supportée : ${ARCH}" >&2; exit 1 ;;
    esac
    ;;
  MINGW*|MSYS*|CYGWIN*)
    case "${ARCH}" in
      x86_64|amd64) ASSET="cloudflared-windows-amd64.exe" ;;
      *) echo "Architecture non supportée : ${ARCH}" >&2; exit 1 ;;
    esac
    ;;
  *)
    echo "Système non supporté : ${OS}" >&2
    exit 1
    ;;
esac

URL="${URL_BASE}/${ASSET}"
TMP="$(mktemp -d)"
echo "⬇️  Téléchargement de cloudflared (${ASSET})…"
curl -fSL -o "${TMP}/${ASSET}" "${URL}"

case "${OS}" in
  Linux)
    sudo install -m 0755 "${TMP}/${ASSET}" /usr/local/bin/cloudflared
    ;;
  Darwin)
    tar -xzf "${TMP}/${ASSET}" -C "${TMP}"
    sudo install -m 0755 "${TMP}/cloudflared" /usr/local/bin/cloudflared
    ;;
  MINGW*|MSYS*|CYGWIN*)
    # Windows (Git Bash) : placé dans le dossier courant
    mv "${TMP}/${ASSET}" ./cloudflared.exe
    chmod +x ./cloudflared.exe
    echo "✅ cloudflared.exe installé dans : $(pwd)/cloudflared.exe"
    echo "   Ajoutez ce dossier au PATH ou utilisez ./cloudflared.exe directement."
    exit 0
    ;;
esac

rm -rf "${TMP}"
echo "✅ cloudflared installé :"
cloudflared --version
echo ""
echo "Prochaine étape :  npm run tunnel:login   (connexion à votre compte Cloudflare)"
