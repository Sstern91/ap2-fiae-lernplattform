/* ==========================================================================
   AP2 FIAE Lernplattform – Spaced Repetition (Leitner) & Persistence Engine
   ========================================================================== */

window.AP2Storage = (function () {
  const STORAGE_KEY = "ap2_fiae_trainer_state_v1";

  // Leitner intervals in days: Box 1..5
  const BOX_INTERVAL_DAYS = {
    1: 0,   // Sofort / Heute
    2: 1,   // 1 Tag
    3: 3,   // 3 Tage
    4: 7,   // 7 Tage
    5: 14   // 14 Tage (Gemeistert)
  };

  function todayISO() {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }

  function addDaysISO(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      theme: "light",
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      cards: {},       // cardId -> { box: 1..5, nextDue: 'YYYY-MM-DD', reviews: n, lapses: n, flagged: bool }
      quizHistory: [], // [{ date, mode, topic, score, total, percent, grade }]
      matchingDone: {}, // setId -> { bestMistakes, completions }
      drillsDone: {}    // drillId -> { solved: bool, attempts: n }
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      console.warn("Konnte Lernstand nicht laden, starte neu:", e);
      return defaultState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Speichern fehlgeschlagen:", e);
    }
  }

  function touchActivity(state, xpGain) {
    const today = todayISO();
    if (state.lastStudyDate !== today) {
      if (state.lastStudyDate) {
        const last = new Date(state.lastStudyDate);
        const now = new Date(today);
        const diffDays = Math.round((now - last) / 86400000);
        state.streak = diffDays === 1 ? state.streak + 1 : 1;
      } else {
        state.streak = 1;
      }
      state.lastStudyDate = today;
    }
    state.xp = (state.xp || 0) + (xpGain || 0);
  }

  function getCardProgress(state, cardId) {
    return state.cards[cardId] || {
      box: 0, // 0 = Neu (noch nie gesehen)
      nextDue: todayISO(),
      reviews: 0,
      lapses: 0,
      flagged: false
    };
  }

  function isCardDue(state, cardId) {
    const p = getCardProgress(state, cardId);
    if (p.box === 0) return true;
    return p.nextDue <= todayISO();
  }

  // rating: 'again' | 'hard' | 'good' | 'easy'
  function reviewCard(state, cardId, rating) {
    const p = Object.assign({}, getCardProgress(state, cardId));
    p.reviews += 1;

    if (rating === "again") {
      p.box = 1;
      p.lapses += 1;
      p.nextDue = todayISO();
      touchActivity(state, 2);
    } else if (rating === "hard") {
      p.box = Math.max(1, p.box === 0 ? 1 : p.box);
      p.nextDue = addDaysISO(1);
      touchActivity(state, 5);
    } else if (rating === "good") {
      p.box = Math.min(5, (p.box === 0 ? 1 : p.box) + 1);
      p.nextDue = addDaysISO(BOX_INTERVAL_DAYS[p.box]);
      touchActivity(state, 10);
    } else if (rating === "easy") {
      p.box = Math.min(5, (p.box === 0 ? 2 : p.box) + 2);
      p.nextDue = addDaysISO(BOX_INTERVAL_DAYS[p.box]);
      touchActivity(state, 15);
    }

    state.cards[cardId] = p;
    save(state);
    return p;
  }

  function toggleFlag(state, cardId) {
    const p = Object.assign({}, getCardProgress(state, cardId));
    p.flagged = !p.flagged;
    state.cards[cardId] = p;
    save(state);
    return p.flagged;
  }

  function recordQuiz(state, entry) {
    state.quizHistory.unshift(entry);
    if (state.quizHistory.length > 30) state.quizHistory.length = 30;
    touchActivity(state, Math.round(entry.score * 12));
    save(state);
  }

  function recordMatching(state, setId, mistakes) {
    const cur = state.matchingDone[setId] || { bestMistakes: Infinity, completions: 0 };
    cur.completions += 1;
    cur.bestMistakes = Math.min(cur.bestMistakes, mistakes);
    state.matchingDone[setId] = cur;
    touchActivity(state, mistakes === 0 ? 30 : 18);
    save(state);
  }

  function recordDrill(state, drillId, solved) {
    const cur = state.drillsDone[drillId] || { solved: false, attempts: 0 };
    cur.attempts += 1;
    if (solved) cur.solved = true;
    state.drillsDone[drillId] = cur;
    touchActivity(state, solved ? 20 : 4);
    save(state);
  }

  function ihkGrade(percent) {
    if (percent >= 92) return { grade: 1, label: "Sehr gut" };
    if (percent >= 81) return { grade: 2, label: "Gut" };
    if (percent >= 67) return { grade: 3, label: "Befriedigend" };
    if (percent >= 50) return { grade: 4, label: "Ausreichend" };
    if (percent >= 30) return { grade: 5, label: "Mangelhaft" };
    return { grade: 6, label: "Ungenügend" };
  }

  function exportJSON(state) {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ap2_fiae_lernstand_${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return {
    load,
    save,
    defaultState,
    getCardProgress,
    isCardDue,
    reviewCard,
    toggleFlag,
    recordQuiz,
    recordMatching,
    recordDrill,
    ihkGrade,
    exportJSON,
    todayISO
  };
})();
