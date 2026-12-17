/* =========================================================
   QNB - TỬ VI ĐẨU SỐ TOÀN THƯ (lược dịch)
   Nguồn: docs/sach-tu-vi/Tu Vi Dau So Toan Thu - Quach Ngoc Boi.pdf

   NGUYÊN TẮC:
   - Chỉ chứa nội dung đã rút từ PDF.
   - Không thêm lời nịnh, không nói giảm, không bịa hóa giải.
   - Nếu sách không nói: phải ghi rõ "Sách không nêu".
========================================================= */

(() => {
  "use strict";


  const SOURCE = {
    book:
      "Tử Vi Đẩu Số Toàn Thư – Quách Ngọc Bội lược dịch",

    file:
      "Tu Vi Dau So Toan Thu - Quach Ngoc Boi.pdf",

    note:
      "QNB chú (mục ca quyết đắc địa 12 cung): một số vị trí/miếu vượng trong sách này khác hoặc mâu thuẫn với cách dùng phổ biến; nên dùng như tài liệu tham khảo có kiểm chứng."
  };


  /*
     Ca quyết hợp cách / phá cách theo CHI an Mệnh.
     Chỉ áp khi cung đang xét là MỆNH và branch khớp.
  */

  const MENH_HOP_CACH = {
    "Tý": {
      pages: "262/463",
      text:
        "Tý cung Tham Lang, Thất Sát, Thái Âm; Cơ, Lương, Tướng củng phúc hưng long. Canh Tân Ất Quý sinh nhân mỹ; nhất sinh phú quý túc phong vinh."
    },

    "Sửu": {
      pages: "263/463",
      text:
        "Sửu cung lập mệnh Nhật Nguyệt triều; Bính (và người có Tuất) phúc lộc nhiêu. Chính tọa bình thường trung cục luận; đối chiếu phú quý họa dễ tiêu."
    },

    "Dần": {
      pages: "263/463",
      text:
        "Dần cung Cự Nhật túc phong long; Thất Sát Thiên Lương bách sự thông. Thân Tỵ Canh nhân giai vi cát; nam tử vi quan, nữ thụ phong."
    },

    "Mão": {
      pages: "263/463",
      text:
        "Mão cung Cơ Cự Vũ Khúc phùng; Tân Ất sinh nhân phúc khí long. Nam tử được lẫm lộc; nữ nhân hưởng phúc thụ bao phong."
    },

    "Thìn": {
      pages: "263/463",
      text:
        "Thìn (và Mùi) Cơ Lương tọa mệnh cung; Thiên Phủ ở Tuất địa tối doanh phong. Yêu kim y tử chân vinh hiển; phú hoa quý huy nghi đáo chung."
    },

    "Tỵ": {
      pages: "264/463",
      text:
        "Tỵ (và Mùi) Thiên Cơ, Thiên Tướng lâm; Tử Phủ triều viên phúc càng thâm. Mậu Tân Nhâm Bính giai vi quý; nhất sinh thuận toại thiểu tai xâm."
    },

    "Ngọ": {
      pages: "264/463",
      text:
        "Ngọ cung Tử, Phủ, Thái Dương; Đồng, Cơ, Lương, Phá, Sát hỉ tương phùng. Giáp Đinh Kỷ Quý sinh nhân phúc; nhất thế phong quang lẫm lộc phong."
    },

    "Mùi": {
      pages: "264/463",
      text:
        "Mùi cung Tử Vũ Liêm Trinh Đồng; Nhật Nguyệt Cự Môn hỉ tương phùng. Nữ nhân trị thử toàn phúc thọ; nam tử phùng chi vị tam công."
    },

    "Thân": {
      pages: "265/463",
      text:
        "Thân cung Tử đế Trinh Lương Đồng; Vũ Khúc Cự Môn hỉ tương phùng. Giáp Canh Quý nhân như đắc hỉ; nhất sinh phú quý sính anh hùng."
    },

    "Dậu": {
      pages: "265/463",
      text:
        "Dậu cung tối hỉ Thái Âm phùng; Cự Nhật hữu phùng đương diện xung. Tân Ất sinh nhân vi quý cách; nhất sinh phúc lộc vĩnh hanh thông."
    },

    "Tuất": {
      pages: "265-266/463",
      text:
        "Tuất cung Tử Vi đối xung Thìn: phú nhi bất quý hữu hư danh. Canh gia cát diệu đa quyền lộc; chỉ lợi khai trương mậu dịch nhân."
    },

    "Hợi": {
      pages: "266/463",
      text:
        "Hợi cung tối hỉ Thái Âm phùng; nhược nhân trị thử phúc lộc long. Nam nữ phùng chi đều xứng ý; phú quý vinh hoa trực đáo chung."
    }
  };


  const MENH_PHA_CACH = {
    "Tý": {
      pages: "266/463",
      text:
        "Tý Ngọ Thiên Cơ (và Sửu Cự Linh) lạc hãm quả vi chân. Túng nhiên hóa cát càng vi mỹ, nhậm tha phú quý bất thanh ninh — dẫu phú quý nhưng khó an bình."
    },

    "Sửu": {
      pages: "266/463",
      text:
        "Sửu Cự Linh lạc hãm. Túng nhiên hóa cát càng vi mỹ, nhậm tha phú quý bất thanh ninh."
    },

    "Dần": {
      pages: "266-267/463",
      text:
        "Dần thượng Cơ Xương Khúc Nguyệt phùng: tuy nhiên cát cũng bất phong long. Nam vi bạn bộc, nữ xướng tỳ; nhược phi yểu chiết tức bần cùng."
    },

    "Mão": {
      pages: "267/463",
      text:
        "Mão thượng Thái Âm Kình Dương phùng: túng nhiên hóa cát phi toàn mỹ; nhược phi gia sát đáo đầu hung."
    },

    "Thìn": {
      pages: "267/463",
      text:
        "Thần cung (Thìn) Cự tú Tử Vi Đồng: túng nhiên hóa cát phi toàn mỹ; nhược phi gia sát đáo đầu hung."
    },

    "Tỵ": {
      pages: "267/463",
      text:
        "Tỵ cung Vũ Nguyệt Thiên Lương Cự, Tham túc Liêm Trinh cộng đáo xà. Tam phương cát diệu đều bất quý; hạ tiện bần cùng độ tuế hoa."
    },

    "Ngọ": {
      pages: "268/463",
      text:
        "Ngọ cung Tham Cự Nguyệt Xương tùng; Dương Nhận tam hợp tối hiềm phùng. Tuy nhiên hóa cát cư sĩ lộ; hoành phá hoành thành đáo lão cùng."
    },

    "Mùi": {
      pages: "268/463",
      text:
        "Mùi cung Cự tú Thái Dương hiềm; túng thiểu tai nguy hữu khắc thương. Lao lục bôn ba quan sự chí; tùy duyên hạ tiện độ thì quang (hoặc bỏ đi tu, hoặc tiện nhân)."
    },

    "Thân": {
      pages: "268/463",
      text:
        "Thân cung Cơ Cự vi phá cách; nam nhân lãng đãng, nữ nhân bần. Nhị cung nhược nhiên Đào Hoa kiến; nam nữ phùng chi tổng bất vinh."
    },

    "Dậu": {
      pages: "268/463",
      text:
        "Thân Dậu: nếu thấy Tham Lang đến thì dẫu nam hay nữ chẳng hiển vinh."
    },

    "Tuất": {
      pages: "269/463",
      text:
        "Tuất thượng Tử Phá nhược tương phùng; Thiên Đồng Thái Dương giai chủ hung. Nhược hoàn cô hàn canh yểu chiết; tùy duyên cần khổ miễn bần cùng."
    },

    "Hợi": {
      pages: "269/463",
      text:
        "Hợi cung Tham Hỏa Thiên Lương Đồng: phiêu đãng lãng tử tẩu tây đông. Nhược hoàn phú quý dã niên xúc; bất nhiên lệ bộc dữ bần cùng."
    }
  };


  /*
     Một số câu hung/cát then từ mục thất hãm / đắc địa
     áp theo CHI + sao có mặt (không chỉ Mệnh).
  */

  const CHI_STAR_NOTES = [
    {
      pages: "273/463",
      when: {
        branches: ["Mão", "Dậu"],
        anyStars: ["Kình Dương"]
      },
      severity: "hung",
      text:
        "Mão Dậu bất hỉ phùng Dương Nhận (Kình Dương)."
    },

    {
      pages: "273/463",
      when: {
        branches: ["Thìn", "Tuất"]
      },
      requireAllGroups: [
        ["Tử Vi"],
        ["Phá Quân"]
      ],
      severity: "hung",
      text:
        "Thìn Tuất Tử Phá triều La Võng — sách xếp vào luận thất hãm / bất lợi."
    },

    {
      pages: "273/463",
      when: {
        branches: ["Ngọ"]
      },
      requireAllGroups: [
        ["Thái Âm"],
        ["Cự Môn"]
      ],
      severity: "hung",
      text:
        "Ngọ cung Âm Cự bất kham xưng."
    },

    {
      pages: "273/463",
      when: {
        branches: ["Dậu"]
      },
      requireAllGroups: [
        ["Thiên Cơ"],
        ["Cự Môn"]
      ],
      severity: "hung",
      text:
        "Dậu phùng Cơ Cự, Nhật vô tinh — sách xếp hạ cách / thất hãm."
    },

    {
      pages: "273/463",
      when: {
        branches: ["Tỵ", "Hợi"]
      },
      requireAllGroups: [
        ["Tham Lang"],
        ["Thất Sát"]
      ],
      severity: "hung",
      text:
        "Tham Sát Tỵ Hợi cư hãm địa."
    },

    {
      pages: "273/463",
      when: {
        branches: ["Mão", "Dậu"],
        anyStars: ["Phá Quân"]
      },
      severity: "hung",
      text:
        "Phá Quân Mão Dậu bất vi thanh."
    },

    {
      pages: "274/463",
      when: {
        anyStars: ["Hóa Kỵ"]
      },
      requireWeakOrHam: true,
      severity: "hung",
      text:
        "Mệnh triền nhược địa hữu phùng Kỵ: nhược phi yểu chiết chủ hạ tiện; lục súc chi mệnh bất khả bình."
    },

    {
      pages: "274/463",
      when: {},
      requireAllGroups: [
        ["Địa Không"],
        ["Địa Kiếp"],
        ["Kình Dương"],
        ["Hỏa Tinh", "Linh Tinh"]
      ],
      requireWeakOrHam: true,
      severity: "hung",
      text:
        "Không Kiếp Kình Dương gia Hỏa Linh: nhược phi yểu chiết chủ hạ tiện; lục súc chi mệnh bất khả bình."
    },

    {
      pages: "279/463",
      when: {
        anyStars: ["Phá Quân"]
      },
      requireHam: true,
      severity: "hung",
      text:
        "Định bần tiện cục: Phá Quân thủ Mệnh lại hãm địa thì nhất sinh cô bần."
    },

    {
      pages: "279/463",
      when: {
        anyStars: ["Lộc Tồn", "Hóa Lộc", "Địa Không", "Địa Kiếp"]
      },
      requireAllGroups: [
        ["Lộc Tồn", "Hóa Lộc"],
        ["Địa Không", "Địa Kiếp"]
      ],
      severity: "hung",
      text:
        "Lưỡng trùng hoa cái: Lộc Tồn / Hóa Lộc tọa mệnh nhưng gặp Không, Kiếp."
    }
  ];


  const HOA_GIAI = {
    available: false,
    pages: null,
    text:
      "Trong PDF Tử Vi Đẩu Số Toàn Thư (Quách Ngọc Bội lược dịch) hiện có, không có mục nào nêu phép hóa giải / giải hạn cụ thể. Vì vậy hệ thống không được bịa lời khuyên hóa giải."
  };


  window.QnbToanThuRules = {
    SOURCE,
    MENH_HOP_CACH,
    MENH_PHA_CACH,
    CHI_STAR_NOTES,
    HOA_GIAI
  };

})();
