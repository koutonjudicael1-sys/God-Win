/* ==================================================================
   Garde-fou local — Baromètre
   ---------------------------------------------------------------
   Surveille le serveur (port 3000) et le tunnel Cloudflare et les
   relance automatiquement s'ils tombent. Mémorise l'URL publique
   courante dans .freebuff/current-url.txt.

   Exécution prévue : toutes les 2 minutes via la tâche Windows
   « Barometre Watchdog » (schtasks /Query pour vérifier).

   Usage manuel :  node scripts/watchdog.js
   ================================================================== */

"use strict";

const { execSync, spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const LOG_DIR = path.join(ROOT, ".freebuff");
const LOG = path.join(LOG_DIR, "watchdog.log");
const URL_FILE = path.join(LOG_DIR, "current-url.txt");
const TUNNEL_LOG = path.join(LOG_DIR, "quick-tunnel.log");
const STATE_FILE = path.join(LOG_DIR, "watchdog-state.json");
const CLOUDFLARED = path.join(ROOT, "cloudflared.exe");
const TUNNEL_TARGET = "http://127.0.0.1:3000";

const GRACE_MS = 120 * 1000;       // après un redémarrage du tunnel, on ne le re-tue pas
const LOG_FRESH_MS = 5 * 60 * 1000; // un tunnel lancé par ce garde-fou écrit dans notre log

if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}`;
  fs.appendFileSync(LOG, line + "\n");
  console.log(line);
}

/* ------------------------- Détection ------------------------- */

function isServerUp() {
  // Soit le port 3000 écoute, soit un process node server.js existe
  try {
    const net = execSync("netstat -ano", { encoding: "utf8" });
    if (net.split("\n").some((l) => l.includes(":3000") && l.includes("LISTENING"))) {
      return true;
    }
  } catch { /* ignore */ }
  try {
    const procs = execSync('wmic process where "name=\'node.exe\'" get CommandLine', { encoding: "utf8" });
    return procs.split("\n").some((l) => l.includes("server.js"));
  } catch { return false; }
}

function isCloudflaredUp() {
  try {
    const out = execSync('tasklist /FI "IMAGENAME eq cloudflared.exe"', { encoding: "utf8" });
    return /cloudflared\.exe/i.test(out);
  } catch { return false; }
}

function tunnelLogAgeMs() {
  try { return Date.now() - fs.statSync(TUNNEL_LOG).mtimeMs; } catch { return Infinity; }
}

/* ------------------------- Relances ------------------------- */

function startServer() {
  log("⚠️  Serveur arrêté → relance de npm start");
  const child = spawn("npm", ["start"], {
    cwd: ROOT,
    shell: true,
    detached: true,
    stdio: "ignore"
  });
  child.unref();
}

function killCloudflared() {
  try { execSync("taskkill /F /IM cloudflared.exe", { stdio: "ignore" }); } catch { /* ignore */ }
}

function startTunnel() {
  log("⚠️  Tunnel arrêté → relance de cloudflared");
  killCloudflared();
  // Log tronqué : il ne contient que le tunnel courant (l'URL la plus récente)
  const out = fs.openSync(TUNNEL_LOG, "w");
  const child = spawn(CLOUDFLARED, ["tunnel", "--url", TUNNEL_TARGET], {
    cwd: ROOT,
    detached: true,
    stdio: ["ignore", out, out]
  });
  child.unref();
}

/* ------------------------- État persistant ------------------------- */

function readState() {
  try { return JSON.parse(fs.readFileSync(STATE_FILE, "utf8")); } catch { return {}; }
}

function writeState(state) {
  try { fs.writeFileSync(STATE_FILE, JSON.stringify(state)); } catch { /* ignore */ }
}

/* ------------------------- URL publique ------------------------- */

function readCurrentUrl() {
  try { return fs.readFileSync(URL_FILE, "utf8").trim(); } catch { return ""; }
}

// URL du tunnel COURANT = la plus récente dans le log (tronqué à chaque relance)
function newestUrlFromLog() {
  try {
    const txt = fs.readFileSync(TUNNEL_LOG, "utf8");
    const matches = txt.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/g);
    return matches && matches.length ? matches[matches.length - 1] : "";
  } catch { return ""; }
}

async function urlAlive(url) {
  try {
    const res = await fetch(url + "/api/health", { signal: AbortSignal.timeout(8000) });
    return res.ok;
  } catch { return false; }
}

/* ------------------------- Boucle principale ------------------------- */

async function main() {
  log("--- Vérification ---");

  // 1) Serveur
  if (!isServerUp()) {
    startServer();
  } else {
    log("Serveur : OK");
  }

  // 2) Tunnel
  const now = Date.now();
  const state = readState();
  const newestUrl = newestUrlFromLog();

  if (!isCloudflaredUp()) {
    startTunnel();
    writeState({ lastTunnelStart: now });
    return;
  }

  // Process actif : quel tunnel est-ce ?
  if (!newestUrl) {
    // Log vide → tunnel en cours de démarrage (ou lancé manuellement) : on laisse faire
    log("Tunnel : process actif, URL pas encore connue (démarrage en cours ?)");
    return;
  }

  if (await urlAlive(newestUrl)) {
    log("Tunnel : OK (" + newestUrl + ")");
    if (newestUrl !== readCurrentUrl()) {
      fs.writeFileSync(URL_FILE, newestUrl);
      log("URL publique actuelle : " + newestUrl);
    }
    return;
  }

  // URL connue mais morte
  const logAge = tunnelLogAgeMs();
  const lastStart = state.lastTunnelStart || 0;
  if (logAge > LOG_FRESH_MS) {
    // Notre log est ancien : le cloudflared qui tourne n'est probablement pas le nôtre
    // (ex. tunnel nommé lancé manuellement) → on ne touche à rien.
    log("⚠️  Tunnel ne répond pas mais son log est ancien — lancé manuellement ? On n'y touche pas.");
    return;
  }
  if (now - lastStart < GRACE_MS) {
    log("Tunnel en cours de (re)démarrage, on patiente (période de grâce).");
    return;
  }

  log("⚠️  Tunnel présent mais URL morte → redémarrage");
  killCloudflared();
  startTunnel();
  writeState({ lastTunnelStart: Date.now() });
}

main().catch((err) => log("Erreur watchdog : " + err.message));
