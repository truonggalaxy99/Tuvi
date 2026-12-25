/* Xin xăm Quan Âm — 32 quẻ. Dữ liệu chỉ tải khi mở ống. */
(function () {
  const DATA_SRC =
    (document.currentScript && document.currentScript.dataset.xamSrc) ||
    "knowledge/quan-am-xam.js";

  const COIN = {
    DDDDD: 1, DAAAA: 2, ADAAA: 3, AADAA: 4, AAADA: 5, AAAAD: 6,
    DDAAA: 7, DADAA: 8, DAAAD: 9, DAADA: 10, ADDAD: 11, ADADA: 12,
    ADAAD: 13, AADDA: 14, AADAD: 15, AAADD: 16, DDDAA: 17, DDADA: 18,
    DDAAD: 19, DADDA: 20, DAADD: 21, DADAD: 22, ADDDA: 23, ADDAA: 24,
    ADADD: 25, AADDD: 26, ADDDD: 27, DDDAD: 28, DDADD: 29, DDDDA: 30,
    DADDD: 31, AAAAA: 32
  };
  const faces = [true, true, true, true, true];

  const ui = {};
  const cards = new Map();
  let dataPromise = null;
  let listening = false;
  let busy = false;
  let motion = null;

  function lots() {
    return window.QuanAmXam && window.QuanAmXam.lots;
  }

  function ensureData() {
    if (lots()) return Promise.resolve(lots());
    if (!dataPromise) {
      dataPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = DATA_SRC;
        s.onload = () => (lots() ? resolve(lots()) : reject(new Error("xam")));
        s.onerror = () => {
          dataPromise = null;
          reject(new Error("xam"));
        };
        document.head.appendChild(s);
      });
    }
    return dataPromise;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function reduceMotion() {
    if (motion !== null) return motion;
    try {
      motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (err) {
      motion = false;
    }
    return motion;
  }

  function ensure() {
    let modal = document.getElementById("xamModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "xamModal";
    modal.className = "co-tool-modal xam-modal";
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<div class="co-tool-modal-backdrop" data-close-xam tabindex="-1"></div>' +
      '<div class="co-tool-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="xamTitle">' +
      '<button type="button" class="co-tool-modal-close" data-close-xam aria-label="Đóng">×</button>' +
      '<h2 id="xamTitle" class="co-tool-modal-title">Xin xăm Quan Âm</h2>' +
      '<div id="xamBody" class="co-tool-modal-body"></div>' +
      "</div>";
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close-xam]")) close();
    });
    return modal;
  }

  function close() {
    const modal = document.getElementById("xamModal");
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-visible");
    document.body.classList.remove("is-xam-modal");
    if (listening) {
      document.removeEventListener("keydown", onKey);
      listening = false;
    }
    window.setTimeout(() => {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
    }, reduceMotion() ? 0 : 260);
  }

  function onKey(e) {
    if (e.key === "Escape") close();
  }

  function shell() {
    return (
      '<p class="xam-lead">Nghĩ một việc, rồi gieo 5 đồng. Mặt chữ là dương, mặt trơn là âm. Đọc từ trái sang phải.</p>' +
      '<label class="xam-label" for="xamViec">Việc muốn hỏi</label>' +
      '<textarea id="xamViec" class="xam-viec" rows="2" maxlength="160" placeholder="Ví dụ: công việc năm nay, một mối làm ăn, chuyện nhà…"></textarea>' +
      '<div class="xam-stage" aria-hidden="true">' +
      '<div class="xam-cup" id="xamCup">' +
      '<svg viewBox="0 0 88 108" aria-hidden="true">' +
      '<g fill="none" stroke="#c6a36a" stroke-width="2.3" stroke-linecap="round">' +
      '<path d="M27 50 20 16"/><path d="M34 52 31 8"/><path d="M44 52 45 5"/>' +
      '<path d="M54 52 60 11"/><path d="M61 50 70 20"/>' +
      "</g>" +
      '<path d="M24 52v34c0 11 8.2 18 20 18s20-7 20-18V52" fill="#7a301c" stroke="#edd9b0" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M32 64c1.5 16 5 28 12 28" fill="none" stroke="rgba(255,228,186,.45)" stroke-width="1.3" stroke-linecap="round"/>' +
      '<ellipse cx="44" cy="52" rx="20" ry="6.4" fill="#9a4630" stroke="#f4e4c4" stroke-width="1.3"/>' +
      '<ellipse cx="44" cy="51.2" rx="11.5" ry="3" fill="#542014"/>' +
      "</svg></div></div>" +
      '<div class="xam-coins" id="xamCoins" role="group" aria-label="Năm đồng xu"></div>' +
      '<div class="xam-actions">' +
      '<button type="button" class="cd-btn cd-btn--primary" id="xamShake">Gieo 5 đồng</button>' +
      '<button type="button" class="cd-btn" id="xamRead">Xem thế này</button>' +
      "</div>" +
      '<form class="xam-lookup" id="xamLookup">' +
      '<label for="xamSo">Đã có số</label>' +
      '<input id="xamSo" inputmode="numeric" maxlength="2" placeholder="1–32">' +
      '<button type="submit" class="cd-btn">Xem</button>' +
      "</form>" +
      '<div id="xamCard" class="xam-card" hidden></div>' +
      '<p class="xam-note">Thơ chữ Hán theo lệ 32 quẻ Quan Âm. Phía dưới là bài dịch và lời giải để tham khảo.</p>'
    );
  }

  function block(cls, arr) {
    let html = '<div class="' + cls + '">';
    for (let i = 0; i < arr.length; i++) html += "<p>" + esc(arr[i]) + "</p>";
    return html + "</div>";
  }

  function cardParts(lot) {
    let parts = cards.get(lot.n);
    if (parts) return parts;
    const giai = lot.giai || [];
    let tail = '<section class="xam-part"><h4>Giải nghĩa</h4>';
    for (let i = 0; i < giai.length; i++) tail += "<p>" + esc(giai[i]) + "</p>";
    tail += "</section>";
    parts = [
      '<p class="xam-no">Xăm số ' + lot.n + "</p>" +
        '<p class="xam-rank xam-rank--' + esc(lot.r) + '">' + esc(lot.grade || "Trung bình") + "</p>" +
        "<h3>" + esc(lot.title) + "</h3>" +
        '<section class="xam-part"><h4>Thơ</h4>' +
        block("xam-han", lot.han) +
        block("xam-am", lot.am) +
        "</section>" +
        '<section class="xam-part"><h4>Dịch thơ</h4>' +
        block("xam-verse", lot.verse) +
        "</section>",
      tail
    ];
    cards.set(lot.n, parts);
    return parts;
  }

  function pattern() {
    let s = "";
    for (let i = 0; i < 5; i++) s += faces[i] ? "D" : "A";
    return s;
  }

  function paintCoins() {
    const root = ui.coins;
    if (!root) return;
    const buttons = root.children;
    for (let i = 0; i < 5; i++) {
      const btn = buttons[i];
      const chu = faces[i];
      btn.classList.toggle("is-chu", chu);
      btn.classList.toggle("is-tron", !chu);
      btn.setAttribute("aria-pressed", chu ? "true" : "false");
      btn.setAttribute("aria-label", "Đồng " + (i + 1) + (chu ? ", mặt chữ" : ", mặt trơn"));
      btn.querySelector("span").textContent = chu ? "Chữ" : "Trơn";
    }
  }

  function buildCoins() {
    const root = ui.coins;
    root.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "xam-coin";
      btn.innerHTML = "<span></span>";
      btn.addEventListener("click", () => {
        faces[i] = !faces[i];
        paintCoins();
      });
      root.appendChild(btn);
    }
    paintCoins();
  }

  function showLot(n, cast) {
    const list = lots();
    const lot = list && list[n - 1];
    const card = ui.card;
    if (!lot || !card) return;
    const viec = String(ui.viec?.value || "").trim();
    const parts = cardParts(lot);
    const castLine = cast
      ? '<p class="xam-cast">' + cast.split("").map((s) => (s === "D" ? "Chữ" : "Trơn")).join(" · ") + "</p>"
      : "";
    const ask = viec ? '<p class="xam-ask">Việc hỏi: ' + esc(viec) + "</p>" : "";
    card.hidden = false;
    card.innerHTML = parts[0] + castLine + ask + parts[1];
    card.scrollIntoView({ block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" });
  }

  function reveal(cast) {
    const n = COIN[cast];
    if (!n) return;
    showLot(n, cast);
  }

  function failLoad() {
    ui.cup?.classList.remove("is-shake");
    ui.coins?.classList.remove("is-toss");
    if (ui.card) {
      ui.card.hidden = false;
      ui.card.innerHTML = '<p class="xam-gloss">Chưa tải được bộ quẻ. Thử lại.</p>';
    }
    if (ui.shake) ui.shake.disabled = false;
    if (ui.read) ui.read.disabled = false;
    busy = false;
  }

  function shake() {
    if (busy) return;
    busy = true;
    if (ui.shake) ui.shake.disabled = true;
    if (ui.read) ui.read.disabled = true;
    const cup = ui.cup;
    cup?.classList.remove("is-shake");
    ui.coins?.classList.remove("is-toss");
    void cup?.offsetWidth;
    cup?.classList.add("is-shake");
    ui.coins?.classList.add("is-toss");
    const buf = new Uint8Array(1);
    crypto.getRandomValues(buf);
    const castBits = buf[0];
    const wait = reduceMotion() ? 0 : 900;
    ensureData().then(
      () => {
        window.setTimeout(() => {
          for (let i = 0; i < 5; i++) faces[i] = ((castBits >> i) & 1) === 1;
          paintCoins();
          cup?.classList.remove("is-shake");
          ui.coins?.classList.remove("is-toss");
          reveal(pattern());
          if (ui.shake) ui.shake.disabled = false;
          if (ui.read) ui.read.disabled = false;
          busy = false;
        }, wait);
      },
      failLoad
    );
  }

  function readCast() {
    if (busy) return;
    busy = true;
    ensureData().then(
      () => {
        reveal(pattern());
        busy = false;
      },
      failLoad
    );
  }

  function open() {
    const modal = ensure();
    const body = document.getElementById("xamBody");
    if (body && !body.dataset.ready) {
      body.innerHTML = shell();
      body.dataset.ready = "1";
      ui.viec = document.getElementById("xamViec");
      ui.card = document.getElementById("xamCard");
      ui.shake = document.getElementById("xamShake");
      ui.read = document.getElementById("xamRead");
      ui.cup = document.getElementById("xamCup");
      ui.coins = document.getElementById("xamCoins");
      ui.so = document.getElementById("xamSo");
      buildCoins();
      ui.shake?.addEventListener("click", shake);
      ui.read?.addEventListener("click", readCast);
      document.getElementById("xamLookup")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const n = Number(ui.so?.value);
        ensureData().then(
          (list) => {
            const max = list.length;
            if (!Number.isInteger(n) || n < 1 || n > max) {
              ui.card.hidden = false;
              ui.card.innerHTML = '<p class="xam-gloss">Nhập số xăm từ 1 đến ' + max + '.</p>';
              return;
            }
            showLot(n);
          },
          () => {
            ui.card.hidden = false;
            ui.card.innerHTML = '<p class="xam-gloss">Chưa tải được bộ quẻ. Thử lại.</p>';
          }
        );
      });
    }
    document.body.classList.add("is-xam-modal");
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    if (!listening) {
      document.addEventListener("keydown", onKey);
      listening = true;
    }
    ensureData();
    requestAnimationFrame(() => modal.classList.add("is-visible"));
  }

  window.XinXam = { open, close };
})();
