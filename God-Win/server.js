"use strict";

const path = require("path");
const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const {
  db,
  SESSION_SECRET,
  DUMMY_HASH,
  createSessionStore,
  findAdminByEmail,
  verifyPassword,
  ensureInitialAdmin
} = require("./db");

const { QUESTIONS, computeScore, validateAnswers } = require("./public/quiz.js");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

app.get("/api/health", (req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

if (process.env.TRUST_PROXY === "1") {
  app.set("trust proxy", 1);
}

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "https://fonts.googleapis.com", "'unsafe-inline'"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:"],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"]
    }
  },
  crossOriginEmbedderPolicy: false
}));

app.use("/api/", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 600,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "too_many_requests" }
}));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "too_many_login_attempts" }
});

const responseLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "too_many_requests" }
});

app.disable("x-powered-by");

app.use(express.json({ limit: "64kb" }));

app.use((req, res, next) => {
  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    const origin = req.headers.origin;
    if (origin) {
      let sameOrigin = false;
      try {
        sameOrigin = new URL(origin).host === req.headers.host;
      } catch {
        sameOrigin = false;
      }
      if (!sameOrigin) {
        return res.status(403).json({ error: "forbidden" });
      }
    }
    if (req.headers["x-requested-with"] !== "fetch") {
      return res.status(403).json({ error: "forbidden" });
    }
  }
  next();
});

app.use(session({
  name: "barometre.sid",
  secret: SESSION_SECRET,
  store: new (createSessionStore(session))(),
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: {
    httpOnly: true,
    sameSite: "strict",
    secure: IS_PROD,
    maxAge: 7 * 24 * 3600 * 1000,
    path: "/"
  }
}));

function isAdmin(req) {
  return req.session && req.session.auth && req.session.auth.role === "admin";
}

function requireAdmin(req, res, next) {
  if (!isAdmin(req)) {
    return res.status(401).json({ error: "unauthorized" });
  }
  next();
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeEmail(email) {
  if (typeof email !== "string") return null;
  const e = email.trim().toLowerCase();
  return EMAIL_RE.test(e) && e.length <= 254 ? e : null;
}

app.get("/api/auth/me", (req, res) => {
  const a = req.session.auth;
  if (!a) return res.json({ authenticated: false });
  res.json({ authenticated: true, role: a.role, email: a.email });
});

app.post("/api/auth/login", authLimiter, async (req, res) => {
  const email = sanitizeEmail(req.body && req.body.email);
  const password = req.body && req.body.password;

  if (!email || typeof password !== "string" || password.length === 0) {
    return res.status(400).json({ error: "invalid_credentials" });
  }

  const account = findAdminByEmail(email);
  const hashToCheck = account ? account.password_hash : DUMMY_HASH;
  if (!account || !(await verifyPassword(password, hashToCheck))) {
    return res.status(401).json({ error: "invalid_credentials" });
  }

  req.session.regenerate((err) => {
    if (err) return res.status(500).json({ error: "server_error" });
    req.session.auth = { role: "admin", email, id: account.id };
    res.json({ authenticated: true, role: "admin", email });
  });
});

app.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("barometre.sid", { path: "/" });
    res.json({ ok: true });
  });
});

app.post("/api/responses", responseLimiter, (req, res) => {
  const rawAnswers = req.body && req.body.answers;
  const lang = req.body && req.body.lang === "en" ? "en" : "fr";
  const durationSec = Number.isFinite(req.body && req.body.durationSec)
    ? Math.max(0, Math.min(3600, Math.round(req.body.durationSec)))
    : null;

  const answers = validateAnswers(rawAnswers);
  if (!answers) {
    return res.status(400).json({ error: "invalid_answers" });
  }

  const scored = computeScore(answers);
  if (!scored) {
    return res.status(400).json({ error: "invalid_answers" });
  }

  const info = db.prepare(
    "INSERT INTO responses (answers, score, level, lang, duration_sec) VALUES (?, ?, ?, ?, ?)"
  ).run(JSON.stringify(answers), scored.score, scored.level, lang, durationSec);

  res.status(201).json({
    id: Number(info.lastInsertRowid),
    score: scored.score,
    level: scored.level
  });
});

