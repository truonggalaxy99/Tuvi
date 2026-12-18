/* Luận Bát tự theo Tử Bình (Trúc Lâm Tử), chương 9–10:
   đắc lệnh / đắc địa / đắc thế, cách cục, thành phá, dụng thần, điều hậu.
   Câu chữ viết cho lá số cụ thể, không chép sách. */
(function () {
  "use strict";

  const EL = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  const STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  const BRANCH_CMD = {
    Tý: 4, Sửu: 2, Dần: 0, Mão: 0, Thìn: 2, Tỵ: 1,
    Ngọ: 1, Mùi: 2, Thân: 3, Dậu: 3, Tuất: 2, Hợi: 4
  };
  const GOD = {
    bi: "Tỷ Kiên",
    kiep: "Kiếp Tài",
    thuc: "Thực Thần",
    thuong: "Thương Quan",
    thienTai: "Thiên Tài",
    chinhTai: "Chính Tài",
    thienQuan: "Thất Sát",
    chinhQuan: "Chính Quan",
    thienAn: "Thiên Ấn",
    chinhAn: "Chính Ấn"
  };
  const GROUP = {
    ty: ["bi", "kiep"],
    an: ["chinhAn", "thienAn"],
    thuc: ["thuc", "thuong"],
    tai: ["chinhTai", "thienTai"],
    quan: ["chinhQuan", "thienQuan"]
  };

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function mod(n, d) {
    return ((n % d) + d) % d;
  }

  function produces(a) {
    return mod(a + 1, 5);
  }

  function controls(a) {
    return mod(a + 2, 5);
  }

  function godEl(dm, key) {
    if (key === "bi" || key === "kiep") return dm;
    if (key === "thuc" || key === "thuong") return produces(dm);
    if (key === "thienTai" || key === "chinhTai") return controls(dm);
    if (key === "thienQuan" || key === "chinhQuan") return mod(dm + 3, 5);
    return mod(dm + 4, 5);
  }

  function groupOf(key) {
    if (key === "bi" || key === "kiep") return "ty";
    if (key === "chinhAn" || key === "thienAn") return "an";
    if (key === "thuc" || key === "thuong") return "thuc";
    if (key === "chinhTai" || key === "thienTai") return "tai";
    if (key === "chinhQuan" || key === "thienQuan") return "quan";
    return "";
  }

  function sumGroup(bag, keys) {
    return keys.reduce((n, k) => n + (bag[k] || 0), 0);
  }

  function weigh(chart) {
    const day = chart.dayMaster;
    const dm = day.el;
    const cols = chart.columns || [];
    const month = cols[1];
    const bag = {};
    const add = (key, w) => {
      if (!key || key === "nhat") return;
      bag[key] = (bag[key] || 0) + w;
    };

    cols.forEach((col, idx) => {
      const stemW = idx === 1 ? 1.8 : 1;
      add(col.shiShenKey, stemW);
      (col.hidden || []).forEach((h, hi) => {
        const hw = (hi === 0 ? 1 : hi === 1 ? 0.55 : 0.28) * (idx === 1 ? 1.45 : 0.85);
        add(h.shiShenKey, hw);
      });
    });

    const ty = sumGroup(bag, GROUP.ty);
    const an = sumGroup(bag, GROUP.an);
    const thuc = sumGroup(bag, GROUP.thuc);
    const tai = sumGroup(bag, GROUP.tai);
    const quan = sumGroup(bag, GROUP.quan);
    const support = ty + an;
    const pressure = thuc + tai + quan;

    const cmd = BRANCH_CMD[month?.pillar?.branch] ?? month?.pillar?.el ?? dm;
    let season = 0;
    let seasonText = "Tháng không rõ lệnh";
    if (cmd === dm) {
      season = 16;
      seasonText = "Đắc lệnh tháng";
    } else if (cmd === mod(dm + 4, 5)) {
      season = 12;
      seasonText = "Tháng sinh cho nhật chủ";
    } else if (cmd === mod(dm + 3, 5)) {
      season = -8;
      seasonText = "Tháng khắc nhật chủ";
    } else if (cmd === produces(dm)) {
      season = -3;
      seasonText = "Tháng là chỗ nhật chủ tiết ra";
    } else {
      season = -4;
      seasonText = "Tháng là tài, nhật chủ phải hao sức";
    }

    const elW = [0, 0, 0, 0, 0];
    cols.forEach((col, idx) => {
      const stemW = idx === 1 ? 1.8 : 1;
      const se = col.pillar ? STEM_EL[col.pillar.stemIdx] : null;
      if (se != null) elW[se] += stemW;
      (col.hidden || []).forEach((h, hi) => {
        const hw = (hi === 0 ? 1 : hi === 1 ? 0.55 : 0.28) * (idx === 1 ? 1.45 : 0.85);
        if (h.el != null) elW[h.el] += hw;
      });
    });

    let roots = 0;
    const daySi = day.stemIdx;
    let dacDia = false;
    cols.forEach((col) => {
      if ((col.hidden || []).some((h) => h.el === dm)) roots += 1;
      const bi = col.pillar?.branchIdx;
      if (bi == null) return;
      const st = tsIndex(daySi, bi);
      if (st === 0 || st === 2 || st === 3 || st === 4) dacDia = true;
    });
    const dacThe = cols.some((col, idx) => idx !== 2 && ["bi", "kiep", "chinhAn", "thienAn"].includes(col.shiShenKey));
    const dacLenh = cmd === dm;
    const duocSinh = cmd === mod(dm + 4, 5);
    const biKhac = cmd === mod(dm + 3, 5);
    let band = "trung hòa";
    if (dacLenh && dacDia && dacThe) band = "thân vượng";
    else if (dacLenh) band = "thân thiên vượng";
    else if (duocSinh && dacDia && dacThe) band = "thân thiên vượng";
    else if (duocSinh && (dacDia || dacThe)) band = "trung hòa";
    else if (dacDia && dacThe && !biKhac) band = "trung hòa";
    else if (!dacDia && !dacThe) band = "thân nhược";
    else band = "thân thiên nhược";

    const branch = month?.pillar?.branch || "";
    const seasonName = ["Dần", "Mão", "Thìn"].includes(branch) ? "xuân"
      : ["Tỵ", "Ngọ", "Mùi"].includes(branch) ? "hạ"
        : ["Thân", "Dậu", "Tuất"].includes(branch) ? "thu"
          : ["Hợi", "Tý", "Sửu"].includes(branch) ? "đông" : "";

    return {
      dm,
      bag,
      elW,
      ty,
      an,
      thuc,
      tai,
      quan,
      support,
      pressure,
      season,
      seasonText,
      seasonName,
      roots,
      dacLenh,
      dacDia,
      dacThe,
      band,
      strong: band === "thân vượng" || band === "thân thiên vượng",
      weak: band === "thân nhược" || band === "thân thiên nhược"
    };
  }

  const HIDDEN = [
    [9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 6, 4],
    [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]
  ];
  const YANG_CS = { 0: 11, 2: 2, 4: 2, 6: 5, 8: 8 };
  const YIN_CS = { 1: 6, 3: 9, 5: 9, 7: 0, 9: 3 };
  const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];

  function tsIndex(daySi, branchI) {
    const yang = daySi % 2 === 0;
    const start = yang ? YANG_CS[daySi] : YIN_CS[daySi];
    if (start == null) return -1;
    return yang ? mod(branchI - start, 12) : mod(start - branchI, 12);
  }

  function stemShows(chart, si) {
    return (chart.columns || []).some((col) => col.pillar?.stemIdx === si);
  }

  function elementShows(chart, el, skipBranches) {
    const skip = new Set(skipBranches || []);
    return (chart.columns || []).some((col) => {
      if (STEM_EL[col.pillar?.stemIdx] === el) return true;
      const branch = col.pillar?.branch;
      if (!branch || skip.has(branch)) return false;
      return BRANCH_CMD[branch] === el;
    });
  }

  function damageNotes(chart) {
    const monthBi = chart.columns[1].pillar.branchIdx;
    const others = chart.columns
      .filter((_, i) => i !== 1)
      .map((col) => col.pillar?.branchIdx)
      .filter((n) => n != null);
    const notes = [];
    if (others.some((b) => mod(b - monthBi, 12) === 6)) notes.push("Chi tháng bị xung.");
    const hai = { 0: 7, 7: 0, 1: 6, 6: 1, 2: 5, 5: 2, 3: 4, 4: 3, 8: 11, 11: 8, 9: 10, 10: 9 };
    if (others.some((b) => hai[monthBi] === b)) notes.push("Chi tháng bị hại.");
    [[2, 5, 8], [1, 7, 10]].forEach((trio) => {
      if (trio.includes(monthBi) && trio.some((x) => x !== monthBi && others.includes(x))) {
        notes.push("Chi tháng gặp hình.");
      }
    });
    if ((monthBi === 0 && others.includes(3)) || (monthBi === 3 && others.includes(0))) {
      notes.push("Chi tháng gặp hình Tý Mão.");
    }
    if ([4, 6, 9, 11].includes(monthBi) && others.includes(monthBi)) notes.push("Chi tháng tự hình.");
    return notes;
  }

  function hoaCach(chart) {
    const day = chart.dayMaster.stemIdx;
    const monthSi = chart.columns[1].pillar.stemIdx;
    const hourSi = chart.columns[3]?.pillar?.stemIdx;
    const monthB = chart.columns[1].pillar.branch;
    const pairs = [
      [0, 5, 2, ["Thìn", "Tuất", "Sửu", "Mùi"], 0, [], "Hóa Thổ"],
      [1, 6, 3, ["Tỵ", "Dậu", "Sửu", "Thân"], 1, [], "Hóa Kim"],
      [2, 7, 4, ["Thân", "Tý", "Thìn", "Hợi"], 2, ["Thìn", "Sửu"], "Hóa Thủy"],
      [3, 8, 0, ["Hợi", "Mão", "Mùi", "Dần"], 3, [], "Hóa Mộc"],
      [4, 9, 1, ["Dần", "Ngọ", "Tuất", "Tỵ"], 4, [], "Hóa Hỏa"]
    ];
    for (const [a, b, el, months, block, skip, name] of pairs) {
      const partner = day === a ? b : day === b ? a : -1;
      if (partner < 0) continue;
      if (monthSi !== partner && hourSi !== partner) continue;
      if (!months.includes(monthB)) continue;
      if (elementShows(chart, block, skip)) continue;
      return {
        name,
        kind: "hoa",
        key: "hoa",
        el,
        via: `Can ngày hợp với can tháng hoặc can giờ, hóa thành ${EL[el]}. Chi tháng đúng thế vượng của hành hóa, và lá không mang hành khắc hành ấy.`
      };
    }
    return null;
  }

  function chuyenCach(chart) {
    const dm = chart.dayMaster.el;
    const branches = chart.columns.map((col) => col.pillar?.branch);
    const monthB = branches[1];
    const specs = [
      { el: 0, season: ["Dần", "Mão", "Thìn"], sets: [["Dần", "Mão", "Thìn"], ["Hợi", "Mão", "Mùi"]], block: 3, skip: [], name: "Mộc cách" },
      { el: 1, season: ["Tỵ", "Ngọ", "Mùi"], sets: [["Tỵ", "Ngọ", "Mùi"], ["Dần", "Ngọ", "Tuất"]], block: 4, skip: [], name: "Hỏa cách" },
      { el: 2, season: ["Thìn", "Tuất", "Sửu", "Mùi"], sets: [["Thìn", "Tuất", "Sửu", "Mùi"]], block: 0, skip: ["Dần"], name: "Thổ cách" },
      { el: 3, season: ["Thân", "Dậu", "Tuất"], sets: [["Thân", "Dậu", "Tuất"], ["Tỵ", "Dậu", "Sửu"]], block: 1, skip: ["Tỵ"], name: "Kim cách" },
      { el: 4, season: ["Hợi", "Tý", "Sửu"], sets: [["Hợi", "Tý", "Sửu"], ["Thân", "Tý", "Thìn"]], block: 2, skip: ["Sửu", "Thìn"], name: "Thủy cách" }
    ];
    const spec = specs.find((s) => s.el === dm && s.season.includes(monthB));
    if (!spec) return null;
    const hit = spec.sets.some((set) => set.filter((b) => branches.includes(b)).length >= 2);
    if (!hit) return null;
    const producer = mod(dm + 4, 5);
    const stemsOk = chart.columns.every((col) => {
      const el = STEM_EL[col.pillar?.stemIdx];
      return el === dm || el === producer;
    });
    if (!stemsOk || elementShows(chart, spec.block, spec.skip)) return null;
    return {
      name: spec.name,
      kind: "chuyen",
      key: "chuyen",
      el: dm,
      via: `Can ngày cùng hành với lệnh tháng. Địa chi gặp hội hoặc hợp của ${EL[dm]}, thiên can chỉ còn hành ấy và hành sinh cho nó, không có hành khắc.`
    };
  }

  function tungCach(chart, w) {
    const monthKey = chart.columns[1]?.shiShenKey || "";
    const monthG = groupOf(monthKey);
    const noDrain = w.tai < 0.35 && w.quan < 0.35 && w.thuc < 0.35;
    if (noDrain && w.an >= 1.2 && w.ty >= 0.6) {
      return {
        name: "Tùng ấn",
        kind: "tung",
        key: "chinhAn",
        via: "Toàn cục là ấn và tỷ kiếp, không có tài, quan, thực thương đáng kể. Sách bảo thuận theo ấn mà đi."
      };
    }
    if (noDrain && w.ty >= 1.6) {
      return {
        name: "Tùng tỷ",
        kind: "tung",
        key: "bi",
        via: "Toàn cục là tỷ kiếp, không có tài, quan, thực thương để chế. Sách bảo thuận theo tỷ kiếp."
      };
    }
    if (w.weak && w.an < 0.35 && w.ty < 0.45 && w.tai >= 2 && monthG === "tai" && w.tai > w.quan && w.tai > w.thuc) {
      return {
        name: "Tùng tài",
        kind: "tung",
        key: "chinhTai",
        via: "Thân yếu, không có ấn hay tỷ đỡ, lệnh tháng là tài và tài át cả lá. Sách bảo thân phải theo tài."
      };
    }
    if (w.weak && w.an < 0.35 && w.ty < 0.45 && w.quan >= 2 && w.thuc < 0.45 && monthG === "quan") {
      return {
        name: "Tùng sát",
        kind: "tung",
        key: "thienQuan",
        via: "Thân yếu, không ấn không tỷ, quan sát nắm lệnh và không bị thực thương chế. Sách bảo thân phải theo sát."
      };
    }
    if (w.weak && w.an < 0.35 && w.thuc >= 2.2 && w.thuc > w.tai && w.thuc > w.quan) {
      return {
        name: "Tùng nhi",
        kind: "tung",
        key: "thuc",
        via: "Thân yếu, không có ấn, thực thương át lá. Sách bảo thân theo con mà đi."
      };
    }
    return null;
  }

  function detectCach(chart, w) {
    const hoa = hoaCach(chart);
    if (hoa) return hoa;
    const chuyen = chuyenCach(chart);
    if (chuyen) return chuyen;
    if (w) {
      const tung = tungCach(chart, w);
      if (tung) return tung;
    }

    const day = chart.dayMaster;
    const month = chart.columns[1];
    const bi = month.pillar.branchIdx;
    const branch = month.pillar.branch;
    const tap = ["Thìn", "Tuất", "Sửu", "Mùi"].includes(branch);
    const hidden = HIDDEN[bi] || [];
    const step = tsIndex(day.stemIdx, bi);
    const clashed = damageNotes(chart).some((n) => n.includes("xung"));

    if (!tap && step === 3) {
      return {
        name: "Kiến lộc",
        kind: "ngoai",
        key: "bi",
        via: "Chi tháng là lộc, tức lâm quan, của can ngày. Sách xét ngoại cách này trước bát cách, tháng tạp khí thì không lấy."
      };
    }
    if (!tap && step === 4 && day.stemIdx % 2 === 0) {
      return {
        name: "Kình dương",
        kind: "ngoai",
        key: "kiep",
        via: "Can ngày là can dương và chi tháng là đế vượng của can ấy. Sách gọi đây là kình dương, chỉ dành cho Giáp, Bính, Mậu, Canh, Nhâm."
      };
    }

    const roles = hidden.map((si, idx) => ({
      si,
      idx,
      qi: idx === 0 ? "bản khí" : idx === 1 ? "trung khí" : "dư khí",
      key: godKey(day.stemIdx, si),
      show: stemShows(chart, si),
      weight: w?.bag?.[godKey(day.stemIdx, si)] || 0
    })).filter((r) => r.show && r.key !== "bi" && r.key !== "kiep" && !(clashed && r.idx === 0));

    if (roles.length) {
      const best = roles.slice().sort((a, b) => (b.weight - a.weight) || (a.idx - b.idx))[0];
      const via = roles.length === 1
        ? `${best.qi} ${STEMS[best.si]} của tháng ${branch} lộ trên thiên can, phối với can ngày thành ${GOD[best.key]}.`
        : `Tháng ${branch} có nhiều can tàng cùng lộ. Lấy ${best.qi} ${STEMS[best.si]} vì lực mạnh hơn, thành ${GOD[best.key]}.`;
      return { name: GOD[best.key], kind: "chinh", key: best.key, via };
    }

    const ban = hidden[0];
    const banKey = ban == null ? "" : godKey(day.stemIdx, ban);
    const named = banKey && banKey !== "bi" && banKey !== "kiep";
    return {
      name: named ? GOD[banKey] : "chưa vào bát cách",
      kind: "tam",
      key: named ? banKey : "",
      via: clashed
        ? "Chi tháng bị xung nên bản khí mất chỗ đứng, mà can tàng khác cũng không lộ. Tạm lấy bản khí, cách chưa rõ."
        : tap
          ? "Tháng tạp khí mà không có can tàng lộ lên. Tạm lấy bản khí, sách coi là chưa thành cách rõ."
          : "Không có can tàng của tháng lộ lên thiên can. Tạm lấy bản khí của lệnh tháng."
    };
  }

  function finishHealth(thanh, pha, thai, bat) {
    let label = "chưa đủ điều thành";
    if (pha.length) label = "bị phá";
    else if (thanh.length && !thai.length && !bat.length) label = "thành";
    else if (thanh.length) label = "thành, nhưng có chỗ lệch";
    else if (thai.length) label = "thái quá";
    else if (bat.length) label = "bất cập";
    return { label, thanh, pha, thai, bat };
  }

  function cachHealth(cach, w, chart) {
    const dmg = damageNotes(chart);
    if (cach.kind === "hoa" || cach.kind === "chuyen" || cach.kind === "tung") {
      return finishHealth(
        dmg.length ? [] : ["Khí thế toàn cục đã thuận một hướng, sách lấy cách này là thành khi không có hình xung hại phá lệnh tháng."],
        dmg.slice(),
        [],
        []
      );
    }
    if (cach.kind === "ngoai") {
      const outlet = w.tai + w.quan + w.thuc;
      const thanh = [];
      const bat = [];
      const thai = [];
      if (outlet >= 0.8) thanh.push("Thân vượng nhờ chi tháng, lại có tài, quan hoặc thực thương để dùng.");
      else bat.push("Thân đã vượng mà tài, quan, thực thương đều mỏng, chưa có chỗ tiết.");
      if (w.ty + w.an >= 3.2 && outlet < 0.8) thai.push("Tỷ kiếp và ấn chồng lên thân vốn đã vượng.");
      return finishHealth(thanh, dmg.slice(), thai, bat);
    }

    const TV = w.strong;
    const TN = w.weak;
    const co = (n) => n >= 0.4;
    const manh = (n) => n >= 1.15;
    const nhieu = (n) => n >= 1.8;
    const yeu = (n) => n < 0.8;
    const thanh = [];
    const pha = dmg.slice();
    const thai = [];
    const bat = [];
    const k = cach.key;
    const sat = w.bag.thienQuan || 0;
    const thuong = w.bag.thuong || 0;
    const chinhQ = w.bag.chinhQuan || 0;
    const thienAn = w.bag.thienAn || 0;

    if (k === "chinhQuan") {
      if (TV && co(w.tai)) thanh.push("Thân vượng và có tài sinh quan.");
      if (TN && manh(w.quan) && co(w.an)) thanh.push("Thân nhược, quan mạnh, có ấn sinh thân.");
      if (co(thuong) && !co(w.an)) pha.push("Có thương quan mà không có ấn hộ.");
      if (co(sat)) pha.push("Chính quan lẫn thất sát.");
      if (manh(w.quan) && TN) thai.push("Quan mạnh trong khi nhật chủ yếu.");
      if (manh(w.quan) && TN && nhieu(w.tai)) thai.push("Quan mạnh, thân yếu, lại nhiều tài sinh quan.");
      if (TV && yeu(w.quan) && !co(w.tai)) bat.push("Thân vượng, quan yếu, không có tài.");
      if (TV && yeu(w.quan) && (nhieu(w.an) || co(thuong))) bat.push("Thân vượng, quan yếu, lại nhiều ấn hoặc có thương quan.");
    } else if (k === "chinhTai" || k === "thienTai") {
      if (TV && manh(w.tai) && co(w.quan)) thanh.push("Thân vượng, tài cũng mạnh, lại có quan.");
      if (TN && manh(w.tai) && co(w.an) && co(w.ty)) thanh.push("Thân nhược, tài mạnh, có ấn và tỷ hộ thân.");
      if (TV && yeu(w.tai) && co(w.thuc)) thanh.push("Thân vượng, tài còn yếu, có thực thương sinh tài.");
      if (TV && yeu(w.tai) && nhieu(w.ty)) pha.push("Thân vượng, tài yếu, tỷ kiếp nhiều đoạt tài.");
      if (TN && manh(sat) && manh(w.tai)) pha.push("Thân nhược, thất sát mạnh, tài lại sinh sát.");
      if (manh(w.tai) && w.band === "thân nhược") thai.push("Tài nhiều mà nhật chủ quá yếu.");
      if (manh(w.tai) && TN && nhieu(w.thuc)) thai.push("Tài mạnh, thân yếu, thực thương lại nhiều.");
      if (TV && nhieu(w.ty)) bat.push("Thân vượng và nhiều tỷ kiếp, tài không đủ chỗ đứng.");
      if (!co(w.thuc) && nhieu(w.ty)) bat.push("Tài không được thực thương sinh, tỷ kiếp lại nhiều.");
    } else if (k === "chinhAn" || k === "thienAn") {
      if (TV && yeu(w.an) && manh(w.quan)) thanh.push("Thân vượng, ấn còn yếu, quan sát mạnh.");
      if (TV && manh(w.an) && co(w.thuc)) thanh.push("Thân vượng, ấn mạnh, có thực thương rút bớt khí.");
      if (TV && nhieu(w.an) && manh(w.tai)) thanh.push("Thân vượng, ấn nhiều, tài lộ và đủ mạnh để phá ấn.");
      if (TN && yeu(w.an) && manh(w.tai)) pha.push("Thân nhược, ấn yếu, tài mạnh phá ấn.");
      if (TN && manh(sat) && co(chinhQ)) pha.push("Thân nhược, thất sát quá mạnh lại có chính quan hỗn.");
      if (manh(w.an) && TN && yeu(w.tai)) thai.push("Ấn mạnh, thân yếu, tài không đủ để phá ấn.");
      if (manh(w.an) && nhieu(w.ty) && yeu(w.thuc) && yeu(w.tai) && yeu(w.quan)) {
        thai.push("Ấn và tỷ kiếp nhiều, thực thương, tài, quan đều yếu.");
      }
      if (manh(w.tai) && !co(w.quan)) bat.push("Tài mạnh mà không có quan.");
      if (nhieu(w.ty)) bat.push("Tỷ kiếp nhiều, ấn mất chỗ làm dụng.");
    } else if (k === "thuc") {
      if (TV && manh(w.thuc) && co(w.tai)) thanh.push("Thân vượng, thực thần mạnh, lại có tài.");
      if (TV && manh(sat) && co(w.thuc) && !manh(w.tai)) thanh.push("Thân vượng, sát mạnh, thực thần chế sát và tài không lấn.");
      if (TN && manh(w.thuc) && co(w.an)) thanh.push("Thân nhược, thực thần mạnh, có ấn sinh thân.");
      if (TV && yeu(w.thuc) && co(thienAn)) pha.push("Thân vượng, thực thần yếu, lại gặp thiên ấn.");
      if (TN && manh(w.thuc) && co(w.tai) && co(sat)) pha.push("Thân nhược, thực thần mạnh, tài và thất sát cùng lộ.");
      if (nhieu(w.thuc) && TN && !co(w.an) && manh(w.tai)) thai.push("Thực thương nhiều, thân yếu, không ấn, tài lại mạnh.");
      if (TV && yeu(sat) && manh(w.thuc) && !co(w.tai)) thai.push("Thân vượng, sát yếu, thực thương chế quá mà không có tài.");
      if (TN && manh(w.an)) bat.push("Thân nhược mà ấn mạnh, thực thần bị đè.");
      if (TN && manh(w.tai) && manh(w.quan)) bat.push("Thân nhược, tài và quan nhiều, thực thần không đủ việc.");
    } else if (k === "thuong") {
      if (TV && manh(thuong) && co(w.tai)) thanh.push("Thân vượng, thương quan mạnh, tài có lộ.");
      if (TN && manh(thuong) && co(w.an)) thanh.push("Thân nhược, thương quan mạnh, có ấn sinh thân.");
      if (TN && manh(thuong) && co(sat) && co(w.an)) thanh.push("Thân nhược, thương quan mạnh, sát và ấn cùng lộ.");
      if (TV && manh(sat) && co(thuong)) thanh.push("Thân vượng, sát mạnh, thương quan đủ để chế sát.");
      if (co(chinhQ)) pha.push("Thương quan gặp chính quan.");
      if (TN && nhieu(w.tai)) pha.push("Thân nhược lại nhiều tài.");
      if (TV && yeu(thuong) && nhieu(w.an)) pha.push("Thân vượng, thương quan yếu, ấn nhiều đè mất.");
      if (nhieu(w.thuc) && TN && !co(w.an) && manh(w.tai)) thai.push("Thương thực nhiều, thân yếu, không ấn, tài lại mạnh.");
      if (TV && yeu(sat) && manh(w.thuc) && !co(w.tai)) thai.push("Thân vượng, sát yếu, thương thực chế quá mà không có tài.");
      if (TN && manh(w.an)) bat.push("Thân nhược mà ấn mạnh.");
      if (TN && manh(w.tai) && manh(w.quan)) bat.push("Thân nhược, tài và quan nhiều.");
    } else if (k === "thienQuan") {
      if (w.band === "thân vượng") thanh.push("Thân rất vượng, đủ sức ngồi với thất sát.");
      if (TV && manh(w.quan) && co(w.thuc)) thanh.push("Thân vượng, sát càng mạnh, có thực thương chế sát.");
      if (TN && manh(w.quan) && co(w.an)) thanh.push("Thân nhược, sát mạnh, có ấn sinh thân.");
      if (!co(chinhQ) && co(w.quan) && Math.abs(w.quan - w.support) <= 1.2) {
        thanh.push("Nhật chủ và thất sát gần quân bình, không có chính quan hỗn.");
      }
      if (TV && !co(w.an)) pha.push("Thân vượng mà không có ấn.");
      if (manh(w.tai) && !co(w.thuc)) pha.push("Tài sinh sát mà không có thực thương chế.");
      if (TN && manh(w.quan) && !co(w.thuc)) thai.push("Thân nhược, sát rất mạnh, không có thực thương.");
      if (TN && nhieu(w.tai) && nhieu(w.quan)) thai.push("Thân nhược, tài nhiều và sát nhiều.");
      if (manh(w.thuc) && !co(w.tai)) bat.push("Thực thương mạnh mà không có tài.");
      if (TV && manh(w.an)) bat.push("Thân vượng lại ấn mạnh, sát mất chỗ chế.");
    }

    if (cach.kind === "tam" && !thanh.length && !pha.length && !thai.length && !bat.length) {
      bat.push("Can tàng chưa lộ, cách chỉ tạm lấy bản khí nên chưa đủ điều của một chính cách.");
    }
    return finishHealth(thanh, pha, thai, bat);
  }

  function packGod(dm, key, why, extra) {
    const useEl = godEl(dm, key);
    return {
      key,
      name: GOD[key] || key,
      el: useEl,
      why,
      hiEl: mod(useEl + 4, 5),
      kiEl: mod(useEl + 3, 5),
      hau: "",
      theTinh: "",
      ...extra
    };
  }

  function packEl(el, name, why, hiEl, kiEl, extra) {
    return {
      key: "hoa",
      name,
      el,
      why,
      hiEl,
      kiEl,
      hau: "",
      theTinh: "",
      ...extra
    };
  }

  function keyOfEl(dm, el, bag) {
    const keys = ["chinhAn", "thienAn", "chinhQuan", "thienQuan", "chinhTai", "thienTai", "thuc", "thuong", "bi", "kiep"];
    const hits = keys.filter((k) => godEl(dm, k) === el);
    hits.sort((a, b) => (bag?.[b] || 0) - (bag?.[a] || 0));
    return hits[0] || "chinhAn";
  }

  function findBridge(w) {
    const ranked = w.elW
      .map((n, el) => ({ n, el }))
      .sort((a, b) => b.n - a.n);
    const hi = ranked[0];
    const lo = ranked[1];
    if (!hi || hi.n < 1.6 || lo.n < 1.6) return null;
    if (hi.n / lo.n > 1.35) return null;
    const controller = controls(hi.el) === lo.el ? hi.el : controls(lo.el) === hi.el ? lo.el : -1;
    if (controller < 0) return null;
    const victim = controls(controller);
    const el = produces(controller);
    return {
      el,
      why: `${EL[controller]} và ${EL[victim]} là hai hành nặng nhất, ngang sức mà tương khắc. Sách lấy ${EL[el]} làm thông quan: bên khắc sinh ra hành ở giữa, hành ở giữa sinh lại bên bị khắc.`
    };
  }

  function pickKien(w) {
    if (w.tai >= 2.2) return ["bi", "Kiến lộc mà tài quá nhiều. Sách lấy tỷ kiếp làm dụng thần."];
    if (w.tai >= 1.15 && w.ty >= 1.15) return ["chinhQuan", "Kiến lộc, tài nhiều và tỷ kiếp cũng nhiều. Sách lấy quan sát."];
    if (w.quan >= 1.8 && w.thuc >= 1.15) return ["chinhAn", "Kiến lộc, thương thực và quan sát cùng nhiều. Sách lấy ấn."];
    if (w.quan >= 1.8) return ["chinhAn", "Kiến lộc, quan sát quá mạnh. Sách lấy ấn."];
    if (w.quan >= 1.15) return ["chinhTai", "Kiến lộc, quan sát nhiều. Sách lấy tài."];
    if (w.thuc >= 1.15 && w.quan < 0.4) return ["chinhTai", "Kiến lộc, thương thực nhiều mà không có quan sát. Sách lấy tài."];
    if (w.ty >= 1.15) return ["chinhQuan", "Kiến lộc, tỷ kiếp nhiều, nhật nguyên quá vượng. Sách lấy quan sát."];
    if (w.an >= 1.15) return ["chinhTai", "Kiến lộc, ấn nhiều, nhật nguyên quá vượng. Sách lấy tài."];
    return ["thuc", "Kiến lộc làm thân vượng sẵn. Sách lấy thực thương để tiết bớt."];
  }

  function pickKinh(w) {
    if (w.tai >= 0.4 && w.quan >= 0.4 && w.thuc >= 0.4 && w.tai + w.quan + w.thuc >= 2.4) {
      return ["chinhAn", "Kình dương mà tài, quan, thương thực lẫn lộn. Sách lấy ấn."];
    }
    if (w.tai >= 2.2) return ["chinhQuan", "Kình dương, tài quá nhiều. Sách lấy quan sát."];
    if (w.quan >= 1.15) return ["chinhTai", "Kình dương, quan sát nhiều. Sách lấy tài."];
    if (w.thuc >= 1.15) return ["chinhTai", "Kình dương, thương thực nhiều. Sách lấy tài."];
    if (w.ty >= 1.15) return ["chinhQuan", "Kình dương, tỷ kiếp nhiều. Sách lấy quan sát."];
    if (w.an >= 1.15) return ["chinhTai", "Kình dương, ấn nhiều. Sách lấy tài."];
    return ["chinhQuan", "Kình dương làm thân quá vượng. Sách lấy quan sát để chế."];
  }

  function pickBalance(w) {
    if (w.weak) {
      if (w.quan >= w.tai && w.quan >= w.thuc && w.quan >= 1.15) {
        return w.an >= 0.4
          ? ["chinhAn", "Thân nhược, quan sát nhiều. Có ấn thì lấy ấn để hóa quan và sinh thân."]
          : ["bi", "Thân nhược, quan sát nhiều mà không có ấn. Lấy tỷ kiếp đỡ thân."];
      }
      if (w.tai >= w.thuc && w.tai >= 1.15) {
        return w.ty >= 0.4
          ? ["bi", "Thân nhược, tài nhiều. Có tỷ kiếp thì lấy tỷ kiếp để gánh tài."]
          : ["chinhAn", "Thân nhược, tài nhiều mà tỷ kiếp không có. Lấy ấn sinh thân."];
      }
      if (w.thuc >= 1.15) {
        return w.an >= 0.4
          ? ["chinhAn", "Thân nhược, thực thương nhiều. Có ấn thì lấy ấn để chế tiết và sinh thân."]
          : ["bi", "Thân nhược, thực thương nhiều mà không có ấn. Lấy tỷ kiếp bồi thân."];
      }
      return ["chinhAn", "Thân nhược, không có một thần hao nào lấn hẳn. Sách lấy ấn để sinh phù."];
    }
    if (w.strong) {
      if (w.an >= w.ty && w.an >= 1.15) {
        if (w.tai >= 0.4) return ["chinhTai", "Thân vượng, ấn nhiều. Có tài thì lấy tài phá ấn."];
        if (w.quan >= 0.4) return ["chinhQuan", "Thân vượng, ấn nhiều mà không có tài. Lấy quan sát áp thân."];
        return ["thuc", "Thân vượng, ấn nhiều, không tài không quan. Lấy thực thương rút khí."];
      }
      if (w.ty >= 1.15) {
        if (w.quan >= 0.4) return ["chinhQuan", "Thân vượng, tỷ kiếp nhiều. Có quan sát thì lấy quan sát chế thân."];
        if (w.thuc >= 0.4) return ["thuc", "Thân vượng, tỷ kiếp nhiều mà không có quan sát. Lấy thực thương tiết thân."];
        return ["chinhTai", "Thân vượng, tỷ kiếp nhiều, không quan cũng không thực thương. Lấy tài hao thân."];
      }
      if (w.quan >= 0.4 && w.quan >= w.thuc) return ["chinhQuan", "Thân vượng. Lấy quan sát để áp chế."];
      if (w.thuc >= 0.4) return ["thuc", "Thân vượng. Lấy thực thương để tiết khí."];
      return ["chinhTai", "Thân vượng mà quan và thực thương đều mỏng. Lấy tài hao thân."];
    }
    return w.pressure > w.support
      ? ["chinhAn", "Cục gần trung hòa nhưng hơi hụt. Lấy ấn giữ thân."]
      : ["thuc", "Cục gần trung hòa, thân đủ sức. Lấy thực thần cho khí lưu thông."];
  }

  function dieuHau(branch) {
    if (["Tỵ", "Ngọ", "Mùi"].includes(branch)) {
      return "Sinh tháng mùa hạ, cục táo. Sách dùng thủy làm thuốc điều hậu, dù nhật chủ thuộc hành nào.";
    }
    if (["Hợi", "Tý", "Sửu"].includes(branch)) {
      return "Sinh tháng mùa đông, cục hàn. Sách dùng hỏa làm thuốc điều hậu, dù nhật chủ thuộc hành nào.";
    }
    if (["Thìn", "Tuất"].includes(branch)) {
      return "Tháng cuối xuân hoặc cuối thu, thổ giao mùa. Hàn ấm chưa lệch hẳn, dụng thần vẫn theo sinh phù và áp chế.";
    }
    return "Sinh tháng xuân hoặc thu, hàn ấm vừa. Không bắt buộc thủy hay hỏa; dụng thần theo sinh phù và áp chế.";
  }

  function theTinh(dm, season) {
    const text = {
      "0|xuân": "Mộc mùa xuân còn hơi lạnh. Hỏa vừa để ấm, thủy vừa để nhuận thì mới thành; thủy nhiều thì úng, thổ dày thì rễ bí.",
      "0|hạ": "Mộc mùa hạ cần thủy tưới. Hỏa nhiều thì cháy, thổ dày là nạn, kim chỉ nên yếu.",
      "0|thu": "Mộc đầu thu cần thủy và thổ nuôi. Giữa thu cần kim vừa để thành quả. Cuối thu thủy thịnh thì trôi.",
      "0|đông": "Mộc mùa đông cần thổ nuôi và hỏa sưởi. Thủy nhiều thì chìm. Gặp tử tuyệt thì sức rất mỏng.",
      "1|xuân": "Hỏa mùa xuân được mộc sinh, dễ bốc. Mộc đừng quá vượng; nếu hỏa đã cháy thì cần thủy hòa, thủy cũng đừng nhiều.",
      "1|hạ": "Hỏa mùa hạ đang lệnh. Cần thủy chế bớt kẻo tự hại. Mộc trợ được, nhưng thiếu thủy thì kim khô và thổ bị nung.",
      "1|thu": "Hỏa mùa thu đã lắng. Mộc làm sáng lại. Thủy dễ dập, thổ nhiều thì che, kim nhiều thì cướp uy.",
      "1|đông": "Hỏa mùa đông hao. Cần mộc và hỏa khác trợ. Thủy xung thì phải có thổ chặn. Kim mùa này hỏa khắc không nổi.",
      "2|xuân": "Thổ mùa xuân cô, mộc đang vượng. Cần hỏa sinh và thổ khác đỡ. Sợ mộc khắc và thủy cuốn. Kim chế mộc thì đỡ, kim quá thì thổ bị tiết.",
      "2|hạ": "Thổ mùa hạ khô. Thủy lớn để nhuận thì tốt, hỏa vượng thì càng khô. Thổ đã cứng thì mộc mới có việc.",
      "2|thu": "Thổ mùa thu sinh kim, mẹ suy con vượng. Kim nhiều thì thổ kiệt. Thủy mạnh là sợ. Hỏa dù thịnh chưa đáng ngại.",
      "2|đông": "Thổ mùa đông ngoài lạnh trong còn ấm. Thủy mạnh thêm tốt, hỏa thịnh thì phồn, gặp thổ khác thì bền.",
      "3|xuân": "Kim mùa xuân còn lạnh và mềm. Hỏa để luyện thì quý, thổ sinh thì tốt. Thủy nhiều hóa vô dụng, mộc mạnh thì kim vụn.",
      "3|hạ": "Kim mùa hạ mềm. Thủy chế bớt hỏa là quý, hỏa nhiều thì xấu. Thổ dày vùi kim, thổ mỏng thì kim lớn được.",
      "3|thu": "Kim mùa thu đang lệnh. Cần hỏa luyện mới thành đồ. Thổ nuôi, thủy làm sáng, mộc để kim có việc. Kim quá cường thì dễ gãy.",
      "3|đông": "Kim mùa đông lạnh. Thủy vượng thì có nạn chìm. Thổ chế thủy, hỏa sưởi, kim khác phù. Có cả hỏa và thổ thì khí mới thông.",
      "4|xuân": "Thủy mùa xuân dễ tản. Có thổ thì đỡ tràn, không thổ thì chảy mất. Kim phù vừa phải. Hỏa để chế nhưng đừng mạnh. Mộc được thủy tưới thì tốt.",
      "4|hạ": "Thủy mùa hạ ngoài còn trong đã hụt. Cần thủy khác và kim sinh. Sợ hỏa vượng. Mộc quá thì thủy bị tiết, thổ nặng thì nguồn tắc.",
      "4|thu": "Thủy mùa thu được kim sinh, hai bên cùng vượng. Thổ vượng thì đục. Hỏa và mộc vừa thì thủy thêm việc, thủy quá thì phải có thổ ngăn.",
      "4|đông": "Thủy mùa đông đang lệnh. Hỏa để giải hàn. Thổ nhiều thì dòng bị chặn. Kim nhiều thì thủy mất nghĩa. Thủy đã mạnh thì cần thổ làm bờ."
    };
    return text[`${dm}|${season}`] || "";
  }

  function applySeason(use, w, chart) {
    const branch = chart.columns[1]?.pillar?.branch || "";
    use.hau = dieuHau(branch);
    use.theTinh = theTinh(w.dm, w.seasonName);
    const ha = branch === "Tỵ" || branch === "Ngọ";
    const dong = branch === "Hợi" || branch === "Tý";
    if (ha && use.el === 1 && w.elW[4] >= 0.4) {
      const key = keyOfEl(w.dm, 4, w.bag);
      const next = packGod(w.dm, key, `${use.why} Tháng hạ mà dụng thần lại là hỏa, trùng cái đang dư. Trong lá có thủy, sách chuyển dụng thần sang thủy để điều hậu.`);
      next.hau = use.hau;
      next.theTinh = use.theTinh;
      return next;
    }
    if (dong && use.el === 4 && w.elW[1] >= 0.4) {
      const key = keyOfEl(w.dm, 1, w.bag);
      const next = packGod(w.dm, key, `${use.why} Tháng đông mà dụng thần lại là thủy, trùng cái đang dư. Trong lá có hỏa, sách chuyển dụng thần sang hỏa để điều hậu.`);
      next.hau = use.hau;
      next.theTinh = use.theTinh;
      return next;
    }
    return use;
  }

  function pickUseful(w, cach) {
    const dm = w.dm;
    let use;
    if (cach?.kind === "hoa") {
      use = packEl(
        cach.el,
        cach.name,
        `${cach.name}: can ngày đã hóa, luận theo hành ${EL[cach.el]}. Dụng thần là chính hành ấy.`,
        mod(cach.el + 4, 5),
        mod(cach.el + 3, 5)
      );
    } else if (cach?.kind === "chuyen") {
      use = packEl(
        cach.el,
        cach.name,
        `${cach.name}: vượng hành nào thì lấy hành ấy. Không có thì lấy hành sinh nó. Rất kỵ ${EL[mod(cach.el + 3, 5)]}.`,
        mod(cach.el + 4, 5),
        mod(cach.el + 3, 5)
      );
    } else if (cach?.kind === "tung") {
      if (cach.name === "Tùng tài") {
        use = packGod(dm, "chinhTai", "Tùng tài thì lấy tài. Thương thực sinh tài thì càng tốt. Kỵ tỷ kiếp và ấn.");
        use.kiEl = dm;
      } else if (cach.name === "Tùng sát") {
        use = packGod(dm, "thienQuan", "Tùng sát thì lấy sát. Tài sinh sát thì tốt. Kỵ tỷ kiếp, ấn và thực thương.");
        use.kiEl = produces(dm);
      } else if (cach.name === "Tùng nhi") {
        use = packGod(dm, "thuc", "Tùng nhi thì lấy thực thương. Có tài càng tốt. Tối kỵ ấn.");
      } else if (cach.name === "Tùng tỷ") {
        use = packGod(dm, "bi", "Tùng tỷ thì lấy tỷ kiếp. Kỵ quan sát. Gặp tài lại càng kỵ vì tỷ tranh tài.");
        use.kiEl = controls(dm);
      } else {
        use = packGod(dm, "chinhAn", "Tùng ấn thì lấy ấn và tỷ. Tài, quan, thực thương đều là thứ phá cục.");
        use.kiEl = controls(dm);
      }
    } else if (cach?.kind === "ngoai" && cach.name === "Kiến lộc") {
      const picked = pickKien(w);
      use = packGod(dm, picked[0], picked[1]);
    } else if (cach?.kind === "ngoai") {
      const picked = pickKinh(w);
      use = packGod(dm, picked[0], picked[1]);
    } else {
      const picked = pickBalance(w);
      use = packGod(dm, picked[0], picked[1]);
      if (cach?.kind === "chinh" || cach?.kind === "tam") {
        const bridge = findBridge(w);
        if (bridge && use.el !== bridge.el) {
          const key = keyOfEl(dm, bridge.el, w.bag);
          use = packGod(dm, key, bridge.why);
          use.key = "thong";
          use.name = `thông quan ${EL[bridge.el]}`;
        }
      }
    }
    return use;
  }

  function pillarLine(col, gender) {
    const key = col.shiShenKey;
    const name = col.shiShen?.name || GOD[key] || "—";
    const where = col.label;
    const map = {
      bi: `${where} là ${name}: anh em, bạn cùng phe có mặt, vừa trợ thân vừa dễ chia tài.`,
      kiep: `${where} là ${name}: cạnh tranh rõ, được người cùng loại giúp nhưng cũng dễ hao của.`,
      thuc: `${where} là ${name}: tài hoa, ăn nói, con cái và sự hưởng thụ đi từ chỗ này.`,
      thuong: `${where} là ${name}: thông minh sắc, dễ chống khuôn phép; có tài thì cũng dễ va chạm.`,
      thienTai: `${where} là ${name}: tiền bạc linh động, làm ăn bên ngoài, không phải lộc ngồi một chỗ.`,
      chinhTai: gender === "nu"
        ? `${where} là ${name}: của cải chính danh, sự chăm chỉ; với nữ đây là chỗ cha và việc nhà.`
        : `${where} là ${name}: lộc chính và người vợ trong cách nhìn cổ, nghề ổn hơn là đầu cơ.`,
      thienQuan: gender === "nu"
        ? `${where} là ${name}: áp lực, quyền và người bạn đời mạnh; hợp thì oai, lệch thì mệt.`
        : `${where} là ${name}: quyền lực và áp lực cùng đến, hợp việc quyết đoán hơn là chức nhàn.`,
      chinhQuan: gender === "nu"
        ? `${where} là ${name}: kỷ luật, danh vị, và người hôn phối theo cách cổ.`
        : `${where} là ${name}: công danh, chức trách, hợp môi trường có phép tắc.`,
      thienAn: `${where} là ${name}: học lệch chính quy, quý nhân bất ngờ, mẹ hoặc người đỡ đầu không đi đường thẳng.`,
      chinhAn: `${where} là ${name}: học vấn, giấy tờ, mẹ và sự che chở.`,
      nhat: `${where} là nhật chủ ${col.pillar?.text || ""}, trung tâm để xét vượng nhược.`
    };
    return map[key] || `${where}: ${name}.`;
  }

  function whereGods(chart, keys) {
    const labels = [];
    (chart.columns || []).forEach((col) => {
      if (keys.includes(col.shiShenKey)) labels.push(`trụ ${col.label.toLowerCase()} (${col.pillar?.text || ""})`);
      (col.hidden || []).forEach((h) => {
        if (keys.includes(h.shiShenKey)) {
          labels.push(`tàng ${h.stemOnly} ở trụ ${col.label.toLowerCase()}`);
        }
      });
    });
    return labels;
  }

  function place(chart, keys, fallback) {
    const found = whereGods(chart, keys);
    if (!found.length) return fallback;
    return found.slice(0, 3).join(", ");
  }

  function elementUse(el) {
    return [
      "Mộc hợp hướng đông, việc học, gỗ, giấy tờ và sự khởi đầu.",
      "Hỏa hợp hướng nam, việc sáng, lễ nghi, năng lượng và chỗ đông người.",
      "Thổ hợp trung cung, nhà đất, kho, vai trò đứng giữa hai bên.",
      "Kim hợp hướng tây, kỷ luật, kim khí, quyết đoán và việc cần phép.",
      "Thủy hợp hướng bắc, lưu thông, chữ nghĩa, đi lại và mưu tính."
    ][el] || "";
  }

  function section(title, paragraphs) {
    return { title, paragraphs };
  }

  function faceBlocks(chart, w, use) {
    const g = chart.gender === "nu" ? "nu" : "nam";
    const taiPlace = place(chart, GROUP.tai, "không thấy tài tinh nổi trên bốn trụ");
    const quanPlace = place(chart, GROUP.quan, "không thấy quan sát nổi trên bốn trụ");
    const anPlace = place(chart, GROUP.an, "ấn không ngồi thành một trụ");
    const tyPlace = place(chart, GROUP.ty, "tỷ kiếp không thành thế");
    const thucPlace = place(chart, GROUP.thuc, "thực thương không thành thế");
    const out = [];

    const tai = [];
    if (w.tai < 0.45) {
      tai.push(`Tài tinh mỏng, ${taiPlace}. Lá gốc không lấy tiền bạc làm mặt chính. Muốn khá phải đợi vận hoặc năm mang hành ${EL[controls(w.dm)]}, và năm đó không phá dụng thần.`);
      tai.push("Khi tài chưa có gốc, làm nghề đều và giữ vốn chắc hơn là mở rộng liên tục.");
    } else if (w.weak) {
      tai.push(`Tài có mặt tại ${taiPlace}, nhưng thân đang yếu nên chưa gánh hết. Tiền dễ đi qua tay: thấy việc, nhận việc, rồi hao vì không đủ sức giữ.`);
      tai.push("Hợp chờ vận tỷ kiếp hoặc ấn đỡ thân rồi mới ôm việc lớn. Tài đến một mình, thân hụt, thì của khó thành của mình.");
    } else {
      tai.push(`Tài có mặt tại ${taiPlace}, thân đủ sức gánh. Lộc đến từ việc mình đứng ra làm, không phải từ chỗ trông người khác chia.`);
      tai.push(w.tai > 2
        ? "Tài nhiều. Giỏi gom nhưng cũng dễ ôm quá nhiều mối một lúc. Chọn một nghề chính, để mối phụ ở vòng ngoài."
        : "Tài vừa sức. Giữ một đường làm ăn ổn định sẽ bền hơn là đổi nghề theo từng năm.");
    }
    out.push(section("Tài vận", tai));

    const quan = [];
    if (w.quan < 0.45) {
      quan.push(`Quan sát mỏng, ${quanPlace}. Công danh không phải trục sẵn của lá gốc. Có thể đứng bằng tài hoặc bằng nghề tay, không nhất thiết bằng chức.`);
    } else if (w.weak && w.quan > 1.2) {
      quan.push(`Quan sát nặng tại ${quanPlace}, thân lại yếu. Chức trách dễ thành áp lực: việc đến nhiều hơn sức chịu, dễ mắc lỗi vì gắng.`);
      quan.push("Kỵ nhận vai quá lớn khi vận chưa trợ thân. Có ấn hóa quan thì áp lực ấy mới thành danh.");
    } else {
      quan.push(`Quan sát có lực tại ${quanPlace}, thân chịu được. Hợp chỗ có phép tắc, có người trên, có việc rõ người chịu trách nhiệm.`);
      quan.push(w.thuc > w.quan
        ? "Thực thương cũng mạnh. Miệng và tài hoa dễ chạm vào khuôn phép. Muốn giữ chức thì bớt chống, lấy tài hoa phục vụ việc chứ không phải để cãi."
        : "Quan không bị thực thương lấn. Danh dễ đi theo đường ngay hơn là đường phá cách.");
    }
    out.push(section(g === "nu" ? "Quan vận và danh vị" : "Quan vận", quan));

    const hon = [];
    if (g === "nu") {
      hon.push(w.quan > 0.6
        ? `Hôn nhân nữ xét ở quan sát, hiện thấy tại ${quanPlace}. Một quan thanh, thân không quá yếu, thì dễ một mối chính.`
        : "Quan tinh nhạt. Duyên không nằm sẵn trên lá gốc, thường đến khi vận quan hoặc năm quan xuất hiện.");
      hon.push(w.thuc > 1 && w.quan > 0.5
        ? "Thương quan gặp quan: dễ lời qua tiếng lại với người bạn đời, hoặc kết muộn vì không chịu khuôn. Có ấn ở giữa thì đỡ."
        : "Ít thế thương quan phá quan. Nếu kết, mối chính đỡ bị chính mình phá.");
    } else {
      hon.push(w.tai > 0.6
        ? `Hôn nhân nam xét ở tài tinh, hiện thấy tại ${taiPlace}. Tài ngồi vững và thân gánh được thì việc vợ và việc nhà cùng đi.`
        : "Tài tinh nhạt. Duyên vợ không phải mặt mạnh của lá gốc; xem vận tài đến mới luận từng đoạn.");
      hon.push(w.ty > 1.4 && w.tai > 0.5
        ? "Tỷ kiếp đông mà tài cũng có. Dễ tranh, dễ chia, người thứ ba hoặc bạn bè xen vào việc nhà. Của chung và của riêng nên tách."
        : "Tỷ kiếp không lấn tài. Mối chính đỡ bị anh em hoặc bạn cùng phe kéo lệch.");
    }
    out.push(section("Hôn nhân", hon));

    const me = [];
    if (w.an > 0.8) {
      me.push(`Ấn có mặt tại ${anPlace}. Mẹ, thầy, bằng cấp hoặc người đỡ đầu thực sự tham gia vào đời. Nhờ người trên và nhờ chữ thì được việc.`);
      me.push(w.an > 2.2
        ? "Ấn nhiều quá thì dễ học mãi, nghĩ mãi, ra việc chậm, hoặc ỷ vào người đỡ. Ấn là chỗ dựa, không phải chỗ ở lì."
        : "Ấn vừa. Học một nghề cho vững rồi đem ra làm, hơn là đổi môn liên tục.");
    } else {
      me.push(`Ấn mỏng, ${anPlace}. Ít chỗ dựa bằng gia phong hay bằng cấp. Việc do mình đứng ra thì hợp hơn là chờ người trên sắp.`);
    }
    out.push(section("Cha mẹ và chỗ dựa", me));

    const ae = [];
    if (w.ty > 1.3) {
      ae.push(`Tỷ kiếp đông tại ${tyPlace}. Anh em, cộng sự nhiều. Được việc khi cần người đứng cùng, hao của khi cùng tranh một mối lợi.`);
      ae.push("Hợp tác thì được, nhưng phần phải rõ. Không gom tiền chung một túi mà không ai cầm sổ.");
    } else if (w.ty < 0.4) {
      ae.push("Tỷ kiếp ít. Anh em không phải chỗ nhờ chính. Một mình quyết thì hơn là chia năm xẻ bảy.");
    } else {
      ae.push(`Tỷ kiếp vừa, thấy tại ${tyPlace}. Anh em có mặt nhưng không lấn nhật chủ. Nhờ được việc nhỏ, không giao cả vận mệnh cho họ.`);
    }
    out.push(section("Anh em, bạn bè", ae));

    const con = [];
    if (w.thuc > 0.8) {
      con.push(`Thực thương có lực tại ${thucPlace}. Con cái, tay nghề và sự biểu đạt cùng một gốc. Có cái để dạy, có cái để khoe, cũng có cái để va chạm.`);
      con.push(g === "nu" && w.quan > 0.6
        ? "Nữ mà thực thương mạnh, quan cũng có: con dễ gắn với mẹ, danh và chồng thì cần nhường chứ không nên dùng tài hoa để áp."
        : "Muốn con cái và danh cùng yên thì đừng để thực thương phá quan trong những năm đang cầu chức.");
    } else {
      con.push("Thực thương mỏng. Con cái không phải trục nổi của lá gốc. Việc con đến muộn hoặc đến ít thì không lấy đó làm lỗi của vận.");
    }
    out.push(section("Con cái", con));
    return out;
  }

  function godKey(daySi, si) {
    if (daySi == null || si == null) return "";
    const me = STEM_EL[daySi];
    const ot = STEM_EL[si];
    const same = (daySi % 2) === (si % 2);
    const diff = mod(ot - me, 5);
    if (diff === 0) return same ? "bi" : "kiep";
    if (diff === 1) return same ? "thuc" : "thuong";
    if (diff === 2) return same ? "thienTai" : "chinhTai";
    if (diff === 3) return same ? "thienQuan" : "chinhQuan";
    return same ? "thienAn" : "chinhAn";
  }

  function yearPillar(year) {
    const si = mod(year - 4, 10);
    const bi = mod(year - 4, 12);
    const stems = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const branches = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    return {
      year,
      stem: stems[si],
      branch: branches[bi],
      stemIdx: si,
      text: `${stems[si]} ${branches[bi]}`,
      el: STEM_EL[si],
      elName: EL[STEM_EL[si]]
    };
  }

  function toneOf(item, use, kind) {
    if (!item || item.el == null) return "chưa đủ can chi để so với dụng thần.";
    if (item.el === use.el) return "Đúng dụng thần. Nên tiến việc đã chọn, không mở thêm thứ phá cục.";
    if (item.el === use.hiEl) return "Là hỉ thần, sinh cho dụng thần. Việc đang làm dễ xuôi hơn lúc bình thường.";
    if (item.el === use.kiEl) return "Là kị thần, khắc dụng thần. Nên giữ, thu, không nhận việc lớn chỉ vì thấy có cửa.";
    return kind === "dv"
      ? "Không nâng cũng không phá dụng thần rõ. Mười năm này giữ việc đang có."
      : "Không nâng cũng không phá dụng thần rõ. Cứ việc đang có mà làm, đừng đổi hướng vì một năm.";
  }

  function describeLuck(item, w, use, kind) {
    if (!item) return "";
    const key = godKey(w.daySi, item.stemIdx);
    const god = GOD[key] || "một thần";
    const label = item.text || `${item.stem || ""} ${item.branch || ""}`.trim();
    const head = kind === "dv"
      ? `Đại vận ${item.label || ""} · ${label}`
      : `Năm ${item.year || ""} · ${label}`;
    const branchEl = BRANCH_CMD[item.branch];
    const branchNote = branchEl == null
      ? ""
      : ` Chi ${item.branch} thuộc ${EL[branchEl]}.`;
    return `${head} mang ${god} (${item.elName || EL[item.el] || ""}). ${toneOf(item, use, kind)}${branchNote}`;
  }

  function pickDaiVan(chart, age) {
    const list = Array.isArray(chart.daiVan) ? chart.daiVan : (chart.daiVan?.list || []);
    if (!list.length) return { list, cur: null, next: null };
    const cur = list.find((d) => age >= d.age0 && age <= d.age1) ||
      list.find((d) => age < d.age0) ||
      list[list.length - 1];
    const idx = list.indexOf(cur);
    return { list, cur, next: idx >= 0 ? list[idx + 1] : null };
  }

  function html(chart) {
    if (!chart?.dayMaster || !chart.columns) {
      return `<section class="bt-luan"><h3>Luận giải Bát tự</h3><p>Chưa đủ lá số để luận.</p></section>`;
    }
    const w = weigh(chart);
    w.daySi = chart.dayMaster.stemIdx;
    const cach = detectCach(chart, w);
    const health = cachHealth(cach, w, chart);
    const use = applySeason(pickUseful(w, cach), w, chart);
    const day = chart.dayMaster;
    const rootText = w.roots >= 2
      ? `có căn ở ${w.roots} chi`
      : w.roots === 1
        ? "có một căn"
        : "không thấy căn rõ trong bốn chi";
    const bandText = {
      "thân vượng": "thân vượng, sức mạnh hơn chỗ để tiết và để chế",
      "thân thiên vượng": "thân thiên vượng, hơi thừa sức",
      "thân nhược": "thân nhược, sức dưới mức cần để gánh quan và tài",
      "thân thiên nhược": "thân thiên nhược, hơi hụt",
      "trung hòa": "gần trung hòa, không thái quá cũng không quá hụt"
    }[w.band];

    const tam = [
      w.dacLenh ? "đắc lệnh" : "thất lệnh",
      w.dacDia ? "đắc địa" : "thất địa",
      w.dacThe ? "đắc thế" : "thất thế"
    ].join(", ");
    const healthLines = [
      ["Điều thành", health.thanh],
      ["Điều phá", health.pha],
      ["Thái quá", health.thai],
      ["Bất cập", health.bat]
    ].filter((row) => row[1].length)
      .map((row) => `${row[0]}: ${row[1].join(" ")}`)
      .join(" ");

    let birth = Number(chart.birthYear);
    if (!birth && chart.solarText) {
      const m = String(chart.solarText).match(/(19|20)\d{2}/);
      if (m) birth = Number(m[0]);
    }
    const yearNow = new Date().getFullYear();
    const ageNow = birth ? yearNow - birth + 1 : 0;
    const picked = pickDaiVan(chart, ageNow);
    const thisYear = yearPillar(yearNow);
    const nextYear = yearPillar(yearNow + 1);

    const heavy = [
      ["quan sát", w.quan],
      ["tài", w.tai],
      ["ấn", w.an],
      ["tỷ kiếp", w.ty],
      ["thực thương", w.thuc]
    ].sort((a, b) => b[1] - a[1]);
    const heavyText = heavy.filter((x) => x[1] >= 0.8).map((x) => x[0]).join(", ") || "không có thần nào lấn hẳn";

    const pillars = chart.columns.map((col) => {
      const hidden = (col.hidden || [])
        .map((h) => `${h.stemOnly} là ${h.shiShen?.name || GOD[h.shiShenKey] || ""}`)
        .join("; ");
      const ts = col.truongSinh ? ` Nhật chủ gặp chi này ở vòng ${col.truongSinh}.` : "";
      return `<p><strong>${esc(col.label)} · ${esc(col.pillar?.text || "")}</strong>. ${esc(pillarLine(col, chart.gender))} Tàng can: ${esc(hidden || "—")}.${esc(ts)}</p>`;
    }).join("");

    const luckBits = [];
    if (picked.cur) {
      luckBits.push(describeLuck(picked.cur, w, use, "dv"));
      luckBits.push(ageNow
        ? `Năm nay tính tuổi mụ khoảng ${ageNow}, đang nằm trong vận này.`
        : "Đang lấy vận gần nhất trên lá vì chưa chốt được tuổi.");
    } else {
      luckBits.push("Lá chưa kèm danh sách đại vận, nên chưa luận từng vận 10 năm.");
    }
    if (picked.next) {
      luckBits.push(`Vận kế tiếp ${describeLuck(picked.next, w, use, "dv").replace(/^Đại vận /, "")}`);
    }
    luckBits.push(describeLuck(thisYear, w, use, "ln"));
    luckBits.push(`Năm sau, ${describeLuck(nextYear, w, use, "ln").replace(/^Năm \d+ · /, "")}`);

    const faces = faceBlocks(chart, w, use).map((block) => `
        <section>
          <h4>${esc(block.title)}</h4>
          ${block.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        </section>`).join("");

    return `
      <article class="bt-luan" aria-label="Luận giải Bát tự">
        <header class="bt-luan-head">
          <h3>Luận giải Bát tự</h3>
          <p>Theo chương 9 và 10, Tử Bình của Trúc Lâm Tử. Vượng nhược xét bằng đắc lệnh, đắc địa, đắc thế. Cách cục xét trước, rồi thành hay phá, rồi mới chọn dụng thần. Đây là hướng đọc lá, không phải lời khẳng định từng việc.</p>
        </header>
        <section>
          <h4>Nhật chủ</h4>
          <p>${esc(day.stem)} ${esc(day.elName)} (${day.yang ? "Dương" : "Âm"}) ${esc(bandText)}. Ba chỗ xét: ${esc(tam)}. Đắc lệnh là chi tháng đúng hành nhật chủ. Đắc địa là có chi ở trường sinh, quan đới, lâm quan hoặc đế vượng. Đắc thế là thiên can khác có tỷ kiếp hoặc ấn. ${esc(w.seasonText)}, ${esc(rootText)}. Trên lá, phần nổi là ${esc(heavyText)}.</p>
          <p>${w.roots >= 2
            ? "Có căn ở nhiều chi thì sức không phải sức nổi. Gặp vận khắc vẫn đứng được, miễn là dụng thần không bị phá cùng lúc."
            : w.roots === 1
              ? "Chỉ một căn. Sức có chỗ tựa nhưng không dư. Vận phá đúng chi có căn thì lá yếu đi rõ."
              : "Không thấy căn. Sức chủ yếu nhờ thiên can phù lên, gặp vận khắc can ấy thì dễ hụt."}</p>
        </section>
        <section>
          <h4>Cách cục</h4>
          <p><strong>${esc(cach.name)}</strong>. ${esc(cach.via)}</p>
          <p>Sách xét cách này là <strong>${esc(health.label)}</strong>. ${esc(healthLines || "Chưa khớp một điều thành, phá, thái quá hay bất cập nào.")}</p>
        </section>
        <section>
          <h4>Dụng thần</h4>
          <p>${esc(use.why)} Dụng thần lấy hành <strong>${esc(EL[use.el])}</strong>${use.key === "hoa" || use.key === "thong" || use.key === "chuyen" ? "" : `, trên thập thần là ${esc(use.name)}`}. Hỉ thần là <strong>${esc(EL[use.hiEl])}</strong> vì sinh cho dụng thần. Kị thần là <strong>${esc(EL[use.kiEl])}</strong> vì khắc dụng thần.</p>
          <p>${esc(use.hau)} ${esc(use.theTinh)}</p>
          <p>${esc(elementUse(use.el))} Những năm tháng thấy ${esc(EL[use.el])} hoặc ${esc(EL[use.hiEl])} thì nên làm. Những năm thấy ${esc(EL[use.kiEl])} thì thu lại.</p>
        </section>
        <section>
          <h4>Bốn trụ</h4>
          ${pillars}
        </section>
        <section>
          <h4>Đại vận và lưu niên</h4>
          ${luckBits.map((p) => `<p>${esc(p)}</p>`).join("")}
        </section>
        ${faces}
      </article>`;
  }

  window.BatTuLuan = { html, weigh, pickUseful };
})();
