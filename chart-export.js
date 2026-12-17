/* =========================================================
   TẢI / IN LÁ SỐ
========================================================= */

(function () {
  const H2C_LOCAL = "assets/vendor/html2canvas.min.js";
  const H2C_CDN =
    "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js";

  let html2canvasPromise = null;

  function loadHtml2Canvas() {
    if (window.html2canvas) {
      return Promise.resolve(window.html2canvas);
    }

    if (html2canvasPromise) {
      return html2canvasPromise;
    }

    html2canvasPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector(
        'script[data-chart-export="html2canvas"]'
      );

      if (existing) {
        existing.addEventListener("load", () => {
          if (window.html2canvas) resolve(window.html2canvas);
          else reject(new Error("html2canvas không tải được"));
        });
        existing.addEventListener("error", () =>
          reject(new Error("html2canvas không tải được"))
        );
        return;
      }

      const script = document.createElement("script");
      script.async = true;
      script.dataset.chartExport = "html2canvas";
      script.onload = () => {
        if (window.html2canvas) resolve(window.html2canvas);
        else reject(new Error("html2canvas không tải được"));
      };
      script.onerror = () => {
        if (script.dataset.fallbackTried === "1") {
          reject(new Error("html2canvas không tải được"));
          return;
        }
        script.dataset.fallbackTried = "1";
        script.src = H2C_CDN;
      };
      script.src = H2C_LOCAL;
      document.head.appendChild(script);
    });

    return html2canvasPromise;
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function buildFileName() {
    const body = document.getElementById("chartBirthBody");
    const raw = (body?.innerText || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 48);

    const stamp = new Date();
    const day =
      pad2(stamp.getDate()) +
      pad2(stamp.getMonth() + 1) +
      stamp.getFullYear();

    const slug = raw
      ? raw
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-zA-Z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
          .toLowerCase()
          .slice(0, 40)
      : "la-so";

    return `tu-vi-${slug || "la-so"}-${day}.png`;
  }

  const WATERMARK_TEXT = "© Trường99 · Lá Số Tử Vi";
  const WATERMARK_URL = "tuvi-plum.vercel.app";

  function setBusy(btn, busy) {
    if (!btn) return;
    btn.disabled = !!busy;
    btn.setAttribute("aria-busy", busy ? "true" : "false");
    if (busy) {
      btn.dataset.prevTitle = btn.getAttribute("title") || "";
      btn.setAttribute("title", "Đang tạo ảnh…");
    } else if (btn.dataset.prevTitle != null) {
      btn.setAttribute("title", btn.dataset.prevTitle || "Tải lá số");
      delete btn.dataset.prevTitle;
    }
  }

  function stampWatermark(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pad = Math.max(12, Math.round(canvas.width * 0.012));
    const fontSize = Math.max(14, Math.round(canvas.width * 0.016));
    const subSize = Math.max(11, Math.round(canvas.width * 0.012));

    ctx.save();
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = "rgba(58, 47, 34, 0.42)";
    ctx.font = `600 ${fontSize}px "Be Vietnam Pro","Segoe UI",sans-serif`;
    ctx.fillText(WATERMARK_TEXT, canvas.width - pad, canvas.height - pad - subSize - 4);
    ctx.font = `500 ${subSize}px "Be Vietnam Pro","Segoe UI",sans-serif`;
    ctx.fillStyle = "rgba(58, 47, 34, 0.34)";
    ctx.fillText(WATERMARK_URL, canvas.width - pad, canvas.height - pad);

    // Dấu chéo nhẹ giữa lá (khó crop sạch)
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 7);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.max(22, Math.round(canvas.width * 0.045))}px "Source Serif 4","Times New Roman",serif`;
    ctx.fillStyle = "rgba(122, 31, 18, 0.07)";
    ctx.fillText("Trường99", 0, 0);
    ctx.restore();
  }

  async function downloadChartPng() {
    const chart = document.getElementById("chart");
    const btn = document.getElementById("downloadChartBtn");

    if (!chart) {
      window.alert("Chưa có lá số để tải.");
      return;
    }

    setBusy(btn, true);

    try {
      const html2canvas = await loadHtml2Canvas();

      // Tạm bỏ hiệu ứng dim/selection để ảnh sạch
      const dimmed = [...chart.querySelectorAll(".palace.dimmed")];
      const selected = [...chart.querySelectorAll(".palace.selected")];
      dimmed.forEach((el) => el.classList.remove("dimmed"));
      selected.forEach((el) => el.classList.remove("selected"));

      const canvas = await html2canvas(chart, {
        backgroundColor: "#fffaf0",
        scale: Math.min(2.5, window.devicePixelRatio > 1 ? 2 : 2),
        useCORS: true,
        allowTaint: true,
        logging: false,
        scrollX: 0,
        scrollY: 0
      });

      dimmed.forEach((el) => el.classList.add("dimmed"));
      selected.forEach((el) => el.classList.add("selected"));

      stampWatermark(canvas);

      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );

      if (!blob) {
        throw new Error("Không tạo được ảnh PNG");
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = buildFileName();
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch (err) {
      console.error(err);
      window.alert(
        "Không tải được ảnh lá số. Thử lại hoặc dùng In → Lưu PDF."
      );
    } finally {
      setBusy(btn, false);
    }
  }

  function syncPrintMeta() {
    const body = document.getElementById("chartBirthBody");
    const mount = document.getElementById("printBirthMeta");
    if (!mount) return;
    mount.innerHTML = body ? body.innerHTML : "";
  }

  function printChart() {
    const chart = document.getElementById("chart");
    if (!chart) {
      window.alert("Chưa có lá số để in.");
      return;
    }

    syncPrintMeta();

    // Meta đứng trước lá số trong DOM → in đúng thứ tự 1 tờ
    const meta = document.getElementById("printBirthMeta");
    const chartView = document.getElementById("chartView");
    if (meta && chartView && meta !== chartView.previousElementSibling) {
      document.body.insertBefore(meta, chartView);
    }

    document.body.classList.add("is-printing");

    // Neo lại TUẦN/TRIỆT theo % trước khi mở hộp thoại in
    try {
      window.TuanTrietEngine?.refresh?.();
    } catch (_) {
      /* ignore */
    }

    const cleanup = () => {
      document.body.classList.remove("is-printing");
      window.removeEventListener("afterprint", cleanup);
    };

    window.addEventListener("afterprint", cleanup);
    window.setTimeout(() => window.print(), 80);
  }

  function ensurePrintMeta() {
    if (document.getElementById("printBirthMeta")) return;

    const el = document.createElement("div");
    el.id = "printBirthMeta";
    el.className = "print-birth-meta";
    el.setAttribute("aria-hidden", "true");
    const chartView = document.getElementById("chartView");
    if (chartView) {
      document.body.insertBefore(el, chartView);
    } else {
      document.body.appendChild(el);
    }
  }

  function ensurePrintWatermark() {
    if (document.getElementById("printWatermark")) return;
    const el = document.createElement("div");
    el.id = "printWatermark";
    el.className = "print-watermark";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      "<span>© Trường99 · Lá Số Tử Vi</span><small>tuvi-plum.vercel.app</small>";
    document.body.appendChild(el);
  }

  function bind() {
    ensurePrintMeta();
    ensurePrintWatermark();

    document
      .getElementById("downloadChartBtn")
      ?.addEventListener("click", () => {
        downloadChartPng();
      });

    document
      .getElementById("printChartBtn")
      ?.addEventListener("click", () => {
        printChart();
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }

  window.ChartExport = {
    download: downloadChartPng,
    print: printChart
  };
})();
