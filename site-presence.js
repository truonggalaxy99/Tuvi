/* =========================================================
   SITE PRESENCE — lượt truy cập + đang online (góc dưới trái)
========================================================= */

(() => {
  "use strict";

  const VISITOR_KEY = "tuvi-visitor-id";
  const SESSION_HIT_KEY = "tuvi-visit-counted";
  const HEARTBEAT_MS = 30000;
  const REFRESH_MS = 45000;

  let client = null;
  let clientTried = false;
  let heartbeatTimer = null;
  let refreshTimer = null;
  let visitorId = null;

  const el = {
    root: null,
    visits: null,
    online: null
  };

  function cfg() {
    return window.TuviSupabaseConfig || null;
  }

  function isConfigured() {
    return !!(cfg() && typeof cfg().configured === "function" && cfg().configured());
  }

  function ensureDom() {
    el.root = document.getElementById("sitePresence");
    el.visits = document.getElementById("siteVisitCount");
    el.online = document.getElementById("siteOnlineCount");
    return !!(el.root && el.visits && el.online);
  }

  function formatCount(n) {
    const v = Number(n);
    if (!Number.isFinite(v) || v < 0) return "—";
    if (v < 1000) return String(Math.floor(v));
    if (v < 10000) return (v / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    if (v < 1000000) return Math.floor(v / 1000) + "k";
    return (v / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }

  function setCounts(visits, online) {
    if (el.visits && visits != null) el.visits.textContent = formatCount(visits);
    if (el.online && online != null) el.online.textContent = formatCount(online);
  }

  function getVisitorId() {
    try {
      let id = localStorage.getItem(VISITOR_KEY);
      if (id && /^[0-9a-f-]{36}$/i.test(id)) return id;
      id =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
              const r = (Math.random() * 16) | 0;
              const v = c === "x" ? r : (r & 0x3) | 0x8;
              return v.toString(16);
            });
      localStorage.setItem(VISITOR_KEY, id);
      return id;
    } catch {
      return null;
    }
  }

  function loadSupabaseUmd() {
    return new Promise((resolve, reject) => {
      if (window.supabase?.createClient) {
        resolve(window.supabase);
        return;
      }
      const existing = document.querySelector('script[data-tuvi-supabase="1"]');
      if (existing) {
        existing.addEventListener("load", () =>
          window.supabase
            ? resolve(window.supabase)
            : reject(new Error("Supabase SDK lỗi"))
        );
        existing.addEventListener("error", () =>
          reject(new Error("Không tải được Supabase SDK"))
        );
        return;
      }
      const s = document.createElement("script");
      s.src =
        "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.93.3/dist/umd/supabase.min.js";
      s.async = true;
      s.dataset.tuviSupabase = "1";
      s.onload = () =>
        window.supabase
          ? resolve(window.supabase)
          : reject(new Error("Supabase SDK lỗi"));
      s.onerror = () => reject(new Error("Không tải được Supabase SDK"));
      document.head.appendChild(s);
    });
  }

  async function getClient() {
    if (client) return client;
    if (!isConfigured()) return null;
    if (clientTried && !client) return null;
    clientTried = true;
    const sb = await loadSupabaseUmd();
    const c = cfg();
    client = sb.createClient(c.url, c.anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
      }
    });
    return client;
  }

  async function bumpVisitIfNeeded(sb) {
    try {
      if (sessionStorage.getItem(SESSION_HIT_KEY) === "1") return null;
    } catch {
      /* ignore */
    }
    const { data, error } = await sb.rpc("bump_site_visit");
    if (error) throw error;
    try {
      sessionStorage.setItem(SESSION_HIT_KEY, "1");
    } catch {
      /* ignore */
    }
    return data;
  }

  async function heartbeat(sb) {
    if (!visitorId) return null;
    const { data, error } = await sb.rpc("touch_site_presence", {
      p_visitor_id: visitorId
    });
    if (error) throw error;
    return data;
  }

  async function snapshot(sb) {
    const { data, error } = await sb.rpc("get_site_presence_snapshot");
    if (error) throw error;
    const row = Array.isArray(data) ? data[0] : data;
    return {
      total: row?.total_visits ?? null,
      online: row?.online_count ?? null
    };
  }

  async function tick({ bump = false } = {}) {
    try {
      const sb = await getClient();
      if (!sb) return;

      let total = null;
      let online = null;

      if (bump) {
        try {
          const bumped = await bumpVisitIfNeeded(sb);
          if (bumped != null) total = bumped;
        } catch (err) {
          console.warn("[site-presence] bump", err?.message || err);
        }
      }

      try {
        online = await heartbeat(sb);
      } catch (err) {
        console.warn("[site-presence] heartbeat", err?.message || err);
      }

      if (total == null || online == null) {
        try {
          const snap = await snapshot(sb);
          if (total == null) total = snap.total;
          if (online == null) online = snap.online;
        } catch (err) {
          console.warn("[site-presence] snapshot", err?.message || err);
        }
      }

      setCounts(total, online);
    } catch (err) {
      console.warn("[site-presence]", err?.message || err);
    }
  }

  function start() {
    if (!ensureDom()) return;
    if (!isConfigured() || (window.TuviNet && !window.TuviNet.isOnline())) {
      el.root.hidden = true;
      return;
    }

    visitorId = getVisitorId();
    el.root.hidden = false;

    tick({ bump: true });

    clearInterval(heartbeatTimer);
    clearInterval(refreshTimer);
    heartbeatTimer = setInterval(() => tick(), HEARTBEAT_MS);
    refreshTimer = setInterval(() => tick(), REFRESH_MS);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") tick();
    });

    document.addEventListener("tuvi:net", (ev) => {
      if (!ev.detail?.online) {
        el.root.hidden = true;
        return;
      }
      el.root.hidden = false;
      tick({ bump: true });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
