/* =========================================================
   LUAN-EXTRA-MODES.JS
   - Tiểu hạn cổ
   - Lưu nhật
   - Tổng quan (đại → tiểu hạn → tiểu vận → nguyệt → nhật)
========================================================= */

(() => {
  "use strict";

  const MODE_TIEU_HAN = "tieuhan";
  const MODE_LUU_NHAT = "luunhat";
  const MODE_TONG_QUAN = "tongquan";

  function vanState() {
    return window.VanFooterEngine?.getState?.() || window.vanFooterState || null;
  }

  function monthState() {
    return window.LuuNguyetEngine?.getState?.() || window.luuNguyetState || null;
  }

  function api() {
    return window.LuanVanShared || window.LuanDaiVanEngine || null;
  }

  function palaceName(branch) {
    return palaceByBranch?.[branch] || branch || "";
  }

  let keepScrollY = null;

  function readScrollY() {
    return Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, document.body.scrollTop || 0);
  }

  function writeScrollY(y) {
    if (!Number.isFinite(y)) return;
    document.body.scrollTop = y;
    document.documentElement.scrollTop = y;
    window.scrollTo(0, y);
  }

  function renderArticles(shared, section, prefix) {
    if (!section.rules.length) {
      return `<p class="luan-empty">Chưa khớp câu then tại ${prefix}${section.role.short}.</p>`;
    }
    return section.rules.map(item => `
      <article class="luan-dv-article">
        <h5 class="luan-dv-article-title">${shared.buildHeading(item, section.absPalace, section.branch, prefix + section.role.short)}</h5>
        <p class="luan-dv-article-body">${window.TuviPlain?.forLayer?.(item.text, prefix.startsWith("NJ") ? "nj" : "th") || item.text}</p>
        <p class="luan-dv-article-source">${shared.sourceLabelOf(item)}</p>
      </article>
    `).join("");
  }

  function renderRuleList(shared, rules, emptyText) {
    if (!rules?.length) return `<p class="luan-empty">${emptyText}</p>`;
    return rules.map(item => `
      <article class="luan-dv-article">
        <h5 class="luan-dv-article-title">${item.id || "NPA"}</h5>
        <p class="luan-dv-article-body">${window.TuviPlain?.speak?.(item.text) || item.text}</p>
        <p class="luan-dv-article-source">${shared.sourceLabelOf(item)}</p>
      </article>
    `).join("");
  }

  /* ---------- Tiểu hạn cổ ---------- */

  function renderTieuHanPanel() {
    const panel = document.getElementById("luanTieuHanPanel");
    const shared = api();
    const ms = monthState();
    const vs = vanState();
    if (!panel) return;

    const origin = ms?.tieuHanBranch || "";
    if (!origin || !shared?.collectDvSections) {
      panel.innerHTML = `
        <div class="luan-dv-card">
          <div class="luan-dv-banner">Bình giải Tiểu hạn cổ</div>
          <div class="luan-dv-empty">Chưa đủ dữ liệu tiểu hạn. Hãy lập lá số và chọn năm xem.</div>
        </div>`;
      return;
    }

    const originPalace = ms.tieuHanPalace || palaceName(origin);
    const sections = shared.collectDvSections(vs || {}, origin);
    const root = sections.find(s => s.role.short === "MỆNH") || sections[0];
    const side = sections.filter(s => s.role.short !== "MỆNH" && s.rules.length);
    const year = vs?.viewYear || ms.viewYear || "—";

    panel.innerHTML = `
      <div class="luan-dv-card">
        <div class="luan-dv-banner">Bình giải Tiểu hạn cổ</div>
        <div class="luan-dv-meta">
          Năm <b>${year}</b> · gốc <b>TH.Mệnh</b> tại <b>${originPalace}</b> (${origin})
          · nam thuận / nữ nghịch theo chi năm sinh
          · sao chính: <b>${root?.chinhLine || "—"}</b>
        </div>
        <section class="luan-dv-binh">
          <h4 class="luan-dv-section-title">1. Gốc tiểu hạn (cung hạn riêng trong năm)</h4>
          ${root ? renderArticles(shared, root, "TH.") : `<p class="luan-empty">Chưa khớp câu nhập hạn.</p>`}
          ${
            side.length
              ? `<h4 class="luan-dv-section-title">2. Các cung then trong tiểu hạn</h4>
                 ${side.map(section => `
                   <div class="luan-dv-role-block">
                     <h5 class="luan-dv-role-head">TH.${section.role.short} · ${section.role.meaning} · ${section.absPalace} (${section.branch})</h5>
                     ${renderArticles(shared, section, "TH.")}
                   </div>`).join("")}`
              : ""
          }
          <div class="luan-dv-article luan-dv-article--tomtat">
            <h5 class="luan-dv-article-title">Luận tổng hợp tiểu hạn năm ${year}</h5>
            <p class="luan-dv-article-body">Tiểu hạn cổ khác Tiểu vận/LN: đây là cung hạn theo tuổi + giới tính, cho biết năm nay mảng đời nào nổi với riêng bạn. Lưu nguyệt trong app khởi từ cung tiểu hạn này.</p>
            <p class="luan-dv-article-body">Đọc cùng Đại vận (nền 10 năm) và Tiểu vận/LN (khí năm), rồi mới xuống Lưu nguyệt.</p>
            <p class="luan-dv-article-source">NPA1953 + Vũ Tài Lục · đại/tiểu hạn</p>
          </div>
        </section>
      </div>`;
  }

  /* ---------- Lưu nhật ---------- */

  function jumpToDay(day) {
    const select = document.getElementById("viewDay");
    if (!select || day < 1 || day > 30) return;
    keepScrollY = readScrollY();
    select.value = String(day);
    select.dispatchEvent(new Event("change", { bubbles: true }));
    window.LuanMode?.setMode?.(MODE_LUU_NHAT);
    requestAnimationFrame(() => writeScrollY(keepScrollY));
  }

  function renderLuuNhatPanel() {
    const panel = document.getElementById("luanLuuNhatPanel");
    const shared = api();
    const ms = monthState();
    const vs = vanState();
    if (!panel) return;

    const origin = ms?.selectedDayBranch || "";
    if (!origin || !shared?.collectDvSections || !ms?.firstMonthBranch) {
      panel.innerHTML = `
        <div class="luan-dv-card">
          <div class="luan-dv-banner">Bình giải Lưu nhật</div>
          <div class="luan-dv-empty">Chưa đủ dữ liệu lưu nhật. Hãy lập lá số, chọn năm/tháng/ngày xem (âm).</div>
        </div>`;
      return;
    }

    const day = ms.selectedDay || 1;
    const originPalace = ms.selectedDayPalace || palaceName(origin);
    const sections = shared.collectDvSections(vs || {}, origin);
    const root = sections.find(s => s.role.short === "MỆNH") || sections[0];
    const viewYear = vs?.viewYear || ms.viewYear || "—";
    const viewMonth = ms.selectedMonth || "—";
    const dayLabel = "Ngày " + day + "/" + viewMonth + "/" + viewYear;
    const prevDay = Math.max(1, day - 1);
    const nextDay = Math.min(30, day + 1);

    panel.innerHTML = `
      <div class="luan-dv-card">
        <div class="luan-dv-banner">Bình giải Lưu nhật</div>
        <div class="luan-path-howto">
          <p><b>Cách xem:</b> dùng <b>đường dẫn phía trên</b> —
          Đại vận › Năm › Tháng › <b>Ngày</b>.
          Vuốt trục ngày hoặc bấm ‹ › để đổi ngày âm.</p>
          <div class="luan-path-stepper">
            <button type="button" class="luan-axis-step" data-ln-day="${prevDay}" ${day <= 1 ? "disabled" : ""}>‹ Ngày trước</button>
            <div class="luan-path-stepper-now">
              <strong>${dayLabel}</strong>
              <span>${originPalace} (${origin})</span>
            </div>
            <button type="button" class="luan-axis-step" data-ln-day="${nextDay}" ${day >= 30 ? "disabled" : ""}>Ngày sau ›</button>
          </div>
        </div>
        <div class="luan-dv-meta">
          Đang ở tầng <b>Ngày</b> · gốc <b>NJ.Mệnh</b> tại <b>${originPalace}</b> (${origin})
          · đếm từ Th.1 (${ms.firstMonthBranch})
        </div>
        <section class="luan-dv-binh">
          <h4 class="luan-dv-section-title">1. Gốc lưu nhật (hạn ngày đang xem)</h4>
          ${root ? renderArticles(shared, root, "NJ.") : `<p class="luan-empty">Chưa khớp câu nhập hạn.</p>`}
          <div class="luan-dv-article luan-dv-article--tomtat">
            <h5 class="luan-dv-article-title">Luận tổng hợp lưu nhật ${dayLabel}</h5>
            <p class="luan-dv-article-body">Lưu nhật nằm trong tháng và năm: đọc sau đại vận → năm → tháng. Mỗi ngày âm ứng một cung trên lá.</p>
            <p class="luan-dv-article-source">NPA1953 · xem lưu nhật (tr.71)</p>
          </div>
        </section>
      </div>`;

    panel.querySelectorAll("[data-ln-day]").forEach(btn => {
      btn.addEventListener("click", () => jumpToDay(Number(btn.dataset.lnDay)));
    });

    window.LuanPathNav?.refresh?.();
  }

  /* ---------- Tổng quan ---------- */

  function renderTongQuanPanel() {
    const panel = document.getElementById("luanTongQuanPanel");
    const shared = api();
    const vs = vanState();
    const ms = monthState();
    if (!panel) return;

    if (!vs?.daiVanOrigin || !shared) {
      panel.innerHTML = `
        <div class="luan-dv-card">
          <div class="luan-dv-banner">Tổng quan vận hạn</div>
          <div class="luan-dv-empty">Chưa đủ dữ liệu. Hãy lập lá số và chọn năm xem.</div>
        </div>`;
      return;
    }

    const menhBranch =
      document.querySelector(".palace.is-menh")?.dataset?.branch
      || vs.menhBranch
      || "";

    const dv = shared.collectDvSections(vs, vs.daiVanOrigin);
    const th = ms?.tieuHanBranch ? shared.collectDvSections(vs, ms.tieuHanBranch) : [];
    const ln = vs.luuNienOrigin ? shared.collectDvSections(vs, vs.luuNienOrigin) : [];
    const ng = ms?.selectedBranch ? shared.collectDvSections(vs, ms.selectedBranch) : [];
    const nj = ms?.selectedDayBranch ? shared.collectDvSections(vs, ms.selectedDayBranch) : [];

    const cach = menhBranch
      ? shared.refineMatched(
        shared.matchRules(window.Npa1953CachRules?.RULES || [], vs, menhBranch),
        8
      )
      : [];

    const tatBranch =
      (() => {
        if (!menhBranch || !shared.findBranchForDvRole) return "";
        // Tật is 6 steps from Mệnh in standard ordering — use VanFooter relative if possible
        const engine = window.VanFooterEngine;
        if (!engine?.getRelativePalaceName) return "";
        const Z = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
        for (const b of Z) {
          if (engine.getRelativePalaceName(menhBranch, b) === "TẬT") return b;
        }
        return "";
      })();

    const tat = tatBranch
      ? shared.refineMatched(
        shared.matchRules(window.Npa1953TatRules?.RULES || [], vs, tatBranch),
        8
      )
      : [];

    const pick = (sections) => {
      const root = sections.find(s => s.role.short === "MỆNH") || sections[0];
      const hung = (root?.rules || []).filter(r => r.severity === "hung").slice(0, 2);
      const info = (root?.rules || []).filter(r => r.severity === "info").slice(0, 2);
      return { root, hung, info };
    };

    const dvp = pick(dv);
    const thp = pick(th);
    const lnp = pick(ln);
    const ngp = pick(ng);
    const njp = pick(nj);

    const line = (label, origin, palace, pack, layer) => `
      <div class="luan-dv-role-block">
        <h5 class="luan-dv-role-head">${label} · ${palace || "?"} (${origin || "—"})</h5>
        <p class="luan-dv-role-meta">Sao chính: <b>${pack.root?.chinhLine || "—"}</b></p>
        ${
          [...pack.hung, ...pack.info].length
            ? [...pack.hung, ...pack.info].map(r => `<p class="luan-dv-article-body">${window.TuviPlain?.forLayer?.(r.text, layer) || r.text}</p>`).join("")
            : `<p class="luan-empty">Chưa khớp câu then.</p>`
        }
      </div>`;

    panel.innerHTML = `
      <div class="luan-dv-card">
        <div class="luan-dv-banner">Tổng quan vận hạn</div>
        <div class="luan-dv-meta">
          Năm <b>${vs.viewYear}</b> · tuổi mụ <b>${vs.age}</b>
          · đại vận <b>${vs.daiVanStartAge}–${vs.daiVanEndAge}</b>
          · tháng âm <b>${ms?.selectedMonth || "—"}</b>
          · ngày âm <b>${ms?.selectedDay || "—"}</b>
        </div>
        <section class="luan-dv-binh">
          <div class="luan-path-howto">
            <p><b>Cách dùng:</b> nhìn <b>đường dẫn phía trên</b> như thư mục máy tính —
            <b>Đại vận › Năm › Tháng › Ngày</b>. Bấm một tầng để nhảy tới. Đọc từ trái sang phải.</p>
          </div>
          <h4 class="luan-dv-section-title">Thứ tự đọc: Đại vận → Tiểu hạn → Tiểu vận → Lưu nguyệt → Lưu nhật</h4>
          ${line("1. Đại vận (ĐV.Mệnh)", vs.daiVanOrigin, vs.daiVanOriginPalace, dvp, "dv")}
          ${line("2. Tiểu hạn cổ (TH.Mệnh)", ms?.tieuHanBranch, ms?.tieuHanPalace || palaceName(ms?.tieuHanBranch), thp, "th")}
          ${line("3. Tiểu vận / LN (LN.Mệnh)", vs.luuNienOrigin, vs.luuNienOriginPalace, lnp, "tv")}
          ${line("4. Lưu nguyệt (NG.Mệnh)", ms?.selectedBranch, ms?.selectedPalace, ngp, "ng")}
          ${line("5. Lưu nhật (NJ.Mệnh)", ms?.selectedDayBranch, ms?.selectedDayPalace, njp, "nj")}

          <h4 class="luan-dv-section-title">Cách cục NPA (Mệnh)</h4>
          ${renderRuleList(shared, cach, "Chưa khớp cách quý NPA then trên Mệnh.")}

          <h4 class="luan-dv-section-title">Tàng tật NPA (cung Tật)</h4>
          ${renderRuleList(shared, tat, "Chưa khớp tàng tật NPA then trên cung Tật.")}

          <div class="luan-dv-article luan-dv-article--tomtat">
            <h5 class="luan-dv-article-title">Tóm tắt dùng</h5>
            <p class="luan-dv-article-body">Lớp lớn làm nền, lớp nhỏ chỉ nhấn trong nền đó. Cách cục NPA đọc ở Mệnh gốc; tàng tật đọc ở cung Tật. Chi tiết từng lớp mở tab tương ứng.</p>
            <p class="luan-dv-article-source">VTL + NPA1953</p>
          </div>
        </section>
      </div>`;
  }

  function renderAllExtra() {
    renderTieuHanPanel();
    renderLuuNhatPanel();
    renderTongQuanPanel();
  }

  function afterShell() {
    if (!document.getElementById("luanTongQuanPanel")) return;
    renderAllExtra();
    const body = document.body.classList;
    if (body.contains("luan-mode-tieuhan")) window.LuanMode?.setMode?.(MODE_TIEU_HAN);
    else if (body.contains("luan-mode-luunhat")) window.LuanMode?.setMode?.(MODE_LUU_NHAT);
    else if (body.contains("luan-mode-tongquan")) window.LuanMode?.setMode?.(MODE_TONG_QUAN);
  }

  function init() {
    ["tuvi:daivan-updated", "tuvi:monthly-updated", "tuvi:monthly-selected", "tuvi:daily-updated", "tuvi:daily-selected", "tuvi:luan-shell-ready"].forEach(ev => {
      document.addEventListener(ev, () => {
        renderAllExtra();
        if (Number.isFinite(keepScrollY)) {
          const y = keepScrollY;
          requestAnimationFrame(() => { writeScrollY(y); keepScrollY = null; });
        }
      });
    });
    document.addEventListener("tuvi:chart-shown", () => setTimeout(afterShell, 180));
    document.addEventListener("tuvi:birth-updated", () => setTimeout(afterShell, 240));
    setTimeout(afterShell, 320);
  }

  window.LuanTieuHanEngine = { renderPanel: renderTieuHanPanel, refresh: afterShell };
  window.LuanLuuNhatEngine = { renderPanel: renderLuuNhatPanel, refresh: afterShell };
  window.LuanTongQuanEngine = { renderPanel: renderTongQuanPanel, refresh: afterShell };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
