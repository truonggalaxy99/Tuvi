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

  function faceBlocks(chart, w, use) {
    const g = chart.gender;
    const lines = [];
    if (w.tai > 1.2 && w.weak) {
      lines.push("Tài có mặt nhưng thân chưa gánh nổi. Tiền dễ thấy mà khó giữ, phải chờ vận tỷ kiếp hoặc ấn thì mới gom được.");
    } else if (w.tai > 1.2 && w.strong) {
      lines.push("Thân đủ sức gánh tài. Lộc đến từ việc mình làm chủ được, không phải từ chỗ trông người khác.");
    } else if (w.tai < 0.45) {
      lines.push("Tài tinh mỏng. Của cải không phải mặt nổi của lá số; muốn khá phải nhờ vận tài đến mà dụng thần không bị phá.");
    } else {
      lines.push("Tài ở mức vừa. Giữ nghề đều đặn lợi hơn là đổi hướng liên tục.");
    }

    if (w.quan > 1.4 && w.weak) {
      lines.push(g === "nu"
        ? "Quan sát nặng, thân yếu. Danh và hôn nhân đều có áp lực; cần ấn hoặc tỷ kiếp đỡ thì mới yên."
        : "Quan sát nặng, thân yếu. Chức trách dễ thành gánh, kỵ nhận việc quá sức khi vận chưa trợ thân.");
    } else if (w.quan > 0.8 && !w.weak) {
      lines.push(g === "nu"
        ? "Quan tinh có lực, thân chịu được. Dễ có danh phận và một mối chính hơn là nhiều mối rối."
        : "Quan tinh có lực, thân chịu được. Hợp công việc có chức, có phép, có người trên rõ ràng.");
    } else {
      lines.push(g === "nu"
        ? "Quan tinh không dày. Hôn nhân và danh vị không đến theo đường khoa bảng; xem thêm vận quan khi luận từng năm."
        : "Quan tinh không dày. Công danh không phải đường duy nhất; tài hoặc thực thương có thể là chỗ đứng.");
    }

    if (g === "nu") {
      lines.push(w.quan > 0.7
        ? "Hôn nhân nữ lấy quan sát làm chỗ xét. Quan thanh, thân không quá yếu thì thuận; quan lẫn sát hoặc bị thương quan phá thì dễ trễ, dễ lệch."
        : "Quan tinh nhạt. Hôn nhân không kết sớm theo kiểu cổ, hoặc đến bằng đường khác với chức phận.");
    } else {
      lines.push(w.tai > 0.7
        ? "Hôn nhân nam lấy tài tinh làm chỗ xét. Tài ngồi vững, thân gánh được thì vợ và việc nhà đỡ; tài quá nhiều mà thân yếu thì mối chính khó yên."
        : "Tài tinh nhạt. Duyên vợ không phải mặt mạnh trên lá gốc; xem năm vận tài đến mới luận kỹ.");
    }

    if (w.an > 0.8) {
      lines.push("Ấn có mặt: mẹ, thầy, bằng cấp hoặc người đỡ đầu đóng vai trò thật. Ấn quá vượng thì dễ ỷ lại, học nhiều mà ra việc chậm.");
    } else {
      lines.push("Ấn mỏng: ít chỗ dựa bằng giấy tờ hay gia phong. Việc do tự mình đứng ra thì hợp hơn.");
    }

    if (w.ty > 1.3) {
      lines.push("Tỷ kiếp đông: anh em, cộng sự nhiều. Được việc khi cần người, hao của khi cùng tranh một mối lợi.");
    } else if (w.ty < 0.35) {
      lines.push("Tỷ kiếp ít: anh em không phải chỗ nhờ chính. Một mình quyết thì hơn là chia phần.");
    } else {
      lines.push("Tỷ kiếp vừa: anh em có mặt nhưng không lấn át nhật chủ.");
    }

    if (w.thuc > 0.8) {
      lines.push(g === "nu"
        ? "Thực thương có lực. Con cái và tài hoa đi cùng; nữ gặp thực thương mà quan yếu thì con dễ nuôi, danh thì chậm."
        : "Thực thương có lực. Con cái, kỹ năng và miệng tiếng là chỗ phát; kỵ để thương quan đè chính quan khi đang cầu chức.");
    } else {
      lines.push("Thực thương mỏng. Con cái và sự biểu đạt không phải trục chính của lá gốc.");
    }

    if (use.el === godEl(w.dm, "chinhTai") || use.key === "chinhTai" || use.key === "thienTai") {
      lines.push("Dụng thần thuộc tài, nên những năm tháng thấy tài tinh mà không bị tỷ kiếp phá là những lúc dễ khá.");
    } else if (groupOf(use.key) === "quan") {
      lines.push("Dụng thần thuộc quan, nên những năm có quan tinh thanh, không bị thương quan khắc, là những lúc danh và việc dễ thành.");
    } else if (groupOf(use.key) === "an") {
      lines.push("Dụng thần thuộc ấn, nên những năm được ấn sinh, tránh năm tài quá nặng phá ấn.");
    } else if (groupOf(use.key) === "thuc") {
      lines.push("Dụng thần thuộc thực thương, nên những năm tiết được khí thân, tránh năm ấn quá nặng đè mất thực thần.");
    } else {
      lines.push("Dụng thần thuộc tỷ kiếp, nên những năm được người cùng phe trợ, tránh năm quan sát quá nặng đè thân.");
    }
    return lines;
  }

  function luckLine(item, w, use, kind) {
    if (!item) return kind === "dv" ? "Chưa xác định được đại vận đang chạy." : "Chưa xác định được lưu niên năm nay.";
    const key = window.BatTuEngine
      ? (function () {
          const daySi = w.daySi;
          const si = item.stemIdx;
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
        })()
      : "";
    const god = GOD[key] || "thần của vận";
    const el = item.elName || EL[item.el] || "";
    const helps = item.el === use.el || item.el === use.hiEl;
    const hurts = item.el === use.kiEl;
    const tone = helps
      ? "đi cùng dụng thần hoặc hỉ thần, là đoạn nên tiến."
      : hurts
        ? "đụng kị thần, nên giữ, không mở việc lớn chỉ vì thấy cơ hội."
        : "không phá cũng không nâng dụng thần rõ, cứ việc đang có mà làm.";
    if (kind === "dv") {
      return `Đại vận ${item.label || ""} (${item.text || item.stem + " " + item.branch}) là ${god} ${el}. Vận này ${tone}`;
    }
    return `Lưu niên ${item.year || ""} (${item.text || ""}) là ${god} ${el}. Năm này ${tone}`;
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

    const ageNow = chart.birthYear
      ? new Date().getFullYear() - chart.birthYear + 1
      : 0;
    const dv = (chart.daiVan?.list || []).find((d) => ageNow >= d.age0 && ageNow <= d.age1);
    const yearNow = new Date().getFullYear();
    const ln = (chart.luuNien || []).find((d) => d.year === yearNow) ||
      (chart.luuNien || []).find((d) => d.age === ageNow);

    const pillars = chart.columns.map((col) => `<li>${esc(pillarLine(col, chart.gender))}</li>`).join("");
    const faces = faceBlocks(chart, w, use).map((t) => `<p>${esc(t)}</p>`).join("");

    return `
      <article class="bt-luan" aria-label="Luận giải Bát tự">
        <header class="bt-luan-head">
          <h3>Luận giải Bát tự</h3>
          <p>Theo Tử Bình · dụng thần lấy sự cân bằng của nhật chủ. Đây là hướng đọc lá, không phải lời khẳng định từng việc.</p>
        </header>
        <section>
          <h4>Nhật chủ</h4>
          <p>${esc(day.stem)} ${esc(day.elName)} (${day.yang ? "Dương" : "Âm"}) ${esc(bandText)}. ${esc(w.seasonText)}, ${esc(rootText)}. Phần trợ thân (tỷ kiếp, ấn) và phần hao thân (thực thương, tài, quan sát) lệch về ${w.strong ? "phía trợ" : w.weak ? "phía hao" : "thế gần đều"}.</p>
        </section>
        <section>
          <h4>Dụng thần</h4>
          <p>${esc(use.why)} Dụng thần lấy hành <strong>${esc(EL[use.el])}</strong> (${esc(use.name)}). Hỉ thần là <strong>${esc(EL[use.hiEl])}</strong>, vì sinh cho dụng thần. Kị thần là <strong>${esc(EL[use.kiEl])}</strong>, vì khắc dụng thần.${esc(hau)}</p>
        </section>
        <section>
          <h4>Bốn trụ</h4>
          <ul>${pillars}</ul>
        </section>
        <section>
          <h4>Đại vận và lưu niên</h4>
          <p>${esc(luckLine(dv, w, use, "dv"))}</p>
          <p>${esc(luckLine(ln, w, use, "ln"))}</p>
        </section>
        <section>
          <h4>Tài, quan, hôn nhân, lục thân</h4>
          ${faces}
        </section>
      </article>`;
  }

  window.BatTuLuan = { html, weigh, pickUseful };
})();
