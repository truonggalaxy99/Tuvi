/* =========================================================
   NPA1953 — CÁCH CỤC + TÀNG TẬT (then)
   Nguyễn Phúc Ấm — Tử Vi Lập Thành và Phụ Đoán
========================================================= */

(() => {
  "use strict";

  window.Npa1953CachRules = {
    COVERAGE: {
      book: "NPA1953",
      pages: "69-73,76",
      note: "Cách quý / quân thần then — chưa đủ toàn thư"
    },
    RULES: [
      {
        id: "NPA-CACH-01",
        pages: "69",
        source: "NPA1953",
        when: { requireAllStarsBanOrTptc: ["Tử Vi", "Thiên Phủ"] },
        severity: "info",
        text: "Tử–Phủ đồng cung cách (NPA): phúc hậu dài. Ở Dần/Thân càng đáng kể."
      },
      {
        id: "NPA-CACH-02",
        pages: "69",
        source: "NPA1953",
        when: { requireAllStarsBanOrTptc: ["Thiên Phủ", "Thiên Tướng"] },
        severity: "info",
        text: "Phủ–Tướng triều/chiếu viên (NPA): dễ có danh vị, lộc thực."
      },
      {
        id: "NPA-CACH-03",
        pages: "69",
        source: "NPA1953",
        when: {
          requireAllStarsBanOrTptc: ["Tham Lang", "Vũ Khúc"],
          branchesAny: ["Sửu", "Mùi"]
        },
        severity: "info",
        text: "Tham–Vũ đồng hành ở Sửu/Mùi (NPA): cách đặc biệt — cần xem đại hạn nửa trước/nửa sau để biết tiền hung hậu cát hay ngược lại."
      },
      {
        id: "NPA-CACH-04",
        pages: "69-70",
        source: "NPA1953",
        when: { requireAllStarsBanOrTptc: ["Hóa Lộc", "Hóa Khoa", "Hóa Quyền"] },
        severity: "info",
        text: "Tam hóa liên châu (NPA): Lộc–Khoa–Quyền hội Mệnh/Thân hoặc chiếu — quý cách then."
      },
      {
        id: "NPA-CACH-05",
        pages: "69",
        source: "NPA1953",
        when: {
          requireAllStarsBanOrTptc: ["Văn Xương", "Văn Khúc"],
          branchesAny: ["Sửu", "Mùi"]
        },
        severity: "info",
        text: "Văn quế / Văn hoa (Xương–Khúc Sửu/Mùi nhập miếu — NPA): thượng cách văn chương."
      },
      {
        id: "NPA-CACH-06",
        pages: "69",
        source: "NPA1953",
        when: { requireAllStarsBanOrTptc: ["Thiên Khôi", "Thiên Việt"] },
        severity: "info",
        text: "Thiên Ất quý nhân (Khôi–Việt — NPA): dễ có quý nhân, văn chương nổi nếu không bị Không/Kiếp phá."
      },
      {
        id: "NPA-CACH-07",
        pages: "70",
        source: "NPA1953",
        when: {
          anyStars: ["Thái Dương"],
          branchesAny: ["Ngọ"]
        },
        severity: "info",
        text: "Nhật lệ trung thiên (Thái Dương ở Ngọ thủ Mệnh — NPA): thượng cách, khí sáng phủ."
      },
      {
        id: "NPA-CACH-08",
        pages: "70,73",
        source: "NPA1953",
        when: {
          anyStars: ["Thái Dương"],
          branchesAny: ["Mão"]
        },
        severity: "info",
        text: "Nhật chiếu lôi môn (Thái Dương ở Mão — NPA): vinh hoa phú quý, hợp người sinh ban ngày."
      },
      {
        id: "NPA-CACH-09",
        pages: "70,73",
        source: "NPA1953",
        when: {
          anyStars: ["Thái Âm"],
          branchesAny: ["Hợi"]
        },
        severity: "info",
        text: "Nguyệt lãng thiên môn (Thái Âm ở Hợi — NPA): tiến tước phong hầu, hợp người sinh ban đêm."
      },
      {
        id: "NPA-CACH-10",
        pages: "70",
        source: "NPA1953",
        when: { requireAllStarsBanOrTptc: ["Hóa Lộc", "Lộc Tồn"] },
        severity: "info",
        text: "Song Lộc cách (NPA): Hóa Lộc + Lộc Tồn hội Mệnh hoặc một tọa một chiếu — quý về tài lộc."
      },
      {
        id: "NPA-CACH-11",
        pages: "72",
        source: "NPA1953",
        when: { anyStars: ["Địa Không", "Địa Kiếp"] },
        severity: "hung",
        text: "Giáp/hội Không–Kiếp sát Mệnh–Thân (NPA): dễ bần hàn, hao tán — trừ khi có cách sát đắc làm tướng."
      },
      {
        id: "NPA-CACH-12",
        pages: "72",
        source: "NPA1953",
        when: { anyStars: ["Kình Dương", "Đà La"] },
        severity: "hung",
        text: "Giáp Kình–Đà (NPA): dễ bần tiện hoặc yểu — cần cát cứu rõ mới gỡ."
      },
      {
        id: "NPA-CACH-13",
        pages: "73",
        source: "NPA1953",
        when: {
          requireAllStarsBanOrTptc: ["Phá Quân", "Liêm Trinh"],
          branchesAny: ["Mão", "Dậu"]
        },
        severity: "info",
        text: "Phá–Liêm Mão/Dậu (NPA): công hầu chi vị — sát tinh đắc địa thành quý."
      },
      {
        id: "NPA-CACH-14",
        pages: "73",
        source: "NPA1953",
        when: {
          anyStars: ["Tử Vi"],
          branchesAny: ["Mão", "Dậu"]
        },
        severity: "info",
        text: "Tử Vi Mão/Dậu (NPA): xuất tăng thoát tục — dễ ly tục / đường tu hoặc khác thường."
      },
      {
        id: "NPA-CACH-15",
        pages: "72",
        source: "NPA1953",
        when: {
          anyStarsBanOrTptc: ["Hóa Lộc", "Hóa Khoa", "Hóa Quyền", "Thiên Khôi", "Thiên Việt"]
        },
        severity: "info",
        text: "Giáp Quý/Lộc/Khoa/Quyền (NPA): thiếu niên dễ đắc đăng khoa, có quý nâng sớm."
      },
      {
        id: "NPA-CACH-16",
        pages: "72",
        source: "NPA1953",
        when: {
          anyStarsBanOrTptc: ["Thái Dương", "Thái Âm", "Văn Xương", "Văn Khúc"]
        },
        severity: "info",
        text: "Giáp Nhật–Nguyệt / Xương–Khúc (NPA): chủ vinh hoa, văn khí sáng trên Mệnh–Thân."
      },
      {
        id: "NPA-CACH-17",
        pages: "72",
        source: "NPA1953",
        when: {
          anyStarsBanOrTptc: ["Long Trì", "Phượng Các", "Tam Thai", "Bát Tọa", "Tả Phù", "Hữu Bật"]
        },
        severity: "info",
        text: "Giáp Long–Phượng / Tam Thai–Bát Tọa / Tả–Hữu (NPA): thiếu niên phú hữu, của cải dễ bền."
      },
      {
        id: "NPA-CACH-18",
        pages: "72",
        source: "NPA1953",
        when: {
          anyStars: ["Tử Vi"],
          branchesAny: ["Ngọ"]
        },
        severity: "info",
        text: "Tử Vi cư Ngọ (NPA): vị trí công khanh — khí đế tinh giữa trời."
      },
      {
        id: "NPA-CACH-19",
        pages: "72",
        source: "NPA1953",
        when: {
          requireAllStarsBanOrTptc: ["Thái Dương", "Thái Âm"]
        },
        severity: "info",
        text: "Nhật–Nguyệt đồng cung (NPA): quan phong hầu tước — đôi sáng hội một cung."
      },
      {
        id: "NPA-CACH-20",
        pages: "72",
        source: "NPA1953",
        when: {
          requireAllStarsBanOrTptc: ["Cự Môn", "Thái Dương"]
        },
        severity: "info",
        text: "Cự–Nhật đồng cung (NPA): quan phong tam đại — danh vị dễ kéo dài dòng."
      },
      {
        id: "NPA-CACH-21",
        pages: "72",
        source: "NPA1953",
        when: {
          requireAllStarsBanOrTptc: ["Liêm Trinh", "Thất Sát"],
          branchesAny: ["Sửu", "Mùi"]
        },
        severity: "info",
        text: "Liêm–Sát Sửu/Mùi (NPA): phản vi tích phúc — người khác thường, dễ lập công lớn."
      },
      {
        id: "NPA-CACH-22",
        pages: "72",
        source: "NPA1953",
        when: {
          requireAllStarsBanOrTptc: ["Liêm Trinh", "Tham Lang"],
          branchesAny: ["Tỵ", "Hợi"]
        },
        severity: "hung",
        text: "Liêm–Tham hãm Tỵ/Hợi (NPA): hạ tiện cỏ bần — sát dâm hội chỗ hãm."
      },
      {
        id: "NPA-CACH-23",
        pages: "72",
        source: "NPA1953",
        when: {
          anyStars: ["Thái Âm"],
          branchesAny: ["Hợi", "Tý"]
        },
        severity: "info",
        text: "Thái Âm Hợi/Tý (NPA): nhất sinh khoái lạc — nguyệt đắc thủy địa."
      },
      {
        id: "NPA-CACH-24",
        pages: "73",
        source: "NPA1953",
        when: {
          anyStars: ["Phá Quân"],
          branchesAny: ["Tý", "Ngọ"]
        },
        severity: "info",
        text: "Phá Quân Tý/Ngọ (NPA): phong quan tiến lộc — phá tinh đắc địa thành công danh."
      },
      {
        id: "NPA-CACH-25",
        pages: "73",
        source: "NPA1953",
        when: {
          anyStars: ["Tử Vi"],
          branchesAny: ["Sửu", "Mùi"]
        },
        severity: "info",
        text: "Tử Vi Sửu/Mùi (NPA): xuất tổ ly tông — dễ bỏ quê lập nghiệp nơi khác."
      }
    ]
  };

  window.Npa1953TatRules = {
    COVERAGE: {
      book: "NPA1953",
      pages: "74-75",
      note: "Sao thuộc thân thể / tàng tật then"
    },
    RULES: [
      {
        id: "NPA-TAT-01",
        pages: "74",
        source: "NPA1953",
        when: { anyStars: ["Bạch Hổ"] },
        severity: "hung",
        text: "Bạch Hổ (NPA thân thể): chủ xương cốt — hạn/cung này dễ chuyện xương khớp, hình thương."
      },
      {
        id: "NPA-TAT-02",
        pages: "74",
        source: "NPA1953",
        when: { anyStars: ["Cự Môn"] },
        severity: "info",
        text: "Cự Môn (NPA): chủ miệng / nhân trung — dễ khẩu thiệt hoặc dấu hiệu vùng miệng."
      },
      {
        id: "NPA-TAT-03",
        pages: "74",
        source: "NPA1953",
        when: {
          anyStars: ["Thái Dương", "Thái Âm"],
          anyStarsBanOrTptc: ["Hóa Kỵ", "Đà La", "Kình Dương", "Thiên Riêu"]
        },
        severity: "hung",
        text: "Nhật–Nguyệt gặp Kỵ/Đà/Kình/Riêu (NPA): đề phòng mắt — đau mắt, lệch thị, nặng thì tổn thị lực."
      },
      {
        id: "NPA-TAT-04",
        pages: "74",
        source: "NPA1953",
        when: {
          anyStars: ["Thiên Khôi"],
          anyStarsBanOrTptc: ["Thiên Hình"]
        },
        severity: "hung",
        text: "Thiên Khôi (đầu) gặp Thiên Hình không có Giải Thần (NPA): sách cảnh hình thương nặng vùng đầu."
      },
      {
        id: "NPA-TAT-05",
        pages: "75",
        source: "NPA1953",
        when: {
          anyStars: ["Kình Dương"],
          branchesAny: ["Ngọ"]
        },
        severity: "hung",
        text: "Kình Dương Ngọ — Mã đầu đới kiếm (NPA): dễ hình ngục nếu gặp Hình/Sát; gặp Quan Phù/Bạch Hổ dễ lưu đày/quan sự nặng."
      },
      {
        id: "NPA-TAT-06",
        pages: "75",
        source: "NPA1953",
        when: {
          anyStars: ["Hỏa Tinh", "Linh Tinh"],
          anyStarsBanOrTptc: ["Thiên Hình", "Thiên Việt"]
        },
        severity: "hung",
        text: "Hỏa/Linh gặp Hình/Việt (NPA): đề phòng sét / điện / cháy đột ngột."
      },
      {
        id: "NPA-TAT-07",
        pages: "75",
        source: "NPA1953",
        when: {
          anyStars: ["Cự Môn", "Hóa Kỵ"],
          anyStarsBanOrTptc: ["Địa Không", "Địa Kiếp"]
        },
        severity: "hung",
        text: "Cự–Kỵ hội Không/Kiếp (NPA): đề phòng thủy nạn (ao, sông)."
      },
      {
        id: "NPA-TAT-08",
        pages: "75",
        source: "NPA1953",
        when: {
          anyStars: ["Liêm Trinh", "Hỏa Tinh"],
          anyStarsBanOrTptc: ["Địa Không", "Địa Kiếp"]
        },
        severity: "hung",
        text: "Liêm–Hỏa hội Không/Kiếp (NPA): sách cảnh thắt cổ / tự ách — đọc thẳng, không né."
      },
      {
        id: "NPA-TAT-09",
        pages: "75",
        source: "NPA1953",
        when: {
          anyStars: ["Thiên Cơ"],
          anyStarsBanOrTptc: ["Thiên Hư", "Thiên Khốc"]
        },
        severity: "hung",
        text: "Thiên Cơ gặp Hư/Khốc (NPA): đề phòng lao lực / bệnh hô hấp kéo dài."
      },
      {
        id: "NPA-TAT-10",
        pages: "75",
        source: "NPA1953",
        when: { anyStars: ["Thiên Riêu", "Bạch Hổ"] },
        severity: "hung",
        text: "Thiên Riêu + Bạch Hổ (NPA): đề phòng bệnh truyền nhiễm / thú cắn; Riêu thủ Mệnh còn chủ bệnh hoa liễu hoặc oán kết."
      },
      {
        id: "NPA-TAT-11",
        pages: "74",
        source: "NPA1953",
        when: { anyStars: ["Hồng Loan"] },
        severity: "info",
        text: "Hồng Loan (NPA thân thể): chủ tóc — xem sắc tóc / duyên hình bên ngoài."
      },
      {
        id: "NPA-TAT-12",
        pages: "74",
        source: "NPA1953",
        when: { anyStars: ["Long Trì"] },
        severity: "info",
        text: "Long Trì (NPA): chủ mũi; hội Phượng Các còn chủ tai — nghe tinh nếu thêm Tấu Thư."
      },
      {
        id: "NPA-TAT-13",
        pages: "74",
        source: "NPA1953",
        when: { anyStars: ["Tả Phù", "Hữu Bật"] },
        severity: "info",
        text: "Tả–Hữu (NPA thân thể): chủ đôi lông mày — hình dung thanh khi đắc."
      },
      {
        id: "NPA-TAT-14",
        pages: "74",
        source: "NPA1953",
        when: { anyStars: ["Thiên Việt"] },
        severity: "info",
        text: "Thiên Việt (NPA): chủ hai cánh vai — sức khung trên."
      },
      {
        id: "NPA-TAT-15",
        pages: "75",
        source: "NPA1953",
        when: {
          anyStars: ["Thiên Mã"],
          anyStarsBanOrTptc: ["Thiên Hình", "Thiên Việt", "Tuần", "Triệt"]
        },
        severity: "hung",
        text: "Thiên Mã gặp Hình/Việt/Tuần–Triệt (NPA): đề phòng tật chân tay / què liệt."
      },
      {
        id: "NPA-TAT-16",
        pages: "75",
        source: "NPA1953",
        when: {
          anyStars: ["Bạch Hổ", "Hóa Kỵ"],
          anyStarsBanOrTptc: ["Thai"]
        },
        severity: "hung",
        text: "Bạch Hổ–Kỵ hội Thai (NPA): đề phòng nạn sản / thai sản nguy."
      },
      {
        id: "NPA-TAT-17",
        pages: "75",
        source: "NPA1953",
        when: {
          anyStars: ["Kình Dương", "Đà La"],
          anyStarsBanOrTptc: ["Địa Không", "Địa Kiếp"]
        },
        severity: "hung",
        text: "Kình–Đà hội Không/Kiếp (NPA): đề phòng ung nhọt / khối u."
      },
      {
        id: "NPA-TAT-18",
        pages: "75",
        source: "NPA1953",
        when: {
          anyStars: ["Tham Lang", "Thiên Lương", "Hóa Kỵ"]
        },
        severity: "hung",
        text: "Tham–Lương–Kỵ (NPA): đề phòng thượng lương / nghẹn thức ăn / độc thực."
      }
    ]
  };
})();
