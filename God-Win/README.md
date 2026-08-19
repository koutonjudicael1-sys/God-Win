# 🌱 Baromètre de la santé mentale des étudiants

Enquête en ligne sur le bien-être des étudiants avec **score de santé mentale personnalisé**, **espace administrateur** (consultation et export des données), **interface bilingue FR/EN** et **thème clair/sombre**.

## ⚡ Démarrage rapide

Prérequis : **Node.js ≥ 22.5** (le module SQLite natif `node:sqlite` est utilisé — aucune compilation).

```bash
npm install
npm start
```

Puis ouvrir **http://localhost:3000**.

Au premier démarrage, si aucun administrateur n'existe, un compte est créé automatiquement et les identifiants
s'affichent dans la console. Vous pouvez aussi fixer vos propres identifiants :

```bash
ADMIN_EMAIL=admin@exemple.fr ADMIN_PASSWORD="UnMotDePasseFort!123" npm start
```

> ⚠️ Pour la démonstration, le compte **`admin@barometre.fr` / `Barometre2026!`** a été créé.
> **Changez ce mot de passe** avant toute utilisation réelle : `npm run create-admin -- nouvel@email.fr "NouveauMotDePasse!"`

### Créer d'autres administrateurs

```bash
npm run create-admin -- email@exemple.fr "MotDePasse8CaracteresMin!"
```

## 🚀 Déploiement

### Option A — Docker (recommandée, fonctionne partout)

Le projet embarque un `Dockerfile` de production (Node 24 slim, utilisateur non-root,
volume de données persistant, healthcheck) et un `docker-compose.yml`.

```bash
cp .env.example .env            # puis remplissez SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run docker:build
npm run docker:up               # → http://localhost:3000
```

- **`SESSION_SECRET`** : 64 caractères aléatoires → `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
- La base SQLite et le secret sont persistés dans le volume `barometre-data`.
- Le port n'est exposé **que sur localhost** (`127.0.0.1:3000`) : le public passe par le tunnel Cloudflare.
- En cas de non-renseignement des variables requises, `docker compose up` **refuse de démarrer** (protection contre les erreurs de config).

Le même `Dockerfile` fonctionne tel quel sur **Railway, Render, Fly.io, Hetzner, OVH…**
(plateformes « déployer le Dockerfile »).

### Option B — Cloudflare Tunnel (HTTPS gratuit, sans ouvrir de port)

Le tunnel Cloudflare expose votre serveur local (ou votre conteneur Docker) sur un
sous-domaine **en HTTPS automatique**, avec la protection DDoS de Cloudflare — sans
ouvrir de port, sans IP publique, sans configurer de pare-feu.

```bash
npm run tunnel:install    # 1. télécharge cloudflared (Windows/macOS/Linux)
npm run tunnel:setup      # 2. login Cloudflare → crée le tunnel + la config + la route DNS
npm run tunnel:run        # 3. démarre le tunnel (à garder actif)
```

`tunnel:setup` est guidé : il génère `cloudflared/config.yml`, crée le tunnel et
la route DNS `barometre.votredomaine.fr → http://127.0.0.1:3000`. Le tout fonctionne
avec le **plan gratuit** de Cloudflare.

Pour un service permanent (Linux) :

```bash
sudo cloudflared service install
systemctl enable --now cloudflared
```

Le fichier `cloudflared/config.yml` est un modèle que vous pouvez aussi remplir à la main.

> ⚠️ **Limite** : le tunnel tourne **sur votre PC** — PC éteint ou en veille =
> **site injoignable**. Pour un site accessible 24 h/24 même éteint, voir
> l'[Option C](#option-c--hébergement-247-le-site-marche-même-quand-ton-pc-est-éteint).

### Option C — Hébergement 24/7 (le site marche même quand ton PC est éteint)

> **Le problème** : dans les options A et B, le serveur tourne **sur votre PC**.
> PC éteint (ou en veille, ou sans connexion) → le site est injoignable.

La seule vraie solution : déployer le serveur sur une **machine toujours allumée**
(un serveur cloud). Le projet est déjà prêt : `Dockerfile` + fichiers de config
(`fly.toml`, `railway.json`) + volume persistant pour la base SQLite.

