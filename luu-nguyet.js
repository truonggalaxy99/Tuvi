/* =========================================================
   LUU-NGUYET.JS

   NHIỆM VỤ:
   - Tính Tiểu Hạn năm xem
   - An Th.1 → Th.12
   - Hiển thị Th.x ở góc phải cung
   - Chọn "Tháng xem"
   - Lưu state cho engine luận giải

   Chạy sau luu-nien.js
========================================================= */

(() => {
  "use strict";


  /* =====================================================
     1. 12 ĐỊA CHI
  ===================================================== */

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


  /* =====================================================
     2. KHỞI TIỂU HẠN THEO CHI NĂM SINH
  ===================================================== */

  const TIEU_HAN_START = {

    Dần: "Thìn",
    Ngọ: "Thìn",
    Tuất: "Thìn",

    Thân: "Tuất",
    Tý: "Tuất",
    Thìn: "Tuất",

    Tỵ: "Mùi",
    Dậu: "Mùi",
    Sửu: "Mùi",

    Hợi: "Sửu",
    Mão: "Sửu",
    Mùi: "Sửu"

  };


  /* =====================================================
     3. HELPERS
  ===================================================== */

  function mod12(number) {

    return (
      (number % 12) +
      12
    ) % 12;

  }


  function moveBranch(
    start,
    steps
  ) {

    const index =
      BRANCHES.indexOf(
        start
      );


    return index < 0
      ? ""
      : BRANCHES[
          mod12(
            index + steps
          )
        ];

  }


  function getValue(
    id,
    fallback = ""
  ) {

    const value =
      document
        .getElementById(id)
        ?.value;


    return value !== undefined &&
           value !== ""
      ? value
      : fallback;

  }


  /* =====================================================
     4. CHI NĂM XEM
  ===================================================== */

  function getViewYearBranch() {

    const year =
      Number(
        getValue(
          "viewYear"
        )
      );


    if (
      !Number.isFinite(year)
    ) {

      return "";
    }


    /*
       Ưu tiên engine Lưu Niên.
    */

    const canChi =
      window
        .LuuNienEngine
        ?.getYearCanChi
        ?.(year);


    if (
      canChi?.branch
    ) {

      return canChi.branch;

    }


    /*
       Fallback:
       năm 4 = Giáp Tý theo phép tính Can Chi.
    */

    return BRANCHES[
      mod12(
        year - 4
      )
    ];

  }


  /* =====================================================
     5. TIỂU HẠN NĂM XEM

     Nam → thuận
     Nữ  → nghịch
  ===================================================== */

  function getTieuHanBranch() {

    const birthBranch =
      getValue(
        "yearBranch"
      );


    const gender =
      getValue(
        "gender",
        "Nam"
      );


    const viewBranch =
      getViewYearBranch();


    const start =
      TIEU_HAN_START[
        birthBranch
      ];


    if (
      !birthBranch ||
      !viewBranch ||
      !start
    ) {

      return "";
    }


    const birthIndex =
      BRANCHES.indexOf(
        birthBranch
      );


    const viewIndex =
      BRANCHES.indexOf(
        viewBranch
      );


    if (
      birthIndex < 0 ||
      viewIndex < 0
    ) {

      return "";
    }


    const yearOffset =
      mod12(
        viewIndex -
        birthIndex
      );


    const direction =
      gender === "Nữ"
        ? -1
        : 1;


    return moveBranch(
      start,
      yearOffset *
      direction
    );

  }


  /* =====================================================
     6. VỊ TRÍ THÁNG 1

     Tiểu Hạn
       ↓ nghịch đến tháng sinh
       ↓ thuận đến giờ sinh
       = Tháng 1
  ===================================================== */

  function getFirstMonthBranch() {

    const tieuHan =
      getTieuHanBranch();


    const lunarMonth =
      Number(
        getValue(
          "lunarMonth"
        )
      );


    const birthHour =
      getValue(
        "birthHour"
      );


    const hourIndex =
      BRANCHES.indexOf(
        birthHour
      );


    if (
      !tieuHan ||
      !Number.isInteger(lunarMonth) ||
      lunarMonth < 1 ||
      lunarMonth > 12 ||
      hourIndex < 0
    ) {

      return "";
    }


    const birthMonthPosition =
      moveBranch(
        tieuHan,
        -(lunarMonth - 1)
      );


    return moveBranch(
      birthMonthPosition,
      hourIndex
    );

  }


  /* =====================================================
     7. TÍNH TH.1 → TH.12
  ===================================================== */

  function calculateLuuNguyet() {

    const tieuHanBranch =
      getTieuHanBranch();


    const firstMonthBranch =
      getFirstMonthBranch();


    const monthToBranch = {};
    const branchToMonth = {};


    if (
      firstMonthBranch
    ) {

      for (
        let month = 1;
        month <= 12;
        month++
      ) {

        const branch =
          moveBranch(
            firstMonthBranch,
            month - 1
          );


        monthToBranch[
          month
        ] =
          branch;


        branchToMonth[
          branch
        ] =
          month;

      }

    }


    return {
      tieuHanBranch,
      firstMonthBranch,
      monthToBranch,
      branchToMonth,

      selectedMonth: 1,
      selectedBranch: "",
      selectedPalace: "",

      selectedDay: 1,
      selectedDayBranch: "",
      selectedDayPalace: ""
    };

  }


  /* =====================================================
     8. HIỂN THỊ TH.x
  ===================================================== */

  function renderMonthLabels(
    state
  ) {

    document
      .querySelectorAll(
        ".palace-month"
      )
      .forEach(
        element =>
          element.remove()
      );


    document
      .querySelectorAll(
        ".palace[data-branch]"
      )
      .forEach(
        palace => {

          const branch =
            palace.dataset.branch;


          const month =
            state
              .branchToMonth[
                branch
              ];


          if (!month) {
            return;
          }


          const age =
            palace.querySelector(
              ".palace-age"
            );


          if (!age) {
            return;
          }


          let stack =
            age.closest(
              ".palace-age-stack"
            );


          if (!stack) {

            stack =
              document.createElement(
                "div"
              );

            stack.className =
              "palace-age-stack";

            age.replaceWith(
              stack
            );

            stack.appendChild(
              age
            );

          }


          const label =
            document.createElement(
              "div"
            );


          label.className =
            "palace-month";


          label.dataset.month =
            String(month);


          label.dataset.branch =
            branch;


          label.textContent =
            `Th.${month}`;


          label.title =
            "Xem luận tháng âm này";


          label.setAttribute(
            "role",
            "button"
          );


          label.tabIndex =
            0;


          stack.appendChild(
            label
          );

        }
      );


    updateSelectedMonth(
      state
    );

  }


  /* =====================================================
     9. THÁNG ĐANG XEM
  ===================================================== */

  function updateSelectedMonth(
    state
  ) {

    const selectedMonth =
      Number(
        getValue(
          "viewMonth",
          1
        )
      );


    const selectedBranch =
      state
        .monthToBranch[
          selectedMonth
        ]
      || "";


    const selectedPalace =
      selectedBranch

        ? (
            typeof palaceByBranch !==
            "undefined"

              ? palaceByBranch[
                  selectedBranch
                ] || ""

              : ""
          )

        : "";


    document
      .querySelectorAll(
        ".palace-month"
      )
      .forEach(
        label => {

          label.classList.toggle(
            "active-month",

            Number(
              label.dataset.month
            ) ===
            selectedMonth
          );

        }
      );


    const selectedDay =
      Number(
        getValue(
          "viewDay",
          1
        )
      );


    const selectedDayBranch =
      state.firstMonthBranch
        ? moveBranch(
          state.firstMonthBranch,
          Math.max(
            0,
            (
              Number.isFinite(
                selectedDay
              )
                ? selectedDay
                : 1
            ) - 1
          )
        )
        : "";


    const selectedDayPalace =
      selectedDayBranch
        ? (
          typeof palaceByBranch !== "undefined"
            ? palaceByBranch[selectedDayBranch] || ""
            : ""
        )
        : "";


    document
      .querySelectorAll(
        ".palace[data-branch]"
      )
      .forEach(
        palace => {

          palace.classList.toggle(
            "is-luu-nguyet-origin",
            palace.dataset.branch === selectedBranch
          );


          palace.classList.toggle(
            "is-tieu-han-origin",
            palace.dataset.branch === state.tieuHanBranch
          );


          palace.classList.toggle(
            "is-luu-nhat-origin",
            palace.dataset.branch === selectedDayBranch
          );

        }
      );


    const info =
      document.getElementById(
        "viewMonthInfo"
      );


    if (info) {

      info.textContent =
        selectedBranch
          ? `→ ${selectedPalace} (${selectedBranch})`
          : "";

    }


    const dayInfo =
      document.getElementById(
        "viewDayInfo"
      );


    if (dayInfo) {

      dayInfo.textContent =
        selectedDayBranch
          ? `→ ${selectedDayPalace} (${selectedDayBranch})`
          : "";

    }


    state.selectedMonth =
      selectedMonth;


    state.selectedBranch =
      selectedBranch;


    state.selectedPalace =
      selectedPalace;


    state.selectedDay =
      Number.isFinite(
        selectedDay
      )
        ? selectedDay
        : 1;


    state.selectedDayBranch =
      selectedDayBranch;


    state.selectedDayPalace =
      selectedDayPalace;


    state.tieuHanPalace =
      state.tieuHanBranch
        ? (
          typeof palaceByBranch !== "undefined"
            ? palaceByBranch[state.tieuHanBranch] || ""
            : ""
        )
        : "";


    state.viewYear =
      Number(
        getValue(
          "viewYear",
          0
        )
      )
      || null;

  }


  /* =====================================================
     10. TẠO CONTROL THÁNG XEM
  ===================================================== */

  function createDaySelect() {

    if (
      document.getElementById(
        "viewDay"
      )
    ) {

      return;

    }


    const field =
      document.createElement(
        "div"
      );


    field.className =
      "demo-control";


    field.innerHTML = `
      <label for="viewDay">
        Ngày xem (âm):
      </label>

      <select id="viewDay">
        ${
          Array
            .from(
              { length: 30 },
              (_, index) => {
                const day = index + 1;
                return `<option value="${day}">Ngày ${day}</option>`;
              }
            )
            .join("")
        }
      </select>

      <span id="viewDayInfo" class="view-month-info"></span>
    `;


    const monthField =
      document
        .getElementById(
          "viewMonth"
        )
        ?.closest(
          ".demo-control, .annual-year-control"
        );


    const mount =
      monthField?.parentElement
      ||
      document.querySelector(
        ".demo-controls, .chart-controls, #chartControls"
      )
      ||
      document.body;


    if (
      monthField
      &&
      monthField.nextSibling
    ) {

      mount.insertBefore(
        field,
        monthField.nextSibling
      );

    }

    else {

      mount.appendChild(
        field
      );

    }

  }


  function createMonthSelect() {

    if (
      document.getElementById(
        "viewMonth"
      )
    ) {

      createDaySelect();

      return;
    }


    const field =
      document.createElement(
        "div"
      );


    field.className =
      "demo-control";


    field.innerHTML = `
      <label for="viewMonth">
        Tháng xem (âm):
      </label>

      <select id="viewMonth">

        ${Array
          .from(
            { length: 12 },
            (_, index) => {

              const month =
                index + 1;


              return `
                <option value="${month}">
                  Tháng ${month}
                </option>
              `;

            }
          )
          .join("")}

      </select>

      <span
        id="viewMonthInfo"
        class="view-month-info"
      ></span>
    `;


    const yearField =
      document
        .getElementById(
          "viewYear"
        )
        ?.closest(
          ".demo-control, .annual-year-control"
        );


    const mount =
      document.getElementById(
        "viewControlsMount"
      )
      ||
      document.getElementById(
        "inputPanel"
      )
      ||
      document.querySelector(
        ".center-content"
      );


    if (
      yearField?.parentElement
    ) {

      yearField.insertAdjacentElement(
        "afterend",
        field
      );

    }

    else if (mount) {

      mount.appendChild(
        field
      );

    }


    createDaySelect();

  }


  /* =====================================================
     11. CSS

     Sau khi dọn hết project,
     phần này có thể chuyển sang style.css.
  ===================================================== */

  function ensureStyle() {

    if (
      document.getElementById(
        "luu-nguyet-style"
      )
    ) {

      return;
    }


    const style =
      document.createElement(
        "style"
      );


    style.id =
      "luu-nguyet-style";


    style.textContent = `

      .palace-age-stack {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        justify-self: end;
        line-height: 1;
        z-index: 1;
      }

      .palace-month {
        position: static;

        margin: 0;
        padding: 1px 0 1px 4px;

        font-size: 10px;
        font-weight: 700;
        line-height: 1.05;

        text-align: right;
        color: #111;

        white-space: nowrap;
        cursor: pointer;
      }

      .palace-month.active-month {
        font-weight: 800;
        text-decoration: underline;
      }

      .view-month-info {
        min-width: 120px;

        font-size: 12px;
        font-weight: 600;
      }

      @media (max-width: 820px) {

        .palace-month {
          font-size: var(--c-meta, 5.63px) !important;
          line-height: 1.05;
        }

        .view-month-info {
          min-width: 80px;
          font-size: 9px;
        }

      }

    `;


    document.head.appendChild(
      style
    );

  }


  /* =====================================================
     12. REFRESH TOÀN BỘ
  ===================================================== */

  let refreshTimer = null;


  function refreshLuuNguyet() {

    clearTimeout(
      refreshTimer
    );


    refreshTimer =
      setTimeout(
        refreshLuuNguyetNow,
        40
      );

  }


  function refreshLuuNguyetNow() {

    const state =
      calculateLuuNguyet();


    window.luuNguyetState =
      state;


    renderMonthLabels(
      state
    );


    document.dispatchEvent(
      new CustomEvent(
        "tuvi:monthly-updated",
        {
          detail:
            state
        }
      )
    );


    document.dispatchEvent(
      new CustomEvent(
        "tuvi:daily-updated",
        {
          detail:
            state
        }
      )
    );


    console.info(
      "[Lưu Nguyệt]",
      "Tiểu Hạn:",
      state.tieuHanBranch,
      "| Th.1:",
      state.firstMonthBranch,
      "| Ngày:",
      state.selectedDay,
      state.selectedDayBranch
    );

  }


  /* =====================================================
     13. CHỈ ĐỔI THÁNG XEM
  ===================================================== */

  function refreshSelectedMonthOnly() {

    const state =
      window.luuNguyetState;


    if (!state) {

      refreshLuuNguyet();

      return;
    }


    updateSelectedMonth(
      state
    );


    document.dispatchEvent(
      new CustomEvent(
        "tuvi:monthly-selected",
        {
          detail:
            state
        }
      )
    );

  }


  /* =====================================================
     14. EVENTS

     Không bind lại:
     - viewYear
     - yearBranch
     - gender
     - lunarMonth
     - birthHour
     - tuvi94:updated

     Vì mọi thay đổi đó cuối cùng đều làm
     Lưu Niên phát tuvi:annual-updated.

     → Lưu Nguyệt chỉ cần nghe 1 đầu mối.
  ===================================================== */

  function bindEvents() {

    document
      .getElementById(
        "viewMonth"
      )
      ?.addEventListener(
        "change",
        refreshSelectedMonthOnly
      );


    document
      .getElementById(
        "viewDay"
      )
      ?.addEventListener(
        "change",
        () => {

          refreshSelectedMonthOnly();


          document.dispatchEvent(
            new CustomEvent(
              "tuvi:daily-selected",
              {
                detail:
                  window.luuNguyetState
              }
            )
          );

        }
      );


    document.addEventListener(
      "tuvi:annual-updated",
      refreshLuuNguyet
    );


    /*
       Nghe thêm birth-updated để tránh lệch
       nhãn tháng khi lập lá số lần đầu.
    */

    document.addEventListener(
      "tuvi:birth-updated",
      refreshLuuNguyet
    );

  }


  /* =====================================================
     15. INIT
  ===================================================== */

  function init() {

    ensureStyle();

    createMonthSelect();

    bindEvents();

    refreshLuuNguyetNow();

  }


  if (
    document.readyState ===
    "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      init,
      {
        once: true
      }
    );

  }

  else {

    init();

  }


  /* =====================================================
     16. API
  ===================================================== */

  window.LuuNguyetEngine = {

    calculate:
      calculateLuuNguyet,

    refresh:
      refreshLuuNguyet,

    getTieuHan:
      getTieuHanBranch,

    getFirstMonth:
      getFirstMonthBranch,

    getState:
      () =>
        window.luuNguyetState
        || null

  };

})();