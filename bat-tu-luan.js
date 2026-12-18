/* Luận Bát tự theo Tử Bình (Trúc Lâm Tử): thân vượng/nhược, dụng thần cân bằng,
   bốn trụ, đại vận, lưu niên, và các mặt tài — quan — hôn nhân — lục thân.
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
    let seasonText = "tháng không rõ lệnh";
    if (cmd === dm) {
      season = 16;
      seasonText = "đắc lệnh tháng";
    } else if (cmd === mod(dm + 4, 5)) {
      season = 12;
      seasonText = "tháng sinh cho nhật chủ";
    } else if (cmd === mod(dm + 3, 5)) {
      season = -8;
      seasonText = "tháng khắc nhật chủ";
    } else if (cmd === produces(dm)) {
      season = -3;
      seasonText = "tháng là chỗ nhật chủ tiết ra";
    } else {
      season = -4;
      seasonText = "tháng là tài, nhật chủ phải hao sức";
    }

    let roots = 0;
    cols.forEach((col) => {
      if ((col.hidden || []).some((h) => h.el === dm)) roots += 1;
    });

    const score = 10 + season + support * 4.2 - pressure * 3.4 + roots * 3.2;
    let band = "trung hòa";
    if (score >= 34) band = "thân vượng";
    else if (score >= 22) band = "thân thiên vượng";
    else if (score <= 6) band = "thân nhược";
    else if (score <= 14) band = "thân thiên nhược";

    return {
      dm,
      bag,
      ty,
      an,
      thuc,
      tai,
      quan,
      support,
      pressure,
      season,
      seasonText,
      roots,
      score,
      band,
      strong: band === "thân vượng" || band === "thân thiên vượng",
      weak: band === "thân nhược" || band === "thân thiên nhược"
    };
  }

  function pickUseful(w) {
    const dm = w.dm;
    let key = "chinhAn";
    let why = "";
    if (w.weak) {
      if (w.quan >= w.tai && w.quan >= w.thuc && w.quan > 0.8) {
        key = w.an > 0.4 ? "chinhAn" : "bi";
        why = key === "chinhAn"
          ? "Nhật chủ yếu, quan sát nặng. Lấy ấn làm dụng thần để tiết quan và sinh thân."
          : "Nhật chủ yếu, quan sát nặng mà ấn không có lực. Lấy tỷ kiếp làm dụng thần để đỡ thân.";
      } else if (w.tai >= w.thuc && w.tai > 0.8) {
        key = w.ty > 0.4 ? "bi" : "chinhAn";
        why = key === "bi"
          ? "Tài nhiều thân yếu. Lấy tỷ kiếp làm dụng thần để gánh tài và giúp nhật chủ."
          : "Tài nhiều thân yếu, tỷ kiếp không đáng kể. Lấy ấn để sinh thân và hóa tài.";
      } else if (w.thuc > 0.8) {
        key = "chinhAn";
        why = "Thực thương tiết thân quá mức. Lấy ấn làm dụng thần để chế thực thương và nuôi nhật chủ.";
      } else {
        key = "chinhAn";
        why = "Thân yếu, cần được sinh. Lấy ấn làm dụng thần; tỷ kiếp là hỉ thần phụ lực.";
      }
    } else if (w.strong) {
      if (w.an >= w.ty && w.an > 1.2) {
        key = "chinhTai";
        why = "Thân vượng lại thêm ấn. Lấy tài làm dụng thần để hao ấn, kéo cục về quân bình.";
      } else if (w.ty >= 1.6) {
        key = w.quan > 0.3 ? "chinhQuan" : "thuc";
        why = key === "chinhQuan"
          ? "Tỷ kiếp đông, thân vượng. Lấy quan sát làm dụng thần để chế thân."
          : "Tỷ kiếp đông mà quan sát không có lực. Lấy thực thương để tiết thân, rồi mới sinh tài.";
      } else {
        key = w.thuc >= w.quan ? "thuc" : "chinhQuan";
        why = key === "thuc"
          ? "Thân thiên vượng. Lấy thực thần để tiết khí, giữ cho cục không thái quá."
          : "Thân thiên vượng. Lấy chính quan để chế, thân có chỗ dùng thì mới thành việc.";
      }
    } else {
      key = w.pressure > w.support ? "chinhAn" : "thuc";
      why = key === "chinhAn"
        ? "Cục gần trung hòa nhưng hơi hụt sức. Giữ ấn làm dụng thần để thân không bị hao."
        : "Cục gần trung hòa, thân đủ sức. Lấy thực thần làm dụng thần để khí lưu thông.";
    }

    const useEl = godEl(dm, key);
    const hiEl = mod(useEl + 4, 5);
    const kiEl = mod(useEl + 3, 5);
    return { key, name: GOD[key], el: useEl, why, hiEl, kiEl };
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
    const use = pickUseful(w);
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

    const seasonHot = ["Tỵ", "Ngọ", "Mùi"].includes(chart.columns[1]?.pillar?.branch);
    const seasonCold = ["Hợi", "Tý", "Sửu"].includes(chart.columns[1]?.pillar?.branch);
    let hau = "";
    if (seasonHot && use.el !== 4) {
      hau = " Sinh tháng nóng, thủy là yếu tố điều hậu đáng kể khi cục khô hỏa.";
    } else if (seasonCold && use.el !== 1) {
      hau = " Sinh tháng lạnh, hỏa là yếu tố điều hậu đáng kể khi cục hàn.";
    }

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
          <p>Theo Tử Bình · dụng thần lấy sự cân bằng của nhật chủ. Đây là hướng đọc lá, không phải lời khẳng định từng việc.</p>
        </header>
        <section>
          <h4>Nhật chủ</h4>
          <p>${esc(day.stem)} ${esc(day.elName)} (${day.yang ? "Dương" : "Âm"}) ${esc(bandText)}. ${esc(w.seasonText)}, ${esc(rootText)}. Trên lá, phần nổi là ${esc(heavyText)}. Trợ thân là tỷ kiếp với ấn; hao thân là thực thương, tài và quan sát. Thế lá lệch về ${w.strong ? "phía trợ, thân có sức nhưng cần chỗ tiết hoặc chỗ chế" : w.weak ? "phía hao, thân cần được sinh hoặc được đỡ trước khi gánh việc" : "thế gần đều, giữ trung đạo, đừng đẩy một thần lên quá cao"}.</p>
          <p>${w.roots >= 2
            ? "Có căn ở nhiều chi thì sức không phải sức nổi. Gặp vận khắc vẫn đứng được, miễn là dụng thần không bị phá cùng lúc."
            : w.roots === 1
              ? "Chỉ một căn. Sức có chỗ tựa nhưng không dư. Vận phá đúng chi có căn thì lá yếu đi rõ."
              : "Không thấy căn. Sức chủ yếu nhờ thiên can phù lên, gặp vận khắc can ấy thì dễ hụt."}</p>
        </section>
        <section>
          <h4>Dụng thần</h4>
          <p>${esc(use.why)} Dụng thần lấy hành <strong>${esc(EL[use.el])}</strong>, trên thập thần là ${esc(use.name)}. Hỉ thần là <strong>${esc(EL[use.hiEl])}</strong> vì sinh cho dụng thần. Kị thần là <strong>${esc(EL[use.kiEl])}</strong> vì khắc dụng thần.${esc(hau)}</p>
          <p>${esc(elementUse(use.el))} Những năm tháng thấy ${esc(EL[use.el])} hoặc ${esc(EL[use.hiEl])} thì nên làm. Những năm thấy ${esc(EL[use.kiEl])} thì thu lại, không lấy một cơ hội ngắn để đổi cả hướng.</p>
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
