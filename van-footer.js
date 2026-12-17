/* =========================================================
   VAN-FOOTER.JS

   HIỂN THỊ:
     ĐV.xxx / LN.xxx

   Ở chân 12 cung.

   File này:
   - không render lại cung
   - không render phụ tinh
   - không đụng Lưu Niên L.xxx
   - không đụng Tuần / Triệt
   - không đụng Tràng Sinh

   Chỉ cập nhật:
     footer trái  = ĐV.xxx
     footer phải  = LN.xxx
========================================================= */

(() => {
  "use strict";


  /* =====================================================
     1. DỮ LIỆU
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


  const PALACE_SHORT = [
    "MỆNH",
    "PHỤ",
    "PHÚC",
    "ĐIỀN",
    "QUAN",
    "NÔ",
    "DI",
    "TẬT",
    "TÀI",
    "TỬ",
    "PHỐI",
    "HUYNH"
  ];


  const YANG_STEMS = [
    "Giáp",
    "Bính",
    "Mậu",
    "Canh",
    "Nhâm"
  ];


  /*
     Pattern Lưu Niên Đại Hạn hiện tại.

     GIỮ NGUYÊN công thức đang dùng,
     chưa thay đổi trong đợt tối ưu này.
  */

  const LN_FORWARD_PATTERN = [
    0,
    6,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    0
  ];


  const LN_REVERSE_PATTERN = [
    0,
    6,
    7,
    6,
    5,
    4,
    3,
    2,
    1,
    0
  ];


  /* =====================================================
     2. HELPER
  ===================================================== */

  function mod(
    value,
    divisor
  ) {

    return (
      (
        value %
        divisor
      ) +
      divisor
    ) %
    divisor;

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

      ? String(value).trim()
      : fallback;

  }


  /* =====================================================
     3. NĂM SINH
  ===================================================== */

  function getBirthYear() {

    const year =
      Number(
        getValue(
          "birthInputYear"
        )
      );


    return (
      Number.isInteger(year) &&
      year > 1800 &&
      year < 2200
    )
      ? year
      : 0;

  }


  /* =====================================================
     4. NĂM XEM
  ===================================================== */

  function getViewYear() {

    const year =
      Number(
        getValue(
          "viewYear"
        )
      );


    if (
      Number.isInteger(year) &&
      year > 1800 &&
      year < 2200
    ) {

      return year;

    }


    return new Date()
      .getFullYear();

  }


  /* =====================================================
     5. TUỔI MỤ

     Ví dụ:
     2002 → 2026 = 25
  ===================================================== */

  function getNominalAge() {

    const birthYear =
      getBirthYear();


    const viewYear =
      getViewYear();


    if (
      !birthYear ||
      !viewYear
    ) {

      return 0;

    }


    return (
      viewYear -
      birthYear +
      1
    );

  }


  /* =====================================================
     6. CUNG MỆNH
  ===================================================== */

  function getMenhBranch() {

    const branch =
      getValue(
        "menhBranch"
      );


    if (
      BRANCHES.includes(
        branch
      )
    ) {

      return branch;

    }


    /*
       Fallback bằng data engine.
    */

    if (
      typeof palaceByBranch !==
      "undefined"
    ) {

      for (
        const [
          currentBranch,
          palaceName
        ]
        of Object.entries(
          palaceByBranch
        )
      ) {

        if (
          palaceName ===
          "MỆNH"
        ) {

          return currentBranch;

        }

      }

    }


    return "";

  }


  /* =====================================================
     7. CAN NĂM SINH
  ===================================================== */

  function getYearStem() {

    return getValue(
      "yearStem"
    );

  }


  /* =====================================================
     8. GIỚI TÍNH
  ===================================================== */

  function getGender() {

    const gender =
      getValue(
        "gender"
      );


    if (
      gender === "Nam" ||
      gender === "Nữ"
    ) {

      return gender;

    }


    /*
       Fallback form chính.
    */

    return (
      document.querySelector(
        'input[name="birthGender"]:checked'
      )?.value
      ||
      "Nam"
    );

  }


  /* =====================================================
     9. SỐ CỤC

     Ưu tiên engine getCuc().

     Không quét document.body nữa.
  ===================================================== */

  function getCucNumber() {

    const yearStem =
      getYearStem();


    const menhBranch =
      getMenhBranch();


    if (
      yearStem &&
      menhBranch &&
      typeof getCuc ===
        "function"
    ) {

      const number =
        getCuc(
          yearStem,
          menhBranch
        )?.number;


      if (
        [2, 3, 4, 5, 6]
          .includes(number)
      ) {

        return number;

      }

    }


    /*
       Fallback state nếu sau này project
       chuyển sang state tập trung.
    */

    const fallback =
      Number(
        window.tuviState?.cucNumber
        ??
        window.chartState?.cucNumber
        ??
        window.cucState?.number
      );


    return (
      [2, 3, 4, 5, 6]
        .includes(fallback)
    )
      ? fallback
      : 0;

  }


  /* =====================================================
     10. CHIỀU ĐẠI VẬN

     Dương Nam / Âm Nữ → thuận
     Âm Nam / Dương Nữ → nghịch
  ===================================================== */

  function getDirection() {

    const yearStem =
      getYearStem();


    const gender =
      getGender();


    /*
       Ưu tiên hàm chung từ dai-van.js.
    */

    if (
      typeof getDaiVanDirection ===
      "function"
    ) {

      return getDaiVanDirection(
        yearStem,
        gender
      );

    }


    const isYang =
      YANG_STEMS.includes(
        yearStem
      );


    return (
      (
        isYang &&
        gender === "Nam"
      )
      ||
      (
        !isYang &&
        gender === "Nữ"
      )
    )
      ? 1
      : -1;

  }


  /* =====================================================
     11. ĐẠI VẬN HIỆN TẠI
  ===================================================== */

  function getCurrentDaiVan() {

    const age =
      getNominalAge();


    const startAge =
      getCucNumber();


    const menhBranch =
      getMenhBranch();


    const direction =
      getDirection();


    if (
      !age ||
      !startAge ||
      !BRANCHES.includes(
        menhBranch
      )
    ) {

      return null;

    }


    /*
       Ví dụ Thổ Ngũ Cục:

       5–14  → vận 0
       15–24 → vận 1
       25–34 → vận 2
    */

    const periodIndex =
      Math.max(
        0,

        Math.floor(
          (
            age -
            startAge
          ) /
          10
        )
      );


    const menhIndex =
      BRANCHES.indexOf(
        menhBranch
      );


    const originBranch =
      BRANCHES[
        mod(
          menhIndex +
          direction *
          periodIndex,
          12
        )
      ];


    const currentPeriodStart =
      startAge +
      periodIndex *
      10;


    const yearInPeriod =
      age -
      currentPeriodStart +
      1;


    return {
      age,
      startAge,
      periodIndex,
      direction,
      menhBranch,
      originBranch,
      currentPeriodStart,
      yearInPeriod
    };

  }


  /* =====================================================
     12. GỐC LƯU NIÊN ĐẠI HẠN

     GIỮ NGUYÊN PATTERN HIỆN TẠI.
  ===================================================== */

  function getLuuNienOrigin(
    daiVan
  ) {

    if (!daiVan) {
      return "";
    }


    const rootIndex =
      BRANCHES.indexOf(
        daiVan.originBranch
      );


    if (
      rootIndex < 0
    ) {

      return "";

    }


    const yearNumber =
      Math.max(
        1,

        Math.min(
          10,
          Number(
            daiVan.yearInPeriod
          )
        )
      );


    const offsets =
      daiVan.direction === 1

        ? LN_FORWARD_PATTERN

        : LN_REVERSE_PATTERN;


    const offset =
      offsets[
        yearNumber - 1
      ];


    return BRANCHES[
      mod(
        rootIndex +
        offset,
        12
      )
    ];

  }


  /* =====================================================
     13. TÊN CUNG TƯƠNG ĐỐI

     origin = Hợi:

       Hợi  MỆNH
       Tý   PHỤ
       Sửu  PHÚC
       Dần  ĐIỀN
       Mão  QUAN
       Thìn NÔ
       Tỵ   DI
       Ngọ  TẬT
       Mùi  TÀI
       Thân TỬ
       Dậu  PHỐI
       Tuất HUYNH
  ===================================================== */

  function getRelativePalaceName(
    originBranch,
    targetBranch
  ) {

    const originIndex =
      BRANCHES.indexOf(
        originBranch
      );


    const targetIndex =
      BRANCHES.indexOf(
        targetBranch
      );


    if (
      originIndex < 0 ||
      targetIndex < 0
    ) {

      return "";

    }


    return (
      PALACE_SHORT[
        mod(
          targetIndex -
          originIndex,
          12
        )
      ]
      || ""
    );

  }


  /* =====================================================
     14. LẤY FOOTER TRÁI / PHẢI

     script.js hiện luôn dựng:

       footer-left
       footer-center
       footer-right

     Có fallback nth-child để tương thích.
  ===================================================== */

  function getFooterSides(
    palace
  ) {

    const footer =
      palace.querySelector(
        ".palace-footer"
      );


    if (!footer) {
      return null;
    }


    const left =
      footer.querySelector(
        ".footer-left"
      )
      ||
      footer.querySelector(
        "span:first-child"
      );


    const right =
      footer.querySelector(
        ".footer-right"
      )
      ||
      footer.querySelector(
        "span:last-child"
      );


    if (
      !left ||
      !right
    ) {

      return null;
    }


    return {
      left,
      right
    };

  }


  /* =====================================================
     15. RENDER ĐV.xxx / LN.xxx
  ===================================================== */

  function renderVanFooter() {

    const daiVan =
      getCurrentDaiVan();


    if (!daiVan) {

      return;

    }


    const dvOrigin =
      daiVan.originBranch;


    const lnOrigin =
      getLuuNienOrigin(
        daiVan
      );


    if (
      !dvOrigin ||
      !lnOrigin
    ) {

      return;

    }


    document
      .querySelectorAll(
        ".palace[data-branch]"
      )
      .forEach(
        palace => {

          const branch =
            palace.dataset.branch;


          if (
            !BRANCHES.includes(
              branch
            )
          ) {

            return;

          }


          const footer =
            getFooterSides(
              palace
            );


          if (!footer) {
            return;
          }


          const dvName =
            getRelativePalaceName(
              dvOrigin,
              branch
            );


          const lnName =
            getRelativePalaceName(
              lnOrigin,
              branch
            );


          if (
            !dvName ||
            !lnName
          ) {

            return;

          }


          footer.left.textContent =
            `ĐV.${dvName}`;


          footer.right.textContent =
            `LN.${lnName}`;


          footer.left.dataset
            .vanFooter =
              "ĐV";


          footer.right.dataset
            .vanFooter =
              "LN";

        }
      );


    const originPalaceName =
      (
        typeof palaceByBranch === "object"
        &&
        palaceByBranch
      )
        ? (
          palaceByBranch[dvOrigin]
          || ""
        )
        : "";


    document
      .querySelectorAll(
        ".palace[data-branch]"
      )
      .forEach(
        palace => {

          const isOrigin =
            palace.dataset.branch
            ===
            dvOrigin;


          palace.classList.toggle(
            "is-dai-van-origin",
            isOrigin
          );


          palace.classList.toggle(
            "is-luu-nien-origin",
            palace.dataset.branch
            ===
            lnOrigin
          );


          palace.classList.toggle(
            "is-tieu-van-origin",
            palace.dataset.branch
            ===
            lnOrigin
          );

        }
      );


    const lnPalaceName =
      (
        typeof palaceByBranch === "object"
        &&
        palaceByBranch
      )
        ? (
          palaceByBranch[lnOrigin]
          || ""
        )
        : "";


    window.vanFooterState = {

      birthYear:
        getBirthYear(),

      viewYear:
        getViewYear(),

      age:
        daiVan.age,

      menhBranch:
        daiVan.menhBranch,

      cucNumber:
        daiVan.startAge,

      direction:
        daiVan.direction,

      daiVanPeriod:
        daiVan.periodIndex,

      daiVanStartAge:
        daiVan.currentPeriodStart,

      daiVanEndAge:
        daiVan.currentPeriodStart
        +
        9,

      daiVanOrigin:
        dvOrigin,

      daiVanOriginPalace:
        originPalaceName,

      yearInDaiVan:
        daiVan.yearInPeriod,

      luuNienOrigin:
        lnOrigin,

      luuNienOriginPalace:
        lnPalaceName,

      tieuVanAge:
        daiVan.age,

      tieuVanYear:
        getViewYear(),

      tieuVanYearInPeriod:
        daiVan.yearInPeriod

    };


    document.dispatchEvent(
      new CustomEvent(
        "tuvi:daivan-updated",
        {
          detail:
            window.vanFooterState
        }
      )
    );

  }


  /* =====================================================
     16. DEBOUNCE REFRESH
  ===================================================== */

  let refreshTimer = null;


  function scheduleRefresh(
    delay = 20
  ) {

    clearTimeout(
      refreshTimer
    );


    refreshTimer =
      setTimeout(
        renderVanFooter,
        delay
      );

  }


  /* =====================================================
     17. EVENTS

     Không còn:
     - bắt click nút bằng text
     - 3 setTimeout liên tiếp
     - MutationObserver
     - nghe tuvi94:updated
     - nghe monthly-updated

     Vì stars / lưu tháng không dựng lại footer.
  ===================================================== */

  function bindEvents() {

    /*
       Khi lập lá số mới.
    */

    document.addEventListener(
      "tuvi:birth-updated",
      () =>
        scheduleRefresh(20)
    );


    /*
       Khi đổi năm xem.

       Lưu Niên hoàn thành rồi mới cập nhật footer.
    */

    document.addEventListener(
      "tuvi:annual-updated",
      () =>
        scheduleRefresh(20)
    );


    /*
       Hỗ trợ thay đổi trực tiếp các control engine
       khi debug / test thủ công.
    */

    const relevantInputs =
      new Set([
        "birthInputYear",
        "viewYear",
        "yearStem",
        "yearBranch",
        "gender",
        "menhBranch",
        "lunarMonth",
        "birthHour"
      ]);


    document.addEventListener(
      "change",
      event => {

        if (
          relevantInputs.has(
            event.target?.id
          )
        ) {

          scheduleRefresh(20);

        }

      }
    );

  }


  /* =====================================================
     18. INIT
  ===================================================== */

  function init() {

    bindEvents();

    /*
       van-footer.js được load cuối,
       nên lúc này footer đã tồn tại.
    */

    renderVanFooter();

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
     19. API
  ===================================================== */

  window.VanFooterEngine = {

    refresh:
      renderVanFooter,


    getState:
      () =>
        window.vanFooterState
        || null,


    getCurrentDaiVan,


    getLuuNienOrigin,


    getRelativePalaceName,


    debug:
      () => ({

        birthYear:
          getBirthYear(),

        viewYear:
          getViewYear(),

        age:
          getNominalAge(),

        cucNumber:
          getCucNumber(),

        menhBranch:
          getMenhBranch(),

        yearStem:
          getYearStem(),

        gender:
          getGender(),

        daiVan:
          getCurrentDaiVan(),

        state:
          window.vanFooterState
          || null

      })

  };

})();