| Plateforme | Prix | Toujours allumé ? | Données persistées ? | Effort |
|---|---|---|---|---|
| **Fly.io** ⭐ recommandé | 0 €/mois (allocation gratuite) | ✅ | ✅ (3 Go offerts) | CLI, ~10 min |
| **Railway** | ~1 €/mois après l'essai (5 $ offerts) | ✅ | ✅ (volume) | Très simple |
| **Render** | 0 €/mois | ❌ dort après 15 min sans visite | ❌ pas de disque en gratuit → **réponses perdues** au redéploiement | Très simple |

> ⚠️ **Render gratuit est à éviter pour une enquête** : le service « dort » après
> 15 minutes sans visiteur (le premier visiteur attend 30–60 s) et, surtout, il n'y a
> **pas de disque persistant** en plan gratuit : les réponses seraient effacées à
> chaque redéploiement.

#### Déployer sur Fly.io (recommandé, gratuit)

```bash
# 1. Installer flyctl : https://fly.io/docs/flyctl/install/
fly auth login

# 2. Associer le projet au compte Fly (répondre aux questions,
#    dire NON au déploiement immédiat)
fly launch --no-deploy

# 3. Créer le volume persistant — les réponses survivent aux redéploiements.
#    Utilisez la MÊME région que celle choisie à l'étape 2.
fly volume create barometre_data --size 1 --region par

# 4. Définir les secrets (jamais en clair dans le repo)
fly secrets set SESSION_SECRET="<64 caractères aléatoires>" \
               ADMIN_EMAIL="admin@exemple.fr" \
               ADMIN_PASSWORD="<mot de passe fort>"

# 5. Déployer
fly deploy
```

Le site est alors en ligne sur **https://barometre.fly.dev** (HTTPS automatique),
accessible 24 h/24 **même si votre PC est éteint**. Pour récupérer les réponses
déjà collectées en local, copiez `data/barometre.db` dans le volume
(`fly sftp shell` puis `put`).

#### Alternative : Railway (~1 €/mois)

1. Poussez le projet sur GitHub (créez un dépôt sur github.com puis
   `git init && git add -A && git commit && git push`).
2. Sur [railway.com](https://railway.com) : **New Project → Deploy from GitHub**,
   choisissez le dépôt — le `railway.json` et le `Dockerfile` sont détectés
   automatiquement.
3. Ajoutez un volume monté sur `/app/data` (onglet **Volumes**) ou :
   ```bash
   railway volume add --mountPath /app/data
   ```
4. Définissez les variables `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
   (onglet **Variables**), puis déployez. L'URL ressemble à
   `https://<projet>.up.railway.app`.

### 🔁 Garde-fou automatique (Windows — déjà installé sur cette machine)

Pour ne plus relancer le serveur et le tunnel à la main : une **tâche Windows**
(« Barometre Watchdog ») exécute toutes les 2 minutes `scripts/watchdog.js`,
qui relance automatiquement le serveur ou le tunnel s'ils tombent (y compris le
cas « tunnel zombie » : processus vivant mais connexion morte) et mémorise l'URL
publique courante dans `.freebuff/current-url.txt`.

La tâche a été créée avec les réglages « autorisée sur batterie » désactivés en
mode batterie (sinon Windows refuse de la lancer sur un portable non branché) :

```powershell
$action   = New-ScheduledTaskAction -Execute "C:\Users\Admin\Desktop\God-Win\scripts\watchdog-task.cmd"
$trigger  = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 2)
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 1) -MultipleInstances IgnoreNew
$settings.DisallowStartIfOnBatteries = $false
$settings.StopIfGoingOnBatteries     = $false
Register-ScheduledTask -TaskName "Barometre Watchdog" -Action $action -Trigger $trigger -Settings $settings -Force
```

Désinstallation : `schtasks /Delete /TN "Barometre Watchdog" /F`

> ⚠️ Le garde-fou rend le site **résilient**, mais il tourne toujours **sur le PC** :
> PC éteint = site éteint, et l'URL *quick tunnel* change à chaque relance du tunnel.
> Pour du vrai 24/7 sans relance du tout, utilisez l'[Option C](#option-c--hébergement-247-le-site-marche-même-quand-ton-pc-est-éteint).

### Checklist avant mise en ligne

- [ ] `SESSION_SECRET` généré (jamais celui de la démo)
- [ ] Mot de passe admin démo **changé** (`npm run create-admin` puis suppression du compte démo)
- [ ] `NODE_ENV=production` + HTTPS actif (tunnel ou proxy) → le cookie devient `Secure`
- [ ] `TRUST_PROXY=1` **uniquement** derrière le tunnel/proxy (jamais en accès direct)
- [ ] Backup régulier du volume `barometre-data` (la base est un simple fichier SQLite)

