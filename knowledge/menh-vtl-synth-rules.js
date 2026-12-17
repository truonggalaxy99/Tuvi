/* =========================================================
   CUNG MỆNH — RULE TỔNG HỢP ĐỦ 2 PDF
   - Vũ Tài Lục: Nam/Nữ Mệnh + chủ tinh then
   - Quách Ngọc Bội: ca quyết chi + thất hãm then
   Viết lại theo ý sách, không trích nguyên câu.
========================================================= */

(() => {
  "use strict";

  window.MenhVtlSynthRules = {
  "SOURCE": {
    "book": "Vũ Tài Lục + Quách Ngọc Bội (Toàn Thư)",
    "files": [
      "tu-vi-dau-so-toan-thu-1772701327.pdf",
      "Tu Vi Dau So Toan Thu  - Quach Ngoc Boi.pdf"
    ],
    "section": "Cung Mệnh — tổng hợp đủ hai nguồn",
    "note": "Viết lại theo ý sách, không trích nguyên câu. Giai đoạn quán chiếu: hoàn thiện cung Mệnh trước."
  },
  "MENH_RULES": [
    {
      "id": "MENH-BASE-01",
      "pages": "107/170",
      "source": "VTL+QNB",
      "when": {},
      "requireHam": false,
      "severity": "ref",
      "text": "Hai nguồn đều nhấn: luận Mệnh phải nhìn chính tinh thủ Mệnh, đắc/hãm, rồi mới xét hội tụ cát–sát theo tam phương tứ chính. Nam/nữ không đọc giống hệt nhau."
    },
    {
      "id": "MENH-TPTC-01",
      "pages": "63-64/170 + thực hành",
      "source": "VTL+QNB",
      "when": {},
      "requireHam": false,
      "severity": "ref",
      "text": "Khi luận Mệnh: sao thủ phải ở cung Mệnh; sao hội/củng/chiếu (Tả Hữu, Khoa Quyền Lộc, sát xung…) được xét trên cả tam phương tứ chính (hai cung tam hợp + đối cung)."
    },
    {
      "id": "MENH-TPTC-02",
      "pages": "64-71/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi",
            "Thiên Phủ",
            "Thái Dương",
            "Thái Âm",
            "Thiên Cơ",
            "Thiên Đồng",
            "Thiên Lương",
            "Thiên Tướng",
            "Vũ Khúc",
            "Tham Lang",
            "Cự Môn",
            "Liêm Trinh",
            "Thất Sát",
            "Phá Quân"
          ],
          [
            "Tả Phù",
            "Hữu Bật",
            "Thiên Khôi",
            "Thiên Việt",
            "Hóa Khoa",
            "Hóa Quyền",
            "Hóa Lộc",
            "Văn Xương",
            "Văn Khúc"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng Mệnh: cục tốt được nâng rõ. Ngược lại sát (Kình Đà Hỏa Linh Không Kiếp) chiếu phá từ tam phương/đối cung cũng tính là xung phá Mệnh."
    },
    {
      "id": "MENH-TPTC-03",
      "pages": "65-71/170 + 273-274/463",
      "source": "VTL+QNB",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi",
            "Thiên Phủ",
            "Thái Dương",
            "Thái Âm",
            "Thiên Cơ",
            "Thiên Đồng",
            "Thiên Lương",
            "Thiên Tướng",
            "Vũ Khúc",
            "Tham Lang",
            "Cự Môn",
            "Liêm Trinh",
            "Thất Sát",
            "Phá Quân"
          ],
          [
            "Kình Dương",
            "Đà La",
            "Hỏa Tinh",
            "Linh Tinh",
            "Địa Không",
            "Địa Kiếp",
            "Hóa Kỵ"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Sát tinh ở tam hợp hoặc đối cung chiếu về Mệnh (Kình/Đà/Hỏa/Linh/Không/Kiếp/Hóa Kỵ): kể như Mệnh bị xung phá — không chỉ nhìn sao nằm trong ô Mệnh."
    },
    {
      "id": "MENH-TV-01",
      "pages": "64-65/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Tử Vi thủ Mệnh là gốc tốt: phúc tài dễ mở, chỗ đứng rõ. Có Tả/Hữu/Tướng hội thì phú quý kèm danh."
    },
    {
      "id": "MENH-TV-02",
      "pages": "65/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Địa Không",
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tử Vi gặp Không/Kiếp: thọ kém, cục tốt bị cắt. Không được nói nhẹ."
    },
    {
      "id": "MENH-TV-03",
      "pages": "65/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Kình Dương",
            "Đà La"
          ],
          [
            "Hỏa Tinh",
            "Linh Tinh"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tử Vi bị Kình/Đà kèm Hỏa/Linh: sách nghiêng cửa xuất thế hơn công danh đời."
    },
    {
      "id": "MENH-TV-04",
      "pages": "65/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Phá Quân"
          ]
        ],
        "branches": [
          "Thìn",
          "Tuất"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tử–Phá ở Thìn/Tuất: có của nhưng danh dễ hư, tiếng không sạch."
    },
    {
      "id": "MENH-TV-05",
      "pages": "65/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Tham Lang"
          ]
        ],
        "branches": [
          "Mão",
          "Dậu"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tử Vi gặp Tham ở Mão/Dậu: khí cách dễ nghiêng về hầu hạ bất trung."
    },
    {
      "id": "MENH-TV-F01",
      "pages": "107/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Thiên Phủ"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Tử Vi ở Thân/Mệnh kèm Thiên Phủ và cát: phúc lộc dày, dễ được phong tặng."
    },
    {
      "id": "MENH-TV-F02",
      "pages": "107/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Phá Quân",
            "Tham Lang"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Tử–Phá–Tham hội, hoặc thêm Đào Hoa: duyên dễ gian truân, khí dâm/sảo tăng. Nói thẳng theo sách."
    },
    {
      "id": "MENH-TC-01",
      "pages": "65/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Cơ"
          ],
          [
            "Thái Âm",
            "Thiên Lương"
          ],
          [
            "Thái Dương"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thiên Cơ hội Âm/Lương với Nhật đắc chỗ: từ thường cũng có cửa giàu nhà. Có Khoa–Quyền–Lộc thì chức vị mở cao."
    },
    {
      "id": "MENH-TC-02",
      "pages": "65/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Cơ"
          ],
          [
            "Hóa Kỵ"
          ]
        ],
        "branches": [
          "Tỵ"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thiên Cơ gặp Hóa Kỵ ở Tỵ: tài chức dễ trôi, đời nghiêng phiêu bạt/cửa đạo."
    },
    {
      "id": "MENH-TC-F01",
      "pages": "108/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Thiên Cơ có cát nâng: việc giỏi, có khi hơn đấng trượng phu; thêm Quyền–Lộc thì vinh rõ."
    },
    {
      "id": "MENH-TC-F02",
      "pages": "108/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Cơ"
          ],
          [
            "Thái Âm"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Thiên Cơ đi với Thái Âm: đẹp nhưng dễ lãng–dâm, có của vẫn lệch duyên (thiếp/ca kỹ)."
    },
    {
      "id": "MENH-TD-01",
      "pages": "65-66/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thái Dương thủ Mệnh: phúc thọ nền dày. Có Quyền–Lộc và Khôi/Xương/Tả/Hữu thì phú quý lớn."
    },
    {
      "id": "MENH-TD-02",
      "pages": "66/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Dương"
        ],
        "branches": [
          "Sửu",
          "Mùi"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thái Dương ở Sửu/Mùi thiếu Khoa–Quyền–Lộc: phúc mỏng; thêm sát dễ bần, sự nghiệp kém."
    },
    {
      "id": "MENH-TD-03",
      "pages": "66/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thái Dương"
          ],
          [
            "Hóa Kỵ"
          ]
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Thái Dương hãm gặp Hóa Kỵ: việc tối, trục trặc, có cửa phá sản bất ngờ."
    },
    {
      "id": "MENH-TD-F01",
      "pages": "108-109/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Dương"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Thái Dương chính chiếu Thân/Mệnh: sắc đẹp, đoan trang; có cát dễ thành mệnh phụ."
    },
    {
      "id": "MENH-TD-F02",
      "pages": "108-109/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Dương"
        ],
        "gender": "Nữ"
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Nữ mệnh Thái Dương hãm bị sát: phải thận trọng tiến lui. Phản bối: tâm bất nhất, đoản thọ, khắc chồng/con — sách khuyên phận lẽ để giảm sóng gió."
    },
    {
      "id": "MENH-VK-01",
      "pages": "66/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Vũ Khúc thủ Mệnh: quyền, chí khí mạnh. Cát nâng thì phúc thọ khá trọn."
    },
    {
      "id": "MENH-VK-02",
      "pages": "66/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Vũ Khúc"
          ],
          [
            "Kình Dương",
            "Đà La",
            "Hỏa Tinh",
            "Linh Tinh",
            "Địa Không",
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Vũ Khúc bị sát xung nhiều: giàu cũng dễ lụn. Không kết thành 'ý chí thắng hết'."
    },
    {
      "id": "MENH-VK-F01",
      "pages": "109/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Vũ Khúc: tính khác thường, dễ tranh quyền với chồng nếu khí cường không được chế."
    },
    {
      "id": "MENH-TĐ-01",
      "pages": "67/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thiên Đồng thủ Mệnh: ôn hòa, phúc lộc, thọ. Miếu/vượng + cát thì thông minh, việc dễ thành."
    },
    {
      "id": "MENH-TĐ-02",
      "pages": "67/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Đồng"
          ],
          [
            "Hỏa Tinh",
            "Đà La"
          ]
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Thiên Đồng yếu/hãm bị Hỏa–Đà: rất hung; có Nguyệt/Lương cứu cũng chỉ nên an phận."
    },
    {
      "id": "MENH-TĐ-F01",
      "pages": "109-110/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Thiên Đồng: phúc hậu hơn nếu không bị sát phá duyên."
    },
    {
      "id": "MENH-LT-01",
      "pages": "67/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Liêm Trinh thủ Mệnh: khí phi thường, thích đường tranh đột phá mới dễ lên lớn."
    },
    {
      "id": "MENH-LT-02",
      "pages": "67/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Liêm Trinh"
          ],
          [
            "Tham Lang",
            "Phá Quân",
            "Kình Dương"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Liêm hội Tham/Phá/Kình: giàu chập chờn, nay còn mai mất."
    },
    {
      "id": "MENH-LT-03",
      "pages": "67/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ],
        "branches": [
          "Tỵ",
          "Hợi"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Liêm hãm Tỵ/Hợi: dù cát vây vẫn hung; nặng thì thương tật, sát nặng nguy tính mạng."
    },
    {
      "id": "MENH-LT-F01",
      "pages": "110/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Liêm Trinh thủ Thân/Mệnh: thông minh sắc sảo nhưng duyên dễ sóng gió nếu gặp sát/Tham."
    },
    {
      "id": "MENH-TP-01",
      "pages": "67-68/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Phủ"
          ],
          [
            "Hóa Quyền",
            "Hóa Lộc",
            "Lộc Tồn"
          ],
          [
            "Văn Xương",
            "Thiên Khôi",
            "Tả Phù",
            "Hữu Bật"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thiên Phủ có Lộc/Quyền và văn/Tả Hữu: dễ dựa thế quyền quý mà có vị."
    },
    {
      "id": "MENH-TP-02",
      "pages": "68/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Phủ"
          ],
          [
            "Hỏa Tinh",
            "Linh Tinh",
            "Kình Dương",
            "Đà La"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thiên Phủ bị Hỏa–Linh–Kình–Đà: gian trá, đời lận đận; Không/Kiếp phá thì phúc nghiêng cửa thiền."
    },
    {
      "id": "MENH-TP-F01",
      "pages": "110/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Thiên Phủ: thông minh sắc đẹp; có Tử Vi càng nổi. Phú nôm xem là bậc khó ai bì về phúc sắc nếu không sát phá."
    },
    {
      "id": "MENH-TA-01",
      "pages": "68/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Âm"
        ],
        "branches": [
          "Dậu",
          "Tuất",
          "Hợi"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thái Âm đắc Dậu/Tuất/Hợi: sáng, có tiếng; nhập miếu dễ thành khí quyền, thanh tú."
    },
    {
      "id": "MENH-TA-02",
      "pages": "68/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thái Âm"
          ],
          [
            "Thiên Cơ"
          ]
        ],
        "branches": [
          "Dần"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thái Âm tại Dần hội Thiên Cơ: khó nên cơ nghiệp lớn; nam dễ ở thế hầu hạ; thêm sát thì bần dai."
    },
    {
      "id": "MENH-TA-F01",
      "pages": "110-111/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Âm"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Thái Âm vượng: số sang, dễ quý. Hãm/phản thì duyên và phúc giảm rõ."
    },
    {
      "id": "MENH-TL-01",
      "pages": "68-69/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tham Lang"
        ],
        "branches": [
          "Thìn",
          "Tuất",
          "Sửu",
          "Mùi"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Tham ở tứ mộ: tốt. Hội Hỏa dễ oai danh võ/công. Có Tả Hữu dễ phú; thêm Khoa–Quyền–Lộc văn võ đủ."
    },
    {
      "id": "MENH-TL-02",
      "pages": "68/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tham Lang"
          ],
          [
            "Kình Dương"
          ],
          [
            "Đà La",
            "Thất Sát"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tham + Kình lại bị Đà/Sát: đời khốn cùng."
    },
    {
      "id": "MENH-TL-03",
      "pages": "68/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tham Lang"
          ],
          [
            "Vũ Khúc"
          ],
          [
            "Liêm Trinh",
            "Phá Quân",
            "Địa Không",
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tham–Vũ vướng Liêm/Phá/Không–Kiếp: nghề nào cũng khó ra nghề, đời vất vả."
    },
    {
      "id": "MENH-TL-F01",
      "pages": "111/170 + 120/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tham Lang"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Tham Lang đôn thủ: sách xếp khí dâm mạnh, duyên dễ lệch. Nói thẳng, không né."
    },
    {
      "id": "MENH-CM-01",
      "pages": "69/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Cự Môn"
        ],
        "branches": [
          "Tý",
          "Ngọ"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Cự ở Tý/Ngọ: dễ vinh. Tam phương Khoa–Quyền–Lộc thì quan lộ rất cao."
    },
    {
      "id": "MENH-CM-02",
      "pages": "69/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Cự hãm bị hung: miệng tiếng, thương miệng, tính thô."
    },
    {
      "id": "MENH-CM-03",
      "pages": "69/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Cự Môn"
          ],
          [
            "Kình Dương"
          ],
          [
            "Linh Tinh",
            "Hỏa Tinh"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Cự gặp Kình và Hỏa/Linh: bất tường, nóng điên đảo; nữ dễ cô độc phòng không."
    },
    {
      "id": "MENH-CM-F01",
      "pages": "120/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Cự Môn"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Cự (nhất là hội Cơ): dù đắc cũng dễ phá đãng duyên–danh. Sách khuyên nữ tránh Cự thủ Mệnh."
    },
    {
      "id": "MENH-TT-01",
      "pages": "69/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thiên Tướng thủ Mệnh: rất đáng mừng — tự chủ, chức vị, giàu sang."
    },
    {
      "id": "MENH-TT-02",
      "pages": "69/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Tướng"
          ],
          [
            "Vũ Khúc",
            "Phá Quân"
          ],
          [
            "Kình Dương",
            "Đà La",
            "Hỏa Tinh",
            "Linh Tinh"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tướng vướng Vũ/Phá và Dương–Đà–Hỏa–Linh: nếu không thợ/thương thì nghiêng cửa tăng ni."
    },
    {
      "id": "MENH-TT-F01",
      "pages": "111/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Thiên Tướng: thông minh giỏi, y lộc tài bạch phong; là dấu tốt rõ."
    },
    {
      "id": "MENH-TLG-01",
      "pages": "70/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thiên Lương thủ Mệnh: nền tốt, ôn hậu. Có Tả Hữu/Xương dễ quan và phú."
    },
    {
      "id": "MENH-TLG-02",
      "pages": "70/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Lương"
          ],
          [
            "Thiên Cơ",
            "Thái Dương"
          ],
          [
            "Văn Xương",
            "Tả Phù",
            "Hữu Bật"
          ]
        ],
        "branches": [
          "Tý",
          "Ngọ",
          "Dần",
          "Thân"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Lương hội Cơ/Nhật với Xương/Tả Hữu ở Tý–Ngọ–Dần–Thân: quan tư thanh, cửa bậc cao."
    },
    {
      "id": "MENH-TLG-03",
      "pages": "70/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Lương"
          ],
          [
            "Hỏa Tinh"
          ],
          [
            "Đà La",
            "Thất Sát"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Lương gặp Hỏa ở thế yếu lại Đà/Sát: bệnh, hao, phá nghiệp, dễ làm thuê."
    },
    {
      "id": "MENH-TLG-04",
      "pages": "70/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Cơ",
            "Thiên Lương"
          ]
        ],
        "branches": [
          "Thìn",
          "Tuất"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Cơ–Lương Thìn/Tuất: xấu. Phá ở Mão/Dậu cùng hệ xấu; nữ dễ cô độc khắc chồng con."
    },
    {
      "id": "MENH-TS-01",
      "pages": "71/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thất Sát"
        ],
        "branches": [
          "Dần",
          "Thân",
          "Tý",
          "Ngọ"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thất Sát Dần/Thân/Tý/Ngọ: khí anh hùng. Có Khôi–Việt/Tả–Hữu thì danh lộc mở."
    },
    {
      "id": "MENH-TS-02",
      "pages": "71/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thất Sát"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Thất Sát hãm: họa nặng; sát quá mạnh không chế có thể nguy đến chết."
    },
    {
      "id": "MENH-TS-03",
      "pages": "71/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thất Sát"
          ],
          [
            "Cự Môn"
          ],
          [
            "Kình Dương",
            "Đà La"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Sát yếu thêm Cự và Dương/Đà: dễ gãy xương/chấn thương; sách nghiêng tu tỉnh giảm nghiệp."
    },
    {
      "id": "MENH-TS-F01",
      "pages": "111-112/170 + 120/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thất Sát"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Thất Sát đôn thủ: đáng buồn — lanh lợi nhưng phúc kém vinh; khí trầm, duyên dễ sóng gió."
    },
    {
      "id": "MENH-TS-F02",
      "pages": "112/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thất Sát"
        ],
        "branches": [
          "Ngọ",
          "Tý"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Thất Sát ở Ngọ/Tý: sách vẫn ghi có cửa phúc thọ hơn hãm địa, nhưng không xóa khí sát."
    },
    {
      "id": "MENH-PQ-01",
      "pages": "71/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Phá Quân"
          ],
          [
            "Thất Sát"
          ],
          [
            "Tham Lang"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Phá–Sát–Tham miếu hội Mệnh: khí anh hùng. Quan tới tướng; dân giàu ruộng vườn."
    },
    {
      "id": "MENH-PQ-02",
      "pages": "71/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Phá Quân"
          ],
          [
            "Văn Xương"
          ],
          [
            "Tả Phù",
            "Hữu Bật"
          ]
        ],
        "branches": [
          "Tý",
          "Ngọ"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Phá Tý/Ngọ có Văn Xương và Tả Hữu: khảng khái, của dày, cửa công thần."
    },
    {
      "id": "MENH-PQ-03",
      "pages": "71/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Phá hãm: bỏ tổ nghiệp, tha hương cầu thực. Độc thủ kém; có Khoa–Quyền–Lộc mới đỡ."
    },
    {
      "id": "MENH-PQ-04",
      "pages": "71/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Phá Quân"
          ],
          [
            "Kình Dương",
            "Đà La"
          ],
          [
            "Hỏa Tinh",
            "Linh Tinh"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Phá bị Dương–Đà–Hỏa–Linh: thương tật/yểu; nghiêng đường tu hơn tranh đời."
    },
    {
      "id": "MENH-VX-01",
      "pages": "72/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Văn Xương vượng thủ Mệnh: chí lớn, học cao, đường tiến mở."
    },
    {
      "id": "MENH-VX-02",
      "pages": "72/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Văn Xương"
          ],
          [
            "Hóa Kỵ"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Văn Xương gặp Hóa Kỵ (nhất năm xung): thương tật hoặc yểu — phải nói thẳng."
    },
    {
      "id": "MENH-VX-F01",
      "pages": "112/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Văn Xương"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Văn Xương: thông minh, phúc sắc dễ mở nếu không sát phá nặng."
    },
    {
      "id": "MENH-VKH-01",
      "pages": "72/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Văn Khúc thủ Mệnh: tướng đường đường, chí ngang; thường dân cũng phúc hậu."
    },
    {
      "id": "MENH-VKH-02",
      "pages": "72/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Văn Khúc"
          ],
          [
            "Hóa Kỵ",
            "Hỏa Tinh"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Văn Khúc gặp Kỵ/Hỏa: miệng giỏi nhưng tam phương ác sát thì chiêu họa."
    },
    {
      "id": "MENH-VKH-F01",
      "pages": "112/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Văn Khúc: đẹp, thông minh, dễ hưởng phúc nếu không bị sát phá duyên."
    },
    {
      "id": "MENH-TPF-01",
      "pages": "72-73/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tả Phù"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Tả Phù: đôn hậu, hiểu rộng. Hội Tử/Phủ/Lộc–Quyền/Tham–Vũ thì văn võ có cửa hiển."
    },
    {
      "id": "MENH-TPF-02",
      "pages": "73/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tả Phù"
          ],
          [
            "Liêm Trinh",
            "Phá Quân",
            "Cự Môn"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tả Phù bị Liêm/Phá/Cự: tàn tật/yểu. Dương–Đà–Hỏa–Linh nhiều thì tiền chức không bền."
    },
    {
      "id": "MENH-HB-01",
      "pages": "73/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hữu Bật"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Hữu Bật: mưu, thông minh, bệ vệ. Không bị Hỏa/Kỵ/Dương–Đà phá thì tiền danh dễ tới."
    },
    {
      "id": "MENH-HB-02",
      "pages": "73/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Hữu Bật"
          ],
          [
            "Kình Dương",
            "Đà La",
            "Địa Không",
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Hữu Bật bị nhiều sát Dương–Đà–Không–Kiếp: mang tật mới mong tránh họa lớn."
    },
    {
      "id": "MENH-TH-F01",
      "pages": "112-113/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tả Phù",
          "Hữu Bật"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Tả/Hữu: hiền lương, quán xuyến. Có Tử/Phủ/Khôi–Tướng nâng thì phúc càng rõ."
    },
    {
      "id": "MENH-LTN-01",
      "pages": "47+73/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Lộc Tồn thủ Mệnh: quyết đoán, việc dễ thành, nhà cửa sung. Không có hãm địa cố định như sao khác."
    },
    {
      "id": "MENH-LTN-02",
      "pages": "47/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Lộc Tồn"
          ],
          [
            "Hóa Lộc"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Song Lộc (Lộc Tồn + Hóa Lộc) thủ Mệnh: suốt đời giàu sang, quyền lực dễ nắm — kể cả nữ."
    },
    {
      "id": "MENH-LTN-03",
      "pages": "73/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Lộc Tồn"
          ],
          [
            "Thiên Cơ"
          ],
          [
            "Địa Không",
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Lộc Tồn kỵ Thiên Cơ với Không/Kiếp, sợ Dương–Đà vây: nghiêng cửa chùa hơn tranh danh."
    },
    {
      "id": "MENH-LTN-F01",
      "pages": "113/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Lộc Tồn"
          ],
          [
            "Tử Vi",
            "Thiên Phủ",
            "Thiên Đồng"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Lộc Tồn hội Tử/Phủ/Đồng: phúc lộc và chỗ đứng tốt rõ."
    },
    {
      "id": "MENH-HL-01",
      "pages": "48/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Lộc"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Hóa Lộc thủ Mệnh/Thân: thần phúc đức. Gặp Khoa–Quyền dễ tới bậc lớn. Không sợ Đà–Hỏa–Kỵ xung như nhiều sao khác."
    },
    {
      "id": "MENH-HL-F01",
      "pages": "48+120/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Lộc"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Hóa Lộc: dấu đại cát; có cát tấu hợp dễ thành mệnh phụ. Sách xếp Hóa Lộc rất vinh cho nữ."
    },
    {
      "id": "MENH-TM-01",
      "pages": "47-48/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Mã"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thiên Mã vào Thân/Mệnh là dịch mã: cần Lộc/Tử/Phủ/Xương Khúc mới tốt. Lộc–Mã giao trì là cách hay; Mã gặp Không thì suốt đời bôn ba."
    },
    {
      "id": "MENH-TM-02",
      "pages": "48/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Mã"
          ],
          [
            "Địa Không",
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thiên Mã gặp Không/Vong: chạy ngược xuôi cả đời."
    },
    {
      "id": "MENH-KV-01",
      "pages": "73/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Khôi",
          "Thiên Việt"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Khôi/Việt ở Mệnh–Thân: tốt cho cả nam nữ. Hạn gặp Văn Xương: người thường cũng đủ lương; người có vị dễ thăng."
    },
    {
      "id": "MENH-TTUE-01",
      "pages": "76/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Tuế"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thái Tuế vào Mệnh mang khí hung tai. Nếu thiếu cát cứu, chức vị/hạn dễ phù trầm ầm ĩ."
    },
    {
      "id": "MENH-KD-01",
      "pages": "74/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Kình Dương"
        ],
        "branches": [
          "Thìn",
          "Tuất",
          "Sửu",
          "Mùi"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Kình ở tứ mộ: cứng nhưng thọ hơn; có Tử/Phủ dễ đầy của. Nhà võ gặp Kình trước Lộc thường thêm quyền."
    },
    {
      "id": "MENH-KD-02",
      "pages": "74/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Kình Dương"
          ],
          [
            "Đà La",
            "Hỏa Tinh"
          ],
          [
            "Địa Không",
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Kình đơn độc nhân/hãm bị Đà–Hỏa và Không–Kiếp: rất hung, có cửa chết đường."
    },
    {
      "id": "MENH-KD-F01",
      "pages": "51/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Kình Dương"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Kình nhập: dễ hạ cách nếu không cát cứu; thêm Kỵ/Không–Kiếp dễ tàn tật."
    },
    {
      "id": "MENH-DL-01",
      "pages": "74/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Đà La"
        ],
        "branches": [
          "Thìn",
          "Tuất",
          "Sửu",
          "Mùi"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Đà ở tứ mộ đỡ hơn; có Tử/Phủ thì tiền danh còn đường."
    },
    {
      "id": "MENH-DL-02",
      "pages": "74/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Đà La"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Đà hãm: thị phi miệng tiếng, tiền mất người xa, việc chẳng toại."
    },
    {
      "id": "MENH-DL-F01",
      "pages": "113/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Đà La"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Đà La: hạ cách. Dù có cát cũng dễ nghiêng khí dâm; y lộc không bền đẹp."
    },
    {
      "id": "MENH-HLN-01",
      "pages": "74/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Hỏa Tinh",
            "Linh Tinh"
          ],
          [
            "Tham Lang",
            "Tử Vi",
            "Thiên Phủ"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Hỏa/Linh miếu cần Tham hoặc Tử/Phủ hội mới thành uy."
    },
    {
      "id": "MENH-HLN-F01",
      "pages": "120/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Kình Dương",
          "Đà La",
          "Hỏa Tinh",
          "Linh Tinh",
          "Địa Không",
          "Địa Kiếp"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh kỵ Dương–Đà–Hỏa–Linh–Không–Kiếp thủ/xung Mệnh: sách liệt vào nhóm không nên gặp."
    },
    {
      "id": "MENH-KK-01",
      "pages": "74-75/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Địa Không"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Không thủ Mệnh: nghiêng số xuất gia. Có Xương/Tướng và nhiều cát mới nói phúc ấm tổ; không thì đừng tô 'tâm linh cao'."
    },
    {
      "id": "MENH-DK-01",
      "pages": "75/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Địa Kiếp"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Kiếp vào Mệnh: tật sớm, đời cực. Gặp Dương–Đà càng tàn khổ."
    },
    {
      "id": "MENH-HQ-01",
      "pages": "48+75/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Quyền"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Hóa Quyền cần cát nâng mới hiên ngang. Hội Khoa–Lộc: xuất tướng nhập tướng. Hội Cự/Vũ dễ nghiêng biên quyền."
    },
    {
      "id": "MENH-HQ-F01",
      "pages": "48/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Quyền"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Hóa Quyền: trong ngoài cân, có cửa mệnh phụ nếu không sát phá nặng."
    },
    {
      "id": "MENH-HKH-01",
      "pages": "48+76/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Khoa"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Hóa Khoa thủ Mệnh: khí văn, cửa khoa bảng/hiển đạt. Hội Xương/Khôi Việt càng sáng. Gặp ác sát vẫn thuộc loại văn vượt chúng."
    },
    {
      "id": "MENH-HKH-F01",
      "pages": "48+119/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Khoa"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Hóa Khoa: luôn tốt — đức độ, thanh cao; không sợ ác tinh như nhiều sao khác."
    },
    {
      "id": "MENH-HKY-01",
      "pages": "49+76/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Kỵ"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Hóa Kỵ không nên gặp. Có cát cứu vẫn giàu trong lo. Đại/tiểu hạn gặp Kỵ dễ lận đận dài. Tham/Phá hãm dù Kỵ đắc cũng bất lợi."
    },
    {
      "id": "MENH-HKY-F01",
      "pages": "119/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Kỵ"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Hóa Kỵ: khí bất thường, duyên và lòng người dễ lệch; thêm sát thì đời không yên."
    },
    {
      "id": "MENH-PHU-01",
      "pages": "76/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hồng Loan",
          "Bát Tọa",
          "Thiên Phủ",
          "Địa Không"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Phú nôm: Hồng Loan/Bát Tọa sáng ở Thân–Mệnh — cửa công danh sớm. Phủ gặp Không thì tài suy, khó giữ của truyền đời."
    },
    {
      "id": "MENH-QNB-HOP-Tý",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Tý"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Tý: QNB ưa Tham/Sát/Thái Âm và Cơ–Lương–Tướng chiếu phúc. Người Canh/Tân/Ất/Quý dễ đẹp cục phú quý."
    },
    {
      "id": "MENH-QNB-HOP-Sửu",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Sửu"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Sửu: Nhật–Nguyệt triều là then. Người Bính (và hệ Tuất) dễ phúc lộc; chính tọa bình thường thì luận trung cục, đối chiếu mới ra phú."
    },
    {
      "id": "MENH-QNB-HOP-Dần",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Dần"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Dần: Cự–Nhật tốt; Sát–Lương trăm sự thông. Thân/Tỵ/Canh dễ cát; nam quan nữ phong."
    },
    {
      "id": "MENH-QNB-HOP-Mão",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Mão"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Mão: Cơ–Cự–Vũ hội tốt. Tân/Ất dễ phúc; nam lộc kho, nữ hưởng phong."
    },
    {
      "id": "MENH-QNB-HOP-Thìn",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Thìn"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Thìn (và Mùi trong câu): Cơ–Lương tọa, Phủ ở Tuất là cực phong — phú quý lâu."
    },
    {
      "id": "MENH-QNB-HOP-Tỵ",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Tỵ"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Tỵ (và Mùi): Cơ–Tướng lâm, Tử–Phủ triều thì phúc sâu. Mậu/Tân/Nhâm/Bính dễ quý, đời thuận ít tai."
    },
    {
      "id": "MENH-QNB-HOP-Ngọ",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Ngọ"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Ngọ: Tử–Phủ–Nhật; Đồng/Cơ/Lương/Phá/Sát ưa hội. Giáp/Đinh/Kỷ/Quý dễ phúc lộc dày."
    },
    {
      "id": "MENH-QNB-HOP-Mùi",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Mùi"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Mùi: Tử–Vũ–Liêm–Đồng; Nhật–Nguyệt–Cự ưa hội. Nữ phúc thọ; nam có cửa tam công."
    },
    {
      "id": "MENH-QNB-HOP-Thân",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Thân"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Thân: Tử–Trinh–Lương–Đồng; Vũ–Cự ưa hội. Giáp/Canh/Quý dễ đắc chí phú quý."
    },
    {
      "id": "MENH-QNB-HOP-Dậu",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Dậu"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Dậu: rất ưa Thái Âm; Cự–Nhật nên ở xung. Tân/Ất dễ quý cách, phúc lộc dài."
    },
    {
      "id": "MENH-QNB-HOP-Tuất",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Tuất"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Tuất Tử Vi xung Thìn: phú mà dễ bất quý, danh hư. Canh + cát mới nhiều quyền lộc — nghiêng thương mại hơn quan."
    },
    {
      "id": "MENH-QNB-HOP-Hợi",
      "pages": "262-266/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Hợi"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Hợi rất ưa Thái Âm: phúc lộc mở, nam nữ đều xứng, phú quý bền."
    },
    {
      "id": "MENH-QNB-PHA-Tý",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Tý"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Tý/Ngọ gặp Thiên Cơ lạc hãm (và Sửu Cự–Linh): dù hóa cát vẫn khó an bình — phú quý mà bất ninh."
    },
    {
      "id": "MENH-QNB-PHA-Sửu",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Sửu"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Sửu Cự–Linh lạc hãm: cùng hệ bất ninh dù hóa cát."
    },
    {
      "id": "MENH-QNB-PHA-Dần",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Dần"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Dần Cơ–Xương–Khúc–Nguyệt hội: dù cát cũng chẳng phong; nam dễ tôi mọi, nữ xướng tỳ; không yểu thì bần."
    },
    {
      "id": "MENH-QNB-PHA-Mão",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Mão"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Mão Âm gặp Kình: hóa cát cũng không toàn; thêm sát thì đầu hung."
    },
    {
      "id": "MENH-QNB-PHA-Thìn",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Thìn"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Thìn Cự–Tử–Đồng: hóa cát chưa toàn; thêm sát thì hung đầu."
    },
    {
      "id": "MENH-QNB-PHA-Tỵ",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Tỵ"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Tỵ Vũ–Nguyệt–Lương–Cự và Tham–Liêm đến: dù cát chiếu tam phương cũng bất quý, hạ tiện bần."
    },
    {
      "id": "MENH-QNB-PHA-Ngọ",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Ngọ"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Ngọ Tham–Cự–Nguyệt–Xương kỵ Dương/Nhận tam hợp: hóa cát đường quan cũng chợt thành chợt bại, già dễ cùng."
    },
    {
      "id": "MENH-QNB-PHA-Mùi",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Mùi"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Mùi Cự–Nhật: dễ khắc thương, bôn ba quan sự; hoặc nghiêng tiện nhân/xuất thế."
    },
    {
      "id": "MENH-QNB-PHA-Thân",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Thân"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Thân Cơ–Cự là phá cách: nam lãng, nữ bần. Thân/Dậu thấy Tham thì chẳng hiển."
    },
    {
      "id": "MENH-QNB-PHA-Dậu",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Dậu"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Thân–Dậu thấy Tham: nam nữ đều khó hiển vinh."
    },
    {
      "id": "MENH-QNB-PHA-Tuất",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Tuất"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Tuất Tử–Phá hội; Đồng–Nhật cũng hung: cô hàn/yểu hoặc cần khổ mới khỏi bần."
    },
    {
      "id": "MENH-QNB-PHA-Hợi",
      "pages": "266-269/463",
      "source": "QNB",
      "when": {
        "branches": [
          "Hợi"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh Hợi Tham–Hỏa–Lương–Đồng: phiêu lãng; phú quý dễ yểu, không thì lệ bộc/bần."
    },
    {
      "id": "MENH-QNB-PHA-ACT-TY",
      "pages": "266/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ],
        "branches": [
          "Tý",
          "Ngọ"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Mệnh Tý/Ngọ có Thiên Cơ hãm: dù hóa cát vẫn bất ninh — phú quý khó an."
    },
    {
      "id": "MENH-QNB-PHA-ACT-SUU",
      "pages": "266/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Cự Môn"
          ],
          [
            "Linh Tinh"
          ]
        ],
        "branches": [
          "Sửu"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Sửu có Cự kèm Linh hãm: cùng hệ bất ninh."
    },
    {
      "id": "MENH-QNB-PHA-ACT-DAN",
      "pages": "266-267/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Cơ"
          ],
          [
            "Văn Xương",
            "Văn Khúc",
            "Thái Âm"
          ]
        ],
        "branches": [
          "Dần"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Dần có Cơ hội Xương/Khúc/Nguyệt: dù cát cũng chẳng phong; dễ tôi mọi/xướng tỳ, không yểu thì bần."
    },
    {
      "id": "MENH-QNB-PHA-ACT-MAO",
      "pages": "267/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Thái Âm"
          ],
          [
            "Kình Dương"
          ]
        ],
        "branches": [
          "Mão"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Mão Thái Âm gặp Kình: hóa cát cũng không toàn; thêm sát thì hung đầu."
    },
    {
      "id": "MENH-QNB-PHA-ACT-THIN",
      "pages": "267/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Cự Môn"
          ],
          [
            "Tử Vi",
            "Thiên Đồng"
          ]
        ],
        "branches": [
          "Thìn"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Thìn có Cự với Tử/Đồng: hóa cát chưa toàn; thêm sát thì hung."
    },
    {
      "id": "MENH-QNB-PHA-ACT-TY2",
      "pages": "267/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Vũ Khúc",
            "Thái Âm",
            "Thiên Lương",
            "Cự Môn"
          ],
          [
            "Tham Lang",
            "Liêm Trinh"
          ]
        ],
        "branches": [
          "Tỵ"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Tỵ có Vũ/Nguyệt/Lương/Cự và Tham–Liêm: dù cát tam phương cũng bất quý, hạ tiện."
    },
    {
      "id": "MENH-QNB-PHA-ACT-NGO",
      "pages": "268/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Tham Lang",
            "Cự Môn",
            "Thái Âm",
            "Văn Xương"
          ],
          [
            "Kình Dương"
          ]
        ],
        "branches": [
          "Ngọ"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Ngọ Tham–Cự–Nguyệt–Xương kỵ Kình tam hợp: quan lộ chợt thành chợt bại, già dễ cùng."
    },
    {
      "id": "MENH-QNB-PHA-ACT-MUI",
      "pages": "268/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Cự Môn"
          ],
          [
            "Thái Dương"
          ]
        ],
        "branches": [
          "Mùi"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Mùi có Cự–Nhật: khắc thương, bôn ba quan sự; nghiêng tiện nhân hoặc xuất thế."
    },
    {
      "id": "MENH-QNB-PHA-ACT-THAN",
      "pages": "268/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Cơ"
          ],
          [
            "Cự Môn"
          ]
        ],
        "branches": [
          "Thân"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Thân Cơ–Cự: phá cách — nam lãng nữ bần. Có Tham càng chẳng hiển."
    },
    {
      "id": "MENH-QNB-PHA-ACT-DAU",
      "pages": "268/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Tham Lang"
        ],
        "branches": [
          "Dậu",
          "Thân"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Dậu/Thân thấy Tham: nam nữ khó hiển vinh."
    },
    {
      "id": "MENH-QNB-PHA-ACT-TUAT",
      "pages": "269/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Phá Quân"
          ]
        ],
        "branches": [
          "Tuất"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Tuất Tử–Phá; Đồng/Nhật cũng hung: cô hàn/yểu hoặc cần khổ mới khỏi bần."
    },
    {
      "id": "MENH-QNB-PHA-ACT-HOI",
      "pages": "269/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Tham Lang"
          ],
          [
            "Hỏa Tinh"
          ],
          [
            "Thiên Lương",
            "Thiên Đồng"
          ]
        ],
        "branches": [
          "Hợi"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Hợi Tham–Hỏa–Lương–Đồng: phiêu lãng; phú quý dễ yểu, không thì lệ bộc/bần."
    },
    {
      "id": "MENH-QNB-01",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Kình Dương"
        ],
        "branches": [
          "Mão",
          "Dậu"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mão/Dậu gặp Kình (Dương Nhận): QNB xếp bất hỉ — hung then rõ."
    },
    {
      "id": "MENH-QNB-02",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Phá Quân"
          ]
        ],
        "branches": [
          "Thìn",
          "Tuất"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thìn/Tuất có đủ Tử và Phá: QNB xếp triều La Võng — bất lợi."
    },
    {
      "id": "MENH-QNB-03",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Thái Âm"
          ],
          [
            "Cự Môn"
          ]
        ],
        "branches": [
          "Ngọ"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Ngọ có Âm và Cự: QNB nói bất kham xưng."
    },
    {
      "id": "MENH-QNB-04",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Cơ"
          ],
          [
            "Cự Môn"
          ]
        ],
        "branches": [
          "Dậu"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Dậu có Cơ và Cự: Nhật vô tinh — hạ cách/thất hãm."
    },
    {
      "id": "MENH-QNB-05",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Tham Lang"
          ],
          [
            "Thất Sát"
          ]
        ],
        "branches": [
          "Tỵ",
          "Hợi"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tỵ/Hợi có Tham và Sát: cư hãm địa."
    },
    {
      "id": "MENH-QNB-06",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Phá Quân"
        ],
        "branches": [
          "Mão",
          "Dậu"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Phá Quân Mão/Dậu: bất vi thanh."
    },
    {
      "id": "MENH-QNB-07",
      "pages": "274/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Hóa Kỵ"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Mệnh nhược/hãm gặp Kỵ: yểu hoặc hạ tiện — lục súc chi mệnh bất khả bình."
    },
    {
      "id": "MENH-QNB-08",
      "pages": "274/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Địa Không"
          ],
          [
            "Địa Kiếp"
          ],
          [
            "Kình Dương"
          ],
          [
            "Hỏa Tinh",
            "Linh Tinh"
          ]
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Không + Kiếp + Kình + (Hỏa hoặc Linh) trên Mệnh yếu: cùng hệ yểu/hạ tiện."
    },
    {
      "id": "MENH-QNB-09",
      "pages": "279/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Phá Quân thủ Mệnh lại hãm: định bần tiện — nhất sinh cô bần."
    },
    {
      "id": "MENH-QNB-10",
      "pages": "279/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Lộc Tồn",
            "Hóa Lộc"
          ],
          [
            "Địa Không"
          ],
          [
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Lộc Tồn/Hóa Lộc tọa Mệnh nhưng gặp Không và Kiếp: lưỡng trùng hoa cái — lộc bị hại kép."
    },
    {
      "id": "MENH-QNB-11",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Thái Âm"
        ],
        "branches": [
          "Mão",
          "Thìn",
          "Tỵ",
          "Ngọ"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mão–Thìn–Tỵ–Ngọ gặp Thái Âm: QNB không ưa. Tuất–Hợi gặp Thái Dương cũng bất dung."
    },
    {
      "id": "MENH-QNB-12",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Thái Dương"
        ],
        "branches": [
          "Tuất",
          "Hợi"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tuất/Hợi gặp Thái Dương: QNB xếp bất dung."
    },
    {
      "id": "MENH-QNB-13",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ],
        "branches": [
          "Thân"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thân hội Vũ: QNB xếp hạ cách."
    },
    {
      "id": "MENH-QNB-14",
      "pages": "273/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Tham Lang"
          ],
          [
            "Hóa Lộc"
          ]
        ],
        "branches": [
          "Thìn",
          "Tuất",
          "Sửu",
          "Mùi"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Tham hóa Lộc cư tứ mộ: dù gặp cát cũng chỉ trung bình — không được phóng đại thành đại cục."
    },
    {
      "id": "MENH-QNB-CUC-01",
      "pages": "275/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Thái Dương"
        ],
        "branches": [
          "Ngọ"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Kim xán quang huy: Thái Dương đơn thủ, Mệnh tại Ngọ — quý cách theo QNB."
    },
    {
      "id": "MENH-QNB-CUC-02",
      "pages": "275/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Thái Âm"
        ],
        "branches": [
          "Hợi"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nguyệt lạc Hợi: Thái Âm thủ Mệnh tại Hợi — quý cách (Nguyệt lãng thiên môn)."
    },
    {
      "id": "MENH-QNB-CUC-03",
      "pages": "275/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Thái Dương"
        ],
        "branches": [
          "Mão"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nhật xuất Phù Tang: Thái Dương tại Mão thủ Mệnh — quý cách."
    },
    {
      "id": "MENH-QNB-CUC-04",
      "pages": "276/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Tả Phù",
            "Hữu Bật"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Quân thần khánh hội: Tử Vi với Tả/Hữu cùng thủ Mệnh — quý; thêm Vũ/Tướng/Âm càng đẹp."
    },
    {
      "id": "MENH-QNB-CUC-05",
      "pages": "276/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Khôi"
          ],
          [
            "Thiên Việt"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Tọa quý hướng quý: Khôi Việt tại Mệnh cùng tọa/củng — quý cách."
    },
    {
      "id": "MENH-QNB-CUC-06",
      "pages": "277/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ],
        "branches": [
          "Mão"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Vũ Khúc thủ viên: Vũ Khúc thủ Mệnh tại Mão mới đúng cách này; chỗ khác không tính."
    },
    {
      "id": "MENH-QNB-CUC-07",
      "pages": "278/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Hóa Quyền"
          ],
          [
            "Hóa Lộc"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Quyền Lộc sinh phùng: Hóa Quyền + Hóa Lộc thủ Mệnh miếu/vượng — quý; hãm thì không."
    },
    {
      "id": "MENH-QNB-CUC-08",
      "pages": "278/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Kình Dương"
        ],
        "branches": [
          "Thìn",
          "Tuất",
          "Sửu",
          "Mùi"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Dương Nhận nhập miếu: Kình ở Thìn/Tuất/Sửu/Mùi thủ Mệnh có cát — cách này mới thành."
    },
    {
      "id": "MENH-QNB-CUC-09",
      "pages": "278/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Tử Vi"
          ],
          [
            "Thái Dương"
          ],
          [
            "Thái Âm"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Kim dư phù giá: Tử Vi thủ Mệnh, Nhật–Nguyệt giáp trước sau — phù giá xe vàng."
    },
    {
      "id": "MENH-QNB-CUC-10",
      "pages": "279/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Liêm Trinh"
          ],
          [
            "Địa Không",
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Sinh bất phùng thời: Mệnh tọa Không/Vong gặp Liêm — bần tiện cục."
    },
    {
      "id": "MENH-QNB-CUC-11",
      "pages": "279/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Vũ Khúc"
          ],
          [
            "Liêm Trinh"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Tài dữ Tù cừu: Vũ Khúc và Liêm cùng thủ Thân/Mệnh — thù địch, không êm."
    },
    {
      "id": "MENH-QNB-CUC-12",
      "pages": "279/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Kình Dương",
            "Đà La",
            "Hỏa Tinh",
            "Linh Tinh"
          ]
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Quân tử tại dã: tứ sát thủ Thân/Mệnh lại hãm — phải ở chốn quê mùa/thấp."
    },
    {
      "id": "MENH-PQ-F01",
      "pages": "112/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Phá Quân"
        ],
        "branches": [
          "Tý",
          "Ngọ"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Phá ở Tý/Ngọ (nhập miếu): tính mạnh, vẫn có cửa phúc thọ hơn chỗ khác."
    },
    {
      "id": "MENH-PQ-F02",
      "pages": "112+120/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Phá Quân"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Phá đôn thủ: tính cô độc khó rõ ràng; sách bảo bất nghi phùng nếu không đúng miếu."
    },
    {
      "id": "MENH-TLG-F01",
      "pages": "111/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Thiên Lương thủ: phúc dày nếu không dính Cơ–Lương Thìn/Tuất hay Phá Mão/Dậu."
    },
    {
      "id": "MENH-TLG-F02",
      "pages": "111+120/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Cơ",
            "Thiên Lương"
          ]
        ],
        "branches": [
          "Thìn",
          "Tuất"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ: Cơ–Lương Thìn/Tuất xấu; Âm hãm gặp Lương dễ dâm–bần. Nói thẳng theo sách."
    },
    {
      "id": "MENH-TĐ-F02",
      "pages": "109-110/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh Thiên Đồng: thông minh linh lợi; nếu khí lệch sách cũng ghi cửa dâm/sảo — phải xem sát kèm."
    },
    {
      "id": "MENH-VK-F02",
      "pages": "109+120/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh Vũ Khúc: quả tú/cô độc; gặp Quyền dễ tranh quyền chồng. Không tô thành 'mạnh mẽ đáng khen' nếu sách đang cảnh báo."
    },
    {
      "id": "MENH-LT-F02",
      "pages": "110/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Liêm Trinh"
          ],
          [
            "Tham Lang",
            "Phá Quân",
            "Vũ Khúc"
          ],
          [
            "Đà La",
            "Hỏa Tinh"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ Liêm gặp Tham/Phá/Vũ thêm Đà–Hỏa: cực tiện dụng / duyên thấp — hung rõ."
    },
    {
      "id": "MENH-TT-F02",
      "pages": "111/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Thiên Tướng"
          ],
          [
            "Thất Sát",
            "Phá Quân"
          ],
          [
            "Kình Dương",
            "Đà La",
            "Hỏa Tinh",
            "Linh Tinh"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ Tướng hội Sát/Phá và Dương–Đà–Hỏa–Linh: sát chồng — phải luận nặng."
    },
    {
      "id": "MENH-VX-F02",
      "pages": "112/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Văn Xương"
          ],
          [
            "Liêm Trinh",
            "Phá Quân"
          ],
          [
            "Kình Dương",
            "Hỏa Tinh",
            "Hóa Kỵ"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ Văn Xương gặp Liêm/Phá hãm thêm Kình/Hỏa/Kỵ: duyên và thân dễ tổn."
    },
    {
      "id": "MENH-TH-F02",
      "pages": "112-113/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Tả Phù",
            "Hữu Bật"
          ],
          [
            "Hỏa Tinh",
            "Đà La",
            "Thất Sát",
            "Phá Quân"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ Tả/Hữu gặp Hỏa–Đà, Sát/Phá: yểu, lấy chồng không ổn vị."
    },
    {
      "id": "MENH-LTN-F02",
      "pages": "113/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Lộc Tồn"
          ],
          [
            "Địa Không",
            "Địa Kiếp",
            "Linh Tinh",
            "Hỏa Tinh"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ Lộc ở thế xấu bị Không–Kiếp–Linh–Hỏa không có cát cứu: vợ/chồng và nhà cửa nghiêng tai."
    },
    {
      "id": "MENH-KD-F02",
      "pages": "113/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Kình Dương"
          ],
          [
            "Hỏa Tinh",
            "Thiên Cơ",
            "Cự Môn",
            "Hóa Kỵ"
          ]
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ Kình gặp Hỏa/Cơ/Cự/Kỵ: thường dung / duyên tạp — hạ cách dễ thành."
    },
    {
      "id": "MENH-HLN-F02",
      "pages": "114/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hỏa Tinh",
          "Linh Tinh"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ Hỏa–Linh cần Tham đắc địa/tam hợp mới đỡ. Đôn thủ bị ác sát: gái non yểu. Hai sao này nhập mệnh nữ rất khó đương."
    },
    {
      "id": "MENH-HQ-F02",
      "pages": "114/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Quyền"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ Hóa Quyền: ưa đoạt quyền chồng — nói thẳng, không né."
    },
    {
      "id": "MENH-CM-F02",
      "pages": "110/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Cự Môn"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ Cự đắc cách vẫn có cửa quý, nhưng hội Cơ dễ phá đãng; sách vẫn cảnh báo Cự với nữ."
    },
    {
      "id": "MENH-NU-BASE",
      "pages": "107+120/170",
      "source": "VTL",
      "when": {
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Nữ mệnh quý nhu thuận; cương động thường vất vả. Thứ tự xem khác nam: sau Thân/Mệnh đến Phúc, rồi Phu. Kỵ Dương–Đà–Hỏa–Linh–Không–Kiếp–Cự thủ/xung."
    },
    {
      "id": "MENH-PHU-02",
      "pages": "76/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hồng Loan",
          "Bát Tọa"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Phú nôm Thân–Mệnh: có Hồng Loan/Bát Tọa sáng — công danh sớm. Thiếu cát mà Phủ dính Không — tài suy, khó để của."
    },
    {
      "id": "MENH-PHU-03",
      "pages": "120/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Phủ",
          "Thiên Tướng",
          "Thái Dương",
          "Thiên Khôi",
          "Tả Phù",
          "Hữu Bật"
        ],
        "gender": "Nữ"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ: Phủ–Tướng triều thì chồng hiền con quý; Nhật thủ nữ sớm gặp chồng hay nếu không hãm. Khôi/Tả–Hữu/Tướng là phúc thọ then."
    },
    {
      "id": "MENH-VOID-01",
      "pages": "170/463 + 293/463",
      "source": "QNB",
      "when": {
        "anyVoidOnMenh": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh đóng chỗ Tuần hoặc Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm và cát cứu lúc này thành then, không luận như cung thường."
    },
    {
      "id": "MENH-VOID-02",
      "pages": "174/463",
      "source": "QNB",
      "when": {
        "anyVoidOnMenh": true
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Thân/Mệnh tọa Không Vong: sách bảo luận thăng trầm theo then yếu (cát tụ hay sát phá), không kết cứng một chiều."
    },
    {
      "id": "MENH-VOID-03",
      "pages": "201/463",
      "source": "QNB",
      "when": {
        "anyVoidOnMenh": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh và khí cách Không Vong mà thiếu cát tụ: công danh dễ lận đận; thêm sát thì khó thành tựu."
    },
    {
      "id": "MENH-VOID-04",
      "pages": "164/463 + 279/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Thiên Mã"
        ],
        "anyVoidOnMenh": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thiên Mã thủ/hội Mệnh mà Mệnh đang Tuần/Triệt (Không Vong): vong mã — suốt đời bôn ba; Lộc xung hội cũng khó cứu hết."
    },
    {
      "id": "MENH-VOID-05",
      "pages": "273/463 + 5/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Thiên Cơ",
          "Thiên Lương"
        ],
        "anyVoidOnMenh": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Cơ hoặc Lương thủ Mệnh mà cung đang Không Vong (Tuần/Triệt): sách nghiêng cửa tăng đạo / xuất thế hơn tranh danh đời."
    },
    {
      "id": "MENH-VOID-06",
      "pages": "278/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ],
        "anyVoidOnMenh": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh tọa Không Vong gặp Liêm Trinh: cục sinh bất phùng thời — bần tiện."
    },
    {
      "id": "MENH-VOID-07",
      "pages": "279/463",
      "source": "QNB",
      "when": {
        "requireAllGroups": [
          [
            "Lộc Tồn",
            "Hóa Lộc"
          ],
          [
            "Địa Không",
            "Địa Kiếp"
          ]
        ],
        "anyVoidOnMenh": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Lộc Tồn/Hóa Lộc trên Mệnh đang Tuần/Triệt lại gặp Không–Kiếp: lưỡng trùng hại lộc — của cải dễ mất gốc."
    },
    {
      "id": "MENH-VOID-08",
      "pages": "197/463 + 105/170",
      "source": "VTL+QNB",
      "when": {
        "anyStars": [
          "Đào Hoa",
          "Hồng Loan",
          "Thiên Hỷ",
          "Tham Lang"
        ],
        "gender": "Nữ",
        "anyVoidOnMenh": true
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nữ mệnh gặp khí dâm/hoa mà có Tuần Triệt án ngữ: sách có đường hóa đoan trinh — void cắt lực hoa hơn là thêm họa."
    },
    {
      "id": "MENH-VOID-TUAN",
      "pages": "293/463",
      "source": "QNB",
      "when": {
        "tuanOnMenh": true
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh đúng cung Tuần Trung Không Vong: tuần không án ngữ riêng — ưu tiên xét cát có còn lực hay không trước khi kết phúc."
    },
    {
      "id": "MENH-VOID-TRIET",
      "pages": "293/463",
      "source": "QNB",
      "when": {
        "trietOnMenh": true
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh đúng cung Triệt Lộ Không Vong: triệt lộ cắt ngang — đường công danh/đi lại dễ bị chặn, cần cát cứu mới nói gỡ."
    },
    {
      "id": "MENH-VTS-01",
      "pages": "174/463 + 184/463",
      "source": "QNB",
      "when": {
        "trangSinh": [
          "Tràng Sinh",
          "Đế Vượng"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Mệnh an ở Sinh–Vượng (Tràng Sinh / Đế Vượng): cường cung, sách nghiêng phú quý nếu không lạc Không Vong và có cát phù."
    },
    {
      "id": "MENH-VTS-02",
      "pages": "174/463 + 193/463",
      "source": "QNB",
      "when": {
        "trangSinh": [
          "Quan Đới",
          "Lâm Quan"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Mệnh an Quan Đới / Lâm Quan: khí trưởng thành, cửa danh dễ mở hơn các cung suy tuyệt — vẫn phải có chính tinh và cát chứng."
    },
    {
      "id": "MENH-VTS-03",
      "pages": "164/463 + 200/463",
      "source": "QNB",
      "when": {
        "trangSinh": [
          "Mộc Dục",
          "Suy"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh an Mộc Dục / Suy: gần bại địa — phát dễ thành hoa sớm tàn nếu thiếu chế hóa và cát cứu."
    },
    {
      "id": "MENH-VTS-04",
      "pages": "164/463 + 280/463",
      "source": "QNB",
      "when": {
        "trangSinh": [
          "Bệnh",
          "Tử",
          "Mộ",
          "Tuyệt"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh an Bệnh / Tử / Mộ / Tuyệt: hình sát bại tuyệt — hung nếu thiếu cát miếu; có cát miếu vẫn chỉ là cầm cự, không nói suông hanh thông."
    },
    {
      "id": "MENH-VTS-05",
      "pages": "164/463",
      "source": "QNB",
      "when": {
        "trangSinh": [
          "Thai",
          "Dưỡng"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh an Thai / Dưỡng: khí đầu thai, lực còn non — luận chậm chín hơn Sinh Vượng; cần cát nâng mới nói đắc thế."
    },
    {
      "id": "MENH-VTS-06",
      "pages": "4/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Tham Lang"
        ],
        "trangSinh": "Tràng Sinh"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Tham Lang đồng cung Tràng Sinh: sách cho thọ cách (thọ như Bành Tổ) — chỉ khi đúng Tràng Sinh trên Mệnh."
    },
    {
      "id": "MENH-VTS-07",
      "pages": "88/170 + 4/463",
      "source": "VTL+QNB",
      "when": {
        "anyStars": [
          "Thiên Mã"
        ],
        "trangSinh": "Tràng Sinh"
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thiên Mã hội Tràng Sinh trên khung Mệnh/TPTC: dịch mã gặp đất sinh — động mà có chỗ dựa, hơn Mã lạc Không Vong."
    },
    {
      "id": "MENH-VTS-08",
      "pages": "174/463 + 170/463",
      "source": "QNB",
      "when": {
        "anyVoidOnMenh": true,
        "trangSinh": [
          "Tràng Sinh",
          "Đế Vượng"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Sinh/Vượng nhưng đang Tuần/Triệt: sách vẫn lấy Không Vong làm then — đắc thất phải xem lại, không kết phú quý cứng."
    },
    {
      "id": "MENH-VTS-09",
      "pages": "200/463 + 280/463",
      "source": "QNB",
      "when": {
        "anyVoidOnMenh": true,
        "trangSinh": [
          "Mộc Dục",
          "Suy",
          "Bệnh",
          "Tử",
          "Mộ",
          "Tuyệt"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh Bại/Tuyệt lại thêm Tuần/Triệt: hình sát bại tuyệt chồng Không Vong — cục nặng, chỉ còn nói gỡ nếu có nhiều cát miếu thực sự."
    },
    {
      "id": "MENH-DH-01",
      "pages": "63-64/170 + 174/463",
      "source": "VTL+QNB",
      "when": {},
      "requireHam": false,
      "severity": "ref",
      "text": "Trước mọi cách cục: đọc đắc/hãm chính tinh thủ Mệnh. Miếu–vượng khác hãm–bình; Không Vong càng làm đắc thất thành then."
    },
    {
      "id": "MENH-DH-02",
      "pages": "174/463 + 184/463",
      "source": "QNB",
      "when": {
        "requireMieuVuong": true
      },
      "requireHam": false,
      "severity": "info",
      "text": "Chính tinh thủ Mệnh đang miếu/vượng: lực thuận mở — chỉ vững khi không bị Tuần/Triệt án ngữ và không bị sát giáp/chiếu phá nặng."
    },
    {
      "id": "MENH-DH-03",
      "pages": "164/463 + 170/463",
      "source": "VTL+QNB",
      "when": {},
      "requireHam": true,
      "severity": "hung",
      "text": "Chính tinh thủ Mệnh đang hãm/bình: mặt khó lộ trước; cát cứu và chế hóa mới được nói gỡ, không kết phúc từ tên sao suông."
    },
    {
      "id": "MENH-VCD-01",
      "pages": "459/463",
      "source": "QNB",
      "when": {
        "voChinhDieu": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh vô chính diệu: nhị tính diên sinh — dễ mang hai họ/hai hệ, rời nhà, ở rể, hoặc sinh nơi kế/lẻ; không đọc như Mệnh có chính tinh thủ."
    },
    {
      "id": "MENH-VCD-02",
      "pages": "64/170 + 459/463",
      "source": "VTL+QNB",
      "when": {
        "voChinhDieu": true
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh trống chính tinh thì mượn chính tinh Thiên Di (đối cung) mà luận, lực yếu hơn thủ; vẫn phải đối chiếu đắc/hãm sao mượn."
    },
    {
      "id": "MENH-VCD-03",
      "pages": "456/463",
      "source": "QNB",
      "when": {
        "anyStarsTptc": [
          "Tử Vi",
          "Thiên Phủ",
          "Thiên Tướng"
        ],
        "voChinhDieu": true
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thân/Mệnh vô chính mà tam phương có Tử Vi–Thiên Phủ–Thiên Tướng hội: sách vẫn cho cửa cát, đỡ hơn VCD trống hội."
    },
    {
      "id": "MENH-VCD-04",
      "pages": "118/170",
      "source": "VTL",
      "when": {
        "anyStarsTptc": [
          "Kình Dương",
          "Đà La",
          "Hỏa Tinh",
          "Linh Tinh",
          "Địa Không",
          "Địa Kiếp",
          "Hóa Kỵ"
        ],
        "gender": "Nữ",
        "voChinhDieu": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh vô chính lại gặp sát thủ/chiếu: suốt đời ly khắc nặng."
    },
    {
      "id": "MENH-VCD-05",
      "pages": "118/170",
      "source": "VTL",
      "when": {
        "gender": "Nữ",
        "voChinhDieu": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Nữ mệnh vô chính diệu: đáng chê hơn Mệnh có chính; duyên–phu dễ nghiêng tiểu/lệch chính thất nếu khung Phu cũng xấu."
    },
    {
      "id": "MENH-VCD-06",
      "pages": "459/463 + 293/463",
      "source": "QNB",
      "when": {
        "anyVoidOnMenh": true,
        "voChinhDieu": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Mệnh vô chính lại đóng Tuần/Triệt (Không Vong): trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC, không kết cứng một chiều."
    },
    {
      "id": "MENH-GIAP-01",
      "pages": "456/463",
      "source": "QNB",
      "when": {
        "giapSplitPairs": [
          [
            "Tả Phù"
          ],
          [
            "Hữu Bật"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Tả Phụ–Hữu Bật giáp Mệnh: quý cách — hai bên kẹp Mệnh là bệ đỡ lớn."
    },
    {
      "id": "MENH-GIAP-02",
      "pages": "455/463",
      "source": "QNB",
      "when": {
        "giapSplitPairs": [
          [
            "Thiên Khôi"
          ],
          [
            "Thiên Việt"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Khôi–Việt giáp Mệnh: kỳ cách — danh vị dễ mở nếu không bị sát phá kèm."
    },
    {
      "id": "MENH-GIAP-03",
      "pages": "454/463",
      "source": "QNB",
      "when": {
        "giapSplitPairs": [
          [
            "Văn Xương"
          ],
          [
            "Văn Khúc"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Xương–Khúc giáp Mệnh: cực kỳ đặc sắc — văn khí/tên tuổi được nâng."
    },
    {
      "id": "MENH-GIAP-04",
      "pages": "275/463 + 454/463",
      "source": "QNB",
      "when": {
        "giapSplitPairs": [
          [
            "Thái Dương"
          ],
          [
            "Thái Âm"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Nhật–Nguyệt giáp Mệnh: quý/phú then — có cát thêm thì không quyền cũng dễ giàu."
    },
    {
      "id": "MENH-GIAP-05",
      "pages": "454/463",
      "source": "QNB",
      "when": {
        "giapSplitPairs": [
          [
            "Tử Vi"
          ],
          [
            "Thiên Phủ"
          ]
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Tử–Phủ giáp Mệnh: quý cách — khí đế phủ kẹp ngoài ô Mệnh."
    },
    {
      "id": "MENH-GIAP-06",
      "pages": "458/463",
      "source": "QNB",
      "when": {
        "giapAnyStars": [
          "Hóa Khoa",
          "Hóa Quyền",
          "Hóa Lộc"
        ]
      },
      "requireHam": false,
      "severity": "info",
      "text": "Khoa–Quyền–Lộc hội/giáp Mệnh: phú quý song toàn nếu không bị sát tụ làm hư danh."
    },
    {
      "id": "MENH-GIAP-07",
      "pages": "459/463",
      "source": "QNB",
      "when": {
        "giapSplitPairs": [
          [
            "Địa Kiếp"
          ],
          [
            "Địa Không"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Kiếp–Không giáp Mệnh: bại cục — cô độc, nghèo khổ, dễ hình thương khi hạn tới chỗ giáp."
    },
    {
      "id": "MENH-GIAP-08",
      "pages": "455/463",
      "source": "QNB",
      "when": {
        "giapSplitPairs": [
          [
            "Hỏa Tinh"
          ],
          [
            "Linh Tinh"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Hỏa–Linh giáp Mệnh: bại cục — lửa kẹp ngoài, việc dễ đứt đoạn/bạo phát bạo tàn."
    },
    {
      "id": "MENH-GIAP-09",
      "pages": "455/463",
      "source": "QNB",
      "when": {
        "anyStars": [
          "Hóa Kỵ"
        ],
        "giapSplitPairs": [
          [
            "Kình Dương"
          ],
          [
            "Đà La"
          ]
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Kình–Đà giáp mà Mệnh có Hóa Kỵ: bại cục — sát ngoài + kỵ trong."
    },
    {
      "id": "MENH-GIAP-10",
      "pages": "459/463",
      "source": "QNB",
      "when": {
        "giapAnyStars": [
          "Kình Dương",
          "Đà La",
          "Hỏa Tinh",
          "Linh Tinh",
          "Địa Không",
          "Địa Kiếp"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Có sát thuộc hệ Kình–Đà / Hỏa–Linh / Kiếp–Không đóng ở cung giáp Mệnh: khí bại từ ngoài kẹp vào — phải đọc cùng cát giáp nếu có; hung nhiều thì cát cũng tàng hung."
    },
    {
      "id": "MENH-GIAP-11",
      "pages": "119/170",
      "source": "VTL",
      "when": {
        "giapAnyStars": [
          "Thái Dương",
          "Thái Âm",
          "Tả Phù",
          "Hữu Bật"
        ]
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Phú nôm: giáp Nhật / giáp Nguyệt / giáp Tả / giáp Hữu — cửa quý nhân vui vầy; thiếu các giáp cát này thì đừng tự tô quý."
    },
    {
      "id": "MENH-THAN-01",
      "pages": "64/170",
      "source": "VTL",
      "when": {
        "thanDong": true
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Thân đồng cung Mệnh: tốt tăng tốt, xấu tăng xấu — thể–dụng một chỗ, không tách được."
    },
    {
      "id": "MENH-THAN-02",
      "pages": "64/170",
      "source": "VTL",
      "when": {
        "thanDong": true
      },
      "requireHam": false,
      "severity": "ref",
      "text": "Mệnh là thể, Thân là dụng. Đồng cung mà cát tụ: thể dụng cùng hay. Đồng cung mà sát tụ: thể dụng cùng đổ."
    },
    {
      "id": "MENH-THAN-03",
      "pages": "64/170 + 456/463",
      "source": "VTL+QNB",
      "when": {
        "anyStars": [
          "Tả Phù",
          "Hữu Bật",
          "Hóa Khoa",
          "Hóa Quyền",
          "Hóa Lộc",
          "Lộc Tồn"
        ],
        "thanDong": true
      },
      "requireHam": false,
      "severity": "info",
      "text": "Thân–Mệnh đồng cung có Tả/Hữu hoặc Khoa–Quyền–Lộc: phúc dễ dày hơn Mệnh đơn cát."
    },
    {
      "id": "MENH-THAN-04",
      "pages": "64/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Kình Dương",
          "Đà La",
          "Hỏa Tinh",
          "Linh Tinh",
          "Địa Không",
          "Địa Kiếp",
          "Hóa Kỵ"
        ],
        "thanDong": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thân–Mệnh đồng cung lại vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu bị nhân đôi — không được nói giảm."
    },
    {
      "id": "MENH-NC-01",
      "pages": "63/170",
      "source": "VTL",
      "when": {
        "anyNhanCung": true
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Có chính tinh thủ Mệnh đang đóng nhân cung (bảng VTL): khả năng tốt giảm mạnh, dễ thành tính kỳ quặc/hỏng việc — bóng thất võ thất nghiệp."
    },
    {
      "id": "MENH-NC-02",
      "pages": "63/170",
      "source": "VTL",
      "when": {
        "nhanCungStars": [
          "Vũ Khúc"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Vũ Khúc tại Thân là nhân cung: khí võ tài bị kẹt kiểu nhàn/thất — đừng luận như Vũ miếu."
    },
    {
      "id": "MENH-NC-03",
      "pages": "63/170",
      "source": "VTL",
      "when": {
        "nhanCungStars": [
          "Thiên Tướng"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thiên Tướng tại Thìn/Tuất là nhân cung: tướng khí bị giảm lực trên Mệnh."
    },
    {
      "id": "MENH-NC-04",
      "pages": "63/170",
      "source": "VTL",
      "when": {
        "nhanCungStars": [
          "Thất Sát"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thất Sát tại Thìn/Hợi là nhân cung: sát khí lệch sang nhàn/thất, không còn thế anh hùng đất miếu."
    },
    {
      "id": "MENH-NC-05",
      "pages": "63/170",
      "source": "VTL",
      "when": {
        "nhanCungStars": [
          "Thiên Lương",
          "Thiên Cơ"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Thiên Lương/Thiên Cơ tại Tỵ là nhân cung: cơ–lương mất phần thanh quý vốn có."
    },
    {
      "id": "MENH-NC-06",
      "pages": "63/170",
      "source": "VTL",
      "when": {
        "nhanCungStars": [
          "Phá Quân"
        ]
      },
      "requireHam": false,
      "severity": "hung",
      "text": "Phá Quân tại Tỵ/Thân là nhân cung: phá khí thành kiểu thất nghiệp hơn phá cách hữu dụng."
    },
    {
      "id": "MENH-NC-07",
      "pages": "74/170",
      "source": "VTL",
      "when": {
        "requireAllGroups": [
          [
            "Kình Dương"
          ],
          [
            "Đà La",
            "Hỏa Tinh"
          ],
          [
            "Địa Không",
            "Địa Kiếp"
          ]
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Kình Dương đơn thủ mà lại lạc thế nhân/hãm, thêm Đà–Hỏa và Kiếp–Không: rất hung, có cửa chết đường."
    }
  ],
  "HOA_GIAI": {
    "available": false,
    "text": ""
  },
  "COVERAGE": {
    "status": "complete-menh-static",
    "chinh_tinh_nam": true,
    "chinh_tinh_nu": true,
    "phu_then": true,
    "tam_phuong_tu_chinh": true,
    "hoa_loc_ma_khoi_viet_thai_tue": true,
    "qnb_chi_hop_pha": true,
    "qnb_pha_kich_hoat_sao": true,
    "qnb_that_ham_then": true,
    "qnb_dinh_cuc_menh": true,
    "phu_nom_then": true,
    "tuan_triet_khong_vong": true,
    "vong_trang_sinh": true,
    "dac_ham": true,
    "vo_chinh_dieu": true,
    "cung_giap_menh": true,
    "than_dong_menh": true,
    "nhan_cung_vtl": true,
    "excluded": [
      "Chương vận hạn / đại tiểu hạn chi tiết (sách tách riêng khỏi luận Mệnh gốc)",
      "Case study nhân vật minh họa cuối chương nữ mệnh (không phải rule)",
      "Luận ngũ hành sâu kiểu Tử Bình (VTL nói thất truyền trong Tử Vi)",
      "Bảng nhân cung đầy đủ mọi chính tinh (VTL ghi thất lạc một phần)"
    ],
    "note": "100% luận Mệnh tĩnh từ 2 PDF: sao + TPTC + Tuần/Triệt + Tràng Sinh + đắc/hãm + VCD + giáp + Thân đồng + nhân cung. Không gồm vận hạn."
  }
};

})();
