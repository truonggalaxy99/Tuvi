/* =========================================================
   ĐẠI VẬN — SAO NHẬP HẠN (Vũ Tài Lục) FULL
   Viết lại theo ý sách, lời dễ hiểu. Không tô hồng / không né hung.
========================================================= */

(() => {
  "use strict";

  window.DaiVanVtlHanRules = {
  "SOURCE": {
    "book": "Vũ Tài Lục — Tử Vi Đẩu Số Toàn Thư",
    "section": "Chương vận hạn / sao nhập hạn (+ Thương–Sứ, Khôi–Việt)",
    "note": "Viết lại theo ý sách, lời dễ hiểu. Giữ đúng mức hung/cát. Không tô hồng."
  },
  "RULES": [
    {
      "id": "HAN-BASE-01",
      "pages": "96/170",
      "source": "VTL",
      "when": {},
      "severity": "ref",
      "text": "Luận đại vận: xem sao thủ ngay cung gốc mười năm trước, rồi xét sao chiếu từ các cung liên đới. Mệnh–Thân gốc là nền; đại vận là sóng 10 năm trên nền đó."
    },
    {
      "id": "HAN-TV-01",
      "pages": "96-97/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tử Vi"
        ],
        "requireMieuVuong": true,
        "anyStarsBanOrTptc": [
          "Tả Phù",
          "Hữu Bật",
          "Văn Xương",
          "Văn Khúc",
          "Thiên Khôi",
          "Thiên Việt",
          "Hóa Lộc",
          "Hóa Khoa",
          "Hóa Quyền"
        ]
      },
      "severity": "info",
      "text": "Tử Vi đang mạnh ở cung đại vận, lại có sao tốt đi cùng: mười năm này dễ nhiều phúc lộc. Người thường dễ kiếm thêm tiền; người làm việc lớn/quan chức dễ được nâng lên."
    },
    {
      "id": "HAN-TV-01B",
      "pages": "96-97/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tử Vi"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Tử Vi nhập hạn đang mạnh: cục hạn nhìn chung khá, dễ có phúc lộc hơn các vận yếu. Vẫn cần xem thêm các cung liên đới có sát hay không."
    },
    {
      "id": "HAN-TV-02",
      "pages": "96-97/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tử Vi"
        ],
        "anyStarsTptc": [
          "Thất Sát",
          "Phá Quân",
          "Tham Lang"
        ]
      },
      "severity": "hung",
      "text": "Tử Vi nhập hạn nhưng các cung liên đới có Thất Sát, Phá Quân hoặc Tham Lang: người thường dễ bất lợi; người có chức dễ bị giáng hoặc lo vì việc quan."
    },
    {
      "id": "HAN-TC-01",
      "pages": "97/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ],
        "anyStarsBanOrTptc": [
          "Hóa Lộc",
          "Hóa Khoa",
          "Hóa Quyền"
        ]
      },
      "severity": "info",
      "text": "Hạn Thiên Cơ có Khoa–Quyền–Lộc: ra vào làm ăn dễ được người tốt giúp, việc dễ nổi, dễ có danh tiếng."
    },
    {
      "id": "HAN-TC-01B",
      "pages": "97/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Thiên Cơ nhập hạn đang mạnh: trí khôn linh hoạt, việc dễ xoay chuyển theo hướng có lợi nếu không bị sát vây."
    },
    {
      "id": "HAN-TC-02",
      "pages": "97/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ],
        "anyStarsBanOrTptc": [
          "Kình Dương",
          "Đà La",
          "Cự Môn"
        ]
      },
      "severity": "hung",
      "text": "Thiên Cơ chiếu hạn mà cuộc sống bất an, việc nhà rối; nếu thêm Kình/Đà xung với Cự Môn đang yếu thì dễ sụp việc, hao tổn nặng."
    },
    {
      "id": "HAN-TD-01",
      "pages": "97/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Dương"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Đại hạn gặp Thái Dương đang mạnh: dễ tấn tài tấn nghiệp, vợ chồng êm hơn, dễ thêm con trai, công danh dễ lộ."
    },
    {
      "id": "HAN-TD-02",
      "pages": "97/170",
      "source": "VTL",
      "when": {
        "requireAllStars": [
          "Thái Dương",
          "Hóa Kỵ"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Thái Dương nhập hạn đang yếu, lại bị sao xấu xung và có Hóa Kỵ: việc dễ hỏng, tiền của và gia đình dễ điêu linh."
    },
    {
      "id": "HAN-TD-03",
      "pages": "97/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Thái Dương thủ hạn đang yếu: cần đề phòng ác sát xung phá. Nếu không được sao tốt cứu, vận này dễ trắc trở, hao tài."
    },
    {
      "id": "HAN-VK-01",
      "pages": "97-98/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ],
        "requireMieuVuong": true,
        "anyStarsBanOrTptc": [
          "Văn Xương",
          "Tả Phù",
          "Hữu Bật"
        ]
      },
      "severity": "info",
      "text": "Vũ Khúc nhập hạn đang mạnh, thêm Văn Xương hoặc Tả/Hữu: tiền bạc dễ lên, phúc lộc khá đủ ý."
    },
    {
      "id": "HAN-VK-02",
      "pages": "97-98/170",
      "source": "VTL",
      "when": {
        "requireAllStars": [
          "Vũ Khúc",
          "Hóa Quyền"
        ]
      },
      "severity": "info",
      "text": "Vũ Khúc nhập hạn có Hóa Quyền: cầu việc dễ thành. Thêm sao tốt thì người làm văn dễ nổi danh, người thường dễ phát."
    },
    {
      "id": "HAN-VK-02B",
      "pages": "97-98/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Vũ Khúc nhập miếu trong đại hạn: tài khí dễ hưng, việc tiền bạc có đà hơn."
    },
    {
      "id": "HAN-VK-03",
      "pages": "98/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Vũ Khúc nhập hạn đang yếu: người làm công chức dễ dính hình phạt/rắc rối; dân thường dễ mắc nợ; người có quyền cũng hay lo."
    },
    {
      "id": "HAN-TĐ-01",
      "pages": "98/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Hạn Thiên Đồng đang mạnh: khí vui đầy nhà, nhiều việc hanh thông, tài lộc dễ tăng, nên gây dựng việc mới, gia đạo êm."
    },
    {
      "id": "HAN-TĐ-01B",
      "pages": "98/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "info",
      "text": "Đại hạn gặp Thiên Đồng: dễ có hỷ khí, tài lộc tăng, hợp gây dựng việc mới nếu không bị sát phá."
    },
    {
      "id": "HAN-TĐ-02",
      "pages": "98/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ],
        "anyStarsBanOrTptc": [
          "Kình Dương",
          "Đà La",
          "Hỏa Tinh",
          "Linh Tinh",
          "Địa Không",
          "Địa Kiếp"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Thiên Đồng nhập hạn đang yếu mà gặp sát tinh xung: việc đẹp lúc đầu rồi hỏng về sau, dễ mất chức, phá của."
    },
    {
      "id": "HAN-LT-01",
      "pages": "98/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Liêm Trinh nhập hạn vào chỗ mạnh, có đà cát: của cải dễ tích, mưu việc thăng tiến dễ thành."
    },
    {
      "id": "HAN-LT-02",
      "pages": "98/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ],
        "anyStarsBanOrTptc": [
          "Thiên Hình",
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Hạn Liêm Trinh gặp Thiên Hình, nhất là thêm Kình Dương: dễ tai nạn đổ máu hoặc tù tội. Nếu thêm Phá Quân thì rất nặng."
    },
    {
      "id": "HAN-LT-03",
      "pages": "98/170",
      "source": "VTL",
      "when": {
        "anyStarsBanOrTptc": [
          "Thiên Hình",
          "Kình Dương"
        ],
        "requireAllStars": [
          "Liêm Trinh",
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Liêm Trinh nhập hạn lại tụ Phá Quân với Hình/Kình: sách nói mức rất nguy, có thể đến mạng người. Cần giữ mức nói thẳng."
    },
    {
      "id": "HAN-TP-01",
      "pages": "98-99/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ]
      },
      "severity": "info",
      "text": "Hạn đến Thiên Phủ: chủ về tài lộc. Dễ thêm tiền, ít họa, thân ấm nhà cao hơn. Mưu sự dễ vừa ý."
    },
    {
      "id": "HAN-TP-02",
      "pages": "99/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ],
        "requireAllStarsBanOrTptc": [
          "Hóa Khoa",
          "Hóa Quyền",
          "Hóa Lộc"
        ]
      },
      "severity": "info",
      "text": "Thiên Phủ nhập hạn lại có đủ Khoa–Quyền–Lộc: tài năng sẵn có dễ bung ra rõ trong mười năm này."
    },
    {
      "id": "HAN-TA-01",
      "pages": "99/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Âm"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Hạn Thái Âm đang mạnh: tài lộc nhiều, việc dễ thông, hôn nhân/con cái và nhà cửa dễ được nâng."
    },
    {
      "id": "HAN-TA-01B",
      "pages": "99/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Âm"
        ]
      },
      "severity": "info",
      "text": "Đại hạn gặp Thái Âm: dễ có tài lộc và việc nhà được nâng nếu không bị Hỏa/Linh phá."
    },
    {
      "id": "HAN-TA-02",
      "pages": "99/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Âm"
        ],
        "anyStarsBanOrTptc": [
          "Hỏa Tinh",
          "Linh Tinh"
        ]
      },
      "severity": "hung",
      "text": "Thái Âm nhập hạn mà có Hỏa/Linh: dễ dính tai ách bệnh hoạn, mất đi phần phúc của hạn."
    },
    {
      "id": "HAN-TA-03",
      "pages": "99/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Âm"
        ],
        "anyStarsBanOrTptc": [
          "Kình Dương",
          "Đà La",
          "Hỏa Tinh",
          "Linh Tinh"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Thái Âm nhập hạn đang yếu (phản bội) lại thêm Kình/Đà hoặc Hỏa/Linh: rất nguy, dễ họa lớn."
    },
    {
      "id": "HAN-TL-01",
      "pages": "99-100/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tham Lang"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Hạn Tham Lang đang mạnh: mưu cầu dễ thành, hay có khoản tiền đến bất ngờ, nhiều việc xuôi."
    },
    {
      "id": "HAN-TL-02",
      "pages": "99-100/170",
      "source": "VTL",
      "when": {
        "branchesAny": [
          "Thìn",
          "Tuất",
          "Sửu",
          "Mùi"
        ],
        "requireAllStars": [
          "Tham Lang",
          "Hỏa Tinh"
        ]
      },
      "severity": "info",
      "text": "Tham Lang ở tứ mộ, hạn đến lại gặp Hỏa Tinh: dễ giàu nhanh hơn người quanh mình."
    },
    {
      "id": "HAN-TL-03",
      "pages": "100/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tham Lang"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Tham Lang đáo hạn đang yếu: nên giữ mình, tránh bài bạc hoang phí kẻo mất nghiệp, dễ bệnh vì phóng túng."
    },
    {
      "id": "HAN-TL-04",
      "pages": "100/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tham Lang"
        ],
        "gender": "Nữ"
      },
      "severity": "hung",
      "text": "Với lá nữ, hạn Tham Lang đáng lo: nếu không có sao tốt cứu thì sách nói mức rất nguy đến tính mạng."
    },
    {
      "id": "HAN-CM-01",
      "pages": "100/170",
      "source": "VTL",
      "when": {
        "requireAllStars": [
          "Cự Môn",
          "Hóa Quyền"
        ]
      },
      "severity": "info",
      "text": "Hạn Cự Môn có Hóa Quyền: mưu lớn dễ thành. Dù lúc đầu có khẩu thiệt hoặc mất chức, về sau thường lại mở đường lớn hơn."
    },
    {
      "id": "HAN-CM-01B",
      "pages": "100/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Cự Môn"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Cự Môn nhập hạn đang mạnh: lời nói có lực, mưu sự dễ thành hơn, nhưng vẫn dễ khẩu thiệt."
    },
    {
      "id": "HAN-CM-02",
      "pages": "100/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Cự Môn"
        ],
        "anyStarsBanOrTptc": [
          "Tang Môn"
        ]
      },
      "severity": "hung",
      "text": "Cự Môn nhập hạn gặp Tang Môn: dễ buồn, việc không như ý, kiện cáo hoặc tang chế trong nhà."
    },
    {
      "id": "HAN-CM-03",
      "pages": "100/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Cự Môn đáo hạn đang yếu: cực nặng — vạ bay đến, dễ có tang, phá của nghiệp."
    },
    {
      "id": "HAN-TT-01",
      "pages": "100-101/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Thiên Tướng lâm hạn đang mạnh: ít họa, mưu sự vừa ý, hưởng phúc tự nhiên."
    },
    {
      "id": "HAN-TT-02",
      "pages": "100-101/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ],
        "anyStarsBanOrTptc": [
          "Kình Dương",
          "Đà La",
          "Địa Không",
          "Địa Kiếp"
        ]
      },
      "severity": "hung",
      "text": "Thiên Tướng bị Kình/Đà/Không/Kiếp vây: khẩu thiệt, quan sự kéo dài."
    },
    {
      "id": "HAN-TT-03",
      "pages": "101/170",
      "source": "VTL",
      "when": {
        "anyStarsBanOrTptc": [
          "Hỏa Tinh",
          "Linh Tinh"
        ],
        "requireAllStars": [
          "Thiên Tướng",
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Hạn Thiên Tướng gặp Kình Dương lại thêm Hỏa/Linh: sách nói mức rất nguy, có thể đến mạng."
    },
    {
      "id": "HAN-TLG-01",
      "pages": "101/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Hạn Thiên Lương đang mạnh: như đúng mùa được nâng, quan chức dễ thành, dân thường cũng đủ ăn đủ mặc, sức khỏe tốt."
    },
    {
      "id": "HAN-TLG-01B",
      "pages": "101/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ]
      },
      "severity": "info",
      "text": "Thiên Lương thủ hạn: dễ được che chở, sức khỏe và tuổi thọ được nâng, mưu cầu dễ vừa ý nếu không gặp Hỏa/Linh."
    },
    {
      "id": "HAN-TLG-02",
      "pages": "101/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ],
        "anyStarsBanOrTptc": [
          "Hỏa Tinh",
          "Linh Tinh",
          "Kình Dương",
          "Đà La"
        ]
      },
      "severity": "hung",
      "text": "Thiên Lương thủ hạn mà gặp Hỏa/Linh hoặc Kình/Đà: dễ ách lớn, tan cửa nát nhà."
    },
    {
      "id": "HAN-TS-01",
      "pages": "101-102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thất Sát"
        ],
        "requireMieuVuong": true,
        "anyStarsTptc": [
          "Thiên Phủ"
        ]
      },
      "severity": "info",
      "text": "Hạn Thất Sát đang mạnh, đối cung có Thiên Phủ: thân thế vẫn ung dung, người có chí dễ danh nổi."
    },
    {
      "id": "HAN-TS-01B",
      "pages": "101-102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thất Sát"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Thất Sát nhập hạn đang mạnh: dù tính sát, nếu đắc địa thì gia đạo thân thế vẫn có thể ung dung phấn phát."
    },
    {
      "id": "HAN-TS-02",
      "pages": "102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thất Sát"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Thất Sát nhập hạn đang yếu: đời hạn này vất vả gian nan. Thêm sao xấu nữa thì quan tai, bệnh tật dai dẳng."
    },
    {
      "id": "HAN-PQ-01",
      "pages": "102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Phá Quân"
        ],
        "requireMieuVuong": true,
        "anyStarsBanOrTptc": [
          "Văn Xương",
          "Thiên Khôi",
          "Thiên Việt",
          "Hóa Lộc"
        ]
      },
      "severity": "info",
      "text": "Hạn Phá Quân đang mạnh, thêm Văn Xương hoặc Khôi/Việt/Lộc: phúc lộc khá, cuộc sống sáng sủa hơn."
    },
    {
      "id": "HAN-PQ-01B",
      "pages": "102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Phá Quân"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Phá Quân nhập hạn đang mạnh mà không bị hung tụ: ít tổn thương hơn, cục hạn có thể phong quang."
    },
    {
      "id": "HAN-PQ-02",
      "pages": "102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Phá Quân"
        ],
        "anyStarsBanOrTptc": [
          "Kình Dương",
          "Đà La",
          "Hỏa Tinh",
          "Linh Tinh",
          "Địa Không",
          "Địa Kiếp",
          "Hóa Kỵ"
        ]
      },
      "severity": "hung",
      "text": "Phá Quân nhập hạn bị sát tụ: hao phá nặng, đề phòng người thân tổn hại, bệnh nặng, thất thoát khó lường."
    },
    {
      "id": "HAN-PQ-02B",
      "pages": "102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Phá Quân nhập hạn đang yếu: thất thoát hao tài, tai nạn khó lường."
    },
    {
      "id": "HAN-PQ-03",
      "pages": "102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Phá Quân"
        ],
        "gender": "Nữ"
      },
      "severity": "hung",
      "text": "Với lá nữ, hạn Phá Quân dễ đại tang hoặc khó sinh nở — giữ mức nói thẳng như sách."
    },
    {
      "id": "HAN-LTON-01",
      "pages": "102-103/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "severity": "info",
      "text": "Hạn Lộc Tồn rất tốt: mưu sự dễ xuôi, người có chức dễ đổi việc lên, người thường dễ đủ tiền. Cũng hay là hạn cưới hỏi/sinh con."
    },
    {
      "id": "HAN-LTON-01B",
      "pages": "102-103/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ],
        "anyStarsBanOrTptc": [
          "Hóa Khoa",
          "Hóa Quyền",
          "Tả Phù",
          "Hữu Bật"
        ]
      },
      "severity": "info",
      "text": "Lộc Tồn thủ hạn lại có Khoa/Quyền hoặc Tả/Hữu: dễ vinh hoa, hưởng phúc rõ hơn."
    },
    {
      "id": "HAN-LTON-02",
      "pages": "103/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ],
        "anyStarsBanOrTptc": [
          "Địa Kiếp",
          "Địa Không",
          "Hóa Kỵ",
          "Thái Tuế",
          "Thiên Mã"
        ]
      },
      "severity": "hung",
      "text": "Lộc gặp Kiếp/Không/Kỵ hoặc Thái Tuế xung vào hạn: tốt bị phá, năm hạn dễ nguy đến tính mạng."
    },
    {
      "id": "HAN-KD-01",
      "pages": "103/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Kình Dương"
        ],
        "branchesAny": [
          "Thìn",
          "Tuất",
          "Sửu",
          "Mùi"
        ]
      },
      "severity": "info",
      "text": "Hạn có Kình Dương với cung/tuổi tứ mộ: đỡ họa hơn. Nếu thêm Tử Vi, Văn Xương, Thiên Phủ thì quan lộ dễ hiển."
    },
    {
      "id": "HAN-KD-01B",
      "pages": "103/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Kình Dương"
        ],
        "anyStarsBanOrTptc": [
          "Tử Vi",
          "Văn Xương",
          "Thiên Phủ"
        ]
      },
      "severity": "info",
      "text": "Kình Dương nhập hạn gặp Tử Vi/Xương/Phủ: dễ quan lộ hiển đạt, phúc dài hơn mức Kình đơn độc."
    },
    {
      "id": "HAN-KD-02",
      "pages": "103/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Kình Dương"
        ],
        "branchesAny": [
          "Thìn",
          "Tuất"
        ]
      },
      "severity": "hung",
      "text": "Kình Dương ở Thiên La/Địa Võng mà hạn xung, chính tinh gốc lại yếu: đề phòng bạo bệnh nguy."
    },
    {
      "id": "HAN-KD-03",
      "pages": "103/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Kình Dương thủ hạn: tính khí cứng, dễ va chạm. Không có sao tốt hóa giải thì họa ương dễ lộ."
    },
    {
      "id": "HAN-DL-01",
      "pages": "103/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Đà La"
        ]
      },
      "severity": "hung",
      "text": "Hạn gặp Đà La: việc lôi thôi nhiều. Không có sao tốt cứu thì dễ sụp đổ cả chuỗi việc."
    },
    {
      "id": "HAN-DL-02",
      "pages": "103/170",
      "source": "VTL",
      "when": {
        "anyStarsBanOrTptc": [
          "Hỏa Tinh",
          "Linh Tinh",
          "Địa Không",
          "Địa Kiếp"
        ],
        "requireAllStars": [
          "Đà La",
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Kình–Đà kèm Hỏa/Linh/Không/Kiếp vào hạn: hình khắc vợ chồng/con cái, họa rất nặng."
    },
    {
      "id": "HAN-HT-01",
      "pages": "103-104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Hạn Hỏa Tinh đang mạnh: khí lên mạnh, quan dễ thăng, buôn bán dễ phát."
    },
    {
      "id": "HAN-HT-02",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Hỏa Tinh nhập hạn đang yếu: họa bất ngờ, khắc lục thân, phá tài, đời hạn gian khổ."
    },
    {
      "id": "HAN-LINH-01",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "requireMieuVuong": true,
        "requireAllStars": [
          "Linh Tinh",
          "Tham Lang"
        ]
      },
      "severity": "info",
      "text": "Hạn Linh Tinh gặp Tham Lang đang mạnh: dễ phú quý nổi danh bất ngờ."
    },
    {
      "id": "HAN-LINH-01B",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Linh Tinh"
        ],
        "requireMieuVuong": true,
        "anyStarsBanOrTptc": [
          "Tả Phù",
          "Hữu Bật",
          "Văn Xương",
          "Hóa Lộc",
          "Hóa Khoa"
        ]
      },
      "severity": "info",
      "text": "Linh Tinh nhập miếu lại có cát tinh phù: có thể hóa thành đà phú quý thanh danh."
    },
    {
      "id": "HAN-LINH-02",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Linh Tinh"
        ]
      },
      "severity": "hung",
      "text": "Linh Tinh nhập hạn: dễ đảo lộn cuộc sống. Không có sao tốt cứu thì tai ách kéo dài."
    },
    {
      "id": "HAN-KK-01",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Địa Không"
        ]
      },
      "severity": "hung",
      "text": "Địa Không (Thiên Không) nhập hạn: phá của, khắc vợ/chồng–con, bản thân cũng phải lo chuyện sống còn."
    },
    {
      "id": "HAN-KJ-01",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Địa Kiếp"
        ]
      },
      "severity": "hung",
      "text": "Địa Kiếp vào đại hạn: năm trong vận khó tránh nguy. Thêm Thái Tuế/sát thì lôi thôi bệnh tật quan sự nhiều."
    },
    {
      "id": "HAN-KJ-02",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Địa Kiếp"
        ],
        "anyStarsBanOrTptc": [
          "Thái Tuế",
          "Quan Phù"
        ]
      },
      "severity": "hung",
      "text": "Địa Kiếp nhập hạn gặp Thái Tuế/Quan Phù: dễ tật ách, quan sự, năm hạn nhiều chuyện lôi thôi."
    },
    {
      "id": "HAN-THUONG-01",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Thương"
        ]
      },
      "severity": "hung",
      "text": "Thiên Thương (Thiên Hao) thủ hạn: chủ hao hụt nặng. Sách ví như tuyệt lương — của cải và đường sống dễ bị cắt."
    },
    {
      "id": "HAN-SU-01",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Sứ"
        ]
      },
      "severity": "hung",
      "text": "Thiên Sứ lâm hạn: mức nguy tăng rõ. Sách ví đại phú cũng có thể tan cửa trong hạn này."
    },
    {
      "id": "HAN-THUONG-SU-01",
      "pages": "54-55/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Thương"
        ],
        "anyStarsBanOrTptc": [
          "Thiên Sứ"
        ]
      },
      "severity": "hung",
      "text": "Hạn có cả Thiên Thương và Thiên Sứ: càng khó. Hao hụt chồng thêm sứ mạng xấu — dễ phá nghiệp nặng."
    },
    {
      "id": "HAN-THUONG-02",
      "pages": "54-55/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Thương"
        ],
        "anyStarsBanOrTptc": [
          "Cự Môn",
          "Thiên Cơ",
          "Kình Dương",
          "Đà La",
          "Hỏa Tinh",
          "Hóa Kỵ",
          "Thái Tuế"
        ]
      },
      "severity": "hung",
      "text": "Thiên Thương hội Cự/Cơ/Kình/Đà/Hỏa/Kỵ hoặc Thái Tuế trong hạn: năm ấy dễ phá bại, không cần chờ xét đắc hãm."
    },
    {
      "id": "HAN-HINH-01",
      "pages": "55/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Hình"
        ],
        "requireMieuVuong": true,
        "anyStarsBanOrTptc": [
          "Văn Xương",
          "Văn Khúc"
        ]
      },
      "severity": "info",
      "text": "Thiên Hình nhập miếu lại hội Văn tinh: có thể hóa thành khí uy, dễ nên việc lớn chứ không chỉ hung."
    },
    {
      "id": "HAN-HINH-02",
      "pages": "55/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Hình"
        ]
      },
      "severity": "hung",
      "text": "Hạn gặp Thiên Hình: dễ quan tụng, mất tiền. Nếu thêm Kình Dương/Kiếp Sát thì dễ vào vòng tù tội."
    },
    {
      "id": "HAN-HINH-03",
      "pages": "55/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Hình"
        ],
        "anyStarsBanOrTptc": [
          "Kình Dương",
          "Địa Kiếp"
        ]
      },
      "severity": "hung",
      "text": "Thiên Hình gặp Kình Dương hoặc Kiếp Sát trong hạn: dễ vào tù, tai nạn pháp lý nặng."
    },
    {
      "id": "HAN-TM-01",
      "pages": "104-105/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Mã"
        ],
        "anyStarsBanOrTptc": [
          "Tử Vi",
          "Thiên Phủ",
          "Lộc Tồn"
        ]
      },
      "severity": "info",
      "text": "Hạn Thiên Mã gặp Tử/Phủ/Lộc: người có chức dễ hiển, người học dễ đỗ đạt nổi danh."
    },
    {
      "id": "HAN-TM-01B",
      "pages": "105/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Mã"
        ],
        "branchesAny": [
          "Dần",
          "Thân",
          "Tý",
          "Ngọ"
        ]
      },
      "severity": "info",
      "text": "Thiên Mã đắc địa (Dần/Thân/Tý/Ngọ) trong hạn: động mà có lực, dễ mở đường nếu không bị Kiếp/Không."
    },
    {
      "id": "HAN-TM-02",
      "pages": "105/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Mã"
        ],
        "anyStarsBanOrTptc": [
          "Địa Kiếp",
          "Địa Không",
          "Thái Tuế"
        ]
      },
      "severity": "hung",
      "text": "Thiên Mã nhập hạn mà gặp Kiếp/Không, thêm Thái Tuế: dễ vào đường nguy, phải hết sức thận trọng."
    },
    {
      "id": "HAN-HL-01",
      "pages": "105/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Lộc"
        ]
      },
      "severity": "info",
      "text": "Hạn có Hóa Lộc: dễ có lộc thực, người thường cũng dễ khá lên, tiền bạc dễ tích."
    },
    {
      "id": "HAN-HQ-01",
      "pages": "105/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Quyền"
        ]
      },
      "severity": "info",
      "text": "Hóa Quyền thủ hạn: quan lộc dễ lên, tài dễ mở, có thể dựng việc mới, nhà cửa yên."
    },
    {
      "id": "HAN-HQ-02",
      "pages": "105/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Quyền"
        ],
        "anyStarsBanOrTptc": [
          "Vũ Khúc",
          "Tham Lang"
        ]
      },
      "severity": "info",
      "text": "Hóa Quyền gặp Vũ Khúc hoặc Tham Lang trong hạn: làm gì cũng dễ trót lọt, danh hoặc của đều dễ tăng."
    },
    {
      "id": "HAN-HK-01",
      "pages": "105-106/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Khoa"
        ],
        "anyStarsBanOrTptc": [
          "Văn Xương"
        ]
      },
      "severity": "info",
      "text": "Hạn Hóa Khoa gặp Văn Xương: dễ đỗ đạt nổi danh, trăm việc dễ thành."
    },
    {
      "id": "HAN-HK-01B",
      "pages": "105-106/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Khoa"
        ]
      },
      "severity": "info",
      "text": "Hóa Khoa nhập hạn: dễ có danh tiếng, việc học/hành chính dễ mở nếu không bị Kỵ/Không phá."
    },
    {
      "id": "HAN-HKY-01",
      "pages": "106/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Kỵ"
        ],
        "requireMieuVuong": true
      },
      "severity": "info",
      "text": "Hóa Kỵ nhập miếu đôi khi hóa hay: dù có quan sự cũng đỡ nặng, nhưng việc vẫn tấn thoái thất thường, danh chưa trọn."
    },
    {
      "id": "HAN-HKY-02",
      "pages": "106/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Kỵ"
        ],
        "anyStarsBanOrTptc": [
          "Địa Không"
        ]
      },
      "severity": "hung",
      "text": "Đại hạn có Thiên Không gặp Hóa Kỵ: họa lớn — quan thoái chức, hình phạt, buôn bán mất của."
    },
    {
      "id": "HAN-HKY-03",
      "pages": "106/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Kỵ"
        ]
      },
      "requireHam": true,
      "severity": "hung",
      "text": "Hóa Kỵ đang yếu thêm sát tinh: tán tài, người lìa, bệnh tật, thoái chức, tang ma."
    },
    {
      "id": "HAN-HKY-04",
      "pages": "106/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hóa Kỵ"
        ],
        "anyStarsBanOrTptc": [
          "Kình Dương",
          "Đà La",
          "Hỏa Tinh",
          "Linh Tinh",
          "Địa Kiếp"
        ]
      },
      "severity": "hung",
      "text": "Hóa Kỵ hội sát trong hạn: tài tán người ly, bệnh tật, dễ thoái chức và tang ma."
    },
    {
      "id": "HAN-KV-01",
      "pages": "73/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Khôi"
        ],
        "anyStarsBanOrTptc": [
          "Văn Xương"
        ]
      },
      "severity": "info",
      "text": "Khôi đáo hạn gặp Văn Xương: người chưa có danh dễ đủ lương; người đã có danh dễ gặp quý nhân, lên chức."
    },
    {
      "id": "HAN-KV-02",
      "pages": "73/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thiên Việt"
        ],
        "anyStarsBanOrTptc": [
          "Văn Xương"
        ]
      },
      "severity": "info",
      "text": "Việt đáo hạn gặp Văn Xương: dễ được nâng đỡ, tiền lương hoặc chức vị có đà tốt trong vận."
    },
    {
      "id": "HAN-KV-03",
      "pages": "73/170",
      "source": "VTL",
      "when": {
        "requireAllStarsBanOrTptc": [
          "Thiên Khôi",
          "Thiên Việt"
        ],
        "anyStarsBanOrTptc": [
          "Văn Xương"
        ]
      },
      "severity": "info",
      "text": "Khôi–Việt cùng Văn Xương trong hạn: lực quý nhân rõ, dễ thăng tiến hoặc tăng lộc thực."
    },
    {
      "id": "HAN-VX-01",
      "pages": "97-102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "info",
      "text": "Văn Xương trong đại hạn: dễ có danh tiếng, giấy tờ/học hành/quan văn được nâng nếu đi cùng chính tinh tốt."
    },
    {
      "id": "HAN-TH-01",
      "pages": "97-102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tả Phù"
        ]
      },
      "severity": "info",
      "text": "Tả Phù trong hạn: dễ có người phụ lực, việc được chống đỡ từ bên trong."
    },
    {
      "id": "HAN-HB-01",
      "pages": "97-102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Hữu Bật"
        ]
      },
      "severity": "info",
      "text": "Hữu Bật trong hạn: dễ có mưu lược và chỗ dựa bên ngoài, việc dễ thành hơn nếu không bị sát phá."
    },
    {
      "id": "HAN-TANG-01",
      "pages": "100/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Tang Môn"
        ]
      },
      "severity": "hung",
      "text": "Tang Môn trong đại hạn: dễ buồn, việc bất như ý, dễ dính tang chế hoặc chuyện khóc than trong nhà."
    },
    {
      "id": "HAN-BH-01",
      "pages": "102/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Bạch Hổ"
        ]
      },
      "severity": "hung",
      "text": "Bạch Hổ trong hạn: khí huyết/tai nạn dễ lộ. Đi cùng sát hoặc Tang Môn thì mức nặng tăng rõ — đau ốm, tang, hao tổn."
    },
    {
      "id": "HAN-BH-TANG-01",
      "pages": "100-102/170",
      "source": "VTL",
      "when": {
        "requireAllStarsBanOrTptc": [
          "Bạch Hổ",
          "Tang Môn"
        ]
      },
      "severity": "hung",
      "text": "Bạch Hổ hội Tang Môn trong hạn: dễ thất bại, đau ốm, tang lớn. Cần đọc thẳng, không né."
    },
    {
      "id": "HAN-BH-DP-01",
      "pages": "102/170",
      "source": "VTL",
      "when": {
        "requireAllStarsBanOrTptc": [
          "Bạch Hổ",
          "Đường Phù"
        ]
      },
      "severity": "hung",
      "text": "Bạch Hổ gặp Đường Phù trong hạn: dễ tai nạn bất ngờ, va chạm ngoài đường hoặc việc hành trình."
    },
    {
      "id": "HAN-TTUE-01",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Thái Tuế"
        ]
      },
      "severity": "hung",
      "text": "Thái Tuế trong hạn: khí năm hạn nặng, dễ động chuyện lớn. Nếu thêm sát thì tật ách/quan sự dễ nổi."
    },
    {
      "id": "HAN-QP-01",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Quan Phù"
        ]
      },
      "severity": "hung",
      "text": "Quan Phù trong hạn: dễ dính việc quan/hành chính, giấy tờ hoặc tranh chấp với chỗ công quyền."
    },
    {
      "id": "HAN-DIEU-01",
      "pages": "104/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Điếu Khách"
        ],
        "anyStarsBanOrTptc": [
          "Tang Môn",
          "Thái Tuế",
          "Bạch Hổ"
        ]
      },
      "severity": "hung",
      "text": "Điếu Khách hội Tang/Tuế/Hổ trong hạn: dễ ách nặng, chuyện khóc than hoặc biến cố bất ngờ. Cần đọc thẳng."
    },
    {
      "id": "HAN-DAO-01",
      "pages": "96/170",
      "source": "VTL",
      "when": {
        "anyStars": [
          "Đào Hoa"
        ],
        "anyStarsBanOrTptc": [
          "Địa Không",
          "Địa Kiếp",
          "Hỏa Tinh",
          "Linh Tinh"
        ]
      },
      "severity": "hung",
      "text": "Đào Hoa trong hạn mà gặp Không/Kiếp hoặc Hỏa/Linh: dễ vì tình cảm/ăn chơi mà mang họa, hao tài hoặc tiếng xấu."
    },
    {
      "id": "HAN-TAHUU-01",
      "pages": "97-102/170",
      "source": "VTL",
      "when": {
        "requireAllStarsBanOrTptc": [
          "Tả Phù",
          "Hữu Bật"
        ]
      },
      "severity": "info",
      "text": "Tả–Hữu cùng hội trong hạn: dễ có người phụ lực hai bên, việc được chống đỡ, hung khí giảm hơn khi đứng một mình."
    }
  ]
};

})();
