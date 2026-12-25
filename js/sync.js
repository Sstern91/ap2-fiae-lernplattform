/* ==========================================================================
   AP2 FIAE Lernplattform – Cross-Device Cloud-Sync (Privater GitHub Gist)
   Speichert den Token NUR lokal im Browser (separater localStorage-Key),
   synchronisiert automatisch & konfliktfrei zwischen Handy und PC.
   ========================================================================== */

window.AP2Sync = (function () {
  const CONFIG_KEY = "ap2_fiae_sync_config_v1";
  const GIST_FILENAME = "ap2_fiae_lernstand.json";
  const GIST_DESCRIPTION = "AP2 FIAE Lernplattform – Synchronisierter Lernstand (Privat)";
  const API_BASE = "https://api.github.com";

  let status = "disconnected"; // 'disconnected' | 'syncing' | 'synced' | 'error' | 'offline'
  let lastError = "";
  let debounceTimer = null;
  let listeners = [];

  function loadConfig() {
    try {
      const raw = localStorage.getItem(CONFIG_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.token ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function saveConfig(cfg) {
    try {
      if (!cfg) localStorage.removeItem(CONFIG_KEY);
      else localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
    } catch (e) {
      console.warn("Sync-Config konnte nicht gespeichert werden:", e);
    }
  }

  function isConnected() {
    const cfg = loadConfig();
    return Boolean(cfg && cfg.token && cfg.gistId);
  }

  function getStatus() {
    const cfg = loadConfig();
    return {
      status: !cfg ? "disconnected" : status,
      lastError,
      username: cfg ? cfg.username : null,
      gistId: cfg ? cfg.gistId : null,
      lastSyncAt: cfg ? cfg.lastSyncAt : null
    };
  }

  function setStatus(newStatus, errMsg) {
    status = newStatus;
    lastError = errMsg || "";
    const snap = getStatus();
    listeners.forEach((fn) => {
      try { fn(snap); } catch (e) { /* ignore */ }
    });
  }

  function onStatusChange(fn) {
    listeners.push(fn);
  }

  async function ghRequest(path, token, opts) {
    const res = await fetch(`${API_BASE}${path}`, Object.assign({
      headers: {
        "Accept": "application/vnd.github+json",
        "Authorization": `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json"
      }
    }, opts || {}));

    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try {
        const body = await res.json();
        if (body && body.message) detail = `${res.status}: ${body.message}`;
      } catch (e) { /* ignore */ }
      throw new Error(detail);
    }
    return res.json();
  }

  // Find existing private sync gist by filename
  async function findExistingGist(token) {
    const gists = await ghRequest("/gists?per_page=100", token, { method: "GET" });
    if (!Array.isArray(gists)) return null;
    return gists.find((g) => g.files && g.files[GIST_FILENAME]) || null;
  }

  async function readGistState(token, gistId) {
    const gist = await ghRequest(`/gists/${gistId}`, token, { method: "GET" });
    const file = gist && gist.files && gist.files[GIST_FILENAME];
    if (!file) return null;
    let content = file.content;
    if (file.truncated && file.raw_url) {
      const r = await fetch(file.raw_url);
      content = await r.text();
    }
    if (!content) return null;
    return JSON.parse(content);
  }

  async function writeGistState(token, gistId, stateObj) {
    const payload = JSON.stringify(window.AP2Storage.stripForSync(stateObj), null, 2);
    const body = JSON.stringify({
      description: GIST_DESCRIPTION,
      files: {
        [GIST_FILENAME]: { content: payload }
      }
    });

    if (gistId) {
      const updated = await ghRequest(`/gists/${gistId}`, token, { method: "PATCH", body });
      return updated.id;
    } else {
      const created = await ghRequest("/gists", token, {
        method: "POST",
        body: JSON.stringify({
          description: GIST_DESCRIPTION,
          public: false,
          files: {
            [GIST_FILENAME]: { content: payload }
          }
        })
      });
      return created.id;
    }
  }

  // First-time connection on PC or mobile: verifies token, auto-discovers existing Gist or creates one, merges!
  async function connect(rawToken, getLocalState, applyMergedState) {
    const token = String(rawToken || "").trim();
    if (!token) throw new Error("Bitte einen GitHub-Token eingeben.");

    setStatus("syncing");
    try {
      const user = await ghRequest("/user", token, { method: "GET" });
      const existing = await findExistingGist(token);
      const local = getLocalState();
      let merged = local;
      let gistId = null;

      if (existing) {
        gistId = existing.id;
        const remote = await readGistState(token, gistId);
        if (remote) {
          merged = window.AP2Storage.mergeStates(local, remote);
        }
        await writeGistState(token, gistId, merged);
      } else {
        gistId = await writeGistState(token, null, local);
      }

      const cfg = {
        token,
        gistId,
        username: user.login || "GitHub",
        lastSyncAt: new Date().toISOString()
      };
      saveConfig(cfg);
      applyMergedState(merged);
      setStatus("synced");
      return cfg;
    } catch (err) {
      setStatus("error", err.message);
      throw err;
    }
  }

  // Pull -> Merge -> Push
  async function syncNow(getLocalState, applyMergedState) {
    const cfg = loadConfig();
    if (!cfg || !cfg.token || !cfg.gistId) return false;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setStatus("offline", "Offline – wird automatisch synchronisiert, sobald du wieder online bist.");
      return false;
    }

    setStatus("syncing");
    try {
      const local = getLocalState();
      const remote = await readGistState(cfg.token, cfg.gistId);
      const merged = remote ? window.AP2Storage.mergeStates(local, remote) : local;
      await writeGistState(cfg.token, cfg.gistId, merged);

      cfg.lastSyncAt = new Date().toISOString();
      saveConfig(cfg);
      applyMergedState(merged);
      setStatus("synced");
      return true;
    } catch (err) {
      setStatus("error", err.message);
      return false;
    }
  }

  function scheduleAutoSync(getLocalState, applyMergedState) {
    if (!isConnected()) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      syncNow(getLocalState, applyMergedState);
    }, 2200);
  }

  function disconnect() {
    if (debounceTimer) clearTimeout(debounceTimer);
    saveConfig(null);
    setStatus("disconnected");
  }

  // Initialize status from saved config on page load
  if (isConnected()) {
    status = "synced";
  }

  return {
    loadConfig,
    isConnected,
    getStatus,
    onStatusChange,
    connect,
    syncNow,
    scheduleAutoSync,
    disconnect
  };
})();
