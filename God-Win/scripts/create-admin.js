/* ==================================================================
   Création d'un compte administrateur
   Usage : npm run create-admin -- <email> <mot de passe>
   ================================================================== */

"use strict";

const { findAdminByEmail, hashPassword, db } = require("../db");

async function main() {
  const args = process.argv.slice(2);
  const email = args[0] ? args[0].trim().toLowerCase() : null;
  const password = args[1] || null;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    console.error("Usage : npm run create-admin -- <email> <mot de passe>");
    process.exit(1);
  }
  if (!password || password.length < 8 || password.length > 128) {
    console.error("Le mot de passe doit contenir au moins 8 caractères.");
    process.exit(1);
  }
  if (findAdminByEmail(email)) {
    console.error("Un administrateur avec cet email existe déjà.");
    process.exit(1);
  }

  const hash = await hashPassword(password);
  db.prepare("INSERT INTO admins (email, password_hash) VALUES (?, ?)").run(email, hash);
  console.log("Administrateur créé : " + email);
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