## ✨ Fonctionnalités

| Fonctionnalité | Détails |
|---|---|
| 🎯 **Score de santé mentale (0–100)** | Calculé à partir des réponses (Q3 bien-être général + Q4–Q7 fréquences). 4 niveaux : équilibre positif, bien-être fragile, difficultés notables, détresse importante. |
| 🙈 **100 % anonyme** | Aucun compte requis pour répondre : pas d'inscription, pas de login. Aucune donnée personnelle n'est collectée. |
| 🔐 **Login administrateur uniquement** | Seuls les administrateurs ont besoin d'un compte pour consulter les données récoltées. |
| 📊 **Espace administrateur** | Statistiques agrégées, répartition par niveau, graphiques par question, réponses libres, tableau des réponses, suppression, **export CSV** (compatible Excel). |
| 🌍 **FR / EN** | Bascule instantanée, préférence mémorisée. |
| 🌙 **Clair / Sombre** | Thème sombre complet, préférence mémorisée, respect de `prefers-color-scheme`. |
| 💾 **Progression sauvegardée** | Reprise du questionnaire à tout moment (localStorage). |
| ⌨️ **Accessibilité** | Navigation clavier (flèches + chiffres), focus visibles, `prefers-reduced-motion`. |

## 🛡️ Sécurité

Le serveur applique les protections suivantes :

