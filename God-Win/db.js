"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { DatabaseSync } = require("node:sqlite");
const bcrypt = require("bcryptjs");

const DATA_DIR = path.join(__dirname, "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
}

const db = new DatabaseSync(path.join(DATA_DIR, "barometre.db"));

db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA foreign_keys = ON;");
db.exec("PRAGMA busy_timeout = 5000;");

db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    created_at    TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS responses (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    answers     TEXT NOT NULL,              -- JSON (identifiants d'options, aucun PII)
    score       INTEGER NOT NULL,
    level       TEXT NOT NULL,
    lang        TEXT NOT NULL DEFAULT 'fr',
    duration_sec INTEGER,
    created_at  TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE INDEX IF NOT EXISTS idx_responses_created ON responses(created_at);

  CREATE TABLE IF NOT EXISTS sessions (
    sid    TEXT PRIMARY KEY,
    sess   TEXT NOT NULL,
    expire INTEGER NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_sessions_expire ON sessions(expire);
`);

const SECRET_FILE = path.join(DATA_DIR, "secret.key");

function loadSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 32) {
    return process.env.SESSION_SECRET;
  }
  try {
    return fs.readFileSync(SECRET_FILE, "utf8").trim();
  } catch {
    const s = crypto.randomBytes(48).toString("hex");
    fs.writeFileSync(SECRET_FILE, s, { mode: 0o600 });
    console.log("[barometre] Secret de session généré dans data/secret.key");
    return s;
  }
}

const SESSION_SECRET = loadSecret();

function createSessionStore(session) {
  const { Store } = session;

  class SqliteStore extends Store {
    get(sid, cb) {
      try {
        const row = db
          .prepare("SELECT sess FROM sessions WHERE sid = ? AND expire > ?")
          .get(sid, Date.now());
        cb(null, row ? JSON.parse(row.sess) : null);
      } catch (err) {
        cb(err);
      }
    }

    set(sid, sess, cb) {
      try {
        const expires = sess.cookie && sess.cookie.expires
          ? new Date(sess.cookie.expires).getTime()
          : Date.now() + 7 * 24 * 3600 * 1000;
        db.prepare(
          `INSERT INTO sessions (sid, sess, expire) VALUES (?, ?, ?)
           ON CONFLICT(sid) DO UPDATE SET sess = excluded.sess, expire = excluded.expire`
        ).run(sid, JSON.stringify(sess), expires);
        if (cb) cb(null);
      } catch (err) {
        if (cb) cb(err);
      }
    }

    destroy(sid, cb) {
      try {
        db.prepare("DELETE FROM sessions WHERE sid = ?").run(sid);
        if (cb) cb(null);
      } catch (err) {
        if (cb) cb(err);
      }
    }

    touch(sid, sess, cb) {
      this.set(sid, sess, cb);
    }

    clear(cb) {
      try {
        db.prepare("DELETE FROM sessions").run();
        if (cb) cb(null);
      } catch (err) {
        if (cb) cb(err);
      }
    }

    length(cb) {
      try {
        cb(null, db.prepare("SELECT COUNT(*) AS c FROM sessions").get().c);
      } catch (err) {
        cb(err);
      }
    }
  }

  return SqliteStore;
}

function findAdminByEmail(email) {
  return db.prepare("SELECT * FROM admins WHERE email = ? COLLATE NOCASE").get(email);
}

const BCRYPT_ROUNDS = 12;

async function hashPassword(plain) {
  return bcrypt.hash(plain, BCRYPT_ROUNDS);
}

const DUMMY_HASH = bcrypt.hashSync("barometre-dummy-" + crypto.randomBytes(12).toString("hex"), BCRYPT_ROUNDS);

async function verifyPassword(plain, hash) {
  try {
    return await bcrypt.compare(plain, hash);
  } catch {
    return false;
  }
}

function ensureInitialAdmin() {
  const count = db.prepare("SELECT COUNT(*) AS c FROM admins").get().c;
  if (count > 0) return;

  const email = (process.env.ADMIN_EMAIL || "admin@barometre.fr").toLowerCase();
  const password =
    process.env.ADMIN_PASSWORD ||
    crypto.randomBytes(9).toString("base64url"); // ~12 caractères

  hashPassword(password).then((hash) => {
    db.prepare("INSERT INTO admins (email, password_hash) VALUES (?, ?)").run(email, hash);
    console.log("==========================================================");
    console.log("[barometre] Compte administrateur créé");
    console.log("[barometre]   Email    : " + email);
    console.log("[barometre]   Mot de passe : " + password);
    if (!process.env.ADMIN_PASSWORD) {
      console.log("[barometre] Conservez ce mot de passe précieusement !");
    }
    console.log("==========================================================");
  });
}

setInterval(() => {
  try {
    db.prepare("DELETE FROM sessions WHERE expire <= ?").run(Date.now());
  } catch {
  }
}, 60 * 60 * 1000).unref();

module.exports = {
  db,
  SESSION_SECRET,
  DUMMY_HASH,
  createSessionStore,
  findAdminByEmail,
  hashPassword,
  verifyPassword,
  ensureInitialAdmin
};
