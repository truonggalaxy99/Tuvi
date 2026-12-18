/* =========================================================
   TỬ VI APP - SCRIPT.JS
   BẢN TỐI ƯU

   PHỤ TRÁCH:
   - 12 cung
   - Ngũ Hành Cục
   - 14 Chính Tinh
   - Miếu / Vượng / Đắc / Bình / Hãm
   - Âm / Dương Chính Tinh
   - Quan hệ cung
   - Tam Hợp / Xung Chiếu
   - Tuổi Đại Vận an toàn
   - 12 Địa Chi quanh ô trung tâm
   - Tóm tắt Tam Hợp / Xung Chiếu khi hover

   KHÔNG PHỤ TRÁCH:
   - Phụ tinh
   - Lưu Niên
   - Lưu Nguyệt
   - Form sinh
   - ĐV.xxx / LN.xxx
========================================================= */


/* =========================================================
   1. DỮ LIỆU CƠ BẢN
========================================================= */

const ZODIAC = [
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


/*
   Thứ tự vật lý quanh lá số.
   Đồng thời cũng là thứ tự 12 Chi,
   bắt đầu từ Tỵ.
*/
const BRANCHES = [
  "Tỵ",
  "Ngọ",
  "Mùi",
  "Thân",
  "Dậu",
  "Tuất",
  "Hợi",
  "Tý",
  "Sửu",
  "Dần",
  "Mão",
  "Thìn"
];


const PALACES = [
  "MỆNH",
  "PHỤ MẪU",
  "PHÚC ĐỨC",
  "ĐIỀN TRẠCH",
  "QUAN LỘC",
  "NÔ BỘC",
  "THIÊN DI",
  "TẬT ÁCH",
  "TÀI BẠCH",
  "TỬ TỨC",
  "PHU THÊ",
  "HUYNH ĐỆ"
];


let palaceByBranch = {};
let mainStarsByBranch = {};


/* =========================================================
   2. CHÍNH TINH
========================================================= */

const MAIN_STAR_LABELS = {
  "TỬ VI": "Tử Vi",
  "THIÊN CƠ": "Thiên Cơ",
  "THÁI DƯƠNG": "Thái Dương",
  "VŨ KHÚC": "Vũ Khúc",
  "THIÊN ĐỒNG": "Thiên Đồng",
  "LIÊM TRINH": "Liêm Trinh",
  "THIÊN PHỦ": "Thiên Phủ",
  "THÁI ÂM": "Thái Âm",
  "THAM LANG": "Tham Lang",
  "CỰ MÔN": "Cự Môn",
  "THIÊN TƯỚNG": "Thiên Tướng",
  "THIÊN LƯƠNG": "Thiên Lương",
  "THẤT SÁT": "Thất Sát",
  "PHÁ QUÂN": "Phá Quân"
};


const MAIN_STAR_ELEMENTS = {
  "TỬ VI": "Thổ",
  "THIÊN CƠ": "Mộc",
  "THÁI DƯƠNG": "Hỏa",
  "VŨ KHÚC": "Kim",
  "THIÊN ĐỒNG": "Thủy",
  "LIÊM TRINH": "Hỏa",
  "THIÊN PHỦ": "Thổ",
  "THÁI ÂM": "Thủy",
  "THAM LANG": "Thủy",
  "CỰ MÔN": "Thủy",
  "THIÊN TƯỚNG": "Thủy",
  "THIÊN LƯƠNG": "Mộc",
  "THẤT SÁT": "Kim",
  "PHÁ QUÂN": "Thủy"
};


const MAIN_STAR_YIN_YANG = {
  "TỬ VI": "+",
  "THIÊN CƠ": "-",
  "THÁI DƯƠNG": "+",
  "VŨ KHÚC": "-",
  "THIÊN ĐỒNG": "+",
  "LIÊM TRINH": "-",
  "THIÊN PHỦ": "+",
  "THÁI ÂM": "-",
  "THAM LANG": "-",
  "CỰ MÔN": "-",
  "THIÊN TƯỚNG": "+",
  "THIÊN LƯƠNG": "+",
  "THẤT SÁT": "+",
  "PHÁ QUÂN": "-"
};


const ELEMENT_COLORS = {
  Kim: "#9e9e9e",
  Mộc: "#009b4d",
  Thủy: "#000000",
  Hỏa: "#ff1a1a",
  Thổ: "#f2a000"
};


/* =========================================================
   3. MIẾU / VƯỢNG / ĐẮC / BÌNH / HÃM
========================================================= */

const STAR_STATUS_RULES = {

  "TỬ VI": {
    M: ["Tỵ", "Ngọ", "Dần", "Thân"],
    V: ["Thìn", "Tuất"],
    Đ: ["Sửu", "Mùi"],
    B: ["Hợi", "Tý", "Mão", "Dậu"],
    H: []
  },

  "LIÊM TRINH": {
    M: ["Thìn", "Tuất"],
    V: ["Tý", "Ngọ", "Dần", "Thân"],
    Đ: ["Sửu", "Mùi"],
    B: [],
    H: ["Tỵ", "Hợi", "Mão", "Dậu"]
  },

  "THIÊN ĐỒNG": {
    M: ["Dần", "Thân"],
    V: ["Tý"],
    Đ: ["Mão", "Tỵ", "Hợi"],
    B: [],
    H: ["Ngọ", "Dậu", "Thìn", "Tuất", "Sửu", "Mùi"]
  },

  "VŨ KHÚC": {
    M: ["Thìn", "Tuất", "Sửu", "Mùi"],
    V: ["Dần", "Thân", "Tý", "Ngọ"],
    Đ: ["Mão", "Dậu"],
    B: [],
    H: ["Tỵ", "Hợi"]
  },

  "THÁI DƯƠNG": {
    M: ["Tỵ", "Ngọ"],
    V: ["Dần", "Mão", "Thìn"],
    Đ: ["Sửu", "Mùi"],
    B: [],
    H: ["Thân", "Dậu", "Tuất", "Hợi", "Tý"]
  },

  "THIÊN CƠ": {
    M: ["Thìn", "Tuất", "Mão", "Dậu"],
    V: ["Tỵ", "Thân"],
    Đ: ["Tý", "Ngọ", "Sửu", "Mùi"],
    B: [],
    H: ["Dần", "Hợi"]
  },

  "THIÊN PHỦ": {
    M: ["Dần", "Thân", "Tý", "Ngọ"],
    V: ["Thìn", "Tuất"],
    Đ: ["Tỵ", "Hợi", "Mùi"],
    B: ["Mão", "Dậu", "Sửu"],
    H: []
  },

  "THÁI ÂM": {
    M: ["Dậu", "Tuất", "Hợi"],
    V: ["Thân", "Tý"],
    Đ: ["Sửu", "Mùi"],
    B: [],
    H: ["Dần", "Mão", "Thìn", "Tỵ", "Ngọ"]
  },

  "THAM LANG": {
    M: ["Sửu", "Mùi"],
    V: ["Thìn", "Tuất"],
    Đ: ["Dần", "Thân"],
    B: [],
    H: ["Tỵ", "Hợi", "Tý", "Ngọ", "Mão", "Dậu"]
  },

  "CỰ MÔN": {
    M: ["Mão", "Dậu"],
    V: ["Tý", "Ngọ", "Dần"],
    Đ: ["Thân", "Hợi"],
    B: [],
    H: ["Thìn", "Tuất", "Sửu", "Mùi", "Tỵ"]
  },

  "THIÊN TƯỚNG": {
    M: ["Dần", "Thân"],
    V: ["Thìn", "Tuất", "Tý", "Ngọ"],
    Đ: ["Sửu", "Mùi", "Tỵ", "Hợi"],
    B: [],
    H: ["Mão", "Dậu"]
  },

  "THIÊN LƯƠNG": {
    M: ["Ngọ", "Thìn", "Tuất"],
    V: ["Tý", "Mão", "Dần", "Thân"],
    Đ: ["Sửu", "Mùi"],
    B: [],
    H: ["Dậu", "Tỵ", "Hợi"]
  },

  "THẤT SÁT": {
    M: ["Dần", "Thân", "Tý", "Ngọ"],
    V: ["Tỵ", "Hợi"],
    Đ: ["Sửu", "Mùi"],
    B: [],
    H: ["Mão", "Dậu", "Thìn", "Tuất"]
  },

  "PHÁ QUÂN": {
    M: ["Tý", "Ngọ"],
    V: ["Sửu", "Mùi"],
    Đ: ["Thìn", "Tuất"],
    B: [],
    H: ["Mão", "Dậu", "Dần", "Thân", "Tỵ", "Hợi"]
  }

};


/* =========================================================
   4. NGŨ HÀNH CỤC
========================================================= */

const CUC_TABLE = {

  "Dần-Mão": {
    "Giáp-Kỷ": { name: "Hỏa Lục Cục", number: 6 },
    "Ất-Canh": { name: "Thổ Ngũ Cục", number: 5 },
    "Bính-Tân": { name: "Mộc Tam Cục", number: 3 },
    "Đinh-Nhâm": { name: "Kim Tứ Cục", number: 4 },
    "Mậu-Quý": { name: "Thủy Nhị Cục", number: 2 }
  },

  "Thìn-Tỵ": {
    "Giáp-Kỷ": { name: "Mộc Tam Cục", number: 3 },
    "Ất-Canh": { name: "Kim Tứ Cục", number: 4 },
    "Bính-Tân": { name: "Thủy Nhị Cục", number: 2 },
    "Đinh-Nhâm": { name: "Hỏa Lục Cục", number: 6 },
    "Mậu-Quý": { name: "Thổ Ngũ Cục", number: 5 }
  },

  "Ngọ-Mùi": {
    "Giáp-Kỷ": { name: "Thổ Ngũ Cục", number: 5 },
    "Ất-Canh": { name: "Mộc Tam Cục", number: 3 },
    "Bính-Tân": { name: "Kim Tứ Cục", number: 4 },
    "Đinh-Nhâm": { name: "Thủy Nhị Cục", number: 2 },
    "Mậu-Quý": { name: "Hỏa Lục Cục", number: 6 }
  },

  "Thân-Dậu": {
    "Giáp-Kỷ": { name: "Kim Tứ Cục", number: 4 },
    "Ất-Canh": { name: "Thủy Nhị Cục", number: 2 },
    "Bính-Tân": { name: "Hỏa Lục Cục", number: 6 },
    "Đinh-Nhâm": { name: "Thổ Ngũ Cục", number: 5 },
    "Mậu-Quý": { name: "Mộc Tam Cục", number: 3 }
  },

  "Tuất-Hợi": {
    "Giáp-Kỷ": { name: "Hỏa Lục Cục", number: 6 },
    "Ất-Canh": { name: "Thổ Ngũ Cục", number: 5 },
    "Bính-Tân": { name: "Mộc Tam Cục", number: 3 },
    "Đinh-Nhâm": { name: "Kim Tứ Cục", number: 4 },
    "Mậu-Quý": { name: "Thủy Nhị Cục", number: 2 }
  },

  "Tý-Sửu": {
    "Giáp-Kỷ": { name: "Thủy Nhị Cục", number: 2 },
    "Ất-Canh": { name: "Hỏa Lục Cục", number: 6 },
    "Bính-Tân": { name: "Thổ Ngũ Cục", number: 5 },
    "Đinh-Nhâm": { name: "Mộc Tam Cục", number: 3 },
    "Mậu-Quý": { name: "Kim Tứ Cục", number: 4 }
  }

};


/* =========================================================
   5. HELPER
========================================================= */

function mod(number, divisor) {
  return ((number % divisor) + divisor) % divisor;
}


function getStemGroup(stem) {

  if (["Giáp", "Kỷ"].includes(stem)) {
    return "Giáp-Kỷ";
  }

  if (["Ất", "Canh"].includes(stem)) {
    return "Ất-Canh";
  }

  if (["Bính", "Tân"].includes(stem)) {
    return "Bính-Tân";
  }

  if (["Đinh", "Nhâm"].includes(stem)) {
    return "Đinh-Nhâm";
  }

  return "Mậu-Quý";
}


function getMenhGroup(branch) {

  if (["Dần", "Mão"].includes(branch)) {
    return "Dần-Mão";
  }

  if (["Thìn", "Tỵ"].includes(branch)) {
    return "Thìn-Tỵ";
  }

  if (["Ngọ", "Mùi"].includes(branch)) {
    return "Ngọ-Mùi";
  }

  if (["Thân", "Dậu"].includes(branch)) {
    return "Thân-Dậu";
  }

  if (["Tuất", "Hợi"].includes(branch)) {
    return "Tuất-Hợi";
  }

  return "Tý-Sửu";
}


function getCuc(yearStem, menhBranch) {

  return CUC_TABLE[
    getMenhGroup(menhBranch)
  ][
    getStemGroup(yearStem)
  ];

}


function moveBranch(startBranch, offset) {

  const startIndex =
    ZODIAC.indexOf(startBranch);


  if (startIndex < 0) {
    return "";
  }


  return ZODIAC[
    mod(startIndex + offset, 12)
  ];
}


/* =========================================================
   6. TRẠNG THÁI CHÍNH TINH
========================================================= */

function getMainStarStatus(starName, branch) {

  const rule =
    STAR_STATUS_RULES[starName];


  if (!rule) {
    return "";
  }


  for (
    const status
    of ["M", "V", "Đ", "B", "H"]
  ) {

    if (
      rule[status]
        .includes(branch)
    ) {

      return status;
    }

  }


  console.warn(
    "[Chính Tinh] Chưa có trạng thái:",
    starName,
    branch
  );


  return "";
}


function formatStarDisplay(star) {

  const name =
    MAIN_STAR_LABELS[star.name]
    || star.name;


  const yinYang =
    MAIN_STAR_YIN_YANG[star.name]
    || "";


  return star.status
    ? `${yinYang}${name} (${star.status})`
    : `${yinYang}${name}`;
}


/* =========================================================
   7. AN TỬ VI
========================================================= */

function getTuViPosition(
  lunarDay,
  cucNumber
) {

  let bu = 0;


  while (
    (lunarDay + bu) %
    cucNumber !== 0
  ) {

    bu++;
  }


  const quotient =
    (lunarDay + bu) /
    cucNumber;


  let positionIndex =
    ZODIAC.indexOf("Dần")
    + quotient
    - 1;


  positionIndex =
    mod(positionIndex, 12);


  if (bu > 0) {

    positionIndex =
      bu % 2 === 1
        ? mod(positionIndex - bu, 12)
        : mod(positionIndex + bu, 12);

  }


  return ZODIAC[
    positionIndex
  ];
}


/* =========================================================
   8. AN THIÊN PHỦ
========================================================= */

function getThienPhuPosition(
  tuViBranch
) {

  const index =
    ZODIAC.indexOf(
      tuViBranch
    );


  return ZODIAC[
    mod(4 - index, 12)
  ];
}


/* =========================================================
   9. AN 14 CHÍNH TINH
========================================================= */

function addMainStar(
  branch,
  starName
) {

  if (
    !mainStarsByBranch[
      branch
    ]
  ) {

    mainStarsByBranch[
      branch
    ] = [];
  }


  mainStarsByBranch[
    branch
  ].push({

    name: starName,

    element:
      MAIN_STAR_ELEMENTS[
        starName
      ],

    status:
      getMainStarStatus(
        starName,
        branch
      )

  });
}


function placeMainStars(
  tuViBranch
) {

  mainStarsByBranch = {};


  const tuViOffsets = [
    ["TỬ VI", 0],
    ["THIÊN CƠ", -1],
    ["THÁI DƯƠNG", -3],
    ["VŨ KHÚC", -4],
    ["THIÊN ĐỒNG", -5],
    ["LIÊM TRINH", -8]
  ];


  tuViOffsets.forEach(
    ([star, offset]) => {

      addMainStar(
        moveBranch(
          tuViBranch,
          offset
        ),
        star
      );

    }
  );


  const thienPhuBranch =
    getThienPhuPosition(
      tuViBranch
    );


  const phuOffsets = [
    ["THIÊN PHỦ", 0],
    ["THÁI ÂM", 1],
    ["THAM LANG", 2],
    ["CỰ MÔN", 3],
    ["THIÊN TƯỚNG", 4],
    ["THIÊN LƯƠNG", 5],
    ["THẤT SÁT", 6],
    ["PHÁ QUÂN", 10]
  ];


  phuOffsets.forEach(
    ([star, offset]) => {

      addMainStar(
        moveBranch(
          thienPhuBranch,
          offset
        ),
        star
      );

    }
  );

}


/* =========================================================
   10. GÁN 12 CUNG
========================================================= */

function buildPalaces(
  menhBranch
) {

  palaceByBranch = {};


  const menhIndex =
    BRANCHES.indexOf(
      menhBranch
    );


  if (menhIndex < 0) {
    return;
  }


  PALACES.forEach(
    (
      palaceName,
      offset
    ) => {

      const branch =
        BRANCHES[
          mod(
            menhIndex + offset,
            12
          )
        ];


      palaceByBranch[
        branch
      ] =
        palaceName;

    }
  );

}


/* =========================================================
   11. RENDER 12 CUNG
========================================================= */

function renderPalaces() {

  document
    .querySelectorAll(
      ".palace"
    )
    .forEach(
      element => {

        const branch =
          element.dataset.branch;


        const palaceName =
          palaceByBranch[
            branch
          ] || "";


        const stars =
          mainStarsByBranch[
            branch
          ] || [];


        const starHTML =
          stars
            .map(
              star => {

                const color =
                  ELEMENT_COLORS[
                    star.element
                  ]
                  || "#000000";


                return `
                  <div
                    class="main-star-item"
                    data-star="${star.name}"
                    style="color:${color}"
                  >
                    ${formatStarDisplay(star)}
                  </div>
                `;

              }
            )
            .join("");


        element.innerHTML = `
          <div class="palace-header">

            <div class="palace-can-chi">
              <span class="branch-name">
                ${branch}
              </span>
              <span class="palace-element"></span>
            </div>

            <span class="palace-name">
              ${palaceName}
            </span>

            <span class="palace-age"></span>

          </div>

          <div class="palace-body">

            <div class="main-stars">
              ${starHTML}
            </div>

          </div>

          <div class="palace-footer">

            <span class="footer-left">
              ĐV
            </span>

            <span class="footer-center"></span>

            <span class="footer-right">
              LN
            </span>

          </div>
        `;


        element.onmouseenter =
          () =>
            showRelations(branch);


        element.onmouseleave =
          clearRelations;

      }
    );


  /*
     Tuổi Đại Vận cần được đặt lại
     sau mỗi lần 12 cung được dựng.
  */

  renderSafeDaiVan();
}


/* =========================================================
   12. TÍNH LÁ SỐ
========================================================= */

function calculateChart() {

  const yearStemInput =
    document.getElementById(
      "yearStem"
    );


  const menhInput =
    document.getElementById(
      "menhBranch"
    );


  const lunarDayInput =
    document.getElementById(
      "lunarDay"
    );


  if (
    !yearStemInput ||
    !menhInput ||
    !lunarDayInput
  ) {

    return;
  }


  const yearStem =
    yearStemInput.value;


  const menhBranch =
    menhInput.value;


  const lunarDay =
    Number(
      lunarDayInput.value
    );


  if (
    !Number.isFinite(lunarDay) ||
    lunarDay < 1
  ) {

    return;
  }


  buildPalaces(
    menhBranch
  );


  const cuc =
    getCuc(
      yearStem,
      menhBranch
    );


  const tuViBranch =
    getTuViPosition(
      lunarDay,
      cuc.number
    );


  placeMainStars(
    tuViBranch
  );


  const cucDisplay =
    document.getElementById(
      "cucDisplay"
    );


  const tuViPosition =
    document.getElementById(
      "tuViPosition"
    );


  if (cucDisplay) {

    cucDisplay.textContent =
      cuc.name;

  }


  if (tuViPosition) {

    tuViPosition.textContent =
      tuViBranch;

  }


  renderPalaces();

  clearRelations();

  scheduleCenterUIRefresh();

}


/* =========================================================
   13. QUAN HỆ CUNG
========================================================= */

const NHI_HOP = {
  "Tý": "Sửu",
  "Sửu": "Tý",
  "Dần": "Hợi",
  "Hợi": "Dần",
  "Mão": "Tuất",
  "Tuất": "Mão",
  "Thìn": "Dậu",
  "Dậu": "Thìn",
  "Tỵ": "Thân",
  "Thân": "Tỵ",
  "Ngọ": "Mùi",
  "Mùi": "Ngọ"
};


const LUC_HAI = {
  "Tý": "Mùi",
  "Mùi": "Tý",
  "Sửu": "Ngọ",
  "Ngọ": "Sửu",
  "Dần": "Tỵ",
  "Tỵ": "Dần",
  "Mão": "Thìn",
  "Thìn": "Mão",
  "Thân": "Hợi",
  "Hợi": "Thân",
  "Dậu": "Tuất",
  "Tuất": "Dậu"
};


const LUC_PHA = {
  "Tý": "Dậu",
  "Dậu": "Tý",
  "Sửu": "Thìn",
  "Thìn": "Sửu",
  "Dần": "Hợi",
  "Hợi": "Dần",
  "Mão": "Ngọ",
  "Ngọ": "Mão",
  "Tỵ": "Thân",
  "Thân": "Tỵ",
  "Mùi": "Tuất",
  "Tuất": "Mùi"
};


/* =========================================================
   14. ĐIỂM VẼ QUAN HỆ
========================================================= */

const BRANCH_ANCHORS = {
  "Tỵ": { x: 5, y: 5 },
  "Ngọ": { x: 28, y: 5 },
  "Mùi": { x: 72, y: 5 },
  "Thân": { x: 95, y: 5 },

  "Dậu": { x: 95, y: 28 },
  "Tuất": { x: 95, y: 72 },
  "Hợi": { x: 95, y: 95 },

  "Tý": { x: 72, y: 95 },
  "Sửu": { x: 28, y: 95 },
  "Dần": { x: 5, y: 95 },

  "Mão": { x: 5, y: 72 },
  "Thìn": { x: 5, y: 28 }
};


/*
   Tam Hợp / Xung Chiếu chạm đúng viền cung.
*/
const XUNG_BORDER_ANCHORS = {
  "Tỵ": { x: 0, y: 0 },
  "Ngọ": { x: 25, y: 0 },
  "Mùi": { x: 75, y: 0 },
  "Thân": { x: 100, y: 0 },

  "Dậu": { x: 100, y: 25 },
  "Tuất": { x: 100, y: 75 },
  "Hợi": { x: 100, y: 100 },

  "Tý": { x: 75, y: 100 },
  "Sửu": { x: 25, y: 100 },
  "Dần": { x: 0, y: 100 },

  "Mão": { x: 0, y: 75 },
  "Thìn": { x: 0, y: 25 }
};


/* =========================================================
   15. TÍNH QUAN HỆ
========================================================= */

function getRelations(
  branch
) {

  const index =
    BRANCHES.indexOf(
      branch
    );


  if (index < 0) {
    return null;
  }


  const tamHop1 =
    BRANCHES[
      mod(index + 4, 12)
    ];


  const tamHop2 =
    BRANCHES[
      mod(index + 8, 12)
    ];


  const xungChieu =
    BRANCHES[
      mod(index + 6, 12)
    ];


  const giap1 =
    BRANCHES[
      mod(index - 1, 12)
    ];


  const giap2 =
    BRANCHES[
      mod(index + 1, 12)
    ];


  const isVoChinhDieu =
    (
      mainStarsByBranch[
        branch
      ] || []
    ).length === 0;


  return {

    banCung:
      branch,

    tamHop: [
      tamHop1,
      tamHop2
    ],

    xungChieu,

    tamPhuongTuChinh: [
      branch,
      tamHop1,
      tamHop2,
      xungChieu
    ],

    nhiHop:
      NHI_HOP[branch],

    giapCung: [
      giap1,
      giap2
    ],

    lucHai:
      LUC_HAI[branch],

    lucPha:
      LUC_PHA[branch],

    muonDoiCung: {
      branch:
        xungChieu,

      active:
        isVoChinhDieu
    }

  };
}


/* =========================================================
   16. TÙY CHỌN QUAN HỆ
========================================================= */

function isChecked(id) {

  return Boolean(
    document.getElementById(id)
      ?.checked
  );

}


function getRelationSettings() {

  return {
    tamPhuong:
      isChecked("showTamPhuong"),

    nhiHop:
      isChecked("showNhiHop"),

    giap:
      isChecked("showGiap"),

    lucHai:
      isChecked("showLucHai"),

    lucPha:
      isChecked("showLucPha")
  };

}


/* =========================================================
   17. HOVER QUAN HỆ
========================================================= */

let lastRelationBranch =
  null;


function showRelations(
  selectedBranch
) {

  lastRelationBranch =
    selectedBranch;


  const relations =
    getRelations(
      selectedBranch
    );


  if (!relations) {
    return;
  }


  const settings =
    getRelationSettings();


  const activeBranches =
    new Set([
      selectedBranch
    ]);


  if (settings.tamPhuong) {

    relations.tamHop
      .forEach(
        branch =>
          activeBranches.add(branch)
      );


    activeBranches.add(
      relations.xungChieu
    );

  }


  if (settings.nhiHop) {

    activeBranches.add(
      relations.nhiHop
    );

  }


  if (settings.giap) {

    relations.giapCung
      .forEach(
        branch =>
          activeBranches.add(branch)
      );

  }


  if (settings.lucHai) {

    activeBranches.add(
      relations.lucHai
    );

  }


  if (settings.lucPha) {

    activeBranches.add(
      relations.lucPha
    );

  }


  /*
     Logic mượn đối cung vẫn giữ,
     nhưng không vẽ đường cong.
  */
  if (
    relations
      .muonDoiCung
      .active
  ) {

    activeBranches.add(
      relations
        .muonDoiCung
        .branch
    );

  }


  highlightPalaces(
    selectedBranch,
    activeBranches
  );


  updateRelationInfo(
    selectedBranch,
    relations
  );


  updateCenterRelationSummary(
    selectedBranch
  );


  drawRelationLines(
    relations,
    settings
  );

}


/* =========================================================
   18. HIGHLIGHT
========================================================= */

function highlightPalaces(
  selectedBranch,
  activeBranches
) {

  document
    .querySelectorAll(
      ".palace"
    )
    .forEach(
      element => {

        const branch =
          element.dataset.branch;


        element.classList.remove(
          "selected",
          "related",
          "dimmed"
        );


        if (
          branch ===
          selectedBranch
        ) {

          element.classList.add(
            "selected"
          );

        }

        else if (
          activeBranches.has(
            branch
          )
        ) {

          element.classList.add(
            "related"
          );

        }

        else {

          element.classList.add(
            "dimmed"
          );

        }

      }
    );

}


/* =========================================================
   19. THÔNG TIN QUAN HỆ CŨ

   Vẫn cập nhật để giữ tương thích.
   Giao diện của nó được ẩn.
========================================================= */

function updateRelationInfo(
  selectedBranch,
  relations
) {

  const selectedInfo =
    document.getElementById(
      "selectedInfo"
    );


  const details =
    document.getElementById(
      "relationDetails"
    );


  if (
    !selectedInfo ||
    !details
  ) {

    return;
  }


  const palace =
    palaceByBranch[
      selectedBranch
    ];


  const [
    t1,
    t2
  ] =
    relations.tamHop;


  const xung =
    relations.xungChieu;


  const nhi =
    relations.nhiHop;


  const [
    g1,
    g2
  ] =
    relations.giapCung;


  const stars =
    mainStarsByBranch[
      selectedBranch
    ] || [];


  const starText =
    stars.length
      ? stars
          .map(
            formatStarDisplay
          )
          .join(", ")
      : "—";


  const muonText =
    relations
      .muonDoiCung
      .active

      ? `Có → ${
          palaceByBranch[
            relations
              .muonDoiCung
              .branch
          ]
        } (${
          relations
            .muonDoiCung
            .branch
        })`

      : "Không";


  selectedInfo.innerHTML =
    `Đang xét: ${palace} (${selectedBranch})`;


  details.innerHTML = `
    <div class="relation-row">
      <b>Chính tinh:</b> ${starText}
    </div>

    <div class="relation-row">
      <b>Bản cung:</b>
      ${palace} (${selectedBranch})
    </div>

    <div class="relation-row">
      <b>Tam hợp:</b>
      ${palaceByBranch[t1]} (${t1})
      ↔
      ${palaceByBranch[t2]} (${t2})
    </div>

    <div class="relation-row">
      <b>Xung chiếu:</b>
      ${palaceByBranch[xung]} (${xung})
    </div>

    <div class="relation-row">
      <b>Tam phương tứ chính:</b>
      ${selectedBranch} − ${t1} − ${t2} − ${xung}
    </div>

    <div class="relation-row">
      <b>Nhị hợp:</b>
      ${palaceByBranch[nhi]} (${nhi})
    </div>

    <div class="relation-row">
      <b>Giáp cung:</b>
      ${palaceByBranch[g1]} (${g1})
      +
      ${palaceByBranch[g2]} (${g2})
    </div>

    <div class="relation-row">
      <b>Lục hại:</b>
      ${palaceByBranch[relations.lucHai]}
      (${relations.lucHai})
    </div>

    <div class="relation-row">
      <b>Lục phá:</b>
      ${palaceByBranch[relations.lucPha]}
      (${relations.lucPha})
    </div>

    <div class="relation-row">
      <b>Mượn đối cung:</b>
      ${muonText}
    </div>
  `;

}


/* =========================================================
   20. SVG HELPER
========================================================= */

function createLine(
  group,
  x1,
  y1,
  x2,
  y2,
  className
) {

  const line =
    document.createElementNS(
      "http://www.w3.org/2000/svg",
      "line"
    );


  line.setAttribute("x1", x1);
  line.setAttribute("y1", y1);
  line.setAttribute("x2", x2);
  line.setAttribute("y2", y2);

  line.setAttribute(
    "class",
    className
  );


  group.appendChild(
    line
  );


  return line;
}


function createCurve(
  group,
  x1,
  y1,
  x2,
  y2,
  className
) {

  /*
     Mượn Đối Cung:
     giữ logic nhưng không hiển thị.
  */

  if (
    className ===
    "relation-line-muon"
  ) {

    return null;
  }


  const path =
    document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );


  const middleX =
    (x1 + x2) / 2;


  const middleY =
    (y1 + y2) / 2;


  const dx =
    x2 - x1;


  const dy =
    y2 - y1;


  const controlX =
    middleX -
    dy * 0.18;


  const controlY =
    middleY +
    dx * 0.18;


  path.setAttribute(
    "d",
    `M ${x1} ${y1}
     Q ${controlX} ${controlY}
     ${x2} ${y2}`
  );


  path.setAttribute(
    "class",
    className
  );


  group.appendChild(
    path
  );


  return path;
}


