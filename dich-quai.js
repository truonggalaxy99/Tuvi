/* Trang Dịch Quái — Kinh Phòng (Thế–Ứng · Nạp Giáp · Lục Thân/Thú) + luận hào */
(function () {
  "use strict";

  let lastState = null;

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function lunarText(y, m, d) {
    try {
      const lunar = window.BirthFormEngine?.solarToLunar?.(d, m, y);
      if (lunar) {
        const leap = lunar.leap ? " (nhuận)" : "";
        return `Âm ${lunar.day}/${lunar.month}${leap}/${lunar.year}`;
      }
    } catch (_) {}
    return "";
  }

  function lineVisual(yang, move) {
    if (yang) {
      return `<span class="dq-hao ${move ? "is-move" : ""}" aria-hidden="true"><i class="dq-hao-yang"></i></span>`;
    }
    return `<span class="dq-hao ${move ? "is-move" : ""}" aria-hidden="true"><i class="dq-hao-yin"></i><i class="dq-hao-yin"></i></span>`;
  }

  function hexCard(title, sub, lines, changing, badge) {
    const stack = [];
    for (let i = 5; i >= 0; i--) {
      stack.push(lineVisual(!!lines[i], !!(changing && changing[i])));
    }
    const badgeHtml = badge
      ? `<span class="dq-hex-badge">${esc(badge)}</span>`
      : "";
    return `
      <article class="dq-hex-card">
        ${badgeHtml}
        <div class="dq-hex-stack">${stack.join("")}</div>
        <h3>${esc(title)}</h3>
        <p>${esc(sub)}</p>
      </article>`;
  }

  function tableHtml(title, built) {
    /* built.rows: sơ→thượng; hiển thị thượng→sơ */
    const head = `
      <tr>
        <th>Hào</th><th>T/Ư</th><th>Lục Thân</th><th>Nạp Giáp</th><th>Lục Thú</th>
      </tr>`;
    const ordered = [...(built.rows || [])].reverse();
    const body = ordered
      .map((r) => {
        const cls = r.move ? ' class="is-move"' : "";
        const hao = r.yang ? "━" : "╍ ╍";
        return `<tr${cls}>
          <td>${hao}</td>
          <td>${esc(r.tu)}</td>
          <td>${esc(r.lucThan)}</td>
          <td>${esc(r.na)}</td>
          <td>${esc(r.lucThu)}</td>
        </tr>`;
      })
      .join("");
    return `
      <div class="dq-table-wrap">
        <h4>${esc(title)}</h4>
        <table class="dq-table">
          <thead>${head}</thead>
          <tbody>${body}</tbody>
        </table>
      </div>`;
  }

  function buildLuanHtml(analysis) {
    const parts =
      typeof window.KinhDichLuan?.buildLuan === "function"
        ? window.KinhDichLuan.buildLuan(analysis)
        : [];

    const cards = parts
      .map(
        (p) => `
      <article class="dq-luan-card">
        <h3>${esc(p.title)}</h3>
        <p class="dq-luan-body">${esc(p.body).replace(/\n/g, "<br>")}</p>
      </article>`
      )
      .join("");

    const q = analysis.form?.question || "";
    return `
      <section class="dq-luan" aria-label="Luận quẻ Kinh Dịch">
        <header class="dq-luan-head">
          <h2>Luận quẻ Kinh Dịch</h2>
        </header>
        <article class="dq-luan-card">
          <h3>Việc cần xem</h3>
          <p class="dq-question">${esc(q)}</p>
        </article>
        ${cards}
        <article class="dq-luan-card">
          <p class="dq-muted">Hệ Kinh Phòng (Bát cung · Thế–Ứng · Nạp Giáp · Lục Thân/Thú). Tham khảo cổ học — không thay quyết định thực tế.</p>
        </article>
      </section>`;
  }

  function ensureShell() {
    const col = document.querySelector(".chart-column");
    if (!col) return null;

    let stage = document.getElementById("chartStage");
    if (!stage) {
      stage = col.querySelector(".chart-stage");
      if (stage) stage.id = "chartStage";
    }

    let root = document.getElementById("dichQuai");
    if (!root) {
      root = document.createElement("div");
      root.id = "dichQuai";
      root.className = "dich-quai";
      root.hidden = true;
      if (stage?.nextSibling) {
        col.insertBefore(root, stage.nextSibling);
      } else {
        col.appendChild(root);
      }
    }
    return { col, stage, root };
  }

  function renderPage(analysis, when, lunar) {
    const { form, cast, primary, changed, mutual, day, term, method } = analysis;
    const moveN = (cast.changing || []).filter(Boolean).length;
    const palaceSub = `Hạ ${primary.lower.name} · Thượng ${primary.upper.name} · Cung ${primary.meta.palace} · ${primary.meta.genLabel} · Thế ${primary.meta.shi}`;
    const termLine = term
      ? ` · ${term.term} · tháng kiến ${term.monthChi}`
      : "";
    const mutualLines = (mutual.rows || []).map((r) => (r.yang ? 1 : 0));

    return `
      <div class="dq-sheet">
        <header class="dq-head">
          <div class="dq-head-main">
            <h1>TRANG DỊCH QUÁI</h1>
            <p><strong>Thời gian lập quẻ:</strong> ${esc(when)}${lunar ? ` · ${esc(lunar)}` : ""} · ngày ${esc(day.can)} ${esc(day.chi)}${esc(termLine)}</p>
            <p><strong>Phương pháp:</strong> ${esc(method || "Gieo 3 đồng (Kinh Phòng)")}</p>
            <p><strong>Việc cần xem:</strong> <span class="dq-q">${esc(form.question)}</span></p>
          </div>
        </header>

        <p class="dq-hex-legend">Một lần gieo = <strong>một quẻ</strong> (6 hào = 2 quái đơn). Hai ô bên là <strong>Hỗ</strong> và <strong>Biến</strong> của cùng quẻ đó${moveN ? ` · ${moveN} hào động` : " · không hào động"}.</p>

        <section class="dq-hex-row" aria-label="Quẻ chính, hỗ và biến">
          ${hexCard(primary.name, palaceSub, cast.lines, cast.changing, "1. Chính")}
          ${hexCard(mutual.name, `Khí giữa cuộc · cung ${mutual.meta.palace}`, mutualLines, null, "2. Hỗ")}
          ${hexCard(changed.name, moveN ? `Sau biến · cung ${changed.meta.palace}` : `Trùng chính (không động)`, cast.changed, null, "3. Biến")}
        </section>

        <section class="dq-tables" aria-label="Lục hào">
          ${tableHtml(`Quẻ chính — ${primary.name}`, primary)}
          ${tableHtml(moveN ? `Biến quẻ — ${changed.name}` : `Biến quẻ — trùng ${primary.name}`, changed)}
        </section>

        <button type="button" class="dq-read-luan" data-dq-scroll-luan>Đọc luận giải quẻ này</button>
      </div>
      ${buildLuanHtml(analysis)}`;
  }

  function bindRoot(root) {
    if (root.dataset.bound === "1") return;
    root.dataset.bound = "1";
    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-dq-scroll-luan]")) {
        root
          .querySelector(".dq-luan")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function show(meta, cast) {
    const shell = ensureShell();
    if (!shell) return;

    const Eng = window.KinhDichEngine;
    if (!Eng) {
      console.warn("KinhDichEngine chưa nạp");
      return;
    }

    window.CoHocTools?.close?.();
    try {
      window.CoHocTools?.hideBatTu?.();
    } catch (_) {}

    if (typeof window.BirthFormEngine?.showChart === "function") {
      window.BirthFormEngine.showChart();
    } else {
      document.getElementById("gateView")?.classList.add("is-hidden");
      document.getElementById("chartView")?.classList.remove("is-hidden");
      document.body.classList.add("is-chart");
      document.body.classList.remove("is-home");
    }

    /* cast từ form có thể thiếu kwChanged — chuẩn hoá qua engine */
    let castNorm = cast;
    if (!cast?.kwChanged && Eng.castCoins) {
      /* giữ lines/changing nếu đã có */
      if (cast?.lines && cast?.changing) {
        const changed = cast.lines.map((b, i) =>
          cast.changing[i] ? (b ? 0 : 1) : b
        );
        castNorm = {
          ...cast,
          changed,
          kwChanged: Eng.kwFromLines(changed),
          kwMutual: Eng.kwFromLines(Eng.mutualLines(cast.lines)),
          hasChange: cast.changing.some(Boolean)
        };
      }
    }

    const analysis = Eng.analyzeCast(meta, castNorm);
    const when = `${pad2(meta.hour)}:${pad2(meta.minute)} · ${pad2(meta.day)}/${pad2(meta.month)}/${meta.year}`;
    const lunar = lunarText(meta.year, meta.month, meta.day);

    lastState = { analysis, when, lunar, meta, cast: castNorm };

    /* Chỉ ẩn bằng CSS (body.is-dich-quai) — tránh attribute hidden làm layout/reflow lỗi khi trở lại */
    if (typeof clearRelations === "function") {
      clearRelations();
    } else {
      document.querySelectorAll(".palace").forEach((el) => {
        el.classList.remove("selected", "related", "dimmed");
      });
    }

    document.body.classList.add("is-dich-quai", "has-luan-scroll");
    try {
      window.CoHocTools?.bindToolPanelOnce?.();
      window.CoHocTools?.syncToolPanelChrome?.("dich-quai");
    } catch (_) {}
    if (shell.stage) {
      shell.stage.removeAttribute("hidden");
      shell.stage.hidden = false;
    }
    shell.root.hidden = false;
    shell.root.removeAttribute("hidden");
    shell.root.innerHTML = renderPage(analysis, when, lunar);
    bindRoot(shell.root);

    window.dispatchEvent(new Event("resize"));
    window.setTimeout(() => {
      shell.root.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  function hide(options = {}) {
    const restoreChart = options.restoreChart === true;
    const shell = ensureShell();
    document.body.classList.remove("is-dich-quai");
    try {
      if (!document.body.classList.contains("is-bat-tu")) {
        window.CoHocTools?.syncToolPanelChrome?.(null);
      }
    } catch (_) {}

    if (shell?.stage) {
      shell.stage.hidden = false;
      shell.stage.removeAttribute("hidden");
    }
    if (shell?.root) {
      shell.root.hidden = true;
      shell.root.innerHTML = "";
      delete shell.root.dataset.bound;
    }
    lastState = null;

    /* Gỡ dimmed/selected còn kẹt */
    if (typeof clearRelations === "function") {
      clearRelations();
    } else {
      document.querySelectorAll(".palace").forEach((el) => {
        el.classList.remove("selected", "related", "dimmed");
      });
    }

    /*
      Chỉ neo lại lá số khi bấm «Về lá Tử Vi».
      Logo/trang chủ gọi hide() thuần — không được showChart() kẻo kéo ngược về chart.
    */
    if (!restoreChart) return;

    const restore = () => {
      if (document.body.classList.contains("is-home")) return;
      if (typeof window.BirthFormEngine?.showChart === "function") {
        window.BirthFormEngine.showChart();
      }
      window.dispatchEvent(new Event("resize"));
      document.dispatchEvent(new CustomEvent("tuvi:chart-shown"));
      shell?.stage?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(restore);
    });
  }

  function isActive() {
    return document.body.classList.contains("is-dich-quai");
  }

  window.DichQuai = {
    show,
    hide,
    isActive,
    getState: () => lastState
  };
})();