function buildStats() {
  const total = db.prepare("SELECT COUNT(*) AS c FROM responses").get().c;
  const avg = db.prepare("SELECT AVG(score) AS a FROM responses").get().a;

  const levels = db.prepare(
    "SELECT level, COUNT(*) AS c FROM responses GROUP BY level"
  ).all();

  const byQuestion = QUESTIONS.map((q) => {
    const rows = db.prepare(
      "SELECT answers FROM responses"
    ).all();
    const counts = {};
    const otherTexts = [];
    (q.options || []).forEach((o) => { counts[o.id] = 0; });
    if (q.type === "multiple") counts.autre = 0;

    for (const r of rows) {
      let a;
      try { a = JSON.parse(r.answers); } catch { continue; }
      const v = a[q.id];
      if (v === undefined || v === null || v === "") continue;
      if (Array.isArray(v)) {
        for (const item of v) {
          if (item === "autre" || item.indexOf("autre : ") === 0) {
            counts.autre = (counts.autre || 0) + 1;
            const txt = item.slice("autre : ".length).trim();
            if (txt) otherTexts.push(txt);
          } else {
            counts[item] = (counts[item] || 0) + 1;
          }
        }
      } else {
        if (v === "autre" || v.indexOf("autre : ") === 0) {
          counts.autre = (counts.autre || 0) + 1;
          const txt = v.slice("autre : ".length).trim();
          if (txt) otherTexts.push(txt);
        } else {
          counts[v] = (counts[v] || 0) + 1;
        }
      }
    }
    return { questionId: q.id, type: q.type, counts, otherTexts: otherTexts.slice(0, 20) };
  });

  // Réponses par jour (14 derniers jours)
  const daily = db.prepare(
    `SELECT date(created_at) AS day, COUNT(*) AS c
     FROM responses
     WHERE created_at >= datetime('now', '-13 days')
     GROUP BY day ORDER BY day`
  ).all();

  const freeTexts = db.prepare("SELECT answers FROM responses").all()
    .map((r) => { try { return JSON.parse(r.answers).mesure; } catch { return null; } })
    .filter(Boolean);

  return {
    total,
    avgScore: avg === null ? null : Math.round(avg),
    levels,
    byQuestion,
    daily,
    freeTexts
  };
}

app.get("/api/admin/stats", requireAdmin, (req, res) => {
  res.json(buildStats());
});

app.get("/api/admin/responses", requireAdmin, (req, res) => {
  const rows = db.prepare(
    `SELECT r.id, r.answers, r.score, r.level, r.lang, r.duration_sec, r.created_at
     FROM responses r
     ORDER BY r.created_at DESC
     LIMIT 1000`
  ).all();
  res.json(rows.map((r) => ({
    id: r.id,
    answers: JSON.parse(r.answers),
    score: r.score,
    level: r.level,
    lang: r.lang,
    durationSec: r.duration_sec,
    createdAt: r.created_at
  })));
});

app.delete("/api/admin/responses/:id", requireAdmin, (req, res) => {
  const raw = req.params.id;
  if (!/^\d+$/.test(raw)) return res.status(400).json({ error: "bad_request" });
  const id = Number(raw);
  const info = db.prepare("DELETE FROM responses WHERE id = ?").run(id);
  res.json({ deleted: info.changes > 0 });
});

app.get("/api/admin/export.csv", requireAdmin, (req, res) => {
  const rows = db.prepare(
    `SELECT r.id, r.score, r.level, r.lang, r.duration_sec, r.created_at, r.answers
     FROM responses r ORDER BY r.created_at DESC`
  ).all();

  const esc = (v) => {
    let s = v === null || v === undefined ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };

  const lines = [
    ["id", "date", "score", "niveau", "langue", "duree_sec", "age", "niveau_etudes",
     "bien_etre", "stress", "concentration", "depasse", "sommeil", "sources_stress",
     "soutien", "acces_ressources", "aide_utile", "mesure"].join(";")
  ];

  for (const r of rows) {
    const a = JSON.parse(r.answers);
    lines.push([
      r.id, r.created_at, r.score, r.level, r.lang, r.duration_sec,
      a.age, a.niveau, a.bienetre, a.stress, a.concentration, a.depasse, a.sommeil,
      Array.isArray(a.sources_stress) ? a.sources_stress.join("|") : "",
      a.soutien, a.acces_ressources, a.aide_utile, a.mesure
    ].map(esc).join(";"));
  }

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="barometre-reponses.csv"');
  res.setHeader("Cache-Control", "no-store");
  res.send("\uFEFF" + lines.join("\n"));
});

app.use(express.static(path.join(__dirname, "public"), {
  maxAge: IS_PROD ? "1h" : 0,
  etag: true
}));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

ensureInitialAdmin();

app.listen(PORT, () => {
  console.log("[barometre] Serveur démarré sur http://localhost:" + PORT);
  console.log("[barometre] Mode : " + (IS_PROD ? "production" : "développement"));
});

module.exports = app;
