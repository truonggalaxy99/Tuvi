/* =========================================================
   LUAN-TIEU-VAN.JS

   Mode Tiểu vận (lưu niên trong đại hạn 10 năm):
   - Tab Tiểu vận
   - Gốc = luuNienOrigin (LN.Mệnh trên lá)
   - Bình giải nhập hạn VTL (cùng chương đại/tiểu hạn)
========================================================= */

(() => {
  "use strict";


  function getState() {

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


  function listTieuVanYears(
    state
  ) {

    const start =
      Number(
        state.daiVanStartAge
      );


    const years = [];


    for (
      let i = 0;
      i < 10;
      i += 1
    ) {

      const age =
        start + i;


      const year =
        Number(
          state.birthYear
        )
        +
        age
        -
        1;


      years.push({
        age,
        year,
        yearInPeriod: i + 1,
        active:
          Number(
            state.yearInDaiVan
          ) === i + 1
      });

    }


    return years;

  }


  function jumpToAge(
    age
  ) {

    const state =
      getState();


    const birthYear =
      Number(
        state?.birthYear
      );


    const viewInput =
      document.getElementById(
        "viewYear"
      );


    if (
      !Number.isFinite(
        age
      )
      ||
      !Number.isFinite(
        birthYear
      )
      ||
      !viewInput
    ) {

      return;

    }


    keepScrollY =
      readScrollY();


    viewInput.value =
      String(
        birthYear + age - 1
      );


    viewInput.dispatchEvent(
      new Event(
        "change",
        {
          bubbles: true
        }
      )
    );


    window.LuanMode?.setMode?.(
      "tieuvan"
    );


    requestAnimationFrame(
      () =>
        writeScrollY(
          keepScrollY
        )
    );

  }


  function bindYearGrid(
    panel
  ) {

    panel
      .querySelectorAll(
        "[data-tv-age]"
      )
      .forEach(
        btn => {

          btn.addEventListener(
            "click",
            () =>
              jumpToAge(
                Number(
                  btn.dataset.tvAge
                )
              )
          );

        }
      );

  }


  function renderYearGrid(
    state
  ) {

    const years =
      listTieuVanYears(
        state
      );


    return `
      <div class="luan-dv-period-grid luan-tv-year-grid" role="listbox" aria-label="Chọn tiểu vận">
        ${
          years.map(
            y => `
              <button
                type="button"
                class="luan-dv-period${y.active ? " is-active" : ""}"
                data-tv-age="${y.age}"
                role="option"
                aria-selected="${y.active ? "true" : "false"}"
              >
                Tiểu vận ${y.age} tuổi
                <span class="luan-tv-year-sub">năm ${y.year} · thứ ${y.yearInPeriod}/10</span>
              </button>
            `
          ).join("")
        }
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

      return `<p class="luan-empty">Chưa khớp câu nhập hạn then tại ${section.role.label}.</p>`;

    }


    return section.rules.map(
      item => `
        <article class="luan-dv-article">
          <h5 class="luan-dv-article-title">${api.buildHeading(item, section.absPalace, section.branch, "LN." + section.role.short)}</h5>
          <p class="luan-dv-article-body">${window.TuviPlain?.forLayer?.(item.text, "tv") || item.text}</p>
          <p class="luan-dv-article-source">${api.sourceLabelOf(item)}</p>
        </article>
      `
    ).join(
      ""
    );

  }


  function buildTieuSummary(
    state,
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


    parts.push(
      `Tiểu vận năm ${state.viewYear} (tuổi mụ ${state.age}, năm thứ ${state.yearInDaiVan}/10 trong đại vận ${state.daiVanStartAge}–${state.daiVanEndAge}). Gốc tiểu vận (LN.Mệnh) tại ${originPalace} (${originBranch}), sao chính: ${root?.chinhLine || "—"}.`
    );


    if (
      hung.length
      &&
      info.length
    ) {

      parts.push(
        "Năm hạn này vừa có thuận vừa có khó; đặt phần khó lên trước vì sách luận đại/tiểu hạn cùng một mức nói thẳng."
      );

    }

    else if (
      hung.length
    ) {

      parts.push(
        "Nhìn chung chiều khó đang rõ trong năm hạn này. Không nên tự làm nhẹ."
      );

    }

    else if (
      info.length
    ) {

      parts.push(
        "Nhìn chung năm hạn đang có đà thuận. Vẫn nên đọc cùng đại vận và Mệnh–Thân gốc."
      );

    }

    else {

      parts.push(
        "Chưa khớp thêm câu nhập hạn then cho năm này. Tạm nhìn sao tại gốc LN và các cung then."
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
        `Cung then trong tiểu vận cần lưu ý: ${
          sideAlerts.map(
            s =>
              `${s.role.label} (${s.role.meaning}) tại ${s.absPalace}`
          ).join("; ")
        }.`
      );

    }


    parts.push(
      "Cách dùng: tiểu vận là sóng 1 năm trong đại hạn 10 năm (gốc LN trên lá). Đọc sau đại vận, và luôn đối chiếu Mệnh–Thân gốc."
    );


    return parts;

  }


  function renderPanel() {

    const panel =
      document.getElementById(
        "luanTieuVanPanel"
      );


    const api =
      shared();


    if (
      !panel
    ) {

      return;

    }


    const state =
      getState();


    if (
      !state?.luuNienOrigin
      ||
      !api?.collectDvSections
    ) {

      panel.innerHTML = `
        <div class="luan-dv-card">
          <div class="luan-dv-banner">Bình giải Tiểu vận</div>
          <div class="luan-dv-empty">
            Chưa đủ dữ liệu tiểu vận. Hãy lập lá số và chọn năm xem.
          </div>
        </div>
      `;


      return;

    }


    const origin =
      state.luuNienOrigin;


    const originPalace =
      state.luuNienOriginPalace
      ||
      getPalaceName(
        origin
      );


    const sections =
      api.collectDvSections(
        state,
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
      buildTieuSummary(
        state,
        sections,
        origin,
        originPalace
      );


    panel.innerHTML = `
      <div class="luan-dv-card">
        <div class="luan-dv-banner">Bình giải Tiểu vận</div>
        ${renderYearGrid(state)}
        <div class="luan-dv-meta">
          Đang xem: <b>tuổi ${state.age}</b> · năm <b>${state.viewYear}</b>
          · năm thứ <b>${state.yearInDaiVan}/10</b> trong đại vận ${state.daiVanStartAge}–${state.daiVanEndAge}
          · gốc <b>LN.Mệnh</b> tại <b>${originPalace}</b> (${origin})
          · sao chính: <b>${root?.chinhLine || "—"}</b>
          · sao then: <b>${root?.phuLine || "—"}</b>
        </div>
        <section class="luan-dv-binh">
          <h4 class="luan-dv-section-title">1. Gốc tiểu vận (LN.Mệnh — hạn năm đang xem)</h4>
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
                <h4 class="luan-dv-section-title">2. Các cung then trong tiểu vận</h4>
                ${
                  sideSections.map(
                    section => `
                      <div class="luan-dv-role-block">
                        <h5 class="luan-dv-role-head">LN.${section.role.short} · ${section.role.meaning} · ${section.absPalace} (${section.branch})</h5>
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
            <h5 class="luan-dv-article-title">Luận tổng hợp tiểu vận tuổi ${state.age} (năm ${state.viewYear})</h5>
            ${
              summary.map(
                line =>
                  `<p class="luan-dv-article-body">${window.TuviPlain?.speak?.(line) || line}</p>`
              ).join("")
            }
            <p class="luan-dv-article-source">Vũ Tài Lục · chương vận hạn / đại tiểu hạn (nói lại cho dễ hiểu)</p>
          </div>
        </section>
      </div>
    `;


    bindYearGrid(
      panel
    );

  }


  function afterShell() {

    if (
      !document.getElementById(
        "luanTieuVanPanel"
      )
    ) {

      return;

    }


    renderPanel();


    if (
      document.body.classList.contains(
        "luan-mode-tieuvan"
      )
    ) {

      window.LuanMode?.setMode?.(
        "tieuvan"
      );

    }

  }


  function init() {

    document.addEventListener(
      "tuvi:daivan-updated",
      () => {

        renderPanel();


        if (
          Number.isFinite(
            keepScrollY
          )
        ) {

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

      }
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
          140
        )
    );


    document.addEventListener(
      "tuvi:birth-updated",
      () =>
        setTimeout(
          afterShell,
          200
        )
    );


    setTimeout(
      afterShell,
      260
    );

  }


  window.LuanTieuVanEngine = {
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
