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

  let skyKey = "";
  let skyGrad = null;

  function resize() {
    if (!canvas || !ctx) return;
    canvas.width = Math.max(1, window.innerWidth);
    canvas.height = Math.max(1, window.innerHeight);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    skyKey = "";
    makeField();
  }

  function sky(w, h) {
    const key = scene + ":" + w + "x" + h;
    if (key !== skyKey) {
      skyKey = key;
      skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      if (scene === "tuyet") {
        skyGrad.addColorStop(0, "#243044");
        skyGrad.addColorStop(0.45, "#3d4c5c");
        skyGrad.addColorStop(1, "#6d7c86");
      } else if (scene === "gio") {
        skyGrad.addColorStop(0, "#141820");
        skyGrad.addColorStop(0.4, "#2a313c");
        skyGrad.addColorStop(1, "#4a4338");
      } else {
        skyGrad.addColorStop(0, "#12161c");
        skyGrad.addColorStop(0.42, "#1c2833");
        skyGrad.addColorStop(1, "#24343a");
      }
    }
    ctx.fillStyle = skyGrad;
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
    const snow = scene === "tuyet";
    if (snow) ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    else {
      ctx.strokeStyle = scene === "gio"
        ? "rgba(226, 222, 210, 0.4)"
        : "rgba(210, 226, 232, 0.72)";
      ctx.lineWidth = scene === "gio" ? 1.6 : 1.15;
    }
    ctx.beginPath();
    for (let i = 0; i < drops.length; i += 1) {
      const drop = drops[i];
      if (snow) {
        drop.y += drop.vy * dt;
        drop.x += Math.sin(now / 700 + drop.phase) * drop.drift * dt;
        if (drop.y > h + 8) {
          const next = spawnDrop(w, h, false);
          drop.x = next.x;
          drop.y = next.y;
          drop.r = next.r;
          drop.vy = next.vy;
        }
        ctx.moveTo(drop.x + drop.r, drop.y);
        ctx.arc(drop.x, drop.y, drop.r, 0, Math.PI * 2);
        continue;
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
      ctx.moveTo(drop.x, drop.y);
      if (scene === "gio") ctx.lineTo(drop.x + drop.len * 1.6, drop.y + drop.len * 0.22);
      else ctx.lineTo(drop.x + drop.len * 0.22, drop.y + drop.len);
    }
    if (snow) ctx.fill();
    else ctx.stroke();
  }

  function drawFlash(w, h) {
    if (flash <= 0) return;
    flash = Math.max(0, flash - 0.04);
    const glow = ctx.createRadialGradient(w * 0.72, h * 0.08, 10, w * 0.7, h * 0.2, w * 0.55);
    glow.addColorStop(0, "rgba(226, 234, 242, " + (0.22 * flash) + ")");
    glow.addColorStop(1, "rgba(226, 234, 242, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  }

  let last = 0;
  let layoutWait = 0;
  function frame(now) {
    raf = window.requestAnimationFrame(frame);
    if (!ctx) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (on && !laidOut) {
      layoutWait += dt;
      if (layoutWait > 0.4) {
        layoutWait = 0;
        if (desktop() && chartReady()) enterLayout();
      }
    }
    sky(w, h);
    drawClouds(w, dt);
    drawDrops(w, h, dt, now);
    drawFlash(w, h);
    if (reduceMotion.matches) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  const EASE = "0.9s cubic-bezier(0.22, 1, 0.36, 1)";
  let laidOut = false;
  let layoutToken = 0;

  function chartEls() {
    return {
      chart: document.getElementById("chart"),
      stage: document.getElementById("chartStage"),
      panel: document.querySelector(".input-panel")
    };
  }

  function clearChartInline(chart, stage) {
    if (!chart) return;
    chart.style.transition = "";
    chart.style.width = "";
    chart.style.height = "";
    chart.style.marginLeft = "";
    chart.style.marginRight = "";
    chart.style.transform = "";
    chart.style.transformOrigin = "";
    chart.style.boxShadow = "";
    if (!stage) return;
    stage.style.transition = "";
    stage.style.height = "";
    stage.style.overflow = "";
  }

  function pinChartBox(chart, width, height) {
    chart.style.width = width + "px";
    chart.style.height = height + "px";
    chart.style.marginLeft = "0";
    chart.style.marginRight = "auto";
    chart.style.transformOrigin = "top left";
    chart.style.boxShadow = "0 16px 36px rgba(0, 0, 0, 0.28)";
  }

  function enterLayout() {
    if (laidOut || !desktop()) return;
    const { chart, stage } = chartEls();
    const palace = chart?.querySelector(".palace");
    if (!chart || !stage || !palace) {
      document.documentElement.classList.add("is-relax");
      return;
    }
    const from = chart.getBoundingClientRect();
    if (from.width < 40) return;
    const cell = palace.getBoundingClientRect();
    const scale = cell.width / from.width;
    laidOut = true;
    const token = ++layoutToken;
    const dur = reduceMotion.matches ? "0.01s linear" : EASE;
    pinChartBox(chart, from.width, from.height);
    chart.style.transition = "none";
    chart.style.transform = "none";
    stage.style.transition = "none";
    stage.style.overflow = "hidden";
    stage.style.height = from.height + "px";
    document.documentElement.classList.add("is-relax");
    const parked = chart.getBoundingClientRect();
    const tx = from.left - parked.left;
    const ty = from.top - parked.top;
    chart.style.transform = "translate(" + tx + "px, " + ty + "px) scale(1)";
    requestAnimationFrame(() => {
      if (token !== layoutToken) return;
      chart.style.transition = "transform " + dur + ", box-shadow " + dur;
      stage.style.transition = "height " + dur;
      chart.style.transform = "translate(0, 0) scale(" + scale + ")";
      stage.style.height = (from.height * scale) + "px";
      stage.style.setProperty("--relax-chart-w", Math.round(from.width * scale) + "px");
    });
  }

  function leaveLayout() {
    const { chart, stage, panel } = chartEls();
    if (!laidOut || !chart) {
      laidOut = false;
      document.documentElement.classList.remove("is-relax");
      clearChartInline(chart, stage);
      return;
    }
    laidOut = false;
    const token = ++layoutToken;
    const corner = chart.getBoundingClientRect();
    const dur = reduceMotion.matches ? "0.01s linear" : EASE;
    if (panel) panel.style.transition = "none";
    document.documentElement.classList.remove("is-relax");
    clearChartInline(chart, stage);
    const home = chart.getBoundingClientRect();
    pinChartBox(chart, home.width, home.height);
    chart.style.transition = "none";
    const parked = chart.getBoundingClientRect();
    const scale = corner.width / Math.max(home.width, 1);
    const tx = corner.left - parked.left;
    const ty = corner.top - parked.top;
    chart.style.transform = "translate(" + tx + "px, " + ty + "px) scale(" + scale + ")";
    if (stage) {
      stage.style.transition = "none";
      stage.style.overflow = "hidden";
      stage.style.height = corner.height + "px";
    }
    document.documentElement.classList.add("is-relax");
    if (panel) {
      void panel.offsetWidth;
      panel.style.transition = "";
    }
    requestAnimationFrame(() => {
      if (token !== layoutToken) return;
      document.documentElement.classList.remove("is-relax");
      chart.style.transition = "transform " + dur + ", box-shadow " + dur;
      if (stage) stage.style.transition = "height " + dur;
      const homeTx = home.left - parked.left;
      const homeTy = home.top - parked.top;
      chart.style.transform = "translate(" + homeTx + "px, " + homeTy + "px) scale(1)";
      chart.style.boxShadow = "0 14px 32px rgba(90, 70, 30, 0.14)";
      if (stage) stage.style.height = home.height + "px";
      const done = (event) => {
        if (event && event.propertyName !== "transform") return;
        if (token !== layoutToken) return;
        window.clearTimeout(fallback);
        clearChartInline(chart, stage);
        chart.removeEventListener("transitionend", done);
      };
      const fallback = window.setTimeout(done, reduceMotion.matches ? 50 : 1100);
      chart.addEventListener("transitionend", done);
    });
  }

  const audio = {
    ctx: null,
    master: null,
    nodes: [],
    thunder: 0,
    gen: 0
  };

  function bootAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audio.ctx) {
      audio.ctx = new AC();
      audio.master = audio.ctx.createGain();
      audio.master.gain.value = 0;
      audio.master.connect(audio.ctx.destination);
    }
    if (audio.ctx.state === "suspended") audio.ctx.resume();
    return audio.ctx;
  }

  let noise = null;
  function noiseBuffer() {
    if (noise && noise.sampleRate === audio.ctx.sampleRate) return noise;
    const rate = audio.ctx.sampleRate;
    const buffer = audio.ctx.createBuffer(1, rate * 2, rate);
    const data = buffer.getChannelData(0);
    let brown = 0;
    for (let i = 0; i < data.length; i += 1) {
      const white = Math.random() * 2 - 1;
      brown = (brown + 0.02 * white) / 1.02;
      data[i] = brown * 3.2;
    }
    noise = buffer;
    return buffer;
  }

  function bed(type, freq, q, level) {
    const src = audio.ctx.createBufferSource();
    src.buffer = noiseBuffer();
    src.loop = true;
    const filter = audio.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = audio.ctx.createGain();
    gain.gain.value = level;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(audio.master);
    src.start();
    audio.nodes.push(src);
    return gain;
  }

  function stopBeds() {
    window.clearTimeout(audio.thunder);
    audio.thunder = 0;
    audio.nodes.forEach((node) => {
      try { node.stop(); } catch (err) { /* oscillator or already stopped */ }
      try { node.disconnect(); } catch (err) { /* already gone */ }
    });
    audio.nodes = [];
  }

  function thunderStrike() {
    if (!audio.ctx || scene !== "mua") return;
    const t = audio.ctx.currentTime;
    const src = audio.ctx.createBufferSource();
    src.buffer = noiseBuffer();
    const filter = audio.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(140, t);
    filter.frequency.exponentialRampToValueAtTime(980, t + 0.12);
    filter.frequency.exponentialRampToValueAtTime(160, t + 1.5);
    const gain = audio.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.85, t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.3);
    const osc = audio.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(58, t);
    osc.frequency.exponentialRampToValueAtTime(34, t + 1.3);
    const rumble = audio.ctx.createGain();
    rumble.gain.setValueAtTime(0.0001, t);
    rumble.gain.exponentialRampToValueAtTime(0.45, t + 0.05);
    rumble.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(audio.master);
    osc.connect(rumble);
    rumble.connect(audio.master);
    const release = (node, extra) => {
      node.onended = () => {
        try { node.disconnect(); } catch (err) { /* already gone */ }
        extra.forEach((item) => {
          try { item.disconnect(); } catch (err) { /* already gone */ }
        });
      };
    };
    src.start(t);
    src.stop(t + 2.4);
    osc.start(t);
    osc.stop(t + 1.8);
    release(src, [filter, gain]);
    release(osc, [rumble]);
    flash = 1;
  }

  function armThunder() {
    window.clearTimeout(audio.thunder);
    if (scene !== "mua" || !on) return;
    audio.thunder = window.setTimeout(() => {
      thunderStrike();
      armThunder();
    }, 8000 + Math.random() * 9000);
  }

  function beginAudio() {
    if (!bootAudio()) return;
    audio.gen += 1;
    stopBeds();
    if (scene === "gio") {
      bed("lowpass", 680, 0.7, 0.55);
      bed("bandpass", 320, 0.4, 0.18);
    } else if (scene === "tuyet") {
      bed("lowpass", 520, 0.6, 0.22);
      bed("highpass", 2400, 0.5, 0.04);
    } else {
      bed("bandpass", 1400, 0.7, 0.42);
      bed("lowpass", 480, 0.5, 0.16);
      armThunder();
    }
    const now = audio.ctx.currentTime;
    audio.master.gain.cancelScheduledValues(now);
    audio.master.gain.setValueAtTime(audio.master.gain.value, now);
    audio.master.gain.linearRampToValueAtTime(0.5, now + 1.1);
  }

  function endAudio() {
    window.clearTimeout(audio.thunder);
    audio.thunder = 0;
    if (!audio.ctx || !audio.master) return;
    const gen = audio.gen;
    const now = audio.ctx.currentTime;
    audio.master.gain.cancelScheduledValues(now);
    audio.master.gain.setValueAtTime(audio.master.gain.value, now);
    audio.master.gain.linearRampToValueAtTime(0, now + 0.7);
    window.setTimeout(() => {
      if (gen !== audio.gen) return;
      stopBeds();
      if (audio.ctx && audio.ctx.state === "running") audio.ctx.suspend();
    }, 800);
  }

  const WEATHER_KEY = "tuvi-wx";
  const CITY_NAME = {
    "Hanoi": "Hà Nội",
    "Ha Noi": "Hà Nội",
    "Ho Chi Minh City": "TP. Hồ Chí Minh",
    "Ho Chi Minh": "TP. Hồ Chí Minh",
    "Haiphong": "Hải Phòng",
    "Hai Phong": "Hải Phòng",
    "Da Nang": "Đà Nẵng",
    "Danang": "Đà Nẵng",
    "Can Tho": "Cần Thơ",
    "Hue": "Huế",
    "Bien Hoa": "Biên Hòa",
    "Vung Tau": "Vũng Tàu",
    "Nam Dinh": "Nam Định",
    "Thai Nguyen": "Thái Nguyên",
    "Buon Ma Thuot": "Buôn Ma Thuột"
  };
  let weatherTimer = 0;
  let weatherToken = 0;

  function skyName(code) {
    const c = Number(code);
    if (c === 0) return "Trời quang";
    if (c === 1) return "Nắng nhẹ";
    if (c === 2) return "Có mây";
    if (c === 3) return "Nhiều mây";
    if (c === 45 || c === 48) return "Sương mù";
    if (c >= 51 && c <= 57) return "Mưa phùn";
    if (c >= 61 && c <= 67) return "Mưa";
    if (c >= 71 && c <= 77) return "Tuyết";
    if (c >= 80 && c <= 82) return "Mưa rào";
    if (c >= 85 && c <= 86) return "Mưa tuyết";
    if (c >= 95) return "Mưa dông";
    return "Thời tiết";
  }

  function placeName(raw) {
    const name = String(raw || "").trim();
    return CITY_NAME[name] || name;
  }

  function readWeatherCache() {
    try {
      const data = JSON.parse(sessionStorage.getItem(WEATHER_KEY) || "null");
      if (!data || Date.now() - data.at > 10 * 60 * 1000) return null;
      return data;
    } catch (err) {
      return null;
    }
  }

  function paintWeather(data) {
    const temp = document.getElementById("relaxWeatherTemp");
    const place = document.getElementById("relaxWeatherPlace");
    const sky = document.getElementById("relaxWeatherSky");
    const facts = document.getElementById("relaxWeatherFacts");
    if (!temp || !place || !sky || !facts || !data) return;
    temp.textContent = data.temp == null ? "—" : Math.round(data.temp) + "°";
    place.textContent = data.city || "Chưa rõ thành phố";
    sky.textContent = data.sky || "";
    const bits = [];
    if (data.apparent != null) bits.push("Cảm giác " + Math.round(data.apparent) + "°");
    if (data.humidity != null) bits.push("Ẩm " + Math.round(data.humidity) + "%");
    if (data.wind != null) bits.push("Gió " + Math.round(data.wind) + " km/h");
    if (data.low != null && data.high != null) {
      bits.push(Math.round(data.low) + "° – " + Math.round(data.high) + "°");
    }
    facts.textContent = bits.join("   ·   ");
  }

  async function locateByIp() {
    try {
      const res = await fetch("https://get.geojs.io/v1/ip/geo.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const lat = Number(data.latitude);
        const lon = Number(data.longitude);
        if (Number.isFinite(lat) && Number.isFinite(lon)) {
          return { lat, lon, city: placeName(data.city || data.region || data.country) };
        }
      }
    } catch (err) {}
    const res = await fetch("https://ipwho.is/", { cache: "no-store" });
    if (!res.ok) throw new Error("ip");
    const data = await res.json();
    if (!data.success) throw new Error("ip");
    return {
      lat: Number(data.latitude),
      lon: Number(data.longitude),
      city: placeName(data.city || data.region || data.country)
    };
  }

  async function loadWeather(force) {
    if (!desktop() || !on) return;
    const token = ++weatherToken;
    const cached = force ? null : readWeatherCache();
    if (cached) {
      paintWeather(cached);
      return;
    }
    const place = document.getElementById("relaxWeatherPlace");
    if (place) place.textContent = "Đang tìm vị trí theo mạng…";
    try {
      const where = await locateByIp();
      if (token !== weatherToken || !on) return;
      const url = "https://api.open-meteo.com/v1/forecast?latitude=" + where.lat +
        "&longitude=" + where.lon +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m" +
        "&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1";
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("wx");
      const data = await res.json();
      if (token !== weatherToken || !on) return;
      const current = data.current || {};
      const daily = data.daily || {};
      const next = {
        at: Date.now(),
        city: where.city,
        temp: current.temperature_2m,
        apparent: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        wind: current.wind_speed_10m,
        sky: skyName(current.weather_code),
        low: daily.temperature_2m_min && daily.temperature_2m_min[0],
        high: daily.temperature_2m_max && daily.temperature_2m_max[0]
      };
      sessionStorage.setItem(WEATHER_KEY, JSON.stringify(next));
      paintWeather(next);
    } catch (err) {
      if (token !== weatherToken) return;
      if (place) place.textContent = "Chưa đọc được thời tiết";
      const sky = document.getElementById("relaxWeatherSky");
      if (sky) sky.textContent = "Thử lại sau ít phút.";
    }
  }

  function watchWeather() {
    window.clearInterval(weatherTimer);
    loadWeather(false);
    weatherTimer = window.setInterval(() => loadWeather(true), 10 * 60 * 1000);
  }

  function chartReady() {
    const chart = document.getElementById("chart");
    if (!chart || chart.closest(".is-hidden")) return false;
    return chart.getBoundingClientRect().width > 40;
  }

  function start() {
    if (!desktop()) return;
    ensureStage();
    if (chartReady()) enterLayout();
    else document.documentElement.classList.add("is-relax");
    beginAudio();
    watchWeather();
    makeField();
    if (!raf) {
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
  }

  function stop() {
    endAudio();
    window.clearInterval(weatherTimer);
    weatherTimer = 0;
    weatherToken += 1;
    leaveLayout();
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
    paintUi();
  }

  const weatherRefresh = document.getElementById("relaxWeatherRefresh");
  if (weatherRefresh) {
    weatherRefresh.addEventListener("click", () => {
      if (!on || !desktop()) return;
      loadWeather(true);
    });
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

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    if (!on || !desktop() || !canvas) return;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 150);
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
