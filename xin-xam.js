/* Xin xăm Quan Âm — 32 quẻ, mỗi số một bài cố định. */
(function () {
  const RANKS = {
    tt: "Thượng thượng",
    t: "Thượng",
    tb: "Trung bình",
    h: "Hạ",
    hh: "Hạ hạ"
  };

  function lots() {
    return window.QuanAmXam && window.QuanAmXam.lots;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function reduceMotion() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (err) {
      return false;
    }
  }

  function count() {
    const list = lots();
    return list && list.length ? list.length : 32;
  }

  function roll() {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return (buf[0] % count()) + 1;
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
    document.removeEventListener("keydown", onKey);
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
      '<p class="xam-lead">Nghĩ một việc, rồi lắc. Ống có 32 quẻ, số nào ra đúng quẻ ấy.</p>' +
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
      '<div class="xam-actions">' +
      '<button type="button" class="cd-btn cd-btn--primary" id="xamShake">Lắc ống xăm</button>' +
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

  function cardHtml(lot, viec) {
    const rank = lot.grade || RANKS[lot.r] || "Trung bình";
    const block = (cls, arr) =>
      '<div class="' + cls + '">' +
      (arr || []).map((line) => "<p>" + esc(line) + "</p>").join("") +
      "</div>";
    const ask = viec
      ? '<p class="xam-ask">Việc hỏi: ' + esc(viec) + "</p>"
      : "";
    const giai = (lot.giai || [lot.gloss])
      .map((p) => "<p>" + esc(p) + "</p>")
      .join("");
    return (
      '<p class="xam-no">Xăm số ' + lot.n + "</p>" +
      '<p class="xam-rank xam-rank--' + esc(lot.r) + '">' + esc(rank) + "</p>" +
      "<h3>" + esc(lot.title) + "</h3>" +
      '<section class="xam-part"><h4>Thơ</h4>' +
      block("xam-han", lot.han) +
      block("xam-am", lot.am) +
      "</section>" +
      '<section class="xam-part"><h4>Dịch thơ</h4>' +
      block("xam-verse", lot.verse) +
      "</section>" +
      ask +
      '<section class="xam-part"><h4>Giải nghĩa</h4>' + giai + "</section>"
    );
  }

  function showLot(n) {
    const list = lots();
    const lot = list && list[n - 1];
    const card = document.getElementById("xamCard");
    if (!lot || !card) return;
    const viec = String(document.getElementById("xamViec")?.value || "").trim();
    card.hidden = false;
    card.innerHTML = cardHtml(lot, viec);
    card.scrollIntoView({ block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" });
  }

  let busy = false;

  function shake() {
    if (busy) return;
    const list = lots();
    if (!list || !list.length) return;
    busy = true;
    const btn = document.getElementById("xamShake");
    const cup = document.getElementById("xamCup");
    if (btn) btn.disabled = true;
    cup?.classList.remove("is-shake");
    void cup?.offsetWidth;
    cup?.classList.add("is-shake");
    const n = roll();
    window.setTimeout(() => {
      cup?.classList.remove("is-shake");
      showLot(n);
      if (btn) btn.disabled = false;
      busy = false;
    }, reduceMotion() ? 0 : 1400);
  }

  function open() {
    const modal = ensure();
    const body = document.getElementById("xamBody");
    if (body && !body.dataset.ready) {
      body.innerHTML = shell();
      body.dataset.ready = "1";
      body.querySelector("#xamShake")?.addEventListener("click", shake);
      body.querySelector("#xamLookup")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const n = Number(document.getElementById("xamSo")?.value);
        const max = count();
        if (!Number.isInteger(n) || n < 1 || n > max) {
          const card = document.getElementById("xamCard");
          if (card) {
            card.hidden = false;
            card.innerHTML = '<p class="xam-gloss">Nhập số xăm từ 1 đến ' + max + '.</p>';
          }
          return;
        }
        showLot(n);
      });
    }
    document.body.classList.add("is-xam-modal");
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => modal.classList.add("is-visible"));
  }

  window.XinXam = { open, close };
})();
