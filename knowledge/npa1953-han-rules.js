/* =========================================================
   NPA1953 — SAO NHẬP HẠN / LƯU NIÊN
   Nguồn: Nguyễn Phúc Ấm — Tử Vi Lập Thành và Phụ Đoán
   (Hương Sơn, Hà Nội; scan TuViLySo.ORG)

   Chỉ lấy phần then cho đại/tiểu hạn + giải nghĩa sao hạn
   mà bộ VTL hiện tại còn mỏng hoặc chưa có.
   Không đổi cách an sao; không bịa thêm ngoài sách.
========================================================= */

(() => {
  "use strict";

  window.Npa1953HanRules = {
    COVERAGE: {
      book: "Nguyễn Phúc Ấm — Tử Vi Lập Thành và Phụ Đoán (NPA1953)",
      pages: "≈70–76, 110 (hạn / sao hạn / lưu nguyệt–nhật)",
      note:
        "Bổ sung lớp hạn theo NPA: 36 sao hạn (cát giải / hung), " +
        "giải nghĩa vòng Thái Tuế–Bác Sĩ then, cách xem lưu nguyệt–lưu nhật. " +
        "Chưa nạp: bảng cách quý đầy đủ, thượng/trung/hạ cách từng chính tinh, " +
        "sao thuộc thân thể / tàng tật chi tiết, mode Lưu nhật UI."
    },

    RULES: [
      {
        id: "NPA-HAN-CAT-01",
        pages: "70",
        source: "NPA1953",
        when: {
          anyStars: [
            "Thiếu Dương",
            "Thiếu Âm",
            "Long Đức"
          ]
        },
        severity: "info",
        text:
          "Thiếu Dương / Thiếu Âm / Long Đức trong hạn: sách NPA xếp vào cát tinh hạn, " +
          "có thể giảm hung khí năm/chặng đang xem nếu không bị sát tụ nặng."
      },
      {
        id: "NPA-HAN-CAT-02",
        pages: "70",
        source: "NPA1953",
        when: {
          anyStars: [
            "Thanh Long"
          ]
        },
        severity: "info",
        text:
          "Thanh Long trong hạn (NPA: tiến tài, hỉ sự): năm/tháng hạn dễ có chuyện vui hoặc tiền vào nhẹ, " +
          "nếu không bị Hao / Tuế Phá / sát kèm."
      },
      {
        id: "NPA-HAN-BACSI-01",
        pages: "70",
        source: "NPA1953",
        when: {
          anyStars: [
            "Bác Sĩ"
          ]
        },
        severity: "info",
        text:
          "Bác Sĩ trong hạn: NPA nói chủ trí tuệ, thọ và quyền — hạn dễ nghiêng học hành, " +
          "chuyên môn hoặc chỗ đứng nếu không bị Bệnh/Hao phá."
      },
      {
        id: "NPA-HAN-LUCSI-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Lực Sĩ"
          ]
        },
        severity: "info",
        text:
          "Lực Sĩ trong hạn: NPA chủ hữu quyền bính — dễ có lực đẩy việc, " +
          "nhưng cần xem có Quan Phù/Phi Liêm kéo sang khẩu thiệt–quan sự không."
      },
      {
        id: "NPA-HAN-TANG-01",
        pages: "70",
        source: "NPA1953",
        when: {
          anyStars: [
            "Tang Môn"
          ]
        },
        severity: "hung",
        text:
          "Tang Môn trong hạn (NPA): chủ tang khóc, buồn lo. " +
          "Đọc thẳng; nếu thêm Điếu Khách / Bạch Hổ thì mức nặng rõ hơn."
      },
      {
        id: "NPA-HAN-DIEU-01",
        pages: "70",
        source: "NPA1953",
        when: {
          anyStars: [
            "Điếu Khách"
          ]
        },
        severity: "hung",
        text:
          "Điếu Khách trong hạn (NPA): khí khóc than, chuyện buồn bất ngờ. " +
          "Đi cùng Tang Môn / Bạch Hổ thì hạn dễ nặng về tình cảm hoặc tang chế."
      },
      {
        id: "NPA-HAN-BH-01",
        pages: "70",
        source: "NPA1953",
        when: {
          anyStars: [
            "Bạch Hổ"
          ]
        },
        severity: "hung",
        text:
          "Bạch Hổ trong hạn (NPA): dễ hình thương, huyết khí, bệnh liên quan máu, " +
          "hoặc chuyện thai sản bất lợi. Cần đọc thẳng, không né."
      },
      {
        id: "NPA-HAN-BENH-01",
        pages: "70-71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Bệnh",
            "Bệnh Phù"
          ]
        },
        severity: "hung",
        text:
          "Bệnh / Bệnh Phù trong hạn (NPA): khí bệnh tật nổi trong năm/chặng hạn. " +
          "Nếu thêm Bạch Hổ hoặc Hình thì mức sức khỏe cần đề phòng rõ hơn."
      },
      {
        id: "NPA-HAN-DUONG-01",
        pages: "70",
        source: "NPA1953",
        when: {
          anyStars: [
            "Dưỡng"
          ]
        },
        severity: "info",
        text:
          "Dưỡng trong hạn (NPA): liên quan nuôi dưỡng / con nuôi hoặc việc chăm sóc dài. " +
          "Không tự suy thành hung nếu không có sát kèm."
      },
      {
        id: "NPA-HAN-DAIHAO-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Đại Hao"
          ]
        },
        severity: "hung",
        text:
          "Đại Hao trong hạn (NPA: chủ đại phá tài): dễ hao của lớn, " +
          "việc tiền bạc dễ thủng nếu không có Lộc / Thanh Long cứu."
      },
      {
        id: "NPA-HAN-TIEUHAO-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Tiểu Hao"
          ]
        },
        severity: "hung",
        text:
          "Tiểu Hao trong hạn (NPA: bất tụ tài, hung sự): tiền khó giữ, " +
          "dễ rỉ việc nhỏ thành phiền; nặng hơn nếu gặp Tuế Phá / Đại Hao."
      },
      {
        id: "NPA-HAN-TUEPHA-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Tuế Phá"
          ]
        },
        severity: "hung",
        text:
          "Tuế Phá trong hạn (NPA: chủ phá tài): khí năm hạn dễ làm vỡ việc tiền bạc " +
          "hoặc kế hoạch đang dựng."
      },
      {
        id: "NPA-HAN-PHUCBINH-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Phục Binh"
          ]
        },
        severity: "hung",
        text:
          "Phục Binh trong hạn (NPA: hình thương, âm mưu, thị phi, đạo tặc): " +
          "dễ chuyện ngầm, khẩu thiệt hoặc tổn thương bất ngờ."
      },
      {
        id: "NPA-HAN-PHILIEM-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Phi Liêm"
          ]
        },
        severity: "hung",
        text:
          "Phi Liêm trong hạn (NPA: quan tụng, khẩu thiệt): dễ tranh cãi, giấy tờ, " +
          "hoặc việc quan sự nổi trong hạn."
      },
      {
        id: "NPA-HAN-QUANPHU-01",
        pages: "71,110",
        source: "NPA1953",
        when: {
          anyStars: [
            "Quan Phù"
          ]
        },
        severity: "hung",
        text:
          "Quan Phù trong hạn (NPA giải nghĩa: quan tụng, khẩu thiệt; ngộ đại/tiểu hạn nghi phòng tụng sự): " +
          "dễ dính tranh chấp–giấy tờ. Đắc vị có thể nghiêng việc quan; hãm thì dễ bị kiện."
      },
      {
        id: "NPA-HAN-TRUCPHU-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Trực Phù"
          ]
        },
        severity: "hung",
        text:
          "Trực Phù trong hạn (NPA: chủ tai ương): hạn dễ có chuyện ngang, " +
          "việc đột ngột khó kiểm."
      },
      {
        id: "NPA-HAN-TUPHU-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Tử Phù"
          ]
        },
        severity: "hung",
        text:
          "Tử Phù trong hạn (NPA: tai ách, tử vong): khí hạn nặng về ách nạn. " +
          "Cần đối chiếu Mệnh–Thân–Tật và cát cứu trước khi kết luận mức."
      },
      {
        id: "NPA-HAN-TUYET-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Tuyệt"
          ]
        },
        severity: "hung",
        text:
          "Tuyệt trong hạn (NPA: sao Tuyệt đóng cung nào thì tuyệt đấy): " +
          "cung hạn đang xem dễ bị ‘tắt’ khí — việc của cung đó khó thông."
      },
      {
        id: "NPA-HAN-DEVUONG-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Đế Vượng"
          ]
        },
        severity: "info",
        text:
          "Đế Vượng trong hạn (NPA: chủ thịnh vượng): khí hạn đang mạnh/lên. " +
          "Vẫn phải xem sát kèm có cắt đà không."
      },
      {
        id: "NPA-HAN-HIS-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Hỷ Thần"
          ]
        },
        severity: "info",
        text:
          "Hỷ Thần trong hạn (NPA: cát khánh, hỉ sự): dễ có chuyện vui, lễ lạc hoặc tin tốt trong hạn."
      },
      {
        id: "NPA-HAN-TAUTHU-01",
        pages: "71",
        source: "NPA1953",
        when: {
          anyStars: [
            "Tấu Thư"
          ]
        },
        severity: "info",
        text:
          "Tấu Thư trong hạn (NPA: văn thư chi hỉ): giấy tờ, học hành, văn bản dễ có tin vui " +
          "nếu không bị Quan Phù / Phi Liêm kéo sang tranh chấp."
      },
      {
        id: "NPA-HAN-HINH-01",
        pages: "110",
        source: "NPA1953",
        when: {
          anyStars: [
            "Thiên Hình"
          ]
        },
        severity: "hung",
        text:
          "Thiên Hình ngộ đại/tiểu hạn (NPA): chủ hình thương, đa tình dục, dễ mê đắm. " +
          "Hạn này đề phòng tổn thương thân và chuyện tình cảm lệch."
      },
      {
        id: "NPA-HAN-DAUQUAN-01",
        pages: "110",
        source: "NPA1953",
        when: {
          anyStars: [
            "Đẩu Quân",
            "Đầu Quân"
          ]
        },
        severity: "hung",
        text:
          "Đẩu/Đầu Quân trong hạn (NPA): khí khẩu thiệt, cô độc, lời sắc. " +
          "Dễ tranh cãi hoặc bị người quanh làm khó bằng lời."
      },
      {
        id: "NPA-HAN-KHONG-01",
        pages: "73",
        source: "NPA1953",
        when: {
          anyStars: [
            "Địa Không",
            "Thiên Không"
          ],
          anyStarsBanOrTptc: [
            "Địa Kiếp"
          ]
        },
        severity: "hung",
        text:
          "Hạn gặp Không–Kiếp (NPA): vận/hạn đáo chỗ này dễ vong gia, phá tán. " +
          "Không–Kiếp tối kỵ khi hạn đã xấu sẵn."
      },
      {
        id: "NPA-HAN-LA-VONGG-01",
        pages: "73",
        source: "NPA1953",
        when: {
          branchesAny: [
            "Thìn",
            "Tuất"
          ],
          anyStars: [
            "Thiên Đồng",
            "Cự Môn"
          ]
        },
        severity: "hung",
        text:
          "Hạn đáo Thiên La (Thìn) / Địa Võng (Tuất) mà có Đồng–Cự (NPA): " +
          "sách cảnh trầm thủy chi ách — hạn vướng, việc dễ bị lưới, đề phòng chỗ nguy về nước/đi lại."
      }
    ]
  };
})();
