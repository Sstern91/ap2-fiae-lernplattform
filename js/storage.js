/* ==========================================================================
   AP2 FIAE Lernplattform – Spaced Repetition (Leitner), Merge & Persistence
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

  function nowISO() {
    return new Date().toISOString();
  }

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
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
      updatedAt: nowISO(),
      cards: {},       // cardId -> { box: 0..5, nextDue, reviews, lapses, flagged, updatedAt }
      quizHistory: [], // [{ id, date, mode, topic, topicLabel, score, total, percent, grade, gradeLabel }]
      matchingDone: {}, // setId -> { bestMistakes, completions }
      drillsDone: {}    // drillId -> { solved, attempts }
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
    state.updatedAt = nowISO();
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
      box: 0,
      nextDue: todayISO(),
      reviews: 0,
      lapses: 0,
      flagged: false,
      updatedAt: null
    };
  }

  function isCardDue(state, cardId) {
    const p = getCardProgress(state, cardId);
    if (p.box === 0) return true;
    return p.nextDue <= todayISO();
  }

  function reviewCard(state, cardId, rating) {
    const p = Object.assign({}, getCardProgress(state, cardId));
    p.reviews += 1;
    p.updatedAt = nowISO();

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
    p.updatedAt = nowISO();
    state.cards[cardId] = p;
    save(state);
    return p.flagged;
  }

  function recordQuiz(state, entry) {
    const withId = Object.assign(
      { id: `${entry.date}_${Date.now()}_${entry.score}_${entry.total}` },
      entry
    );
    state.quizHistory.unshift(withId);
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

  // Conflict-free merge between local device state and remote/imported state
  function mergeStates(local, remote) {
    const a = Object.assign(defaultState(), local || {});
    const b = Object.assign(defaultState(), remote || {});
    const merged = defaultState();

    // Keep local UI theme preference per device
    merged.theme = a.theme || "light";
    merged.xp = Math.max(a.xp || 0, b.xp || 0);

    // Streak & lastStudyDate: take most recent study date
    const dA = a.lastStudyDate || "";
    const dB = b.lastStudyDate || "";
    if (dA === dB) {
      merged.lastStudyDate = dA || null;
      merged.streak = Math.max(a.streak || 0, b.streak || 0);
    } else if (dA > dB) {
      merged.lastStudyDate = dA;
      merged.streak = Math.max(a.streak || 0, 1);
    } else {
      merged.lastStudyDate = dB;
      merged.streak = Math.max(b.streak || 0, 1);
    }

    // Cards: pick record with more reviews, tie-break by newer updatedAt
    const allCardIds = new Set([...Object.keys(a.cards || {}), ...Object.keys(b.cards || {})]);
    allCardIds.forEach((id) => {
      const ca = a.cards[id];
      const cb = b.cards[id];
      if (!ca) { merged.cards[id] = Object.assign({}, cb); return; }
      if (!cb) { merged.cards[id] = Object.assign({}, ca); return; }

      const revA = ca.reviews || 0;
      const revB = cb.reviews || 0;
      const tA = ca.updatedAt || "";
      const tB = cb.updatedAt || "";

      if (revB > revA || (revB === revA && tB > tA)) {
        merged.cards[id] = Object.assign({}, cb);
      } else {
        merged.cards[id] = Object.assign({}, ca);
      }
      // Keep newer flag status if timestamps exist
      if (tB > tA) merged.cards[id].flagged = Boolean(cb.flagged);
      else if (tA > tB) merged.cards[id].flagged = Boolean(ca.flagged);
    });

    // Quiz history: deduplicate & keep latest 30
    const qMap = new Map();
    const addQuiz = (q) => {
      if (!q) return;
      const key = q.id || `${q.date}_${q.mode}_${q.topic}_${q.score}_${q.total}`;
      if (!qMap.has(key)) qMap.set(key, q);
    };
    (a.quizHistory || []).forEach(addQuiz);
    (b.quizHistory || []).forEach(addQuiz);
    merged.quizHistory = Array.from(qMap.values())
      .sort((x, y) => String(y.date || "").localeCompare(String(x.date || "")))
      .slice(0, 30);

    // Matching sets
    const allMatch = new Set([...Object.keys(a.matchingDone || {}), ...Object.keys(b.matchingDone || {})]);
    allMatch.forEach((id) => {
      const ma = a.matchingDone[id];
      const mb = b.matchingDone[id];
      if (!ma) { merged.matchingDone[id] = Object.assign({}, mb); return; }
      if (!mb) { merged.matchingDone[id] = Object.assign({}, ma); return; }
      merged.matchingDone[id] = {
        bestMistakes: Math.min(
          ma.bestMistakes == null ? Infinity : ma.bestMistakes,
          mb.bestMistakes == null ? Infinity : mb.bestMistakes
        ),
        completions: Math.max(ma.completions || 0, mb.completions || 0)
      };
    });

    // Drills
    const allDrills = new Set([...Object.keys(a.drillsDone || {}), ...Object.keys(b.drillsDone || {})]);
    allDrills.forEach((id) => {
      const da = a.drillsDone[id];
      const db = b.drillsDone[id];
      if (!da) { merged.drillsDone[id] = Object.assign({}, db); return; }
      if (!db) { merged.drillsDone[id] = Object.assign({}, da); return; }
      merged.drillsDone[id] = {
        solved: Boolean(da.solved || db.solved),
        attempts: Math.max(da.attempts || 0, db.attempts || 0)
      };
    });

    merged.updatedAt = nowISO();
    return merged;
  }

  // Strip local-only fields before exporting/syncing
  function stripForSync(state) {
    return {
      xp: state.xp || 0,
      streak: state.streak || 0,
      lastStudyDate: state.lastStudyDate || null,
      updatedAt: state.updatedAt || nowISO(),
      cards: state.cards || {},
      quizHistory: state.quizHistory || [],
      matchingDone: state.matchingDone || {},
      drillsDone: state.drillsDone || {}
    };
  }

  // UTF-8 safe URL-safe Base64 encoding for Sync-Links (works offline & across devices)
  function encodeSyncCode(state) {
    const json = JSON.stringify(stripForSync(state));
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeSyncCode(rawInput) {
    let str = String(rawInput || "").trim();
    const hashIdx = str.indexOf("#sync=");
    if (hashIdx >= 0) str = str.slice(hashIdx + 6);
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== "object" || !parsed.cards) {
      throw new Error("Ungültiger Sync-Code");
    }
    return parsed;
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
    const blob = new Blob([JSON.stringify(stripForSync(state), null, 2)], { type: "application/json" });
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
    mergeStates,
    stripForSync,
    encodeSyncCode,
    decodeSyncCode,
    ihkGrade,
    exportJSON,
    todayISO
  };
})();
