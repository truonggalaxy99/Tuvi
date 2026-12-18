/* Chế độ thư giãn — chỉ desktop. Nền động phía sau lá số. */
(function () {
  const DESKTOP = "(min-width: 821px)";
  const KEY = "tuvi-relax";
  const SCENES = ["mua", "gio", "tuyet"];

  const toggle = document.getElementById("relaxToggle");
  const caret = document.getElementById("relaxCaret");
  const scenes = document.getElementById("relaxScenes");
  const root = document.getElementById("relaxSwitch");
  if (!toggle || !caret || !scenes || !root) return;

  const desktopQuery = window.matchMedia(DESKTOP);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let on = false;
  let scene = "mua";
  let stage = null;
  let canvas = null;
  let veil = null;
  let ctx = null;
  let raf = 0;
  let drops = [];
  let clouds = [];
  let flash = 0;
  let nextFlash = 0;

  function readSaved() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || "{}");
      return {
        on: !!data.on,
        scene: SCENES.includes(data.scene) ? data.scene : "mua"
      };
    } catch (err) {
      return { on: false, scene: "mua" };
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ on, scene }));
    } catch (err) {
      /* giữ trong phiên nếu trình duyệt chặn lưu */
    }
  }

  function desktop() {
    return desktopQuery.matches;
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function makeField() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = scene === "tuyet" ? 90 : scene === "gio" ? 70 : 160;
    drops = [];
    for (let i = 0; i < count; i += 1) {
      drops.push(spawnDrop(w, h, true));
    }
    clouds = [];
    const cloudCount = scene === "tuyet" ? 4 : 6;
    for (let i = 0; i < cloudCount; i += 1) {
      clouds.push({
        x: rand(-200, w),
        y: rand(0, h * 0.55),
        rx: rand(140, 320),
        ry: rand(36, 80),
        speed: scene === "gio" ? rand(28, 56) : rand(8, 18),
        alpha: rand(0.08, 0.2)
      });
    }
    nextFlash = performance.now() + rand(7000, 14000);
  }

  function spawnDrop(w, h, anywhere) {
    if (scene === "tuyet") {
      return {
        x: rand(0, w),
        y: anywhere ? rand(-h, h) : rand(-40, -8),
        r: rand(1.1, 3.2),
        vy: rand(18, 46),
        drift: rand(-18, 18),
        phase: rand(0, Math.PI * 2)
      };
    }
    const wind = scene === "gio";
    return {
      x: rand(-40, w + 40),
      y: anywhere ? rand(-h, h) : rand(-80, -10),
      len: wind ? rand(28, 70) : rand(12, 26),
      vy: wind ? rand(80, 160) : rand(420, 720),
      vx: wind ? rand(220, 420) : rand(40, 90)
    };
  }

  function ensureStage() {
    if (stage) return;
    stage = document.createElement("canvas");
    stage.className = "relax-stage";
    stage.setAttribute("aria-hidden", "true");
    veil = document.createElement("div");
    veil.className = "relax-veil";
    veil.setAttribute("aria-hidden", "true");
    document.body.prepend(veil);
    document.body.prepend(stage);
    canvas = stage;
    ctx = canvas.getContext("2d");
    resize();
  }

  function resize() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
    canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeField();
  }

  function sky(w, h) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    if (scene === "tuyet") {
      g.addColorStop(0, "#243044");
      g.addColorStop(0.45, "#3d4c5c");
      g.addColorStop(1, "#6d7c86");
    } else if (scene === "gio") {
      g.addColorStop(0, "#141820");
      g.addColorStop(0.4, "#2a313c");
      g.addColorStop(1, "#4a4338");
    } else {
      g.addColorStop(0, "#12161c");
      g.addColorStop(0.42, "#1c2833");
      g.addColorStop(1, "#24343a");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function drawClouds(w, dt) {
    clouds.forEach((cloud) => {
      cloud.x += cloud.speed * dt;
      if (cloud.x - cloud.rx > w + 40) cloud.x = -cloud.rx - 40;
      ctx.fillStyle = `rgba(210, 214, 220, ${cloud.alpha})`;
      ctx.beginPath();
      ctx.ellipse(cloud.x, cloud.y, cloud.rx, cloud.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawDrops(w, h, dt, now) {
    drops.forEach((drop) => {
      if (scene === "tuyet") {
        drop.y += drop.vy * dt;
        drop.x += Math.sin(now / 700 + drop.phase) * drop.drift * dt;
        if (drop.y > h + 8) {
          const next = spawnDrop(w, h, false);
          drop.x = next.x;
          drop.y = next.y;
          drop.r = next.r;
          drop.vy = next.vy;
        }
        ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
        ctx.beginPath();
        ctx.arc(drop.x, drop.y, drop.r, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      drop.x += drop.vx * dt;
      drop.y += drop.vy * dt;
      if (drop.y > h + 20 || drop.x > w + 80) {
        const next = spawnDrop(w, h, false);
        drop.x = next.x;
        drop.y = next.y;
        drop.len = next.len;
        drop.vx = next.vx;
        drop.vy = next.vy;
      }
      ctx.strokeStyle = scene === "gio"
        ? "rgba(226, 222, 210, 0.4)"
        : "rgba(210, 226, 232, 0.72)";
      ctx.lineWidth = scene === "gio" ? 1.6 : 1.15;
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      if (scene === "gio") {
        ctx.lineTo(drop.x + drop.len * 1.6, drop.y + drop.len * 0.22);
      } else {
        ctx.lineTo(drop.x + drop.len * 0.22, drop.y + drop.len);
      }
      ctx.stroke();
    });
  }

  function drawFlash(w, h, now) {
    if (scene !== "mua") return;
    if (flash <= 0 && now > nextFlash) {
      flash = 1;
      nextFlash = now + rand(9000, 16000);
    }
    if (flash <= 0) return;
    flash = Math.max(0, flash - 0.04);
    const glow = ctx.createRadialGradient(w * 0.72, h * 0.08, 10, w * 0.7, h * 0.2, w * 0.55);
    glow.addColorStop(0, `rgba(226, 234, 242, ${0.22 * flash})`);
    glow.addColorStop(1, "rgba(226, 234, 242, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  }

  let last = 0;
  function frame(now) {
    raf = window.requestAnimationFrame(frame);
    if (!ctx) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const w = window.innerWidth;
    const h = window.innerHeight;
    sky(w, h);
    drawClouds(w, dt);
    drawDrops(w, h, dt, now);
    drawFlash(w, h, now);
    if (reduceMotion.matches) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function start() {
    if (!desktop()) return;
    ensureStage();
    document.documentElement.classList.add("is-relax");
    makeField();
    if (!raf) {
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
  }

  function stop() {
    document.documentElement.classList.remove("is-relax");
    if (raf) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
    if (stage) {
      stage.remove();
      stage = null;
      canvas = null;
      ctx = null;
    }
    if (veil) {
      veil.remove();
      veil = null;
    }
  }

  function closeMenu() {
    scenes.hidden = true;
    caret.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    if (!desktop()) return;
    scenes.hidden = false;
    caret.setAttribute("aria-expanded", "true");
  }

  function paintUi() {
    const active = on && desktop();
    toggle.setAttribute("aria-checked", active ? "true" : "false");
    scenes.querySelectorAll("button").forEach((btn) => {
      btn.setAttribute("aria-checked", btn.dataset.scene === scene ? "true" : "false");
    });
    if (!desktop()) closeMenu();
    if (active) start();
    else {
      closeMenu();
      stop();
    }
  }

  function setOn(next) {
    on = !!next && desktop();
    save();
    paintUi();
  }

  function setScene(next) {
    if (!SCENES.includes(next)) return;
    scene = next;
    save();
    if (on && desktop()) makeField();
    paintUi();
  }

  toggle.addEventListener("click", () => {
    if (!desktop()) return;
    setOn(!on);
  });

  caret.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!desktop()) return;
    if (caret.getAttribute("aria-expanded") === "true") closeMenu();
    else openMenu();
  });

  scenes.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-scene]");
    if (!btn || !desktop()) return;
    setScene(btn.dataset.scene);
    if (!on) setOn(true);
    closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (scenes.hidden) return;
    if (root.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  desktopQuery.addEventListener("change", () => {
    if (!desktop()) {
      stop();
      closeMenu();
      toggle.setAttribute("aria-checked", "false");
      return;
    }
    paintUi();
  });

  window.addEventListener("resize", () => {
    if (on && desktop() && canvas) resize();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      return;
    }
    if (on && desktop() && canvas && !raf) {
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
  });

  const saved = readSaved();
  scene = saved.scene;
  on = saved.on;
  paintUi();
})();
