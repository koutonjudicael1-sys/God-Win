# ==================================================================
# Baromètre — image de production
# Node 24 slim (le module SQLite natif node:sqlite est intégré,
# aucune compilation nécessaire ; bcryptjs est 100 % pur JS)
# ==================================================================
FROM node:24-slim

WORKDIR /app
ENV NODE_ENV=production

# Dépendances (version figée via le lockfile)
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Code applicatif
COPY server.js db.js ./
COPY public ./public
COPY scripts ./scripts

# Utilisateur non-root (fourni par l'image officielle node)
RUN mkdir -p /app/data && chown -R node:node /app
RUN chmod +x /app/scripts/docker-entrypoint.sh
USER node

EXPOSE 3000

# Le volume des données (base SQLite + secret de session) doit être
# monté ici :  docker run -v barometre-data:/app/data ...
#VOLUME ["/app/data"]

# L'entrypoint redonne les droits sur /app/data (le volume monté est
# possédé par root sur les plateformes cloud), puis lance l'application.
ENTRYPOINT ["/app/scripts/docker-entrypoint.sh"]

# Vérifie la santé du service toutes les 30 s
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
