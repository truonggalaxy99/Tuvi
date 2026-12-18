/* =========================================================
   STARS.JS
   ENGINE PHỤ TINH NGUYÊN CỤC + TUẦN / TRIỆT

   Chạy sau:
   script.js
   palace-meta.js
   menh-than.js
   dai-van.js

   Gồm:
   - 94 sao / vòng sao nguyên cục
   - Văn Tinh bổ sung
   - Tứ Hóa
   - Ngũ Hành / cát hung / cột trái phải
   - Trạng thái một số phụ tinh
   - Vòng Tràng Sinh
   - Tuần / Triệt
========================================================= */

(() => {
  "use strict";


  /* =====================================================
     1. DỮ LIỆU CƠ BẢN
  ===================================================== */

  const B = [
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


  const YANG_STEMS = [
    "Giáp",
    "Bính",
    "Mậu",
    "Canh",
    "Nhâm"
  ];


  /* =====================================================
     2. NHÓM SAO
  ===================================================== */

  const STAR_GROUPS = {

    "Lục cát & trợ tinh": [
      "Tả Phù",
      "Hữu Bật",
      "Văn Xương",
      "Văn Khúc",
      "Thiên Khôi",
      "Thiên Việt",
      "Tam Thai",
      "Bát Tọa",
      "Ân Quang",
      "Thiên Quý",
      "Thai Phụ",
      "Phong Cáo"
    ],


    "Phúc - giải - quý tinh": [
      "Thiên Quan",
      "Thiên Phúc",
      "Long Trì",
      "Phượng Các",
      "Giải Thần",
      "Thiên Giải",
      "Địa Giải",
      "Thiên Đức",
      "Nguyệt Đức",
      "Thiên Trù",
      "Thiên Tài",
      "Thiên Thọ"
    ],


    "Đào hoa - dịch mã - cô quả": [
      "Đào Hoa",
      "Hồng Loan",
      "Thiên Hỷ",
      "Thiên Mã",
      "Hoa Cái",
      "Kiếp Sát",
      "Cô Thần",
      "Quả Tú",
      "Phá Toái",
      "Thiên Khốc",
      "Thiên Hư",
      "Thiên Không"
    ],


    "Lộc - sát - hình riêu": [
      "Lộc Tồn",
      "Kình Dương",
      "Đà La",
      "Hỏa Tinh",
      "Linh Tinh",
      "Địa Không",
      "Địa Kiếp",
      "Thiên Hình",
      "Thiên Riêu",
      "Thiên Y",
      "Quốc Ấn",
      "Đường Phù"
    ],


    "Sao đặc biệt": [
      "Lưu Hà",
      "Thiên La",
      "Địa Võng",
      "Thiên Thương",
      "Thiên Sứ",
      "Đẩu Quân"
    ],


    "Tứ Hóa": [
      "Hóa Lộc",
      "Hóa Quyền",
      "Hóa Khoa",
      "Hóa Kỵ"
    ],


    "Vòng Thái Tuế": [
      "Thái Tuế",
      "Thiếu Dương",
      "Tang Môn",
      "Thiếu Âm",
      "Quan Phù",
      "Tử Phù",
      "Tuế Phá",
      "Long Đức",
      "Bạch Hổ",
      "Phúc Đức",
      "Điếu Khách",
      "Trực Phù"
    ],


    "Vòng Bác Sĩ": [
      "Bác Sĩ",
      "Lực Sĩ",
      "Thanh Long",
      "Tiểu Hao",
      "Tướng Quân",
      "Tấu Thư",
      "Phi Liêm",
      "Hỷ Thần",
      "Bệnh Phù",
      "Đại Hao",
      "Phục Binh",
      "Quan Phủ"
    ],


    "Vòng Tràng Sinh": [
      "Tràng Sinh",
      "Mộc Dục",
      "Quan Đới",
      "Lâm Quan",
      "Đế Vượng",
      "Suy",
      "Bệnh",
      "Tử",
      "Mộ",
      "Tuyệt",
      "Thai",
      "Dưỡng"
    ]

  };


  const CATALOG =
    Object
      .values(
        STAR_GROUPS
      )
      .flat();


  const EXTRA_CATALOG = [
    "Văn Tinh"
  ];


  const DISPLAY_ORDER =
    new Map(
      [
        ...CATALOG,
        ...EXTRA_CATALOG
      ]
        .map(
          (
            name,
            index
          ) => [
            name,
            index
          ]
        )
    );


  /* =====================================================
     3. BẢNG AN SAO THEO CAN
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


  const KHOI_VIET = {
    Giáp: ["Sửu", "Mùi"],
    Mậu: ["Sửu", "Mùi"],

    Ất: ["Tý", "Thân"],
    Kỷ: ["Tý", "Thân"],

    Canh: ["Ngọ", "Dần"],
    Tân: ["Ngọ", "Dần"],

    Bính: ["Hợi", "Dậu"],
    Đinh: ["Hợi", "Dậu"],

    Nhâm: ["Mão", "Tỵ"],
    Quý: ["Mão", "Tỵ"]
  };


  const QUAN_PHUC = {
    Giáp: ["Mùi", "Dậu"],
    Ất: ["Thìn", "Thân"],
    Bính: ["Tỵ", "Tý"],
    Đinh: ["Dần", "Hợi"],
    Mậu: ["Mão", "Mão"],
    Kỷ: ["Dậu", "Dần"],
    Canh: ["Hợi", "Ngọ"],
    Tân: ["Dậu", "Tỵ"],
    Nhâm: ["Tuất", "Ngọ"],
    Quý: ["Ngọ", "Tỵ"]
  };


  const LUU_HA = {
    Giáp: "Dậu",
    Ất: "Tuất",
    Bính: "Mùi",
    Đinh: "Thìn",
    Mậu: "Tỵ",
    Kỷ: "Ngọ",
    Canh: "Thân",
    Tân: "Mão",
    Nhâm: "Hợi",
    Quý: "Dần"
  };


  const THIEN_TRU = {
    Giáp: "Tỵ",
    Ất: "Ngọ",
    Bính: "Tý",
    Đinh: "Tỵ",
    Mậu: "Ngọ",
    Kỷ: "Thân",
    Canh: "Dần",
    Tân: "Ngọ",
    Nhâm: "Dậu",
    Quý: "Tuất"
  };


  /* =====================================================
     4. TỨ HÓA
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
       TÂN:
       Cự Môn     → Hóa Lộc
       Thái Dương → Hóa Quyền
       Văn Khúc   → Hóa Khoa
       Văn Xương  → Hóa Kỵ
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


  /* =====================================================
     5. VĂN TINH
  ===================================================== */

  const VAN_TINH_BY_STEM = {
    Giáp: "Tỵ",
    Ất: "Ngọ",
    Bính: "Thân",
    Đinh: "Dậu",
    Mậu: "Thân",
    Kỷ: "Dậu",
    Canh: "Hợi",
    Tân: "Tý",
    Nhâm: "Dậu",
    Quý: "Mão"
  };


  /* =====================================================
     6. NHÓM ĐỊA CHI
  ===================================================== */

  const BRANCH_GROUPS = [

    {
      members: ["Thân", "Tý", "Thìn"],
      thienMa: "Dần",
      hoaCai: "Thìn",
      kiepSat: "Tỵ",
      daoHoa: "Dậu",
      hoaStart: "Dần",
      linhStart: "Tuất"
    },

    {
      members: ["Tỵ", "Dậu", "Sửu"],
      thienMa: "Hợi",
      hoaCai: "Sửu",
      kiepSat: "Dần",
      daoHoa: "Ngọ",
      hoaStart: "Mão",
      linhStart: "Tuất"
    },

    {
      members: ["Dần", "Ngọ", "Tuất"],
      thienMa: "Thân",
      hoaCai: "Tuất",
      kiepSat: "Hợi",
      daoHoa: "Mão",
      hoaStart: "Sửu",
      linhStart: "Mão"
    },

    {
      members: ["Hợi", "Mão", "Mùi"],
      thienMa: "Tỵ",
      hoaCai: "Mùi",
      kiepSat: "Thân",
      daoHoa: "Tý",
      hoaStart: "Dần",
      linhStart: "Tuất"
    }

  ];


  const CO_QUA = [

    {
      members: ["Hợi", "Tý", "Sửu"],
      co: "Dần",
      qua: "Tuất"
    },

    {
      members: ["Dần", "Mão", "Thìn"],
      co: "Tỵ",
      qua: "Sửu"
    },

    {
      members: ["Tỵ", "Ngọ", "Mùi"],
      co: "Thân",
      qua: "Thìn"
    },

    {
      members: ["Thân", "Dậu", "Tuất"],
      co: "Hợi",
      qua: "Mùi"
    }

  ];


  const PHA_TOAI = [

    {
      members: ["Tý", "Ngọ", "Mão", "Dậu"],
      branch: "Tỵ"
    },

    {
      members: ["Dần", "Thân", "Tỵ", "Hợi"],
      branch: "Dậu"
    },

    {
      members: ["Thìn", "Tuất", "Sửu", "Mùi"],
      branch: "Sửu"
    }

  ];


  /* =====================================================
     7. TRÀNG SINH
  ===================================================== */

  const TRANG_SINH_START = {
    Thủy: "Thân",
    Mộc: "Hợi",
    Kim: "Tỵ",
    Thổ: "Thân",
    Hỏa: "Dần"
  };


  /* =====================================================
     8. META PHỤ TINH
  ===================================================== */

  const META_RAW = {

    "Tả Phù": ["Thổ", "good", "left"],
    "Hữu Bật": ["Thủy", "good", "left"],
    "Văn Xương": ["Kim", "good", "left"],
    "Văn Khúc": ["Thủy", "good", "left"],
    "Thiên Khôi": ["Hỏa", "good", "left"],
    "Thiên Việt": ["Hỏa", "good", "left"],
    "Tam Thai": ["Thủy", "good", "left"],
    "Bát Tọa": ["Mộc", "good", "left"],
    "Ân Quang": ["Mộc", "good", "left"],
    "Thiên Quý": ["Thổ", "good", "left"],
    "Thai Phụ": ["Kim", "good", "left"],
    "Phong Cáo": ["Thổ", "good", "left"],

    "Thiên Quan": ["Hỏa", "good", "left"],
    "Thiên Phúc": ["Thổ", "good", "left"],
    "Long Trì": ["Thủy", "good", "left"],
    "Phượng Các": ["Thổ", "good", "left"],
    "Giải Thần": ["Mộc", "good", "left"],
    "Thiên Giải": ["Hỏa", "good", "left"],
    "Địa Giải": ["Thổ", "good", "left"],
    "Thiên Đức": ["Thổ", "good", "left"],
    "Nguyệt Đức": ["Hỏa", "good", "left"],
    "Thiên Trù": ["Thổ", "good", "left"],
    "Thiên Tài": ["Thổ", "good", "left"],
    "Thiên Thọ": ["Thổ", "good", "left"],

    "Đào Hoa": ["Mộc", "good", "left"],
    "Hồng Loan": ["Thủy", "good", "left"],
    "Thiên Hỷ": ["Thủy", "good", "left"],
    "Thiên Mã": ["Hỏa", "good", "left"],
    "Hoa Cái": ["Kim", "mixed", "left"],

    "Kiếp Sát": ["Hỏa", "bad", "right"],
    "Cô Thần": ["Thổ", "bad", "right"],
    "Quả Tú": ["Thổ", "bad", "right"],
    "Phá Toái": ["Hỏa", "bad", "right"],
    "Thiên Khốc": ["Thủy", "bad", "right"],
    "Thiên Hư": ["Thủy", "bad", "right"],
    "Thiên Không": ["Hỏa", "bad", "right"],

    "Lộc Tồn": ["Thổ", "good", "left"],
    "Kình Dương": ["Kim", "bad", "right"],
    "Đà La": ["Kim", "bad", "right"],
    "Hỏa Tinh": ["Hỏa", "bad", "right"],
    "Linh Tinh": ["Hỏa", "bad", "right"],
    "Địa Không": ["Hỏa", "bad", "right"],
    "Địa Kiếp": ["Hỏa", "bad", "right"],
    "Thiên Hình": ["Hỏa", "bad", "right"],
    "Thiên Riêu": ["Thủy", "bad", "right"],
    "Thiên Y": ["Thủy", "good", "left"],
    "Quốc Ấn": ["Thổ", "good", "left"],
    "Đường Phù": ["Mộc", "good", "left"],

    "Lưu Hà": ["Thủy", "bad", "right"],
    "Thiên La": ["Kim", "bad", "right"],
    "Địa Võng": ["Kim", "bad", "right"],
    "Thiên Thương": ["Thổ", "bad", "right"],
    "Thiên Sứ": ["Thủy", "bad", "right"],
    "Đẩu Quân": ["Hỏa", "bad", "right"],

    "Hóa Lộc": ["Mộc", "good", "left"],
    "Hóa Quyền": ["Thủy", "good", "left"],
    "Hóa Khoa": ["Thủy", "good", "left"],
    "Hóa Kỵ": ["Thủy", "bad", "right"],

    "Thái Tuế": ["Hỏa", "bad", "right"],
    "Thiếu Dương": ["Hỏa", "good", "left"],
    "Tang Môn": ["Mộc", "bad", "right"],
    "Thiếu Âm": ["Thủy", "good", "left"],
    "Quan Phù": ["Hỏa", "bad", "right"],
    "Tử Phù": ["Kim", "bad", "right"],
    "Tuế Phá": ["Hỏa", "bad", "right"],
    "Long Đức": ["Thủy", "good", "left"],
    "Bạch Hổ": ["Kim", "bad", "right"],
    "Phúc Đức": ["Thổ", "good", "left"],
    "Điếu Khách": ["Hỏa", "bad", "right"],
    "Trực Phù": ["Kim", "bad", "right"],

    "Bác Sĩ": ["Thủy", "good", "left"],
    "Lực Sĩ": ["Thủy", "good", "left"],
    "Thanh Long": ["Thủy", "good", "left"],
    "Tiểu Hao": ["Hỏa", "bad", "right"],
    "Tướng Quân": ["Mộc", "mixed", "right"],
    "Tấu Thư": ["Kim", "good", "left"],
    "Phi Liêm": ["Hỏa", "bad", "right"],
    "Hỷ Thần": ["Hỏa", "good", "left"],
    "Bệnh Phù": ["Thổ", "bad", "right"],
    "Đại Hao": ["Hỏa", "bad", "right"],
    "Phục Binh": ["Hỏa", "bad", "right"],
    "Quan Phủ": ["Hỏa", "bad", "right"],

    "Văn Tinh": ["Hỏa", "good", "left"]

  };


  const STAR_META =
    Object.fromEntries(
      Object.entries(
        META_RAW
      )
        .map(
          ([name, data]) => [
            name,
            {
              element: data[0],
              nature: data[1],
              side: data[2]
            }
          ]
        )
    );


  /* =====================================================
     9. TRẠNG THÁI PHỤ TINH
  ===================================================== */

  const STATUS_RULES = {

    "Văn Xương": {
      Đ: ["Thìn", "Tuất", "Sửu", "Mùi", "Tỵ", "Hợi"],
      H: ["Tý", "Dần", "Ngọ", "Thân"]
    },

    "Văn Khúc": {
      Đ: ["Thìn", "Tuất", "Sửu", "Mùi", "Tỵ", "Hợi"],
      H: ["Tý", "Dần", "Ngọ", "Thân"]
    },

    "Kình Dương": {
      Đ: ["Thìn", "Tuất", "Sửu", "Mùi"],
      H: ["Tý", "Dần", "Mão", "Tỵ", "Ngọ", "Thân", "Dậu", "Hợi"]
    },

    "Đà La": {
      Đ: ["Thìn", "Tuất", "Sửu", "Mùi"],
      H: ["Tý", "Dần", "Mão", "Tỵ", "Ngọ", "Thân", "Dậu", "Hợi"]
    },

    "Hỏa Tinh": {
      Đ: ["Dần", "Mão", "Thìn", "Tỵ", "Ngọ"],
      H: ["Tý", "Sửu", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]
    },

    "Linh Tinh": {
      Đ: ["Dần", "Mão", "Thìn", "Tỵ", "Ngọ"],
      H: ["Tý", "Sửu", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]
    },

    "Địa Không": {
      Đ: ["Dần", "Thân", "Tỵ", "Hợi"],
      H: ["Tý", "Sửu", "Mão", "Thìn", "Ngọ", "Mùi", "Dậu", "Tuất"]
    },

    "Địa Kiếp": {
      Đ: ["Dần", "Thân", "Tỵ", "Hợi"],
      H: ["Tý", "Sửu", "Mão", "Thìn", "Ngọ", "Mùi", "Dậu", "Tuất"]
    },

    "Thiên Hình": {
      Đ: ["Dần", "Thân", "Mão", "Dậu"],
      H: ["Tý", "Sửu", "Thìn", "Tỵ", "Ngọ", "Mùi", "Tuất", "Hợi"]
    },

    "Thiên Riêu": {
      Đ: ["Dần", "Mão", "Dậu", "Tuất"],
      H: ["Tý", "Sửu", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Hợi"]
    },

    "Thiên Mã": {
      Đ: ["Dần", "Tỵ"],
      H: ["Thân", "Hợi"]
    },

    "Thiên Khốc": {
      Đ: ["Tý"]
    },

    "Thiên Hư": {
      H: ["Tý"]
    }

  };


  /* =====================================================
     10. MÀU
  ===================================================== */

  const COLORS =
    typeof ELEMENT_COLORS !==
    "undefined"

      ? ELEMENT_COLORS

      : {
          Kim: "#9e9e9e",
          Mộc: "#009b4d",
          Thủy: "#000000",
          Hỏa: "#ff1a1a",
          Thổ: "#f2a000"
        };


  /* =====================================================
     11. HELPERS
  ===================================================== */

  const mod12 =
    n =>
      ((n % 12) + 12) % 12;


  function move(
    start,
    steps
  ) {

    const index =
      B.indexOf(start);


    return index < 0
      ? ""
      : B[
          mod12(
            index + steps
          )
        ];

  }


  function norm(
    value
  ) {

    return String(
      value || ""
    )
      .normalize("NFC")
      .replace(
        /^[+\-−–—＋－]\s*/u,
        ""
      )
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


  function getNumber(
    id,
    fallback = 1
  ) {

    const value =
      Number(
        getValue(
          id,
          fallback
        )
      );


    return Number.isFinite(value)
      ? value
      : fallback;

  }


  function groupOf(
    branch
  ) {

    return (
      BRANCH_GROUPS.find(
        item =>
          item.members.includes(
            branch
          )
      )
      || null
    );

  }


  function coQuaOf(
    branch
  ) {

    return (
      CO_QUA.find(
        item =>
          item.members.includes(
            branch
          )
      )
      || null
    );

  }


  function phaToaiOf(
    branch
  ) {

    return (
      PHA_TOAI.find(
        item =>
          item.members.includes(
            branch
          )
      )?.branch
      || ""
    );

  }


  function createEmptyResult() {

    return Object.fromEntries(
      B.map(
        branch => [
          branch,
          []
        ]
      )
    );

  }


  /* =====================================================
     12. MỆNH / THÂN / CHIỀU
  ===================================================== */

  function localMenhThan(
    lunarMonth,
    birthHour
  ) {

    const hourIndex =
      Math.max(
        0,
        B.indexOf(
          birthHour
        )
      );


    const monthBranch =
      move(
        "Dần",
        lunarMonth - 1
      );


    return {
      menh:
        move(
          monthBranch,
          -hourIndex
        ),

      than:
        move(
          monthBranch,
          hourIndex
        )
    };

  }


  function getMenhThan(
    lunarMonth,
    birthHour
  ) {

    const fallback =
      localMenhThan(
        lunarMonth,
        birthHour
      );


    return {

      menh:
        typeof calculateMenhBranch ===
        "function"

          ? calculateMenhBranch(
              lunarMonth,
              birthHour
            )

          : fallback.menh,


      than:
        typeof calculateThanBranch ===
        "function"

          ? calculateThanBranch(
              lunarMonth,
              birthHour
            )

          : fallback.than

    };

  }


  function getDirection(
    yearStem,
    gender
  ) {

    if (
      typeof getDaiVanDirection ===
      "function"
    ) {

      return getDaiVanDirection(
        yearStem,
        gender
      );

    }


    const yang =
      YANG_STEMS.includes(
        yearStem
      );


    return (
      (
        yang &&
        gender === "Nam"
      )
      ||
      (
        !yang &&
        gender === "Nữ"
      )
    )
      ? 1
      : -1;

  }


  /* =====================================================
     13. CỤC
  ===================================================== */

  function getCucElement(
    yearStem,
    menhBranch
  ) {

    if (
      typeof getCuc ===
      "function"
    ) {

      const cuc =
        getCuc(
          yearStem,
          menhBranch
        );


      if (
        cuc?.name
      ) {

        return [
          "Thủy",
          "Mộc",
          "Kim",
          "Thổ",
          "Hỏa"
        ]
          .find(
            element =>
              cuc.name.includes(
                element
              )
          )
          || "";

      }

    }


    const text =
      document.getElementById(
        "cucDisplay"
      )?.textContent
      || "";


    return [
      "Thủy",
      "Mộc",
      "Kim",
      "Thổ",
      "Hỏa"
    ]
      .find(
        element =>
          text.includes(
            element
          )
      )
      || "";

  }


  /* =====================================================
     14. TÌM CUNG THEO TÊN
  ===================================================== */

  function getPalaceBranchByName(
    palaceName
  ) {

    const target =
      norm(
        palaceName
      );


    if (
      typeof palaceByBranch !==
      "undefined"
    ) {

      for (
        const [
          branch,
          name
        ]
        of Object.entries(
          palaceByBranch
        )
      ) {

        if (
          norm(name) ===
          target
        ) {

          return branch;

        }

      }

    }


    return "";

  }


  /* =====================================================
     15. MAP CHÍNH TINH
  ===================================================== */

  function getMainStarMap() {

    const map = {};


    if (
      typeof mainStarsByBranch !==
      "undefined"
    ) {

      Object
        .entries(
          mainStarsByBranch
        )
        .forEach(
          (
            [
              branch,
              stars
            ]
          ) => {

            stars.forEach(
              star => {

                map[
                  norm(
                    star.name
                  )
                ] =
                  branch;


                if (
                  typeof MAIN_STAR_LABELS !==
                  "undefined"
                ) {

                  map[
                    norm(
                      MAIN_STAR_LABELS[
                        star.name
                      ]
                    )
                  ] =
                    branch;

                }

              }
            );

          }
        );

    }


    return map;

  }


  /* =====================================================
     16. ADD STAR
  ===================================================== */

  function addStar(
    state,
    branch,
    name,
    group,
    extra = {}
  ) {

    if (
      !B.includes(branch)
    ) {

      console.warn(
        `[Phụ tinh] Không xác định được vị trí: ${name}`
      );

      return;

    }


    /*
       Chặn trùng tên trong 1 lần an cục.
    */

    if (
      state.placement[name]
    ) {

      console.warn(
        `[Phụ tinh] Trùng sao "${name}": ${state.placement[name]} → ${branch}`
      );

      return;

    }


    const star = {
      name,
      group,
      branch,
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
        name
      ] =
        branch;

  }


  /* =====================================================
     17. NGUỒN TỨ HÓA
  ===================================================== */

  function resolveSourceBranch(
    sourceName,
    state,
    mainStarMap
  ) {

    const aliases = {
      "TẢ PHỤ": "Tả Phù"
    };


    const key =
      norm(
        sourceName
      );


    const auxName =
      aliases[key]
      ||
      CATALOG.find(
        item =>
          norm(item) ===
          key
      );


    if (
      auxName &&
      state.placement[
        auxName
      ]
    ) {

      return state.placement[
        auxName
      ];

    }


    return (
      mainStarMap[
        key
      ]
      || ""
    );

  }


  /* =====================================================
     18. INPUT STATE
  ===================================================== */

  function readInputs() {

    const yearStem =
      getValue(
        "yearStem",
        "Nhâm"
      );


    const yearBranch =
      getValue(
        "yearBranch",
        "Ngọ"
      );


    const lunarMonth =
      Math.min(
        12,
        Math.max(
          1,
          getNumber(
            "lunarMonth",
            1
          )
        )
      );


    const lunarDay =
      Math.min(
        30,
        Math.max(
          1,
          getNumber(
            "lunarDay",
            1
          )
        )
      );


    const birthHour =
      getValue(
        "birthHour",
        "Tý"
      );


    const gender =
      getValue(
        "gender",
        "Nam"
      );


    const menhThan =
      getMenhThan(
        lunarMonth,
        birthHour
      );


    const menhBranch =
      getValue(
        "menhBranch",
        menhThan.menh
      )
      ||
      menhThan.menh;


    const yearIndex =
      Math.max(
        0,
        B.indexOf(
          yearBranch
        )
      );


    const hourIndex =
      Math.max(
        0,
        B.indexOf(
          birthHour
        )
      );


    return {
      yearStem,
      yearBranch,
      lunarMonth,
      lunarDay,
      birthHour,
      gender,
      menhBranch,

      thanBranch:
        menhThan.than,

      yearIndex,
      hourIndex,

      direction:
        getDirection(
          yearStem,
          gender
        ),

      cucElement:
        getCucElement(
          yearStem,
          menhBranch
        )
    };

  }


  /* =====================================================
     19. TÍNH TOÀN BỘ SAO
  ===================================================== */

  function calculateAllStars() {

    const input =
      readInputs();


    const state = {
      input,

      byBranch:
        createEmptyResult(),

      placement: {},

      catalog:
        [...CATALOG],

      extraCatalog:
        [...EXTRA_CATALOG]
    };


    const {
      yearStem,
      yearBranch,
      lunarMonth,
      lunarDay,
      hourIndex,
      yearIndex,
      direction,
      menhBranch,
      thanBranch,
      cucElement
    } =
      input;


    /* =================================================
       NHÓM 1
    ================================================= */

    const g1 =
      "Lục cát & trợ tinh";


    const taPhu =
      move(
        "Thìn",
        lunarMonth - 1
      );


    const huuBat =
      move(
        "Tuất",
        -(lunarMonth - 1)
      );


    const vanXuong =
      move(
        "Tuất",
        -hourIndex
      );


    const vanKhuc =
      move(
        "Thìn",
        hourIndex
      );


    addStar(state, taPhu, "Tả Phù", g1);
    addStar(state, huuBat, "Hữu Bật", g1);
    addStar(state, vanXuong, "Văn Xương", g1);
    addStar(state, vanKhuc, "Văn Khúc", g1);


    const khoiViet =
      KHOI_VIET[
        yearStem
      ] || [];


    addStar(state, khoiViet[0], "Thiên Khôi", g1);
    addStar(state, khoiViet[1], "Thiên Việt", g1);


    addStar(
      state,
      move(
        taPhu,
        lunarDay - 1
      ),
      "Tam Thai",
      g1
    );


    addStar(
      state,
      move(
        huuBat,
        -(lunarDay - 1)
      ),
      "Bát Tọa",
      g1
    );


    addStar(
      state,
      move(
        vanXuong,
        lunarDay - 2
      ),
      "Ân Quang",
      g1
    );


    addStar(
      state,
      move(
        vanKhuc,
        -(lunarDay - 2)
      ),
      "Thiên Quý",
      g1
    );


    addStar(
      state,
      move(
        "Ngọ",
        hourIndex
      ),
      "Thai Phụ",
      g1
    );


    addStar(
      state,
      move(
        "Dần",
        hourIndex
      ),
      "Phong Cáo",
      g1
    );


    /* =================================================
       NHÓM 2
    ================================================= */

    const g2 =
      "Phúc - giải - quý tinh";


    const quanPhuc =
      QUAN_PHUC[
        yearStem
      ] || [];


    addStar(state, quanPhuc[0], "Thiên Quan", g2);
    addStar(state, quanPhuc[1], "Thiên Phúc", g2);


    const longTri =
      move(
        "Thìn",
        yearIndex
      );


    const phuongCac =
      move(
        "Tuất",
        -yearIndex
      );


    addStar(state, longTri, "Long Trì", g2);
    addStar(state, phuongCac, "Phượng Các", g2);
    addStar(state, phuongCac, "Giải Thần", g2);


    addStar(
      state,
      move(
        "Thân",
        lunarMonth - 1
      ),
      "Thiên Giải",
      g2
    );


    addStar(
      state,
      move(
        "Mùi",
        lunarMonth - 1
      ),
      "Địa Giải",
      g2
    );


    addStar(
      state,
      move(
        "Dậu",
        yearIndex
      ),
      "Thiên Đức",
      g2
    );


    addStar(
      state,
      move(
        "Tỵ",
        yearIndex
      ),
      "Nguyệt Đức",
      g2
    );


    addStar(
      state,
      THIEN_TRU[
        yearStem
      ],
      "Thiên Trù",
      g2
    );


    addStar(
      state,
      move(
        menhBranch,
        yearIndex
      ),
      "Thiên Tài",
      g2
    );


    addStar(
      state,
      move(
        thanBranch,
        yearIndex
      ),
      "Thiên Thọ",
      g2
    );


    /* =================================================
       NHÓM 3
    ================================================= */

    const g3 =
      "Đào hoa - dịch mã - cô quả";


    const branchGroup =
      groupOf(
        yearBranch
      );


    if (branchGroup) {

      addStar(state, branchGroup.daoHoa, "Đào Hoa", g3);
      addStar(state, branchGroup.thienMa, "Thiên Mã", g3);
      addStar(state, branchGroup.hoaCai, "Hoa Cái", g3);
      addStar(state, branchGroup.kiepSat, "Kiếp Sát", g3);

    }


    const hongLoan =
      move(
        "Mão",
        -yearIndex
      );


    addStar(
      state,
      hongLoan,
      "Hồng Loan",
      g3
    );


    addStar(
      state,
      move(
        hongLoan,
        6
      ),
      "Thiên Hỷ",
      g3
    );


    const coQua =
      coQuaOf(
        yearBranch
      );


    if (coQua) {

      addStar(state, coQua.co, "Cô Thần", g3);
      addStar(state, coQua.qua, "Quả Tú", g3);

    }


    addStar(
      state,
      phaToaiOf(
        yearBranch
      ),
      "Phá Toái",
      g3
    );


    addStar(
      state,
      move(
        "Ngọ",
        -yearIndex
      ),
      "Thiên Khốc",
      g3
    );


    addStar(
      state,
      move(
        "Ngọ",
        yearIndex
      ),
      "Thiên Hư",
      g3
    );


    addStar(
      state,
      move(
        yearBranch,
        1
      ),
      "Thiên Không",
      g3
    );


    /* =================================================
       NHÓM 4
    ================================================= */

    const g4 =
      "Lộc - sát - hình riêu";


    const locTon =
      LOC_TON[
        yearStem
      ] || "";


    addStar(state, locTon, "Lộc Tồn", g4);
    addStar(state, move(locTon, 1), "Kình Dương", g4);
    addStar(state, move(locTon, -1), "Đà La", g4);


    if (branchGroup) {

      addStar(
        state,
        move(
          branchGroup.hoaStart,
          direction * hourIndex
        ),
        "Hỏa Tinh",
        g4
      );


      addStar(
        state,
        move(
          branchGroup.linhStart,
          -direction * hourIndex
        ),
        "Linh Tinh",
        g4
      );

    }


    addStar(
      state,
      move(
        "Hợi",
        -hourIndex
      ),
      "Địa Không",
      g4
    );


    addStar(
      state,
      move(
        "Hợi",
        hourIndex
      ),
      "Địa Kiếp",
      g4
    );


    addStar(
      state,
      move(
        "Dậu",
        lunarMonth - 1
      ),
      "Thiên Hình",
      g4
    );


    const rieuY =
      move(
        "Sửu",
        lunarMonth - 1
      );


    addStar(state, rieuY, "Thiên Riêu", g4);
    addStar(state, rieuY, "Thiên Y", g4);


    addStar(
      state,
      move(
        locTon,
        8
      ),
      "Quốc Ấn",
      g4
    );


    addStar(
      state,
      move(
        locTon,
        -7
      ),
      "Đường Phù",
      g4
    );


    /* =================================================
       NHÓM 5
    ================================================= */

    const g5 =
      "Sao đặc biệt";


    addStar(
      state,
      LUU_HA[
        yearStem
      ],
      "Lưu Hà",
      g5
    );


    addStar(
      state,
      "Thìn",
      "Thiên La",
      g5
    );


    addStar(
      state,
      "Tuất",
      "Địa Võng",
      g5
    );


    addStar(
      state,
      getPalaceBranchByName(
        "NÔ BỘC"
      ),
      "Thiên Thương",
      g5
    );


    addStar(
      state,
      getPalaceBranchByName(
        "TẬT ÁCH"
      ),
      "Thiên Sứ",
      g5
    );


    const dauQuanMonth =
      move(
        yearBranch,
        -(lunarMonth - 1)
      );


    addStar(
      state,
      move(
        dauQuanMonth,
        hourIndex
      ),
      "Đẩu Quân",
      g5
    );


    /* =================================================
       NHÓM 6 - TỨ HÓA
    ================================================= */

    const mainStarMap =
      getMainStarMap();


    const hoaSources =
      TU_HOA[
        yearStem
      ] || [];


    STAR_GROUPS[
      "Tứ Hóa"
    ]
      .forEach(
        (
          hoaName,
          index
        ) => {

          const source =
            hoaSources[
              index
            ];


          const branch =
            resolveSourceBranch(
              source,
              state,
              mainStarMap
            );


          addStar(
            state,
            branch,
            hoaName,
            "Tứ Hóa",
            {
              source
            }
          );

        }
      );


    /* =================================================
       VĂN TINH
    ================================================= */

    addStar(
      state,
      VAN_TINH_BY_STEM[
        yearStem
      ],
      "Văn Tinh",
      "Sao bổ sung"
    );


    /* =================================================
       NHÓM 7 - THÁI TUẾ
    ================================================= */

    STAR_GROUPS[
      "Vòng Thái Tuế"
    ]
      .forEach(
        (
          name,
          index
        ) => {

          addStar(
            state,
            move(
              yearBranch,
              index
            ),
            name,
            "Vòng Thái Tuế"
          );

        }
      );


    /* =================================================
       NHÓM 8 - BÁC SĨ
    ================================================= */

    STAR_GROUPS[
      "Vòng Bác Sĩ"
    ]
      .forEach(
        (
          name,
          index
        ) => {

          addStar(
            state,
            move(
              locTon,
              direction * index
            ),
            name,
            "Vòng Bác Sĩ"
          );

        }
      );


    /* =================================================
       NHÓM 9 - TRÀNG SINH
    ================================================= */

    const trangSinhStart =
      TRANG_SINH_START[
        cucElement
      ] || "";


    STAR_GROUPS[
      "Vòng Tràng Sinh"
    ]
      .forEach(
        (
          name,
          index
        ) => {

          addStar(
            state,
            move(
              trangSinhStart,
              direction * index
            ),
            name,
            "Vòng Tràng Sinh"
          );

        }
      );


    /* =================================================
       GẮN META + STATUS
    ================================================= */

    B.forEach(
      branch => {

        state
          .byBranch[
            branch
          ]
          .forEach(
            star => {

              if (
                star.group ===
                "Vòng Tràng Sinh"
              ) {

                return;

              }


              const meta =
                STAR_META[
                  star.name
                ] || {};


              star.element =
                meta.element || "";


              star.nature =
                meta.nature || "mixed";


              star.side =
                meta.side || "left";


              star.status =
                getStarStatus(
                  star.name,
                  branch
                );

            }
          );


        state
          .byBranch[
            branch
          ]
          .sort(
            (
              a,
              b
            ) =>

              (
                DISPLAY_ORDER.get(
                  a.name
                )
                ?? 999
              )

              -

              (
                DISPLAY_ORDER.get(
                  b.name
                )
                ?? 999
              )
          );

      }
    );


    return state;

  }


  /* =====================================================
     20. STATUS
  ===================================================== */

  function getStarStatus(
    name,
    branch
  ) {

    const rules =
      STATUS_RULES[
        name
      ];


    if (!rules) {
      return "";
    }


    for (
      const status
      of ["M", "V", "Đ", "B", "H"]
    ) {

      if (
        rules[
          status
        ]?.includes(
          branch
        )
      ) {

        return status;

      }

    }


    return "";

  }


  /* =====================================================
     21. VALIDATE
  ===================================================== */

  function validate(
    state =
      window.tuvi94
  ) {

    if (!state?.byBranch) {

      return {
        ok: false,
        catalogCount:
          CATALOG.length,
        placedCoreCount: 0,
        missing: [...CATALOG],
        duplicates: [],
        missingExtras:
          [...EXTRA_CATALOG],
        unexpected: []
      };

    }


    const names =
      Object
        .values(
          state.byBranch
        )
        .flat()
        .map(
          star =>
            star.name
        );


    const counts = {};


    names.forEach(
      name => {

        counts[name] =
          (
            counts[name]
            || 0
          )
          + 1;

      }
    );


    const missing =
      CATALOG.filter(
        name =>
          !counts[name]
      );


    const duplicates =
      Object
        .entries(
          counts
        )
        .filter(
          ([, count]) =>
            count > 1
        )
        .map(
          ([name, count]) => ({
            name,
            count
          })
        );


    const missingExtras =
      EXTRA_CATALOG.filter(
        name =>
          !counts[name]
      );


    const unexpected =
      Object
        .keys(
          counts
        )
        .filter(
          name =>
            !CATALOG.includes(name)
            &&
            !EXTRA_CATALOG.includes(name)
        );


    const placedCoreCount =
      names.filter(
        name =>
          CATALOG.includes(
            name
          )
      ).length;


    return {
      ok:
        CATALOG.length === 94
        &&
        placedCoreCount === 94
        &&
        missing.length === 0
        &&
        duplicates.length === 0
        &&
        missingExtras.length === 0
        &&
        unexpected.length === 0,

      catalogCount:
        CATALOG.length,

      placedCoreCount,

      displayedCount:
        names.length,

      missing,

      duplicates,

      missingExtras,

      unexpected
    };

  }


  /* =====================================================
     22. TẠO ROW PHỤ TINH
  ===================================================== */

  function createStarRow(
    star
  ) {

    const row =
      document.createElement(
        "div"
      );


    row.className =
      "star94-item star94-enhanced";


    row.dataset.layer =
      "natal";


    row.dataset.star =
      star.name;


    row.dataset.branch =
      star.branch || "";


    row.dataset.element =
      star.element || "";


    row.dataset.nature =
      star.nature || "";


    row.dataset.status =
      star.status || "";


    row.dataset.group =
      star.group || "";


    row.textContent =
      star.status

        ? `${star.name} (${star.status})`

        : star.name;


    const color =
      COLORS[
        star.element
      ];


    if (color) {

      row.style.color =
        color;

    }


    if (
      star.source
    ) {

      row.title =
        `${star.name} ← ${star.source}`;

    }

    else {

      row.title =
        star.group || "";

    }


    return row;

  }


  /* =====================================================
     23. ENSURE 2 CỘT
  ===================================================== */

  function ensureSplitBox(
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
     24. RENDER PHỤ TINH
  ===================================================== */

  function renderStars(
    state
  ) {

    document
      .querySelectorAll(
        ".aux-stars"
      )
      .forEach(
        element =>
          element.remove()
      );


    document
      .querySelectorAll(
        ".palace"
      )
      .forEach(
        palace => {

          const branch =
            palace.dataset.branch;


          const stars =
            state.byBranch[
              branch
            ] || [];


          palace
            .querySelectorAll(
              ".star94-item:not(.annual-star-item)"
            )
            .forEach(
              element =>
                element.remove()
            );


          const normalStars =
            stars.filter(
              star =>
                star.group !==
                "Vòng Tràng Sinh"
            );


          if (
            normalStars.length
          ) {

            const columns =
              ensureSplitBox(
                palace
              );


            if (columns) {

              normalStars.forEach(
                star => {

                  const row =
                    createStarRow(
                      star
                    );


                  const destination =
                    star.side ===
                    "right"

                      ? columns.right
                      : columns.left;


                  const firstAnnual =
                    destination.querySelector(
                      ".annual-star-item"
                    );


                  destination.insertBefore(
                    row,
                    firstAnnual
                  );

                }
              );

            }

          }


          const trangSinh =
            stars.find(
              star =>
                star.group ===
                "Vòng Tràng Sinh"
            );


          const footerCenter =
            palace.querySelector(
              ".palace-footer .footer-center"
            )
            ||
            palace.querySelector(
              ".palace-footer span:nth-child(2)"
            );


          if (footerCenter) {

            footerCenter.textContent =
              trangSinh?.name || "";


            footerCenter.dataset
              .stars94TrangSinh =
              trangSinh
                ? "1"
                : "";

          }


          const box =
            palace.querySelector(
              ".stars94-split"
            );


          if (
            box &&
            !box.querySelector(
              ".star94-item"
            )
          ) {

            box.remove();

          }

        }
      );

  }


  /* =====================================================
     25. INPUT CHI NĂM
  ===================================================== */

  function createYearBranchInput() {

    if (
      document.getElementById(
        "yearBranch"
      )
    ) {

      return;

    }


    const field =
      document.createElement(
        "div"
      );


    field.className =
      "test-field";


    field.innerHTML = `
      <label for="yearBranch">
        Chi năm
      </label>

      <select id="yearBranch">

        ${B
          .map(
            branch => `
              <option
                value="${branch}"
                ${
                  branch === "Ngọ"
                    ? "selected"
                    : ""
                }
              >
                ${branch}
              </option>
            `
          )
          .join("")}

      </select>
    `;


    const stemField =
      document
        .getElementById(
          "yearStem"
        )
        ?.closest(
          ".test-field, .demo-control"
        );


    if (
      stemField?.parentElement
    ) {

      stemField.insertAdjacentElement(
        "afterend",
        field
      );

    }

    else {

      document
        .querySelector(
          ".birth-test"
        )
        ?.appendChild(
          field
        );

    }

  }


  /* =====================================================
     26. TUẦN / TRIỆT
  ===================================================== */

  const TRIET_TABLE = {

    Giáp: ["Thân", "Dậu"],
    Kỷ: ["Thân", "Dậu"],

    Ất: ["Ngọ", "Mùi"],
    Canh: ["Ngọ", "Mùi"],

    Bính: ["Thìn", "Tỵ"],
    Tân: ["Thìn", "Tỵ"],

    Đinh: ["Dần", "Mão"],
    Nhâm: ["Dần", "Mão"],

    Mậu: ["Tý", "Sửu"],
    Quý: ["Tý", "Sửu"]

  };


  function getTuanPair(
    yearStem,
    yearBranch
  ) {

    const stemIndex =
      STEMS.indexOf(
        yearStem
      );


    const branchIndex =
      B.indexOf(
        yearBranch
      );


    if (
      stemIndex < 0 ||
      branchIndex < 0
    ) {

      return [];

    }


    const start =
      mod12(
        branchIndex -
        stemIndex
      );


    return [
      B[
        mod12(
          start - 2
        )
      ],

      B[
        mod12(
          start - 1
        )
      ]
    ];

  }


  function getTrietPair(
    yearStem
  ) {

    return (
      TRIET_TABLE[
        yearStem
      ]
      || []
    );

  }


  /* =====================================================
     27. CSS TUẦN / TRIỆT
  ===================================================== */

  function ensureTuanTrietStyle() {

    if (
      document.getElementById(
        "tuan-triet-style"
      )
    ) {

      return;

    }


    const style =
      document.createElement(
        "style"
      );


    style.id =
      "tuan-triet-style";


    style.textContent = `

      .chart {
        position: relative;
      }

      .tuan-triet-marker {
        position: absolute;
        z-index: 20;

        min-width: 58px;
        height: 17px;

        padding: 1px 7px;

        /* Neo % + dịch tâm — scale đúng khi in / resize */
        transform:
          translate(-50%, -50%);

        display: flex;

        align-items: center;
        justify-content: center;

        border-radius: 1px;

        font-family:
          "Be Vietnam Pro",
          "Segoe UI",
          sans-serif;

        font-size: 10px;
        font-weight: 700;
        line-height: 1;

        letter-spacing: .3px;

        color: #fff;

        pointer-events: none;
        white-space: nowrap;

        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      .tuan-triet-marker.is-vertical,
      .tuan-triet-marker.is-horizontal {
        transform:
          translate(-50%, -50%);
      }

      .tuan-triet-marker.tuan {
        background: #555;
        border: 1px solid #333;
      }

      .tuan-triet-marker.triet {
        background: #111;
        border: 1px solid #000;
      }

      @media print {
        .tuan-triet-marker {
          min-width: 44px;
          height: 14px;
          padding: 1px 5px;
          font-size: 8px;
        }
      }

      .palace.tt-upper .palace-footer {
        bottom: 17px !important;
      }

      .palace.tt-lower {
        padding-top: 16px !important;
      }

      .palace.tt-left .stars94-split {
        padding-right: 30px !important;
      }

      .palace.tt-right .stars94-split {
        padding-left: 30px !important;
      }

      @media (max-width: 820px) and (not print) {

        .tuan-triet-marker {
          min-width: 26px !important;
          height: 10px !important;
          padding: 0 3px !important;
          font-size: 5px !important;
          letter-spacing: 0 !important;
        }

        .palace.tt-upper .palace-footer {
          bottom: var(--tt-gap-upper, 3.5px) !important;
        }

        .palace.tt-lower {
          padding-top: var(--tt-gap-lower, 3.5px) !important;
        }

        .palace.tt-left .stars94-split {
          padding-right: 6px !important;
        }

        .palace.tt-right .stars94-split {
          padding-left: 6px !important;
        }

      }

    `;


    document.head.appendChild(
      style
    );

  }


  function clearTuanTriet() {

    document
      .querySelectorAll(
        ".tuan-triet-marker"
      )
      .forEach(
        element =>
          element.remove()
      );


    document
      .querySelectorAll(
        ".palace"
      )
      .forEach(
        palace => {

          palace.classList.remove(
            "tt-upper",
            "tt-lower",
            "tt-left",
            "tt-right"
          );

        }
      );

  }


  function getPalace(
    branch
  ) {

    return document.querySelector(
      `.palace[data-branch="${branch}"]`
    );

  }


  function markPairSpacing(
    pair
  ) {

    if (
      pair?.length !== 2
    ) {

      return;

    }


    const a =
      getPalace(
        pair[0]
      );


    const b =
      getPalace(
        pair[1]
      );


    if (!a || !b) {
      return;
    }


    const ra =
      a.getBoundingClientRect();


    const rb =
      b.getBoundingClientRect();


    const ax =
      ra.left +
      ra.width / 2;


    const ay =
      ra.top +
      ra.height / 2;


    const bx =
      rb.left +
      rb.width / 2;


    const by =
      rb.top +
      rb.height / 2;


    if (
      Math.abs(ax - bx) <
      Math.abs(ay - by)
    ) {

      const upper =
        ay < by
          ? a
          : b;


      const lower =
        ay < by
          ? b
          : a;


      upper.classList.add(
        "tt-upper"
      );


      lower.classList.add(
        "tt-lower"
      );

    }

    else {

      const left =
        ax < bx
          ? a
          : b;


      const right =
        ax < bx
          ? b
          : a;


      left.classList.add(
        "tt-left"
      );


      right.classList.add(
        "tt-right"
      );

    }

  }


  function createVoidMarker(
    label,
    pair,
    type
  ) {

    if (
      pair?.length !== 2
    ) {

      return null;

    }


    const chart =
      document.querySelector(
        ".chart"
      );


    const a =
      getPalace(
        pair[0]
      );


    const b =
      getPalace(
        pair[1]
      );


    if (
      !chart ||
      !a ||
      !b
    ) {

      return null;

    }


    const chartRect =
      chart.getBoundingClientRect();


    const ra =
      a.getBoundingClientRect();


    const rb =
      b.getBoundingClientRect();


    const ax =
      ra.left +
      ra.width / 2;


    const ay =
      ra.top +
      ra.height / 2;


    const bx =
      rb.left +
      rb.width / 2;


    const by =
      rb.top +
      rb.height / 2;


    const vertical =
      Math.abs(ax - bx) <
      Math.abs(ay - by);


    let x;
    let y;


    if (vertical) {

      x =
        (ax + bx) / 2;


      /*
         Lấy đúng mép chung của 2 cung.
         (bottom cung trên + top cung dưới) / 2
      */

      const seamY =
        ay < by

          ? (
              ra.bottom +
              rb.top
            ) / 2

          : (
              rb.bottom +
              ra.top
            ) / 2;


      y = seamY;

    }

    else {

      y =
        (ay + by) / 2;


      x =
        ax < bx

          ? (
              ra.right +
              rb.left
            ) / 2

          : (
              rb.right +
              ra.left
            ) / 2;

    }


    const marker =
      document.createElement(
        "div"
      );


    marker.className =
      `tuan-triet-marker ${type} ${
        vertical
          ? "is-vertical"
          : "is-horizontal"
      }`;


    marker.textContent =
      label;


    marker.dataset.pair =
      pair.join("-");


    marker.dataset.orient =
      vertical
        ? "vertical"
        : "horizontal";


    chart.appendChild(
      marker
    );


    markPairSpacing(
      pair
    );


    /*
       Neo theo offset trong .chart (position:relative),
       tránh lệch khi chart bị căn giữa trong chart-column.
    */

    const anchor =
      positionMarkerOnSeam(
        marker,
        chart,
        a,
        b,
        vertical
      );


    if (!anchor) {

      anchorMarkerPercent(
        marker,
        chartRect,
        x,
        y
      );

    }


    return marker;

  }


  /*
     Neo theo % bề rộng/cao .chart để khi @media print
     resize lá số, TUẦN/TRIỆT vẫn đúng đường biên
     (tránh đè chữ như Q.Sửu).
  */
  function anchorMarkerPercent(
    marker,
    chartRect,
    pageX,
    pageY,
    transform
  ) {

    if (
      !marker ||
      !chartRect ||
      !chartRect.width ||
      !chartRect.height
    ) {

      return false;

    }


    const leftPct =
      (
        (pageX - chartRect.left) /
        chartRect.width
      ) * 100;


    const topPct =
      (
        (pageY - chartRect.top) /
        chartRect.height
      ) * 100;


    marker.style.left =
      `${leftPct}%`;


    marker.style.top =
      `${topPct}%`;


    marker.style.transform =
      transform ||
      "translate(-50%, -50%)";


    marker.dataset.leftPct =
      String(leftPct);


    marker.dataset.topPct =
      String(topPct);


    return true;

  }


  function positionMarkerOnSeam(
    marker,
    chart,
    a,
    b,
    vertical
  ) {

    if (
      !marker ||
      !chart ||
      !a ||
      !b
    ) {

      return false;

    }


    const chartRect =
      chart.getBoundingClientRect();


    const ra =
      a.getBoundingClientRect();


    const rb =
      b.getBoundingClientRect();


    const ax =
      ra.left +
      ra.width / 2;


    const ay =
      ra.top +
      ra.height / 2;


    const bx =
      rb.left +
      rb.width / 2;


    const by =
      rb.top +
      rb.height / 2;


    if (vertical) {

      const seamY =
        ay < by

          ? (
              ra.bottom +
              rb.top
            ) / 2

          : (
              rb.bottom +
              ra.top
            ) / 2;


      /*
         Giống tuvi.vn: badge nằm chính giữa
         đường ngăn hai ô (nửa trên / nửa dưới).
      */

      return anchorMarkerPercent(
        marker,
        chartRect,
        (ax + bx) / 2,
        seamY
      );

    }


    const seamX =
      ax < bx

        ? (
            ra.right +
            rb.left
          ) / 2

        : (
            rb.right +
            ra.left
          ) / 2;


    return anchorMarkerPercent(
      marker,
      chartRect,
      seamX,
      (ay + by) / 2
    );

  }


  function renderTuanTriet() {

    clearTuanTriet();


    const yearStem =
      getValue(
        "yearStem"
      );


    const yearBranch =
      getValue(
        "yearBranch"
      );


    if (
      !yearStem ||
      !yearBranch
    ) {

      return;

    }


    const tuanPair =
      getTuanPair(
        yearStem,
        yearBranch
      );


    const trietPair =
      getTrietPair(
        yearStem
      );


    const tuan =
      createVoidMarker(
        "TUẦN",
        tuanPair,
        "tuan"
      );


    const triet =
      createVoidMarker(
        "TRIỆT",
        trietPair,
        "triet"
      );


    if (
      tuan &&
      triet &&
      tuan.dataset.pair ===
      triet.dataset.pair
    ) {

      const h =
        tuan.offsetHeight
        || 17;


      const gap =
        Math.round(h * 0.55);


      /*
         Cùng cặp: xếp TUẦN trên, TRIỆT dưới
         quanh đường biên (vẫn giữ neo %).
      */

      tuan.style.transform =
        `translate(-50%, calc(-50% - ${gap}px))`;


      triet.style.transform =
        `translate(-50%, calc(-50% + ${gap}px))`;

    }


    window.tuanTrietState = {
      tuan:
        [...tuanPair],

      triet:
        [...trietPair]
    };

  }


  /* =====================================================
     28. RECALC
  ===================================================== */

  let refreshTimer = null;


  function recalc() {

    clearTimeout(
      refreshTimer
    );


    refreshTimer =
      setTimeout(
        recalcNow,
        30
      );

  }


  function recalcNow() {

    try {

      const state =
        calculateAllStars();


      window.tuvi94 =
        state;


      renderStars(
        state
      );


      renderTuanTriet();


      const report =
        validate(
          state
        );


      window.tuvi94Validation =
        report;


      if (!report.ok) {

        console.warn(
          "[Phụ tinh] Kiểm tra dữ liệu:",
          report
        );

      }

      else {

        console.info(
          `[Phụ tinh] OK: 94/94 + ${EXTRA_CATALOG.join(", ")}.`
        );

      }


      document.dispatchEvent(
        new CustomEvent(
          "tuvi94:updated",
          {
            detail:
              state
          }
        )
      );

    }

    catch (error) {

      console.error(
        "[Phụ tinh] Lỗi:",
        error
      );

    }

  }


  /* =====================================================
     29. REFRESH APPEARANCE
  ===================================================== */

  function refreshAppearance() {

    const state =
      window.tuvi94;


    if (!state) {
      return;
    }


    B.forEach(
      branch => {

        state
          .byBranch[
            branch
          ]
          ?.forEach(
            star => {

              if (
                star.group ===
                "Vòng Tràng Sinh"
              ) {

                return;

              }


              const meta =
                STAR_META[
                  star.name
                ] || {};


              star.element =
                meta.element || "";


              star.nature =
                meta.nature || "mixed";


              star.side =
                meta.side || "left";


              star.status =
                getStarStatus(
                  star.name,
                  branch
                );

            }
          );

      }
    );


    renderStars(
      state
    );


    document.dispatchEvent(
      new CustomEvent(
        "tuvi94:updated",
        {
          detail:
            state
        }
      )
    );

  }


  /* =====================================================
     30. EVENTS
  ===================================================== */

  function bindEvents() {

    const ids =
      new Set([
        "yearStem",
        "yearBranch",
        "lunarMonth",
        "lunarDay",
        "birthHour",
        "gender",
        "menhBranch"
      ]);


    document.addEventListener(
      "change",
      event => {

        if (
          ids.has(
            event.target?.id
          )
        ) {

          recalc();

        }

      }
    );


    document.addEventListener(
      "tuvi:birth-updated",
      recalc
    );


    let resizeTimer = null;


    window.addEventListener(
      "resize",
      () => {

        clearTimeout(
          resizeTimer
        );


        resizeTimer =
          setTimeout(
            renderTuanTriet,
            50
          );

      }
    );


    /*
       Sau khi hiện trang lá số / đổi layout,
       neo lại TUẦN TRIỆT khi chart đã có kích thước thật.
    */

    document.addEventListener(
      "tuvi:chart-shown",
      () => {

        requestAnimationFrame(
          () => {

            renderTuanTriet();


            setTimeout(
              renderTuanTriet,
              120
            );

          }
        );

      }
    );

  }


  /* =====================================================
     31. ĐẢM BẢO CONTROL
  ===================================================== */

  function ensureControls() {

    createYearBranchInput();


    if (
      !document.getElementById(
        "gender"
      )
    ) {

      if (
        typeof createGenderInput ===
        "function"
      ) {

        createGenderInput();

      }

    }

  }


  /* =====================================================
     32. INIT
  ===================================================== */

  function init() {

    ensureControls();

    ensureTuanTrietStyle();

    bindEvents();

    recalcNow();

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
     33. API
  ===================================================== */

  window.Star94Engine = {

    catalog:
      [...CATALOG],

    extraCatalog:
      [...EXTRA_CATALOG],

    recalc,

    validate,

    calculate:
      calculateAllStars,

    getResult:
      () =>
        window.tuvi94
        || null,

    getPlacement:
      name =>
        window
          .tuvi94
          ?.placement
          ?.[name]
        || ""

  };


  window.Star94Appearance = {

    colors:
      COLORS,

    meta:
      STAR_META,

    statusRules:
      STATUS_RULES,

    getStatus:
      getStarStatus,

    refresh:
      refreshAppearance

  };


  window.TuanTrietEngine = {

    getTuanPair,

    getTrietPair,

    refresh:
      renderTuanTriet,

    getState:
      () =>
        window.tuanTrietState
        || null

  };


  window.NatalExtraEngine = {

    refresh:
      recalc,

    syncTuHoa:
      recalc,

    syncVanTinh:
      recalc

  };

})();