function createRelationLabel(
  group,
  x,
  y,
  text
) {

  /*
     Không hiện chữ Mượn.
  */
  if (
    String(text)
      .trim()
      .toLowerCase()
    === "mượn"
  ) {

    return null;
  }


  const label =
    document.createElementNS(
      "http://www.w3.org/2000/svg",
      "text"
    );


  label.setAttribute("x", x);
  label.setAttribute("y", y);

  label.setAttribute(
    "class",
    "relation-small-label"
  );


  label.textContent =
    text;


  group.appendChild(
    label
  );


  return label;
}


/* =========================================================
   21. TAM HỢP / XUNG CHIẾU
========================================================= */

function drawTamHopTriangle(
  group,
  branch1,
  branch2,
  branch3
) {

  const points =
    [
      branch1,
      branch2,
      branch3
    ]
      .map(
        branch =>
          XUNG_BORDER_ANCHORS[
            branch
          ]
      );


  if (
    points.some(
      point => !point
    )
  ) {

    return;
  }


  const polygon =
    document.createElementNS(
      "http://www.w3.org/2000/svg",
      "polygon"
    );


  polygon.setAttribute(
    "points",
    points
      .map(
        point =>
          `${point.x},${point.y}`
      )
      .join(" ")
  );


  polygon.setAttribute(
    "class",
    "relation-line-tam-hop"
  );


  group.appendChild(
    polygon
  );

}


