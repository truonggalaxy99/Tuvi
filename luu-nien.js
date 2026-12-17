/* =========================================================
   LUU-NIEN.JS
   SAO LƯU NIÊN

   Bộ hiện tại: 19 sao

   - L.Thái Tuế
   - L.Tang Môn
   - L.Bạch Hổ

   - L.Lộc Tồn
   - L.Kình Dương

   - L.Thiên Khôi
   - L.Thiên Việt

   - L.Văn Xương
   - L.Văn Khúc

   - L.Thiên Mã
   - L.Đào Hoa
   - L.Hồng Loan
   - L.Kiếp Sát

   - L.Thiên Khốc
   - L.Thiên Hư

   - L.Hóa Lộc
   - L.Hóa Quyền
   - L.Hóa Khoa
   - L.Hóa Kỵ
========================================================= */

(() => {
  "use strict";


  /* =====================================================
     1. CAN - CHI
  ===================================================== */

  const STEMS = [
    "Giáp",
    "Ất",
    "Bính",
    "Đinh",
    "Mậu",
    "Kỷ",
    "Canh",
    "Tân",
    "Nhâm",
    "Quý"
  ];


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
     2. MÀU

     Ưu tiên bảng màu của script.js.
  ===================================================== */

  const COLORS =
    typeof ELEMENT_COLORS !== "undefined"
      ? ELEMENT_COLORS
      : {
          Kim: "#9e9e9e",
          Mộc: "#009b4d",
          Thủy: "#000000",
          Hỏa: "#ff1a1a",
          Thổ: "#f2a000"
        };


  /* =====================================================
     3. META DỰ PHÒNG

     Bình thường lấy từ Star94Appearance.meta.
  ===================================================== */

  const FALLBACK_META = {

    "Thái Tuế":
      { element: "Hỏa", side: "right" },

    "Tang Môn":
      { element: "Mộc", side: "right" },

    "Bạch Hổ":
      { element: "Kim", side: "right" },


    "Lộc Tồn":
      { element: "Thổ", side: "left" },

    "Kình Dương":
      { element: "Kim", side: "right" },


    "Thiên Khôi":
      { element: "Hỏa", side: "left" },

    "Thiên Việt":
      { element: "Hỏa", side: "left" },


    "Văn Xương":
      { element: "Kim", side: "left" },

    "Văn Khúc":
      { element: "Thủy", side: "left" },


    "Thiên Mã":
      { element: "Hỏa", side: "left" },

    "Đào Hoa":
      { element: "Mộc", side: "left" },

    "Hồng Loan":
      { element: "Thủy", side: "left" },

    "Kiếp Sát":
      { element: "Hỏa", side: "right" },


    "Thiên Khốc":
      { element: "Thủy", side: "right" },

    "Thiên Hư":
      { element: "Thủy", side: "right" },


    "Hóa Lộc":
      { element: "Mộc", side: "left" },

    "Hóa Quyền":
      { element: "Thủy", side: "left" },

    "Hóa Khoa":
      { element: "Thủy", side: "left" },

    "Hóa Kỵ":
      { element: "Thủy", side: "right" }

  };


  /* =====================================================
     4. LỘC TỒN
  ===================================================== */

  const LOC_TON = {
    Giáp: "Dần",
    Ất: "Mão",
    Bính: "Tỵ",
    Đinh: "Ngọ",
    Mậu: "Tỵ",
    Kỷ: "Ngọ",
    Canh: "Thân",
    Tân: "Dậu",
    Nhâm: "Hợi",
    Quý: "Tý"
  };


  /* =====================================================
     5. KHÔI - VIỆT
  ===================================================== */

  const KHOI_VIET = {
    Giáp: ["Sửu", "Mùi"],
    Ất: ["Tý", "Thân"],
    Bính: ["Hợi", "Dậu"],
    Đinh: ["Hợi", "Dậu"],
    Mậu: ["Sửu", "Mùi"],
    Kỷ: ["Tý", "Thân"],
    Canh: ["Ngọ", "Dần"],
    Tân: ["Ngọ", "Dần"],
    Nhâm: ["Mão", "Tỵ"],
    Quý: ["Mão", "Tỵ"]
  };


  /* =====================================================
     6. LƯU XƯƠNG - KHÚC
  ===================================================== */

  const XUONG_KHUC = {

    Giáp: {
      xuong: "Tỵ",
      khuc: "Dậu"
    },

    Ất: {
      xuong: "Ngọ",
      khuc: "Thân"
    },

    Bính: {
      xuong: "Thân",
      khuc: "Ngọ"
    },

    Đinh: {
      xuong: "Dậu",
      khuc: "Tỵ"
    },

    Mậu: {
      xuong: "Thân",
      khuc: "Ngọ"
    },

    Kỷ: {
      xuong: "Dậu",
      khuc: "Tỵ"
    },

    Canh: {
      xuong: "Hợi",
      khuc: "Mão"
    },

    Tân: {
      xuong: "Tý",
      khuc: "Dần"
    },

    Nhâm: {
      xuong: "Dần",
      khuc: "Tý"
    },

    Quý: {
      xuong: "Mão",
      khuc: "Hợi"
    }

  };


  /* =====================================================
     7. LƯU TỨ HÓA
     Lộc - Quyền - Khoa - Kỵ
  ===================================================== */

  const TU_HOA = {

    Giáp: [
      "Liêm Trinh",
      "Phá Quân",
      "Vũ Khúc",
      "Thái Dương"
    ],

    Ất: [
      "Thiên Cơ",
      "Thiên Lương",
      "Tử Vi",
      "Thái Âm"
    ],

    Bính: [
      "Thiên Đồng",
      "Thiên Cơ",
      "Văn Xương",
      "Liêm Trinh"
    ],

    Đinh: [
      "Thái Âm",
      "Thiên Đồng",
      "Thiên Cơ",
      "Cự Môn"
    ],

    Mậu: [
      "Tham Lang",
      "Thái Âm",
      "Hữu Bật",
      "Thiên Cơ"
    ],

    Kỷ: [
      "Vũ Khúc",
      "Tham Lang",
      "Thiên Lương",
      "Văn Khúc"
    ],

    Canh: [
      "Thái Dương",
      "Vũ Khúc",
      "Thái Âm",
      "Thiên Đồng"
    ],

    /*
       Tân (chuẩn Toàn Thư):
       Cự Môn → Lộc, Thái Dương → Quyền,
       Văn Khúc → Khoa, Văn Xương → Kỵ
       (khớp stars.js nguyên cục)
    */
    Tân: [
      "Cự Môn",
      "Thái Dương",
      "Văn Khúc",
      "Văn Xương"
    ],

    Nhâm: [
      "Thiên Lương",
      "Tử Vi",
      "Tả Phù",
      "Vũ Khúc"
    ],

    Quý: [
      "Phá Quân",
      "Cự Môn",
      "Thái Âm",
      "Tham Lang"
    ]

  };


  const HOA_NAMES = [
    "Hóa Lộc",
    "Hóa Quyền",
    "Hóa Khoa",
    "Hóa Kỵ"
  ];


  /* =====================================================
     8. HELPERS
  ===================================================== */

  function mod(
    number,
    divisor
  ) {

    return (
      (
        number %
        divisor
      ) +
      divisor
    ) %
    divisor;

  }


  function move(
    branch,
    steps
  ) {

    const index =
      BRANCHES.indexOf(
        branch
      );


    if (index < 0) {
      return "";
    }


    return BRANCHES[
      mod(
        index + steps,
        12
      )
    ];

  }


  function normalizeName(
    value
  ) {

    return String(
      value || ""
    )
      .normalize("NFC")

      /*
         Bỏ mọi kiểu + / - ở đầu.
      */
      .replace(
        /^[+\-−–—﹣－＋\s]+/u,
        ""
      )

      /*
         Bỏ trạng thái (M/V/Đ/B/H).
      */
      .replace(
        /\s*\([^)]*\)\s*$/u,
        ""
      )

      .replace(
        /\s+/g,
        " "
      )

      .trim()

      .toUpperCase();

  }


  /* =====================================================
     9. CAN CHI NĂM

     1984 = Giáp Tý.
  ===================================================== */

  function getYearCanChi(
    year
  ) {

    return {

      year,

      stem:
        STEMS[
          mod(
            year - 4,
            10
          )
        ],

      branch:
        BRANCHES[
          mod(
            year - 4,
            12
          )
        ]

    };

  }


  /* =====================================================
     10. META SAO
  ===================================================== */

  function getStarMeta(
    name
  ) {

    const source =
      window
        .Star94Appearance
        ?.meta
        ?.[name]
      ||
      FALLBACK_META[
        name
      ]
      ||
      {};


    return {

      element:
        source.element || "",

      side:
        source.side || "left"

    };

  }


  /* =====================================================
     11. NHÓM TAM HỢP CHI NĂM
  ===================================================== */

  function getYearBranchGroup(
    branch
  ) {

    if (
      [
        "Thân",
        "Tý",
        "Thìn"
      ].includes(branch)
    ) {

      return {
        thienMa: "Dần",
        daoHoa: "Dậu",
        kiepSat: "Tỵ"
      };

    }


    if (
      [
        "Tỵ",
        "Dậu",
        "Sửu"
      ].includes(branch)
    ) {

      return {
        thienMa: "Hợi",
        daoHoa: "Ngọ",
        kiepSat: "Dần"
      };

    }


    if (
      [
        "Dần",
        "Ngọ",
        "Tuất"
      ].includes(branch)
    ) {

      return {
        thienMa: "Thân",
        daoHoa: "Mão",
        kiepSat: "Hợi"
      };

    }


    return {
      thienMa: "Tỵ",
      daoHoa: "Tý",
      kiepSat: "Thân"
    };

  }


  /* =====================================================
     12. TÌM CHÍNH TINH

     ƯU TIÊN DATA thật của script.js.

     Không phụ thuộc chữ:
       +Thiên Đồng (H)
       -Thiên Cơ (H)
       -Liêm Trinh (M)
  ===================================================== */

  function findMainStarBranch(
    starName
  ) {

    const target =
      normalizeName(
        starName
      );


    /*
       DATA trực tiếp từ script.js.
    */

    if (
      typeof mainStarsByBranch !==
      "undefined"
    ) {

      for (
        const [
          branch,
          stars
        ]
        of Object.entries(
          mainStarsByBranch
        )
      ) {

        const found =
          (
            stars || []
          )
            .some(
              star => {

                if (
                  normalizeName(
                    star.name
                  )
                  ===
                  target
                ) {

                  return true;

                }


                if (
                  typeof MAIN_STAR_LABELS !==
                  "undefined"
                ) {

                  return (
                    normalizeName(
                      MAIN_STAR_LABELS[
                        star.name
                      ]
                    )
                    ===
                    target
                  );

                }


                return false;

              }
            );


        if (found) {

          return branch;

        }

      }

    }


    /*
       Fallback DOM.
    */

    for (
      const palace
      of document.querySelectorAll(
        ".palace[data-branch]"
      )
    ) {

      for (
        const element
        of palace.querySelectorAll(
          ".main-star-item"
        )
      ) {

        if (
          normalizeName(
            element.textContent
          )
          ===
          target
        ) {

          return (
            palace.dataset.branch ||
            ""
          );

        }

      }

    }


    return "";

  }


  /* =====================================================
     13. TÌM SAO NGUYÊN CỤC

     Phụ tinh → tuvi94
     Chính tinh → mainStarsByBranch
  ===================================================== */

  function findNatalStarBranch(
    starName
  ) {

    const auxBranch =
      window
        .tuvi94
        ?.placement
        ?.[starName];


    if (auxBranch) {

      return auxBranch;

    }


    return findMainStarBranch(
      starName
    );

  }


  /* =====================================================
     14. STATE RỖNG
  ===================================================== */

  function createEmptyResult() {

    return Object.fromEntries(
      BRANCHES.map(
        branch => [
          branch,
          []
        ]
      )
    );

  }


  /* =====================================================
     15. THÊM SAO
  ===================================================== */

  function addStar(
    state,
    branch,
    baseName,
    group,
    extra = {}
  ) {

    if (
      !BRANCHES.includes(
        branch
      )
    ) {

      console.warn(
        "[Lưu Niên] Không xác định vị trí:",
        baseName
      );

      return;

    }


    const meta =
      getStarMeta(
        baseName
      );


    const star = {

      name:
        `L.${baseName}`,

      baseName,

      branch,

      layer:
        "annual",

      group,

      element:
        meta.element,

      side:
        meta.side,

      ...extra

    };


    state
      .byBranch[
        branch
      ]
      .push(
        star
      );


    state
      .placement[
        star.name
      ] =
        branch;

  }


  /* =====================================================
     16. TÍNH 19 SAO LƯU NIÊN
  ===================================================== */

  function calculateAnnualStars(
    year
  ) {

    const {
      stem,
      branch
    } =
      getYearCanChi(
        year
      );


    const yearIndex =
      BRANCHES.indexOf(
        branch
      );


    const state = {

      year,

      stem,

      branch,

      byBranch:
        createEmptyResult(),

      placement:
        {}

    };


    /* -------------------------------------------------
       1. LƯU THÁI TUẾ
    ------------------------------------------------- */

    addStar(
      state,
      branch,
      "Thái Tuế",
      "Lưu Thái Tuế"
    );


    /* -------------------------------------------------
       2. LƯU TANG MÔN
    ------------------------------------------------- */

    const tangMon =
      move(
        branch,
        2
      );


    addStar(
      state,
      tangMon,
      "Tang Môn",
      "Lưu Thái Tuế"
    );


    /* -------------------------------------------------
       3. LƯU BẠCH HỔ
    ------------------------------------------------- */

    addStar(
      state,
      move(
        tangMon,
        6
      ),
      "Bạch Hổ",
      "Lưu Thái Tuế"
    );


    /* -------------------------------------------------
       4. LƯU LỘC TỒN
       5. LƯU KÌNH DƯƠNG
    ------------------------------------------------- */

    const locTon =
      LOC_TON[
        stem
      ];


    addStar(
      state,
      locTon,
      "Lộc Tồn",
      "Lưu Can năm"
    );


    addStar(
      state,
      move(
        locTon,
        1
      ),
      "Kình Dương",
      "Lưu Can năm"
    );


    /* -------------------------------------------------
       6-7. LƯU KHÔI VIỆT
    ------------------------------------------------- */

    const khoiViet =
      KHOI_VIET[
        stem
      ] || [];


    addStar(
      state,
      khoiViet[0],
      "Thiên Khôi",
      "Lưu Khôi Việt"
    );


    addStar(
      state,
      khoiViet[1],
      "Thiên Việt",
      "Lưu Khôi Việt"
    );


    /* -------------------------------------------------
       8-9. LƯU XƯƠNG KHÚC
    ------------------------------------------------- */

    const xuongKhuc =
      XUONG_KHUC[
        stem
      ];


    if (xuongKhuc) {

      addStar(
        state,
        xuongKhuc.xuong,
        "Văn Xương",
        "Lưu Xương Khúc"
      );


      addStar(
        state,
        xuongKhuc.khuc,
        "Văn Khúc",
        "Lưu Xương Khúc"
      );

    }


    /* -------------------------------------------------
       10-13.
       MÃ / ĐÀO / KIẾP / HỒNG
    ------------------------------------------------- */

    const group =
      getYearBranchGroup(
        branch
      );


    addStar(
      state,
      group.thienMa,
      "Thiên Mã",
      "Lưu Chi năm"
    );


    addStar(
      state,
      group.daoHoa,
      "Đào Hoa",
      "Lưu Chi năm"
    );


    addStar(
      state,
      group.kiepSat,
      "Kiếp Sát",
      "Lưu Chi năm"
    );


    addStar(
      state,
      move(
        "Mão",
        -yearIndex
      ),
      "Hồng Loan",
      "Lưu Chi năm"
    );


    /* -------------------------------------------------
       14-15. KHỐC / HƯ
    ------------------------------------------------- */

    addStar(
      state,
      move(
        "Ngọ",
        -yearIndex
      ),
      "Thiên Khốc",
      "Lưu Chi năm"
    );


    addStar(
      state,
      move(
        "Ngọ",
        yearIndex
      ),
      "Thiên Hư",
      "Lưu Chi năm"
    );


    /* -------------------------------------------------
       16-19. LƯU TỨ HÓA

       Không còn patch sau file.
    ------------------------------------------------- */

    const sources =
      TU_HOA[
        stem
      ] || [];


    HOA_NAMES.forEach(
      (
        hoaName,
        index
      ) => {

        const source =
          sources[
            index
          ];


        if (!source) {
          return;
        }


        const sourceBranch =
          findNatalStarBranch(
            source
          );


        if (!sourceBranch) {

          console.warn(
            "[Lưu Tứ Hóa] Không tìm thấy sao nguồn:",
            source,
            "→",
            hoaName
          );

          return;

        }


        addStar(
          state,
          sourceBranch,
          hoaName,
          "Lưu Tứ Hóa",
          {
            source
          }
        );

      }
    );


    return state;

  }


  /* =====================================================
     17. ENSURE 2 CỘT
  ===================================================== */

  function ensureColumns(
    palace
  ) {

    const body =
      palace.querySelector(
        ".palace-body"
      );


    if (!body) {
      return null;
    }


    let box =
      body.querySelector(
        ".stars94-split"
      );


    if (!box) {

      box =
        document.createElement(
          "div"
        );


      box.className =
        "stars94 stars94-split";


      const mainStars =
        body.querySelector(
          ".main-stars"
        );


      if (mainStars) {

        mainStars.insertAdjacentElement(
          "afterend",
          box
        );

      }

      else {

        body.appendChild(
          box
        );

      }

    }


    let left =
      box.querySelector(
        ".stars94-left"
      );


    if (!left) {

      left =
        document.createElement(
          "div"
        );


      left.className =
        "stars94-column stars94-left";


      box.appendChild(
        left
      );

    }


    let right =
      box.querySelector(
        ".stars94-right"
      );


    if (!right) {

      right =
        document.createElement(
          "div"
        );


      right.className =
        "stars94-column stars94-right";


      box.appendChild(
        right
      );

    }


    return {
      box,
      left,
      right
    };

  }


  /* =====================================================
     18. DÒNG SAO LƯU
  ===================================================== */

  function createStarRow(
    star
  ) {

    const row =
      document.createElement(
        "div"
      );


    row.className =
      "star94-item annual-star-item";


    row.textContent =
      star.name;


    row.dataset.layer =
      "annual";


    row.dataset.star =
      star.baseName;


    row.dataset.branch =
      star.branch;


    row.dataset.element =
      star.element || "";


    row.dataset.group =
      star.group || "";


    const color =
      COLORS[
        star.element
      ];


    if (color) {

      row.style.color =
        color;

    }


    row.title =
      star.source
        ? `${star.name} ← ${star.source}`
        : star.group;


    return row;

  }


  /* =====================================================
     19. RENDER
  ===================================================== */

  function renderAnnualStars(
    state
  ) {

    /*
       Chỉ xóa Lưu Niên cũ.
       Không đụng sao nguyên cục.
    */

    document
      .querySelectorAll(
        ".annual-star-item"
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


          const stars =
            state
              .byBranch[
                branch
              ]
              || [];


          if (!stars.length) {
            return;
          }


          const columns =
            ensureColumns(
              palace
            );


          if (!columns) {
            return;
          }


          stars.forEach(
            star => {

              const row =
                createStarRow(
                  star
                );


              const destination =
                star.side === "right"
                  ? columns.right
                  : columns.left;


              destination.appendChild(
                row
              );

            }
          );

        }
      );

  }


  /* =====================================================
     20. CONTROL NĂM XEM
  ===================================================== */

  function createViewYearInput() {

    if (
      document.getElementById(
        "viewYear"
      )
    ) {

      return;
    }


    const field =
      document.createElement(
        "div"
      );


    field.className =
      "demo-control annual-year-control";


    const year =
      new Date()
        .getFullYear();


    field.innerHTML = `
      <label for="viewYear">
        Năm xem:
      </label>

      <input
        id="viewYear"
        type="number"
        min="1900"
        max="2200"
        value="${year}"
      >

      <span id="viewYearCanChi"></span>
    `;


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


    if (!mount) {
      return;
    }


    mount.appendChild(
      field
    );

  }


  function updateYearLabel(
    year
  ) {

    const {
      stem,
      branch
    } =
      getYearCanChi(
        year
      );


    const label =
      document.getElementById(
        "viewYearCanChi"
      );


    if (label) {

      label.textContent =
        `${stem} ${branch}`;

    }

  }


  /* =====================================================
     21. CSS NHỎ RIÊNG CHO NĂM XEM / SAO LƯU

     Phần CSS chung 2 cột đã nằm trong style.css.
  ===================================================== */

  function ensureStyle() {

    if (
      document.getElementById(
        "luu-nien-style"
      )
    ) {

      return;
    }


    const style =
      document.createElement(
        "style"
      );


    style.id =
      "luu-nien-style";


    style.textContent = `

      .annual-year-control {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
      }

      .annual-year-control input {
        width: 82px;
        padding: 5px 7px;

        border: 1px solid #aaa;
        border-radius: 5px;

        background: #fff;

        font: inherit;
        font-size: 14px;

        text-align: center;
      }

      #viewYearCanChi {
        min-width: 78px;

        font-size: 13px;
        font-weight: 700;
      }

      .annual-star-item {
        width: 100%;

        margin: 0;
        padding: 0;

        font-size: inherit;
        font-weight: 400;

        line-height: 1.25;

        white-space: nowrap;
      }

      @media (max-width: 800px) {

        .annual-year-control input {
          width: 65px;
          font-size: 11px;
        }

        #viewYearCanChi {
          min-width: 60px;
          font-size: 10px;
        }

      }

    `;


    document.head.appendChild(
      style
    );

  }


  /* =====================================================
     22. REFRESH
  ===================================================== */

  let refreshTimer = null;


  function refreshAnnualStars() {

    clearTimeout(
      refreshTimer
    );


    refreshTimer =
      setTimeout(
        refreshAnnualStarsNow,
        50
      );

  }


  function refreshAnnualStarsNow() {

    const input =
      document.getElementById(
        "viewYear"
      );


    if (!input) {
      return;
    }


    const year =
      Number(
        input.value
      );


    if (
      !Number.isInteger(year)
    ) {

      return;
    }


    updateYearLabel(
      year
    );


    const state =
      calculateAnnualStars(
        year
      );


    window.luuNienState =
      state;


    renderAnnualStars(
      state
    );


    document.dispatchEvent(
      new CustomEvent(
        "tuvi:annual-updated",
        {
          detail:
            state
        }
      )
    );


    console.info(
      `[Lưu Niên] ${year}: ${state.stem} ${state.branch}`
    );

  }


  /* =====================================================
     23. EVENTS
  ===================================================== */

  function bindEvents() {

    const yearInput =
      document.getElementById(
        "viewYear"
      );


    yearInput?.addEventListener(
      "input",
      refreshAnnualStars
    );


    yearInput?.addEventListener(
      "change",
      refreshAnnualStars
    );


    /*
       Khi phụ tinh nguyên cục đổi,
       các sao nguồn Tứ Hóa có thể đổi.
    */

    document.addEventListener(
      "tuvi94:updated",
      refreshAnnualStars
    );


    /*
       Khi lập một người mới.
    */

    document.addEventListener(
      "tuvi:birth-updated",
      refreshAnnualStars
    );

  }


  /* =====================================================
     24. INIT
  ===================================================== */

  function init() {

    ensureStyle();

    createViewYearInput();

    bindEvents();

    refreshAnnualStarsNow();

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
     25. API
  ===================================================== */

  window.LuuNienEngine = {

    getYearCanChi,

    calculate:
      calculateAnnualStars,

    refresh:
      refreshAnnualStars,

    getState:
      () =>
        window.luuNienState
        || null

  };

})();