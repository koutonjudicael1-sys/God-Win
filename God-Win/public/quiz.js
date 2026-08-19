(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.QUIZ = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const FREQ = [
    { id: "jamais", fr: "Jamais", en: "Never" },
    { id: "rarement", fr: "Rarement", en: "Rarely" },
    { id: "parfois", fr: "Parfois", en: "Sometimes" },
    { id: "souvent", fr: "Souvent", en: "Often" },
    { id: "tres-souvent", fr: "Très souvent", en: "Very often" }
  ];

  const AUTRE = { id: "autre", fr: "Autre", en: "Other" };

  const SURVEY = {
    startDate: "2026-08-20",
    endDate: "2026-09-10"
  };

  function surveyStatus(now) {
    now = now || new Date();
    const start = new Date(SURVEY.startDate + "T00:00:00");
    const end = new Date(SURVEY.endDate + "T23:59:59");
    if (now < start) return "upcoming";
    if (now > end) return "closed";
    return "open";
  }

  const QUESTIONS = [
    {
      etape: 1, id: "age",
      text: { fr: "Dans quelle tranche d'âge êtes-vous ?", en: "What is your age range?" },
      type: "single",
      options: [
        { id: "lt18", fr: "Moins de 18 ans", en: "Under 18" },
        { id: "18-20", fr: "18–20 ans", en: "18–20" },
        { id: "21-23", fr: "21–23 ans", en: "21–23" },
        { id: "24-26", fr: "24–26 ans", en: "24–26" },
        { id: "gt26", fr: "Plus de 26 ans", en: "Over 26" }
      ]
    },
    {
      etape: 1, id: "niveau",
      text: { fr: "À quel niveau d'études êtes-vous ?", en: "What is your level of study?" },
      type: "single",
      options: [
        { id: "l1", fr: "Licence 1", en: "Bachelor 1" },
        { id: "l2", fr: "Licence 2", en: "Bachelor 2" },
        { id: "l3", fr: "Licence 3", en: "Bachelor 3" },
        { id: "master", fr: "Master", en: "Master's" },
        { id: "doctorat", fr: "Doctorat", en: "Doctorate" },
        AUTRE
      ]
    },
    {
      etape: 1, id: "bienetre",
      text: { fr: "Comment évaluez-vous votre bien-être général actuellement ?", en: "How would you rate your current overall well-being?" },
      type: "single",
      options: [
        { id: "tres-bon", fr: "Très bon", en: "Very good" },
        { id: "bon", fr: "Bon", en: "Good" },
        { id: "moyen", fr: "Moyen", en: "Average" },
        { id: "mauvais", fr: "Mauvais", en: "Poor" },
        { id: "tres-mauvais", fr: "Très mauvais", en: "Very poor" }
      ]
    },
    {
      etape: 2, id: "stress",
      text: { fr: "Au cours des dernières semaines, à quelle fréquence vous êtes-vous senti(e) stressé(e) par vos études ou votre situation personnelle ?", en: "In recent weeks, how often have you felt stressed by your studies or personal situation?" },
      type: "single",
      options: FREQ
    },
    {
      etape: 2, id: "concentration",
      text: { fr: "À quelle fréquence avez-vous eu des difficultés à vous concentrer sur vos études ?", en: "How often have you had difficulty concentrating on your studies?" },
      type: "single",
      options: FREQ
    },
    {
      etape: 2, id: "depasse",
      text: { fr: "À quelle fréquence avez-vous eu l'impression d'être dépassé(e) par vos responsabilités ou vos études ?", en: "How often have you felt overwhelmed by your responsibilities or studies?" },
      type: "single",
      options: FREQ
    },
    {
      etape: 2, id: "sommeil",
      text: { fr: "Votre sommeil est-il actuellement perturbé par vos études ou vos préoccupations ?", en: "Is your sleep currently disturbed by your studies or worries?" },
      type: "single",
      options: FREQ
    },
    {
      etape: 2, id: "sources_stress",
      text: { fr: "Parmi ces éléments, lesquels sont pour vous les principales sources de stress ?", en: "Which of the following are your main sources of stress?" },
      note: { fr: "Plusieurs réponses possibles", en: "Several answers possible" },
      type: "multiple",
      options: [
        { id: "charge", fr: "Charge de travail / études", en: "Workload / studies" },
        { id: "examens", fr: "Examens et résultats scolaires", en: "Exams and academic results" },
        { id: "finances", fr: "Difficultés financières", en: "Financial difficulties" },
        { id: "famille", fr: "Relations familiales", en: "Family relationships" },
        { id: "pairs", fr: "Relations avec les autres étudiants", en: "Relationships with other students" },
        { id: "avenir", fr: "Incertitude concernant l'avenir professionnel", en: "Uncertainty about my professional future" },
        { id: "sommeil-source", fr: "Manque de sommeil", en: "Lack of sleep" },
        { id: "vie", fr: "Vie personnelle", en: "Personal life" },
        AUTRE
      ]
    },
    {
      etape: 2, id: "soutien",
      text: { fr: "Lorsque vous traversez une période difficile, avez-vous quelqu'un à qui parler ?", en: "When you are going through a difficult time, do you have someone to talk to?" },
      type: "single",
      options: [
        { id: "oui-facile", fr: "Oui, facilement", en: "Yes, easily" },
        { id: "oui-difficile", fr: "Oui, mais difficilement", en: "Yes, but with difficulty" },
        { id: "non", fr: "Non", en: "No" },
        { id: "seul", fr: "Je préfère gérer seul(e)", en: "I prefer to handle it alone" }
      ]
    },
    {
      etape: 2, id: "acces_ressources",
      text: { fr: "Selon vous, les étudiants ont-ils suffisamment accès à des ressources ou à un accompagnement en matière de santé mentale ?", en: "In your opinion, do students have sufficient access to mental health resources or support?" },
      type: "single",
      options: [
        { id: "oui", fr: "Oui", en: "Yes" },
        { id: "partiellement", fr: "Partiellement", en: "Partially" },
        { id: "non", fr: "Non", en: "No" },
        { id: "ne-sais-pas", fr: "Je ne sais pas", en: "I don't know" }
      ]
    },
    {
      etape: 2, id: "aide_utile",
      text: { fr: "Quel type d'aide serait le plus utile aux étudiants selon vous ?", en: "Which type of support would be most useful to students in your opinion?" },
      type: "single",
      options: [
        { id: "ecoute", fr: "Service d'écoute ou de soutien psychologique", en: "Listening or psychological support service" },
        { id: "ateliers", fr: "Ateliers de gestion du stress", en: "Stress management workshops" },
        { id: "sensibilisation", fr: "Sensibilisation sur la santé mentale", en: "Mental health awareness" },
        { id: "organisation", fr: "Conseils sur l'organisation des études", en: "Study organisation advice" },
        { id: "parole", fr: "Espaces de parole entre étudiants", en: "Peer discussion groups" },
        AUTRE
      ]
    },
    {
      etape: 2, id: "mesure",
      text: { fr: "Selon vous, quelle serait la mesure la plus importante à mettre en place pour améliorer le bien-être des étudiants ?", en: "In your opinion, what would be the most important measure to improve student well-being?" },
      type: "text",
      placeholder: { fr: "Écrivez librement votre réponse… (réponse facultative)", en: "Write your answer freely… (optional)" }
    }
  ];

  const FREQ_POINTS = { jamais: 0, rarement: 1, parfois: 2, souvent: 3, "tres-souvent": 4 };
  const BIENETRE_POINTS = { "tres-bon": 5, bon: 4, moyen: 3, mauvais: 2, "tres-mauvais": 1 };

  function computeScore(answers) {
    const bienetre = BIENETRE_POINTS[answers.bienetre] || 1;
    const stress = FREQ_POINTS[answers.stress];
    const concentration = FREQ_POINTS[answers.concentration];
    const depasse = FREQ_POINTS[answers.depasse];
    const sommeil = FREQ_POINTS[answers.sommeil];

    if (stress === undefined || concentration === undefined || depasse === undefined || sommeil === undefined) {
      return null;
    }

    let score = Math.round(
      bienetre * 4 +
      (4 - stress) * 5 +
      (4 - concentration) * 5 +
      (4 - depasse) * 5 +
      (4 - sommeil) * 5
    );
    score = Math.max(4, Math.min(100, score));

    let level;
    if (score >= 80) level = "good";
    else if (score >= 60) level = "fragile";
    else if (score >= 40) level = "difficult";
    else level = "distress";

    return { score, level };
  }

  const LEVELS = { good: "good", fragile: "fragile", difficult: "difficult", distress: "distress" };

  function normalizeOther(value) {
    const t = value.slice("autre".length).replace(/^\s*:\s*/, "").trim().slice(0, 200);
    return t ? "autre : " + t : "autre";
  }

  function validateAnswers(answers) {
    if (!answers || typeof answers !== "object" || Array.isArray(answers)) return null;

    const valid = {};
    for (const q of QUESTIONS) {
      const v = answers[q.id];
      if (v === undefined || v === null || v === "") continue; // question facultative (mesure)

      if (q.type === "text") {
        if (typeof v !== "string") return null;
        const t = v.trim().slice(0, 500);
        if (t) valid[q.id] = t;
        continue;
      }

      if (q.type === "multiple") {
        if (!Array.isArray(v) || v.length === 0 || v.length > q.options.length) return null;
        const ids = new Set(q.options.map((o) => o.id));
        const result = [];
        for (const item of v) {
          if (typeof item !== "string") return null;
          if (item === "autre" || item.indexOf("autre") === 0) {
            result.push(normalizeOther(item));
          } else if (ids.has(item)) {
            result.push(item);
          } else {
            return null;
          }
        }
        // dédoublonne (protection contre les doublons envoyés par un client modifié)
        valid[q.id] = result.filter((item, i) => result.indexOf(item) === i);
        continue;
      }

      // single
      if (typeof v !== "string" || v.length === 0) return null;
      const ids = new Set(q.options.map((o) => o.id));
      if (v === "autre" || v.indexOf("autre") === 0) {
        valid[q.id] = normalizeOther(v);
      } else if (ids.has(v)) {
        valid[q.id] = v;
      } else {
        return null;
      }
    }
    return valid;
  }

  return { QUESTIONS, computeScore, validateAnswers, LEVELS, SURVEY, surveyStatus };
});