function drawXungChieuLine(
  group,
  selectedBranch,
  oppositeBranch
) {

  const p1 =
    XUNG_BORDER_ANCHORS[
      selectedBranch
    ];


  const p2 =
    XUNG_BORDER_ANCHORS[
      oppositeBranch
    ];


  if (
    !p1 ||
    !p2
  ) {

    return;
  }


  createLine(
    group,
    p1.x,
    p1.y,
    p2.x,
    p2.y,
    "relation-line-xung"
  );

}


/* =========================================================
   22. CÁC QUAN HỆ PHỤ
========================================================= */

function drawRelation(
  group,
  x1,
  y1,
  branch,
  className,
  label
) {

  const point =
    BRANCH_ANCHORS[
      branch
    ];


  if (!point) {
    return;
  }


  createLine(
    group,
    x1,
    y1,
    point.x,
    point.y,
    className
  );


  createRelationLabel(
    group,

    x1 +
      (point.x - x1) *
      0.58,

    y1 +
      (point.y - y1) *
      0.58,

    label
  );

}


/* =========================================================
   23. VẼ QUAN HỆ
========================================================= */

function drawRelationLines(
  relations,
  settings
) {

  /*
     Đã bỏ toàn bộ mũi tên / đường quan hệ
     (tam phương, nhị hợp, giáp, lục hại, lục phá).
     Chỉ giữ highlight cung + text tóm tắt.
  */

  const group =
    document.getElementById(
      "relationLines"
    );


  if (group) {

    group.innerHTML =
      "";

  }

}


