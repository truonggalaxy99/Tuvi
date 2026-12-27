/* =========================================================
   LUAN-LUU-NGUYET.JS

   Mode Lưu nguyệt (nguyệt hạn trong năm):
   - Tab Lưu nguyệt
   - Gốc = cung tháng đang xem (Th.x / selectedBranch)
   - Bình giải nhập hạn VTL tại gốc tháng + cung then
========================================================= */

(() => {
  "use strict";


  function getMonthState() {

    return (
      window.LuuNguyetEngine?.getState?.()
      ||
      window.luuNguyetState
      ||
      null
    );

  }


  function getVanState() {

    return (
      window.VanFooterEngine?.getState?.()
      ||
      window.vanFooterState
      ||
      null
    );

  }


  function getPalaceName(
    branch
  ) {

    return (
      palaceByBranch?.[branch]
      ||
      branch
      || ""
    );

  }


  function shared() {

    return (
      window.LuanVanShared
      ||
      window.LuanDaiVanEngine
      ||
      null
    );

  }


  let keepScrollY =
    null;


  function readScrollY() {

    return Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0
    );

  }


  function writeScrollY(
    y
  ) {

    if (
      !Number.isFinite(
        y
      )
    ) {

      return;

    }


    document.body.scrollTop =
      y;


    document.documentElement.scrollTop =
      y;


    window.scrollTo(
      0,
      y
    );

  }


  function listMonths(
    monthState
  ) {

    const months = [];


    for (
      let m = 1;
      m <= 12;
      m += 1
    ) {

      const branch =
        monthState.monthToBranch?.[m]
        || "";


      months.push({
        month: m,
        branch,
        palace:
          getPalaceName(
            branch
          ),
        active:
          Number(
            monthState.selectedMonth
          ) === m
      });

    }


    return months;

  }


  function jumpToMonth(
    month
  ) {

    const select =
      document.getElementById(
        "viewMonth"
      );


    if (
      !select
      ||
      !Number.isFinite(
        month
      )
      ||
      month < 1
      ||
      month > 12
    ) {

      return;

    }


    keepScrollY =
      readScrollY();


    select.value =
      String(
        month
      );


    select.dispatchEvent(
      new Event(
        "change",
        {
          bubbles: true
        }
      )
    );


    window.LuanMode?.setMode?.(
      "luunguyet"
    );


    requestAnimationFrame(
      () =>
        writeScrollY(
          keepScrollY
        )
    );

  }


  function bindMonthGrid(
    panel
  ) {

    panel
      .querySelectorAll(
        "[data-lng-month]"
      )
      .forEach(
        btn => {

          btn.addEventListener(
            "click",
            () =>
              jumpToMonth(
                Number(
                  btn.dataset.lngMonth
                )
              )
          );

        }
      );

  }


  function renderMonthHowTo(
    monthState,
    year
  ) {

    const monthNum =
      Number(
        monthState.selectedMonth
      ) || 1;


    const palace =
      monthState.selectedPalace
      ||
      getPalaceName(
        monthState.selectedBranch
      );


    const branch =
      monthState.selectedBranch
      || "—";


    const monthLabel =
      "Tháng " + monthNum + "/" + year;


    const prevMonth =
      Math.max(
        1,
        monthNum - 1
      );


    const nextMonth =
      Math.min(
        12,
        monthNum + 1
      );


    return `
      <div class="luan-path-howto">
        <p><b>Cách xem:</b> dùng <b>đường dẫn phía trên</b> —
        Đại vận › Năm › <b>Tháng</b> › Ngày.
        Vuốt trục tháng hoặc bấm ‹ › để đổi tháng âm.</p>
        <div class="luan-path-stepper">
          <button type="button" class="luan-axis-step" data-lng-month="${prevMonth}" ${monthNum <= 1 ? "disabled" : ""}>‹ Tháng trước</button>
          <div class="luan-path-stepper-now">
            <strong>${monthLabel}</strong>
            <span>${palace} (${branch})</span>
          </div>
          <button type="button" class="luan-axis-step" data-lng-month="${nextMonth}" ${monthNum >= 12 ? "disabled" : ""}>Tháng sau ›</button>
        </div>
      </div>
    `;

  }


  function renderArticles(
    api,
    section
  ) {

    if (
      !section.rules.length
    ) {

      return `<p class="luan-empty">Chưa khớp câu nhập hạn then tại ${section.role.label.replace(/^ĐV\./, "NG.")}.</p>`;

    }


    return section.rules.map(
      item => `
        <article class="luan-dv-article">
          <h5 class="luan-dv-article-title">${api.buildHeading(item, section.absPalace, section.branch, "NG." + section.role.short)}</h5>
          <p class="luan-dv-article-body">${window.TuviPlain?.forLayer?.(item.text, "ng") || item.text}</p>
          <p class="luan-dv-article-source">${api.sourceLabelOf(item)}</p>
        </article>
      `
    ).join(
      ""
    );

  }


  function buildNguyetSummary(
    vanState,
    monthState,
    sections,
    originBranch,
    originPalace
  ) {

    const parts = [];


    const root =
      sections.find(
        s =>
          s.role.short === "MỆNH"
      )
      ||
      sections[0];


    const allRules =
      sections.flatMap(
        s =>
          s.rules.filter(
            r =>
              r.severity !== "ref"
          )
      );


    const hung =
      allRules.filter(
        r =>
          r.severity === "hung"
      );


    const info =
      allRules.filter(
        r =>
          r.severity === "info"
      );


    const year =
      vanState?.viewYear
      ||
      monthState.viewYear
      || "—";


    parts.push(
      `Lưu nguyệt tháng ${monthState.selectedMonth} năm ${year}. Gốc nguyệt hạn (NG.Mệnh) tại ${originPalace} (${originBranch}), sao chính: ${root?.chinhLine || "—"}. Tiểu hạn năm tại ${monthState.tieuHanBranch || "—"}, Th.1 khởi tại ${monthState.firstMonthBranch || "—"}.`
    );


    if (
      hung.length
      &&
      info.length
    ) {

      parts.push(
        "Tháng này vừa có thuận vừa có khó; đặt phần khó lên trước, rồi đối chiếu với tiểu vận / đại vận đang chạy."
      );

    }

    else if (
      hung.length
    ) {

      parts.push(
        "Nhìn chung chiều khó đang rõ trong tháng hạn này. Không nên tự làm nhẹ."
      );

    }

    else if (
      info.length
    ) {

      parts.push(
        "Nhìn chung tháng hạn đang có đà thuận. Vẫn nên đọc trong nền năm (tiểu vận) và thập kỷ (đại vận)."
      );

    }

    else {

      parts.push(
        "Chưa khớp thêm câu nhập hạn then cho tháng này. Tạm nhìn sao tại gốc nguyệt và các cung then."
      );

    }


    if (
      hung.length
    ) {

      parts.push(
        `Phần khó then: ${hung.slice(0, 3).map(r => r.text).join(" ")}`
      );

    }


    if (
      info.length
    ) {

      parts.push(
        `Phần thuận then: ${info.slice(0, 3).map(r => r.text).join(" ")}`
      );

    }


    const sideAlerts =
      sections
        .filter(
          s =>
            s.role.short !== "MỆNH"
            &&
            s.rules.some(
              r =>
                r.severity === "hung"
            )
        )
        .slice(
          0,
          3
        );


    if (
      sideAlerts.length
    ) {

      parts.push(
        `Cung then trong lưu nguyệt cần lưu ý: ${
          sideAlerts.map(
            s =>
              `${s.role.label.replace(/^ĐV\./, "NG.")} (${s.role.meaning}) tại ${s.absPalace}`
          ).join("; ")
        }.`
      );

    }


    parts.push(
      "Cách dùng: lưu nguyệt là sóng 1 tháng trong năm (gốc Th.x trên lá, tính từ tiểu hạn + tháng/giờ sinh). Đọc sau tiểu vận và đại vận, luôn đối chiếu Mệnh–Thân gốc."
    );


    return parts;

  }


  function renderPanel() {

    const panel =
      document.getElementById(
        "luanLuuNguyetPanel"
      );


    const api =
      shared();


    if (
      !panel
    ) {

      return;

    }


    const monthState =
      getMonthState();


    const vanState =
      getVanState();


    if (
      !monthState?.selectedBranch
      ||
      !api?.collectDvSections
    ) {

      panel.innerHTML = `
        <div class="luan-dv-card">
          <div class="luan-dv-banner">Bình giải Lưu nguyệt</div>
          <div class="luan-dv-empty">
            Chưa đủ dữ liệu lưu nguyệt. Hãy lập lá số, chọn năm xem và tháng xem.
          </div>
        </div>
      `;


      return;

    }


    const origin =
      monthState.selectedBranch;


    const originPalace =
      monthState.selectedPalace
      ||
      getPalaceName(
        origin
      );


    const sections =
      api.collectDvSections(
        vanState || {},
        origin
      );


    const root =
      sections.find(
        s =>
          s.role.short === "MỆNH"
      )
      ||
      sections[0];


    const sideSections =
      sections.filter(
        s =>
          s.role.short !== "MỆNH"
          &&
          s.rules.length
      );


    const summary =
      buildNguyetSummary(
        vanState,
        monthState,
        sections,
        origin,
        originPalace
      );


    const year =
      vanState?.viewYear
      ||
      monthState.viewYear
      || "—";


    panel.innerHTML = `
      <div class="luan-dv-card">
        <div class="luan-dv-banner">Bình giải Lưu nguyệt</div>
        ${renderMonthHowTo(monthState, year)}
        <div class="luan-dv-meta">
          Đang ở tầng <b>Tháng</b> · <b>tháng ${monthState.selectedMonth}</b> năm <b>${year}</b>
          · gốc <b>NG.Mệnh</b> tại <b>${originPalace}</b> (${origin})
          · tiểu hạn năm: <b>${monthState.tieuHanBranch || "—"}</b>
          · Th.1: <b>${monthState.firstMonthBranch || "—"}</b>
          · sao chính: <b>${root?.chinhLine || "—"}</b>
          · sao then: <b>${root?.phuLine || "—"}</b>
        </div>
        <section class="luan-dv-binh">
          <h4 class="luan-dv-section-title">1. Gốc lưu nguyệt (NG.Mệnh — hạn tháng đang xem)</h4>
          ${
            root
              ? renderArticles(
                api,
                root
              )
              : `<p class="luan-empty">Chưa khớp câu nhập hạn.</p>`
          }

          ${
            sideSections.length
              ? `
                <h4 class="luan-dv-section-title">2. Các cung then trong lưu nguyệt</h4>
                ${
                  sideSections.map(
                    section => `
                      <div class="luan-dv-role-block">
                        <h5 class="luan-dv-role-head">NG.${section.role.short} · ${section.role.meaning} · ${section.absPalace} (${section.branch})</h5>
                        <p class="luan-dv-role-meta">Sao chính: <b>${section.chinhLine}</b> · then: <b>${section.phuLine}</b></p>
                        ${renderArticles(api, section)}
                      </div>
                    `
                  ).join("")
                }
              `
              : ""
          }

          <div class="luan-dv-article luan-dv-article--tomtat">
            <h5 class="luan-dv-article-title">Luận tổng hợp lưu nguyệt tháng ${monthState.selectedMonth} (năm ${year})</h5>
            ${
              summary.map(
                line =>
                  `<p class="luan-dv-article-body">${window.TuviPlain?.speak?.(line) || line}</p>`
              ).join("")
            }
            <p class="luan-dv-article-source">Vũ Tài Lục · chương vận hạn / sao nhập hạn (đọc tại gốc nguyệt hạn; nói lại cho dễ hiểu)</p>
          </div>
        </section>
      </div>
    `;


    bindMonthGrid(
      panel
    );


    window.LuanPathNav?.refresh?.();

  }


  function afterShell() {

    if (
      !document.getElementById(
        "luanLuuNguyetPanel"
      )
    ) {

      return;

    }


    renderPanel();


    if (
      document.body.classList.contains(
        "luan-mode-luunguyet"
      )
    ) {

      window.LuanMode?.setMode?.(
        "luunguyet"
      );

    }

  }


  function restoreScrollAfterRender() {

    if (
      !Number.isFinite(
        keepScrollY
      )
    ) {

      return;

    }


    const y =
      keepScrollY;


    requestAnimationFrame(
      () => {

        writeScrollY(
          y
        );


        keepScrollY =
          null;

      }
    );

  }


  function openMonthFromChart(
    month
  ) {

    if (
      !Number.isFinite(
        month
      )
      ||
      month < 1
      ||
      month > 12
    ) {

      return;

    }


    keepScrollY =
      null;


    const select =
      document.getElementById(
        "viewMonth"
      );


    if (
      select
      &&
      String(
        select.value
      ) !== String(
        month
      )
    ) {

      select.value =
        String(
          month
        );


      select.dispatchEvent(
        new Event(
          "change",
          {
            bubbles: true
          }
        )
      );

    }


    window.LuanMode?.setMode?.(
      "luunguyet"
    );


    const panel =
      document.getElementById(
        "luanLuuNguyetPanel"
      );


    if (!panel) {

      return;

    }


    document.body.classList.add(
      "has-luan-scroll"
    );


    requestAnimationFrame(
      () =>
        panel.scrollIntoView({
          behavior: "smooth",
          block: "start"
        })
    );

  }


  function onChartMonth(
    event
  ) {

    const label =
      event.target.closest(
        ".palace-month"
      );


    if (!label) {

      return;

    }


    const month =
      Number(
        label.dataset.month
      );


    if (
      !Number.isFinite(
        month
      )
    ) {

      return;

    }


    event.preventDefault();

    event.stopPropagation();


    openMonthFromChart(
      month
    );

  }


  function init() {

    document.addEventListener(
      "click",
      onChartMonth,
      true
    );


    document.addEventListener(
      "keydown",
      event => {

        if (
          event.key !== "Enter"
          &&
          event.key !== " "
        ) {

          return;

        }


        if (
          !event.target.closest(
            ".palace-month"
          )
        ) {

          return;

        }


        onChartMonth(
          event
        );

      }
    );


    document.addEventListener(
      "tuvi:monthly-updated",
      () => {

        renderPanel();

        restoreScrollAfterRender();

      }
    );


    document.addEventListener(
      "tuvi:monthly-selected",
      () => {

        renderPanel();

        restoreScrollAfterRender();

      }
    );


    document.addEventListener(
      "tuvi:daivan-updated",
      () =>
        renderPanel()
    );


    document.addEventListener(
      "tuvi:luan-shell-ready",
      () =>
        afterShell()
    );


    document.addEventListener(
      "tuvi:chart-shown",
      () =>
        setTimeout(
          afterShell,
          160
        )
    );


    document.addEventListener(
      "tuvi:birth-updated",
      () =>
        setTimeout(
          afterShell,
          220
        )
    );


    setTimeout(
      afterShell,
      280
    );

  }


  window.LuanLuuNguyetEngine = {
    refresh: afterShell,
    renderPanel,
    setMode:
      mode =>
        window.LuanMode?.setMode?.(
          mode
        )
  };


  if (
    document.readyState === "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      init
    );

  }

  else {

    init();

  }

})();
