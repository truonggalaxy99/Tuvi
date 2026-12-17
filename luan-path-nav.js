/* =========================================================
   LUAN-PATH-NAV.JS

   Đường dẫn vận hạn kiểu thư mục:
   Đại vận › Năm › Tháng › Ngày
   Giúp người mới hiểu thứ tự đọc và bấm nhảy tầng.
========================================================= */

(() => {
  "use strict";

  const LEVELS = [
    {
      id: "daivan",
      mode: "daivan",
      short: "Đại vận"
    },
    {
      id: "nam",
      mode: "tieuvan",
      short: "Năm"
    },
    {
      id: "thang",
      mode: "luunguyet",
      short: "Tháng"
    },
    {
      id: "ngay",
      mode: "luunhat",
      short: "Ngày"
    }
  ];


  function vanState() {

    return (
      window.VanFooterEngine?.getState?.()
      ||
      window.vanFooterState
      ||
      null
    );

  }


  function monthState() {

    return (
      window.LuuNguyetEngine?.getState?.()
      ||
      window.luuNguyetState
      ||
      null
    );

  }


  function activeMode() {

    const body =
      document.body.classList;


    if (
      body.contains(
        "luan-mode-luunhat"
      )
    ) {

      return "luunhat";

    }


    if (
      body.contains(
        "luan-mode-luunguyet"
      )
    ) {

      return "luunguyet";

    }


    if (
      body.contains(
        "luan-mode-tieuvan"
      )
      ||
      body.contains(
        "luan-mode-tieuhan"
      )
    ) {

      return "tieuvan";

    }


    if (
      body.contains(
        "luan-mode-daivan"
      )
    ) {

      return "daivan";

    }


    if (
      body.contains(
        "luan-mode-tongquan"
      )
    ) {

      return "tongquan";

    }


    return "cung";

  }


  function depthOf(
    mode
  ) {

    if (
      mode === "luunhat"
    ) {

      return 3;

    }


    if (
      mode === "luunguyet"
    ) {

      return 2;

    }


    if (
      mode === "tieuvan"
      ||
      mode === "tieuhan"
    ) {

      return 1;

    }


    if (
      mode === "daivan"
      ||
      mode === "tongquan"
    ) {

      return 0;

    }


    return -1;

  }


  function crumbLabels() {

    const vs =
      vanState();


    const ms =
      monthState();


    const year =
      vs?.viewYear
      ||
      ms?.viewYear
      || "—";


    const month =
      ms?.selectedMonth
      || "—";


    const day =
      ms?.selectedDay
      || 1;


    const dvLabel =
      vs?.daiVanStartAge
      &&
      vs?.daiVanEndAge
        ? `Đại vận ${vs.daiVanStartAge}–${vs.daiVanEndAge}`
        : "Đại vận";


    const namPalace =
      vs?.luuNienOriginPalace
      ||
      ms?.tieuHanPalace
      || "";


    const thangPalace =
      ms?.selectedPalace
      || "";


    const ngayPalace =
      ms?.selectedDayPalace
      || "";


    return [
      {
        ...LEVELS[0],
        label: dvLabel,
        detail:
          vs?.daiVanOriginPalace
            ? `gốc ${vs.daiVanOriginPalace}`
            : "nền 10 năm"
      },
      {
        ...LEVELS[1],
        label: `Năm ${year}`,
        detail:
          namPalace
            ? `LN/TH · ${namPalace}`
            : "hạn năm"
      },
      {
        ...LEVELS[2],
        label: `Tháng ${month}`,
        detail:
          thangPalace
            ? `âm · ${thangPalace}`
            : "hạn tháng âm"
      },
      {
        ...LEVELS[3],
        label: `Ngày ${day}`,
        detail:
          ngayPalace
            ? `âm · ${ngayPalace}`
            : "hạn ngày âm"
      }
    ];

  }


  function render() {

    const host =
      document.getElementById(
        "luanPathNav"
      );


    if (
      !host
    ) {

      return;

    }


    const mode =
      activeMode();


    const depth =
      depthOf(
        mode
      );


    const crumbs =
      crumbLabels();


    const showPath =
      depth >= 0
      ||
      mode === "tongquan"
      ||
      mode === "cung";


    if (
      !showPath
    ) {

      host.hidden =
        true;


      host.innerHTML =
        "";


      return;

    }


    host.hidden =
      false;


    const activeDepth =
      mode === "tongquan" || mode === "cung"
        ? -1
        : depth;


    host.innerHTML = `
      <div class="luan-path-head">
        <span class="luan-path-title">Đường dẫn xem hạn</span>
        <span class="luan-path-hint">Như thư mục: bấm tầng lớn hơn để lùi · đọc trái → phải</span>
      </div>
      <ol class="luan-path-trail" aria-label="Đường dẫn Đại vận › Năm › Tháng › Ngày">
        ${
          crumbs.map(
            (c, i) => {
              const isActive =
                i === activeDepth;


              const isAncestor =
                activeDepth >= 0
                &&
                i < activeDepth;


              const cls = [
                "luan-path-crumb",
                isActive
                  ? "is-active"
                  : "",
                isAncestor
                  ? "is-ancestor"
                  : "",
                i > activeDepth
                &&
                activeDepth >= 0
                  ? "is-ahead"
                  : ""
              ].filter(Boolean).join(" ");


              return `
                <li class="${cls}">
                  ${
                    i > 0
                      ? `<span class="luan-path-sep" aria-hidden="true">›</span>`
                      : ""
                  }
                  <button
                    type="button"
                    class="luan-path-btn"
                    data-path-mode="${c.mode}"
                    data-path-level="${c.id}"
                    aria-current="${isActive ? "step" : "false"}"
                  >
                    <span class="luan-path-btn-main">${c.label}</span>
                    <span class="luan-path-btn-sub">${c.detail}</span>
                  </button>
                </li>
              `;
            }
          ).join("")
        }
      </ol>
      <div class="luan-path-axis" id="luanPathAxis" hidden></div>
    `;


    host
      .querySelectorAll(
        "[data-path-mode]"
      )
      .forEach(
        btn => {

          btn.addEventListener(
            "click",
            () => {

              const next =
                btn.dataset.pathMode;


              window.LuanMode?.setMode?.(
                next
              );


              const shell =
                document.querySelector(
                  ".luan-mode-shell"
                );


              shell?.scrollIntoView({
                block: "start",
                behavior: "smooth"
              });

            }
          );

        }
      );


    renderAxis(
      mode
    );

  }


  function renderAxis(
    mode
  ) {

    const axis =
      document.getElementById(
        "luanPathAxis"
      );


    if (
      !axis
    ) {

      return;

    }


    const ms =
      monthState();


    const vs =
      vanState();


    if (
      mode === "luunhat"
      &&
      ms?.firstMonthBranch
    ) {

      const day =
        Number(
          ms.selectedDay
        ) || 1;


      const BRANCHES = [
        "Tý",
        "Sửu",
        "Dần",
        "Mão",
        "Thìn",
        "Tỵ",
        "Ngọ",
        "Mùi",
        "Thân",
        "Dậu",
        "Tuất",
        "Hợi"
      ];


      const start =
        BRANCHES.indexOf(
          ms.firstMonthBranch
        );


      axis.hidden =
        false;


      axis.innerHTML = `
        <div class="luan-axis-label">Chọn ngày âm trong tháng ${ms.selectedMonth || "—"}</div>
        <div class="luan-axis-row">
          <button type="button" class="luan-axis-step" data-axis-day="${Math.max(1, day - 1)}" ${day <= 1 ? "disabled" : ""} aria-label="Ngày trước">‹</button>
          <div class="luan-axis-track" role="listbox" aria-label="Trục ngày âm">
            ${
              Array.from(
                {
                  length: 30
                },
                (_, i) => {

                  const d =
                    i + 1;


                  const branch =
                    start >= 0
                      ? BRANCHES[(start + d - 1) % 12]
                      : "";


                  const palace =
                    palaceByBranch?.[branch]
                    || branch;


                  return `
                    <button
                      type="button"
                      class="luan-axis-item${d === day ? " is-active" : ""}"
                      data-axis-day="${d}"
                      role="option"
                      aria-selected="${d === day}"
                    >
                      <span class="luan-axis-num">${d}</span>
                      <span class="luan-axis-sub">${palace}</span>
                    </button>
                  `;

                }
              ).join("")
            }
          </div>
          <button type="button" class="luan-axis-step" data-axis-day="${Math.min(30, day + 1)}" ${day >= 30 ? "disabled" : ""} aria-label="Ngày sau">›</button>
        </div>
      `;


      bindAxisDays(
        axis
      );


      requestAnimationFrame(
        () =>
          scrollAxisToActive(
            axis
          )
      );


      return;

    }


    if (
      mode === "luunguyet"
      &&
      ms?.monthToBranch
    ) {

      const month =
        Number(
          ms.selectedMonth
        ) || 1;


      axis.hidden =
        false;


      axis.innerHTML = `
        <div class="luan-axis-label">Chọn tháng âm trong năm ${vs?.viewYear || ms.viewYear || "—"}</div>
        <div class="luan-axis-row">
          <button type="button" class="luan-axis-step" data-axis-month="${Math.max(1, month - 1)}" ${month <= 1 ? "disabled" : ""} aria-label="Tháng trước">‹</button>
          <div class="luan-axis-track" role="listbox" aria-label="Trục tháng âm">
            ${
              Array.from(
                {
                  length: 12
                },
                (_, i) => {

                  const m =
                    i + 1;


                  const branch =
                    ms.monthToBranch[m]
                    || "";


                  const palace =
                    palaceByBranch?.[branch]
                    || branch
                    || "—";


                  return `
                    <button
                      type="button"
                      class="luan-axis-item${m === month ? " is-active" : ""}"
                      data-axis-month="${m}"
                      role="option"
                      aria-selected="${m === month}"
                    >
                      <span class="luan-axis-num">Th.${m}</span>
                      <span class="luan-axis-sub">${palace}</span>
                    </button>
                  `;

                }
              ).join("")
            }
          </div>
          <button type="button" class="luan-axis-step" data-axis-month="${Math.min(12, month + 1)}" ${month >= 12 ? "disabled" : ""} aria-label="Tháng sau">›</button>
        </div>
      `;


      bindAxisMonths(
        axis
      );


      requestAnimationFrame(
        () =>
          scrollAxisToActive(
            axis
          )
      );


      return;

    }


    axis.hidden =
      true;


    axis.innerHTML =
      "";

  }


  function scrollAxisToActive(
    axis
  ) {

    const track =
      axis.querySelector(
        ".luan-axis-track"
      );


    const active =
      axis.querySelector(
        ".luan-axis-item.is-active"
      );


    if (
      !track
      ||
      !active
    ) {

      return;

    }


    const left =
      active.offsetLeft
      -
      track.clientWidth / 2
      +
      active.clientWidth / 2;


    track.scrollTo({
      left:
        Math.max(
          0,
          left
        ),
      behavior: "smooth"
    });

  }


  function jumpDay(
    day
  ) {

    const select =
      document.getElementById(
        "viewDay"
      );


    if (
      !select
      ||
      !Number.isFinite(
        day
      )
    ) {

      return;

    }


    select.value =
      String(
        day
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
      "luunhat"
    );

  }


  function jumpMonth(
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
    ) {

      return;

    }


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

  }


  function bindAxisDays(
    axis
  ) {

    axis
      .querySelectorAll(
        "[data-axis-day]"
      )
      .forEach(
        btn => {

          btn.addEventListener(
            "click",
            () =>
              jumpDay(
                Number(
                  btn.dataset.axisDay
                )
              )
          );

        }
      );

  }


  function bindAxisMonths(
    axis
  ) {

    axis
      .querySelectorAll(
        "[data-axis-month]"
      )
      .forEach(
        btn => {

          btn.addEventListener(
            "click",
            () =>
              jumpMonth(
                Number(
                  btn.dataset.axisMonth
                )
              )
          );

        }
      );

  }


  function ensureHost() {

    let host =
      document.getElementById(
        "luanPathNav"
      );


    if (
      host
    ) {

      return host;

    }


    const tabs =
      document.querySelector(
        ".luan-mode-tabs"
      );


    if (
      !tabs
      ||
      !tabs.parentElement
    ) {

      return null;

    }


    host =
      document.createElement(
        "nav"
      );


    host.id =
      "luanPathNav";


    host.className =
      "luan-path-nav";


    host.setAttribute(
      "aria-label",
      "Đường dẫn vận hạn"
    );


    tabs.insertAdjacentElement(
      "afterend",
      host
    );


    return host;

  }


  function refresh() {

    ensureHost();

    render();

  }


  function init() {

    [
      "tuvi:luan-shell-ready",
      "tuvi:daivan-updated",
      "tuvi:monthly-updated",
      "tuvi:monthly-selected",
      "tuvi:daily-updated",
      "tuvi:daily-selected",
      "tuvi:chart-shown",
      "tuvi:birth-updated"
    ].forEach(
      ev =>
        document.addEventListener(
          ev,
          () =>
            setTimeout(
              refresh,
              40
            )
        )
    );


    setTimeout(
      refresh,
      300
    );

  }


  window.LuanPathNav = {
    refresh,
    render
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
