"use strict";

const I18N = {
  fr: {
    appSub: "santé mentale des étudiants",
    nav: { home: "Accueil", admin: "Administration", login: "Admin", logout: "Déconnexion" },

    home: {
      badge: "🕊️ Enquête anonyme · 3 à 5 minutes",
      title: "Baromètre de la santé mentale",
      titleGrad: "des étudiants",
      lead: "Cette enquête vise à mieux comprendre le bien-être des étudiants et les principales difficultés qu'ils rencontrent. Vos réponses sont <strong>anonymes</strong> et contribuent à une meilleure connaissance du bien-être étudiant.",
      f1t: "100 % anonyme",
      f1d: "Aucune donnée personnelle n'est collectée.",
      f2t: "Analyse anonyme",
      f2d: "Vos réponses alimentent une étude sur le bien-être des étudiants.",
      f3t: "Progression sauvegardée",
      f3d: "Reprenez votre questionnaire à tout moment.",
      note: "✨ Répondez spontanément : c'est votre ressenti qui compte.",
      start: "Commencer le questionnaire →",
      resume: "Reprendre là où j'en étais (question {n})",
      notOpen: "📅 L'enquête ouvrira le {start}",
      closed: "Enquête clôturée"
    },

    survey: {
      openPeriod: "Enquête ouverte du {start} au {end}.",
      closed: "Cette enquête est désormais clôturée. Merci pour votre participation.",
      adminOpen: "🟢 Enquête ouverte — jusqu'au {end}",
      adminUpcoming: "🟡 Enquête ouvre le {start}",
      adminClosed: "🔴 Enquête clôturée"
    },

    quiz: {
      step1: "Étape 1 — Profil général",
      step2: "Étape 2 — Bien-être et santé mentale",
      qOf: "Question {n} / {total}",
      other: "Précisez :",
      otherPlaceholder: "Votre réponse…",
      error: "⚠️ Merci de répondre à cette question avant de continuer.",
      prev: "← Précédent",
      next: "Suivant →",
      finish: "Terminer ✓",
      kbd: "Astuce : flèches ← → pour naviguer, chiffres 1–9 pour répondre."
    },

    etape: {
      badge: "Étape {n} sur 2",
      title1: "Étape 1 — Profil général",
      desc1: "Quelques questions rapides pour mieux vous connaître. Vos réponses restent anonymes.",
      title2: "Étape 2 — Bien-être et santé mentale",
      desc2: "Cette partie porte sur votre bien-être et les difficultés du quotidien. Il n'y a pas de bonne ou de mauvaise réponse : répondez spontanément.",
      back: "← Retour",
      cont: "Continuer →"
    },

    results: {
      badge: "Questionnaire terminé",
      title: "Votre score de bien-être",
      outOf: "/ 100",
      thanks: "Merci pour votre participation !",
      thanksText: "Votre réponse contribue à mieux comprendre les besoins des étudiants et à réfléchir à des actions adaptées pour améliorer leur bien-être.",
      disclaimer: "ℹ️ Ce score est une indication générale issue de vos réponses, et non un diagnostic médical. Seul un professionnel de santé peut évaluer votre situation.",
      restart: "↺ Nouvelle réponse",
      home: "Retour à l'accueil",
      tip: "Conseil du jour :",
      print: "🖨️ Imprimer mon résultat",
      breath: {
        title: "Un instant pour toi ?",
        start: "🌿 Exercice de respiration",
        stop: "Arrêter",
        done: "Bien respiré 🌿",
        in: "Inspire par le nez…",
        hold: "Retiens doucement…",
        out: "Expire longuement…",
        sub: "2 cycles · environ 30 secondes"
      }
    },

    tips: [
      "Quelques minutes de respiration lente suffisent à apaiser le système nerveux.",
      "Le sommeil est le meilleur ami de ta santé mentale : vise 7 à 9 heures par nuit.",
      "Une marche de 20 minutes régule l'humeur et réduit le stress.",
      "Écrire trois choses positives chaque soir renforce le moral sur la durée.",
      "Les écrans avant le coucher perturbent le sommeil : essaie une heure de pause.",
      "Parler de ce que tu ressens est un acte de courage, pas une faiblesse.",
      "L'hydratation et une alimentation régulière influencent directement l'énergie et la concentration.",
      "Accorde-toi de vrais moments de déconnexion : le repos fait partie du travail."
    ],

    levels: {
      good: { name: "Équilibre positif", desc: "Votre bien-être général semble solide en ce moment. Continuez à prendre soin de vous : sommeil, activité physique et moments de détente." },
      fragile: { name: "Bien-être fragile", desc: "Vous ressentez quelques tensions. De petits ajustements — meilleur sommeil, pauses, activité — peuvent faire une vraie différence." },
      difficult: { name: "Difficultés notables", desc: "Vous traversez une période chargée. N'hésitez pas à en parler autour de vous ou à utiliser les ressources d'aide aux étudiants." },
      distress: { name: "Détresse importante", desc: "Votre niveau de détresse est élevé. Vous ne devriez pas rester seul(e) avec ça : parlez à un proche ou contactez une ligne d'écoute dès maintenant." }
    },

    auth: {
      loginTitle: "Espace administrateur",
      adminNote: "Accès réservé aux administrateurs du baromètre. Le questionnaire, lui, reste 100 % anonyme.",
      email: "Adresse e-mail",
      password: "Mot de passe",
      loginBtn: "Se connecter",
      err: {
        invalid_credentials: "E-mail ou mot de passe incorrect.",
        invalid_email: "Adresse e-mail invalide.",
        weak_password: "Le mot de passe doit contenir au moins 8 caractères.",
        email_taken: "Un compte existe déjà avec cette adresse.",
        too_many_login_attempts: "Trop de tentatives. Réessayez dans quelques minutes.",
        too_many_requests: "Trop de requêtes. Patientez un instant.",
        server_error: "Erreur serveur. Réessayez plus tard.",
        unauthorized: "Session expirée. Veuillez vous reconnecter.",
        generic: "Une erreur est survenue. Réessayez."
      }
    },


    admin: {
      title: "Administration",
      badge: "Accès réservé",
      total: "Réponses reçues",
      avg: "Score moyen",
      avgSub: "sur 100",
      distribution: "Répartition des niveaux",
      daily: "Réponses par jour (14 jours)",
      basedOn: "Basé sur {n} réponse",
      perQuestion: "Répartition par question",
      freeTexts: "💬 Réponses libres — question 12",
      recent: "🕘 Dernières réponses",
      export: "⬇ Exporter en CSV",
      refresh: "⟳ Actualiser",
      delete: "Supprimer",
      confirmDelete: "Supprimer cette réponse ?",
      anonymous: "Anonyme",
      see: "Voir",
      hide: "Masquer",
      noData: "Aucune réponse pour le moment.",
      yes: "Oui",
      no: "Non",
      confirm: "Confirmer ?",
      th: { date: "Date", score: "Score", level: "Niveau", lang: "Langue", duration: "Durée", participant: "Participant" }
    },

    footer: {
      privacy: "🔒 Réponses anonymes · aucune donnée personnelle n'est collectée."
    },

    toast: {
      submitted: "Réponse enregistrée ✅",
      deleted: "Réponse supprimée.",
      exported: "Export CSV généré.",
      loggedOut: "Vous êtes déconnecté(e).",
      confirm: "Confirmez en recliquant."
    }
  },

  en: {
    appSub: "student mental health",
    nav: { home: "Home", admin: "Administration", login: "Admin", logout: "Log out" },

    home: {
      badge: "🕊️ Anonymous survey · 3 to 5 minutes",
      title: "Student Mental Health",
      titleGrad: "Barometer",
      lead: "This survey helps us better understand students' well-being and the difficulties they face. Your answers are <strong>anonymous</strong> and contribute to a better understanding of student well-being.",
      f1t: "100 % anonymous",
      f1d: "No personal data is collected.",
      f2t: "Anonymous analysis",
      f2d: "Your answers feed a study on student well-being.",
      f3t: "Progress saved",
      f3d: "Pick up your survey at any time.",
      note: "✨ Answer spontaneously — there is no right or wrong answer.",
      start: "Start the survey →",
      resume: "Resume where I left off (question {n})",
      notOpen: "📅 The survey opens on {start}",
      closed: "Survey closed"
    },

    survey: {
      openPeriod: "Survey open from {start} to {end}.",
      closed: "This survey is now closed. Thank you for participating.",
      adminOpen: "🟢 Survey open — until {end}",
      adminUpcoming: "🟡 Survey opens on {start}",
      adminClosed: "🔴 Survey closed"
    },

    quiz: {
      step1: "Step 1 — General profile",
      step2: "Step 2 — Well-being & mental health",
      qOf: "Question {n} / {total}",
      other: "Please specify:",
      otherPlaceholder: "Your answer…",
      error: "⚠️ Please answer this question before continuing.",
      prev: "← Back",
      next: "Next →",
      finish: "Finish ✓",
      kbd: "Tip: arrow keys ← → to navigate, digits 1–9 to answer."
    },

    etape: {
      badge: "Step {n} of 2",
      title1: "Step 1 — General profile",
      desc1: "A few quick questions to get to know you. Your answers remain anonymous.",
      title2: "Step 2 — Well-being & mental health",
      desc2: "This part covers your well-being and everyday difficulties. There are no right or wrong answers — answer spontaneously.",
      back: "← Back",
      cont: "Continue →"
    },

    results: {
      badge: "Survey complete",
      title: "Your well-being score",
      outOf: "/ 100",
      thanks: "Thank you for participating!",
      thanksText: "Your answers help us better understand students' needs and design the right actions to improve their well-being.",
      disclaimer: "ℹ️ This score is a general indication based on your answers, not a medical diagnosis. Only a health professional can assess your situation.",
      restart: "↺ New response",
      home: "Back to home",
      tip: "Tip of the day:",
      print: "🖨️ Print my result",
      breath: {
        title: "A moment for yourself?",
        start: "🌿 Breathing exercise",
        stop: "Stop",
        done: "Well breathed 🌿",
        in: "Breathe in through your nose…",
        hold: "Hold gently…",
        out: "Breathe out slowly…",
        sub: "2 cycles · about 30 seconds"
      }
    },

    tips: [
      "A few minutes of slow breathing are enough to soothe the nervous system.",
      "Sleep is your mental health's best friend: aim for 7 to 9 hours a night.",
      "A 20-minute walk regulates mood and reduces stress.",
      "Writing down three positive things every evening builds resilience over time.",
      "Screens before bedtime disturb sleep: try a one-hour break.",
      "Talking about how you feel is an act of courage, not a weakness.",
      "Hydration and regular meals directly affect your energy and focus.",
      "Give yourself real moments of disconnection: rest is part of the work."
    ],

    levels: {
      good: { name: "Positive balance", desc: "Your overall well-being looks solid right now. Keep taking care of yourself: sleep, exercise and downtime." },
      fragile: { name: "Fragile well-being", desc: "You feel some tension. Small adjustments — better sleep, breaks, activity — can make a real difference." },
      difficult: { name: "Notable difficulties", desc: "You are going through a demanding period. Don't hesitate to talk about it or use student support resources." },
      distress: { name: "Significant distress", desc: "Your level of distress is high. You shouldn't deal with it alone: talk to someone close or contact a support line now." }
    },

    auth: {
      loginTitle: "Administrator access",
      adminNote: "Restricted to barometer administrators. The survey itself stays 100 % anonymous.",
      email: "Email address",
      password: "Password",
      loginBtn: "Log in",
      err: {
        invalid_credentials: "Incorrect email or password.",
        invalid_email: "Invalid email address.",
        weak_password: "The password must be at least 8 characters long.",
        email_taken: "An account already exists with this address.",
        too_many_login_attempts: "Too many attempts. Try again in a few minutes.",
        too_many_requests: "Too many requests. Please wait a moment.",
        server_error: "Server error. Try again later.",
        unauthorized: "Session expired. Please log in again.",
        generic: "Something went wrong. Please try again."
      }
    },


    admin: {
      title: "Administration",
      badge: "Restricted access",
      total: "Responses received",
      avg: "Average score",
      avgSub: "out of 100",
      distribution: "Level distribution",
      daily: "Responses per day (14 days)",
      basedOn: "Based on {n} response",
      perQuestion: "Distribution by question",
      freeTexts: "💬 Free answers — question 12",
      recent: "🕘 Recent responses",
      export: "⬇ Export as CSV",
      refresh: "⟳ Refresh",
      delete: "Delete",
      confirmDelete: "Delete this response?",
      anonymous: "Anonymous",
      see: "View",
      hide: "Hide",
      noData: "No responses yet.",
      yes: "Yes",
      no: "No",
      confirm: "Confirm?",
      th: { date: "Date", score: "Score", level: "Level", lang: "Language", duration: "Duration", participant: "Participant" }
    },

    footer: {
      privacy: "🔒 Anonymous responses · no personal data is collected."
    },

    toast: {
      submitted: "Response saved ✅",
      deleted: "Response deleted.",
      exported: "CSV export generated.",
      loggedOut: "You are logged out.",
      confirm: "Click again to confirm."
    }
  }
};

