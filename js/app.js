/* ==========================================================================
   AP2 FIAE Lernplattform – Interaktiver SPA Controller
   ========================================================================== */

(function () {
  "use strict";

  const Storage = window.AP2Storage;
  const Sync = window.AP2Sync;
  const TOPICS = window.AP2_TOPICS || [];
  const FLASHCARDS = window.AP2_FLASHCARDS || [];
  const QUIZZES = window.AP2_QUIZZES || [];
  const MATCHING = window.AP2_MATCHING || [];
  const DRILLS = window.AP2_DRILLS || [];
  const CHEATSHEETS = window.AP2_CHEATSHEETS || [];

  const topicMap = {};
  TOPICS.forEach((t) => (topicMap[t.id] = t));

  // Persistent user state
  let state = Storage.load();

  // Ephemeral UI state
  let currentView = "dashboard";
  let selectedTopic = "all";

  // Flashcard session state
  let fcFilter = "due"; // 'due' | 'all' | 'high' | 'traps' | 'flagged'
  let fcQueue = [];
  let fcIndex = 0;
  let fcFlipped = false;
  let fcShowHint = false;
  let fcSessionDone = 0;

  // Quiz state
  let quizActive = null; // { mode, questions, index, answers, timerId, secondsLeft, checkedCurrent, finished }

  // Matching state
  let matchActive = null; // { set, leftOrder, rightOrder, selectedLeft, selectedRight, matchedIds, mistakes }

  // Drills state
  let drillIndex = 0;
  let drillShowHint = false;
  let drillChecked = null; // { solved, details }

  // Cheatsheet search
  let csQuery = "";

  // DOM refs
  const $content = document.getElementById("app-content");
  const $pageTitle = document.getElementById("page-title");
  const $topicFilter = document.getElementById("global-topic-filter");
  const $badgeDue = document.getElementById("badge-due");
  const $sidebarStreak = document.getElementById("sidebar-streak");
  const $sidebarXp = document.getElementById("sidebar-xp");
  const $btnTheme = document.getElementById("btn-theme");
  const $sidebar = document.getElementById("sidebar");
  const $sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const $btnSyncPill = document.getElementById("btn-sync-pill");
  const $topbarSyncDot = document.getElementById("topbar-sync-dot");
  const $topbarSyncLabel = document.getElementById("topbar-sync-label");
  const $sidebarSyncDot = document.getElementById("sidebar-sync-dot");
  const $toastContainer = document.getElementById("toast-container");

  // =========================================================================
  // Helpers
  // =========================================================================
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function toast(msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    $toastContainer.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  function filterByTopic(items) {
    if (selectedTopic === "all") return items;
    return items.filter((item) => item.topic === selectedTopic || item.topic === "all");
  }

  function countDueCards(topicId) {
    const list = topicId && topicId !== "all"
      ? FLASHCARDS.filter((c) => c.topic === topicId)
      : FLASHCARDS;
    return list.filter((c) => Storage.isCardDue(state, c.id)).length;
  }

  function countMasteredCards(topicId) {
    const list = topicId && topicId !== "all"
      ? FLASHCARDS.filter((c) => c.topic === topicId)
      : FLASHCARDS;
    return list.filter((c) => Storage.getCardProgress(state, c.id).box >= 4).length;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $btnTheme.textContent = theme === "dark" ? "☀️" : "🌙";
    state.theme = theme;
    Storage.save(state);
  }

  function applyMergedState(merged) {
    state = merged;
    Storage.save(state);
    updateChrome();
    if (["dashboard", "sync"].includes(currentView)) {
      render();
    }
  }

  function triggerAutoSync() {
    if (Sync && Sync.isConnected()) {
      Sync.scheduleAutoSync(() => state, applyMergedState);
    }
  }

  function formatSyncTime(iso) {
    if (!iso) return "Noch nie";
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }) + " Uhr";
    } catch (e) {
      return iso;
    }
  }

  function updateSyncUI() {
    if (!Sync) return;
    const s = Sync.getStatus();
    const labels = {
      disconnected: "Sync aus",
      syncing: "Sync...",
      synced: "Synchronisiert",
      offline: "Offline",
      error: "Sync-Fehler"
    };
    $btnSyncPill.className = `sync-pill ${s.status}`;
    $topbarSyncDot.className = `sync-dot ${s.status}`;
    $sidebarSyncDot.className = `sync-dot ${s.status}`;
    $topbarSyncLabel.textContent = labels[s.status] || "Sync";
  }

  function updateChrome() {
    const due = countDueCards("all");
    $badgeDue.textContent = due;
    $badgeDue.style.display = due > 0 ? "inline-block" : "none";
    $sidebarStreak.textContent = `${state.streak || 0} Tage 🔥`;
    $sidebarXp.textContent = `${state.xp || 0} XP`;
    updateSyncUI();

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === currentView);
    });
  }

  function clearQuizTimer() {
    if (quizActive && quizActive.timerId) {
      clearInterval(quizActive.timerId);
      quizActive.timerId = null;
    }
  }

  function switchView(view, opts) {
    if (currentView === "quiz" && view !== "quiz") {
      clearQuizTimer();
    }
    currentView = view;
    $sidebar.classList.remove("open");
    if ($sidebarBackdrop) $sidebarBackdrop.classList.remove("open");

    const titles = {
      dashboard: "Dashboard & Lernfortschritt",
      flashcards: "Lernkarten-Studio (Leitner-System)",
      quiz: "IHK-Quiz & Prüfungssimulator",
      matching: "Zuordnungs-Trainer",
      drills: "SQL-, Code- & Rechen-Drills",
      cheatsheets: "Nachschlagewerk, Formeln & IHK-Fallen",
      sync: "Geräte-Sync (Handy & PC)"
    };
    $pageTitle.textContent = titles[view] || "AP2 FIAE Trainer";

    if (view === "flashcards") {
      if (opts && opts.filter) fcFilter = opts.filter;
      buildFlashcardQueue();
    }
    if (view === "quiz" && opts && opts.autostart) {
      startQuiz(opts.mode || "exam", opts.count || 15);
      return;
    }
    if (view === "drills") {
      drillIndex = 0;
      drillShowHint = false;
      drillChecked = null;
    }

    updateChrome();
    render();
  }

  // =========================================================================
  // View 1: Dashboard
  // =========================================================================
  function renderDashboard() {
    const totalCards = FLASHCARDS.length;
    const dueTotal = countDueCards("all");
    const masteredTotal = countMasteredCards("all");
    const masteryPct = totalCards ? Math.round((masteredTotal / totalCards) * 100) : 0;

    const solvedDrills = Object.values(state.drillsDone).filter((d) => d.solved).length;
    const doneMatching = Object.keys(state.matchingDone).length;
    const lastQuiz = state.quizHistory[0];

    // Leitner distribution
    const boxes = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    FLASHCARDS.forEach((c) => {
      const b = Storage.getCardProgress(state, c.id).box;
      boxes[b] = (boxes[b] || 0) + 1;
    });

    const topicCardsHtml = TOPICS.map((t) => {
      const tCards = FLASHCARDS.filter((c) => c.topic === t.id);
      const tMastered = countMasteredCards(t.id);
      const tDue = countDueCards(t.id);
      const pct = tCards.length ? Math.round((tMastered / tCards.length) * 100) : 0;
      const badgeCls = t.priority === "high" ? "badge-danger" : "badge-warning";

      return `
        <div class="card topic-card">
          <div class="topic-head">
            <div>
              <h4 class="topic-title">${escHtml(t.title)}</h4>
              <div class="topic-meta">${escHtml(t.source)}</div>
            </div>
            <span class="badge ${badgeCls}">${escHtml(t.priorityLabel)}</span>
          </div>
          <p style="margin:0; font-size:0.86rem; color:var(--text-muted);">${escHtml(t.description)}</p>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:5px;">
              <span>${tMastered} / ${tCards.length} gemeistert (${pct}%)</span>
              <span style="color:var(--primary); font-weight:600;">${tDue} fällig</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${pct >= 80 ? "success" : ""}" style="width:${pct}%"></div>
            </div>
          </div>
          <div class="topic-footer">
            <button class="btn btn-primary btn-sm" data-launch-fc="${t.id}">🃏 Karten (${tDue})</button>
            <button class="btn btn-secondary btn-sm" data-launch-quiz="${t.id}">🎯 Quiz</button>
          </div>
        </div>
      `;
    }).join("");

    const historyHtml = state.quizHistory.length
      ? `
        <div class="section-header">
          <h3>Letzte Quiz- &amp; Prüfungsergebnisse</h3>
        </div>
        <div class="card" style="overflow-x:auto;">
          <table class="ref-table">
            <thead><tr><th>Datum</th><th>Modus</th><th>Thema</th><th>Punkte</th><th>IHK-Note</th></tr></thead>
            <tbody>
              ${state.quizHistory.slice(0, 6).map((h) => `
                <tr>
                  <td>${escHtml(h.date)}</td>
                  <td>${h.mode === "exam" ? "⏱️ Prüfungssimulation" : "🎯 Übungsmodus"}</td>
                  <td>${escHtml(h.topicLabel)}</td>
                  <td><strong>${h.score} / ${h.total}</strong> (${h.percent}%)</td>
                  <td><span class="badge ${h.grade <= 4 ? "badge-success" : "badge-danger"}">Note ${h.grade} (${escHtml(h.gradeLabel)})</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `
      : "";

    $content.innerHTML = `
      <div class="hero-card">
        <div>
          <h2>Bereit für deine AP2-Vorbereitung?</h2>
          <p>Alle ${totalCards} Lernkarten, ${QUIZZES.length} IHK-Fragen, ${MATCHING.length} Zuordnungs-Sets und ${DRILLS.length} aktive SQL-/Code-/Rechen-Drills basieren direkt auf deinen geprüften Lernzetteln.</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-hero-light" id="hero-start-due">🃏 Fällige Karten (${dueTotal})</button>
          <button class="btn btn-hero-outline" id="hero-start-exam">⏱️ Prüfung simulieren</button>
        </div>
      </div>

      <div class="grid-4">
        <div class="card stat-card">
          <span class="stat-label">Heute fällig</span>
          <span class="stat-value" style="color:var(--primary)">${dueTotal}</span>
          <span class="stat-hint">von ${totalCards} Lernkarten</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Sicher gemeistert</span>
          <span class="stat-value" style="color:var(--success)">${masteryPct}%</span>
          <span class="stat-hint">${masteredTotal} Karten in Box 4–5</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Aktive Drills &amp; Matching</span>
          <span class="stat-value">${solvedDrills + doneMatching}</span>
          <span class="stat-hint">${solvedDrills}/${DRILLS.length} Drills · ${doneMatching}/${MATCHING.length} Sets</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Letzte IHK-Note</span>
          <span class="stat-value">${lastQuiz ? "Note " + lastQuiz.grade : "–"}</span>
          <span class="stat-hint">${lastQuiz ? lastQuiz.percent + "% (" + lastQuiz.gradeLabel + ")" : "Noch kein Quiz absolviert"}</span>
        </div>
      </div>

      <div class="card" style="margin-top:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <strong>Leitner-Spaced-Repetition-Verteilung</strong>
          <span style="font-size:0.82rem; color:var(--text-soft);">Neu: ${boxes[0]} Karten · Ziel: alle in Box 4–5</span>
        </div>
        <div class="leitner-grid">
          <div class="leitner-box"><strong>${boxes[1]}</strong><span>Box 1 · Sofort</span></div>
          <div class="leitner-box"><strong>${boxes[2]}</strong><span>Box 2 · 1 Tag</span></div>
          <div class="leitner-box"><strong>${boxes[3]}</strong><span>Box 3 · 3 Tage</span></div>
          <div class="leitner-box"><strong>${boxes[4]}</strong><span>Box 4 · 7 Tage</span></div>
          <div class="leitner-box" style="border-color:var(--success-border); background:var(--success-soft);"><strong style="color:var(--success);">${boxes[5]}</strong><span>Box 5 · Sicher</span></div>
        </div>
      </div>

      <div class="section-header">
        <h3>Deine 6 Lernbereiche</h3>
        <button class="btn btn-ghost btn-sm" id="btn-reset-progress">🗑️ Lernstand zurücksetzen</button>
      </div>
      <div class="grid-3">${topicCardsHtml}</div>

      ${historyHtml}
    `;

    document.getElementById("hero-start-due").addEventListener("click", () => {
      selectedTopic = "all";
      $topicFilter.value = "all";
      switchView("flashcards", { filter: "due" });
    });

    document.getElementById("hero-start-exam").addEventListener("click", () => {
      switchView("quiz", { autostart: true, mode: "exam", count: 15 });
    });

    document.querySelectorAll("[data-launch-fc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedTopic = btn.dataset.launchFc;
        $topicFilter.value = selectedTopic;
        switchView("flashcards", { filter: "due" });
      });
    });

    document.querySelectorAll("[data-launch-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedTopic = btn.dataset.launchQuiz;
        $topicFilter.value = selectedTopic;
        switchView("quiz");
      });
    });

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (confirm("Möchtest du deinen gesamten Lernstand wirklich zurücksetzen?")) {
        const theme = state.theme;
        state = Storage.defaultState();
        state.theme = theme;
        Storage.save(state);
        updateChrome();
        render();
        toast("Lernstand zurückgesetzt.");
      }
    });
  }

  // =========================================================================
  // View 2: Flashcards Studio (3D Flip + Leitner Spaced Repetition)
  // =========================================================================
  function buildFlashcardQueue() {
    let cards = filterByTopic(FLASHCARDS);

    if (fcFilter === "due") {
      cards = cards.filter((c) => Storage.isCardDue(state, c.id));
    } else if (fcFilter === "high") {
      cards = cards.filter((c) => c.priority === "high");
    } else if (fcFilter === "traps") {
      cards = cards.filter((c) => Boolean(c.trap));
    } else if (fcFilter === "flagged") {
      cards = cards.filter((c) => Storage.getCardProgress(state, c.id).flagged);
    }

    // Prioritize Box 1 (weak) -> Box 0 (new) -> Box 2..5
    fcQueue = shuffle(cards).sort((a, b) => {
      const ba = Storage.getCardProgress(state, a.id).box;
      const bb = Storage.getCardProgress(state, b.id).box;
      const rank = (x) => (x === 1 ? 0 : x === 0 ? 1 : x);
      return rank(ba) - rank(bb);
    });

    fcIndex = 0;
    fcFlipped = false;
    fcShowHint = false;
    fcSessionDone = 0;
  }

  function rateCurrentCard(rating) {
    const card = fcQueue[fcIndex];
    if (!card) return;

    Storage.reviewCard(state, card.id, rating);
    updateChrome();
    triggerAutoSync();

    if (rating === "again") {
      // Re-insert 2 positions later so the user practices it again immediately!
      const reinsertAt = Math.min(fcQueue.length, fcIndex + 3);
      fcQueue.splice(reinsertAt, 0, card);
      toast("Wird in dieser Runde direkt nochmal abgefragt.");
    } else {
      fcSessionDone += 1;
    }

    fcIndex += 1;
    fcFlipped = false;
    fcShowHint = false;
    renderFlashcards();
  }

  function renderFlashcards() {
    const pills = [
      { id: "due", label: `Fällig (${countDueCards(selectedTopic)})` },
      { id: "all", label: `Alle (${filterByTopic(FLASHCARDS).length})` },
      { id: "high", label: "🔥 Hohe Prio" },
      { id: "traps", label: "⚠️ Nur IHK-Fallen" },
      { id: "flagged", label: "⭐ Markiert" }
    ];

    const filterBar = `
      <div class="filter-bar">
        <div class="filter-pills">
          ${pills.map((p) => `<button class="pill ${fcFilter === p.id ? "active" : ""}" data-fc-filter="${p.id}">${p.label}</button>`).join("")}
        </div>
        <button class="btn btn-secondary btn-sm" id="btn-fc-shuffle">🔀 Neu mischen</button>
      </div>
    `;

    const card = fcQueue[fcIndex];
    if (!card) {
      $content.innerHTML = `
        ${filterBar}
        <div class="card flashcard-stage" style="text-align:center; padding:44px 28px;">
          <div style="font-size:2.6rem; margin-bottom:10px;">🎉</div>
          <h2 style="margin:0 0 8px;">${fcSessionDone > 0 ? "Lernrunde abgeschlossen!" : "Keine Karten in diesem Filter!"}</h2>
          <p style="color:var(--text-muted); max-width:480px; margin:0 auto 22px;">
            ${fcSessionDone > 0
              ? `Stark! Du hast ${fcSessionDone} Lernkarten in dieser Runde bearbeitet. Dein Leitner-Fortschritt wurde gespeichert.`
              : "Alle fälligen Karten für diesen Bereich sind bereits erledigt – oder probiere einen anderen Filter."}
          </p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" id="btn-fc-all">Alle Karten frei wiederholen</button>
            <button class="btn btn-secondary" id="btn-fc-to-quiz">🎯 Wissen im Quiz testen</button>
          </div>
        </div>
      `;
      bindFlashcardFilterEvents();
      document.getElementById("btn-fc-all").addEventListener("click", () => {
        fcFilter = "all";
        buildFlashcardQueue();
        renderFlashcards();
      });
      document.getElementById("btn-fc-to-quiz").addEventListener("click", () => switchView("quiz"));
      return;
    }

    const prog = Storage.getCardProgress(state, card.id);
    const topic = topicMap[card.topic];
    const remaining = fcQueue.length - fcIndex;
    const pct = Math.round((fcIndex / fcQueue.length) * 100);

    $content.innerHTML = `
      ${filterBar}
      <div class="flashcard-stage">
        <div class="flashcard-progress-row">
          <span>Karte <strong>${fcIndex + 1}</strong> von ${fcQueue.length} (${remaining} verbleibend)</span>
          <span>${prog.box === 0 ? "🆕 Neue Karte" : "📦 Leitner-Box " + prog.box + " / 5"}</span>
        </div>
        <div class="progress-track" style="margin-bottom:12px;">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="card-scene">
          <div class="flashcard ${fcFlipped ? "flipped" : ""}" id="active-flashcard">
            <!-- FRONT -->
            <div class="card-face card-face-front">
              <div class="card-face-header">
                <span class="badge badge-primary">${escHtml(topic ? topic.shortTitle : card.topic)}</span>
                <div style="display:flex; gap:6px; align-items:center;">
                  ${card.trap ? `<span class="badge badge-warning">⚠️ IHK-Falle</span>` : ""}
                  <button class="btn btn-ghost btn-sm" id="btn-flag" title="Karte merken/markieren">${prog.flagged ? "⭐ Markiert" : "☆ Merken"}</button>
                </div>
              </div>

              <div class="card-question">${escHtml(card.question)}</div>

              ${card.hint && fcShowHint ? `<div class="hint-box"><strong>💡 Hinweis:</strong> ${escHtml(card.hint)}</div>` : ""}

              <div class="card-face-footer">
                <span>Klicken oder <kbd>Leertaste</kbd> zum Umdrehen</span>
                ${card.hint && !fcShowHint ? `<button class="btn btn-ghost btn-sm" id="btn-hint">💡 Hinweis (H)</button>` : ""}
              </div>
            </div>

            <!-- BACK -->
            <div class="card-face card-face-back">
              <div class="card-face-header">
                <span class="badge badge-success">Musterlösung</span>
                <button class="btn btn-ghost btn-sm" id="btn-flag-back">${prog.flagged ? "⭐ Markiert" : "☆ Merken"}</button>
              </div>

              <div class="card-answer">${card.answer}</div>

              ${card.trap ? `<div class="trap-box"><strong>⚠️ IHK-Falle:</strong> ${escHtml(card.trap)}</div>` : ""}

              <div class="card-face-footer">
                <span>Bewerte ehrlich – das steuert dein Wiederholungsintervall</span>
                <span>Quelle: ${escHtml(topic ? topic.shortTitle : "")}</span>
              </div>
            </div>
          </div>
        </div>

        ${fcFlipped
          ? `
            <div class="rating-bar">
              <button class="rate-btn again" data-rate="again"><strong>1 · Nochmal</strong><span>Sofort wieder</span></button>
              <button class="rate-btn hard"  data-rate="hard"><strong>2 · Schwer</strong><span>Morgen (Box 1)</span></button>
              <button class="rate-btn good"  data-rate="good"><strong>3 · Gut</strong><span>Box +1</span></button>
              <button class="rate-btn easy"  data-rate="easy"><strong>4 · Sicher</strong><span>Box +2</span></button>
            </div>
          `
          : `
            <div style="text-align:center;">
              <button class="btn btn-primary" id="btn-flip-main" style="min-width:220px; justify-content:center;">Antwort aufdecken (Leertaste)</button>
            </div>
          `}

        <div class="kbd-bar">
          Tastatur: <kbd>Leertaste</kbd> Umdrehen · <kbd>H</kbd> Hinweis · <kbd>1</kbd>–<kbd>4</kbd> Bewerten
        </div>
      </div>
    `;

    bindFlashcardFilterEvents();

    const $card = document.getElementById("active-flashcard");
    $card.addEventListener("click", () => {
      fcFlipped = !fcFlipped;
      renderFlashcards();
    });

    const $flipBtn = document.getElementById("btn-flip-main");
    if ($flipBtn) {
      $flipBtn.addEventListener("click", () => {
        fcFlipped = true;
        renderFlashcards();
      });
    }

    const $hintBtn = document.getElementById("btn-hint");
    if ($hintBtn) {
      $hintBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        fcShowHint = true;
        renderFlashcards();
      });
    }

    ["btn-flag", "btn-flag-back"].forEach((id) => {
      const b = document.getElementById(id);
      if (b) {
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          const nowFlagged = Storage.toggleFlag(state, card.id);
          triggerAutoSync();
          toast(nowFlagged ? "Karte markiert ⭐" : "Markierung entfernt");
          renderFlashcards();
        });
      }
    });

    document.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", () => rateCurrentCard(btn.dataset.rate));
    });
  }

  function bindFlashcardFilterEvents() {
    document.querySelectorAll("[data-fc-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        fcFilter = btn.dataset.fcFilter;
        buildFlashcardQueue();
        renderFlashcards();
      });
    });
    const $shuf = document.getElementById("btn-fc-shuffle");
    if ($shuf) {
      $shuf.addEventListener("click", () => {
        buildFlashcardQueue();
        renderFlashcards();
        toast("Stapel neu gemischt 🔀");
      });
    }
  }

  // =========================================================================
  // View 3: IHK-Quiz & Prüfungssimulator
  // =========================================================================
  function startQuiz(mode, count) {
    clearQuizTimer();
    const pool = shuffle(filterByTopic(QUIZZES));
    const questions = count === "all" ? pool : pool.slice(0, Math.min(Number(count), pool.length));
    if (!questions.length) {
      toast("Keine Fragen für diesen Themenfilter gefunden.");
      return;
    }

    quizActive = {
      mode, // 'practice' | 'exam'
      questions,
      index: 0,
      answers: questions.map(() => []),
      checkedCurrent: false,
      finished: false,
      secondsLeft: mode === "exam" ? questions.length * 60 : 0, // 1 Min pro Frage in der Simulation
      timerId: null
    };

    if (mode === "exam") {
      quizActive.timerId = setInterval(() => {
        if (!quizActive || quizActive.finished) {
          clearQuizTimer();
          return;
        }
        quizActive.secondsLeft -= 1;
        const $t = document.getElementById("quiz-timer");
        if ($t) $t.textContent = formatTime(quizActive.secondsLeft);
        if (quizActive.secondsLeft <= 0) {
          finishQuiz();
        }
      }, 1000);
    }

    renderQuiz();
  }

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function isAnswerCorrect(q, userSel) {
    const a = (userSel || []).slice().sort().join(",");
    const b = q.correct.slice().sort().join(",");
    return a === b;
  }

  function finishQuiz() {
    clearQuizTimer();
    quizActive.finished = true;

    let score = 0;
    quizActive.questions.forEach((q, idx) => {
      if (isAnswerCorrect(q, quizActive.answers[idx])) score += 1;
    });

    const total = quizActive.questions.length;
    const percent = Math.round((score / total) * 100);
    const g = Storage.ihkGrade(percent);

    const topicLabel = selectedTopic === "all"
      ? "Alle Bereiche"
      : (topicMap[selectedTopic] ? topicMap[selectedTopic].shortTitle : selectedTopic);

    Storage.recordQuiz(state, {
      date: Storage.todayISO(),
      mode: quizActive.mode,
      topic: selectedTopic,
      topicLabel,
      score,
      total,
      percent,
      grade: g.grade,
      gradeLabel: g.label
    });
    updateChrome();
    triggerAutoSync();
    renderQuiz();
  }

  function renderQuiz() {
    if (!quizActive) {
      const avail = filterByTopic(QUIZZES).length;
      $content.innerHTML = `
        <div class="quiz-wrap">
          <div class="grid-2">
            <div class="card">
              <span class="badge badge-primary">Sofort-Feedback</span>
              <h3 style="margin:10px 0 6px;">🎯 Übungsmodus</h3>
              <p style="color:var(--text-muted); font-size:0.9rem;">
                Prüfe jede Frage direkt nach dem Antworten inklusive ausführlicher IHK-Erklärung. Ideal zum Verstehen und Festigen.
              </p>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:16px;">
                <button class="btn btn-primary" data-start-quiz="practice:10">10 Fragen</button>
                <button class="btn btn-secondary" data-start-quiz="practice:all">Alle (${avail})</button>
              </div>
            </div>

            <div class="card">
              <span class="badge badge-warning">Timer + IHK-Notenschlüssel</span>
              <h3 style="margin:10px 0 6px;">⏱️ Prüfungssimulation</h3>
              <p style="color:var(--text-muted); font-size:0.9rem;">
                Realistischer Test unter Zeitdruck (1 Min/Frage). Auswertung erst am Ende nach dem echten IHK-Schlüssel (Note 1 ab 92 %, bestanden ab 50 %).
              </p>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:16px;">
                <button class="btn btn-primary" data-start-quiz="exam:15">15 Fragen (15 Min)</button>
                <button class="btn btn-secondary" data-start-quiz="exam:all">Volltest (${avail})</button>
              </div>
            </div>
          </div>
        </div>
      `;

      document.querySelectorAll("[data-start-quiz]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [mode, count] = btn.dataset.startQuiz.split(":");
          startQuiz(mode, count);
        });
      });
      return;
    }

    // Result Screen
    if (quizActive.finished) {
      let score = 0;
      quizActive.questions.forEach((q, idx) => {
        if (isAnswerCorrect(q, quizActive.answers[idx])) score += 1;
      });
      const total = quizActive.questions.length;
      const percent = Math.round((score / total) * 100);
      const g = Storage.ihkGrade(percent);
      const passed = percent >= 50;

      $content.innerHTML = `
        <div class="quiz-wrap">
          <div class="card" style="text-align:center; padding:30px 24px;">
            <div class="grade-circle ${passed ? "pass" : "fail"}">
              <strong>Note ${g.grade}</strong>
              <span>${percent}%</span>
            </div>
            <h2 style="margin:0 0 6px;">${g.label} (${score} von ${total} richtig)</h2>
            <p style="color:var(--text-muted); margin:0 0 20px;">
              ${passed ? "Bestanden nach IHK-Notenschlüssel (≥ 50 %)! Prüfe unten deine Fehler für den Feinschliff." : "Unter 50 % – schau dir die Erklärungen unten genau an und wiederhole die passenden Lernkarten!"}
            </p>
            <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
              <button class="btn btn-primary" id="btn-quiz-restart">Neues Quiz starten</button>
              <button class="btn btn-secondary" id="btn-quiz-home">Zurück zum Dashboard</button>
            </div>
          </div>

          <div class="section-header"><h3>Detailauswertung</h3></div>
          ${quizActive.questions.map((q, idx) => {
            const userSel = quizActive.answers[idx] || [];
            const ok = isAnswerCorrect(q, userSel);
            return `
              <div class="card" style="margin-bottom:12px;">
                <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:8px;">
                  <strong>Frage ${idx + 1}: ${escHtml(q.question)}</strong>
                  <span class="badge ${ok ? "badge-success" : "badge-danger"}">${ok ? "✓ Richtig" : "✗ Falsch"}</span>
                </div>
                <div style="font-size:0.88rem; color:var(--text-muted);">
                  <div>Deine Antwort: <strong>${userSel.length ? userSel.map((i) => escHtml(q.options[i])).join(" | ") : "Keine Angabe"}</strong></div>
                  ${!ok ? `<div style="color:var(--success); margin-top:3px;">Korrekt: <strong>${q.correct.map((i) => escHtml(q.options[i])).join(" | ")}</strong></div>` : ""}
                </div>
                <div class="explanation-box ${ok ? "correct" : "wrong"}">${escHtml(q.explanation)}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      document.getElementById("btn-quiz-restart").addEventListener("click", () => {
        quizActive = null;
        renderQuiz();
      });
      document.getElementById("btn-quiz-home").addEventListener("click", () => {
        quizActive = null;
        switchView("dashboard");
      });
      return;
    }

    // Active Question Screen
    const q = quizActive.questions[quizActive.index];
    const sel = quizActive.answers[quizActive.index] || [];
    const topic = topicMap[q.topic];
    const showEval = quizActive.mode === "practice" && quizActive.checkedCurrent;
    const isLast = quizActive.index === quizActive.questions.length - 1;
    const letters = ["A", "B", "C", "D", "E"];

    $content.innerHTML = `
      <div class="quiz-wrap">
        <div class="quiz-header-bar">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="badge badge-primary">Frage ${quizActive.index + 1} / ${quizActive.questions.length}</span>
            <span class="badge badge-neutral">${escHtml(topic ? topic.shortTitle : "")}</span>
            ${q.type === "multi" ? `<span class="badge badge-warning">Mehrfachauswahl</span>` : ""}
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            ${quizActive.mode === "exam" ? `<span class="timer-pill" id="quiz-timer">⏱️ ${formatTime(quizActive.secondsLeft)}</span>` : ""}
            <button class="btn btn-ghost btn-sm" id="btn-quiz-abort">Abbrechen</button>
          </div>
        </div>

        <div class="progress-track" style="margin-bottom:16px;">
          <div class="progress-fill" style="width:${Math.round(((quizActive.index + 1) / quizActive.questions.length) * 100)}%"></div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px; font-size:1.12rem; line-height:1.45;">${escHtml(q.question)}</h3>
          ${q.type === "multi" ? `<div style="font-size:0.82rem; color:var(--text-soft);">Wähle alle zutreffenden Aussagen aus.</div>` : ""}

          <div class="option-list">
            ${q.options.map((opt, i) => {
              const isSelected = sel.includes(i);
              const isRight = q.correct.includes(i);
              let cls = "";
              if (showEval) {
                if (isRight) cls = "correct";
                else if (isSelected && !isRight) cls = "wrong";
              } else if (isSelected) {
                cls = "selected";
              }
              return `
                <button class="option-btn ${cls}" data-opt="${i}" ${showEval ? "disabled" : ""}>
                  <span class="option-key">${letters[i]}</span>
                  <span>${escHtml(opt)}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${showEval ? `
            <div class="explanation-box ${isAnswerCorrect(q, sel) ? "correct" : "wrong"}">
              <strong>${isAnswerCorrect(q, sel) ? "✓ Richtig!" : "✗ Nicht ganz."}</strong> ${escHtml(q.explanation)}
            </div>
          ` : ""}

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; gap:10px;">
            <button class="btn btn-secondary" id="btn-q-prev" ${quizActive.index === 0 ? "disabled" : ""}>← Zurück</button>
            <div style="display:flex; gap:10px;">
              ${quizActive.mode === "practice" && !showEval
                ? `<button class="btn btn-primary" id="btn-q-check" ${sel.length === 0 ? "disabled" : ""}>Antwort prüfen</button>`
                : `<button class="btn btn-primary" id="btn-q-next">${isLast ? "Auswertung anzeigen ✓" : "Weiter →"}</button>`}
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btn-quiz-abort").addEventListener("click", () => {
      clearQuizTimer();
      quizActive = null;
      renderQuiz();
    });

    document.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.opt);
        if (q.type === "multi") {
          const cur = quizActive.answers[quizActive.index];
          const pos = cur.indexOf(idx);
          if (pos >= 0) cur.splice(pos, 1);
          else cur.push(idx);
        } else {
          quizActive.answers[quizActive.index] = [idx];
        }
        renderQuiz();
      });
    });

    const $prev = document.getElementById("btn-q-prev");
    if ($prev) {
      $prev.addEventListener("click", () => {
        if (quizActive.index > 0) {
          quizActive.index -= 1;
          quizActive.checkedCurrent = false;
          renderQuiz();
        }
      });
    }

    const $check = document.getElementById("btn-q-check");
    if ($check) {
      $check.addEventListener("click", () => {
        quizActive.checkedCurrent = true;
        renderQuiz();
      });
    }

    const $next = document.getElementById("btn-q-next");
    if ($next) {
      $next.addEventListener("click", () => {
        if (isLast) {
          finishQuiz();
        } else {
          quizActive.index += 1;
          quizActive.checkedCurrent = false;
          renderQuiz();
        }
      });
    }
  }

  // =========================================================================
  // View 4: Matching Trainer (Active Pair Association)
  // =========================================================================
  function startMatchingSet(setObj) {
    const indexed = setObj.pairs.map((p, idx) => ({ id: idx, left: p.left, right: p.right }));
    matchActive = {
      set: setObj,
      leftOrder: shuffle(indexed),
      rightOrder: shuffle(indexed),
      selectedLeft: null,
      selectedRight: null,
      matchedIds: new Set(),
      mistakes: 0,
      wrongPair: null
    };
    renderMatching();
  }

  function tryEvaluateMatch() {
    if (matchActive.selectedLeft === null || matchActive.selectedRight === null) return;
    const l = matchActive.selectedLeft;
    const r = matchActive.selectedRight;

    if (l === r) {
      matchActive.matchedIds.add(l);
      matchActive.selectedLeft = null;
      matchActive.selectedRight = null;
      if (matchActive.matchedIds.size === matchActive.set.pairs.length) {
        Storage.recordMatching(state, matchActive.set.id, matchActive.mistakes);
        updateChrome();
        triggerAutoSync();
        toast(`Set gemeistert! (+${matchActive.mistakes === 0 ? 30 : 18} XP)`);
      }
      renderMatching();
    } else {
      matchActive.mistakes += 1;
      matchActive.wrongPair = { l, r };
      renderMatching();
      setTimeout(() => {
        if (!matchActive) return;
        matchActive.wrongPair = null;
        matchActive.selectedLeft = null;
        matchActive.selectedRight = null;
        renderMatching();
      }, 480);
    }
  }

  function renderMatching() {
    const sets = filterByTopic(MATCHING);

    if (!matchActive) {
      $content.innerHTML = `
        <p style="margin-top:0; color:var(--text-muted);">
          Verknüpfe zusammengehörige Begriffe, Protokolle, Schlüssel und Operatoren – eine der effektivsten Methoden gegen Verwechslungsfehler in der Prüfung.
        </p>
        <div class="grid-2">
          ${sets.map((s) => {
            const rec = state.matchingDone[s.id];
            const topic = topicMap[s.topic];
            return `
              <div class="card topic-card">
                <div class="topic-head">
                  <div>
                    <h4 class="topic-title">${escHtml(s.title)}</h4>
                    <div class="topic-meta">${escHtml(topic ? topic.shortTitle : "")} · ${s.pairs.length} Paare</div>
                  </div>
                  ${rec ? `<span class="badge badge-success">✓ Beste: ${rec.bestMistakes} Fehler</span>` : `<span class="badge badge-neutral">Offen</span>`}
                </div>
                <p style="margin:0; font-size:0.88rem; color:var(--text-muted);">${escHtml(s.description)}</p>
                <div class="topic-footer">
                  <button class="btn btn-primary btn-sm" data-open-match="${s.id}">🧩 Set starten</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      document.querySelectorAll("[data-open-match]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = MATCHING.find((m) => m.id === btn.dataset.openMatch);
          if (found) startMatchingSet(found);
        });
      });
      return;
    }

    const done = matchActive.matchedIds.size === matchActive.set.pairs.length;

    $content.innerHTML = `
      <div class="card">
        <div class="quiz-header-bar">
          <div>
            <h3 style="margin:0;">${escHtml(matchActive.set.title)}</h3>
            <div style="font-size:0.86rem; color:var(--text-muted);">${escHtml(matchActive.set.description)}</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <span class="badge badge-primary">${matchActive.matchedIds.size} / ${matchActive.set.pairs.length} Paare</span>
            <span class="badge ${matchActive.mistakes === 0 ? "badge-success" : "badge-warning"}">Fehler: ${matchActive.mistakes}</span>
            <button class="btn btn-ghost btn-sm" id="btn-match-back">← Alle Sets</button>
          </div>
        </div>

        ${done ? `
          <div style="text-align:center; padding:26px 12px;">
            <div style="font-size:2.4rem;">🏆</div>
            <h3 style="margin:8px 0 6px;">Alle Paare fehlerfrei zugeordnet${matchActive.mistakes > 0 ? ` (${matchActive.mistakes} Fehlversuche)` : " – Perfekt!"}</h3>
            <div style="display:flex; justify-content:center; gap:10px; margin-top:16px;">
              <button class="btn btn-primary" id="btn-match-again">Nochmal üben</button>
              <button class="btn btn-secondary" id="btn-match-list">Anderes Set wählen</button>
            </div>
          </div>
        ` : `
          <div class="match-board">
            <div class="match-col">
              <div class="match-col-title">Begriff / Code / Konzept</div>
              ${matchActive.leftOrder.map((item) => {
                const isMatched = matchActive.matchedIds.has(item.id);
                const isSel = matchActive.selectedLeft === item.id;
                const isShake = matchActive.wrongPair && matchActive.wrongPair.l === item.id;
                return `
                  <button class="match-tile ${isMatched ? "matched" : ""} ${isSel ? "selected" : ""} ${isShake ? "shake" : ""}"
                          data-ml="${item.id}" ${isMatched ? "disabled" : ""}>
                    ${escHtml(item.left)}
                  </button>
                `;
              }).join("")}
            </div>
            <div class="match-col">
              <div class="match-col-title">Passende Bedeutung / Zuordnung</div>
              ${matchActive.rightOrder.map((item) => {
                const isMatched = matchActive.matchedIds.has(item.id);
                const isSel = matchActive.selectedRight === item.id;
                const isShake = matchActive.wrongPair && matchActive.wrongPair.r === item.id;
                return `
                  <button class="match-tile ${isMatched ? "matched" : ""} ${isSel ? "selected" : ""} ${isShake ? "shake" : ""}"
                          data-mr="${item.id}" ${isMatched ? "disabled" : ""}>
                    ${escHtml(item.right)}
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        `}
      </div>
    `;

    document.getElementById("btn-match-back").addEventListener("click", () => {
      matchActive = null;
      renderMatching();
    });

    if (done) {
      document.getElementById("btn-match-again").addEventListener("click", () => startMatchingSet(matchActive.set));
      document.getElementById("btn-match-list").addEventListener("click", () => {
        matchActive = null;
        renderMatching();
      });
      return;
    }

    document.querySelectorAll("[data-ml]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (matchActive.wrongPair) return;
        matchActive.selectedLeft = Number(btn.dataset.ml);
        if (matchActive.selectedRight !== null) tryEvaluateMatch();
        else renderMatching();
      });
    });

    document.querySelectorAll("[data-mr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (matchActive.wrongPair) return;
        matchActive.selectedRight = Number(btn.dataset.mr);
        if (matchActive.selectedLeft !== null) tryEvaluateMatch();
        else renderMatching();
      });
    });
  }

  // =========================================================================
  // View 5: Active-Recall SQL, Pseudocode & Calculation Drills
  // =========================================================================
  function normalizeInput(s) {
    return String(s || "").trim().replace(/\s+/g, " ").toLowerCase();
  }

  function renderDrills() {
    const list = filterByTopic(DRILLS);
    if (!list.length) {
      $content.innerHTML = `<div class="card">Keine Drills für diesen Themenfilter vorhanden. Wähle oben „Alle Themenbereiche“.</div>`;
      return;
    }

    if (drillIndex >= list.length) drillIndex = 0;
    const drill = list[drillIndex];
    const doneRec = state.drillsDone[drill.id];

    const navPills = list.map((d, idx) => {
      const solved = state.drillsDone[d.id] && state.drillsDone[d.id].solved;
      return `<button class="pill ${idx === drillIndex ? "active" : ""}" data-drill-idx="${idx}">${solved ? "✓ " : ""}${idx + 1}. ${escHtml(d.category.split("·")[0].trim())}</button>`;
    }).join("");

    let bodyHtml = "";
    if (drill.type === "blanks") {
      // Build interactive code template with inline text inputs
      let codeHtml = escHtml(drill.template);
      drill.blanks.forEach((b, i) => {
        const val = drillChecked && drillChecked.values ? drillChecked.values[i] : "";
        const cls = drillChecked ? (drillChecked.results[i] ? "ok" : "err") : "";
        const inputTag = `<input type="text" class="blank-input ${cls}" data-blank-idx="${i}" value="${escHtml(val)}" placeholder="${escHtml(b.placeholder)}" autocomplete="off" spellcheck="false" />`;
        codeHtml = codeHtml.replace(`{{${i}}}`, inputTag);
      });
      bodyHtml = `<pre class="code-block"><code>${codeHtml}</code></pre>`;
    } else {
      const val = drillChecked && drillChecked.values ? drillChecked.values[0] : "";
      const cls = drillChecked ? (drillChecked.solved ? "border-color:var(--success);" : "border-color:var(--danger);") : "";
      bodyHtml = `
        <div class="drill-input-row">
          <input type="text" id="calc-input" class="text-input" style="min-width:220px; font-weight:600; ${cls}" value="${escHtml(val)}" placeholder="Dein Ergebnis..." autocomplete="off" />
          <span style="font-weight:700; color:var(--text-muted);">${escHtml(drill.unit || "")}</span>
        </div>
        ${drill.hint && drillShowHint ? `<div class="hint-box"><strong>💡 Hinweis:</strong> ${escHtml(drill.hint)}</div>` : ""}
      `;
    }

    $content.innerHTML = `
      <div class="filter-pills" style="margin-bottom:18px;">${navPills}</div>

      <div class="card quiz-wrap">
        <div class="quiz-header-bar">
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="badge badge-primary">${escHtml(drill.category)}</span>
            ${doneRec && doneRec.solved ? `<span class="badge badge-success">✓ Gelöst</span>` : ""}
          </div>
          <span style="font-size:0.84rem; color:var(--text-soft);">Aufgabe ${drillIndex + 1} von ${list.length}</span>
        </div>

        <h3 style="margin:6px 0 6px;">${escHtml(drill.title)}</h3>
        <p style="margin:0 0 12px; color:var(--text-muted);">${escHtml(drill.prompt)}</p>

        ${bodyHtml}

        ${drillChecked ? `
          <div class="explanation-box ${drillChecked.solved ? "correct" : "wrong"}">
            <strong>${drillChecked.solved ? "✓ Perfekt gelöst! (+20 XP)" : "✗ Noch nicht ganz richtig."}</strong><br>
            ${escHtml(drill.explanation)}
            ${!drillChecked.solved && drill.type === "blanks"
              ? `<div style="margin-top:6px;"><strong>Musterlösung:</strong> ${drill.blanks.map((b, i) => `Lücke ${i + 1}: <code>${escHtml(b.answers[0])}</code>`).join(" · ")}</div>`
              : ""}
            ${!drillChecked.solved && drill.type === "calc"
              ? `<div style="margin-top:6px;"><strong>Richtiges Ergebnis:</strong> <code>${escHtml(drill.accepted[0])} ${escHtml(drill.unit || "")}</code></div>`
              : ""}
          </div>
        ` : ""}

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:20px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-primary" id="btn-drill-check">Prüfen ✓</button>
            ${drill.hint && !drillShowHint ? `<button class="btn btn-ghost" id="btn-drill-hint">💡 Hinweis</button>` : ""}
            <button class="btn btn-secondary" id="btn-drill-reveal">Lösung eintragen</button>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-ghost" id="btn-drill-prev" ${drillIndex === 0 ? "disabled" : ""}>← Vorherige</button>
            <button class="btn btn-secondary" id="btn-drill-next" ${drillIndex === list.length - 1 ? "disabled" : ""}>Nächste →</button>
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll("[data-drill-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        drillIndex = Number(btn.dataset.drillIdx);
        drillShowHint = false;
        drillChecked = null;
        renderDrills();
      });
    });

    function runCheck() {
      if (drill.type === "blanks") {
        const inputs = Array.from(document.querySelectorAll("[data-blank-idx]"));
        const values = inputs.map((el) => el.value);
        const results = drill.blanks.map((b, i) => {
          const norm = normalizeInput(values[i]);
          return b.answers.some((ans) => normalizeInput(ans) === norm);
        });
        const solved = results.every(Boolean);
        drillChecked = { solved, results, values };
        Storage.recordDrill(state, drill.id, solved);
      } else {
        const val = document.getElementById("calc-input").value;
        const norm = normalizeInput(val);
        const solved = drill.accepted.some((a) => normalizeInput(a) === norm);
        drillChecked = { solved, values: [val] };
        Storage.recordDrill(state, drill.id, solved);
      }
      updateChrome();
      triggerAutoSync();
      renderDrills();
    }

    document.getElementById("btn-drill-check").addEventListener("click", runCheck);

    const $calc = document.getElementById("calc-input");
    if ($calc) {
      $calc.addEventListener("keydown", (e) => {
        if (e.key === "Enter") runCheck();
      });
    }

    const $hint = document.getElementById("btn-drill-hint");
    if ($hint) {
      $hint.addEventListener("click", () => {
        drillShowHint = true;
        renderDrills();
      });
    }

    document.getElementById("btn-drill-reveal").addEventListener("click", () => {
      if (drill.type === "blanks") {
        const values = drill.blanks.map((b) => b.answers[0]);
        drillChecked = { solved: false, results: drill.blanks.map(() => true), values };
      } else {
        drillChecked = { solved: false, values: [drill.accepted[0]] };
      }
      renderDrills();
    });

    document.getElementById("btn-drill-prev").addEventListener("click", () => {
      if (drillIndex > 0) {
        drillIndex -= 1;
        drillShowHint = false;
        drillChecked = null;
        renderDrills();
      }
    });

    document.getElementById("btn-drill-next").addEventListener("click", () => {
      if (drillIndex < list.length - 1) {
        drillIndex += 1;
        drillShowHint = false;
        drillChecked = null;
        renderDrills();
      }
    });
  }

  // =========================================================================
  // View 6: Searchable Cheatsheets & IHK-Fallen
  // =========================================================================
  function renderCheatsheets() {
    const q = csQuery.trim().toLowerCase();
    const items = filterByTopic(CHEATSHEETS).filter((cs) => {
      if (!q) return true;
      const hay = `${cs.title} ${cs.keywords} ${cs.html}`.toLowerCase();
      return hay.includes(q);
    });

    $content.innerHTML = `
      <div class="search-bar">
        <input type="search" id="cs-search" class="text-input" value="${escHtml(csQuery)}" placeholder="Nach Begriff, Formel oder IHK-Falle suchen (z. B. OAuth, RAID, UNION, 403, DTD, C2)..." />
        ${csQuery ? `<button class="btn btn-secondary" id="cs-clear">Zurücksetzen</button>` : ""}
      </div>

      ${items.length
        ? items.map((cs) => `
            <div class="card ref-card">
              <h3>
                <span>${escHtml(cs.title)}</span>
                <span class="badge ${cs.badgeClass}">${escHtml(cs.badge)}</span>
              </h3>
              <div style="overflow-x:auto;">${cs.html}</div>
            </div>
          `).join("")
        : `<div class="card">Kein Eintrag für „${escHtml(csQuery)}“ gefunden.</div>`}
    `;

    const $search = document.getElementById("cs-search");
    $search.addEventListener("input", (e) => {
      csQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderCheatsheets();
      const $again = document.getElementById("cs-search");
      $again.focus();
      $again.setSelectionRange(pos, pos);
    });

    const $clear = document.getElementById("cs-clear");
    if ($clear) {
      $clear.addEventListener("click", () => {
        csQuery = "";
        renderCheatsheets();
      });
    }
  }

  // =========================================================================
  // View 7: Cross-Device Cloud Sync (GitHub Private Gist + Sync-Link)
  // =========================================================================
  function buildSyncUrl() {
    const code = Storage.encodeSyncCode(state);
    const base = window.location.href.split("#")[0];
    return `${base}#sync=${code}`;
  }

  function renderSync() {
    const s = Sync ? Sync.getStatus() : { status: "disconnected" };
    const connected = Sync && Sync.isConnected();
    const tokenUrl = "https://github.com/settings/tokens/new?description=AP2+Lernplattform+Sync&scopes=gist";

    $content.innerHTML = `
      <div class="quiz-wrap">
        <div class="card" style="margin-bottom:18px;">
          <div class="topic-head" style="margin-bottom:10px;">
            <div>
              <span class="badge badge-primary">Empfohlen · Automatisch</span>
              <h3 style="margin:8px 0 4px;">☁️ Cloud-Sync über deinen privaten GitHub Gist</h3>
              <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">
                Dein Lernstand (Karten, Leitner-Boxen, Quiz-Noten, Drills, XP) wird automatisch in einem <strong>privaten (geheimen) GitHub Gist</strong> gespeichert und zwischen Handy &amp; PC konfliktfrei zusammengeführt.
              </p>
            </div>
            <span class="badge ${connected ? "badge-success" : "badge-neutral"}">
              ${connected ? "✓ Verbunden (@" + escHtml(s.username || "GitHub") + ")" : "Nicht verbunden"}
            </span>
          </div>

          ${connected ? `
            <div class="streak-card" style="margin:14px 0;">
              <div class="streak-row"><span class="streak-label">GitHub-Konto</span><strong>@${escHtml(s.username || "GitHub")}</strong></div>
              <div class="streak-row"><span class="streak-label">Letzte Synchronisierung</span><strong>${escHtml(formatSyncTime(s.lastSyncAt))}</strong></div>
              <div class="streak-row"><span class="streak-label">Status</span><strong>${s.status === "syncing" ? "Synchronisiere..." : s.status === "error" ? "Fehler: " + escHtml(s.lastError) : s.status === "offline" ? "Offline (wartet auf Verbindung)" : "Aktiv & synchronisiert ✓"}</strong></div>
            </div>
            <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 14px;">
              <strong>So verbindest du dein zweites Gerät (Handy/PC):</strong> Öffne einfach <code>${escHtml(window.location.href.split("#")[0])}</code> auf dem anderen Gerät, gehe auf <strong>☁️ Geräte-Sync</strong> und gib denselben Token ein – dein privater Gist wird automatisch gefunden und zusammengeführt!
            </p>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button class="btn btn-primary" id="btn-sync-now">🔄 Jetzt synchronisieren</button>
              <button class="btn btn-ghost" id="btn-sync-disconnect">Verbindung auf diesem Gerät trennen</button>
            </div>
          ` : `
            <ol class="sync-steps">
              <li>Erstelle einmalig einen GitHub-Token mit <strong>ausschließlich</strong> dem Recht <code>gist</code> (kein Repo-Zugriff nötig):
                <a href="${tokenUrl}" target="_blank" rel="noopener noreferrer">Token auf GitHub erstellen ↗</a>
              </li>
              <li>Kopiere den erzeugten Token (<code>ghp_...</code>) und füge ihn hier ein.</li>
              <li>Gib denselben Token einmalig auch auf deinem Handy ein – ab sofort synchronisieren beide Geräte vollautomatisch!</li>
            </ol>

            ${s.status === "error" && s.lastError ? `<div class="explanation-box wrong" style="margin-bottom:14px;"><strong>Verbindungsfehler:</strong> ${escHtml(s.lastError)}</div>` : ""}

            <div class="drill-input-row" style="margin-top:8px;">
              <input type="password" id="sync-token-input" class="text-input" style="flex:1; min-width:240px;" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" autocomplete="off" />
              <button class="btn btn-primary" id="btn-sync-connect">☁️ Verbinden &amp; synchronisieren</button>
            </div>
            <p style="font-size:0.78rem; color:var(--text-soft); margin:10px 0 0;">
              🔒 Sicherheit: Dein Token bleibt ausschließlich lokal in diesem Browser (<code>localStorage</code>) und wird niemals in Backups oder Sync-Links exportiert.
            </p>
          `}
        </div>

        <div class="card">
          <span class="badge badge-neutral">Schnell-Alternative ohne Token</span>
          <h3 style="margin:8px 0 4px;">🔗 Sync-Link / Teilen (Sofort-Übertragung)</h3>
          <p style="margin:0 0 14px; font-size:0.9rem; color:var(--text-muted);">
            Möchtest du deinen Stand einmalig schnell ans Handy oder zurück an den PC schicken? Erzeuge einen Sync-Link und öffne ihn einfach auf dem anderen Gerät – beide Lernstände werden automatisch zusammengeführt.
          </p>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:18px;">
            <button class="btn btn-secondary" id="btn-copy-synclink">📋 Sync-Link kopieren</button>
            <button class="btn btn-secondary" id="btn-share-synclink">📤 Teilen (WhatsApp / Mail / AirDrop)</button>
          </div>

          <div style="border-top:1px solid var(--border); padding-top:14px;">
            <label for="sync-code-paste" style="display:block; font-size:0.86rem; font-weight:600; margin-bottom:6px;">
              Oder Sync-Link / Sync-Code hier einfügen:
            </label>
            <div class="drill-input-row" style="margin-top:0;">
              <input type="text" id="sync-code-paste" class="text-input" style="flex:1; min-width:220px;" placeholder="https://...#sync=... oder Code einfügen" />
              <button class="btn btn-primary" id="btn-apply-synccode">Zusammenführen ✓</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const $connect = document.getElementById("btn-sync-connect");
    if ($connect) {
      $connect.addEventListener("click", async () => {
        const token = document.getElementById("sync-token-input").value;
        $connect.disabled = true;
        $connect.textContent = "Verbinde...";
        try {
          const cfg = await Sync.connect(token, () => state, applyMergedState);
          toast(`Verbunden als @${cfg.username} – Lernstand synchronisiert ☁️`);
          renderSync();
        } catch (err) {
          toast("Sync fehlgeschlagen: " + err.message);
          renderSync();
        }
      });
    }

    const $now = document.getElementById("btn-sync-now");
    if ($now) {
      $now.addEventListener("click", async () => {
        $now.disabled = true;
        $now.textContent = "Synchronisiere...";
        const ok = await Sync.syncNow(() => state, applyMergedState);
        toast(ok ? "Lernstand erfolgreich synchronisiert ☁️" : "Sync fehlgeschlagen – prüfe Verbindung/Token.");
        renderSync();
      });
    }

    const $disc = document.getElementById("btn-sync-disconnect");
    if ($disc) {
      $disc.addEventListener("click", () => {
        Sync.disconnect();
        updateChrome();
        renderSync();
        toast("Cloud-Sync getrennt (lokaler Lernstand bleibt erhalten).");
      });
    }

    document.getElementById("btn-copy-synclink").addEventListener("click", async () => {
      const url = buildSyncUrl();
      try {
        await navigator.clipboard.writeText(url);
        toast("Sync-Link in die Zwischenablage kopiert 📋");
      } catch (e) {
        prompt("Kopiere diesen Sync-Link:", url);
      }
    });

    document.getElementById("btn-share-synclink").addEventListener("click", async () => {
      const url = buildSyncUrl();
      if (navigator.share) {
        try {
          await navigator.share({
            title: "AP2 FIAE Lernstand synchronisieren",
            text: "Öffne diesen Link auf deinem anderen Gerät, um deinen AP2-Lernstand zu übernehmen:",
            url
          });
          return;
        } catch (e) { /* user cancelled or unsupported */ }
      }
      try {
        await navigator.clipboard.writeText(url);
        toast("Sync-Link kopiert – einfach an dich selbst senden! 📤");
      } catch (e) {
        prompt("Kopiere diesen Sync-Link:", url);
      }
    });

    document.getElementById("btn-apply-synccode").addEventListener("click", () => {
      const raw = document.getElementById("sync-code-paste").value;
      try {
        const imported = Storage.decodeSyncCode(raw);
        state = Storage.mergeStates(state, imported);
        Storage.save(state);
        updateChrome();
        triggerAutoSync();
        renderSync();
        toast("Lernstand erfolgreich zusammengeführt ✓");
      } catch (e) {
        toast("Ungültiger Sync-Link oder Code!");
      }
    });
  }

  // =========================================================================
  // Master Render & Initialization
  // =========================================================================
  function render() {
    if (currentView === "dashboard") renderDashboard();
    else if (currentView === "flashcards") renderFlashcards();
    else if (currentView === "quiz") renderQuiz();
    else if (currentView === "matching") renderMatching();
    else if (currentView === "drills") renderDrills();
    else if (currentView === "cheatsheets") renderCheatsheets();
    else if (currentView === "sync") renderSync();
  }

  function init() {
    // Populate global topic dropdown
    TOPICS.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = `${t.shortTitle}: ${t.title}`;
      $topicFilter.appendChild(opt);
    });

    // Apply persisted theme
    applyTheme(state.theme || "light");

    // Sidebar navigation
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Mobile drawer + backdrop
    document.getElementById("btn-menu").addEventListener("click", () => {
      const open = $sidebar.classList.toggle("open");
      if ($sidebarBackdrop) $sidebarBackdrop.classList.toggle("open", open);
    });

    if ($sidebarBackdrop) {
      $sidebarBackdrop.addEventListener("click", () => {
        $sidebar.classList.remove("open");
        $sidebarBackdrop.classList.remove("open");
      });
    }

    // Topbar Sync pill opens Sync view (or triggers immediate sync if already there)
    if ($btnSyncPill) {
      $btnSyncPill.addEventListener("click", () => {
        if (currentView === "sync" && Sync && Sync.isConnected()) {
          Sync.syncNow(() => state, applyMergedState);
        } else {
          switchView("sync");
        }
      });
    }

    // Listen to Sync status changes
    if (Sync) {
      Sync.onStatusChange(() => updateSyncUI());
    }

    // Check URL hash for incoming #sync=... link on startup
    if (window.location.hash && window.location.hash.startsWith("#sync=")) {
      try {
        const incoming = Storage.decodeSyncCode(window.location.hash);
        state = Storage.mergeStates(state, incoming);
        Storage.save(state);
        history.replaceState(null, "", window.location.href.split("#")[0]);
        setTimeout(() => toast("Lernstand aus Sync-Link übernommen & zusammengeführt ✓"), 300);
      } catch (e) {
        console.warn("Konnte Sync-Link nicht lesen:", e);
      }
    }

    // Auto-pull on startup, tab focus, and coming back online
    if (Sync && Sync.isConnected()) {
      Sync.syncNow(() => state, applyMergedState);
    }
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && Sync && Sync.isConnected()) {
        Sync.syncNow(() => state, applyMergedState);
      }
    });
    window.addEventListener("online", () => {
      if (Sync && Sync.isConnected()) {
        Sync.syncNow(() => state, applyMergedState);
      }
    });

    // Theme toggle
    $btnTheme.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Global topic filter
    $topicFilter.addEventListener("change", (e) => {
      selectedTopic = e.target.value;
      if (currentView === "flashcards") buildFlashcardQueue();
      if (currentView === "quiz" && !quizActive) renderQuiz();
      if (currentView === "matching") matchActive = null;
      if (currentView === "drills") {
        drillIndex = 0;
        drillShowHint = false;
        drillChecked = null;
      }
      render();
    });

    // Export / Import JSON backup
    document.getElementById("btn-export").addEventListener("click", () => {
      Storage.exportJSON(state);
      toast("Lernstand als JSON gespeichert 💾");
    });

    document.getElementById("input-import").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== "object") throw new Error("Ungültige Datei");
          state = Storage.mergeStates(state, parsed);
          Storage.save(state);
          applyTheme(state.theme || "light");
          updateChrome();
          triggerAutoSync();
          render();
          toast("Lernstand erfolgreich zusammengeführt 📂");
        } catch (err) {
          toast("Fehler beim Laden der Backup-Datei!");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Keyboard shortcuts for Flashcards Studio
    document.addEventListener("keydown", (e) => {
      if (currentView !== "flashcards") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      if (!fcQueue[fcIndex]) return;

      if (e.code === "Space") {
        e.preventDefault();
        fcFlipped = !fcFlipped;
        renderFlashcards();
      } else if (e.key.toLowerCase() === "h" && !fcFlipped) {
        fcShowHint = true;
        renderFlashcards();
      } else if (fcFlipped && ["1", "2", "3", "4"].includes(e.key)) {
        const map = { 1: "again", 2: "hard", 3: "good", 4: "easy" };
        rateCurrentCard(map[e.key]);
      }
    });

    // PWA Service Worker registration & Install prompt (only over HTTPS / localhost)
    if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("Service Worker Registrierung fehlgeschlagen:", err);
      });
    }

    let deferredInstallPrompt = null;
    const $installBtn = document.getElementById("btn-install-pwa");
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if ($installBtn) $installBtn.style.display = "inline-flex";
    });
    if ($installBtn) {
      $installBtn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          toast("App wird installiert 📲");
          $installBtn.style.display = "none";
        }
        deferredInstallPrompt = null;
      });
    }
    window.addEventListener("appinstalled", () => {
      if ($installBtn) $installBtn.style.display = "none";
      toast("AP2 Trainer wurde als App installiert ✓");
    });

    updateChrome();
    render();
  }

  init();
})();