- **Mots de passe** : hachés avec **bcrypt (coût 12)** ; longueur minimale 8 caractères.
- **Anti-énumération d'e-mails** : à la connexion, un bcrypt factice est comparé lorsque l'adresse n'existe pas → **temps de réponse constant**, impossible de deviner si un compte existe.
- **Sessions** : stockées **en base de données** (SQLite), cookie `HttpOnly` + `SameSite=Strict` + `Secure` en production, rotation de session à la connexion (anti fixation), aucun cookie de session avant authentification (`saveUninitialized: false`).
- **CSRF** : vérification de l'**origine** (`Origin` vs `Host`) + en-tête personnalisé `X-Requested-With` exigé sur toute requête modifiant l'état.
- **Force brute** : limitation stricte sur le login (**10 essais / 15 min / IP**, bloquée ensuite même avec le bon mot de passe), **30 soumissions de réponses / 15 min / IP** (anti-inondation), et limite globale de 600 requêtes API / 15 min.
- **En-têtes HTTP** : `helmet` — CSP stricte (`script-src 'self'`, `script-src-attr 'none'` : aucun script inline ni gestionnaire d'événements), `frame-ancestors 'self'`, `nosniff`, `Referrer-Policy: no-referrer`, HSTS, `COOP/ CORP`, `X-Frame-Options: SAMEORIGIN`, `x-powered-by` désactivé.
- **Injection SQL** : 100 % de requêtes préparées (pas de concaténation) — testé avec des payloads de type `DROP TABLE` dans tous les champs.
- **XSS** : tout texte saisi par les participants est **échappé avant affichage** dans le tableau de bord (champs « Autre », réponses libres, détail des réponses) ; la CSP bloque toute exécution en seconde ligne de défense.
- **Injection de formules CSV** : l'export neutralise les cellules commençant par `=`, `+`, `-`, `@`, tabulation ou CR (protection Excel/LibreOffice).
- **Validation stricte des entrées** : chaque réponse est validée contre un schéma (identifiants d'options connus, longueurs limitées — texte libre ≤ 500 caractères, « Autre » ≤ 200), corps JSON limité à **64 Ko**, types vérifiés.
- **Identifiants d'URL** : `/api/admin/responses/:id` n'accepte que des entiers (`/^\d+$/`).
- **Anonymat** : les réponses ne contiennent **aucune donnée personnelle** et ne sont liées à **aucun compte** ; le score est recalculé côté serveur (le client ne peut pas le falsifier).
- **Données sensibles** : le secret de session est généré aléatoirement (stocké `data/secret.key`, `chmod 600`) ou via la variable d'environnement `SESSION_SECRET` ; le dossier `data/` n'est jamais servi par le serveur statique.
- **Cookie `Path=/` + nom non standard** (`barometre.sid`).
- **`trust proxy` désactivé par défaut** : un attaquant ne peut pas spoof `X-Forwarded-For` pour contourner les limites de débit (activable via `TRUST_PROXY=1` derrière un reverse proxy).

### En production

```bash
NODE_ENV=production SESSION_SECRET="<64 caractères aléatoires>" ADMIN_EMAIL=... ADMIN_PASSWORD=... npm start
```

Placez l'application derrière un **reverse proxy HTTPS** (Nginx / Caddy / Traefik). En mode production :
le cookie devient `Secure`, les actifs statiques sont mis en cache. Activez `TRUST_PROXY=1` **uniquement**
si l'application est bien derrière ce proxy (sinon, les limites de débit peuvent être contournées).

### 🧪 Tests de sécurité effectués

| Test | Résultat |
|---|---|
| En-têtes HTTP (CSP, HSTS, nosniff, frame-ancestors…) | ✅ tous présents |
| Injection SQL (`DROP TABLE`, `OR 1=1` dans tous les champs) | ✅ neutralisée (requêtes préparées) |
| XSS stocké (`<script>`, `<img onerror>`, `<meta refresh>` dans les réponses) | ✅ échappé + CSP, aucune exécution |
| CSRF (origine invalide, en-tête absent, méthodes) | ✅ 403 systématique |
| Force brute login (11 tentatives) | ✅ 10×401 puis 429 bloqué |
| Inondation de soumissions (35 requêtes) | ✅ 27×201 puis 429 |
| Path traversal (`../`, encodages, fichiers sensibles) | ✅ aucun fichier fuité |
| Énumération d'e-mails (timing login) | ✅ temps constant |
| Charge utile > 64 Ko / JSON invalide / mauvais types | ✅ 413 / 400 |
| Session volée ou falsifiée | ✅ 401/403, rotation à la connexion |
| Injection de formules CSV (`=HYPERLINK…`) | ✅ neutralisée |

## 🗄️ Structure

```
server.js             Serveur Express : auth, API publique, API admin, sécurité
db.js                 Couche SQLite (node:sqlite) : schéma, sessions, secret, seed admin
public/
  index.html          Coquille SPA (header, vues, footer)
  styles.css          Design system — thèmes clair/sombre
  app.js              Logique front : quiz, i18n, auth, dashboard admin
  quiz.js             Schéma bilingue du questionnaire + calcul du score (partagé client/serveur)
scripts/
  create-admin.js     CLI de création de comptes administrateurs
  docker-entrypoint.sh  Point d'entrée du conteneur (droits sur le volume de données)
  watchdog.js         Garde-fou : relance serveur + tunnel s'ils tombent
  watchdog-task.cmd   Wrapper de la tâche Windows (journalise dans .freebuff/)
fly.toml              Déploiement 24/7 sur Fly.io (gratuit, toujours allumé)
railway.json          Déploiement 24/7 sur Railway (~1 €/mois)
data/                 Base SQLite + secret (jamais commités, voir .gitignore)
```

## 📈 Calcul du score

| Question | Pondération |
|---|---|
| Q3 · Bien-être général (Très bon → Très mauvais) | 0 à 20 points |
| Q4 · Fréquence de stress | 0 à 20 points |
| Q5 · Difficultés de concentration | 0 à 20 points |
| Q6 · Sentiment d'être dépassé(e) | 0 à 20 points |
| Q7 · Sommeil perturbé | 0 à 20 points |

Chaque fréquence (Jamais → Très souvent) est inversée : moins de symptômes = plus de points.
**100** = équilibre optimal, **4** = détresse maximale. Niveaux : ≥ 80 équilibre positif · 60–79 bien-être
fragile · 40–59 difficultés notables · < 40 détresse importante.

> ℹ️ Ce score est **indicatif** et ne constitue pas un diagnostic médical.

## 🧪 API (résumé)

```
POST /api/responses              Soumettre une réponse anonyme → { score, level }
POST /api/auth/login             Connexion administrateur
POST /api/auth/logout            Déconnexion
GET  /api/auth/me                État de la session
GET  /api/admin/stats            Statistiques agrégées          (admin)
GET  /api/admin/responses        Liste des réponses             (admin)
DELETE /api/admin/responses/:id  Supprimer une réponse          (admin)
GET  /api/admin/export.csv       Export CSV (BOM UTF-8)         (admin)
```

## 📄 Licence

MIT