let lang = localStorage.getItem("barometre.lang") ||
  (navigator.language && navigator.language.toLowerCase().startsWith("en") ? "en" : "fr");

let theme = localStorage.getItem("barometre.theme") ||
  (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function t(key, vars) {
  let s = I18N[lang];
  for (const part of key.split(".")) s = s && s[part];
  if (typeof s !== "string") s = key;
  if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
  return s;
}

function setLang(l) {
  lang = l === "en" ? "en" : "fr";
  localStorage.setItem("barometre.lang", lang);
  document.documentElement.lang = lang;
  document.getElementById("btn-lang").textContent = lang === "fr" ? "EN" : "FR";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = I18N[lang];
    const parts = el.dataset.i18n.split(".");
    let s = v;
    for (const p of parts) s = s && s[p];
    if (typeof s === "string") el.innerHTML = s;
  });
  renderCurrent();
}

function setTheme(th) {
  theme = th;
  localStorage.setItem("barometre.theme", theme);
  document.documentElement.dataset.theme = theme;
  document.getElementById("btn-theme").textContent = theme === "dark" ? "☀️" : "🌙";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#0d1714" : "#2a9d8f";
}

const QUIZ = window.QUIZ;
const QUESTIONS = QUIZ.QUESTIONS;

const state = {
  user: null,                    // { role, email }
  view: "home",
  quiz: { index: 0, answers: {}, startedAt: null, mode: "question" }, // mode: question | etape
  lastResult: null
};

