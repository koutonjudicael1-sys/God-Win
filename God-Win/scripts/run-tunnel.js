/* ==================================================================
   Lanceur cross-platform de cloudflared (Windows / Linux / macOS).
   Utilise cloudflared.exe du projet (Windows) ou cloudflared du PATH.
   Usage :  node scripts/run-tunnel.js tunnel run barometre
   ================================================================== */
"use strict";

const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const localExe = path.join(__dirname, "..", "cloudflared.exe");
const exe = fs.existsSync(localExe) ? localExe : "cloudflared";

const args = process.argv.slice(2);
if (!args.length) args.push("--help");

const child = spawn(exe, args, { stdio: "inherit" });
child.on("error", (err) => {
  console.error("❌ Impossible de lancer cloudflared :", err.message);
  console.error("   Lancez d'abord :  npm run tunnel:install");
  process.exit(1);
});
child.on("exit", (code) => process.exit(code === null ? 1 : code));
