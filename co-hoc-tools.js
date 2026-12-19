/* Công cụ cổ học: Kinh Dịch · Phong thủy · Bát tự · Thư viện */
(function () {
  "use strict";

  const HEX = [
    null,
    ["Thuần Càn", "Kiền vi thiên", "Mạnh mẽ, chủ động — vững chí mà hành."],
    ["Thuần Khôn", "Khôn vi địa", "Nhu thuận, chứa trợ — lấy mềm giữ vững."],
    ["Thủy Lôi Truân", "Truân", "Khó lúc đầu — kiên nhẫn, đừng hấp tấp."],
    ["Sơn Thủy Mông", "Mông", "Học hỏi, khai mở — cần thầy/bạn dẫn."],
    ["Thủy Thiên Nhu", "Nhu", "Chờ thời — đừng cưỡng cầu."],
    ["Thiên Thủy Tụng", "Tụng", "Tranh chấp — nên hòa, tránh cứng."],
    ["Địa Thủy Sư", "Sư", "Tổ chức, kỷ luật — hợp chúng mới thành."],
    ["Thủy Địa Tỷ", "Tỷ", "Gần gũi, kết nối — chọn bạn mà theo."],
    ["Phong Thiên Tiểu Súc", "Tiểu súc", "Góp nhỏ thành lớn — kiềm chế."],
    ["Thiên Trạch Lý", "Lý", "Bước đi có lễ — ứng xử đúng mực."],
    ["Địa Thiên Thái", "Thái", "Han thông — thuận mà không chủ quan."],
    ["Thiên Địa Bĩ", "Bĩ", "Bế tắc — giữ mình, chờ vận mở."],
    ["Thiên Hỏa Đồng Nhân", "Đồng nhân", "Đồng lòng — hợp tác công chính."],
    ["Hỏa Thiên Đại Hữu", "Đại hữu", "Được nhiều — biết chia sẻ mới bền."],
    ["Địa Sơn Khiêm", "Khiêm", "Khiêm tốn — đức lớn ở chỗ hạ mình."],
    ["Lôi Địa Dự", "Dự", "Vui có chừng — chuẩn bị trước."],
    ["Trạch Lôi Tùy", "Tùy", "Theo thời — linh hoạt mà có chủ kiến."],
    ["Sơn Phong Cổ", "Cổ", "Sửa chữa cũ — trị tận gốc."],
    ["Địa Trạch Lâm", "Lâm", "Tiến gần — giám sát bằng đức."],
    ["Phong Địa Quan", "Quan", "Quan sát — soi mình trước đã."],
    ["Hỏa Lôi Phệ Hạp", "Phệ hạp", "Dứt khoát — rõ đúng sai."],
    ["Sơn Hỏa Bí", "Bí", "Trang sức, văn vẻ — đừng chỉ bề ngoài."],
    ["Sơn Địa Bác", "Bác", "Suy giảm — thủ vững, chờ phục."],
    ["Địa Lôi Phục", "Phục", "Phục hồi — bắt đầu lại từ gốc."],
    ["Thiên Lôi Vô Vọng", "Vô vọng", "Thuận thiên — đừng vọng cầu."],
    ["Sơn Thiên Đại Súc", "Đại súc", "Tích lũy lớn — kiềm & nuôi dưỡng."],
    ["Sơn Lôi Di", "Di", "Nuôi dưỡng — ăn nói/việc làm đều dưỡng."],
    ["Trạch Phong Đại Quá", "Đại quá", "Quá mức — cần cân bằng."],
    ["Thuần Khảm", "Khảm vi thủy", "Hiểm mà có học — giữ tâm sáng."],
    ["Thuần Ly", "Ly vi hỏa", "Sáng suốt — bám vào chính đạo."],
    ["Trạch Sơn Hàm", "Hàm", "Cảm ứng — thành thật mà ứng."],
    ["Lôi Phong Hằng", "Hằng", "Bền lâu — giữ đạo thường."],
    ["Thiên Sơn Độn", "Độn", "Ẩn tránh — biết lúc lui."],
    ["Lôi Thiên Đại Tráng", "Đại tráng", "Mạnh lớn — dùng sức có phép."],
    ["Hỏa Địa Tấn", "Tấn", "Tiến sáng — công minh được dùng."],
    ["Địa Hỏa Minh Di", "Minh di", "Sáng bị thương — giữ ánh sáng trong."],
    ["Phong Hỏa Gia Nhân", "Gia nhân", "Gia đạo — trong nhà nghiêm mà ấm."],
    ["Hỏa Trạch Khuê", "Khuê", "Lìa khác — tìm điểm chung."],
    ["Thủy Sơn Kiển", "Kiển", "Gian nan — tiến từng bước."],
    ["Lôi Thủy Giải", "Giải", "Hóa giải — tha thứ, buông đúng lúc."],
    ["Sơn Địa Tổn", "Tổn", "Giảm bớt — bớt dục thì sáng."],
    ["Phong Lôi Ích", "Ích", "Lợi ích — cho đi để cùng lớn."],
    ["Trạch Thiên Quyết", "Quyết", "Dứt khoát — quyết mà đừng độc đoán."],
    ["Thiên Phong Cấu", "Cấu", "Gặp gỡ bất ngờ — thận trọng ban đầu."],
    ["Trạch Địa Tụy", "Tụy", "Hội tụ — tập hợp người tài."],
    ["Địa Phong Thăng", "Thăng", "Thăng tiến — bước chắc từ dưới."],
    ["Trạch Thủy Khốn", "Khốn", "Khốn cùng — giữ miệng, giữ chí."],
    ["Thủy Phong Tỉnh", "Tỉnh", "Giếng nguồn — nuôi người bằng đức."],
    ["Trạch Hỏa Cách", "Cách", "Đổi mới — đổi đúng thời."],
    ["Hỏa Phong Đỉnh", "Đỉnh", "Đỉnh mới — nuôi chí lớn."],
    ["Lôi Sơn Chấn", "Chấn vi lôi", "Chấn động — tỉnh táo khi biến."],
    ["Sơn Lôi Cấn", "Cấn vi sơn", "Dừng đúng chỗ — biết đủ."],
    ["Phong Sơn Tiệm", "Tiệm", "Tiến dần — tuần tự mà nên."],
    ["Lôi Trạch Quy Muội", "Quy muội", "Về nhà/duyên — thận trọng bước đầu."],
    ["Lôi Hỏa Phong", "Phong", "Dồi dào — thịnh mà nhớ suy."],
    ["Hỏa Sơn Lữ", "Lữ", "Lữ khách — khiêm cung nơi đất khách."],
    ["Thuần Tốn", "Tốn vi phong", "Nhập mềm — ảnh hưởng dần."],
    ["Thuần Đoài", "Đoài vi trạch", "Vui hòa — nói năng vui mà đúng."],
    ["Phong Thủy Hoán", "Hoán", "Tan rồi hợp — giải kết bằng đức."],
    ["Thủy Trạch Tiết", "Tiết", "Tiết chế — có độ mới lâu."],
    ["Phong Trạch Trung Phu", "Trung phu", "Tin ở trong — thành thật cảm hóa."],
    ["Lôi Sơn Tiểu Quá", "Tiểu quá", "Hơi quá — việc nhỏ cần cẩn."],
    ["Thủy Hỏa Ký Tế", "Ký tế", "Đã xong — phòng lúc sau."],
    ["Hỏa Thủy Vị Tế", "Vị tế", "Chưa xong — thận trọng tới đích."]
  ];

  /* Hào dưới→trên, 1=dương 0=âm → số quẻ King Wen */
  const LINES_TO_KW = {
    "111111": 1, "000000": 2, "100010": 3, "010001": 4, "111010": 5, "010111": 6,
    "010000": 7, "000010": 8, "111011": 9, "110111": 10, "000111": 11, "111000": 12,
    "111101": 13, "101111": 14, "000100": 15, "001000": 16, "011001": 17, "100110": 18,
    "000011": 19, "110000": 20, "101001": 21, "100101": 22, "100000": 23, "000001": 24,
    "111001": 25, "100111": 26, "100001": 27, "011110": 28, "010010": 29, "101101": 30,
    "001110": 31, "011100": 32, "001111": 33, "111100": 34, "000101": 35, "101000": 36,
    "101011": 37, "110101": 38, "001010": 39, "010100": 40, "110001": 41, "100011": 42,
    "111110": 43, "011111": 44, "000110": 45, "011000": 46, "010110": 47, "011010": 48,
    "101110": 49, "011101": 50, "100100": 51, "001001": 52, "001011": 53, "110100": 54,
    "101100": 55, "001101": 56, "011011": 57, "110110": 58, "010011": 59, "110010": 60,
    "110011": 61, "001100": 62, "010101": 63, "101010": 64
  };

  const DIRS = [
    { id: "bac", label: "Bắc", que: "Khảm", group: "dong" },
    { id: "dong-bac", label: "Đông Bắc", que: "Cấn", group: "tay" },
    { id: "dong", label: "Đông", que: "Chấn", group: "dong" },
    { id: "dong-nam", label: "Đông Nam", que: "Tốn", group: "dong" },
    { id: "nam", label: "Nam", que: "Ly", group: "dong" },
    { id: "tay-nam", label: "Tây Nam", que: "Khôn", group: "tay" },
    { id: "tay", label: "Tây", que: "Đoài", group: "tay" },
    { id: "tay-bac", label: "Tây Bắc", que: "Càn", group: "tay" }
  ];

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function preferReduce() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (_) {
      return false;
    }
  }

  function hashSeed(text) {
    let h = 2166136261;
    const s = String(text || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeRng(seed) {
    let s = seed >>> 0;
    return function next() {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function throwCoins(rng) {
    /* 3 đồng: H=3, T=2 → tổng 6..9 */
    let sum = 0;
    for (let i = 0; i < 3; i++) {
      sum += rng() < 0.5 ? 2 : 3;
    }
    return sum;
  }

  function castHexagram(seedText) {
    /* Ưu tiên engine Kinh Phòng (xorshift + Nạp Giáp downstream) */
    if (typeof window.KinhDichEngine?.castCoins === "function") {
      const c = window.KinhDichEngine.castCoins(seedText);
      return {
        lines: c.lines,
        changing: c.changing,
        changed: c.changed,
        coins: c.coins,
        kw: c.kw,
        kw2: c.kwChanged,
        kwChanged: c.kwChanged,
        kwMutual: c.kwMutual,
        hasChange: c.hasChange
      };
    }
    const rng = makeRng(hashSeed(seedText || String(Date.now())));
    const lines = [];
    const changing = [];
    for (let i = 0; i < 6; i++) {
      const v = throwCoins(rng);
      const yang = v === 7 || v === 9;
      const old = v === 6 || v === 9;
      lines.push(yang ? 1 : 0);
      changing.push(old);
    }
    const key = lines.join("");
    const table = window.KinhDichEngine?.LINES_TO_KW || LINES_TO_KW;
    const kw = table[key] || 1;
    const changed = lines.map((bit, i) =>
      changing[i] ? (bit ? 0 : 1) : bit
    );
    const key2 = changed.join("");
    const kw2 = table[key2] || kw;
    return {
      lines,
      changing,
      changed,
      kw,
      kw2,
      kwChanged: kw2,
      hasChange: changing.some(Boolean)
    };
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function daysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
  }

  function buildDayOptions(year, month, selected) {
    const max = daysInMonth(year, month);
    const cur = Math.min(selected, max);
    let html = "";
    for (let d = 1; d <= max; d++) {
      html += `<option value="${d}"${d === cur ? " selected" : ""}>${d}</option>`;
    }
    return html;
  }

  function buildMonthOptions(selected) {
    let html = "";
    for (let m = 1; m <= 12; m++) {
      html += `<option value="${m}"${m === selected ? " selected" : ""}>Tháng ${m}</option>`;
    }
    return html;
  }

  function buildYearOptions(selected, fromY, toY) {
    const nowY = new Date().getFullYear();
    let start = fromY != null ? Number(fromY) : nowY - 2;
    let end = toY != null ? Number(toY) : nowY + 2;
    const sel = Number(selected) || nowY;
    if (sel < start) start = sel;
    if (sel > end) end = sel;
    let html = "";
    for (let y = start; y <= end; y++) {
      html += `<option value="${y}"${y === sel ? " selected" : ""}>${y}</option>`;
    }
    return html;
  }

  function buildBirthYearOptions(selected) {
    const nowY = new Date().getFullYear();
    return buildYearOptions(selected, 1920, nowY + 1);
  }

  function buildHourOptions(selected) {
    let html = "";
    for (let h = 0; h <= 23; h++) {
      html += `<option value="${h}"${h === selected ? " selected" : ""}>${h} giờ</option>`;
    }
    return html;
  }

  function buildMinuteOptions(selected) {
    let html = "";
    for (let m = 0; m <= 59; m++) {
      html += `<option value="${m}"${m === selected ? " selected" : ""}>${pad2(m)} phút</option>`;
    }
    return html;
  }

  function lineSvg(yang, changing) {
    if (yang) {
      return `<span class="kd-line kd-line--yang${changing ? " is-change" : ""}" aria-hidden="true"></span>`;
    }
    return `<span class="kd-line kd-line--yin${changing ? " is-change" : ""}" aria-hidden="true"><i></i><i></i></span>`;
  }

  function hexBlock(kw, lines, changing) {
    const meta = HEX[kw] || ["—", "", ""];
    const rows = [];
    for (let i = 5; i >= 0; i--) {
      rows.push(lineSvg(!!lines[i], !!(changing && changing[i])));
    }
    return `
      <div class="kd-hex">
        <div class="kd-hex-lines">${rows.join("")}</div>
        <div class="kd-hex-meta">
          <strong>Quẻ ${kw}. ${esc(meta[0])}</strong>
          <span>${esc(meta[1])}</span>
          <p>${esc(meta[2])}</p>
        </div>
      </div>`;
  }

  function digitSum(n) {
    let s = Math.abs(n | 0);
    while (s >= 10) {
      s = String(s)
        .split("")
        .reduce((a, c) => a + Number(c), 0);
    }
    return s || 9;
  }

  function menhQue(year, gender) {
    /* Cửu cung thường dùng: rút năm → quái số */
    const y = Number(year) || new Date().getFullYear();
    let n = digitSum(y);
    let g;
    if (gender === "nu") {
      g = n + 4;
      while (g > 9) g -= 9;
    } else {
      g = 11 - n;
      while (g <= 0) g += 9;
      if (g > 9) g -= 9;
    }
    if (g === 5) g = gender === "nu" ? 8 : 2;
    const map = {
      1: { name: "Khảm", group: "dong" },
      2: { name: "Khôn", group: "tay" },
      3: { name: "Chấn", group: "dong" },
      4: { name: "Tốn", group: "dong" },
      6: { name: "Càn", group: "tay" },
      7: { name: "Đoài", group: "tay" },
      8: { name: "Cấn", group: "tay" },
      9: { name: "Ly", group: "dong" }
    };
    return { so: g, ...(map[g] || map[1]) };
  }

  function readBirthYearGender() {
    const yearEl = document.getElementById("birthInputYear");
    const genderEl = document.querySelector(
      'input[name="birthGender"]:checked'
    );
    let year = Number(yearEl?.value);
    if (!year && window.birthChartState?.year) {
      year = Number(window.birthChartState.year);
    }
    if (!year) year = new Date().getFullYear();
    let gender = String(
      genderEl?.value ||
        window.birthChartState?.gender ||
        ""
    ).toLowerCase();
    if (
      gender.startsWith("nữ") ||
      gender === "nu" ||
      gender === "f" ||
      gender === "female"
    ) {
      gender = "nu";
    } else {
      gender = "nam";
    }
    return { year, gender };
  }

  function ensureModal() {
    let modal = document.getElementById("coHocToolModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "coHocToolModal";
    modal.className = "co-tool-modal";
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="co-tool-modal-backdrop" data-close-co-tool tabindex="-1"></div>
      <div class="co-tool-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="coToolModalTitle">
        <button type="button" class="co-tool-modal-close" data-close-co-tool aria-label="Đóng" title="Đóng">×</button>
        <h2 id="coToolModalTitle" class="co-tool-modal-title">Công cụ</h2>
        <div id="coToolModalBody" class="co-tool-modal-body"></div>
      </div>`;
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close-co-tool]")) closeModal();
    });
    return modal;
  }

  let tvBlobUrl = null;

  function revokeTvBlob() {
    if (!tvBlobUrl) return;
    try {
      URL.revokeObjectURL(tvBlobUrl);
    } catch (_) {
      /* ignore */
    }
    tvBlobUrl = null;
  }

  function closeModal() {
    const modal = document.getElementById("coHocToolModal");
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-visible", "is-thanh-chi", "is-pdf-reader");
    document.body.classList.remove("is-co-tool-modal");
    document.removeEventListener("keydown", onKey);
    revokeTvBlob();
    const finish = () => {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
    };
    if (preferReduce()) finish();
    else window.setTimeout(finish, 260);
  }

  function onKey(e) {
    if (e.key === "Escape") closeModal();
  }

  function openModal(title, html, opts = {}) {
    const modal = ensureModal();
    const body = document.getElementById("coToolModalBody");
    const titleEl = document.getElementById("coToolModalTitle");
    if (!body || !titleEl) return;

    const thanhChi = opts.thanhChi === true;
    const pdfReader = opts.pdfReader === true;
    modal.classList.toggle("is-thanh-chi", thanhChi);
    modal.classList.toggle("is-pdf-reader", pdfReader);
    titleEl.hidden = thanhChi;
    titleEl.textContent = title;
    if (!pdfReader) revokeTvBlob();
    body.innerHTML = html;
    document.body.classList.add("is-co-tool-modal");
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    modal.classList.remove("is-visible");
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => modal.classList.add("is-visible"));
    });
    if (!thanhChi) {
      modal.querySelector(".co-tool-modal-close")?.focus();
    }
    return body;
  }

  function wrapThanhChi(bannerTitle, innerHtml) {
    return `
      <div class="birth-thanh-chi kd-thanh-chi">
        <div class="thanh-chi-roll thanh-chi-roll--left" aria-hidden="true"></div>
        <div class="thanh-chi-sheet">
          <div class="thanh-chi-meander thanh-chi-meander--top" aria-hidden="true"></div>
          <div class="thanh-chi-banner">
            <span class="thanh-chi-cloud" aria-hidden="true"></span>
            <h2 class="birth-form-title">${esc(bannerTitle)}</h2>
            <span class="thanh-chi-cloud" aria-hidden="true"></span>
          </div>
          <div class="thanh-chi-body">
            <div class="thanh-chi-yin-yang" aria-hidden="true"></div>
            ${innerHtml}
          </div>
          <div class="thanh-chi-meander thanh-chi-meander--bottom" aria-hidden="true"></div>
        </div>
        <div class="thanh-chi-roll thanh-chi-roll--right" aria-hidden="true"></div>
      </div>`;
  }

  function syncKdDayOptions(root) {
    const y = Number(root.querySelector("#kdYear")?.value);
    const m = Number(root.querySelector("#kdMonth")?.value);
    const daySel = root.querySelector("#kdDay");
    if (!daySel || !y || !m) return;
    const cur = Number(daySel.value) || 1;
    daySel.innerHTML = buildDayOptions(y, m, cur);
  }

  function readKdForm(root) {
    const question = String(
      root.querySelector("#kdQuestion")?.value || ""
    ).trim();
    const day = Number(root.querySelector("#kdDay")?.value);
    const month = Number(root.querySelector("#kdMonth")?.value);
    const year = Number(root.querySelector("#kdYear")?.value);
    const hour = Number(root.querySelector("#kdHour")?.value);
    const minute = Number(root.querySelector("#kdMinute")?.value);
    const tietKhi = !!root.querySelector("#kdTietKhi")?.checked;
    return { question, day, month, year, hour, minute, tietKhi };
  }

  function renderKinhDichResult(meta) {
    const seed = [
      meta.question,
      meta.year,
      meta.month,
      meta.day,
      meta.hour,
      meta.minute,
      meta.tietKhi ? "tiet-khi" : "thuong",
      "kinh-phong-v1"
    ].join("|");
    const cast = castHexagram(seed);

    closeModal();

    if (typeof window.DichQuai?.show === "function") {
      window.DichQuai.show(meta, cast);
      return;
    }

    /* Fallback nếu chưa nạp dich-quai.js */
    const primary = hexBlock(cast.kw, cast.lines, cast.changing);
    const changedLines = cast.lines.map((b, i) =>
      cast.changing[i] ? (b ? 0 : 1) : b
    );
    const secondary = cast.hasChange
      ? `<div class="kd-change-label">Quẻ biến</div>${hexBlock(cast.kw2, changedLines, null)}`
      : `<p class="kd-note">Không có hào động — chỉ lấy quẻ chính.</p>`;
    const when = `${pad2(meta.day)}/${pad2(meta.month)}/${meta.year} · ${pad2(meta.hour)}:${pad2(meta.minute)}`;
    openModal(
      "Lập quẻ",
      wrapThanhChi(
        "KẾT QUẺ",
        `<div class="kd-meta-bar">
           <p><strong>Việc cần xem:</strong> ${esc(meta.question)}</p>
           <p><strong>Thời điểm:</strong> ${esc(when)}</p>
         </div>
         <div class="kd-result">${primary}${secondary}</div>`
      ),
      { thanhChi: true }
    );
  }

  function renderKinhDichForm(preset) {
    const now = new Date();
    const day = preset?.day || now.getDate();
    const month = preset?.month || now.getMonth() + 1;
    const year = preset?.year || now.getFullYear();
    const hour = preset?.hour ?? now.getHours();
    const minute = preset?.minute ?? now.getMinutes();
    const question = preset?.question || "";
    const tietKhi = preset?.tietKhi === true;

    const body = openModal(
      "Lập quẻ",
      wrapThanhChi(
        "LẬP QUẺ",
        `<p class="kd-lead">Một việc chỉ nên hỏi một quẻ. Câu hỏi càng cụ thể thì quẻ càng dễ luận.</p>
         <form class="kd-form" id="kdForm" novalidate>
           <label class="kd-field">
             <span class="kd-label">Việc cần xem</span>
             <textarea id="kdQuestion" class="kd-input kd-textarea" rows="2" maxlength="200" placeholder="Ví dụ: Có nên nhận lời hợp tác này không?" required>${esc(question)}</textarea>
           </label>

           <div class="kd-field">
             <span class="kd-label">Ngày lập quẻ</span>
             <div class="kd-row kd-row--3">
               <select id="kdDay" class="kd-input" aria-label="Ngày">${buildDayOptions(year, month, day)}</select>
               <select id="kdMonth" class="kd-input" aria-label="Tháng">${buildMonthOptions(month)}</select>
               <select id="kdYear" class="kd-input" aria-label="Năm">${buildYearOptions(year)}</select>
             </div>
           </div>

           <div class="kd-field">
             <span class="kd-label">Giờ lập quẻ</span>
             <div class="kd-row kd-row--2">
               <select id="kdHour" class="kd-input" aria-label="Giờ">${buildHourOptions(hour)}</select>
               <select id="kdMinute" class="kd-input" aria-label="Phút">${buildMinuteOptions(minute)}</select>
             </div>
           </div>

           <label class="kd-check">
             <input type="checkbox" id="kdTietKhi"${tietKhi ? " checked" : ""}>
             <span>Dùng tiết khí (tháng kiến) khi luận ngày</span>
           </label>
           <p class="kd-note kd-note--inline">Gieo 6 hào = 1 quẻ. App hiện thêm Hỗ &amp; Biến để luận (không phải gieo thêm). Hệ Kinh Phòng: Thế–Ứng · Nạp Giáp · Lục Thân/Thú.</p>

           <p class="kd-error" id="kdError" hidden>Hãy ghi rõ việc cần xem.</p>

           <button type="submit" class="birth-submit kd-submit">LẬP QUẺ</button>
           <button type="button" class="co-form-dismiss" data-close-co-tool>Đóng</button>
         </form>`
      ),
      { thanhChi: true }
    );

    if (!body) return;

    const form = body.querySelector("#kdForm");
    const monthEl = body.querySelector("#kdMonth");
    const yearEl = body.querySelector("#kdYear");
    monthEl?.addEventListener("change", () => syncKdDayOptions(body));
    yearEl?.addEventListener("change", () => syncKdDayOptions(body));

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = readKdForm(body);
      const err = body.querySelector("#kdError");
      if (!data.question) {
        if (err) err.hidden = false;
        body.querySelector("#kdQuestion")?.focus();
        return;
      }
      if (err) err.hidden = true;
      renderKinhDichResult(data);
    });

    window.setTimeout(() => {
      body.querySelector("#kdQuestion")?.focus();
    }, 40);
  }

  function renderKinhDich() {
    renderKinhDichForm(null);
  }

  function editKinhDich() {
    const meta = window.DichQuai?.getState?.()?.meta || null;
    renderKinhDichForm(meta);
  }

  function renderPhongThuy() {
    const { year, gender } = readBirthYearGender();
    const mq = menhQue(year, gender);
    const groupLabel =
      mq.group === "dong" ? "Đông Tứ mệnh" : "Tây Tứ mệnh";
    const good = DIRS.filter((d) => d.group === mq.group);
    const bad = DIRS.filter((d) => d.group !== mq.group);

    const rose = DIRS.map((d) => {
      const ok = d.group === mq.group;
      return `<button type="button" class="pt-dir ${ok ? "is-good" : "is-avoid"}" data-dir="${d.id}" title="${esc(d.label)} · ${esc(d.que)}">
        <strong>${esc(d.label)}</strong>
        <span>${esc(d.que)}</span>
      </button>`;
    }).join("");

    const body = openModal(
      "Phong thủy",
      `<p class="pt-intro">Theo năm sinh <strong>${year}</strong> (${gender === "nu" ? "Nữ" : "Nam"}) → quái mệnh <strong>${esc(mq.name)}</strong> · <strong>${groupLabel}</strong>.</p>
       <div class="pt-rose" aria-label="La bàn tám hướng">${rose}</div>
       <div class="pt-summary">
         <p><strong>Hướng hợp (Đông/Tây tứ tương ứng):</strong> ${good.map((d) => d.label).join(", ")}</p>
         <p><strong>Hướng kém hợp hơn:</strong> ${bad.map((d) => d.label).join(", ")}</p>
         <p class="pt-note">Dùng khi chọn hướng ngồi, bàn làm việc, giường ngủ — kết hợp thực tế nhà cửa. Không thay thế khảo sát hiện trường.</p>
       </div>
       <p class="pt-hint" id="ptHint">Chạm một hướng trên la bàn để xem nhanh.</p>`
    );

    body?.querySelector(".pt-rose")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dir]");
      if (!btn) return;
      const dir = DIRS.find((d) => d.id === btn.dataset.dir);
      if (!dir) return;
      const hint = body.querySelector("#ptHint");
      const ok = dir.group === mq.group;
      if (hint) {
        hint.innerHTML = ok
          ? `<strong>${esc(dir.label)}</strong> (${esc(dir.que)}) — thuộc nhóm hợp với mệnh bạn.`
          : `<strong>${esc(dir.label)}</strong> (${esc(dir.que)}) — kém hợp hơn với nhóm mệnh hiện tại.`;
      }
      body.querySelectorAll(".pt-dir").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
    });
  }

  const THU_VIEN = [
    {
      id: "kd",
      title: "Kinh Dịch trọn bộ",
      author: "Ngô Tất Tố dịch (Trình–Chu)",
      size: "≈ 32 MB",
      file: "thu-vien/kinh-dich-tron-bo.pdf",
      note: "Kinh Dịch đầy đủ — tham khảo luận quẻ"
    },
    {
      id: "vtl",
      title: "Tử Vi Đẩu Số Toàn Thư",
      author: "Vũ Tài Lục",
      size: "≈ 0,8 MB",
      file: "thu-vien/tu-vi-dau-so-toan-thu-vu-tai-luc.pdf",
      note: "Chuẩn chính dùng trong luận cung"
    },
    {
      id: "qnb",
      title: "Tử Vi Đẩu Số Toàn Thư",
      author: "Quách Ngọc Bội",
      size: "≈ 1,3 MB",
      file: "thu-vien/tu-vi-dau-so-toan-thu-quach-ngoc-boi.pdf",
      note: "Đối chiếu / dị bản"
    },
    {
      id: "npa",
      title: "Tử Vi Lập Thành và Phê Đoán",
      author: "NPA 1953",
      size: "≈ 37 MB",
      file: "thu-vien/tu-vi-lap-thanh-phu-doan-npa1953.pdf",
      note: "Lập thành & phê đoán hạn"
    },
    {
      id: "tb1a",
      title: "Tử Bình — Quyển 1A",
      author: "Trúc Lâm Tử",
      size: "≈ 1,3 MB",
      file: "thu-vien/tu-binh-quyen-1a-truc-lam-tu.pdf",
      note: "Nền tảng tứ trụ: cách cục và dụng thần"
    },
    {
      id: "tb1b",
      title: "Tử Bình — Quyển 1B",
      author: "Trúc Lâm Tử",
      size: "≈ 1,6 MB",
      file: "thu-vien/tu-binh-quyen-1b-truc-lam-tu.pdf",
      note: "Vận trình: đại vận, lưu niên, tiểu vận"
    },
    {
      id: "tb2a",
      title: "Tử Bình — Quyển 2A",
      author: "Trúc Lâm Tử",
      size: "≈ 1,2 MB",
      file: "thu-vien/tu-binh-quyen-2a-truc-lam-tu.pdf",
      note: "Đoán mệnh theo từng lãnh vực, mở đầu cát thần"
    },
    {
      id: "tb2b",
      title: "Tử Bình — Quyển 2B",
      author: "Trúc Lâm Tử",
      size: "≈ 1,8 MB",
      file: "thu-vien/tu-binh-quyen-2b-truc-lam-tu.pdf",
      note: "Quan vận, sự nghiệp và các lãnh vực tiếp theo"
    }
  ];

  async function openPdfReader(book) {
    const href = encodeURI(book.file);
    const name = book.file.split("/").pop() || "tai-lieu.pdf";
    const body = openModal(
      book.title,
      `<div class="tv-reader">
        <p class="tv-reader-status">Đang tải file ${esc(book.size)}… <strong id="tvProg">0%</strong></p>
        <div class="tv-progress" aria-hidden="true"><i id="tvBar" style="width:0%"></i></div>
        <p class="tv-reader-hint">Sách scan khá nặng — chờ thanh tiến trình đầy rồi mới xem được. Có thể <a href="${href}" download="${esc(name)}">tải về luôn</a>.</p>
        <div class="tv-reader-actions">
          <button type="button" class="cd-btn" data-tv-back>← Thư viện</button>
        </div>
        <div id="tvFrameWrap" class="tv-frame-wrap" hidden></div>
      </div>`,
      { pdfReader: true }
    );

    body?.querySelector("[data-tv-back]")?.addEventListener("click", () => {
      renderThuVien();
    });

    const setProg = (label, pct) => {
      const prog = body?.querySelector("#tvProg");
      const bar = body?.querySelector("#tvBar");
      if (prog) prog.textContent = label;
      if (bar && pct != null) bar.style.width = `${pct}%`;
    };

    try {
      const res = await fetch(href);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const total = Number(res.headers.get("content-length")) || 0;
      const stream = res.body;
      let blob;
      if (stream && typeof stream.getReader === "function") {
        const reader = stream.getReader();
        const chunks = [];
        let received = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.byteLength || value.length || 0;
          if (total > 0) {
            const pct = Math.min(99, Math.round((received / total) * 100));
            setProg(`${pct}%`, pct);
          } else {
            setProg(`${(received / (1024 * 1024)).toFixed(1)} MB`, null);
          }
        }
        blob = new Blob(chunks, { type: "application/pdf" });
      } else {
        setProg("đang nhận file…", 40);
        blob = await res.blob();
      }
      setProg("100%", 100);
      revokeTvBlob();
      tvBlobUrl = URL.createObjectURL(blob);
      const status = body?.querySelector(".tv-reader-status");
      if (status) {
        status.innerHTML =
          "Đã tải xong — kéo xem bên dưới (hoặc tải về nếu khung trống).";
      }
      const wrap = body?.querySelector("#tvFrameWrap");
      if (wrap) {
        wrap.hidden = false;
        wrap.innerHTML = `
          <iframe class="tv-frame" title="${esc(book.title)}" src="${tvBlobUrl}#view=FitH"></iframe>
          <div class="tv-reader-actions">
            <a class="cd-btn cd-btn--primary tv-btn" href="${tvBlobUrl}" download="${esc(name)}">Tải về máy</a>
            <a class="cd-btn tv-btn" href="${tvBlobUrl}" target="_blank" rel="noopener noreferrer">Mở tab mới</a>
          </div>
          <p class="tv-reader-hint">Một số trình duyệt (Brave/mobile) không xem PDF trong khung — dùng <b>Tải về máy</b> rồi mở bằng app PDF.</p>`;
      }
    } catch (err) {
      const status = body?.querySelector(".tv-reader-status");
      if (status) {
        status.innerHTML = `Không tải được trong app. <a href="${href}" download="${esc(name)}">Tải về trực tiếp</a> (${esc(err?.message || err)}).`;
      }
      setProg("lỗi", 0);
    }
  }

  function renderThuVien() {
    const cards = THU_VIEN.map((book) => {
      const href = encodeURI(book.file);
      const name = book.file.split("/").pop() || "tai-lieu.pdf";
      return `
        <article class="tv-card" data-book="${esc(book.id)}">
          <div class="tv-card-main">
            <h3 class="tv-card-title">${esc(book.title)}</h3>
            <p class="tv-card-meta">${esc(book.author)} · ${esc(book.size)}</p>
            <p class="tv-card-note">${esc(book.note)}</p>
          </div>
          <div class="tv-card-actions">
            <button type="button" class="cd-btn cd-btn--primary tv-btn" data-tv-read="${esc(book.id)}">Đọc</button>
            <a class="cd-btn tv-btn" href="${href}" download="${esc(name)}">Tải về</a>
          </div>
        </article>`;
    }).join("");

    const body = openModal(
      "Thư viện",
      `<p class="tv-intro">Tài liệu tham khảo cổ học: Tử Vi, Kinh Dịch và Tử Bình. Sách lớn (~30MB) sẽ hiện thanh tải — tránh mở tab trắng xoay lâu.</p>
       <div class="tv-list" role="list">${cards}</div>
       <p class="tv-disclaimer">Giữ nguyên bản quyền nguồn; chỉ dùng để học và tham khảo.</p>`
    );

    body?.querySelector(".tv-list")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tv-read]");
      if (!btn) return;
      const book = THU_VIEN.find((b) => b.id === btn.getAttribute("data-tv-read"));
      if (book) openPdfReader(book);
    });
  }

  function readBatTuPreset() {
    const st = window.birthChartState || {};
    const now = new Date();
    let gender = "nam";
    const g = String(st.gender || "").toLowerCase();
    if (g.startsWith("nữ") || g === "nu" || g === "f" || g === "female") {
      gender = "nu";
    }
    return {
      // Không prefill tên thật — chỉ dùng placeholder mờ trên form
      name: "",
      gender,
      day: Number(st.day) || now.getDate(),
      month: Number(st.month) || now.getMonth() + 1,
      year: Number(st.year) || now.getFullYear(),
      hour: st.hour != null ? Number(st.hour) : now.getHours(),
      minute: st.minute != null ? Number(st.minute) : now.getMinutes()
    };
  }

  function readBatTuForm(root) {
    return {
      name: String(root.querySelector("#btName")?.value || "").trim(),
      gender:
        root.querySelector('input[name="btGender"]:checked')?.value === "nu"
          ? "nu"
          : "nam",
      day: Number(root.querySelector("#btDay")?.value),
      month: Number(root.querySelector("#btMonth")?.value),
      year: Number(root.querySelector("#btYear")?.value),
      hour: Number(root.querySelector("#btHour")?.value),
      minute: Number(root.querySelector("#btMinute")?.value)
    };
  }

  function syncBtDayOptions(root) {
    const y = Number(root.querySelector("#btYear")?.value);
    const m = Number(root.querySelector("#btMonth")?.value);
    const daySel = root.querySelector("#btDay");
    if (!daySel || !y || !m) return;
    const cur = Number(daySel.value) || 1;
    daySel.innerHTML = buildDayOptions(y, m, cur);
  }

  function elSpan(text, elClass) {
    return `<span class="bt-el bt-el--${esc(elClass || "tho")}">${esc(text)}</span>`;
  }

  function renderBatTuChartHtml(chart) {
    const cols = chart.columns;
    const head = cols
      .map(
        (c) =>
          `<th class="bt-col${c.key === "day" ? " is-day" : ""}">${esc(c.label)}</th>`
      )
      .join("");

    const row = (label, cells, opt = {}) => `
      <tr class="${opt.cls || ""}">
        <th scope="row" class="bt-row-label">${esc(label)}</th>
        ${cells}
      </tr>`;

    const cell = (html, key) =>
      `<td class="bt-col${key === "day" ? " is-day" : ""}">${html}</td>`;

    const branchElClass = (bi) =>
      ["moc", "hoa", "tho", "kim", "thuy"][
        [4, 4, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4][bi]
      ];
    const stemElClass = (si) =>
      ["moc", "moc", "hoa", "hoa", "tho", "tho", "kim", "kim", "thuy", "thuy"][
        si
      ];
    const pillarHtml = (p) =>
      `<span class="bt-cycle-pillar">${elSpan(
        p.stem,
        stemElClass(p.stemIdx)
      )}${elSpan(p.branch, branchElClass(p.branchIdx))}</span>`;

    const solarCells = cols.map((c) => cell(esc(c.solar), c.key)).join("");
    const lunarCells = cols.map((c) => cell(esc(c.lunar), c.key)).join("");
    const canCells = cols
      .map((c) => cell(elSpan(c.pillar.stem, c.pillar.elClass), c.key))
      .join("");
    const chiCells = cols
      .map((c) =>
        cell(elSpan(c.pillar.branch, branchElClass(c.pillar.branchIdx)), c.key)
      )
      .join("");
    const batCells = cols
      .map((c) =>
        cell(
          `<strong class="bt-pillar">${elSpan(c.pillar.stem, stemElClass(c.pillar.stemIdx))} ${elSpan(c.pillar.branch, branchElClass(c.pillar.branchIdx))}</strong>`,
          c.key
        )
      )
      .join("");
    const napCells = cols
      .map((c) => cell(elSpan(c.napAm, c.napElClass), c.key))
      .join("");
    const hanhCells = cols
      .map((c) => cell(elSpan(c.napEl, c.napElClass), c.key))
      .join("");
    const yyCells = cols.map((c) => cell(esc(c.yinYang), c.key)).join("");
    const ssCells = cols
      .map((c) => cell(`<strong>${esc(c.shiShen.name)}</strong>`, c.key))
      .join("");
    const tipCells = cols
      .map((c) => cell(`<span class="bt-tip">${esc(c.shiShen.tip)}</span>`, c.key))
      .join("");
    const tangCells = cols
      .map((c) => {
        const blocks = c.hidden
          .map(
            (h) => `
            <div class="bt-tang-item">
              <div>${elSpan(h.stemOnly, h.elClass)} <strong>${esc(h.shiShen?.name || "")}</strong></div>
              <span class="bt-tip">${esc(h.shiShen?.tip || "")}</span>
            </div>`
          )
          .join("");
        return cell(`<div class="bt-tang-list">${blocks}</div>`, c.key);
      })
      .join("");
    const phoCells = cols
      .map((c) =>
        cell(
          c.hidden.map((h) => elSpan(h.stemOnly, h.elClass)).join(" · "),
          c.key
        )
      )
      .join("");
    const tsCells = cols.map((c) => cell(esc(c.truongSinh), c.key)).join("");

    const ageNow = chart.birthYear
      ? new Date().getFullYear() - chart.birthYear + 1
      : 0;

    const cycleRows = (items, kind) => {
      const onCls = (d) =>
        (kind === "dv"
          ? ageNow >= d.age0 && ageNow <= d.age1
          : d.age === ageNow)
          ? " is-now"
          : "";
      const r1 = items
        .map((d) => `<td class="bt-cycle-td${onCls(d)}">${pillarHtml(d)}</td>`)
        .join("");
      const r2 = items
        .map(
          (d) =>
            `<td class="bt-cycle-td${onCls(d)}">${esc(
              kind === "dv" ? d.label : `${d.age}t`
            )}</td>`
        )
        .join("");
      const r3 = items
        .map(
          (d) =>
            `<td class="bt-cycle-td${onCls(d)}">${
              kind === "dv" ? d.year0 : d.year
            }</td>`
        )
        .join("");
      return `<table class="bt-cycle-inner">
        <tr>${r1}</tr><tr>${r2}</tr><tr>${r3}</tr>
      </table>`;
    };

    const satInner = `
      <table class="bt-menh-inner">
        <tr>
          <td>
            <div class="bt-subhead">Năm thần</div>
            <div class="bt-sat-body">${esc(chart.thanSat.nam || "—").replace(/\n/g, "<br>")}</div>
          </td>
          <td>
            <div class="bt-subhead">Tháng thần</div>
            <div class="bt-sat-body">${esc(chart.thanSat.thang || "—").replace(/\n/g, "<br>")}</div>
          </td>
          <td>
            <div class="bt-subhead">Ngày thần</div>
            <div class="bt-sat-body">${esc(chart.thanSat.ngay || "—").replace(/\n/g, "<br>")}</div>
          </td>
          <td>
            <div class="bt-subhead">Giờ thần</div>
            <div class="bt-sat-body">${esc(chart.thanSat.gio || "—").replace(/\n/g, "<br>")}</div>
          </td>
        </tr>
      </table>`;

    const menhInner = `
      <table class="bt-menh-inner">
        <tr>
          <td>
            <div class="bt-subhead">Mệnh cung</div>
            <div class="bt-sat-body">${elSpan(chart.menhCung.text, chart.menhCung.elClass)}</div>
          </td>
          <td>
            <div class="bt-subhead">Thai nguyên</div>
            <div class="bt-sat-body">${elSpan(chart.thaiNguyen.text, chart.thaiNguyen.elClass)}</div>
          </td>
          <td>
            <div class="bt-subhead">Niên không</div>
            <div class="bt-sat-body">${esc(chart.nienKhong.text)}</div>
          </td>
          <td>
            <div class="bt-subhead">Nhật không</div>
            <div class="bt-sat-body">${esc(chart.nhatKhong.text)}</div>
          </td>
        </tr>
      </table>`;

    const dvDir = chart.daiVan.forward ? "thuận" : "nghịch";

    return `
      <div class="bt-chart-wrap">
        <header class="bt-chart-head">
          <h3>${esc(chart.name || "Lá số Bát tự")}</h3>
          <p>${esc(chart.genderLabel)} · ${esc(chart.solarText)} · Đại vận (${esc(dvDir)}) · khởi ${chart.daiVan.startAge}t</p>
        </header>
        <div class="bt-table-scroll">
          <table class="bt-table bt-table--sheet">
            <thead>
              <tr>
                <th scope="col" class="bt-row-label"></th>
                ${head}
              </tr>
            </thead>
            <tbody>
              ${row("Lịch Dương", solarCells)}
              ${row("Lịch Âm", lunarCells)}
              ${row("Can", canCells)}
              ${row("Chi", chiCells)}
              ${row("Bát Tự", batCells, { cls: "bt-row-strong" })}
              ${row("Nạp Âm", napCells)}
              ${row("Ngũ Hành", hanhCells)}
              ${row("Âm Dương", yyCells)}
              ${row("Thập Thần", ssCells)}
              ${row("Ý nghĩa thập thần", tipCells)}
              ${row("Tàng Can", tangCells)}
              ${row("Phó Tinh", phoCells)}
              ${row("Thập Nhị Thần", tsCells)}
              <tr class="bt-row-cycle">
                <th scope="row" class="bt-row-label bt-row-label--v"><span>Đại vận</span></th>
                <td colspan="4" class="bt-cycle-wrap">${cycleRows(chart.daiVan.list, "dv")}</td>
              </tr>
              <tr class="bt-row-cycle">
                <th scope="row" class="bt-row-label bt-row-label--v"><span>Lưu niên</span></th>
                <td colspan="4" class="bt-cycle-wrap">${cycleRows(chart.luuNien, "ln")}</td>
              </tr>
              <tr>
                <th scope="row" class="bt-row-label">Thần sát nguyên cục</th>
                <td colspan="4" class="bt-menh-wrap">${satInner}</td>
              </tr>
              <tr>
                <th scope="row" class="bt-row-label">Mệnh</th>
                <td colspan="4" class="bt-menh-wrap">${menhInner}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="bt-method">${esc(chart.methodNote)}. Chưa kèm luận giải sách.</p>
      </div>`;
  }

  let batTuLastData = null;

  function ensureBatTuShell() {
    const col = document.querySelector(".chart-column");
    if (!col) return null;
    let stage = document.getElementById("chartStage");
    if (!stage) {
      stage = col.querySelector(".chart-stage");
      if (stage) stage.id = "chartStage";
    }
    let root = document.getElementById("batTuView");
    if (!root) {
      root = document.createElement("div");
      root.id = "batTuView";
      root.className = "bat-tu-view";
      root.hidden = true;
      root.setAttribute("aria-label", "Lá số Bát tự");
      const after = document.getElementById("dichQuai") || stage;
      if (after?.nextSibling) col.insertBefore(root, after.nextSibling);
      else col.appendChild(root);
    }
    return { col, stage, root };
  }

  /* mode: "bat-tu" | "dich-quai" | null */
  function syncToolPanelChrome(mode) {
    const title = document.getElementById("chartPanelTitle");
    const cardTitle = document.getElementById("chartBirthTitle");
    const backBtn = document.getElementById("backToTuViFromTool");
    const body = document.getElementById("chartBirthBody");
    if (title) {
      if (mode === "bat-tu") title.textContent = "LÁ SỐ TỨ TRỤ";
      else if (mode === "dich-quai") title.textContent = "QUẺ KINH DỊCH";
      else title.textContent = "LÁ SỐ TỬ VI";
    }
    if (cardTitle) {
      cardTitle.textContent =
        mode === "dich-quai" ? "Việc cần xem" : "Thông tin sinh";
    }
    if (backBtn) backBtn.hidden = !mode;
    const mini = document.getElementById("kdMiniCal");
    if (mode === "dich-quai" || mode === "bat-tu") {
      if (mode === "dich-quai" && body) {
        const st = window.DichQuai?.getState?.();
        const meta = st?.meta;
        if (meta) {
          const when = `${pad2(meta.day)}/${pad2(meta.month)}/${meta.year} · ${pad2(meta.hour)}:${pad2(meta.minute)}`;
          body.innerHTML = `<strong>${esc(meta.question || "Quẻ Kinh Dịch")}</strong><br>Lập quẻ: ${esc(when)}`;
        }
      }
      try {
        window.VanNien?.mountMini?.(mini);
      } catch (_) {}
    } else {
      try {
        window.VanNien?.unmountMini?.();
      } catch (_) {}
      if (mini) {
        mini.hidden = true;
        mini.innerHTML = "";
      }
      try {
        window.BirthFormEngine?.refreshBirthSummary?.();
      } catch (_) {}
    }
  }

  function bindToolPanelOnce() {
    const backBtn = document.getElementById("backToTuViFromTool");
    if (!backBtn || backBtn.dataset.toolBound === "1") return;
    backBtn.dataset.toolBound = "1";
    backBtn.addEventListener("click", () => {
      if (document.body.classList.contains("is-bat-tu")) {
        hideBatTuView({ restoreChart: true });
        return;
      }
      if (document.body.classList.contains("is-dich-quai")) {
        window.DichQuai?.hide?.({ restoreChart: true });
      }
    });
  }

  function hideBatTuView(options = {}) {
    const restoreChart = options.restoreChart === true;
    const shell = ensureBatTuShell();
    document.body.classList.remove("is-bat-tu");
    if (!document.body.classList.contains("is-dich-quai")) {
      syncToolPanelChrome(null);
    }
    if (shell?.root) {
      shell.root.hidden = true;
      shell.root.innerHTML = "";
      delete shell.root.dataset.bound;
    }
    batTuLastData = null;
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

  function showBatTuChart(data) {
    const Eng = window.BatTuEngine;
    const shell = ensureBatTuShell();
    if (!shell) return;

    try {
      window.DichQuai?.hide?.();
    } catch (_) {}
    closeModal();

    if (typeof window.BirthFormEngine?.showChart === "function") {
      window.BirthFormEngine.showChart();
    } else {
      document.getElementById("gateView")?.classList.add("is-hidden");
      document.getElementById("chartView")?.classList.remove("is-hidden");
      document.body.classList.add("is-chart");
      document.body.classList.remove("is-home");
    }

    /* Cột giữa: chỉ lá số; tab trái đổi sang chế độ Tứ trụ */
    document.body.classList.add("is-bat-tu", "has-luan-scroll");
    bindToolPanelOnce();
    syncToolPanelChrome("bat-tu");
    if (shell.stage) {
      shell.stage.removeAttribute("hidden");
      shell.stage.hidden = false;
    }
    shell.root.hidden = false;
    shell.root.removeAttribute("hidden");

    const luanHtml = (chart) =>
      window.BatTuLuan?.html?.(chart) ||
      `<section class="bt-luan"><h3>Luận giải Bát tự</h3><p>Chưa nạp phần luận. Tải lại trang rồi thử.</p></section>`;

    if (!Eng?.buildChart) {
      shell.root.innerHTML =
        `<p class="kd-error">Chưa nạp engine Bát tự. Tải lại trang rồi thử.</p>${luanHtml(null)}`;
      return;
    }

    batTuLastData = data;
    const chart = Eng.buildChart(data);
    shell.root.innerHTML = `${renderBatTuChartHtml(chart)}${luanHtml(chart)}`;
    window.dispatchEvent(new Event("resize"));
    window.setTimeout(() => {
      const bar = document.getElementById("appToolBar");
      const gap = (bar?.getBoundingClientRect().height || 48) + 12;
      const top = shell.root.getBoundingClientRect().top + window.scrollY - gap;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, 80);
  }

  function renderBatTuPending(data) {
    showBatTuChart(data);
  }

  function renderBatTuForm(preset) {
    const p = preset || readBatTuPreset();
    const body = openModal(
      "Bát tự · Tứ trụ",
      wrapThanhChi(
        "LẬP LÁ BÁT TỰ",
        `<form class="kd-form bt-form" id="btForm" novalidate>
           <label class="kd-field">
             <span class="kd-label">Họ tên</span>
             <input type="text" id="btName" class="kd-input" maxlength="80" autocomplete="name" placeholder="Nguyễn Văn A" value="${esc(p.name || "")}">
           </label>

           <fieldset class="kd-field bt-gender">
             <legend class="kd-label">Giới tính</legend>
             <div class="bt-gender-row">
               <label class="bt-gender-opt">
                 <input type="radio" name="btGender" value="nam"${p.gender !== "nu" ? " checked" : ""}>
                 <span>Nam (Càn tạo)</span>
               </label>
               <label class="bt-gender-opt">
                 <input type="radio" name="btGender" value="nu"${p.gender === "nu" ? " checked" : ""}>
                 <span>Nữ (Khôn tạo)</span>
               </label>
             </div>
           </fieldset>

           <div class="kd-field">
             <span class="kd-label">Ngày sinh (Dương lịch)</span>
             <div class="kd-row kd-row--3">
               <select id="btDay" class="kd-input" aria-label="Ngày">${buildDayOptions(p.year, p.month, p.day)}</select>
               <select id="btMonth" class="kd-input" aria-label="Tháng">${buildMonthOptions(p.month)}</select>
               <select id="btYear" class="kd-input" aria-label="Năm">${buildBirthYearOptions(p.year)}</select>
             </div>
           </div>

           <div class="kd-field">
             <span class="kd-label">Giờ sinh</span>
             <div class="kd-row kd-row--2">
               <select id="btHour" class="kd-input" aria-label="Giờ">${buildHourOptions(p.hour)}</select>
               <select id="btMinute" class="kd-input" aria-label="Phút">${buildMinuteOptions(p.minute)}</select>
             </div>
           </div>

           <p class="kd-error" id="btError" hidden>Chọn đủ ngày giờ sinh hợp lệ.</p>

           <button type="submit" class="birth-submit kd-submit">LẬP LÁ SỐ</button>
           <button type="button" class="co-form-dismiss" data-close-co-tool>Đóng</button>
         </form>`
      ),
      { thanhChi: true }
    );

    if (!body) return;

    const form = body.querySelector("#btForm");
    body.querySelector("#btMonth")?.addEventListener("change", () =>
      syncBtDayOptions(body)
    );
    body.querySelector("#btYear")?.addEventListener("change", () =>
      syncBtDayOptions(body)
    );

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = readBatTuForm(body);
      const err = body.querySelector("#btError");
      const maxDay = new Date(data.year, data.month, 0).getDate();
      if (
        !data.year ||
        !data.month ||
        !data.day ||
        data.day > maxDay ||
        data.hour < 0 ||
        data.hour > 23 ||
        data.minute < 0 ||
        data.minute > 59
      ) {
        if (err) err.hidden = false;
        return;
      }
      if (err) err.hidden = true;
      renderBatTuPending(data);
    });

    window.setTimeout(() => {
      body.querySelector("#btName")?.focus();
    }, 40);
  }

  function renderBatTu() {
    renderBatTuForm(null);
  }

  function open(tool) {
    if (tool === "kinh-dich") {
      renderKinhDich();
      return true;
    }
    if (tool === "phong-thuy") {
      renderPhongThuy();
      return true;
    }
    if (tool === "bat-tu") {
      renderBatTu();
      return true;
    }
    if (tool === "thu-vien") {
      renderThuVien();
      return true;
    }
    return false;
  }

  window.CoHocTools = {
    open,
    openKinhDich: renderKinhDich,
    openPhongThuy: renderPhongThuy,
    openBatTu: renderBatTu,
    openThuVien: renderThuVien,
    close: closeModal,
    hideBatTu: hideBatTuView,
    editBatTu: () => renderBatTuForm(batTuLastData),
    editKinhDich,
    syncToolPanelChrome,
    bindToolPanelOnce,
    isBatTuActive: () => document.body.classList.contains("is-bat-tu"),
    isDichQuaiActive: () => document.body.classList.contains("is-dich-quai"),
    castHexagram,
    HEX,
    LINES_TO_KW,
    esc,
    pad2
  };
})();
