/* =========================================================
   PALACE-META.JS
   THÔNG TIN CƠ BẢN CỦA 12 CUNG

   - Thiên Can từng cung
   - Can Chi rút gọn
   - Âm / Dương Địa Chi
   - Ngũ Hành Địa Chi
   - Màu tên cung theo Ngũ Hành

   Chạy sau script.js
========================================================= */


/* =========================================================
   1. 10 THIÊN CAN
========================================================= */

const PALACE_STEMS = [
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


/* =========================================================
   2. TÊN RÚT GỌN THIÊN CAN
========================================================= */

const STEM_SHORT_NAMES = {
  Giáp: "G",
  Ất: "Ấ",
  Bính: "B",
  Đinh: "Đ",
  Mậu: "M",
  Kỷ: "K",
  Canh: "C",
  Tân: "T",
  Nhâm: "N",
  Quý: "Q"
};


/* =========================================================
   3. NGŨ HÀNH 12 ĐỊA CHI
========================================================= */

const BRANCH_ELEMENTS = {
  Tý: "Thủy",
  Sửu: "Thổ",

  Dần: "Mộc",
  Mão: "Mộc",

  Thìn: "Thổ",

  Tỵ: "Hỏa",
  Ngọ: "Hỏa",

  Mùi: "Thổ",

  Thân: "Kim",
  Dậu: "Kim",

  Tuất: "Thổ",
  Hợi: "Thủy"
};


/* =========================================================
   4. ÂM DƯƠNG 12 ĐỊA CHI
========================================================= */

const BRANCH_YIN_YANG = {
  Tý: "Dương",
  Sửu: "Âm",

  Dần: "Dương",
  Mão: "Âm",

  Thìn: "Dương",
  Tỵ: "Âm",

  Ngọ: "Dương",
  Mùi: "Âm",

  Thân: "Dương",
  Dậu: "Âm",

  Tuất: "Dương",
  Hợi: "Âm"
};


/* =========================================================
   5. CAN KHỞI TẠI DẦN
========================================================= */

const DAN_START_STEM = {
  Giáp: "Bính",
  Kỷ: "Bính",

  Ất: "Mậu",
  Canh: "Mậu",

  Bính: "Canh",
  Tân: "Canh",

  Đinh: "Nhâm",
  Nhâm: "Nhâm",

  Mậu: "Giáp",
  Quý: "Giáp"
};


/* =========================================================
   6. THỨ TỰ CUNG TỪ DẦN
========================================================= */

const PALACE_BRANCH_ORDER = [
  "Dần",
  "Mão",
  "Thìn",
  "Tỵ",
  "Ngọ",
  "Mùi",
  "Thân",
  "Dậu",
  "Tuất",
  "Hợi",
  "Tý",
  "Sửu"
];


/* =========================================================
   7. DẤU ÂM / DƯƠNG
========================================================= */

function getYinYangSign(branch) {

  return BRANCH_YIN_YANG[branch] === "Dương"
    ? "+"
    : "-";
}


/* =========================================================
   8. THIÊN CAN CỦA CUNG
========================================================= */

function getPalaceStem(
  yearStem,
  branch
) {

  const startStem =
    DAN_START_STEM[
      yearStem
    ];


  if (!startStem) {
    return "";
  }


  const stemIndex =
    PALACE_STEMS.indexOf(
      startStem
    );


  const branchIndex =
    PALACE_BRANCH_ORDER.indexOf(
      branch
    );


  if (
    stemIndex < 0 ||
    branchIndex < 0
  ) {

    return "";
  }


  return PALACE_STEMS[
    (
      stemIndex +
      branchIndex
    ) %
    10
  ];
}


/* =========================================================
   9. CAN CHI RÚT GỌN

   Nhâm Tý → N.Tý
   Kỷ Dậu  → K.Dậu
========================================================= */

function getShortPalaceCanChi(
  yearStem,
  branch
) {

  const stem =
    getPalaceStem(
      yearStem,
      branch
    );


  if (!stem) {
    return branch;
  }


  return `${
    STEM_SHORT_NAMES[
      stem
    ]
  }.${branch}`;
}


/* =========================================================
   10. ÂM DƯƠNG + NGŨ HÀNH

   Tý   → +Thủy
   Dậu  → -Kim
   Mùi  → -Thổ
========================================================= */

function getPalaceElementLabel(
  branch
) {

  const element =
    BRANCH_ELEMENTS[
      branch
    ];


  if (!element) {
    return "";
  }


  return `${
    getYinYangSign(
      branch
    )
  }${element}`;
}


/* =========================================================
   11. MÀU NGŨ HÀNH

   Ưu tiên dùng bảng ELEMENT_COLORS
   đã có trong script.js.
========================================================= */

function getPalaceElementColor(
  branch
) {

  const element =
    BRANCH_ELEMENTS[
      branch
    ];


  if (!element) {
    return "";
  }


  if (
    typeof ELEMENT_COLORS !==
    "undefined"
  ) {

    return (
      ELEMENT_COLORS[
        element
      ] ||
      ""
    );
  }


  /*
     Fallback nếu sau này file này
     được dùng độc lập.
  */

  const fallbackColors = {
    Kim: "#9e9e9e",
    Mộc: "#009b4d",
    Thủy: "#000000",
    Hỏa: "#ff1a1a",
    Thổ: "#f2a000"
  };


  return (
    fallbackColors[
      element
    ] ||
    ""
  );
}


/* =========================================================
   12. TRANG TRÍ MỘT CUNG
========================================================= */

function decorateOnePalace(
  palace,
  yearStem
) {

  const branch =
    palace.dataset.branch;


  if (!branch) {
    return;
  }


  /* -----------------------------------------------------
     CAN CHI GÓC TRÁI
  ----------------------------------------------------- */

  const branchName =
    palace.querySelector(
      ".branch-name"
    );


  if (branchName) {

    branchName.textContent =
      getShortPalaceCanChi(
        yearStem,
        branch
      );

  }


  /* -----------------------------------------------------
     TÊN CUNG THEO MÀU NGŨ HÀNH ĐỊA CHI
  ----------------------------------------------------- */

  const palaceName =
    palace.querySelector(
      ".palace-name"
    );


  if (palaceName) {

    palaceName.style.color =
      getPalaceElementColor(
        branch
      );

  }


  /* -----------------------------------------------------
     +THỦY / -KIM / +MỘC...
  ----------------------------------------------------- */

  const palaceBody =
    palace.querySelector(
      ".palace-body"
    );


  if (!palaceBody) {
    return;
  }


  let elementLabel =
    palaceBody.querySelector(
      ".palace-element"
    );


  /*
     Không xóa rồi tạo lại mỗi lần.
     Nếu đã có thì chỉ cập nhật text.
  */

  if (!elementLabel) {

    elementLabel =
      document.createElement(
        "div"
      );


    elementLabel.className =
      "palace-element";


    palaceBody.prepend(
      elementLabel
    );

  }


  elementLabel.textContent =
    getPalaceElementLabel(
      branch
    );

}


/* =========================================================
   13. TRANG TRÍ 12 CUNG
========================================================= */

function decoratePalaceMeta() {

  const yearStem =
    document.getElementById(
      "yearStem"
    )?.value;


  if (!yearStem) {
    return;
  }


  document
    .querySelectorAll(
      ".palace[data-branch]"
    )
    .forEach(
      palace => {

        decorateOnePalace(
          palace,
          yearStem
        );

      }
    );

}


/* =========================================================
   14. EVENTS
========================================================= */

/*
   script.js đã đăng ký listener trước file này.

   Khi yearStem / menhBranch / lunarDay đổi:
   1. script.js dựng lại 12 cung
   2. listener ở đây trang trí lại ngay sau đó

   Vì vậy không cần setTimeout(0).
*/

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
          decoratePalaceMeta
        );

    }
  );


/*
   Khi birth-form.js lập lại một lá số.
*/

document.addEventListener(
  "tuvi:birth-updated",
  decoratePalaceMeta
);


/* =========================================================
   15. KHỞI ĐỘNG
========================================================= */

decoratePalaceMeta();


/* =========================================================
   16. API TƯƠNG THÍCH
========================================================= */

window.colorPalaceNamesByBranch =
  decoratePalaceMeta;