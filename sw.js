/* Service Worker — cache lõi để luận offline (web + hỗ trợ PWA) */
const CACHE = "tuvi-core-v132";
const PRECACHE = [
  "./",
  "./index.html",
  "./dieu-khoan",
  "./bao-mat",
  "./mien-tru",
  "./style.css",
  "./bat-tu-engine.js",
  "./bat-tu-luan.js",
  "./manifest.webmanifest",
  "./offline-net.js",
  "./native-bridge.js",
  "./script.js",
  "./palace-meta.js",
  "./menh-than.js",
  "./dai-van.js",
  "./stars.js",
  "./luu-nien.js",
  "./luu-nguyet.js",
  "./birth-form.js",
  "./van-nien.js",
  "./kinh-dich-engine.js",
  "./co-hoc-tools.js",
  "./xin-xam.js",
  "./knowledge/quan-am-xam.js",
  "./dich-quai.js",
  "./van-footer.js",
  "./accuracy-check.js",
  "./decor.js",
  "./relax-mode.js",
  "./supabase-config.js",
  "./site-presence.js",
  "./luan-cung.js",
  "./luan-dai-van.js",
  "./luan-tieu-van.js",
  "./luan-luu-nguyet.js",
  "./luan-extra-modes.js",
  "./luan-path-nav.js",
  "./luan-cong-dong.js",
  "./chart-export.js",
  "./knowledge/kinh-dich-luan.js",
  "./knowledge/menh-vtl-synth-rules.js",
  "./knowledge/cung-vtl-synth-rules.js",
  "./knowledge/dai-van-vtl-han-rules.js",
  "./knowledge/npa1953-han-rules.js",
  "./knowledge/npa1953-cach-tat-rules.js",
  "./knowledge/vtl-star-plain.js",
  "./assets/logo.svg",
  "./assets/ngoc-ty.png",
  "./assets/vendor/html2canvas.min.js",
  "./assets/fonts/fonts.css"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

function isFreshAsset(url, req) {
  if (req.mode === "navigate") return true;
  if (url.pathname.endsWith("/sw.js")) return false;
  return /\.(html|js|css|svg)$/.test(url.pathname) || url.pathname.endsWith("/");
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.pathname.endsWith("/sw.js")) return;
  if (
    url.hostname.includes("supabase.co") ||
    url.hostname.includes("googleapis.com") ||
    url.hostname.includes("gstatic.com") ||
    url.hostname.includes("jsdelivr.net") ||
    url.hostname.includes("unsplash.com")
  ) {
    return;
  }

  if (isFreshAsset(url, req)) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type !== "opaque") {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (!res || res.status !== 200 || res.type === "opaque") return res;
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
