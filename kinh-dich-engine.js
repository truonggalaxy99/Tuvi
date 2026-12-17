/* =========================================================
   Kinh Dịch Engine — hệ Kinh Phòng (京房)
   Gieo 3 đồng · King Wen · Hỗ/Biến · Bát cung Thế–Ứng · Nạp Giáp · Lục Thân/Thú
   Can Chi ngày theo JD (cùng hệ Hồ Ngọc Đức: (jd+9)%10, (jd+1)%12)
========================================================= */
(function () {
  "use strict";

  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const LUC_THU = ["Thanh Long", "Chu Tước", "Câu Trần", "Đằng Xà", "Bạch Hổ", "Huyền Vũ"];

  const HEX_NAME = [
    null,
    "Thuần Càn", "Thuần Khôn", "Thủy Lôi Truân", "Sơn Thủy Mông", "Thủy Thiên Nhu", "Thiên Thủy Tụng",
    "Địa Thủy Sư", "Thủy Địa Tỷ", "Phong Thiên Tiểu Súc", "Thiên Trạch Lý", "Địa Thiên Thái", "Thiên Địa Bĩ",
    "Thiên Hỏa Đồng Nhân", "Hỏa Thiên Đại Hữu", "Địa Sơn Khiêm", "Lôi Địa Dự", "Trạch Lôi Tùy", "Sơn Phong Cổ",
    "Địa Trạch Lâm", "Phong Địa Quan", "Hỏa Lôi Phệ Hạp", "Sơn Hỏa Bí", "Sơn Địa Bác", "Địa Lôi Phục",
    "Thiên Lôi Vô Vọng", "Sơn Thiên Đại Súc", "Sơn Lôi Di", "Trạch Phong Đại Quá", "Thuần Khảm", "Thuần Ly",
    "Trạch Sơn Hàm", "Lôi Phong Hằng", "Thiên Sơn Độn", "Lôi Thiên Đại Tráng", "Hỏa Địa Tấn", "Địa Hỏa Minh Di",
    "Phong Hỏa Gia Nhân", "Hỏa Trạch Khuê", "Thủy Sơn Kiển", "Lôi Thủy Giải", "Sơn Trạch Tổn", "Phong Lôi Ích",
    "Trạch Thiên Quyết", "Thiên Phong Cấu", "Trạch Địa Tụy", "Địa Phong Thăng", "Trạch Thủy Khốn", "Thủy Phong Tỉnh",
    "Trạch Hỏa Cách", "Hỏa Phong Đỉnh", "Lôi Sơn Chấn", "Sơn Lôi Cấn", "Phong Sơn Tiệm", "Lôi Trạch Quy Muội",
    "Lôi Hỏa Phong", "Hỏa Sơn Lữ", "Thuần Tốn", "Thuần Đoài", "Phong Thủy Hoán", "Thủy Trạch Tiết",
    "Phong Trạch Trung Phu", "Lôi Sơn Tiểu Quá", "Thủy Hỏa Ký Tế", "Hỏa Thủy Vị Tế"
  ];

  /* Hào dưới→trên (index 0 = sơ hào), 1 dương 0 âm */
  const LINES_TO_KW = {
    "111111": 1, "000000": 2, "100010": 3, "010001": 4, "111010": 5, "010111": 6,
    "010000": 7, "000010": 8, "111011": 9, "110111": 10, "000111": 11, "111000": 12,
    "111101": 13, "101111": 14, "000100": 15, "001000": 16, "011001": 17, "100110": 18,
    "000011": 19, "110000": 20, "101001": 21, "100101": 22, "100000": 23, "000001": 24,
    "111001": 25, "100111": 26, "100001": 27, "011110": 28, "010010": 29, "101101": 30,
    "001110": 31, "011100": 32, "001111": 33, "111100": 34, "000101": 35, "101000": 36,
    "101011": 37, "110101": 38, "001010": 39, "010100": 40, "110001": 41, "100011": 42,
    "111110": 43, "011111": 44, "000110": 45, "011000": 46, "010110": 47, "011010": 48,
    "101110": 49, "011101": 50, "100100": 51, "001001": 52, "001011": 53, "110100": 54,
    "101100": 55, "001101": 56, "011011": 57, "110110": 58, "010011": 59, "110010": 60,
    "110011": 61, "001100": 62, "010101": 63, "101010": 64
  };

  const TRIGRAM = {
    "111": { name: "Càn", wx: "Kim" },
    "000": { name: "Khôn", wx: "Thổ" },
    "100": { name: "Chấn", wx: "Mộc" },
    "011": { name: "Tốn", wx: "Mộc" },
    "010": { name: "Khảm", wx: "Thủy" },
    "101": { name: "Ly", wx: "Hỏa" },
    "001": { name: "Cấn", wx: "Thổ" },
    "110": { name: "Đoài", wx: "Kim" }
  };

  /*
    Bát cung Kinh Phòng: mỗi cung 8 quẻ
    [bản, nhất, nhị, tam, tứ, ngũ, du hồn, quy hồn]
    Thế: 6,1,2,3,4,5,4,3
  */
  const PALACE_SEQ = {
    Càn: [1, 44, 33, 12, 20, 23, 35, 14],
    Khôn: [2, 24, 19, 11, 34, 43, 5, 8],
    Chấn: [51, 16, 40, 32, 46, 48, 28, 17],
    Tốn: [57, 9, 37, 42, 25, 21, 27, 18],
    Khảm: [29, 60, 3, 63, 49, 55, 36, 7],
    Ly: [30, 56, 50, 64, 4, 59, 6, 13],
    Cấn: [52, 22, 26, 41, 38, 10, 61, 53],
    Đoài: [58, 47, 45, 31, 39, 15, 62, 54]
  };

  const PALACE_WX = {
    Càn: "Kim",
    Đoài: "Kim",
    Ly: "Hỏa",
    Chấn: "Mộc",
    Tốn: "Mộc",
    Khảm: "Thủy",
    Cấn: "Thổ",
    Khôn: "Thổ"
  };

  const SHI_BY_GEN = [6, 1, 2, 3, 4, 5, 4, 3];
  const GEN_LABEL = [
    "Bản cung",
    "Nhất thế",
    "Nhị thế",
    "Tam thế",
    "Tứ thế",
    "Ngũ thế",
    "Du hồn",
    "Quy hồn"
  ];

  /* Nạp Giáp đủ Can+Chi+hành — nội (hào 1–3) / ngoại (hào 4–6) */
  const NA_JIA = {
    Càn: {
      noi: ["Giáp Tý Thủy", "Giáp Dần Mộc", "Giáp Thìn Thổ"],
      ngoai: ["Nhâm Ngọ Hỏa", "Nhâm Thân Kim", "Nhâm Tuất Thổ"]
    },
    Khôn: {
      noi: ["Ất Mùi Thổ", "Ất Tỵ Hỏa", "Ất Mão Mộc"],
      ngoai: ["Quý Sửu Thổ", "Quý Hợi Thủy", "Quý Dậu Kim"]
    },
    Chấn: {
      noi: ["Canh Tý Thủy", "Canh Dần Mộc", "Canh Thìn Thổ"],
      ngoai: ["Canh Ngọ Hỏa", "Canh Thân Kim", "Canh Tuất Thổ"]
    },
    Tốn: {
      noi: ["Tân Sửu Thổ", "Tân Hợi Thủy", "Tân Dậu Kim"],
      ngoai: ["Tân Mùi Thổ", "Tân Tỵ Hỏa", "Tân Mão Mộc"]
    },
    Khảm: {
      noi: ["Mậu Dần Mộc", "Mậu Thìn Thổ", "Mậu Ngọ Hỏa"],
      ngoai: ["Mậu Thân Kim", "Mậu Tuất Thổ", "Mậu Tý Thủy"]
    },
    Ly: {
      noi: ["Kỷ Mão Mộc", "Kỷ Sửu Thổ", "Kỷ Hợi Thủy"],
      ngoai: ["Kỷ Dậu Kim", "Kỷ Mùi Thổ", "Kỷ Tỵ Hỏa"]
    },
    Cấn: {
      noi: ["Bính Thìn Thổ", "Bính Ngọ Hỏa", "Bính Thân Kim"],
      ngoai: ["Bính Tuất Thổ", "Bính Tý Thủy", "Bính Dần Mộc"]
    },
    Đoài: {
      noi: ["Đinh Tỵ Hỏa", "Đinh Mão Mộc", "Đinh Sửu Thổ"],
      ngoai: ["Đinh Hợi Thủy", "Đinh Dậu Kim", "Đinh Mùi Thổ"]
    }
  };

  const KW_META = {};
  Object.keys(PALACE_SEQ).forEach((palace) => {
    PALACE_SEQ[palace].forEach((kw, gen) => {
      const shi = SHI_BY_GEN[gen];
      const ying = ((shi + 2) % 6) + 1;
      KW_META[kw] = {
        palace,
        palaceWx: PALACE_WX[palace],
        gen,
        genLabel: GEN_LABEL[gen],
        shi,
        ying
      };
    });
  });

  function int(n) {
    return Math.floor(n);
  }

  function jdFromDate(dd, mm, yy) {
    const a = int((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd =
      dd +
      int((153 * m + 2) / 5) +
      365 * y +
      int(y / 4) -
      int(y / 100) +
      int(y / 400) -
      32045;
    if (jd < 2299161) {
      jd =
        dd +
        int((153 * m + 2) / 5) +
        365 * y +
        int(y / 4) -
        32083;
    }
    return jd;
  }

  function dayCanChi(dd, mm, yy) {
    const jd = jdFromDate(dd, mm, yy);
    return {
      can: CAN[(jd + 9) % 10],
      chi: CHI[(jd + 1) % 12],
      jd
    };
  }

  /* Tiết khí gần đúng (độ dài năm) — dùng cho tháng kiến theo tiết */
  function solarTermMonth(dd, mm, yy) {
    const terms = [
      [1, 6, "Tiểu hàn"], [1, 20, "Đại hàn"],
      [2, 4, "Lập xuân"], [2, 19, "Vũ thủy"],
      [3, 6, "Kinh trập"], [3, 21, "Xuân phân"],
      [4, 5, "Thanh minh"], [4, 20, "Cốc vũ"],
      [5, 6, "Lập hạ"], [5, 21, "Tiểu mãn"],
      [6, 6, "Mang chủng"], [6, 21, "Hạ chí"],
      [7, 7, "Tiểu thử"], [7, 23, "Đại thử"],
      [8, 8, "Lập thu"], [8, 23, "Xử thử"],
      [9, 8, "Bạch lộ"], [9, 23, "Thu phân"],
      [10, 8, "Hàn lộ"], [10, 23, "Sương giáng"],
      [11, 7, "Lập đông"], [11, 22, "Tiểu tuyết"],
      [12, 7, "Đại tuyết"], [12, 22, "Đông chí"]
    ];
    const key = yy * 10000 + mm * 100 + dd;
    let cur = terms[terms.length - 1];
    for (let i = 0; i < terms.length; i++) {
      const [m, d, name] = terms[i];
      const tkey = yy * 10000 + m * 100 + d;
      if (key >= tkey) cur = terms[i];
    }
    /* Tháng kiến: Lập xuân≈Dần … — map tiết đầu tháng âm kiến */
    const jieToBranch = {
      "Lập xuân": 2, "Kinh trập": 3, "Thanh minh": 4, "Lập hạ": 5,
      "Mang chủng": 6, "Tiểu thử": 7, "Lập thu": 8, "Bạch lộ": 9,
      "Hàn lộ": 10, "Lập đông": 11, "Đại tuyết": 0, "Tiểu hàn": 1,
      "Đại hàn": 1, "Vũ thủy": 2, "Xuân phân": 3, "Cốc vũ": 4,
      "Tiểu mãn": 5, "Hạ chí": 6, "Đại thử": 7, "Xử thử": 8,
      "Thu phân": 9, "Sương giáng": 10, "Tiểu tuyết": 11, "Đông chí": 0
    };
    const chiIdx = jieToBranch[cur[2]] ?? (mm % 12);
    return {
      term: cur[2],
      monthChi: CHI[chiIdx],
      monthChiIdx: chiIdx
    };
  }

  function hashSeed(text) {
    let h = 2166136261;
    const s = String(text || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeRng(seed) {
    let s = seed >>> 0;
    return function next() {
      /* xorshift32 — phân bố đều hơn LCG đơn */
      s ^= s << 13;
      s ^= s >>> 17;
      s ^= s << 5;
      return (s >>> 0) / 4294967296;
    };
  }

  function throwCoins(rng) {
    let sum = 0;
    for (let i = 0; i < 3; i++) {
      sum += rng() < 0.5 ? 2 : 3;
    }
    return sum;
  }

  function linesKey(lines) {
    return lines.join("");
  }

  function kwFromLines(lines) {
    return LINES_TO_KW[linesKey(lines)] || 1;
  }

  function trigramOf(lines, start) {
    const key = `${lines[start]}${lines[start + 1]}${lines[start + 2]}`;
    return TRIGRAM[key] || TRIGRAM["111"];
  }

  function mutualLines(lines) {
    return [lines[1], lines[2], lines[3], lines[2], lines[3], lines[4]];
  }

  function wxOfLabel(label) {
    if (label.includes("Kim")) return "Kim";
    if (label.includes("Mộc")) return "Mộc";
    if (label.includes("Thủy")) return "Thủy";
    if (label.includes("Hỏa")) return "Hỏa";
    return "Thổ";
  }

  function lucThan(palaceWx, lineWx) {
    if (palaceWx === lineWx) return "Huynh Đệ";
    const sinh = { Mộc: "Hỏa", Hỏa: "Thổ", Thổ: "Kim", Kim: "Thủy", Thủy: "Mộc" };
    const khac = { Mộc: "Thổ", Thổ: "Thủy", Thủy: "Hỏa", Hỏa: "Kim", Kim: "Mộc" };
    if (sinh[palaceWx] === lineWx) return "Tử Tôn";
    if (sinh[lineWx] === palaceWx) return "Phụ Mẫu";
    if (khac[palaceWx] === lineWx) return "Thê Tài";
    if (khac[lineWx] === palaceWx) return "Quan Quỷ";
    return "Huynh Đệ";
  }

  function lucThuStart(can) {
    const map = {
      Giáp: 0, Ất: 0, Bính: 1, Đinh: 1,
      Mậu: 2, Kỷ: 3, Canh: 4, Tân: 4,
      Nhâm: 5, Quý: 5
    };
    return map[can] || 0;
  }

  function castCoins(seedText) {
    const rng = makeRng(hashSeed(seedText || String(Date.now())));
    const lines = [];
    const changing = [];
    const coins = [];
    for (let i = 0; i < 6; i++) {
      const v = throwCoins(rng);
      coins.push(v);
      lines.push(v === 7 || v === 9 ? 1 : 0);
      changing.push(v === 6 || v === 9);
    }
    const changed = lines.map((b, i) => (changing[i] ? (b ? 0 : 1) : b));
    return {
      lines,
      changing,
      changed,
      coins,
      kw: kwFromLines(lines),
      kwChanged: kwFromLines(changed),
      kwMutual: kwFromLines(mutualLines(lines)),
      hasChange: changing.some(Boolean)
    };
  }

  function buildRows(lines, changing, kw, day) {
    const meta = KW_META[kw] || {
      palace: trigramOf(lines, 0).name,
      palaceWx: trigramOf(lines, 0).wx,
      shi: 6,
      ying: 3,
      genLabel: "—"
    };
    const lower = trigramOf(lines, 0);
    const upper = trigramOf(lines, 3);
    const naL = NA_JIA[lower.name]?.noi || NA_JIA.Càn.noi;
    const naU = NA_JIA[upper.name]?.ngoai || NA_JIA.Càn.ngoai;
    const thu0 = lucThuStart(day.can);
    const rows = [];

    for (let i = 0; i < 6; i++) {
      const pos = i + 1;
      const na = i < 3 ? naL[i] : naU[i - 3];
      const wx = wxOfLabel(na);
      let tu = "";
      if (pos === meta.shi) tu = "Thế";
      else if (pos === meta.ying) tu = "Ứng";
      rows.push({
        pos,
        yang: !!lines[i],
        move: !!(changing && changing[i]),
        tu,
        lucThan: lucThan(meta.palaceWx, wx),
        na,
        wx,
        lucThu: LUC_THU[(thu0 + i) % 6]
      });
    }

    return {
      rows,
      meta,
      lower,
      upper,
      name: HEX_NAME[kw] || `Quẻ ${kw}`,
      kw
    };
  }

  function analyzeCast(metaForm, cast) {
    const day = dayCanChi(metaForm.day, metaForm.month, metaForm.year);
    const term = metaForm.tietKhi
      ? solarTermMonth(metaForm.day, metaForm.month, metaForm.year)
      : null;

    const primary = buildRows(cast.lines, cast.changing, cast.kw, day);
    const changed = buildRows(cast.changed, null, cast.kwChanged, day);
    const mutual = buildRows(mutualLines(cast.lines), null, cast.kwMutual, day);

    return {
      form: metaForm,
      cast,
      day,
      term,
      primary,
      changed,
      mutual,
      method: metaForm.tietKhi ? "Gieo 3 đồng · tháng theo tiết khí" : "Gieo 3 đồng (Kinh Phòng)"
    };
  }

  function castFromForm(metaForm) {
    const seed = [
      metaForm.question,
      metaForm.year,
      metaForm.month,
      metaForm.day,
      metaForm.hour,
      metaForm.minute,
      metaForm.tietKhi ? "tiet-khi" : "thuong",
      "kinh-phong-v1"
    ].join("|");
    const cast = castCoins(seed);
    return analyzeCast(metaForm, cast);
  }

  window.KinhDichEngine = {
    CAN,
    CHI,
    HEX_NAME,
    LINES_TO_KW,
    KW_META,
    PALACE_SEQ,
    castCoins,
    castFromForm,
    analyzeCast,
    kwFromLines,
    mutualLines,
    dayCanChi,
    solarTermMonth,
    jdFromDate,
    lucThan,
    buildRows
  };
})();
