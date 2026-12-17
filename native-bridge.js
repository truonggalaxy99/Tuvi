/* =========================================================
   NATIVE BRIDGE — Capacitor Android (app thật, không browser chrome)
========================================================= */

(() => {
  "use strict";

  function isNative() {
    try {
      return !!(window.Capacitor && window.Capacitor.isNativePlatform?.());
    } catch {
      return false;
    }
  }

  async function setup() {
    if (!isNative()) return;
    document.documentElement.classList.add("is-native-app");
    document.body?.classList.add("is-native-app");

    const Cap = window.Capacitor;
    const App = Cap?.Plugins?.App;
    const StatusBar = Cap?.Plugins?.StatusBar;
    const Splash = Cap?.Plugins?.SplashScreen;

    try {
      await StatusBar?.setBackgroundColor?.({ color: "#f7f1e4" });
      await StatusBar?.setStyle?.({ style: "DARK" });
    } catch {
      /* ignore */
    }

    try {
      await Splash?.hide?.();
    } catch {
      /* ignore */
    }

    // Nút Back Android: đóng sheet chat trước, rồi mới thoát
    try {
      App?.addListener?.("backButton", ({ canGoBack }) => {
        const sheet = document.getElementById("cdChatSheet");
        if (sheet && !sheet.hidden) {
          window.LuanCongDongEngine?.closeChatSheet?.();
          return;
        }
        if (canGoBack) {
          window.history.back();
          return;
        }
        App.exitApp?.();
      });
    } catch {
      /* ignore */
    }
  }

  window.TuviNative = { isNative };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup);
  } else {
    setup();
  }
})();
