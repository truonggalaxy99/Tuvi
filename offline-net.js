/* =========================================================
   OFFLINE / ONLINE — luận local, cộng đồng cần mạng
========================================================= */

(() => {
  "use strict";

  const listeners = new Set();
  let online = typeof navigator !== "undefined" ? navigator.onLine !== false : true;

  function emit() {
    document.documentElement.classList.toggle("is-offline", !online);
    document.body?.classList.toggle("is-offline", !online);
    listeners.forEach((fn) => {
      try {
        fn(online);
      } catch {
        /* ignore */
      }
    });
    document.dispatchEvent(
      new CustomEvent("tuvi:net", { detail: { online } })
    );
  }

  function setOnline(v) {
    const next = !!v;
    if (next === online) return;
    online = next;
    emit();
  }

  function on(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  async function refreshFromCapacitor() {
    try {
      const Cap = window.Capacitor;
      if (!Cap?.Plugins?.Network) return false;
      const st = await Cap.Plugins.Network.getStatus();
      setOnline(!!st?.connected);
      return true;
    } catch {
      return false;
    }
  }

  function bindBrowser() {
    window.addEventListener("online", () => setOnline(true));
    window.addEventListener("offline", () => setOnline(false));
  }

  async function bindCapacitor() {
    try {
      const Cap = window.Capacitor;
      const Net = Cap?.Plugins?.Network;
      if (!Net) return;
      await refreshFromCapacitor();
      Net.addListener("networkStatusChange", (st) => {
        setOnline(!!st?.connected);
      });
    } catch {
      /* ignore */
    }
  }

  function offlineCommunityHtml() {
    return `<div class="cd-rail-head"><h2>Cộng đồng</h2></div>
      <div class="cd-offline-box">
        <strong>Đang offline</strong>
        <p>Lá số &amp; luận vẫn dùng bình thường. Chat / forum cần kết nối mạng.</p>
      </div>`;
  }

  window.TuviNet = {
    isOnline: () => online,
    on,
    refresh: refreshFromCapacitor,
    offlineCommunityHtml
  };

  bindBrowser();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      emit();
      bindCapacitor();
    });
  } else {
    emit();
    bindCapacitor();
  }
})();