async function api(url, opts = {}) {
  const res = await fetch(url, {
    method: opts.method || "GET",
    credentials: "same-origin",
    headers: Object.assign({ "X-Requested-With": "fetch" }, opts.body ? { "Content-Type": "application/json" } : {}),
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch { /* corps vide */ }
  if (!res.ok) {
    const code = data && data.error ? data.error : "generic";
    throw Object.assign(new Error(code), { code });
  }
  return data;
}

function toast(msg, kind) {
  const wrap = document.getElementById("toast-wrap");
  const elt = document.createElement("div");
  elt.className = "toast" + (kind ? " " + kind : "");
  elt.textContent = msg;
  wrap.appendChild(elt);
  setTimeout(() => {
    elt.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    elt.style.opacity = "0";
    elt.style.transform = "translateY(8px)";
    setTimeout(() => elt.remove(), 320);
  }, 3200);
}

function errMsg(code) {
  if (!code) return t("auth.err.generic");
  const parts = ("auth.err." + code).split(".");
  let s = I18N[lang];
  for (const p of parts) s = s && s[p];
  return typeof s === "string" ? s : t("auth.err.generic");
}

function fmtDate(iso) {
  const d = new Date(iso + (iso.endsWith("Z") ? "" : "Z"));
  return d.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "short", year: "numeric" }) +
    " · " + d.toLocaleTimeString(lang === "fr" ? "fr-FR" : "en-GB", { hour: "2-digit", minute: "2-digit" });
}

// Date de la période d'enquête, lisible : « 20 août 2026 »
function fmtSurveyDate(iso) {
  return new Date(iso + "T12:00:00").toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric", month: "long", year: "numeric"
  });
}

function fmtDuration(sec) {
  if (sec === null || sec === undefined) return "—";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m + ":" + String(s).padStart(2, "0");
}

function animateCount(el, target, suffix) {
  const dur = 900;
  const start = performance.now();
  function step(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + (suffix || "");
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function tipOfDay() {
  const tips = I18N[lang].tips || [];
  if (!tips.length) return "";
  const d = new Date();
  const start = new Date(d.getFullYear(), 0, 0);
  const day = Math.floor((d - start) / 86400000);
  return tips[day % tips.length];
}

const viewEls = {};
document.querySelectorAll(".view").forEach((v) => { viewEls[v.id.replace("view-", "")] = v; });

function show(view, animate) {
  state.view = view;
  document.querySelectorAll(".view").forEach((v) => {
    const on = v.id === "view-" + view;
    v.classList.toggle("hidden", !on);
    if (on && animate) {
      v.classList.remove("anim");
      void v.offsetWidth;
      v.classList.add("anim");
    }
  });
  document.querySelectorAll(".nav-link[data-view]").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === view && ["my", "admin"].includes(view));
  });
  window.scrollTo({ top: 0 });
  renderCurrent();
}

function renderCurrent() {
  const renders = {
    home: renderHome,
    quiz: renderQuiz,
    results: renderResults,
    login: renderLogin,
    admin: renderAdmin
  };
  if (renders[state.view]) renders[state.view]();
}

function updateNav() {
  const logged = !!state.user;
  document.getElementById("nav-login").classList.toggle("hidden", logged);
  document.getElementById("nav-logout").classList.toggle("hidden", !logged);
  const avatar = document.getElementById("nav-avatar");
  if (state.user && state.user.role === "admin") {
    avatar.classList.remove("hidden");
    avatar.textContent = state.user.email.charAt(0).toUpperCase();
  } else {
    avatar.classList.add("hidden");
  }
  document.querySelectorAll(".nav-link[data-view]")
    .forEach((b) => b.classList.toggle("hidden", b.dataset.view === "admin" && !(state.user && state.user.role === "admin")));
}