/* =========================================================
   24. XÓA HOVER
========================================================= */

function clearRelations() {

  document
    .querySelectorAll(
      ".palace"
    )
    .forEach(
      element => {

        element.classList.remove(
          "selected",
          "related",
          "dimmed"
        );

      }
    );


  const relationLines =
    document.getElementById(
      "relationLines"
    );


  if (relationLines) {

    relationLines.innerHTML =
      "";

  }


  const selectedInfo =
    document.getElementById(
      "selectedInfo"
    );


  const details =
    document.getElementById(
      "relationDetails"
    );


  if (selectedInfo) {

    selectedInfo.textContent =
      "Di chuột vào một cung để xem quan hệ";

  }


  if (details) {

    details.innerHTML =
      "";

  }


  updateCenterRelationSummary(
    document.getElementById(
      "menhBranch"
    )?.value
    || ""
  );

}


/* =========================================================
   25. TUỔI ĐẠI VẬN AN TOÀN
========================================================= */

const DV_YANG_STEMS = [
  "Giáp",
  "Bính",
  "Mậu",
  "Canh",
  "Nhâm"
];


function getSafeDaiVanDirection(
  yearStem,
  gender
) {

  const isYang =
    DV_YANG_STEMS.includes(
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


function renderSafeDaiVan() {

  const yearStem =
    document.getElementById(
      "yearStem"
    )?.value;


  const menhBranch =
    document.getElementById(
      "menhBranch"
    )?.value;


  const gender =
    document.getElementById(
      "gender"
    )?.value
    || "Nam";


  if (
    !yearStem ||
    !menhBranch
  ) {

    return;
  }


  const cuc =
    getCuc(
      yearStem,
      menhBranch
    );


  if (
    !cuc?.number
  ) {

    return;
  }


  const direction =
    getSafeDaiVanDirection(
      yearStem,
      gender
    );


  const menhIndex =
    ZODIAC.indexOf(
      menhBranch
    );


  if (
    menhIndex < 0
  ) {

    return;
  }


  document
    .querySelectorAll(
      ".palace-age"
    )
    .forEach(
      element => {

        element.textContent =
          "";

      }
    );


  for (
    let step = 0;
    step < 12;
    step++
  ) {

    const branch =
      ZODIAC[
        mod(
          menhIndex +
          step * direction,
          12
        )
      ];


    const age =
      cuc.number +
      step * 10;


    const ageElement =
      document.querySelector(
        `.palace[data-branch="${branch}"] .palace-age`
      );


    if (ageElement) {

      ageElement.textContent =
        age;

    }

  }

}


/* =========================================================
   26. 12 ĐỊA CHI QUANH Ô TRUNG TÂM
========================================================= */

const INNER_BRANCHES = [
  "Mùi",
  "Thân",
  "Dậu",
  "Tuất",
  "Ngọ",
  "Hợi",
  "Tỵ",
  "Tý",
  "Thìn",
  "Mão",
  "Dần",
  "Sửu"
];


function installInnerZodiacStyle() {

  if (
    document.getElementById(
      "inner-zodiac-style"
    )
  ) {

    return;
  }


  const style =
    document.createElement(
      "style"
    );


  style.id =
    "inner-zodiac-style";


  style.textContent = `
    .chart {
      position: relative !important;
    }

    #innerZodiacLayer {
      position: absolute !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      background: transparent !important;
      overflow: visible !important;
      pointer-events: none !important;
      z-index: 6 !important;
    }

    #innerZodiacLayer .inner-zodiac-label {
      position: absolute !important;
      margin: 0 !important;
      padding: 0 !important;

      font-family:
        "Be Vietnam Pro",
        "Segoe UI",
        sans-serif;

      font-size: 11px !important;
      font-weight: 400 !important;
      line-height: 1 !important;

      color: #777 !important;

      white-space: nowrap !important;

      user-select: none !important;
      pointer-events: none !important;
    }
  `;


  document.head.appendChild(
    style
  );

}


function getPalaceElement(
  branch
) {

  return document.querySelector(
    `.palace[data-branch="${branch}"]`
  );

}


function ensureInnerZodiacLayer() {

  const chart =
    document.getElementById(
      "chart"
    )
    ||
    document.querySelector(
      ".chart"
    );


  if (!chart) {
    return null;
  }


  let layer =
    document.getElementById(
      "innerZodiacLayer"
    );


  if (
    layer &&
    layer.parentElement !== chart
  ) {

    layer.remove();
    layer = null;

  }


  if (!layer) {

    layer =
      document.createElement(
        "div"
      );


    layer.id =
      "innerZodiacLayer";


    chart.appendChild(
      layer
    );

  }


  /*
     Chỉ tạo lại khi chưa đủ 12 nhãn.
  */

  if (
    layer.children.length !==
    12
  ) {

    layer.innerHTML =
      "";


    INNER_BRANCHES.forEach(
      branch => {

        const label =
          document.createElement(
            "span"
          );


        label.className =
          "inner-zodiac-label";


        label.dataset.branch =
          branch;


        label.textContent =
          branch;


        layer.appendChild(
          label
        );

      }
    );

  }


  return layer;
}


function getCenterRectangle() {

  const chart =
    document.getElementById(
      "chart"
    )
    ||
    document.querySelector(
      ".chart"
    );


  const ngo =
    getPalaceElement(
      "Ngọ"
    );


  const suu =
    getPalaceElement(
      "Sửu"
    );


  const thin =
    getPalaceElement(
      "Thìn"
    );


  const dau =
    getPalaceElement(
      "Dậu"
    );


  if (
    !chart ||
    !ngo ||
    !suu ||
    !thin ||
    !dau
  ) {

    return null;
  }


  const chartRect =
    chart.getBoundingClientRect();


  const ngoRect =
    ngo.getBoundingClientRect();


  const suuRect =
    suu.getBoundingClientRect();


  const thinRect =
    thin.getBoundingClientRect();


  const dauRect =
    dau.getBoundingClientRect();


  const left =
    thinRect.right -
    chartRect.left;


  const right =
    dauRect.left -
    chartRect.left;


  const top =
    ngoRect.bottom -
    chartRect.top;


  const bottom =
    suuRect.top -
    chartRect.top;


  return {
    left,
    top,

    width:
      right - left,

    height:
      bottom - top
  };
}


function positionInnerZodiac() {

  const layer =
    document.getElementById(
      "innerZodiacLayer"
    );


  const rect =
    getCenterRectangle();


  if (
    !layer ||
    !rect
  ) {

    return;
  }


  layer.style.left =
    `${rect.left}px`;


  layer.style.top =
    `${rect.top}px`;


  layer.style.width =
    `${rect.width}px`;


  layer.style.height =
    `${rect.height}px`;


  const inset = 7;


  const positions = {

    "Mùi": {
      left: "2%",
      top: `${inset}px`,
      transform: "translate(0,0)"
    },

    "Thân": {
      left: "32%",
      top: `${inset}px`,
      transform: "translate(-50%,0)"
    },

    "Dậu": {
      left: "68%",
      top: `${inset}px`,
      transform: "translate(-50%,0)"
    },

    "Tuất": {
      left: "98%",
      top: `${inset}px`,
      transform: "translate(-100%,0)"
    },


    "Ngọ": {
      left: `${inset}px`,
      top: "25%",
      transform: "translate(0,-50%)"
    },

    "Tỵ": {
      left: `${inset}px`,
      top: "75%",
      transform: "translate(0,-50%)"
    },


    "Hợi": {
      right: `${inset}px`,
      top: "25%",
      transform: "translate(0,-50%)"
    },

    "Tý": {
      right: `${inset}px`,
      top: "75%",
      transform: "translate(0,-50%)"
    },


    "Thìn": {
      left: "2%",
      bottom: `${inset}px`,
      transform: "translate(0,0)"
    },

    "Mão": {
      left: "32%",
      bottom: `${inset}px`,
      transform: "translate(-50%,0)"
    },

    "Dần": {
      left: "68%",
      bottom: `${inset}px`,
      transform: "translate(-50%,0)"
    },

    "Sửu": {
      left: "98%",
      bottom: `${inset}px`,
      transform: "translate(-100%,0)"
    }

  };


  layer
    .querySelectorAll(
      ".inner-zodiac-label"
    )
    .forEach(
      label => {

        const position =
          positions[
            label.dataset.branch
          ];


        if (!position) {
          return;
        }


        label.style.left = "";
        label.style.right = "";
        label.style.top = "";
        label.style.bottom = "";
        label.style.transform = "";


        Object.assign(
          label.style,
          position
        );

      }
    );

}


function renderInnerZodiac() {

  installInnerZodiacStyle();

  ensureInnerZodiacLayer();


  requestAnimationFrame(
    positionInnerZodiac
  );

}


/* =========================================================
   27. TAM HỢP / XUNG CHIẾU DẠNG CHỮ
========================================================= */

function installCenterRelationSummaryStyle() {

  if (
    document.getElementById(
      "center-relation-summary-style"
    )
  ) {

    return;
  }


  const style =
    document.createElement(
      "style"
    );


  style.id =
    "center-relation-summary-style";


  style.textContent = `
    #centerRelationSummary {
      width: 100%;

      margin: 0;

      position: relative;
      z-index: 6;

      font-family:
        "Be Vietnam Pro",
        "Segoe UI",
        sans-serif;

      font-size: 12px;
      line-height: 1.45;

      color: #222;
      text-align: center;
    }

    #centerRelationSummary
    .center-relation-line {
      display: flex;

      align-items: baseline;
      justify-content: center;
      flex-wrap: wrap;

      gap: 4px 6px;

      margin: 3px 0;
    }

    #centerRelationSummary
    .relation-label {
      font-weight: 700;
      color: #5a4a32;
    }

    #centerRelationSummary
    .relation-value {
      font-weight: 600;
      color: #111;
    }

    @media (max-width: 820px) {
      #centerRelationSummary {
        font-size: 8px;
        line-height: 1.2;
      }

      #centerRelationSummary
      .center-relation-line {
        flex-wrap: nowrap;
        gap: 3px;
        margin: 1px 0;
      }

      #centerRelationSummary
      .relation-label,
      #centerRelationSummary
      .relation-value {
        white-space: nowrap;
      }
    }
  `;


  document.head.appendChild(
    style
  );

}


function ensureCenterRelationSummary() {

  let box =
    document.getElementById(
      "centerRelationSummary"
    );


  /*
     Bản cũ chỉ có Tam Hợp/Xung —
     rebuild nếu thiếu các mode còn lại.
  */

  if (
    box
    &&
    !document.getElementById(
      "hoverLucPhaLine"
    )
  ) {

    box.remove();

    box = null;

  }


  if (box) {
    return box;
  }


  const mount =
    document.getElementById(
      "centerRelationMount"
    )
    ||
    document.querySelector(
      ".center-card"
    )
    ||
    document.querySelector(
      ".center-content"
    );


  if (!mount) {
    return null;
  }


  box =
    document.createElement(
      "div"
    );


  box.id =
    "centerRelationSummary";


  box.innerHTML = `
    <div
      id="hoverTamHopLine"
      class="center-relation-line"
      data-mode="tamPhuong"
    >
      <span class="relation-label">
        Tam Hợp:
      </span>

      <span class="relation-value"></span>
    </div>

    <div
      id="hoverXungLine"
      class="center-relation-line"
      data-mode="tamPhuong"
    >
      <span class="relation-label">
        Xung Chiếu:
      </span>

      <span class="relation-value"></span>
    </div>

    <div
      id="hoverNhiHopLine"
      class="center-relation-line"
      data-mode="nhiHop"
      hidden
    >
      <span class="relation-label">
        Nhị hợp:
      </span>

      <span class="relation-value"></span>
    </div>

    <div
      id="hoverGiapLine"
      class="center-relation-line"
      data-mode="giap"
      hidden
    >
      <span class="relation-label">
        Giáp cung:
      </span>

      <span class="relation-value"></span>
    </div>

    <div
      id="hoverLucHaiLine"
      class="center-relation-line"
      data-mode="lucHai"
      hidden
    >
      <span class="relation-label">
        Lục hại:
      </span>

      <span class="relation-value"></span>
    </div>

    <div
      id="hoverLucPhaLine"
      class="center-relation-line"
      data-mode="lucPha"
      hidden
    >
      <span class="relation-label">
        Lục phá:
      </span>

      <span class="relation-value"></span>
    </div>
  `;


  mount.appendChild(
    box
  );


  return box;
}


function updateCenterRelationSummary(
  branch
) {

  ensureCenterRelationSummary();


  const settings =
    getRelationSettings();


  const setLine = (
    id,
    text,
    visible
  ) => {

    const line =
      document.getElementById(
        id
      );


    if (!line) {
      return;
    }


    line.hidden =
      !visible;


    const value =
      line.querySelector(
        ".relation-value"
      );


    if (value) {
      value.textContent =
        text
        || "";
    }

  };


  if (!branch) {

    setLine(
      "hoverTamHopLine",
      "",
      false
    );


    setLine(
      "hoverXungLine",
      "",
      false
    );


    setLine(
      "hoverNhiHopLine",
      "",
      false
    );


    setLine(
      "hoverGiapLine",
      "",
      false
    );


    setLine(
      "hoverLucHaiLine",
      "",
      false
    );


    setLine(
      "hoverLucPhaLine",
      "",
      false
    );


    return;
  }


  const relations =
    getRelations(
      branch
    );


  if (!relations) {
    return;
  }


  setLine(
    "hoverTamHopLine",
    [
      branch,
      ...relations.tamHop
    ].join(" - "),
    settings.tamPhuong
  );


  setLine(
    "hoverXungLine",
    `${branch} - ${relations.xungChieu}`,
    settings.tamPhuong
  );


  setLine(
    "hoverNhiHopLine",
    `${branch} - ${relations.nhiHop}`,
    settings.nhiHop
  );


  setLine(
    "hoverGiapLine",
    [
      branch,
      ...relations.giapCung
    ].join(" - "),
    settings.giap
  );


  setLine(
    "hoverLucHaiLine",
    `${branch} - ${relations.lucHai}`,
    settings.lucHai
  );


  setLine(
    "hoverLucPhaLine",
    `${branch} - ${relations.lucPha}`,
    settings.lucPha
  );

}


/* =========================================================
   28. DỌN UI TRUNG TÂM CŨ
========================================================= */

function cleanTuViCenterUI() {

  /*
     Giữ các node này trong DOM
     để code quan hệ cũ vẫn hoạt động.
  */

  const relationInfo =
    document.querySelector(
      ".relation-info"
    );


  if (relationInfo) {

    relationInfo.style.display =
      "none";

  }


  /*
     Nếu index.html cũ vẫn còn demo-note,
     chỉ ẩn nó, không quét/xóa text DOM.
  */

  document
    .querySelectorAll(
      ".demo-note"
    )
    .forEach(
      element => {

        element.style.display =
          "none";

      }
    );

}


/* =========================================================
   29. NGÀY ÂM 1 → 30
========================================================= */

function buildLunarDaySelect() {

  const select =
    document.getElementById(
      "lunarDay"
    );


  if (!select) {
    return;
  }


  /*
     Tránh dựng lại nếu đã có đủ 30 ngày.
  */

  if (
    select.options.length ===
    30
  ) {

    return;
  }


  select.innerHTML =
    "";


  for (
    let day = 1;
    day <= 30;
    day++
  ) {

    const option =
      document.createElement(
        "option"
      );


    option.value =
      String(day);


    option.textContent =
      String(day);


    if (day === 7) {

      option.selected =
        true;

    }


    select.appendChild(
      option
    );

  }

}


/* =========================================================
   30. REFRESH UI PHỤ
========================================================= */

let centerUIRefreshTimer = null;


function refreshCenterUI() {

  cleanTuViCenterUI();

  installCenterRelationSummaryStyle();

  ensureCenterRelationSummary();

  renderInnerZodiac();

  renderSafeDaiVan();

}


function scheduleCenterUIRefresh(
  delay = 30
) {

  clearTimeout(
    centerUIRefreshTimer
  );


  centerUIRefreshTimer =
    setTimeout(
      refreshCenterUI,
      delay
    );

}


/* =========================================================
   31. EVENTS
========================================================= */

function bindCoreEvents() {

  [
    "yearStem",
    "menhBranch",
    "lunarDay"
  ]
    .forEach(
      id => {

        document
          .getElementById(id)
          ?.addEventListener(
            "change",
            calculateChart
          );

      }
    );


  /*
     Input được các file phía sau tạo động.
  */

  document.addEventListener(
    "change",
    event => {

      const id =
        event.target?.id;


      if (
        [
          "gender",
          "yearBranch",
          "lunarMonth",
          "birthHour"
        ]
          .includes(id)
      ) {

        renderSafeDaiVan();

      }


      if (
        [
          "showTamPhuong",
          "showNhiHop",
          "showGiap",
          "showLucHai",
          "showLucPha"
        ]
          .includes(id)
      ) {

        const branch =
          lastRelationBranch
          ||
          document.getElementById(
            "menhBranch"
          )?.value
          || "";


        if (branch) {

          showRelations(
            branch
          );

        }

      }

    }
  );


  /*
     Các engine phía sau có thể render lại
     phụ tinh / lưu niên / lưu nguyệt.
  */

  [
    "tuvi:birth-updated",
    "tuvi94:updated",
    "tuvi:annual-updated",
    "tuvi:monthly-updated"
  ]
    .forEach(
      eventName => {

        document.addEventListener(
          eventName,
          () => {

            scheduleCenterUIRefresh(
              60
            );

          }
        );

      }
    );


  window.addEventListener(
    "resize",
    () => {

      requestAnimationFrame(
        positionInnerZodiac
      );

    }
  );

}


/* =========================================================
   32. KHỞI ĐỘNG
========================================================= */

function initTuViApp() {

  buildLunarDaySelect();

  bindCoreEvents();

  calculateChart();


  /*
     Các file JS khác được load sau script.js.
     Chạy một nhịp sau để form sinh đã được dựng.
  */

  setTimeout(
    refreshCenterUI,
    100
  );

}


initTuViApp();


/* =========================================================
   33. API DEBUG / TƯƠNG THÍCH
========================================================= */

window.renderSafeDaiVan =
  renderSafeDaiVan;


window.renderInnerZodiac =
  renderInnerZodiac;


window.cleanTuViCenterUI =
  cleanTuViCenterUI;