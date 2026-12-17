/* =========================================================
   VŨ TÀI LỤC - THẬP NHỊ CUNG LUẬN (rules)
   Nguồn: docs/sach-tu-vi/tu-vi-dau-so-toan-thu-1772701327.pdf

   NGUYÊN TẮC:
   - Chỉ mã hóa câu sách có điều kiện sao + luận.
   - Không nội suy tổ hợp sách không viết.
========================================================= */

(() => {
  "use strict";

  window.VtlThapNhiCungRules = {
  "SOURCE": {
    "book": "Tử Vi Đẩu Số Toàn Thư – Vũ Tài Lục dịch & bình chú",
    "file": "tu-vi-dau-so-toan-thu-1772701327.pdf",
    "section": "Thập nhị cung luận",
    "note": "Bản áp dụng lần 1 từ extract PDF (encoding VNI). Một số chữ OCR có thể còn lệch nhẹ; ưu tiên đối chiếu PDF khi tranh cãi."
  },
  "PALACE_NOTES": {
    "MỆNH": "Trong Vũ Tài Lục, cung Mệnh chủ yếu là ca quyết theo chính tinh thủ Mệnh (nam mạng) + đoạn 'Nghĩa là'. Rule máy ưu tiên các cung có bảng 'Có sao…'.",
    "HUYNH ĐỆ": "Sách ghi Toàn Thư gốc tầm thường về số anh em; phần dùng được chủ yếu là phú nôm tiên nhân.",
    "TỬ TỨC": "Tương tự Huynh Đệ: ưu tiên phú nôm, không bịa số con."
  },
  "PALACE_STAR_RULES": [
    {
      "id": "VTL-MỆNH-Văn Xương",
      "palace": "MỆNH",
      "pages": "72/170",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Xương thủ Mệnh ổ vượng cung, chí lớn tài cao, văn học tinh thông, đời cứ thênh thang mà tiến lên. Văn Xương thủ Mệnh là con người khác thường gặp hạn xấu không sợ, chỉ lo năm xung mà Văn Xương ngộ Hóa Kỵ có thể bị thương hoặc chết non yểu. Nam Mệnh Văn Khúc ca Văn Khúc thủ Mệnh tối vi lương Tướng mạo đường đường chí khí ngang Só thứ phùng chi ưng phúc hậu Trượng phu đắc thử thụ kim chương Văn Khúc thủ viên phùng Hỏa Kỵ Bất hæ tam phương ác sát tụ Thử nhân tuy sảo k"
    },
    {
      "id": "VTL-PHỤ MẪU-Tử Vi",
      "palace": "PHỤ MẪU",
      "pages": "86/170",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tử Vi không khắc phụ mẫu: cùng Thiên Phủ cũng không khắc; bị Dương Đà, Linh Hỏa, Không Kiếp và các ác sát hình khắc; cùng Thiên Đồng tốt; cùng tham lang vô ác sát không sao; cung Phá Quân khắc sốm."
    },
    {
      "id": "VTL-PHỤ MẪU-Thiên Cơ",
      "palace": "PHỤ MẪU",
      "pages": "86/170",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Cô miếu địa tốt, hãm đòa ngộ Không Kiếp, Dương Đà là con nuôi, hoặc ổ với mẹ có Dương Đà cùng Thiên Lương, Thiên Đồng tốt miễn là không gặp thêm ác sát tinh: cùng Cự Môn tảo khắc"
    },
    {
      "id": "VTL-PHỤ MẪU-Thái Dương",
      "palace": "PHỤ MẪU",
      "pages": "86/170",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Dương hãm đòa khắc cha thêm Dương Đà, Linh Hỏa, Không Kiếp tảo khắc cả cha lẫn mẹ: cùng thái âm nếu không bị Dương Đà tấu hộp thì phụ mẫu song toàn; cùng Cự Môn tảo khắc"
    },
    {
      "id": "VTL-PHỤ MẪU-Thiên Đồng",
      "palace": "PHỤ MẪU",
      "pages": "86/170",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Đồng độc thủ miếu vượng tốt thêm Tứ Sát có cha mẹ nuôi: cùng Cự Môn bất hoà với cha mẹ : cùng thái Âm phụ mẫu song toàn bị Dương Đà, Linh Hỏa, Không Kiếp phụ mẫu bất toàn."
    },
    {
      "id": "VTL-PHỤ MẪU-Thiên Phủ",
      "palace": "PHỤ MẪU",
      "pages": "86/170",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Phủ phụ mẫu song toàn ; cùng Tử Vi tốt: cùng Vũ Khắc Liêm Trinh miếu vượng tốt ; bị Dương Đa,ø Linh Hoa,û Không Kiếp khắc cha me."
    },
    {
      "id": "VTL-PHỤ MẪU-Thái Âm",
      "palace": "PHỤ MẪU",
      "pages": "86/170",
      "when": {
        "anyStars": [
          "Thái Âm"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Âm miếu vượng tốt : bị Dương Đa,ø Linh Hoa,û Không Kiếp khắc cha mẹ."
    },
    {
      "id": "VTL-PHỤ MẪU-Tham Lang",
      "palace": "PHỤ MẪU",
      "pages": "86/170",
      "when": {
        "anyStars": [
          "Tham Lang"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tham Lang hãm làm con nuôi hoặc ổ với dượng ghẻ : cùng Liêm Trinh hãm xa rồi cha mẹ : cùng Tử Vi tốt ."
    },
    {
      "id": "VTL-PHỤ MẪU-Cự Môn",
      "palace": "PHỤ MẪU",
      "pages": "86/170",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Cự Môn hãm đòa khắc : cùng Thái Dương bất hoà ; bị Dương Đà, Linh Hỏa, Không Kiếp phụ mẫu bất chu toàn. [[PAGE:87]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 87"
    },
    {
      "id": "VTL-PHỤ MẪU-Thiên Tướng",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Tướng ổ miếu địa tốt : cùng Tử Vi tốt : cùng lieõm Trinh hình khắc: bị Tứ Sát xấu."
    },
    {
      "id": "VTL-PHỤ MẪU-Thiên Lương",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Lương hãm đòa bị Tứ Sát vào viện mồ còi nếu không thì phải đi làm con nuôi mới tránh được hình sát phụ mẫu ."
    },
    {
      "id": "VTL-PHỤ MẪU-Thất Sát",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thất Sát"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thất Sát cô độc : cùng Vũ Khúc khắc :cùng Liêm Trinh hình."
    },
    {
      "id": "VTL-PHỤ MẪU-Phá Quân",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Có sao Phá Quân sốm xa gia đình bố mẹ mới tránh khỏi hình khắc: chỉ có Tử Vi mới giải được."
    },
    {
      "id": "VTL-PHỤ MẪU-Văn Xương",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "info",
      "text": "Có sao Văn Xương nhập miếu tốt ; gặp Tứ Sát, Dương Đa,ø Linh Hỏa làm con hai họ."
    },
    {
      "id": "VTL-PHỤ MẪU-Văn Khúc",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Khúc độc phủ nhập miếu tốt : bị Dương Đà, Linh Hỏa phụ mẫu bất chu toàn."
    },
    {
      "id": "VTL-PHỤ MẪU-Hữu Bật",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Hữu Bật"
        ]
      },
      "severity": "info",
      "text": "Có sao Hữu Bật độc thủ cũng như tả phụ."
    },
    {
      "id": "VTL-PHỤ MẪU-Lộc Tồn",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "severity": "info",
      "text": "Có sao Lộc Tồn tốt nếu bị Tứ Sát cha mẹ làm ăn lụn bại lúc mình còn nhỏ."
    },
    {
      "id": "VTL-PHỤ MẪU-Kình Dương",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Kinh Dương tảo hình khắc."
    },
    {
      "id": "VTL-PHỤ MẪU-Đà La",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Đà La"
        ]
      },
      "severity": "hung",
      "text": "Có sao Đà La tuổi trẻ đã hình khắc phụ mẫu."
    },
    {
      "id": "VTL-PHỤ MẪU-Hỏa Tinh",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Hỏa Tinh có khắc, được cát tinh phù trợ bình hoà."
    },
    {
      "id": "VTL-PHỤ MẪU-Linh Tinh",
      "palace": "PHỤ MẪU",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Linh Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Linh Tinh có khắc."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Tử Vi",
      "palace": "PHÚC ĐỨC",
      "pages": "83/170",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tử Vi hưởng phúc an lạc : cùng Thiên Phủ suốt đời tốt lành ; cùng Phá Quân lo nghó buồn phiền ; cùng Thiên Cô hưởng phúc chung thân ; gặp Dương Đà, Linh Hỏa, Không Kiếp phúc phận kém. [[PAGE:84]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 84"
    },
    {
      "id": "VTL-PHÚC ĐỨC-Thái Dương",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "severity": "info",
      "text": "Có sao Thái Dương hoạ trung gặp phúc ; cùng Thái Âm vui sướng ; cùng Cự Môn lo phiền; cùng Thiên Lương an ổn ; gặp Dương Đà, Linh Hỏa, Không Kiếp suốt đời gặp chướng ngại."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Vũ Khúc",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Vũ Khúc nhập miếu an nhiên hưởng phúc, hãm đòa lo phiền ; cùng Phá Quân bôn tẩu ; cùng Thất Sát đau ốm lo phiền ; gặp Hỏa Linh tốt, gặp Tham Lang hay."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Thiên Đồng",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Đồng an ổn sung sướng ; cùng Cự Môn nhiều buồn hơn vui ; cùng Thiên Lương thanh nhàn ; cùng Thái Âm hưởng phúc."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Liêm Trinh",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Liêm Trinh độc thủ đắc đòa co1 mả cứu bấn lúc bí lại thông ; cùng Thiên Đồng vừa phúc vừa thọ ; Cùng Thiên Phủ an lạc ; cùng Phá Quân bất an thêm Dương Đà Linh hoả lao khổ suốt đồi."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Thiên Phủ",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Phủ an tĩnh hưởng phúc ; cùng Tử Vi an dật ; cùng Liêm Trinh thân an tâm bất an ; cùng Vũ Khúc tuổi Trẻ gian nan về sau mới nhàn nhã ; bị Dương Đà, Linh Hỏa, Không Kiếp lao khổ độ nhật."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Tham Lang",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Tham Lang"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tham Lang lao tâm khổ tứ ; cùng Liêm Trinh phận mỏng ; cùng Tử Vi mãn niên nhàn tản."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Cự Môn",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Cự Môn lao lực bất an ; cùng Thái Dương vui buồn thất thất thường ; cùng Thiên cô lao tâm ; cùng Thiên Đồng hưởng phúc ; bị Dương Đà, Linh Hỏa, Không Kiếp cuộc đời hay lo."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Thiên Tướng",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Tướng an dật hưởng phúc hữu thọ ; cùng Tử Vi khoái lạc ; cùng Thiên Cô trong khi thiên hạ lo thì mình an ; cùng Thái dương phúc thọ song toàn thêm Dương đà, Linh hoả, Không Kiếp không được nhàn tĩnh."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Thất Sát",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Thất Sát"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thất Sát nhập miếu hưởng phúc, hãm đòa thêm Dương đà , Linh Hỏa lao tâm phí lực ; cùng Vũ Khúc bất an ; cùng Liêm Trinh tân khổ ; cùng Tử Vi trước vất vả sau an nhàn, cuối đời mới như ý toại tâm. Nữ Mệnh nếu có sao thất Sát đôn thủ Phúc Đức cung tất sẽ làm nô tỳ hay kỹ nữ."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Phá Quân",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Có sao Phá Quân lao tâm phí lực ; cùng Vũ Khúc vất vả ; cùng Liêm Trinh chăm chỉ chòu khó; cùng Tử Vi an lạc thêm Dương đà , Linh Hỏa cuộc sống nhiều buồn lo."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Tả Phù",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Tả Phù"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tả Phụ được cát tinh trợ hưởng phúc ; độc thủ về già sung sướng gặp Dương đà, Linh Hỏa, không Kiếp khổ sổ."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Hỏa Tinh",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "severity": "info",
      "text": "Có sao Hỏa Tinh tuổi trẻ nếm trải cay đắng, vãn niên mới khá."
    },
    {
      "id": "VTL-PHÚC ĐỨC-Linh Tinh",
      "palace": "PHÚC ĐỨC",
      "pages": "84/170",
      "when": {
        "anyStars": [
          "Linh Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Linh Tinh độc thủ vất vả long đong. Đoán của tiền nhân ta về cung Phúc Đức ra sao?"
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Tử Vi",
      "palace": "ĐIỀN TRẠCH",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tử Vi ruộng vườn tốt tươi ; bị Hỏa Linh, Dương Đà, Không Kiếp lúc còn lúc bán ; cùng Phá Quân dễ phá tổ nghiệp ; cùng Thiên Đồng xây dựng gia nghiệp nếu hội Tả Hữu, Xương Khúc."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Thiên Cơ",
      "palace": "ĐIỀN TRẠCH",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Cô tự mình gây dựng nhà cửa không được hưởng của tiên tổ ; cùng Cự Môn tại Mão cung nhiều ruộng vườn nhà cửa ; ổ Dậu cung thường không giữ nổi nghiệp ông cha, trước lớn sau nhỏ ; cùng Thiên Lương đứng tuổi sẽ giàu ; cùng Thái Âm tốt."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Thái Dương",
      "palace": "ĐIỀN TRẠCH",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Dương nhập miếu thừa hưởng tổ nghiệp ; cùng Thái Âm thêm sao tốt ruộng vườn nhà cửa nhiều ; cùng Cự Môn ổ Dần cung rất vượng ; ổ Thân Cung làm hư tổ nghiệp ; Thái Dương cư hãm đòa lại gặp Dương Đà, Linh Hỏa, Kiếp Không chẳng có tấc đất cắm dùi."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Vũ Khúc",
      "palace": "ĐIỀN TRẠCH",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Vũ Khúc đôn cư vượng đòa được hưởng di sản lớn của ông cha ; hãm đòa phá nghiệp ; cùng Phá Quân đại hao bán hết của cải của tổ tiên ; cùng Thiên Tướng phá rồi mới lập lại ; [[PAGE:89]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 89 cùng Thiên Phủ gìn giữ gia nghiệp ; Vũ Khúc gặp hai sao Hỏa, Linh ổ Điền Trạch cực tốt, ruộng vườn vượng thònh ; gặp Không Kiếp vô thường lúc còn lúc hết sạch."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Thiên Đồng",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Đồng trước ít sau nhiều ; cùng Cự Môn kém ; cùng Thái Âm nhập miếu gia cư đồ sợ ; cùng Thiên Lương bình thường ; gặp Dương Đà, Linh Hỏa, Không Kiếp chẳng bao giồ có nhà cửa."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Liêm Trinh",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Liêm Trinh phá tổ nghiệp ; cùng Tham Lang gìn giữ không được bao lâu ; cùng Thất Sát tự gây dựng ; cùng Thiên Phủ thành gia nghiệp."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Thiên Phủ",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Phủ nhiều đất cát vườn ruộng ; cùng Tử Vi càng hay ; cùng Liêm Trinh, Vũ Khúc biết bảo vệ gia nghiệp."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Thái Âm",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Thái Âm"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Âm nhập miếu nhà cao cửa rộng ; hãm đòa thêm Dương Đà, Linh Hỏa suốt đời lêu bêu ; cùng Thiên Cô tự tay gây dựng ; cùng Tả Hữu, Quyền Lộc hay Lộc Tồn nhiều ruộng vườn."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Tham Lang",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Tham Lang"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tham Lang hãm phá tổ nghiệp ; miếu vượng về sau mới hay ; cùng Liêm Trinh tầm thường, Tham Lang gặp Hỏa hoặc Linh Tinh cực tốt nhưng hãy cẩn thận sẽ bị cháy nhà."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Cự Môn",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Cự Môn miếu vượng hoạnh phát, hãm đòa sẽ khốn khổ vì chuyện nhà cửa ruộng vườn ; cùng Thái Dương hãm đòa đỗ hại ; gặp Tứ Sát không đất cắm dùi."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Thiên Tướng",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Tướng miếu vượng tốt ; cùng Tử Vi càng thêm hay ; cùng Liêm Trinh lại thấy cả Dương Đà, Linh Hỏa, Kiếp Không phiêu linh tổ nghiệp."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Thiên Lương",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Lương nhập miếu vượng tổ nghiệp ; cùng Thiên Đồng ban đầu gian truân sau tốt; cùng Thiên cô sẽ có nhà của riêng mình."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Phá Quân",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Có sao Phá Quân ổ Tí Ngọ tổ nghiệp vinh xương nhưng kò Song Hao."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Văn Xương",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "info",
      "text": "Có sao Văn Xương nhà cửa rộng rãi nhưng chố gặp Tứ Sát."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Văn Khúc",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ]
      },
      "severity": "info",
      "text": "Có sao Văn Khúc vượng đòa tốt."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Tả Phù",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Tả Phù"
        ]
      },
      "severity": "info",
      "text": "Có sao Tả Phụ thừa hưởng tổ nghiệp, gặp Tứ Sát hư họai."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Lộc Tồn",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "severity": "info",
      "text": "Có sao Lộc Tồn tổ nghiệp vinh xương, hội Tứ Sát hư hoại."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Kình Dương",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Kình Dương nhập miếu trước phá sau thành, hãm đòa phiêu linh."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Linh Tinh",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Linh Tinh"
        ]
      },
      "severity": "info",
      "text": "Có sao Linh Tinh độc thủ điêu linh."
    },
    {
      "id": "VTL-ĐIỀN TRẠCH-Hỏa Tinh",
      "palace": "ĐIỀN TRẠCH",
      "pages": "89/170",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "severity": "info",
      "text": "Có sao Hỏa Tinh nhập miếu tốt. Gặp Tứ Sát, Kiếp Không chẳng ra gì."
    },
    {
      "id": "VTL-QUAN LỘC-Tử Vi",
      "palace": "QUAN LỘC",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tử Vi miếu vượng đòa hội Xương Khúc, Tả Hữu, Khôi Việt chức vò đến phong hầu bá; bị Dương Đà, Linh Hỏa tầm thường ; cùng Thiên Phủ quyền quí danh lội lưỡng toàn, thêm Thiên Tướng nội ngoại quyền quí ; cùng Phá Quân trong khi thiên hạ sóng gió mà mình yên ổn (náo trung an thân) ."
    },
    {
      "id": "VTL-QUAN LỘC-Thiên Cơ",
      "palace": "QUAN LỘC",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Cô nhập miếu quyền qúi hội Văn khúc làm lương thần có thấy Dương Đà, Linh Hỏa mới tốt ( kiến Dương Đà Hỏa Linh phương nghi) cùng Thiên Lương tài kiêm văn võ; cùng Thái Âm danh chấn biên di ; ổ hãm đòa thoái quan thất chức. [[PAGE:79]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 79"
    },
    {
      "id": "VTL-QUAN LỘC-Thái Dương",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Dương nhập miếu văn võ đều hay, miễn là đừng có Hỏa Linh, Dương Đà xung phá ; cùng Thái Âm qui hiển; cùng Tả Hữu, Xương Khúc, Khôi Việt thêm Khoa Quyền Lộc làm tối bậc nhất phẩm tể tướng."
    },
    {
      "id": "VTL-QUAN LỘC-Thiên Đồng",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Đồng văn võ đều có khả năng nhưng cần không gặp Dương Đà, Linh Hỏa; cùng Cự Môn làm ăn trước nhỏ sau lớn ; hội Tả Hữu, Xương Khúc, Khôi việt càng hay ; cùng Thiên Lương quyền quí ; cùng Thái Âm hãm đòa rất xấu."
    },
    {
      "id": "VTL-QUAN LỘC-Vũ Khúc",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Vũ Khúc nhập miếu đồng cung lại có Tả Hữu, Xương Khúc ổ võ chức dễ làm lớn , được thêm Khoa Quyền Lộc còn giàu sang ; cùng Tham Lang thường là tham ô chi quan ; cùng Phá Quân là người tạo sự nghiệp trong quân lữ ; cùng Thất Sát lập công danh do những trường hộp đặc biệt ; ổ hãm đòa bị Kinh Đà, Linh Hỏa xung phá công danh vô phận."
    },
    {
      "id": "VTL-QUAN LỘC-Liêm Trinh",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ]
      },
      "severity": "info",
      "text": "Có sao Liêm Trinh nhập miếu thì võ chức quyền quí lâu bền ; cùng Tham Lang thường leo lên quyền quí trong thồi loạn (náo trung quyền quí)."
    },
    {
      "id": "VTL-QUAN LỘC-Thiên Phủ",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Phủ nhập miếu văn vũ đều hay nếu không bị Dương Đà, Linh Hỏa, Kiếp Không; cùng Tử Vi văn vũ thành danh ; cùng Liêm Trinh, Vũ Khúc quyền quí nếu gặp Không Kiếp bình thường."
    },
    {
      "id": "VTL-QUAN LỘC-Thái Âm",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Thái Âm"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Âm nhập miếu qui hiển, hãm đòa là người kiêu căng phá ngang khó lòng hiển đạt, hội cùng Thái Dương, Xương Khúc, Tả Hữu làm tối bậc tam phẩm ; cùng Thiên Đồng văn vũ đều hay ; cùng Thiên Cô náo trung tiến thân."
    },
    {
      "id": "VTL-QUAN LỘC-Tham Lang",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Tham Lang"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tham Lang nhập miếu ngộ Hỏa Linh thì ổ vũ chức nắm đại quyên ; cùng Tử Vi có thể quyền quí về văn cũng như võ. Tham Lang hãm đòa, làm quan tham ô, bị Dương Hà, Không Kiếp tầm thường."
    },
    {
      "id": "VTL-QUAN LỘC-Cự Môn",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Cự Môn nhập miếu vũ chức quyền quí, văn chức không lâu bền ; cùng Thái Dương tấn thoái vô thường ; cùng Thiên Cô tại Mão cung rất tốt, tại Dậu cung tuy hay nhưng khó bền, ổ hãm đòa công danh lận đận thêm Dương Đà, Linh Hỏa, Không Kiếp càng xấu."
    },
    {
      "id": "VTL-QUAN LỘC-Thiên Tướng",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Tướng nhập miếu văn võ đều hay thực lộc thiên chung, hãm đòa thành bại vô thường ; cùng Tử Vi quyền quí ; cùng Xương Khúc, Tả Hữu hiển vinh ; cùng Vũ Khúc trấn thủ biên cương ; cùng Liêm Trinh quyền quí ; bị Dương Đà, Linh Hỏa, Không Kiếp dễ mất chức, đày đọa."
    },
    {
      "id": "VTL-QUAN LỘC-Thiên Lương",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Lương miếu địa ổ Ngọ cung hội với Tả Hữu, Khôi Việt là văn vũ chi tài ; cùng Thiên Đồng quyền quí bất tiểu ; cùng Thiên Cô quí hiển ; bị Dương Đà, Hỏa Linh Không Kiếp bình thường."
    },
    {
      "id": "VTL-QUAN LỘC-Thất Sát",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Thất Sát"
        ]
      },
      "severity": "info",
      "text": "Có sao Thất Sát miếu vượng vũ chức quyền quí, văn nhân không hay ; cùng Vũ Khúc có chức vò ; cùng Liêm Trinh công danh hiển đạt."
    },
    {
      "id": "VTL-QUAN LỘC-Phá Quân",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Có sao Phá Quân miếu vượng vũ chức hiên ngang ; cùng Vũ Khúc thêm quyền lộc, Xương Khúc hiển đạt ; bị Dương Đà, Hỏa Linh bình thường ; cùng Tử Vi đồng cung có tiếng tăm ; cùng Liêm Trinh không tốt cho người theo về đằng văn."
    },
    {
      "id": "VTL-QUAN LỘC-Văn Xương",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "info",
      "text": "Có sao Văn Xương nhập miếu cùng hội Thái Dương càng thêm hay ; cùng Thiên Phủ, Văn Khúc phú quí song toàn."
    },
    {
      "id": "VTL-QUAN LỘC-Văn Khúc",
      "palace": "QUAN LỘC",
      "pages": "79/170",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Khúc, miếu vượng văn vũ đều tốt, rôi vào hãm cung gặp Thiên Cô, Thái Âm thường hiển đạt bằng con đường tể lại tức là làm những việc hung dữ, ác độc ; hội với Tử Vi và Tả Hữu thường gặp mặt vua ; bị Dương Đà, Hỏa Linh, Không Kiếp bình thường. [[PAGE:80]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 80"
    },
    {
      "id": "VTL-QUAN LỘC-Tả Phù",
      "palace": "QUAN LỘC",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Tả Phù"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tả Phụ nhập miếu văn vũ chi tài, vũ chức tối vượng, bất lội văn nhân ; gặp sao tốt phù trợ hiển vinh ; bị Dương Đà, Không Kiếp, Linh Hỏa thường gặp tai tiếng."
    },
    {
      "id": "VTL-QUAN LỘC-Hữu Bật",
      "palace": "QUAN LỘC",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Hữu Bật"
        ]
      },
      "severity": "hung",
      "text": "Có sao Hữu Bật làm nên vũ chức, không hộp với văn nhân ; cùng Tử Vi, Xương Khúc tài quan song mỹ ; ổ hãm đòa dễ mất chức ; gặp Dương Đà, Linh Hỏa thường bị truất giáng."
    },
    {
      "id": "VTL-QUAN LỘC-Lộc Tồn",
      "palace": "QUAN LỘC",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "severity": "info",
      "text": "Có sao Lộc Tồn gặp cát tinh văn vũ đều hay thuộc cách tài quan song mỹ."
    },
    {
      "id": "VTL-QUAN LỘC-Kình Dương",
      "palace": "QUAN LỘC",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Kình Dương nhập miếu rất lội cho võ nghiệp thêm cát tinh quyền quí ; ổ hãm đòa bình thường nếu có danh chỉ là hư danh."
    },
    {
      "id": "VTL-QUAN LỘC-Đà La",
      "palace": "QUAN LỘC",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Đà La"
        ]
      },
      "severity": "info",
      "text": "Có sao Đà La độc thủ bình thường, toàn chuyện danh hão. (Đà La độc thủ đóng Mệnh cung tốt hơn Quan Lộc cung)."
    },
    {
      "id": "VTL-QUAN LỘC-Hỏa Tinh",
      "palace": "QUAN LỘC",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Hỏa Tinh lớn tuổi công danh mới toại, tuổi trẻ long đong thành bại ; hội cùng Tử Vi, Tham Lang rất tốt ; hãm đòa hư hỏng."
    },
    {
      "id": "VTL-QUAN LỘC-Linh Tinh",
      "palace": "QUAN LỘC",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Linh Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Linh Tinh độc thủ vượng cung tốt ; hãm đòa xấu."
    },
    {
      "id": "VTL-NÔ BỘC-Tử Vi",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tử Vi đắc lực sinh tài; Kinh Dương, Đà La, Linh Hỏa chỉ gặp toàn bọn láo khoét : bị Không Kiếp dễ chiêu oán thù phản bội."
    },
    {
      "id": "VTL-NÔ BỘC-Thiên Cơ",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Cô miếu địa vượng chủ, hãm cung oán chủ ; cùng Thái Âm rong choi lười nhác ; bi Kinh Đà, Linh Hỏa, Kiếp Không gặp toàn loại phản phúc khó chôi."
    },
    {
      "id": "VTL-NÔ BỘC-Thái Dương",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Dương nhập miếu vượng chủ ; cùng Cự Môn dễ bị oán ; Dương Đà, Linh Hỏa, Kiếp Không luôn luôn bị phản."
    },
    {
      "id": "VTL-NÔ BỘC-Vũ Khúc",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "severity": "info",
      "text": "Có sao Vũ Khúc miếu địa hô một tiếng cả trăm người thưa ; cùng Thiên Phủ càng nhiều gia nhân ; cùng Thất Sát bội chủ ; cùng Tham Lang chẳng giúp ích được việc gì."
    },
    {
      "id": "VTL-NÔ BỘC-Thiên Đồng",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Đồng đắc lực ; cùng Thái Âm càng hay ; bị Dương Đà, Không Kiếp phản chủ."
    },
    {
      "id": "VTL-NÔ BỘC-Liêm Trinh",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Liêm Trinh hãm đòa gia nhân hay phản ; đắc đòa nhất hô bách ứng ; cùng Thất Sát bội chủ ; bị Dương Đà, Linh Hỏa lường gạt."
    },
    {
      "id": "VTL-NÔ BỘC-Thái Âm",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thái Âm"
        ]
      },
      "severity": "info",
      "text": "Có sao Thái Âm miếu địa nhiều kẻ hầu người hạ cùng Thái Dương càng hay ; cùng Thiên Cô rất phường vô dụng."
    },
    {
      "id": "VTL-NÔ BỘC-Thiên Phủ",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Phủ nhất hô bách nặc ; cùng Tử Vi giúp chủ ; cùng Vũ Khúc gia nhân nhiều."
    },
    {
      "id": "VTL-NÔ BỘC-Thiên Lương",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Lương nhiều gia nhân ; cùng Thiên Đồng người thuộc hạ biết bảo vệ chủ ; cùng Thiên Cô gia nhân kém trung thành."
    },
    {
      "id": "VTL-NÔ BỘC-Thất Sát",
      "palace": "NÔ BỘC",
      "pages": "87/170",
      "when": {
        "anyStars": [
          "Thất Sát"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thất Sát khi lăng chủ, có gia nhân rình rập để trợm cướp của chủ ; cùng Vũ Khúc phản chủ ; cùng Liêm Trinh bất đắc lực, bị Dương Đà, Linh Hỏa, Kiếp Không phải hết sức cẩn thận về kẻ ăn người làm. [[PAGE:88]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 88"
    },
    {
      "id": "VTL-NÔ BỘC-Phá Quân",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Có sao Phá Quân nhập miếu gia nhân đắc lực, hãm đòa chiêu oán bội chủ ; cùng Vũ Khúc hay phản ; cùng Tử Vi tốt ; cùng Dương Đà, Hỏa Linh Không Kiếp nguy hiểm."
    },
    {
      "id": "VTL-NÔ BỘC-Văn Xương",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Xương nhập miếu đôn thủ đắc lực trợ chủ ; thêm Dương Đà, Linh Hỏa phản chủ."
    },
    {
      "id": "VTL-NÔ BỘC-Văn Khúc",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Khúc miếu địa đắc lực ; hãm cung thêm Dương Đà, Linh Hỏa oán chủ đào tẩu."
    },
    {
      "id": "VTL-NÔ BỘC-Tả Phù",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Tả Phù"
        ]
      },
      "severity": "info",
      "text": "Có sao Tả Phụ độc thủ nhất hô bách ứng kèm với Tử Sát tối kò."
    },
    {
      "id": "VTL-NÔ BỘC-Hữu Bật",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Hữu Bật"
        ]
      },
      "severity": "hung",
      "text": "Có sao Hữu Bật độc thủ nhiều gia nhân ; gặp Dương Đà, Linh Hỏa, Không Kiếp phản bội ăn trợm rồi trốn."
    },
    {
      "id": "VTL-NÔ BỘC-Lộc Tồn",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "severity": "info",
      "text": "Có sao Lộc Tồn thuộc hạ nhiều, biết bảo vệ chủ, thấy Tứ Sát Hao toàn lũ ăn hại."
    },
    {
      "id": "VTL-NÔ BỘC-Kình Dương",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Kình Dương bội chủ, chiêu oán, bất đắc lực."
    },
    {
      "id": "VTL-NÔ BỘC-Đà La",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Đà La"
        ]
      },
      "severity": "hung",
      "text": "Có sao Đà La oán chủ, nếu nhập miếu mới bốt xấu."
    },
    {
      "id": "VTL-NÔ BỘC-Hỏa Tinh",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Hỏa Tinh độc thủ dễ chiêu oán."
    },
    {
      "id": "VTL-NÔ BỘC-Linh Tinh",
      "palace": "NÔ BỘC",
      "pages": "88/170",
      "when": {
        "anyStars": [
          "Linh Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Linh Tinh nhập miếu tốt, hãm đòa hỏng."
    },
    {
      "id": "VTL-THIÊN DI-Tử Vi",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tử Vi, Tả Hữu xuất ngoại được quí nhân phù trợ phát phúc, cùng Thiên Phủ xuất nhập thông đạt, cùng Thiên Tướng tại ngoại xuất tài, cùng Phá Quân thân với quí nhân, bị Dương Đà, Hỏa Linh, Không Kiếp ra ngoài bất an."
    },
    {
      "id": "VTL-THIÊN DI-Thiên Cơ",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Cô xuất ngoại gặp quí nhân, ổ nhà hay mang tiếng thị phi. Cùng Cự Môn cần phải hoạt động mới hay; Cùng Thiên Lương xuất ngoại xứng ý ; Cùng Thái Âm gặp sự hoang mang thường có ; Bò Dương Đà, Linh Hỏa xuất ngoại phải đối đầu với nhiều bất trắc."
    },
    {
      "id": "VTL-THIÊN DI-Thái Dương",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Dương nên xuất ngoại mới phát phúc, là người không thể tĩnh thủ ; Cùng Thái Âm xuất ngoại lúc cấp bách chuyển thành hay ; Cùng Cự Môn lao tâm; Bò Dương Đà Hỏa Linh, Không Kiếp tại ngoại thân tâm bất thanh nhàn."
    },
    {
      "id": "VTL-THIÊN DI-Vũ Khúc",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Vũ Khúc đối phó với bên ngoài cần tĩnh thủ đừng lật đật lúc cấp bách ; Cùng Tham Lang thường là tay kinh doanh lớn ; cùng Thất Sát, Phá Quân là người ưa hoạt động, táo cấp ; bị Dương Đà, Linh Hỏa dễ mang tiếng thị phi ."
    },
    {
      "id": "VTL-THIÊN DI-Thiên Đồng",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Đồng xuất ngoại có quí nhân phù trợ ; Cùng Cự Môn lao tâm khổ trí ; Cùng (đồng cung) Thái Âm tàn khổ ; Cùng Thiên Lương dễ thân với quí nhân ; bị Dương Đà, Linh Hỏa, Kiếp Không tại ngoại bất toaị chí."
    },
    {
      "id": "VTL-THIÊN DI-Liêm Trinh",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ]
      },
      "severity": "info",
      "text": "Có sao Liêm Trinh xuất ngoại thông đạt cận quí không nên do đó trong nhà ; Cùng Tham Lang cần thả câu lúc nước đục ; cùng Thất Sát ra ngoài làm ăn ra tiền ; Cùng Thiên Tướng nên luôn luôn hoạt động ; bị Dương Đà, Linh Hỏa, Kiếp Không xung sát có thể chết đường."
    },
    {
      "id": "VTL-THIÊN DI-Thiên Phủ",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Phủ xuất ngoại có quí nhân phù trợ ; cùng Tử Vi phát phúc ; Cùng Liêm Trinh, Vũ Khúc giữa khi thiên hạ hoang mang thì mình hoạt động dễ phát tài, thường là tay cự thương."
    },
    {
      "id": "VTL-THIÊN DI-Thái Âm",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Thái Âm"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Âm nhập miếu xuất ngoại gặp quí nhân, hoạnh phát tài sản, hãm đòa chiếu thị phi; Cùng Thái Dương rất tốt ; Cùng Thiên Đồng miếu vượng đòa xuất ngoại tay trắng làm nên cô đồ."
    },
    {
      "id": "VTL-THIÊN DI-Tham Lang",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Tham Lang"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tham Lang độc thủ tại ngoại lao bác nhưng hay gặp dòp hoạnh tài mới liều lónh; Cùng Liêm Trinh thêm Tứ Sát tại ngoại tân khổ ; Cùng Vũ Khúc là tay doanh thương ; có Dương Đà, Linh Hỏa Không Kiếp hao sát thường bị họa chiến chinh."
    },
    {
      "id": "VTL-THIÊN DI-Cự Môn",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Cự Môn ra ngoài lao tâm bất an, luôn luôn gặp chuyện thị phi, thêm Không Kiếp, Dương Đà, Hỏa Linh càng xấu nữa."
    },
    {
      "id": "VTL-THIÊN DI-Thiên Tướng",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Tướng xuất ngoại có người đề bạt, nâng đỗ ; Cùng Tử Vi càng tốt, cùng Vũ Khúc tại ngoại phát tài ; Cùng Liêm Trinh thêm Dương Đà, Linh Hỏa chiếu thị phi."
    },
    {
      "id": "VTL-THIÊN DI-Thiên Lương",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Lương xuất ngoại cận quí ; Cùng Thiên Đồng phúc hậu ; Cùng Thiên Cô thường ra đời bằng khả năng nghệ thuật."
    },
    {
      "id": "VTL-THIÊN DI-Thất Sát",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Thất Sát"
        ]
      },
      "severity": "info",
      "text": "Có sao Thất Sát sống ổ bên ngoài nhiều hơn sống trong nhà ; Cùng Vũ Khúc nên hoạt động mới hay ; Cùng Liêm Trinh tại ngoại sinh tài cùng Tử Vi ra ngoài được toại chí ; Có Dương Đà, Linh Hỏa, Không Kiếp lênh đênh góc bể chân trồi."
    },
    {
      "id": "VTL-THIÊN DI-Phá Quân",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Có sao Phá Quân xuất ngoại lao bát, dù nhập miếu tại ngoại cuộc sống cũng bấp bênh nay khá mai tàn; Bò Dương Đà, Linh Hỏa xung bôn tẩu ; Được Xương Khúc, Vũ Khúc là người rất tháo vát."
    },
    {
      "id": "VTL-THIÊN DI-Văn Xương",
      "palace": "THIÊN DI",
      "pages": "77/170",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Xương xuất ngoại ngộ quí phát đạt, kò Dương Đà, Hỏa Linh, Không Kiếp. [[PAGE:78]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 78"
    },
    {
      "id": "VTL-THIÊN DI-Văn Khúc",
      "palace": "THIÊN DI",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ]
      },
      "severity": "info",
      "text": "Có sao Văn Khúc tại ngoại tận quí, thêm cát tinh phù trợ đắc tài, bị Dương Đà, Linh Hỏa ít toại chí."
    },
    {
      "id": "VTL-THIÊN DI-Tả Phù",
      "palace": "THIÊN DI",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Tả Phù"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tả Phụ cần hoạt động luôn mới dễ gặp quí nhân phù trì ; Gặp Dương Đà, Linh Hỏa dễ tai tiếng thị phi."
    },
    {
      "id": "VTL-THIÊN DI-Hữu Bật",
      "palace": "THIÊN DI",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Hữu Bật"
        ]
      },
      "severity": "hung",
      "text": "Có sao Hữu Bật xuất ngoại ngộ quí nhân phát đạt, không nên tĩnh thủ ; Gặp Dương Đà, Linh Hỏa ra ngoài thường tranh cạnh xung đột với người."
    },
    {
      "id": "VTL-THIÊN DI-Lộc Tồn",
      "palace": "THIÊN DI",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "severity": "info",
      "text": "Có sao Lộc Tồn xuất ngoại y lộc toại tâm, gặp Dương Đà, Linh Hỏa không Kiếp thường bị thua thiệt."
    },
    {
      "id": "VTL-THIÊN DI-Kình Dương",
      "palace": "THIÊN DI",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Kình Dương nhập miếu ra ngoài áo mũ bổng lộc, phát tài bằng sự quấy đảo ; Ổ hãm đòa chỉ là loại tay sai dao búa."
    },
    {
      "id": "VTL-THIÊN DI-Đà La",
      "palace": "THIÊN DI",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Đà La"
        ]
      },
      "severity": "hung",
      "text": "Có sao Đà La thêm cát tinh tại ngoại ngộ quí đắc tài hãm đòa lại bị Kiếp Không, Linh Hỏa, Kình Dương sẽ dính vào nhiều chuyện thị phi, cư nhân hạ."
    },
    {
      "id": "VTL-THIÊN DI-Hỏa Tinh",
      "palace": "THIÊN DI",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Hỏa Tinh độc thủ xuất ngoại bất an, được cát tinh phù trì hay hoạnh tài ; Bò Dương Đà, Linh Hỏa Không Kiếp bất toại chí."
    },
    {
      "id": "VTL-THIÊN DI-Linh Tinh",
      "palace": "THIÊN DI",
      "pages": "78/170",
      "when": {
        "anyStars": [
          "Linh Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Linh Tinh được cát tinh trợ lực xuất ngoại tốt, bị Dương Đà, Hỏa Tinh ,Không Kiếp xấu."
    },
    {
      "id": "VTL-TẬT ÁCH-Tử Vi",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tử Vi ít tai họa tật bệnh hiểm nghèo ; cùng Thiên Phủ tốt ; cùng Phá Quân thì huyết khí bất hoà ; gặp Dương Đà, Linh Hỏa thường có âm tật ; bi Không Kiếp hay có bệnh tim."
    },
    {
      "id": "VTL-TẬT ÁCH-Thiên Cơ",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Cô lúc còn nằm trong nôi đã lắm tật bệnh ; ổ hãm đòa đầu và mặt hôi lệch ; cùng Cự Môn bệnh tại huyết khí ; cùng Thiên Lương tật bệnh nôi hạ bộ ; cùng Thái Âm hay bị nhọt gặp Dương Đà, Linh Hỏa hãm đòa tứ chi dễ suội bại hay đau mắt."
    },
    {
      "id": "VTL-TẬT ÁCH-Thái Dương",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "severity": "info",
      "text": "Có sao Thái Dương hay đau đầu ; cùng Thái Âm thêm Tứ Sát thương tích nôi mắt hoặc mắt mồ."
    },
    {
      "id": "VTL-TẬT ÁCH-Vũ Khúc",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Vũ Khúc tai chuân khi còn quấn tã, tay chân đầu mặt dễ bị sẹo; cùng Dương Đà suất đời tai ương vặt như ngã chẹo xương, vỗ đầu; cùng Thiên Đồng có ám tật; cùng Tham Lang miếu vượng khoẻ mạnh nếu hãm đòa thêm Tứ Sát hay có bệnh tró, nhọt"
    },
    {
      "id": "VTL-TẬT ÁCH-Thiên Đồng",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Đồng ít tật bệnh tai hoạ ; cùng Cự Môn bệnh về tâm khí ; cùng Thái Âm Kinh Dương, Hỏa Tinh bệnh v62 huyết khí ; cùng Thiên Lương thêm Tứ Sát bệnh về tâm khí."
    },
    {
      "id": "VTL-TẬT ÁCH-Liêm Trinh",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Liêm Trinh thủa đang ăn sữa đã lắm tật hay nhọt mụn ; cùng Tham Lang hãm đòa nhãn tật ; cùng Thất Sát, Phá Quân, Thiên Phủ ít bệnh tật."
    },
    {
      "id": "VTL-TẬT ÁCH-Thiên Phủ",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Thiên Phủ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Phủ mạnh khỏe, gặp tai nạn dễ cứu ; cùng Tử Vi tốt, gặp Dương Đà, Hỏa Linh, Không Kiếp phong thấp ; cùng Liêm Trinh thêm Không Kiếp, Không Vong tàn tật."
    },
    {
      "id": "VTL-TẬT ÁCH-Thái Âm",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Thái Âm"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Âm vượng đòa mạnh khoẻ vô tật bệnh hãm đòa hay lao phổi. Nữ Mệnh tàn tật ; cùng Thái Dương thêm Dương Đà, Hỏa Linh bị đau mắt ; gặp Không Kiếp phong tật."
    },
    {
      "id": "VTL-TẬT ÁCH-Cự Môn",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Cự Môn tuổi trẻ hay bị máu xám ; cùng Thái Dương đau đầu ; cùng Thiên Đồng, bệnh nôi hạ bộ ; thêm Dương, Hỏa là bệnh do tửu sắc gây ra ; ngộ Hóa Kỵ nên cẩn thận con mắt, cái tai."
    },
    {
      "id": "VTL-TẬT ÁCH-Thiên Tướng",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Tướng ít tai nạn, thường có bệnh sũng da ; cùng Tử Vi tốt ; cùng Vũ Khúc thêm Tứ Sát hoặc gặp Phá Quân, Liêm Trinh thêm Không Kiếp tay chân bị thương."
    },
    {
      "id": "VTL-TẬT ÁCH-Thất Sát",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Thất Sát"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thất Sát lúc bé lắm tai nạn, lớn bị tró ; cùng Vũ Khúc thêm Tứ Sát tàn thương nôi tay chân ; cùng Liêm Trinh có mục tật ; gặp Kinh Đà, Linh Hỏa càng càng xấu."
    },
    {
      "id": "VTL-TẬT ÁCH-Phá Quân",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Có sao Phá Quân trẻ con ghẻ lổ ; cùng Vũ Khúc mắt hỏng ; cùng Tử Vi đỗ hại ; cùng Liêm Trinh thương tích tàn tật."
    },
    {
      "id": "VTL-TẬT ÁCH-Văn Xương",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Xương đôn thủ sức khoẻ tốt ; gặp Tứ Sát xung phá đa tai chuân."
    },
    {
      "id": "VTL-TẬT ÁCH-Văn Khúc",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Khúc thêm cát tinh trợ suốt đời vô tai vô nạn ; gặp Tứ Sát và Kiếp Không hãm đòa ngược lại."
    },
    {
      "id": "VTL-TẬT ÁCH-Tả Phù",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Tả Phù"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tả Phụ độc thủ bình thường ; gặp Tứ Sát dễ gặp tai nạn."
    },
    {
      "id": "VTL-TẬT ÁCH-Hữu Bật",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Hữu Bật"
        ]
      },
      "severity": "info",
      "text": "Có sao Hữu Bật độc thủ cũng như trên."
    },
    {
      "id": "VTL-TẬT ÁCH-Lộc Tồn",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Lộc Tồn tuổi thiếu niên đa tai nạn nếu được cát tinh phù trợ đỗ hại, thấy Tứ Sát xung phá cẩn thận tay chân tàn tật."
    },
    {
      "id": "VTL-TẬT ÁCH-Kình Dương",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Kình Dương"
        ]
      },
      "severity": "info",
      "text": "Có sao Kình Dương đau đầu, tay chân tê bại."
    },
    {
      "id": "VTL-TẬT ÁCH-Đà La",
      "palace": "TẬT ÁCH",
      "pages": "90/170",
      "when": {
        "anyStars": [
          "Đà La"
        ]
      },
      "severity": "hung",
      "text": "Có sao Đà La ấu niên đa tai, vết thương ổ đầu, ổ miệng, ổ mặt có bị tật mới thọ được. [[PAGE:91]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 91"
    },
    {
      "id": "VTL-TẬT ÁCH-Hỏa Tinh",
      "palace": "TẬT ÁCH",
      "pages": "91/170",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "severity": "info",
      "text": "Có sao Hỏa Tinh đi cặp với Kình Dương người khỏe mạnh phi thường."
    },
    {
      "id": "VTL-TÀI BẠCH-Tử Vi",
      "palace": "TÀI BẠCH",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tử Vi thóc gạo đầy kho ; bị Dương Đà, Linh Hỏa bất vượng cùng Phá Quân trước khó sau dễ ; cung Thiên Đồng, Tài Bạch súc tích ; cùng Thiên Phủ no đủ suốt đồi, thêm Tả Hữu phú quí ; cùng Thất Sát hoạnh tài."
    },
    {
      "id": "VTL-TÀI BẠCH-Thiên Cơ",
      "palace": "TÀI BẠCH",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Cô lao tâm phí lực tính toán mới sinh tài ; cùng Cự Môn phải cựa quậy nhiều mới kiếm được ; cùng Thiên Lương thường dùng mánh khoé mà sinh ngoại tài ; cùng Thái Âm ổ hãm đòa làm ăn dễ thất bại ; gặp Dương Đà, Linh Hỏa vốn phá sản."
    },
    {
      "id": "VTL-TÀI BẠCH-Thái Dương",
      "palace": "TÀI BẠCH",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Dương nhập miếu no đủ sung túc, hãm đòa vất vả khốn khó ; cùng Thái Âm thêm Tả Hữu phát tài lớn ; cùng Lộc Tồn đại phú ; cùng Cự Môn thành thành bại bại."
    },
    {
      "id": "VTL-TÀI BẠCH-Vũ Khúc",
      "palace": "TÀI BẠCH",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Vũ Khúc Hữu Cự vạn gia tư ; cùng Phá Quân đông lai tây khứ tiền vào tay phải ra tay trái ; cùng Thiên Tướng, Tài Bạch gặp nhiều quí nhân giúp đỗ ; cùng Thất Sát tay trắng làm nên ; cùng Tham Lang sau ba mươi tuổi mới phát đạt bị Dương Hà, Linh Hỏa tiền tài nan tụ ; Vũ Khúc ổ Tài Bạch tối kò Không Vong."
    },
    {
      "id": "VTL-TÀI BẠCH-Thiên Đồng",
      "palace": "TÀI BẠCH",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Đồng tay trắng gây cô đồ, phát đạt muộn ; cùng Cự Môn tài khí lúc tiến lúc thoái ; cùng Thiên Lương tiền tài đại vượng."
    },
    {
      "id": "VTL-TÀI BẠCH-Liêm Trinh",
      "palace": "TÀI BẠCH",
      "pages": "80/170",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Liêm Trinh tại Dần Thân nước đục buông câu phát tài sinh lội, hãm đòa xấu ; cung Tham Lang hoạnh phát hoạnh phá ; thấy Dương Đà, Hỏa Linh dễ gặp tiền tài bất ngồ ; cùng Thất Sát là người giỏi xoay sổ ; cùng Thiên Tướng phú túc, thừa ăn thừa tiêu ; bị Song Hao, Không Kiếp thường phá nghiệp. [[PAGE:81]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 81"
    },
    {
      "id": "VTL-TÀI BẠCH-Thái Âm",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Thái Âm"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Âm nhập miếu tiền bạc đầy kho, ổ hãm đòa tiền tài nan tụ ; cùng Thái Dương trước ít sau nhiều ; cùng Thiên Cô tay trắng làm giàu ; cùng Thiên Đồng tài vượng ; cùng Lộc Tồn, Tả Hữu chủ đại phú."
    },
    {
      "id": "VTL-TÀI BẠCH-Tham Lang",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Tham Lang"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tham Lang miếu vượng dễ hoạnh phát, hãm đòa bần cùng ; cùng Tử Vi nên cố thủ chố cựa lắm cho sẩy vẩy ; gặp Hỏa Tinh tam thập niên hậu hoạnh phát, trước ba mươi tuổi vất vả."
    },
    {
      "id": "VTL-TÀI BẠCH-Cự Môn",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Cự Môn tay trắng làm giàu rồi vì thường cao ngạo không tính toán kỹ càng mà hoang phá ; cùng Thiên Cô làm đủ nghề ; cùng Thái Dương tiền bạc súc tích ; bị Dương Đà, Hỏa Linh, Không Kiếp phá nghiệp."
    },
    {
      "id": "VTL-TÀI BẠCH-Thiên Lương",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Lương nhập miếu thượng đẳng phú quí hãm đòa làm ăn vất vả ; cùng Thiên Đồng, Bạch Thủ sinh tài ; cùng Thiên Cô lao tâm khổ tứ mà tiền bạc chẳng có bao nhiêu hay biến đổi ; bị Dương Đà, Linh Hỏa, Không Kiếp chỉ đủ hai tay vầy lỗ miệng."
    },
    {
      "id": "VTL-TÀI BẠCH-Thiên Tướng",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Thiên Tướng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Tướng phú túc ; cùng Tử Vi tài khí hoạnh phát ; cùng Vũ Khúc, thêm Tứ Sát làm cả trăm nghề kiếm tiền ; cùng Liêm Trinh là lái buôn ; bị Dương Đà, Linh Hỏa, Không Kiếp thành bại vô thường tài không tụ."
    },
    {
      "id": "VTL-TÀI BẠCH-Phá Quân",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Có sao Phá Quân cư Tí Ngọ nhiều tiền bạc dễ kiếm ; ổ hãm đòa bất tụ ; cùng Vũ Khúc ổ Tò Hội tiền vào cửa đông ra cửa tây ; cùng Tử Vi tiền tốn hao nhưng vào nhiều ; cùng Liêm Trinh vất vả mới kiếm được ; bị Dương Đà, Linh Hỏa, Không Kiếp nghèo khổ."
    },
    {
      "id": "VTL-TÀI BẠCH-Văn Xương",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "info",
      "text": "Có sao Văn Xương giàu nếu gặp nhiều cát tinh thì tài khí vượng ; cùng Cự Môn miếu địa nhiều tiền ; bị Dương Đà, Linh Hỏa, Không Kiếp chỉ là loại hàn só, hàn nho."
    },
    {
      "id": "VTL-TÀI BẠCH-Văn Khúc",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Khúc miếu địa phú dụ, thêm sao tốt được quí nhân trợ giúp ; Tứ Sát và Không Kiếp chủ tiền tài bất tụ."
    },
    {
      "id": "VTL-TÀI BẠCH-Lộc Tồn",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "severity": "info",
      "text": "Có sao Lộc Tồn tiền bạc đến tự nhiên ít mất công lao khó nhọc ; gặp Kình Đà, Không Kiếp làm việc gì cũng khó khăn lúc đầu rồi sau mới có tiền."
    },
    {
      "id": "VTL-TÀI BẠCH-Kình Dương",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Kình Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Kình Dương ổ Thìn Tuất Sửu Mùi thường hoạnh tài ; hãm đòa phải vất vả mới kiếm được thêm Không Kiếp, Kình Đà nghèo khổ."
    },
    {
      "id": "VTL-TÀI BẠCH-Đà La",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Đà La"
        ]
      },
      "severity": "info",
      "text": "Có sao Đà La : cũng như có Kình Dương."
    },
    {
      "id": "VTL-TÀI BẠCH-Hỏa Tinh",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Hỏa Tinh độc thủ hoạnh phát cũng hoạnh phá, ổ hãm cung phải cực nhọc độ nhật nếu được cát tinh phù trợ mới kiếm được tiền."
    },
    {
      "id": "VTL-TÀI BẠCH-Linh Tinh",
      "palace": "TÀI BẠCH",
      "pages": "81/170",
      "when": {
        "anyStars": [
          "Linh Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Linh Tinh nhập miếu độc thủ hoạnh phát, hãm đòa cô hàn tàn khổ độ nhật."
    },
    {
      "id": "VTL-PHU THÊ-Tử Vi",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Tử Vi"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tử Vi hơn nhân muộn, vộ hay chồng là người tính cương nghò ; cùng sao Thiên Phủ tốt đôi ; cùng sao Thiên Đồng vộ trẻ ; cùng Phá Quân hình khắc ; cùng Dương Đà, Linh Hỏa hình khắc ; cùng Tham Lang có cát tinh phù trợ hoà thuận."
    },
    {
      "id": "VTL-PHU THÊ-Thiên Cơ",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Thiên Cơ"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Cô nên lấy vộ ít tuổi, trái lại đàn bà nên lấy chồng đứng tuổi. Bò Dương Đà, Hỏa Linh vộ chồng dễ bỏ nhau cho nên lấy vộ hay lấy chồng muộn mới tốt ; cùng Thiên Lương nên lấy người hơn tuổi ; cùng Thái Âm có vộ đẹp."
    },
    {
      "id": "VTL-PHU THÊ-Thái Dương",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Thái Dương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thái Dương miếu vượng lấy vộ muộn tốt, lấy sốm khắc nhồ vộ mà sang ; cùng Thiên Lương thêm Tả Hữu thì vộ hiền và thông minh, giỏi giang ; cùng Thái Âm được bà nội trợ tháo vát ; cùng Cự Môn thêm Dương Đà, Hỏa Linh, Không Kiếp khắc ; gặp Hao thường lấy vộ theo phí lễ thành hôn."
    },
    {
      "id": "VTL-PHU THÊ-Vũ Khúc",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Vũ Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Vũ Khúc dễ bị bội khắc nên thành hơn muộn và lấy người bằng tuổi, lấy rồi làm ăn tiền vào ; cùng Thất Sát khắc tối hai ba vộ nếu lại thêm Dương Đà, Hỏa Linh, Không Kiếp nữa càng nặng."
    },
    {
      "id": "VTL-PHU THÊ-Thiên Đồng",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Thiên Đồng"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thiên Đồng lấy vộ muộn nên chồng đứng tuổi, vộ nên thiếu ; bị Tứ Sát xung phá khắc hoặc sinh ly ; cùng Cự Môn thêm Sát Tinh khắc ; cùng Thái Âm vộ đẹp ; cùng Thiên Lương hai vộ chồng cùng đẹp tốt."
    },
    {
      "id": "VTL-PHU THÊ-Liêm Trinh",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Liêm Trinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Liêm Trinh ba lần lấy vộ ; cùng Tham Lang càng khắc thê ; cùng Thất Sát cũng hình thê ; Dương Đà, Linh Hỏa dễ bỏ nhau ; cùng Thiên Phủ có thể trăm năm đầu bạc."
    },
    {
      "id": "VTL-PHU THÊ-Thái Âm",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Thái Âm"
        ]
      },
      "severity": "info",
      "text": "Có sao Thái Âm nhập miếu vộ chồng đều đẹp thêm Xương Khúc càng đẹp không sợ Dương Đà, Linh Hỏa, Không Kiếp ; cùng Thiên Cô nội trợ giỏi."
    },
    {
      "id": "VTL-PHU THÊ-Tham Lang",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Tham Lang"
        ]
      },
      "severity": "hung",
      "text": "Có sao Tham Lang vộ chồng đều thường không đẹp ba bốn lần làm chú rể, nhập miếu nên lấy muộn ; cùng Liêm Trinh hình khắc cùng Dương Đà, Linh Hỏa chủ chia lìa ; cùng Tử Vi nên lấy vộ lấy chồng hơn tuổi."
    },
    {
      "id": "VTL-PHU THÊ-Cự Môn",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Cự Môn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Cự Môn nên lấy người nhiều tuổi ; cùng Thái Dương mà không bị Tứ Sát xung phá giai lão ; cùng Thiên Cô vộ có nhan sắc ; cùng Thiên Đồng vộ thông minh, lanh lội ; cùng Dương Đà, Linh Hỏa, Không Kiếp phải qua nhiều đời vộ. Sách có câu : Cự Môn cư thê đa bất mãn hòai."
    },
    {
      "id": "VTL-PHU THÊ-Thiên Lương",
      "palace": "PHU THÊ",
      "pages": "82/170",
      "when": {
        "anyStars": [
          "Thiên Lương"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Lương thê nghi đại (?) nhan sắc ; cùng Thiên Đồng vộ chồng hòa thuận ; cùng Thiên Cô đẹp mà hiền ; gặp Dương Đà, Linh Hỏa, Không Kiếp lục đục. [[PAGE:83]] TỬ VI ĐẨU SỐ TÒAN THƯ – Vũ Tài Lục 83"
    },
    {
      "id": "VTL-PHU THÊ-Thất Sát",
      "palace": "PHU THÊ",
      "pages": "83/170",
      "when": {
        "anyStars": [
          "Thất Sát"
        ]
      },
      "severity": "hung",
      "text": "Có sao Thất Sát khắc sốm ; cùng Vũ Khúc cũng khắc ; cùng Liêm Trinh chia lìa, thêm Dương Đà, Linh Hỏa khắc ba đời vộ."
    },
    {
      "id": "VTL-PHU THÊ-Phá Quân",
      "palace": "PHU THÊ",
      "pages": "83/170",
      "when": {
        "anyStars": [
          "Phá Quân"
        ]
      },
      "severity": "hung",
      "text": "Có sao Phá Quân nam khắc thê, nữ khắc phu, lấy nữa cũng ly dò ; cùng Vũ Khúc càng khắc ; cùng Tử Vi phải lấy vộ nhiều tuổi hơn mình."
    },
    {
      "id": "VTL-PHU THÊ-Văn Xương",
      "palace": "PHU THÊ",
      "pages": "83/170",
      "when": {
        "anyStars": [
          "Văn Xương"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Xương vộ ít tuổi thông minh ; cùng Thiên Cô, Thái Âm vộ đẹp ; rôi vào hãm đòa gặp Dương Đà, Linh Hỏa tối kò, vộ lăng loàn, đàng điếm."
    },
    {
      "id": "VTL-PHU THÊ-Văn Khúc",
      "palace": "PHU THÊ",
      "pages": "83/170",
      "when": {
        "anyStars": [
          "Văn Khúc"
        ]
      },
      "severity": "hung",
      "text": "Có sao Văn Khúc lại thêm Văn Xương đa thê còn lắm thiếp ; gặp Dương Đà, Linh Hỏa hình khắc, hội Thiên Âm miếu địa rất hay."
    },
    {
      "id": "VTL-PHU THÊ-Lộc Tồn",
      "palace": "PHU THÊ",
      "pages": "83/170",
      "when": {
        "anyStars": [
          "Lộc Tồn"
        ]
      },
      "severity": "hung",
      "text": "Có sao Lộc Tồn nên lấy vộ ít tuổi và lấy vộ muộn ; nếu bị Dương Đà, Linh Hỏa hay Triệt Lộ, Không Vong cô độc."
    },
    {
      "id": "VTL-PHU THÊ-Tả Phù",
      "palace": "PHU THÊ",
      "pages": "83/170",
      "when": {
        "anyStars": [
          "Tả Phù"
        ]
      },
      "severity": "info",
      "text": "Có sao Tả Phụ, Hữu Bật vộ chồng giai lão ; cùng Tham Lang, Liêm Trinh hay Dương Đà, Linh Hỏa thường lấy vộ dữ. (Theo tiền nhân ta thì Thê cung có Tả Phụ, Hữu Bật là người lắm vộ trong khi Tử Vi đẩu số toàn thư lại nói Xương Khúc đi cặp ổ Thê cung mới vậy)."
    },
    {
      "id": "VTL-PHU THÊ-Hỏa Tinh",
      "palace": "PHU THÊ",
      "pages": "83/170",
      "when": {
        "anyStars": [
          "Hỏa Tinh"
        ]
      },
      "severity": "hung",
      "text": "Có sao Hỏa Tinh nhập miếu thêm sao tốt phù trợ thì vộ chồng hòa thuận, ổ hãm đòa hình khắc."
    },
    {
      "id": "VTL-PHU THÊ-Thiên Khôi",
      "palace": "PHU THÊ",
      "pages": "83/170",
      "when": {
        "anyStars": [
          "Thiên Khôi"
        ]
      },
      "severity": "info",
      "text": "Có sao Thiên Khôi, Thiên Việt vộ chồng đều đẹp."
    }
  ],
  "PHU_NOM_REF": [
    {
      "id": "VTL-MỆNH-PHU-01",
      "palace": "MỆNH",
      "pages": "64/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Lần lượt kể ảnh hưởng của từng sao chính cùng sự kết hộp các sao khác đối với cung"
    },
    {
      "id": "VTL-MỆNH-PHU-02",
      "palace": "MỆNH",
      "pages": "64/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Mệnh Thân tương ngộ phúc tài hưng"
    },
    {
      "id": "VTL-MỆNH-PHU-03",
      "palace": "MỆNH",
      "pages": "64/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Nhược phùng Tướng Tá cung trung hội"
    },
    {
      "id": "VTL-MỆNH-PHU-04",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Nhò Sát phùng chi thọ bất trường"
    },
    {
      "id": "VTL-MỆNH-PHU-05",
      "palace": "MỆNH",
      "pages": "?/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Dương Đà Hỏa Linh lai tương hội"
    },
    {
      "id": "VTL-MỆNH-PHU-06",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Tử Vi Thìn Tuất ngộ Phá Quân"
    },
    {
      "id": "VTL-MỆNH-PHU-07",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Nhược phùng Tham Lang tại Mão Dậu"
    },
    {
      "id": "VTL-MỆNH-PHU-08",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Hỏa Linh Dương Đà lai tương hội"
    },
    {
      "id": "VTL-MỆNH-PHU-09",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Thất Sát đồng cung đa bất quí"
    },
    {
      "id": "VTL-MỆNH-PHU-10",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Sao Tử Vi đệ nhất tinh trên bầu trồi. Cung mệnh có Tử Vi, Phúc Lộc tiền tài hưng vượng."
    },
    {
      "id": "VTL-MỆNH-PHU-11",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Nếu thêm Tướng Tá hội tụ tất phú quí song toàn và tăm tiếng lẫy lừng. Tử Vi thủ Mệnh rất tốt"
    },
    {
      "id": "VTL-MỆNH-PHU-12",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "chùa. Tử Vi đóng cung Thìn, Tuất hội cùng Phá Quân có thể giàu mà chẳng sang loại hư danh nếu"
    },
    {
      "id": "VTL-MỆNH-PHU-13",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "không muốn nói là tăm tiếng xấu. Tử Vi gặp Tham Lang tại cung Mão, Dậu là người ưa làm tôi"
    },
    {
      "id": "VTL-MỆNH-PHU-14",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Quan Viên đắc ngộ Khoa Quyền Lộc"
    },
    {
      "id": "VTL-MỆNH-PHU-15",
      "palace": "MỆNH",
      "pages": "?/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Thiên Cô Hóa Kỵ lạc nhân cung"
    },
    {
      "id": "VTL-MỆNH-PHU-16",
      "palace": "MỆNH",
      "pages": "?/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "cao diện kiến đế vương. Thiên Cô ngộ Hóa Kỵ lại ổ nhàn cung (tức cung Tò) dù có chức vò tiền tài"
    },
    {
      "id": "VTL-MỆNH-PHU-17",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Mệnh lý Dương phùng phúc thọ nùng"
    },
    {
      "id": "VTL-MỆNH-PHU-18",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Cánh kiêm Quyền Lộc lưỡng tương phùng"
    },
    {
      "id": "VTL-MỆNH-PHU-19",
      "palace": "MỆNH",
      "pages": "65/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Nhật Nguyệt Sửu Mùi mệnh trung phùng"
    },
    {
      "id": "VTL-MỆNH-PHU-20",
      "palace": "MỆNH",
      "pages": "66/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Nhược phùng Tấu sát nhất sinh cùng"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-01",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Phú nôm cho Tử Tức cung như sau :"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-02",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Tử Cung ngộ Kiếp Không gia"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-03",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Khốc Hư đồng ngộ Dưỡng tinh"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-04",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Thiên Hình Sát Hổ Tử cung"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-05",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Tử Cung xung chiếu Sát Đà Kiếp Không."
    },
    {
      "id": "VTL-TỬ TỨC-PHU-06",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Tử Cung Không Kiếp trùng giao"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-07",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Bệnh phùng băng huyết thay bào phù hoa."
    },
    {
      "id": "VTL-TỬ TỨC-PHU-08",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Qui tinh hội họp cung Thân Dậu"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-09",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Giáp chiếu Nhật Nguyệt có lần sinh đôi."
    },
    {
      "id": "VTL-TỬ TỨC-PHU-10",
      "palace": "TỬ TỨC",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Đế vương ngộ Thai Khôi cùng Tướng"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-11",
      "palace": "TỬ TỨC",
      "pages": "?/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Bổi sao Đà Kỵ làm hàng Tử cung."
    },
    {
      "id": "VTL-TỬ TỨC-PHU-12",
      "palace": "TỬ TỨC",
      "pages": "93/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Khúc Xương chiếu giáp thập hầu tặng phong."
    },
    {
      "id": "VTL-TỬ TỨC-PHU-13",
      "palace": "TỬ TỨC",
      "pages": "?/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Hæ Thần hội với Phúc Tinh"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-14",
      "palace": "TỬ TỨC",
      "pages": "93/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Tử cung Thai, Tướng Phục Binh"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-15",
      "palace": "TỬ TỨC",
      "pages": "93/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Thai cùng Tả Hữu hội trung"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-16",
      "palace": "TỬ TỨC",
      "pages": "93/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Khốc Hư ngộ Dưỡng không đành"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-17",
      "palace": "TỬ TỨC",
      "pages": "93/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Cung Tử mà có Khúc Xương"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-18",
      "palace": "TỬ TỨC",
      "pages": "93/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Đẩu Quân cung Tử hiếm con"
    },
    {
      "id": "VTL-TỬ TỨC-PHU-19",
      "palace": "TỬ TỨC",
      "pages": "93/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Cát tinh giao hội may còn ước mong."
    },
    {
      "id": "VTL-TỬ TỨC-PHU-20",
      "palace": "TỬ TỨC",
      "pages": "93/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Dương Đà ngộ Tuyệt phùng xung"
    },
    {
      "id": "VTL-HUYNH ĐỆ-PHU-01",
      "palace": "HUYNH ĐỆ",
      "pages": "91/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Phú nôm cho Huynh Đệ cung như sau :"
    },
    {
      "id": "VTL-HUYNH ĐỆ-PHU-02",
      "palace": "HUYNH ĐỆ",
      "pages": "91/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Cung Huynh Đệ Triệt Tuần làm thủ"
    },
    {
      "id": "VTL-HUYNH ĐỆ-PHU-03",
      "palace": "HUYNH ĐỆ",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Phá phùng Hình kò Huynh hương"
    },
    {
      "id": "VTL-HUYNH ĐỆ-PHU-04",
      "palace": "HUYNH ĐỆ",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Tướng Quân Lộc Mã đồng cung"
    },
    {
      "id": "VTL-HUYNH ĐỆ-PHU-05",
      "palace": "HUYNH ĐỆ",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Tang Môn ngộ Mã đinh ninh"
    },
    {
      "id": "VTL-HUYNH ĐỆ-PHU-06",
      "palace": "HUYNH ĐỆ",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Đào Hoa, Thai, Hæ trong cung"
    },
    {
      "id": "VTL-HUYNH ĐỆ-PHU-07",
      "palace": "HUYNH ĐỆ",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Bản cung đối chiếu tinh tường"
    },
    {
      "id": "VTL-HUYNH ĐỆ-PHU-08",
      "palace": "HUYNH ĐỆ",
      "pages": "92/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": "Bào cung Tử Phủ ổ Thìn"
    }
  ],
  "HOA_GIAI": {
    "available": false,
    "text": ""
  }
};

})();