function renderHome() {
  const saved = loadQuizProgress();
  const hasProgress = saved && saved.answers && Object.keys(saved.answers).length > 0 && !state.lastResult;
  const resumeN = saved ? Math.min(saved.index || 0, QUESTIONS.length - 1) + 1 : 1;

  // Statut de la période d'ouverture : open | upcoming | closed
  const surveyStatus = QUIZ.surveyStatus();
  const startD = fmtSurveyDate(QUIZ.SURVEY.startDate);
  const endD = fmtSurveyDate(QUIZ.SURVEY.endDate);

  const banner = surveyStatus === "closed"
    ? `<div class="survey-banner closed" role="status"><span class="sb-icon">🕊️</span><span>${t("survey.closed")}</span></div>`
    : `<div class="survey-banner open" role="status"><span class="sb-icon">📅</span><span>${t("survey.openPeriod", { start: startD, end: endD })}</span></div>`;

  let startBtn;
  if (surveyStatus === "open") {
    startBtn = `<button class="btn primary btn-lg btn-glow" id="btn-start">${t("home.start")}</button>`;
  } else if (surveyStatus === "upcoming") {
    startBtn = `<button class="btn primary btn-lg" id="btn-start" disabled>${t("home.notOpen", { start: startD })}</button>`;
  } else {
    startBtn = `<button class="btn primary btn-lg" id="btn-start" disabled>${t("home.closed")}</button>`;
  }

  const elt = document.getElementById("view-home");
  elt.innerHTML = `
    <div class="card hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-ring" aria-hidden="true"></div>
      ${banner}
      <span class="badge">${t("home.badge")}</span>
      <h1>${t("home.title")} <span class="grad-text">${t("home.titleGrad")}</span></h1>
      <p class="lead">${t("home.lead")}</p>
      <div class="features">
        <div class="feature"><span class="feature-icon">🔒</span><div><strong>${t("home.f1t")}</strong><p>${t("home.f1d")}</p></div></div>
        <div class="feature"><span class="feature-icon">📊</span><div><strong>${t("home.f2t")}</strong><p>${t("home.f2d")}</p></div></div>
        <div class="feature"><span class="feature-icon">💾</span><div><strong>${t("home.f3t")}</strong><p>${t("home.f3d")}</p></div></div>
      </div>
      <div class="intro-note">${t("home.note")}</div>
      <div class="intro-actions">
        ${startBtn}
        <button class="btn link ${hasProgress && surveyStatus === "open" ? "" : "hidden"}" id="btn-resume">${t("home.resume", { n: resumeN })}</button>
      </div>
    </div>`;

  elt.querySelector("#btn-start").addEventListener("click", startFresh);
  const resumeBtn = elt.querySelector("#btn-resume");
  if (resumeBtn) resumeBtn.addEventListener("click", resumeQuiz);

  // Halo suivant la souris sur les cartes de fonctionnalités
  elt.querySelectorAll(".feature").forEach((f) => {
    f.addEventListener("pointermove", (e) => {
      const r = f.getBoundingClientRect();
      f.style.setProperty("--mx", (e.clientX - r.left) + "px");
      f.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
}

const QUIZ_KEY = "barometre.progress";

function loadQuizProgress() {
  try { return JSON.parse(localStorage.getItem(QUIZ_KEY)); } catch { return null; }
}

function saveQuizProgress() {
  try {
    localStorage.setItem(QUIZ_KEY, JSON.stringify({
      index: state.quiz.index,
      answers: state.quiz.answers,
      savedAt: Date.now()
    }));
  } catch { /* ignore */ }
}

function clearQuizProgress() {
  try { localStorage.removeItem(QUIZ_KEY); } catch { /* ignore */ }
}

function startFresh() {
  // L'enquête n'est accessible que pendant sa période d'ouverture
  if (QUIZ.surveyStatus() !== "open") {
    toast(t("survey.closed"), "error");
    renderHome();
    return;
  }
  state.quiz = { index: 0, answers: {}, startedAt: Date.now(), mode: "question" };
  clearQuizProgress();
  show("quiz", true);
}

function resumeQuiz() {
  const saved = loadQuizProgress();
  if (!saved) { startFresh(); return; }
  state.quiz = {
    index: Math.min(saved.index || 0, QUESTIONS.length - 1),
    answers: saved.answers || {},
    startedAt: Date.now(),
    mode: "question"
  };
  // Si on reprend au début d'une nouvelle étape, afficher la transition
  if (state.quiz.index > 0 && QUESTIONS[state.quiz.index].etape !== QUESTIONS[state.quiz.index - 1].etape) {
    state.quiz.mode = "etape";
  }
  show("quiz", true);
}

function optLabel(q, optId) {
  if (optId === "autre") return lang === "fr" ? "Autre" : "Other";
  if (optId.indexOf("autre") === 0) {
    const txt = optId.slice("autre".length).replace(/^\s*:\s*/, "");
    // Le texte « Autre : … » est saisi par l'utilisateur → échappement obligatoire
    return escapeHtml((lang === "fr" ? "Autre : " : "Other: ") + txt);
  }
  const o = q.options ? q.options.find((x) => x.id === optId) : null;
  return o ? o[lang] : escapeHtml(optId);
}

function renderQuiz() {
  const elt = document.getElementById("view-quiz");
  const quiz = state.quiz;

  // Écran de transition d'étape
  if (quiz.mode === "etape") {
    const etape = QUESTIONS[quiz.index].etape;
    elt.innerHTML = `
      <div class="card step-card">
        <div class="step-orb">${etape}</div>
        <span class="badge">${t("etape.badge", { n: etape })}</span>
        <h2>${t("etape.title" + etape)}</h2>
        <p class="lead">${t("etape.desc" + etape)}</p>
        <div class="nav">
          <button class="btn ghost" id="btn-etape-back">${t("etape.back")}</button>
          <button class="btn primary" id="btn-etape-cont">${t("etape.cont")}</button>
        </div>
      </div>`;
    elt.querySelector("#btn-etape-cont").addEventListener("click", () => {
      quiz.mode = "question";
      renderQuiz();
    });
    elt.querySelector("#btn-etape-back").addEventListener("click", () => {
      if (quiz.index > 0) quiz.index--;
      quiz.mode = "question";
      renderQuiz();
    });
    return;
  }

  const q = QUESTIONS[quiz.index];
  const total = QUESTIONS.length;
  const pct = Math.round((quiz.index / total) * 100);

  const stepPills = QUESTIONS
    .filter((qq, i) => i === 0 || qq.etape !== QUESTIONS[i - 1].etape)
    .map((qq) => {
      const active = qq.etape === q.etape;
      return `<span class="step-pill ${active ? "active" : ""}"><span class="step-num">${qq.etape}</span>${(t("quiz.step" + qq.etape).split("—")[1] || t("quiz.step" + qq.etape)).trim()}</span>`;
    })
    .join("");

  elt.innerHTML = `
    <header class="quiz-header">
      <div class="stepper">${stepPills}</div>
      <div class="progress-meta">
        <span>${t("quiz.step" + q.etape)} · ${t("quiz.qOf", { n: quiz.index + 1, total })}</span>
        <span id="progress-pct">${pct}%</span>
      </div>
      <div class="progress-track"><div class="progress-fill" id="progress-fill" style="width:${pct}%"></div></div>
    </header>

    <div class="card question-card" id="question-card">
      <div class="q-top">
        <span class="step-chip">${t("quiz.step" + q.etape)}</span>
        <span class="q-num">${t("quiz.qOf", { n: quiz.index + 1, total })}</span>
      </div>
      <h2 class="q-text">${q.text[lang]}</h2>
      ${q.note ? `<p class="q-note">${q.note[lang]}</p>` : ""}
      <div class="options ${q.type === "multiple" ? "multi" : ""}" id="q-options"></div>
      <div class="other hidden" id="q-other">
        <label class="other-label" for="other-input">${t("quiz.other")}</label>
        <input type="text" id="other-input" placeholder="${t("quiz.otherPlaceholder")}" autocomplete="off">
      </div>
      <p class="error hidden" id="q-error">${t("quiz.error")}</p>
      <div class="nav">
        <button class="btn ghost" id="btn-prev" ${quiz.index === 0 ? "disabled" : ""}>${t("quiz.prev")}</button>
        <button class="btn primary" id="btn-next">${quiz.index === total - 1 ? t("quiz.finish") : t("quiz.next")}</button>
      </div>
      <p class="kbd-hint">${t("quiz.kbd")}</p>
    </div>`;

  buildOptions(q);

  const otherInput = elt.querySelector("#other-input");
  otherInput.addEventListener("input", () => {
    const v = quiz.answers[q.id];
    const txt = otherInput.value.trim();
    if (q.type === "multiple") {
      if (Array.isArray(v)) {
        quiz.answers[q.id] = v.filter((x) => x.indexOf("autre") !== 0)
          .concat([txt ? "autre : " + txt : "autre"]);
      }
    } else if (typeof v === "string" && v.indexOf("autre") === 0) {
      quiz.answers[q.id] = txt ? "autre : " + txt : "autre";
    }
    saveQuizProgress();
  });

  elt.querySelector("#btn-prev").addEventListener("click", () => {
    if (quiz.index > 0) { quiz.index--; renderQuiz(); }
  });

  elt.querySelector("#btn-next").addEventListener("click", () => goNext(q));

  // Restauration du champ « autre »
  showOtherIfNeeded(q, false);
}

function buildOptions(q) {
  const wrap = document.getElementById("q-options");
  const quiz = state.quiz;

  if (q.type === "text") {
    const ta = document.createElement("textarea");
    ta.className = "free-text";
    ta.rows = 4;
    ta.placeholder = q.placeholder[lang];
    if (quiz.answers[q.id]) ta.value = quiz.answers[q.id];
    ta.addEventListener("input", () => {
      quiz.answers[q.id] = ta.value.trim().slice(0, 500);
      saveQuizProgress();
    });
    wrap.appendChild(ta);
    setTimeout(() => ta.focus(), 120);
    return;
  }

  const saved = quiz.answers[q.id];

  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.dataset.value = opt.id;
    btn.innerHTML =
      '<span class="option-dot" aria-hidden="true"></span>' +
      '<span class="option-label"></span>' +
      '<span class="option-check" aria-hidden="true">✓</span>';
    btn.querySelector(".option-label").textContent = opt[lang];
    btn.addEventListener("click", () => handleSelect(q, opt.id, btn));
    wrap.appendChild(btn);
  });

  // Restauration
  const isSelected = (optId) => {
    if (q.type === "single") {
      return typeof saved === "string" &&
        (saved === optId || (optId === "autre" && saved.indexOf("autre") === 0));
    }
    return Array.isArray(saved) &&
      (saved.includes(optId) || (optId === "autre" && saved.some((x) => x.indexOf("autre") === 0)));
  };

  wrap.querySelectorAll(".option").forEach((b) => {
    if (isSelected(b.dataset.value)) b.classList.add("selected");
  });
}

function handleSelect(q, optId, btn) {
  const quiz = state.quiz;
  const errEl = document.getElementById("q-error");
  errEl.classList.add("hidden");

  if (q.type === "single") {
    document.querySelectorAll("#q-options .option").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    quiz.answers[q.id] = optId === "autre" ? "autre" : optId;
  } else {
    const cur = Array.isArray(quiz.answers[q.id]) ? quiz.answers[q.id] : [];
    if (optId === "autre") {
      if (btn.classList.contains("selected")) {
        btn.classList.remove("selected");
        quiz.answers[q.id] = cur.filter((x) => x.indexOf("autre") !== 0);
      } else {
        btn.classList.add("selected");
        const inp = document.getElementById("other-input");
        const txt = inp ? inp.value.trim() : "";
        quiz.answers[q.id] = cur.filter((x) => x.indexOf("autre") !== 0)
          .concat([txt ? "autre : " + txt : "autre"]);
      }
    } else {
      btn.classList.toggle("selected");
      const next = btn.classList.contains("selected")
        ? cur.concat([optId])
        : cur.filter((x) => x !== optId);
      quiz.answers[q.id] = next.length ? next : null;
    }
  }
  saveQuizProgress();
  showOtherIfNeeded(q, optId === "autre");
}

function showOtherIfNeeded(q, focus) {
  const elt = document.getElementById("view-quiz");
  const otherEl = elt.querySelector("#q-other");
  const otherInput = elt.querySelector("#other-input");
  if (!otherEl) return;
  const v = state.quiz.answers[q.id];
  const isOther = typeof v === "string"
    ? v.indexOf("autre") === 0
    : Array.isArray(v) && v.some((x) => x.indexOf("autre") === 0);

  otherEl.classList.toggle("hidden", !isOther);
  if (isOther && otherInput) {
    if (!focus) {
      const txt = (typeof v === "string" ? v : v.find((x) => x.indexOf("autre") === 0))
        .slice("autre".length).replace(/^\s*:\s*/, "");
      otherInput.value = txt;
    }
    if (focus) setTimeout(() => otherInput.focus(), 60);
  }
}

function isAnswered(q) {
  if (q.type === "text") return true; // réponse libre facultative
  const v = state.quiz.answers[q.id];
  if (q.type === "single") return typeof v === "string" && v.length > 0;
  return Array.isArray(v) && v.length > 0;
}

async function goNext(q) {
  if (!isAnswered(q)) {
    const errEl = document.getElementById("q-error");
    errEl.classList.remove("hidden");
    const card = document.getElementById("question-card");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
    return;
  }
  const errEl = document.getElementById("q-error");
  if (errEl) errEl.classList.add("hidden");

  const quiz = state.quiz;

  if (quiz.index === QUESTIONS.length - 1) {
    await submitAnswers();
    return;
  }

  quiz.index++;
  if (QUESTIONS[quiz.index].etape !== q.etape) {
    quiz.mode = "etape";
    renderQuiz();
  } else {
    renderQuiz();
  }
  saveQuizProgress();
}

async function submitAnswers() {
  const quiz = state.quiz;
  const btn = document.getElementById("btn-next");
  if (btn) { btn.disabled = true; }

  try {
    const res = await api("/api/responses", {
      method: "POST",
      body: {
        answers: quiz.answers,
        lang,
        durationSec: Math.round((Date.now() - quiz.startedAt) / 1000)
      }
    });
    state.lastResult = res;
    clearQuizProgress();
    toast(t("toast.submitted"), "success");
    show("results", true);
  } catch (e) {
    if (btn) btn.disabled = false;
    toast(errMsg(e.code), "error");
  }
}

const LEVEL_COLORS = {
  good: "var(--level-good)",
  fragile: "var(--level-fragile)",
  difficult: "var(--level-difficult)",
  distress: "var(--level-distress)"
};

function renderResults() {
  const elt = document.getElementById("view-results");
  const r = state.lastResult;
  if (!r) { show("home"); return; }

  // Écran de fin épuré : merci pour la participation, sans affichage du score.
  // (Le score reste calculé côté serveur pour l'analyse des administrateurs.)
  elt.innerHTML = `
    <div class="card results-card">
      <div class="check-anim" aria-hidden="true">✓</div>
      <span class="badge">${t("results.badge")}</span>
      <h1>${t("results.thanks")}</h1>
      <p class="lead">${t("results.thanksText")}</p>
      <div class="results-actions">
        <button class="btn primary" id="btn-restart">${t("results.restart")}</button>
        <button class="btn ghost" id="btn-home">${t("results.home")}</button>
      </div>
    </div>`;

  elt.querySelector("#btn-restart").addEventListener("click", () => {
    state.lastResult = null;
    startFresh();
  });
  elt.querySelector("#btn-home").addEventListener("click", () => {
    state.lastResult = null;
    show("home", true);
  });
}

let breathRunning = false;
let breathTimer = null;

function toggleBreathing() {
  const btn = document.getElementById("btn-breath");
  if (breathRunning) {
    breathRunning = false;
    if (breathTimer) clearTimeout(breathTimer);
    const stage = document.getElementById("breath-stage");
    if (stage) stage.className = "breath-stage";
    const label = document.getElementById("breath-label");
    if (label) label.textContent = t("results.breath.title");
    btn.textContent = t("results.breath.start");
    return;
  }
  breathRunning = true;
  btn.textContent = t("results.breath.stop");
  breathPhase = 0;
  breathCycle = 0;
  runBreathPhase();
}

let breathPhase = 0;
let breathCycle = 0;

function runBreathPhase() {
  const stage = document.getElementById("breath-stage");
  const label = document.getElementById("breath-label");
  if (!stage || !breathRunning) return;

  const PHASES = [
    { cls: "phase-in", label: t("results.breath.in"), ms: 4000 },
    { cls: "phase-hold", label: t("results.breath.hold"), ms: 4000 },
    { cls: "phase-out", label: t("results.breath.out"), ms: 6000 }
  ];

  const ph = PHASES[breathPhase];
  stage.className = "breath-stage " + ph.cls;
  label.textContent = ph.label;

  breathTimer = setTimeout(() => {
    breathPhase++;
    if (breathPhase >= PHASES.length) {
      breathPhase = 0;
      breathCycle++;
      if (breathCycle >= 2) {
        breathRunning = false;
        stage.className = "breath-stage";
        label.textContent = t("results.breath.done");
        const btn = document.getElementById("btn-breath");
        if (btn) btn.textContent = t("results.breath.start");
        return;
      }
    }
    runBreathPhase();
  }, ph.ms);
}

function renderLogin() {
  const elt = document.getElementById("view-login");

  elt.innerHTML = `
    <div class="card auth-card">
      <div style="text-align:center">
        <span class="badge">🔐 ${t("auth.loginTitle")}</span>
        <h1 style="margin-bottom:6px">${t("auth.loginTitle")}</h1>
        <p class="lead">${t("auth.adminNote")}</p>
      </div>
      <div class="form-msg error hidden" id="login-msg"></div>
      <form id="login-form">
        <div class="form-field">
          <label for="login-email">${t("auth.email")}</label>
          <input class="text-field" type="email" id="login-email" autocomplete="email" required>
        </div>
        <div class="form-field">
          <label for="login-pass">${t("auth.password")}</label>
          <input class="text-field" type="password" id="login-pass" autocomplete="current-password" required>
        </div>
        <button class="btn primary btn-lg" type="submit" style="width:100%">${t("auth.loginBtn")}</button>
      </form>
    </div>`;

  elt.querySelector("#login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = elt.querySelector("#login-msg");
    msg.classList.add("hidden");
    const btn = e.target.querySelector("button[type=submit]");
    btn.disabled = true;
    try {
      const email = elt.querySelector("#login-email").value;
      const password = elt.querySelector("#login-pass").value;
      await api("/api/auth/login", { method: "POST", body: { email, password } });
      await refreshAuth();
      toast(t("toast.loggedIn"), "success");
      show("admin", true);
    } catch (err) {
      msg.textContent = errMsg(err.code);
      msg.classList.remove("hidden");
      btn.disabled = false;
    }
  });
}

async function refreshAuth() {
  try {
    const me = await api("/api/auth/me");
    state.user = me.authenticated ? me : null;
  } catch {
    state.user = null;
  }
  updateNav();
}

async function logout() {
  try { await api("/api/auth/logout", { method: "POST" }); } catch { /* ignore */ }
  state.user = null;
  updateNav();
  toast(t("toast.loggedOut"));
  show("home", true);
}

function armedDelete(e, action) {
  const btn = e.currentTarget;
  if (btn.dataset.armed !== "1") {
    btn.dataset.armed = "1";
    btn.textContent = t("admin.confirm");
    btn.classList.add("danger");
    setTimeout(() => {
      btn.dataset.armed = "0";
      btn.textContent = t("admin.delete");
      btn.classList.remove("danger");
    }, 3000);
    return;
  }
  btn.dataset.armed = "0";
  action();
}

let adminLoaded = false;

async function renderAdmin() {
  const elt = document.getElementById("view-admin");
  if (!state.user || state.user.role !== "admin") {
    show("login", true);
    return;
  }

  elt.innerHTML = `
    <div class="card">
      <div class="admin-toolbar">
        <div>
          <span class="badge" style="margin-bottom:6px">${t("admin.badge")}</span>
          <h1>${t("admin.title")}</h1>
          <span class="survey-status" id="survey-status"></span>
        </div>
        <div class="spacer"></div>
        <button class="btn ghost btn-sm" id="btn-export">${t("admin.export")}</button>
        <button class="btn primary btn-sm" id="btn-refresh">${t("admin.refresh")}</button>
      </div>
      <div class="form-msg error hidden" id="admin-msg"></div>
      <div id="admin-content">
        <div class="skeleton h-32"></div>
        <div class="skeleton h-90"></div>
        <div class="skeleton"></div>
        <div class="skeleton"></div>
        <div class="skeleton h-90"></div>
      </div>
    </div>`;

  elt.querySelector("#btn-refresh").addEventListener("click", renderAdmin);
  elt.querySelector("#btn-export").addEventListener("click", exportCsv);

  // Statut de la période d'ouverture, visible pour l'équipe
  const st = QUIZ.surveyStatus();
  const statusEl = elt.querySelector("#survey-status");
  if (statusEl) {
    statusEl.className = "survey-status " + st;
    statusEl.textContent = st === "open"
      ? t("survey.adminOpen", { end: fmtSurveyDate(QUIZ.SURVEY.endDate) })
      : st === "upcoming"
        ? t("survey.adminUpcoming", { start: fmtSurveyDate(QUIZ.SURVEY.startDate) })
        : t("survey.adminClosed");
  }

  try {
    const [stats, responses] = await Promise.all([
      api("/api/admin/stats"),
      api("/api/admin/responses")
    ]);
    adminLoaded = true;
    renderAdminContent(elt, stats, responses);
  } catch (e) {
    console.error("[admin]", e);
    if (e.code === "unauthorized") {
      show("login", true);
      return;
    }
    elt.querySelector("#admin-msg").textContent = errMsg(e.code);
    elt.querySelector("#admin-msg").classList.remove("hidden");
  }
}

function levelCounts(levels) {
  const map = { good: 0, fragile: 0, difficult: 0, distress: 0 };
  levels.forEach((l) => { map[l.level] = l.c; });
  return map;
}

function renderAdminContent(elt, stats, responses) {
  const content = elt.querySelector("#admin-content");
  const counts = levelCounts(stats.levels);

  const levelChips = `<div class="level-chips">${Object.keys(counts)
    .map((k) => `<span class="level-chip chip-${k}">${t("levels." + k + ".name")} · ${counts[k]}</span>`)
    .join("")}</div>`;

  const maxCount = Math.max(1, ...Object.values(counts));
  const distChart = Object.keys(counts).map((k) => `
    <div class="chart-row">
      <span class="chart-label">${t("levels." + k + ".name")}</span>
      <div class="chart-track"><div class="chart-fill" style="width:${(counts[k] / maxCount) * 100}%; background:${LEVEL_COLORS[k]}"></div></div>
      <span class="chart-count">${counts[k]}</span>
    </div>`).join("");

  let dailyChart = `<div class="empty-state" style="padding:20px"><span class="es-icon">📅</span><p>${t("admin.noData")}</p></div>`;
  if (stats.daily.length) {
    const maxDay = Math.max(1, ...stats.daily.map((d) => d.c));
    dailyChart = `<div class="daily-chart">${stats.daily.map((d) => `
      <div class="day-col">
        <span class="chart-count" style="font-size:11px">${d.c}</span>
        <div class="day-bar" style="height:${(d.c / maxDay) * 100}%" title="${d.day}"></div>
        <span class="day-label">${d.day.slice(5)}</span>
      </div>`).join("")}</div>`;
  }

  const perQuestion = stats.byQuestion.map((q) => {
    const qq = QUESTIONS.find((x) => x.id === q.questionId);
    // Les questions à réponse libre n'ont pas d'options : traitées dans « freeTexts »
    if (!qq || !qq.options) return "";
    const entries = Object.entries(q.counts).filter(([, c]) => c > 0);
    if (!entries.length) return "";
    const maxQ = Math.max(1, ...entries.map(([, c]) => c));
    const bars = entries.map(([id, c]) => `
      <div class="chart-row">
        <span class="chart-label">${optLabel(qq, id)}</span>
        <div class="chart-track"><div class="chart-fill" style="width:${(c / maxQ) * 100}%"></div></div>
        <span class="chart-count">${c}</span>
      </div>`).join("");
    return `
      <div style="margin-bottom:18px">
        <p style="font-size:13.5px;font-weight:600;margin:0 0 10px">${qq.text[lang]}</p>
        <div class="chart">${bars}</div>
      </div>`;
  }).join("");

  const freeTexts = stats.freeTexts.length
    ? `<div class="free-text-list">${stats.freeTexts.map((f) => `<div class="free-text-item">“${escapeHtml(f)}”</div>`).join("")}</div>`
    : `<div class="empty-state"><span class="es-icon">💬</span><p>${t("admin.noData")}</p></div>`;

  const tableRows = responses.length ? responses.map((r) => {
    const color = LEVEL_COLORS[r.level] || "var(--primary)";
    const answersHtml = renderAnswersDetail(r);
    return `
      <tr>
        <td>${fmtDate(r.createdAt)}</td>
        <td><span class="score-pill" style="background:${color}">${r.score}</span></td>
        <td>${t("levels." + r.level + ".name")}</td>
        <td>${r.lang === "fr" ? "🇫🇷" : "🇬🇧"}</td>
        <td>${fmtDuration(r.durationSec)}</td>
        <td><em>${t("admin.anonymous")}</em></td>
        <td>
          <button class="btn ghost btn-sm" data-action="toggle" data-id="${r.id}">${t("admin.see")}</button>
          <button class="btn ghost btn-sm" data-action="delete" data-id="${r.id}">${t("admin.delete")}</button>
        </td>
      </tr>
      <tr class="resp-detail hidden" data-detail="${r.id}"><td colspan="7">${answersHtml}</td></tr>`;
  }).join("") : `<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:24px">${t("admin.noData")}</td></tr>`;

  content.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">${t("admin.total")}</div>
        <div class="stat-value"><span class="stat-num" data-target="${stats.total}">0</span></div>
        <div class="stat-sub">${levelChips}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${t("admin.avg")}</div>
        <div class="stat-value"><span class="stat-num" data-target="${stats.avgScore ?? 0}">0</span> <span style="font-size:15px;color:var(--muted)">${t("admin.avgSub")}</span></div>
        <div class="stat-sub">${stats.total ? t("admin.basedOn", { n: stats.total }) + (stats.total > 1 ? "s" : "") : ""}</div>
      </div>
    </div>

    <div class="section-title">${t("admin.daily")}</div>
    ${dailyChart}

    <div class="section-title" style="margin-top:22px">${t("admin.distribution")}</div>
    <div class="chart">${distChart}</div>

    <div class="section-title" style="margin-top:26px">${t("admin.perQuestion")}</div>
    ${perQuestion || `<p class="lead" style="font-size:13.5px">${t("admin.noData")}</p>`}

    <div class="section-title" style="margin-top:26px">${t("admin.freeTexts")}</div>
    ${freeTexts}

    <div class="section-title" style="margin-top:26px">${t("admin.recent")}</div>
    <div class="table-wrap">
      <table class="resp-table">
        <thead><tr>
          <th>${t("admin.th.date")}</th><th>${t("admin.th.score")}</th><th>${t("admin.th.level")}</th><th>${t("admin.th.lang")}</th><th>${t("admin.th.duration")}</th><th>${t("admin.th.participant")}</th><th></th>
        </tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>`;

  content.querySelectorAll(".stat-num").forEach((el) => {
    animateCount(el, Number(el.dataset.target) || 0);
  });

  content.querySelectorAll("[data-action='toggle']").forEach((b) => {
    b.addEventListener("click", () => {
      const row = content.querySelector(`[data-detail="${b.dataset.id}"]`);
      const hidden = row.classList.toggle("hidden");
      b.textContent = hidden ? t("admin.see") : t("admin.hide");
    });
  });

  content.querySelectorAll("[data-action='delete']").forEach((b) => {
    b.addEventListener("click", (e) => armedDelete(e, async () => {
      await api("/api/admin/responses/" + b.dataset.id, { method: "DELETE" });
      toast(t("toast.deleted"));
      renderAdmin();
    }));
  });
}

function renderAnswersDetail(r) {
  const rows = QUESTIONS.map((q) => {
    const v = r.answers[q.id];
    let label = "—";
    if (v !== undefined && v !== null && v !== "") {
      if (q.type === "text") label = escapeHtml(String(v));
      else if (Array.isArray(v)) label = v.map((x) => optLabel(q, x)).join(", ");
      else label = optLabel(q, v);
    }
    return `<div class="ad-row"><span class="ad-q">${escapeHtml(q.text[r.lang] || q.text.fr)}</span><span class="ad-a">${label}</span></div>`;
  }).join("");
  return `<div class="answers-detail">${rows}</div>`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

async function exportCsv() {
  try {
    const res = await fetch("/api/admin/export.csv", {
      credentials: "same-origin",
      headers: { "X-Requested-With": "fetch" }
    });
    if (!res.ok) throw new Error("export_failed");
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "barometre-reponses.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
    toast(t("toast.exported"), "success");
  } catch {
    toast(errMsg("generic"), "error");
  }
}

document.addEventListener("keydown", (e) => {
  if (state.view !== "quiz" || state.quiz.mode !== "question") return;
  if (e.target.matches("textarea, input")) {
    if (e.key === "Escape") e.target.blur();
    return;
  }
  if (e.key === "ArrowRight") { e.preventDefault(); document.getElementById("btn-next").click(); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); document.getElementById("btn-prev").click(); }
  else if (/^[1-9]$/.test(e.key)) {
    const q = QUESTIONS[state.quiz.index];
    if (q.type === "text") return;
    const opts = document.querySelectorAll("#q-options .option");
    const idx = parseInt(e.key, 10) - 1;
    if (idx < opts.length) opts[idx].click();
  }
});

async function init() {
  setLang(lang);
  setTheme(theme);

  document.getElementById("btn-lang").addEventListener("click", () => setLang(lang === "fr" ? "en" : "fr"));
  document.getElementById("btn-theme").addEventListener("click", () => setTheme(theme === "dark" ? "light" : "dark"));
  document.getElementById("btn-home").addEventListener("click", () => show("home", true));
  document.getElementById("nav-login").addEventListener("click", () => show("login", true));
  document.getElementById("nav-logout").addEventListener("click", logout);
  document.querySelectorAll(".nav-link[data-view]").forEach((b) => {
    b.addEventListener("click", () => show(b.dataset.view, true));
  });

  await refreshAuth();
  show("home");
}

init();

window.__barometre = {
  questions: QUESTIONS,
  state: state,
  startFresh: startFresh,
  goNext: goNext,
  show: show
};
