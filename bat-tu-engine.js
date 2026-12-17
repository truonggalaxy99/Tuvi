/* Bát tự · Tứ trụ — lập lá (Can Chi · Nạp âm · Thập thần · Đại vận)
   Tham chiếu mẫu Thiệu Vĩ Hoa; tháng trụ theo tiết khí (Lập xuân = Dần). */
(function () {
  "use strict";

  const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const BRANCHES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4]; /* Mộc Hỏa Thổ Kim Thủy */
  const EL_NAME = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  const EL_CLASS = ["moc", "hoa", "tho", "kim", "thuy"];

  const HIDDEN = [
    [9],
    [5, 9, 7],
    [0, 2, 4],
    [1],
    [4, 1, 9],
    [2, 6, 4],
    [3, 5],
    [5, 3, 1],
    [6, 8, 4],
    [7],
    [4, 7, 3],
    [8, 0]
  ];

  /* Nạp âm theo thứ tự Giáp Tý … (60) */
  const NAP_AM = [
    "Hải Trung Kim", "Hải Trung Kim", "Lư Trung Hỏa", "Lư Trung Hỏa",
    "Đại Lâm Mộc", "Đại Lâm Mộc", "Lộ Bàng Thổ", "Lộ Bàng Thổ",
    "Kiếm Phong Kim", "Kiếm Phong Kim", "Sơn Đầu Hỏa", "Sơn Đầu Hỏa",
    "Giản Hạ Thủy", "Giản Hạ Thủy", "Thành Đầu Thổ", "Thành Đầu Thổ",
    "Bạch Lạp Kim", "Bạch Lạp Kim", "Dương Liễu Mộc", "Dương Liễu Mộc",
    "Tuyền Trung Thủy", "Tuyền Trung Thủy", "Ốc Thượng Thổ", "Ốc Thượng Thổ",
    "Tích Lịch Hỏa", "Tích Lịch Hỏa", "Tùng Bách Mộc", "Tùng Bách Mộc",
    "Trường Lưu Thủy", "Trường Lưu Thủy", "Sa Trung Kim", "Sa Trung Kim",
    "Sơn Hạ Hỏa", "Sơn Hạ Hỏa", "Bình Địa Mộc", "Bình Địa Mộc",
    "Bích Thượng Thổ", "Bích Thượng Thổ", "Kim Bạc Kim", "Kim Bạc Kim",
    "Phúc Đăng Hỏa", "Phúc Đăng Hỏa", "Thiên Hà Thủy", "Thiên Hà Thủy",
    "Đại Trạch Thổ", "Đại Trạch Thổ", "Thoa Xuyến Kim", "Thoa Xuyến Kim",
    "Tang Đố Mộc", "Tang Đố Mộc", "Đại Khê Thủy", "Đại Khê Thủy",
    "Sa Trung Thổ", "Sa Trung Thổ", "Thiên Thượng Hỏa", "Thiên Thượng Hỏa",
    "Thạch Lựu Mộc", "Thạch Lựu Mộc", "Đại Hải Thủy", "Đại Hải Thủy"
  ];

  const SHI_SHEN = {
    bi: { name: "Tỷ Kiên", tip: "Bạn bè · đồng辈 · giúp sức" },
    kiep: { name: "Kiếp Tài", tip: "Tranh đoạt · cạnh tranh · đồng loại" },
    thuc: { name: "Thực Thần", tip: "Tài hoa · biểu đạt · hưởng thụ" },
    thuong: { name: "Thương Quan", tip: "Phá cách · tài hoa mạnh · chống đối" },
    thienTai: { name: "Thiên Tài", tip: "Thiên lộc · đầu tư · tài bất chính" },
    chinhTai: { name: "Chính Tài", tip: "Lộc chính · nghề ổn · trách nhiệm" },
    thienQuan: { name: "Thiên Quan", tip: "Thất sát · áp lực · quyền uy mạnh" },
    chinhQuan: { name: "Chính Quan", tip: "Công danh · kỷ luật · trách nhiệm" },
    thienAn: { name: "Thiên Ấn", tip: "Thiên ấn · học lóm · quý nhân bất ngờ" },
    chinhAn: { name: "Chính Ấn", tip: "Học vấn · che chở · mẹ hiền" },
    nhat: { name: "★ Nhật Chủ", tip: "Bản thân · trung tâm lá số" }
  };

  const TRUONG_SINH = [
    "Trường Sinh", "Mộc Dục", "Quan Đới", "Lâm Quan",
    "Đế Vượng", "Suy", "Bệnh", "Tử",
    "Mộ", "Tuyệt", "Thai", "Dưỡng"
  ];

  /* Dương can Trường Sinh tại chi (index) */
  const YANG_CS = { 0: 11, 2: 2, 4: 2, 6: 5, 8: 8 };
  /* Âm can Trường Sinh tại chi */
  const YIN_CS = { 1: 6, 3: 9, 5: 9, 7: 0, 9: 3 };

  function mod(n, d) {
    return ((n % d) + d) % d;
  }

  function int(n) {
    return Math.floor(n);
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function jdFromDate(dd, mm, yy) {
    if (window.KinhDichEngine?.jdFromDate) {
      return window.KinhDichEngine.jdFromDate(dd, mm, yy);
    }
    const a = int((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd =
      dd + int((153 * m + 2) / 5) + 365 * y + int(y / 4) - int(y / 100) + int(y / 400) - 32045;
    if (jd < 2299161) {
      jd = dd + int((153 * m + 2) / 5) + 365 * y + int(y / 4) - 32083;
    }
    return jd;
  }

  function stemIdx(name) {
    return STEMS.indexOf(name);
  }

  function branchIdx(name) {
    return BRANCHES.indexOf(name);
  }

  function isYangStem(si) {
    return si % 2 === 0;
  }

  function jiaziIndex(si, bi) {
    for (let i = 0; i < 60; i++) {
      if (i % 10 === si && i % 12 === bi) return i;
    }
    return 0;
  }

  function pairOf(si, bi) {
    return {
      stem: STEMS[si],
      branch: BRANCHES[bi],
      stemIdx: si,
      branchIdx: bi,
      text: `${STEMS[si]} ${BRANCHES[bi]}`,
      el: STEM_EL[si],
      elName: EL_NAME[STEM_EL[si]],
      elClass: EL_CLASS[STEM_EL[si]],
      yang: isYangStem(si)
    };
  }

  function napAmOf(si, bi) {
    return NAP_AM[jiaziIndex(si, bi)] || "—";
  }

  function napAmElement(name) {
    if (/Mộc/.test(name)) return 0;
    if (/Hỏa/.test(name)) return 1;
    if (/Thổ/.test(name)) return 2;
    if (/Kim/.test(name)) return 3;
    if (/Thủy/.test(name)) return 4;
    return 2;
  }

  /* Tháng kiến theo tiết khí — Dần = sau Lập xuân */
  function monthPillarByJie(dd, mm, yy, yearStemIdx) {
    const term =
      window.KinhDichEngine?.solarTermMonth?.(dd, mm, yy) ||
      approxTerm(dd, mm, yy);
    const bi = term.monthChiIdx;
    /* Đinh/Nhâm năm → tháng Dần can Nhâm; tháng index từ Dần=0 */
    const monthOrd = mod(bi - 2, 12); /* Dần=0 … Sửu=11 */
    const yinHeads = [2, 4, 6, 8, 0]; /* Giáp→Bính … Mậu→Giáp for Dần */
    const head = yinHeads[yearStemIdx % 5];
    const si = mod(head + monthOrd, 10);
    return { ...pairOf(si, bi), term: term.term };
  }

  function approxTerm(dd, mm, yy) {
    const terms = [
      [1, 6, "Tiểu hàn", 1], [1, 20, "Đại hàn", 1],
      [2, 4, "Lập xuân", 2], [2, 19, "Vũ thủy", 2],
      [3, 6, "Kinh trập", 3], [3, 21, "Xuân phân", 3],
      [4, 5, "Thanh minh", 4], [4, 20, "Cốc vũ", 4],
      [5, 6, "Lập hạ", 5], [5, 21, "Tiểu mãn", 5],
      [6, 6, "Mang chủng", 6], [6, 21, "Hạ chí", 6],
      [7, 7, "Tiểu thử", 7], [7, 23, "Đại thử", 7],
      [8, 8, "Lập thu", 8], [8, 23, "Xử thử", 8],
      [9, 8, "Bạch lộ", 9], [9, 23, "Thu phân", 9],
      [10, 8, "Hàn lộ", 10], [10, 23, "Sương giáng", 10],
      [11, 7, "Lập đông", 11], [11, 22, "Tiểu tuyết", 11],
      [12, 7, "Đại tuyết", 0], [12, 22, "Đông chí", 0]
    ];
    const key = yy * 10000 + mm * 100 + dd;
    let cur = terms[terms.length - 1];
    for (let i = 0; i < terms.length; i++) {
      const t = terms[i];
      if (key >= yy * 10000 + t[0] * 100 + t[1]) cur = t;
    }
    return { term: cur[2], monthChiIdx: cur[3], monthChi: BRANCHES[cur[3]] };
  }

  function yearPillar(dd, mm, yy) {
    /* Năm trụ đổi sau Lập xuân */
    const term = approxTerm(dd, mm, yy);
    let y = yy;
    if (mm < 2 || (mm === 2 && dd < 4)) {
      /* trước ~Lập xuân */
      const lx = approxTerm(4, 2, yy);
      if (term.term === "Tiểu hàn" || term.term === "Đại hàn" || (mm === 1) || (mm === 2 && dd < 4)) {
        y = yy - 1;
      }
    }
    /* chính xác hơn: nếu chưa tới Lập xuân */
    if (mm === 1 || (mm === 2 && dd < 4)) y = yy - 1;
    const si = mod(y - 4, 10);
    const bi = mod(y - 4, 12);
    return pairOf(si, bi);
  }

  function dayPillar(dd, mm, yy) {
    const jd = jdFromDate(dd, mm, yy);
    return pairOf(mod(jd + 9, 10), mod(jd + 1, 12));
  }

  function hourPillar(dayStemIdx, hour, minute) {
    /* 23h → Tý thuộc ngày hiện tại (thường dùng); 11:30 = Ngọ */
    let total = hour + minute / 60;
    let bi;
    if (total >= 23 || total < 1) bi = 0;
    else bi = int((total + 1) / 2) % 12;
    const heads = [0, 2, 4, 6, 8]; /* Giáp/Kỷ Tý=Giáp … */
    const head = heads[dayStemIdx % 5];
    const si = mod(head + bi, 10);
    return pairOf(si, bi);
  }

  function shiShenKey(daySi, otherSi) {
    /* Cùng can với nhật chủ = Tỷ Kiên; ★ Nhật Chủ chỉ gán ở trụ ngày khi render */
    const me = STEM_EL[daySi];
    const ot = STEM_EL[otherSi];
    const samePolar = isYangStem(daySi) === isYangStem(otherSi);
    const diff = mod(ot - me, 5);
    if (diff === 0) return samePolar ? "bi" : "kiep";
    if (diff === 1) return samePolar ? "thuc" : "thuong"; /* tôi sinh */
    if (diff === 2) return samePolar ? "thienTai" : "chinhTai"; /* tôi khắc */
    if (diff === 3) return samePolar ? "thienQuan" : "chinhQuan"; /* khắc tôi */
    return samePolar ? "thienAn" : "chinhAn"; /* sinh tôi */
  }

  function truongSinhLabel(daySi, branchI) {
    const yang = isYangStem(daySi);
    const start = yang ? YANG_CS[daySi] : YIN_CS[daySi];
    if (start == null) return "—";
    const steps = yang
      ? mod(branchI - start, 12)
      : mod(start - branchI, 12);
    return TRUONG_SINH[steps];
  }

  function kongWang(si, bi) {
    const idx = jiaziIndex(si, bi);
    const xunStart = idx - (idx % 10);
    const void1 = mod(xunStart + 10, 12); /* actually empty are the 2 branches not in xun */
    /* 甲子旬空戌亥: xunStart jiazi 0 → void Tuất Hợi = 10,11 */
    const firstStemBranch = xunStart % 12; /* branch of 甲 in this xun = xunStart % 12 */
    /* void = the two after the 10-day span */
    const v1 = mod(firstStemBranch + 10, 12);
    const v2 = mod(firstStemBranch + 11, 12);
    return {
      branches: [BRANCHES[v1], BRANCHES[v2]],
      text: `${BRANCHES[v1]} — ${BRANCHES[v2]}`
    };
  }

  function thaiNguyen(month) {
    /* Tháng can +1, chi +3 */
    return pairOf(mod(month.stemIdx + 1, 10), mod(month.branchIdx + 3, 12));
  }

  function menhCung(month, hour, year) {
    /* Quy ước Thiệu Vĩ Hoa / nhiều web VN:
       chi mệnh = (18 - tháng_chi - giờ_chi) mod 12 (1-based → đổi 0-based),
       can theo ngũ hổ độn năm từ Dần tới chi mệnh. */
    let n = 18 - month.branchIdx - hour.branchIdx;
    while (n <= 0) n += 12;
    while (n > 12) n -= 12;
    const bi = n - 1;
    const yinHeads = [2, 4, 6, 8, 0];
    const danStem = yinHeads[year.stemIdx % 5];
    const stepsFromDan = mod(bi - 2, 12);
    const si = mod(danStem + stepsFromDan, 10);
    return pairOf(si, bi);
  }

  function nextJieDate(dd, mm, yy, forward) {
    const jieDays = [
      [2, 4], [3, 6], [4, 5], [5, 6], [6, 6], [7, 7],
      [8, 8], [9, 8], [10, 8], [11, 7], [12, 7], [1, 6]
    ];
    const birth = new Date(yy, mm - 1, dd);
    let best = null;
    for (let y = yy - 1; y <= yy + 1; y++) {
      for (const [m, d] of jieDays) {
        const dt = new Date(y, m - 1, d);
        const diff = (dt - birth) / 86400000;
        if (forward && diff > 0.05) {
          if (!best || diff < best.diff) best = { diff, dt };
        }
        if (!forward && diff < -0.05) {
          if (!best || -diff < best.diff) best = { diff: -diff, dt };
        }
      }
    }
    return best ? best.diff : 15;
  }

  function addMonths(date, months) {
    const d = new Date(date.getTime());
    const day = d.getDate();
    d.setMonth(d.getMonth() + months);
    /* tránh tràn ngày (31 → tháng ngắn) */
    if (d.getDate() < day) d.setDate(0);
    return d;
  }

  function daiVan(year, month, gender, birthYear, dd, mm, yy) {
    const male = gender !== "nu";
    const yearYang = year.yang;
    /* Dương nam / Âm nữ → thuận; Âm nam / Dương nữ → nghịch */
    const forward = male ? yearYang : !yearYang;
    const days = Math.max(1, Math.round(nextJieDate(dd, mm, yy, forward)));
    /* Cổ pháp: 3 ngày = 1 năm, dư ngày × 4 tháng */
    const yPart = Math.floor(days / 3);
    const mPart = (days % 3) * 4;
    const birth = new Date(yy, mm - 1, dd);
    const startDate = addMonths(birth, yPart * 12 + mPart);
    const year0First = startDate.getFullYear();
    const startAge = Math.max(1, year0First - birthYear + 1);
    const list = [];
    for (let i = 0; i < 10; i++) {
      const si = mod(month.stemIdx + (forward ? i + 1 : -(i + 1)), 10);
      const bi = mod(month.branchIdx + (forward ? i + 1 : -(i + 1)), 12);
      const age0 = startAge + i * 10;
      const age1 = age0 + 9;
      const y0 = birthYear + age0 - 1;
      list.push({
        ...pairOf(si, bi),
        age0,
        age1,
        year0: y0,
        label: `${age0}-${age1}t`
      });
    }
    return { forward, startAge, list, startDays: days };
  }

  function luuNien(birthYear, count, daiVanList) {
    /* Cửa sổ 10 năm = thập kỷ đại vận đang chạy (giống web Thiệu Vĩ Hoa) */
    const nowY = new Date().getFullYear();
    const ageNow = nowY - birthYear + 1;
    let age0 = 1;
    if (Array.isArray(daiVanList) && daiVanList.length) {
      const cur =
        daiVanList.find((d) => ageNow >= d.age0 && ageNow <= d.age1) ||
        daiVanList.find((d) => ageNow < d.age0) ||
        daiVanList[daiVanList.length - 1];
      age0 = cur.age0;
    } else {
      age0 = Math.floor(ageNow / 10) * 10;
      if (age0 < 1) age0 = 1;
    }
    const out = [];
    for (let i = 0; i < count; i++) {
      const age = age0 + i;
      const y = birthYear + age - 1;
      const si = mod(y - 4, 10);
      const bi = mod(y - 4, 12);
      out.push({ year: y, age, ...pairOf(si, bi) });
    }
    return out;
  }

  function locThanIdx(stemIdx) {
    /* Lộc: Giáp→Dần Ất→Mão Bính/Mậu→Tỵ Đinh/Kỷ→Ngọ Canh→Thân Tân→Dậu Nhâm→Hợi Quý→Tý */
    return [2, 3, 5, 6, 5, 6, 8, 9, 11, 0][stemIdx];
  }

  function daoHoaIdx(dayBranchIdx) {
    /* Dần Ngọ Tuất→Mão; Thân Tý Thìn→Dậu; Tỵ Dậu Sửu→Ngọ; Hợi Mão Mùi→Tý */
    const groups = [
      [2, 6, 10, 3],
      [8, 0, 4, 9],
      [5, 9, 1, 6],
      [11, 3, 7, 0]
    ];
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i];
      if (g[0] === dayBranchIdx || g[1] === dayBranchIdx || g[2] === dayBranchIdx) {
        return g[3];
      }
    }
    return 0;
  }

  function thienAtBranches(dayStemIdx) {
    /* Quý nhân: 甲戊庚牛羊, 乙己鼠猴, 丙丁猪鸡, 壬癸兔蛇, 六辛逢虎马 */
    const map = [
      [1, 7], /* Giáp */
      [0, 8], /* Ất */
      [11, 9], /* Bính */
      [11, 9], /* Đinh */
      [1, 7], /* Mậu */
      [0, 8], /* Kỷ */
      [1, 7], /* Canh */
      [2, 6], /* Tân → Dần Ngọ */
      [3, 5], /* Nhâm */
      [3, 5] /* Quý */
    ];
    return map[dayStemIdx] || [];
  }

  function tuongTinhIdx(branchIdx) {
    /* Dần Ngọ Tuất→Ngọ; Thân Tý Thìn→Tý; Tỵ Dậu Sửu→Dậu; Hợi Mão Mùi→Mão */
    if (branchIdx === 2 || branchIdx === 6 || branchIdx === 10) return 6;
    if (branchIdx === 8 || branchIdx === 0 || branchIdx === 4) return 0;
    if (branchIdx === 5 || branchIdx === 9 || branchIdx === 1) return 9;
    return 3; /* Hợi Mão Mùi */
  }

  function kiepSatIdx(dayBranchIdx) {
    /* Thân Tý Thìn→Tỵ; Dần Ngọ Tuất→Hợi; Tỵ Dậu Sửu→Dần; Hợi Mão Mùi→Thân */
    const groups = [
      [8, 0, 4, 5],
      [2, 6, 10, 11],
      [5, 9, 1, 2],
      [11, 3, 7, 8]
    ];
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i];
      if (g[0] === dayBranchIdx || g[1] === dayBranchIdx || g[2] === dayBranchIdx) {
        return g[3];
      }
    }
    return 0;
  }

  function vongThanIdx(dayBranchIdx) {
    /* Theo nhật chi (Uyên Hải / Thiệu Vĩ Hoa): Lâm Quan của tam hợp
       Thân Tý Thìn→Hợi; Dần Ngọ Tuất→Tỵ; Tỵ Dậu Sửu→Thân; Hợi Mão Mùi→Dần */
    const groups = [
      [8, 0, 4, 11],
      [2, 6, 10, 5],
      [5, 9, 1, 8],
      [11, 3, 7, 2]
    ];
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i];
      if (g[0] === dayBranchIdx || g[1] === dayBranchIdx || g[2] === dayBranchIdx) {
        return g[3];
      }
    }
    return 0;
  }

  function hongDiemIdx(dayStemIdx) {
    /* Hồng Diễm theo nhật can (phổ biến VN / Thiệu Vĩ Hoa):
       Giáp→Ngọ Ất→Thân Bính→Dần Đinh→Mùi Mậu/Kỷ→Thìn Canh→Tuất Tân→Dậu Nhâm→Tý Quý→Thân */
    return [6, 8, 2, 7, 4, 4, 10, 9, 0, 8][dayStemIdx];
  }

  function hoaCaiIdx(branchIdx) {
    /* Mộ tam hợp: Thân Tý Thìn→Thìn; Dần Ngọ Tuất→Tuất; Tỵ Dậu Sửu→Sửu; Hợi Mão Mùi→Mùi */
    if (branchIdx === 8 || branchIdx === 0 || branchIdx === 4) return 4;
    if (branchIdx === 2 || branchIdx === 6 || branchIdx === 10) return 10;
    if (branchIdx === 5 || branchIdx === 9 || branchIdx === 1) return 1;
    return 7;
  }

  function quaTuIdx(branchIdx) {
    /* Hợi Tý Sửu→Tuất; Dần Mão Thìn→Sửu; Tỵ Ngọ Mùi→Thìn; Thân Dậu Tuất→Mùi */
    if (branchIdx === 11 || branchIdx === 0 || branchIdx === 1) return 10;
    if (branchIdx === 2 || branchIdx === 3 || branchIdx === 4) return 1;
    if (branchIdx === 5 || branchIdx === 6 || branchIdx === 7) return 4;
    return 7;
  }

  function collectThanSat(
    pillarBranchIdx,
    dayStemIdx,
    dayBranchIdx,
    yearBranchIdx,
    pillarKind
  ) {
    const tags = [];
    /* Quý nhân: không an lên chính nhật chi (giống form Thiệu Vĩ Hoa) */
    if (
      pillarKind !== "day" &&
      thienAtBranches(dayStemIdx).includes(pillarBranchIdx)
    ) {
      tags.push("Thiên Ất Quý Nhân");
    }
    if (pillarBranchIdx === hongDiemIdx(dayStemIdx)) tags.push("Hồng Diễm");
    if (pillarBranchIdx === daoHoaIdx(dayBranchIdx)) tags.push("Đào Hoa");
    if (pillarBranchIdx === kiepSatIdx(dayBranchIdx)) tags.push("Kiếp Sát");
    if (pillarBranchIdx === vongThanIdx(dayBranchIdx)) tags.push("Vong Thần");
    /* Không gắn Hoa Cái/Quả Tú lên chính trụ dùng làm mốc tra */
    let hoa = false;
    if (pillarKind !== "day" && pillarBranchIdx === hoaCaiIdx(dayBranchIdx)) hoa = true;
    if (pillarKind !== "year" && pillarBranchIdx === hoaCaiIdx(yearBranchIdx)) hoa = true;
    if (hoa) tags.push("Hoa Cái");
    let qua = false;
    if (pillarKind !== "year" && pillarBranchIdx === quaTuIdx(yearBranchIdx)) qua = true;
    if (pillarKind !== "day" && pillarBranchIdx === quaTuIdx(dayBranchIdx)) qua = true;
    if (qua) tags.push("Quả Tú");
    const loc = locThanIdx(dayStemIdx);
    if (pillarBranchIdx === loc) tags.push("Lộc Thần");
    if (pillarBranchIdx === tuongTinhIdx(yearBranchIdx)) tags.push("Tướng Tinh");
    return tags;
  }

  function buildChart(input) {
    const dd = Number(input.day);
    const mm = Number(input.month);
    const yy = Number(input.year);
    const hour = Number(input.hour);
    const minute = Number(input.minute);
    const gender = input.gender === "nu" ? "nu" : "nam";
    const name = String(input.name || "").trim();

    const year = yearPillar(dd, mm, yy);
    const month = monthPillarByJie(dd, mm, yy, year.stemIdx);
    const day = dayPillar(dd, mm, yy);
    const hourP = hourPillar(day.stemIdx, hour, minute);

    const pillars = [
      { key: "year", label: "Năm", solar: String(yy), pillar: year },
      {
        key: "month",
        label: "Tháng",
        solar: String(mm),
        pillar: month
      },
      { key: "day", label: "Ngày", solar: String(dd), pillar: day },
      {
        key: "hour",
        label: "Giờ",
        solar: `${pad2(hour)}:${pad2(minute)}`,
        pillar: hourP
      }
    ];

    let lunar = null;
    try {
      lunar = window.BirthFormEngine?.solarToLunar?.(dd, mm, yy) || null;
    } catch (_) {
      lunar = null;
    }

    const enriched = pillars.map((col, idx) => {
      const p = col.pillar;
      const nap = napAmOf(p.stemIdx, p.branchIdx);
      const ssKey =
        idx === 2 ? "nhat" : shiShenKey(day.stemIdx, p.stemIdx);
      const ss = SHI_SHEN[ssKey];
      const hidden = HIDDEN[p.branchIdx].map((si) => {
        const hk = shiShenKey(day.stemIdx, si);
        const hs = SHI_SHEN[hk];
        return {
          ...pairOf(si, p.branchIdx),
          stemOnly: STEMS[si],
          elClass: EL_CLASS[STEM_EL[si]],
          shiShen: hs,
          shiShenKey: hk
        };
      });
      return {
        ...col,
        napAm: nap,
        napEl: EL_NAME[napAmElement(nap)],
        napElClass: EL_CLASS[napAmElement(nap)],
        shiShen: ss,
        shiShenKey: ssKey,
        hidden,
        phoTinh: hidden.map((h) => h.stemOnly).join(", "),
        truongSinh: truongSinhLabel(day.stemIdx, p.branchIdx),
        yinYang: p.yang ? "Dương" : "Âm"
      };
    });

    if (lunar) {
      enriched[0].lunar = String(lunar.year);
      enriched[1].lunar = String(lunar.month) + (lunar.leap ? "n" : "");
      enriched[2].lunar = String(lunar.day);
      enriched[3].lunar = hourP.branch;
    } else {
      enriched.forEach((c) => {
        c.lunar = "—";
      });
      enriched[3].lunar = hourP.branch;
    }

    const dv = daiVan(year, month, gender, yy, dd, mm, yy);
    const ln = luuNien(yy, 10, dv.list);

    const thai = thaiNguyen(month);
    const menh = menhCung(month, hourP, year);
    const nk = kongWang(year.stemIdx, year.branchIdx);
    const dk = kongWang(day.stemIdx, day.branchIdx);

    const namSat = collectThanSat(
      year.branchIdx,
      day.stemIdx,
      day.branchIdx,
      year.branchIdx,
      "year"
    );
    /* Lộc niên can trên chi năm */
    if (year.branchIdx === locThanIdx(year.stemIdx) && !namSat.includes("Lộc Thần")) {
      namSat.unshift("Lộc Thần");
    }
    const thangSat = collectThanSat(
      month.branchIdx,
      day.stemIdx,
      day.branchIdx,
      year.branchIdx,
      "month"
    );
    const ngaySat = collectThanSat(
      day.branchIdx,
      day.stemIdx,
      day.branchIdx,
      year.branchIdx,
      "day"
    );
    const gioSat = collectThanSat(
      hourP.branchIdx,
      day.stemIdx,
      day.branchIdx,
      year.branchIdx,
      "hour"
    );

    return {
      name,
      gender,
      genderLabel: gender === "nu" ? "Nữ (Khôn tạo)" : "Nam (Càn tạo)",
      solarText: `${pad2(dd)}/${pad2(mm)}/${yy} ${pad2(hour)}:${pad2(minute)}`,
      birthYear: yy,
      dayMaster: day,
      columns: enriched,
      daiVan: dv,
      luuNien: ln,
      thaiNguyen: thai,
      menhCung: menh,
      nienKhong: nk,
      nhatKhong: dk,
      thanSat: {
        nam: namSat.length ? namSat.join("\n") : "—",
        thang: thangSat.length ? thangSat.join("\n") : "—",
        ngay: ngaySat.length ? ngaySat.join("\n") : "—",
        gio: gioSat.length ? gioSat.join("\n") : "—"
      },
      methodNote: `Dựa theo Nhật Chủ ${day.stem} ${day.elName} (${day.yang ? "Dương" : "Âm"}) — Bát Tự Tứ Trụ Thiệu Vĩ Hoa (tháng theo tiết khí)`
    };
  }

  window.BatTuEngine = {
    buildChart,
    STEMS,
    BRANCHES,
    SHI_SHEN,
    pad2
  };
})();
