/* =========================================================
   11 CUNG NGOÀI MỆNH — FULL (parity Mệnh)
   VTL Thập nhị cung + QNB phú then
========================================================= */

(() => {
  "use strict";

  window.CungVtlSynthRules = {
  "SOURCE": {
    "book": "Vũ Tài Lục + Quách Ngọc Bội (Toàn Thư)",
    "files": [
      "tu-vi-dau-so-toan-thu-1772701327.pdf",
      "Tu Vi Dau So Toan Thu  - Quach Ngoc Boi.pdf"
    ],
    "section": "11 cung ngoài Mệnh — parity lớp then với Mệnh",
    "note": "Viết lại theo ý sách. Đủ TPTC/Tuần-Triệt/Tràng Sinh/đắc-hãm/giáp/VCD/Thân + sao VTL + QNB then. Không gồm vận hạn."
  },
  "BY_PALACE": {
    "THIÊN DI": {
      "note": "THIÊN DI — xuất ngoại, giao tế và môi trường ngoài nhà. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "TD-BASE-01",
          "pages": "78/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận THIÊN DI: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ xuất ngoại, giao tế và môi trường ngoài nhà."
        },
        {
          "id": "TD-TPTC-01",
          "pages": "78/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở THIÊN DI; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "TD-TPTC-02",
          "pages": "78/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng THIÊN DI: cục liên quan xuất ngoại, giao tế và môi trường ngoài nhà được nâng rõ."
        },
        {
          "id": "TD-TPTC-03",
          "pages": "78/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về THIÊN DI (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên xuất ngoại, giao tế và môi trường ngoài nhà."
        },
        {
          "id": "TD-DH-01",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ THIÊN DI miếu/vượng: lực thuận mở cho xuất ngoại, giao tế và môi trường ngoài nhà; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TD-DH-02",
          "pages": "78/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ THIÊN DI hãm/bình: mặt khó lộ trước trên xuất ngoại, giao tế và môi trường ngoài nhà; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "TD-VOID-01",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "THIÊN DI đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "TD-VOID-02",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "THIÊN DI tọa Không Vong mà thiếu cát tụ: xuất ngoại, giao tế và môi trường ngoài nhà dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "TD-VOID-TUAN",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "THIÊN DI đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về xuất ngoại, giao tế và môi trường ngoài nhà."
        },
        {
          "id": "TD-VOID-TRIET",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "THIÊN DI đúng cung Triệt Lộ Không Vong: đường liên quan xuất ngoại, giao tế và môi trường ngoài nhà dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "TD-VTS-01",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "THIÊN DI an Tràng Sinh/Đế Vượng: khí cường trên xuất ngoại, giao tế và môi trường ngoài nhà nếu không lạc Không Vong."
        },
        {
          "id": "TD-VTS-02",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "THIÊN DI an Quan Đới/Lâm Quan: khí trưởng thành — cửa xuất ngoại, giao tế và môi trường ngoài nhà dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "TD-VTS-03",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "THIÊN DI an Mộc Dục/Suy: gần bại địa — xuất ngoại, giao tế và môi trường ngoài nhà dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "TD-VTS-04",
          "pages": "78/170",
          "source": "VTL",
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
          "text": "THIÊN DI an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên xuất ngoại, giao tế và môi trường ngoài nhà nếu thiếu cát miếu."
        },
        {
          "id": "TD-VTS-05",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "THIÊN DI an Thai/Dưỡng: khí đầu thai còn non trên xuất ngoại, giao tế và môi trường ngoài nhà; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "TD-GIAP-01",
          "pages": "78/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp THIÊN DI: quý cách — hai bên kẹp nâng xuất ngoại, giao tế và môi trường ngoài nhà."
        },
        {
          "id": "TD-GIAP-02",
          "pages": "78/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp THIÊN DI: kỳ cách — danh/đà nâng liên quan xuất ngoại, giao tế và môi trường ngoài nhà."
        },
        {
          "id": "TD-GIAP-03",
          "pages": "78/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp THIÊN DI: văn khí/tên tuổi được nâng trên khung xuất ngoại, giao tế và môi trường ngoài nhà."
        },
        {
          "id": "TD-GIAP-04",
          "pages": "78/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp THIÊN DI: quý/phú then cho xuất ngoại, giao tế và môi trường ngoài nhà nếu không bị sát phá kèm."
        },
        {
          "id": "TD-GIAP-05",
          "pages": "78/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp THIÊN DI: quý cách — khí đế phủ kẹp ngoài ô THIÊN DI."
        },
        {
          "id": "TD-GIAP-06",
          "pages": "78/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp THIÊN DI: bại cục — cô độc/hao tổn đụng xuất ngoại, giao tế và môi trường ngoài nhà."
        },
        {
          "id": "TD-GIAP-07",
          "pages": "78/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp THIÊN DI: bại cục — lửa kẹp ngoài, xuất ngoại, giao tế và môi trường ngoài nhà dễ đứt đoạn."
        },
        {
          "id": "TD-GIAP-08",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà THIÊN DI có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "TD-VCD-01",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "THIÊN DI vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "TD-VCD-02",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "THIÊN DI vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên xuất ngoại, giao tế và môi trường ngoài nhà."
        },
        {
          "id": "TD-THAN-01",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại THIÊN DI: dụng gắn vào xuất ngoại, giao tế và môi trường ngoài nhà — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "TD-THAN-02",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại THIÊN DI mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên xuất ngoại, giao tế và môi trường ngoài nhà bị nhân rõ"
        },
        {
          "id": "TD-GD-BASE-M",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận THIÊN DI: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ xuất ngoại, giao tế và môi trường ngoài nhà — không đọc giống nữ."
        },
        {
          "id": "TD-GD-BASE-F",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận THIÊN DI: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ xuất ngoại, giao tế và môi trường ngoài nhà — không đọc giống nam."
        },
        {
          "id": "TD-ST-01",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tử Vi thủ THIÊN DI: Tả Hữu xuất ngoại được quý nhân phù trợ phát phúc, cùng Thiên Phủ xuất nhập thông đạt, cùng Thiên Tướng tại ngoại xuất tài, cùng Phá Quân thân với quý nhân, bị Dương Đà, Hỏa Linh, Không Kiếp ra ngoài bất an."
        },
        {
          "id": "TD-ST-01S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tử Vi"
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
          "text": "Tử Vi ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-02",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Cơ thủ THIÊN DI: xuất ngoại gặp quý nhân, ở nhà hay mang tiếng thị phi. Cùng Cự Môn cần phải hoạt động mới hay; Cùng Thiên Lương xuất ngoại xứng ý ; Cùng Thái Âm gặp sự hoang mang thường có ; Bị Dương Đà, Linh Hỏa xuất ngoại phải đối đầu với nhiều bất trắc."
        },
        {
          "id": "TD-ST-02S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Cơ"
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
          "text": "Thiên Cơ ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-03",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Dương thủ THIÊN DI: nên xuất ngoại mới phát phúc, là người không thể tĩnh thủ ; Cùng Thái Âm xuất ngoại lúc cấp bách chuyển thành hay ; Cùng Cự Môn lao tâm; Bị Dương Đà Hỏa Linh, Không Kiếp tại ngoại thân tâm bất thanh nhàn."
        },
        {
          "id": "TD-ST-03S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Dương"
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
          "text": "Thái Dương ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-04",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc thủ THIÊN DI: đối phó với bên ngoài cần tĩnh thủ đừng lật đật lúc cấp bách ; Cùng Tham Lang thường là tay kinh doanh lớn ; cùng Thất Sát, Phá Quân là người ưa hoạt động, táo cấp ; bị Dương Đà, Linh Hỏa dễ mang tiếng thị phi ."
        },
        {
          "id": "TD-ST-04S",
          "pages": "78/170",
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
                "Địa Kiếp",
                "Hóa Kỵ"
              ]
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-05",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Đồng thủ THIÊN DI: xuất ngoại có quý nhân phù trợ ; Cùng Cự Môn lao tâm khổ trí ; Cùng (đồng cung) Thái Âm tàn khổ ; Cùng Thiên Lương dễ thân với quý nhân ; bị Dương Đà, Linh Hỏa, Kiếp Không tại ngoại bất toại chí."
        },
        {
          "id": "TD-ST-05S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Đồng"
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
          "text": "Thiên Đồng ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-06",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Liêm Trinh thủ THIÊN DI: xuất ngoại thông đạt cận quý không nên do đó trong nhà ; Cùng Tham Lang cần thả câu lúc nước đục ; cùng Thất Sát ra ngoài làm ăn ra tiền ; Cùng Thiên Tướng nên luôn luôn hoạt động ; bị Dương Đà, Linh Hỏa, Kiếp Không xung sát có thể chết đường."
        },
        {
          "id": "TD-ST-06S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Liêm Trinh"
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
          "text": "Liêm Trinh ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-07",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Phủ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Phủ thủ THIÊN DI: xuất ngoại có quý nhân phù trợ ; cùng Tử Vi phát phúc ; Cùng Liêm Trinh, Vũ Khúc giữa khi thiên hạ hoang mang thì mình hoạt động dễ phát tài, thường là tay cự thương."
        },
        {
          "id": "TD-ST-08",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Âm thủ THIÊN DI: nhập miếu xuất ngoại gặp quý nhân, hoạnh phát tài sản, hãm địa chiếu thị phi; Cùng Thái Dương rất tốt ; Cùng Thiên Đồng miếu vượng địa xuất ngoại tay trắng làm nên cơ đồ."
        },
        {
          "id": "TD-ST-08HM",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thái Âm thủ THIÊN DI hãm địa: hãm địa chiếu thị phi — trên xuất ngoại, giao tế và môi trường ngoài nhà không kết phúc từ tên sao suông."
        },
        {
          "id": "TD-ST-08MV",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Âm thủ THIÊN DI miếu/vượng: lực thuận mở trên xuất ngoại, giao tế và môi trường ngoài nhà; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TD-ST-09",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tham Lang thủ THIÊN DI: độc thủ tại ngoại lao bác nhưng hay gặp dịp hoạnh tài mới liều lĩnh; Cùng Liêm Trinh thêm Tứ Sát tại ngoại tân khổ ; Cùng Vũ Khúc là tay doanh thương ; có Dương Đà, Linh Hỏa Không Kiếp hao sát thường bị họa chiến chinh."
        },
        {
          "id": "TD-ST-09S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tham Lang"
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
          "text": "Tham Lang ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-10",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cự Môn thủ THIÊN DI: ra ngoài lao tâm bất an, luôn luôn gặp chuyện thị phi, thêm Không Kiếp, Dương Đà, Hỏa Linh càng xấu nữa."
        },
        {
          "id": "TD-ST-10S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Cự Môn"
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
          "text": "Cự Môn ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-11",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Tướng thủ THIÊN DI: xuất ngoại có người đề bạt, nâng đỗ ; Cùng Tử Vi càng tốt, cùng Vũ Khúc tại ngoại phát tài ; Cùng Liêm Trinh thêm Dương Đà, Linh Hỏa chiếu thị phi."
        },
        {
          "id": "TD-ST-11S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Tướng"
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
          "text": "Thiên Tướng ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-12",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Lương thủ THIÊN DI: xuất ngoại cận quý ; Cùng Thiên Đồng phúc hậu ; Cùng Thiên Cơ thường ra đời bằng khả năng nghệ thuật."
        },
        {
          "id": "TD-ST-13",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thất Sát thủ THIÊN DI: sống ở bên ngoài nhiều hơn sống trong nhà ; Cùng Vũ Khúc nên hoạt động mới hay ; Cùng Liêm Trinh tại ngoại sinh tài cùng Tử Vi ra ngoài được toại chí ; Có Dương Đà, Linh Hỏa, Không Kiếp lênh đênh góc bể chân trồi."
        },
        {
          "id": "TD-ST-13S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thất Sát"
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
          "text": "Thất Sát ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-14",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ THIÊN DI: xuất ngoại lao bác, dù nhập miếu tại ngoại cuộc sống cũng bấp bênh nay khá mai tàn; Bị Dương Đà, Linh Hỏa xung bôn tẩu ; Được Xương Khúc, Vũ Khúc là người rất tháo vát."
        },
        {
          "id": "TD-ST-14S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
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
          "text": "Phá Quân ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-14MV",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Phá Quân thủ THIÊN DI miếu/vượng: lực thuận mở trên xuất ngoại, giao tế và môi trường ngoài nhà; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TD-ST-15",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Văn Xương thủ THIÊN DI: xuất ngoại ngộ quý phát đạt, kỵ Dương Đà, Hỏa Linh, Không Kiếp. [[PAGE:78]]"
        },
        {
          "id": "TD-ST-15S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Xương"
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
          "text": "Văn Xương ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-16",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Khúc thủ THIÊN DI: ngoại tận quý, thêm cát tinh phù trợ đắc tài, bị Dương Đà, Linh Hỏa ít toại chí."
        },
        {
          "id": "TD-ST-16S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Khúc"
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
          "text": "Văn Khúc ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-17",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tả Phù thủ THIÊN DI: Tả Phụ cần hoạt động luôn mới dễ gặp quý nhân phù trì ; Gặp Dương Đà, Linh Hỏa dễ tai tiếng thị phi."
        },
        {
          "id": "TD-ST-17S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tả Phù"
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
          "text": "Tả Phù ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-18",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hữu Bật thủ THIÊN DI: xuất ngoại ngộ quý nhân phát đạt, không nên tĩnh thủ ; Gặp Dương Đà, Linh Hỏa ra ngoài thường tranh cạnh xung đột với người."
        },
        {
          "id": "TD-ST-18S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Hữu Bật"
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
          "text": "Hữu Bật ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-19",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Lộc Tồn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Lộc Tồn thủ THIÊN DI: xuất ngoại y lộc toại tâm, gặp Dương Đà, Linh Hỏa không Kiếp thường bị thua thiệt."
        },
        {
          "id": "TD-ST-19S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Lộc Tồn"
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
          "text": "Lộc Tồn ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-20",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình Dương thủ THIÊN DI: nhập miếu ra ngoài áo mũ bổng lộc, phát tài bằng sự quấy đảo ; Ở hãm địa chỉ là loại tay sai dao búa."
        },
        {
          "id": "TD-ST-20S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Kình Dương"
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
          "text": "Kình Dương ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-20HM",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Kình Dương thủ THIÊN DI hãm địa: Ở hãm địa chỉ là loại tay sai dao búa — trên xuất ngoại, giao tế và môi trường ngoài nhà không kết phúc từ tên sao suông."
        },
        {
          "id": "TD-ST-20MV",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Kình Dương thủ THIÊN DI miếu/vượng: lực thuận mở trên xuất ngoại, giao tế và môi trường ngoài nhà; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TD-ST-21",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Đà La thủ THIÊN DI: thêm cát tinh tại ngoại ngộ quý đắc tài hãm địa lại bị Kiếp Không, Linh Hỏa, Kình Dương sẽ dính vào nhiều chuyện thị phi, cư nhân hạ."
        },
        {
          "id": "TD-ST-21S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Đà La"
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
          "text": "Đà La ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-21HM",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Đà La thủ THIÊN DI hãm địa: hãm địa lại bị Kiếp Không, Linh Hỏa, Kình Dương sẽ dính vào nhiều chuyện thị phi, cư nhân hạ — trên xuất ngoại, giao tế và môi trường ngoài nhà không kết phúc từ tên sao suông."
        },
        {
          "id": "TD-ST-22",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hỏa Tinh thủ THIÊN DI: độc thủ xuất ngoại bất an, được cát tinh phù trì hay hoạnh tài ; Bị Dương Đà, Linh Hỏa Không Kiếp bất toại chí."
        },
        {
          "id": "TD-ST-22S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Hỏa Tinh"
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
          "text": "Hỏa Tinh ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-ST-23",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Linh Tinh thủ THIÊN DI: được cát tinh trợ lực xuất ngoại tốt, bị Dương Đà, Hỏa Tinh ,Không Kiếp xấu."
        },
        {
          "id": "TD-ST-23S",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Linh Tinh"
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
          "text": "Linh Tinh ở THIÊN DI mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên xuất ngoại, giao tế và môi trường ngoài nhà — giữ đúng mức sách, "
        },
        {
          "id": "TD-PHU-01",
          "pages": "78/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm THIÊN DI: Thiên Di ấy mã binh ngồi / Đánh đông dẹp bắc pha phôi cõi ngoài"
        },
        {
          "id": "TD-PHU-02",
          "pages": "78/170",
          "source": "VTL",
          "when": {"anyStars":["Thiên Mã"],"requireHam":true},
          "requireHam": true,
          "severity": "hung",
          "text": "Phú nôm THIÊN DI: Long đong đông tẩu tây trì / Chẳng qua thiên mã Thiên Di hãm nhân"
        },
        {
          "id": "TD-PHU-03",
          "pages": "78/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm THIÊN DI: Thiên Di Nhật Nguyệt giáp đôi / Nhất sinh xuất ngoại nhiều nôi thế thần."
        },
        {
          "id": "TD-PHU-04",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm THIÊN DI: Thiên Di, Hóa Kỵ ra ngoài / Kẽ thù người oán chẳng ai gần mình."
        },
        {
          "id": "TD-PHU-05",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Địa Kiếp"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm THIÊN DI: Thiên Di Địa Kiếp cô Liêm / Hồ qui phách lạc cánh tiên lánh phàm."
        },
        {
          "id": "TD-PHU-06",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Địa Kiếp",
              "Địa Không",
              "Hồng Loan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm THIÊN DI: Quan cung Hổ ngộ Hồng Đào / Thiên Di tối kỵ Kiếp Không lâm vào."
        },
        {
          "id": "TD-PHU-07",
          "pages": "78/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm THIÊN DI: Thiên Di Hoa cái Hổ Thần / Thiên Di Phụ bật quý nhân yêu vi."
        },
        {
          "id": "TD-PHU-08",
          "pages": "78/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm THIÊN DI: Chôi bồi du thủy du san / Thiên Di ngộ Mã gặp chằng Đà La."
        },
        {
          "id": "TD-GD-01",
          "pages": "274/463",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh: Thiên Di thuộc Tài–Quan–Di — xuất ngoại/giao tế then cho cục đời."
        },
        {
          "id": "TD-GD-02",
          "pages": "274/463",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận Thiên Di: vẫn xem xuất ngoại, nhưng cường cung then vẫn là Phu–Phúc–Tử."
        },
        {
          "id": "TD-QNB-01",
          "pages": "4/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Âm tại Thiên Di: QNB cho cự thương cao cổ — cửa buôn bán lớn nếu không bị sát phá."
        },
        {
          "id": "TD-QNB-02",
          "pages": "4/463",
          "source": "QNB",
          "when": {
            "requireAllGroups": [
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
          "text": "Hung tinh hội vào Thiên Di: hình thương, dễ phạt/thương, có cửa phá tán tổ nghiệp khi xuất ngoại."
        },
        {
          "id": "TD-QNB-03",
          "pages": "17/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Vũ Khúc cư Thiên Di: QNB cũng nghiêng tay thương lớn — tài khí ngoài nhà mở."
        },
        {
          "id": "TD-QNB-04",
          "pages": "17/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thiên Hình"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hình Sát hội Thiên Di: dễ kết duyên/đi xa, ly hương viễn phối."
        },
        {
          "id": "TD-QNB-05",
          "pages": "26/463",
          "source": "QNB",
          "when": {"anyStarsTptc":["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Di gặp nhiều cách xấu: khó giữ tổ nghiệp — xuất tổ ly gia, lìa quê dễ xảy."
        },
        {
          "id": "TD-QNB-06",
          "pages": "39/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hình–Kỵ–Sát ở Thiên Di (và Tật Ách): chung thân tàn tật/cô độc, thọ dễ ngắn."
        },
        {
          "id": "TD-QNB-07",
          "pages": "55/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thiên Riêu"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Riêu (Diêu) đụng Thiên Di/Thân Mệnh: khí dâm đãng, hạn gặp dễ kết duyên không theo lễ."
        },
        {
          "id": "TD-QNB-08",
          "pages": "173/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Lương gia cát tọa Thiên Di: thần thương cao cổ — buôn bán lớn."
        },
        {
          "id": "TD-QNB-09",
          "pages": "187/463",
          "source": "QNB",
          "when": {
            "requireAllGroups": [
              [
                "Liêm Trinh"
              ],
              [
                "Thất Sát",
                "Phá Quân"
              ]
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Liêm hội Sát/Phá ở Thiên Di: có cửa chết ngoài đường"
        },
        {
          "id": "TD-QNB-10",
          "pages": "232/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Lộc Tồn"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Lộc Tồn đối hướng/thủ Thiên Di tam hợp gặp lợi lộc: tay trắng dễ mở cơ đồ nếu không sát."
        }
      ]
    },
    "QUAN LỘC": {
      "note": "QUAN LỘC — công danh, chức vị, đường sự nghiệp. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "QL-BASE-01",
          "pages": "79/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận QUAN LỘC: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ công danh, chức vị, đường sự nghiệp."
        },
        {
          "id": "QL-TPTC-01",
          "pages": "79/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở QUAN LỘC; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "QL-TPTC-02",
          "pages": "79/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng QUAN LỘC: cục liên quan công danh, chức vị, đường sự nghiệp được nâng rõ."
        },
        {
          "id": "QL-TPTC-03",
          "pages": "79/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về QUAN LỘC (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên công danh, chức vị, đường sự nghiệp."
        },
        {
          "id": "QL-DH-01",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ QUAN LỘC miếu/vượng: lực thuận mở cho công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-DH-02",
          "pages": "79/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ QUAN LỘC hãm/bình: mặt khó lộ trước trên công danh, chức vị, đường sự nghiệp; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-VOID-01",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "QUAN LỘC đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "QL-VOID-02",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "QUAN LỘC tọa Không Vong mà thiếu cát tụ: công danh, chức vị, đường sự nghiệp dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "QL-VOID-TUAN",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "QUAN LỘC đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về công danh, chức vị, đường sự nghiệp."
        },
        {
          "id": "QL-VOID-TRIET",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "QUAN LỘC đúng cung Triệt Lộ Không Vong: đường liên quan công danh, chức vị, đường sự nghiệp dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "QL-VTS-01",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "QUAN LỘC an Tràng Sinh/Đế Vượng: khí cường trên công danh, chức vị, đường sự nghiệp nếu không lạc Không Vong."
        },
        {
          "id": "QL-VTS-02",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "QUAN LỘC an Quan Đới/Lâm Quan: khí trưởng thành — cửa công danh, chức vị, đường sự nghiệp dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "QL-VTS-03",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "QUAN LỘC an Mộc Dục/Suy: gần bại địa — công danh, chức vị, đường sự nghiệp dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "QL-VTS-04",
          "pages": "79/170",
          "source": "VTL",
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
          "text": "QUAN LỘC an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên công danh, chức vị, đường sự nghiệp nếu thiếu cát miếu."
        },
        {
          "id": "QL-VTS-05",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "QUAN LỘC an Thai/Dưỡng: khí đầu thai còn non trên công danh, chức vị, đường sự nghiệp; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "QL-GIAP-01",
          "pages": "79/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp QUAN LỘC: quý cách — hai bên kẹp nâng công danh, chức vị, đường sự nghiệp."
        },
        {
          "id": "QL-GIAP-02",
          "pages": "79/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp QUAN LỘC: kỳ cách — danh/đà nâng liên quan công danh, chức vị, đường sự nghiệp."
        },
        {
          "id": "QL-GIAP-03",
          "pages": "79/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp QUAN LỘC: văn khí/tên tuổi được nâng trên khung công danh, chức vị, đường sự nghiệp."
        },
        {
          "id": "QL-GIAP-04",
          "pages": "79/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp QUAN LỘC: quý/phú then cho công danh, chức vị, đường sự nghiệp nếu không bị sát phá kèm."
        },
        {
          "id": "QL-GIAP-05",
          "pages": "79/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp QUAN LỘC: quý cách — khí đế phủ kẹp ngoài ô QUAN LỘC."
        },
        {
          "id": "QL-GIAP-06",
          "pages": "79/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp QUAN LỘC: bại cục — cô độc/hao tổn đụng công danh, chức vị, đường sự nghiệp."
        },
        {
          "id": "QL-GIAP-07",
          "pages": "79/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp QUAN LỘC: bại cục — lửa kẹp ngoài, công danh, chức vị, đường sự nghiệp dễ đứt đoạn."
        },
        {
          "id": "QL-GIAP-08",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà QUAN LỘC có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "QL-VCD-01",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "QUAN LỘC vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "QL-VCD-02",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "QUAN LỘC vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên công danh, chức vị, đường sự nghiệp."
        },
        {
          "id": "QL-THAN-01",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại QUAN LỘC: dụng gắn vào công danh, chức vị, đường sự nghiệp — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "QL-THAN-02",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại QUAN LỘC mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên công danh, chức vị, đường sự nghiệp bị nhân rõ"
        },
        {
          "id": "QL-GD-BASE-M",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận QUAN LỘC: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ công danh, chức vị, đường sự nghiệp — không đọc giống nữ."
        },
        {
          "id": "QL-GD-BASE-F",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận QUAN LỘC: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ công danh, chức vị, đường sự nghiệp — không đọc giống nam."
        },
        {
          "id": "QL-ST-01",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tử Vi thủ QUAN LỘC: miếu vượng địa hội Xương Khúc, Tả Hữu, Khôi Việt chức vò đến phong hầu bá; bị Dương Đà, Linh Hỏa tầm thường ; cùng Thiên Phủ quyền quý danh lội lưỡng toàn, thêm Thiên Tướng nội ngoại quyền quý ; cùng Phá Quân trong khi thiên hạ sóng gió mà mình yên ổn (náo trung an thân) ."
        },
        {
          "id": "QL-ST-01S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tử Vi"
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
          "text": "Tử Vi ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-01MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tử Vi thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-02",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Cơ thủ QUAN LỘC: nhập miếu quyền quý hội Văn khúc làm lương thần có thấy Dương Đà, Linh Hỏa mới tốt ( kiến Dương Đà Hỏa Linh phương nghi) cùng Thiên Lương tài kiêm văn võ; cùng Thái Âm danh chấn biên di ; ổ hãm địa thoái quan thất chức. [[PAGE:79]]"
        },
        {
          "id": "QL-ST-02S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Cơ"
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
          "text": "Thiên Cơ ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-02HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thiên Cơ thủ QUAN LỘC hãm địa: ổ hãm địa thoái quan thất chức — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-02MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Cơ thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-03",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Dương thủ QUAN LỘC: nhập miếu văn võ đều hay, miễn là đừng có Hỏa Linh, Dương Đà xung phá ; cùng Thái Âm qui hiển; cùng Tả Hữu, Xương Khúc, Khôi Việt thêm Khoa Quyền Lộc làm tối bậc nhất phẩm tể tướng."
        },
        {
          "id": "QL-ST-03S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Dương"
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
          "text": "Thái Dương ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-03MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Dương thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-04",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Đồng thủ QUAN LỘC: văn võ đều có khả năng nhưng cần không gặp Dương Đà, Linh Hỏa; cùng Cự Môn làm ăn trước nhỏ sau lớn ; hội Tả Hữu, Xương Khúc, Khôi việt càng hay ; cùng Thiên Lương quyền quý ; cùng Thái Âm hãm địa rất xấu."
        },
        {
          "id": "QL-ST-04S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Đồng"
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
          "text": "Thiên Đồng ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-04HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thiên Đồng thủ QUAN LỘC hãm địa: hãm địa rất xấu — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-05",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc thủ QUAN LỘC: nhập miếu đồng cung lại có Tả Hữu, Xương Khúc ổ võ chức dễ làm lớn , được thêm Khoa Quyền Lộc còn giàu sang ; cùng Tham Lang thường là tham ô chi quan ; cùng Phá Quân là người tạo sự nghiệp trong quân lữ ; cùng Thất Sát lập công danh do những trường hộp đặc biệt ; ổ hãm địa bị…"
        },
        {
          "id": "QL-ST-05S",
          "pages": "79/170",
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
                "Địa Kiếp",
                "Hóa Kỵ"
              ]
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-05HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Vũ Khúc thủ QUAN LỘC hãm địa: ổ hãm địa bị Kinh Đà, Linh Hỏa xung phá công danh vô phận — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-05MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Vũ Khúc thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-06",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Liêm Trinh thủ QUAN LỘC: nhập miếu thì võ chức quyền quý lâu bền ; cùng Tham Lang thường leo lên quyền quý trong thồi loạn (náo trung quyền quý)."
        },
        {
          "id": "QL-ST-06MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Liêm Trinh thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-07",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Phủ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Phủ thủ QUAN LỘC: nhập miếu văn vũ đều hay nếu không bị Dương Đà, Linh Hỏa, Kiếp Không; cùng Tử Vi văn vũ thành danh ; cùng Liêm Trinh, Vũ Khúc quyền quý nếu gặp Không Kiếp bình thường."
        },
        {
          "id": "QL-ST-07S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Phủ"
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
          "text": "Thiên Phủ ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-07MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Phủ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Phủ thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-08",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Âm thủ QUAN LỘC: nhập miếu qui hiển, hãm địa là người kiêu căng phá ngang khó lòng hiển đạt, hội cùng Thái Dương, Xương Khúc, Tả Hữu làm tối bậc tam phẩm ; cùng Thiên Đồng văn vũ đều hay ; cùng Thiên Cơ náo trung tiến thân."
        },
        {
          "id": "QL-ST-08HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thái Âm thủ QUAN LỘC hãm địa: hãm địa là người kiêu căng phá ngang khó lòng hiển đạt, hội cùng Thái Dương, Xương Khúc, Tả Hữu l — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-08MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Âm thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-09",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tham Lang thủ QUAN LỘC: nhập miếu ngộ Hỏa Linh thì ổ vũ chức nắm đại quyên ; cùng Tử Vi có thể quyền quý về văn cũng như võ. Tham Lang hãm địa, làm quan tham ô, bị Dương Đà, Không Kiếp tầm thường."
        },
        {
          "id": "QL-ST-09S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tham Lang"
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
          "text": "Tham Lang ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-09HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Tham Lang thủ QUAN LỘC hãm địa: hãm địa, làm quan tham ô, bị Dương Đà, Không Kiếp tầm thường — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-09MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tham Lang thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-10",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cự Môn thủ QUAN LỘC: nhập miếu vũ chức quyền quý, văn chức không lâu bền ; cùng Thái Dương tấn thoái vô thường ; cùng Thiên Cơ tại Mão cung rất tốt, tại Dậu cung tuy hay nhưng khó bền, ổ hãm địa công danh lận đận thêm Dương Đà, Linh Hỏa, Không Kiếp càng xấu."
        },
        {
          "id": "QL-ST-10S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Cự Môn"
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
          "text": "Cự Môn ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-10HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Cự Môn thủ QUAN LỘC hãm địa: ổ hãm địa công danh lận đận thêm Dương Đà, Linh Hỏa, Không Kiếp càng xấu — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-10MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Cự Môn thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-11",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Tướng thủ QUAN LỘC: nhập miếu văn võ đều hay thực lộc thiên chung, hãm địa thành bại vô thường ; cùng Tử Vi quyền quý ; cùng Xương Khúc, Tả Hữu hiển vinh ; cùng Vũ Khúc trấn thủ biên cương ; cùng Liêm Trinh quyền quý ; bị Dương Đà, Linh Hỏa, Không Kiếp dễ mất chức, đày đọa."
        },
        {
          "id": "QL-ST-11S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Tướng"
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
          "text": "Thiên Tướng ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-11HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thiên Tướng thủ QUAN LỘC hãm địa: hãm địa thành bại vô thường — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-11MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Tướng thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-12",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Lương thủ QUAN LỘC: miếu địa ổ Ngọ cung hội với Tả Hữu, Khôi Việt là văn vũ chi tài ; cùng Thiên Đồng quyền quý bất tiểu ; cùng Thiên Cơ quý hiển ; bị Dương Đà, Hỏa Linh Không Kiếp bình thường."
        },
        {
          "id": "QL-ST-12S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Lương"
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
          "text": "Thiên Lương ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-12MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Lương thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-13",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thất Sát thủ QUAN LỘC: miếu vượng vũ chức quyền quý, văn nhân không hay ; cùng Vũ Khúc có chức vò ; cùng Liêm Trinh công danh hiển đạt."
        },
        {
          "id": "QL-ST-13MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thất Sát thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-14",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ QUAN LỘC: miếu vượng vũ chức hiên ngang ; cùng Vũ Khúc thêm quyền lộc, Xương Khúc hiển đạt ; bị Dương Đà, Hỏa Linh bình thường ; cùng Tử Vi đồng cung có tiếng tăm ; cùng Liêm Trinh không tốt cho người theo về đằng văn."
        },
        {
          "id": "QL-ST-14S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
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
          "text": "Phá Quân ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-14MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Phá Quân thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-15",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Xương thủ QUAN LỘC: nhập miếu cùng hội Thái Dương càng thêm hay ; cùng Thiên Phủ, Văn Khúc phú quý song toàn."
        },
        {
          "id": "QL-ST-15MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Xương thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-16",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Văn Khúc thủ QUAN LỘC: miếu vượng văn vũ đều tốt, rôi vào hãm cung gặp Thiên Cơ, Thái Âm thường hiển đạt bằng con đường tể lại tức là làm những việc hung dữ, ác độc ; hội với Tử Vi và Tả Hữu thường gặp mặt vua ; bị Dương Đà, Hỏa Linh, Không Kiếp bình thường. [[PAGE:80]]"
        },
        {
          "id": "QL-ST-16S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Khúc"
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
          "text": "Văn Khúc ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-16MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Khúc thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-17",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tả Phù thủ QUAN LỘC: Tả Phụ nhập miếu văn vũ chi tài, vũ chức tối vượng, bất lội văn nhân ; gặp sao tốt phù trợ hiển vinh ; bị Dương Đà, Không Kiếp, Linh Hỏa thường gặp tai tiếng."
        },
        {
          "id": "QL-ST-17S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tả Phù"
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
          "text": "Tả Phù ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-17MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Tả Phù"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tả Phù thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-18",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hữu Bật thủ QUAN LỘC: làm nên vũ chức, không hộp với văn nhân ; cùng Tử Vi, Xương Khúc tài quan song mỹ ; ổ hãm địa dễ mất chức ; gặp Dương Đà, Linh Hỏa thường bị truất giáng."
        },
        {
          "id": "QL-ST-18S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Hữu Bật"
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
          "text": "Hữu Bật ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-18HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hữu Bật"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Hữu Bật thủ QUAN LỘC hãm địa: ổ hãm địa dễ mất chức — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-19",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Lộc Tồn"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Lộc Tồn thủ QUAN LỘC: gặp cát tinh văn vũ đều hay thuộc cách tài quan song mỹ."
        },
        {
          "id": "QL-ST-20",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình Dương thủ QUAN LỘC: nhập miếu rất lội cho võ nghiệp thêm cát tinh quyền quý ; ổ hãm địa bình thường nếu có danh chỉ là hư danh."
        },
        {
          "id": "QL-ST-20S",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Kình Dương"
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
          "text": "Kình Dương ở QUAN LỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên công danh, chức vị, đường sự nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "QL-ST-20HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Kình Dương thủ QUAN LỘC hãm địa: ổ hãm địa bình thường nếu có danh chỉ là hư danh — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-20MV",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Kình Dương thủ QUAN LỘC miếu/vượng: lực thuận mở trên công danh, chức vị, đường sự nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "QL-ST-21",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Đà La thủ QUAN LỘC: độc thủ bình thường, toàn chuyện danh hão. (Đà La độc thủ đóng Mệnh cung tốt hơn Quan Lộc cung)."
        },
        {
          "id": "QL-ST-22",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hỏa Tinh thủ QUAN LỘC: lớn tuổi công danh mới toại, tuổi trẻ long đong thành bại ; hội cùng Tử Vi, Tham Lang rất tốt ; hãm địa hư hỏng."
        },
        {
          "id": "QL-ST-22HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Hỏa Tinh thủ QUAN LỘC hãm địa: hãm địa hư hỏng — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-ST-23",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Linh Tinh thủ QUAN LỘC: độc thủ vượng cung tốt ; hãm địa xấu. Phú nôm của tiền nhân ta về cung Quan Lộc ra sao ?"
        },
        {
          "id": "QL-ST-23HM",
          "pages": "79/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Linh Tinh thủ QUAN LỘC hãm địa: hãm địa xấu — trên công danh, chức vị, đường sự nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "QL-GD-01",
          "pages": "274/463",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh: sau Thân/Mệnh phải xem Tài–Quan–Di; Quan miếu vượng mới nói danh bền."
        },
        {
          "id": "QL-GD-02",
          "pages": "274/463",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận Quan Lộc: danh/sự vẫn xem, nhưng ưu tiên Phu–Phúc–Tử trước khi kết quý."
        },
        {
          "id": "QL-QNB-01",
          "pages": "17/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Liêm Trinh ở Quan Lộc gặp khí Hao/sát: QNB nghiêng cửa gông xiềng tù tội"
        },
        {
          "id": "QL-QNB-02",
          "pages": "36/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Sát tinh nặng tại Quan Lộc: chủ hình trượng đòn roi — đường danh dễ đụng hình."
        },
        {
          "id": "QL-QNB-03",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Quan Lộc bị khí xấu: chủ thanh bần — danh không nuôi nổi thân."
        },
        {
          "id": "QL-QNB-04",
          "pages": "275/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nhật thủ Quan Lộc (cách Nhật xuất Phù Tang kiểu): cửa quý/quan nếu đắc và có cát."
        },
        {
          "id": "QL-QNB-05",
          "pages": "456/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Tả Phù",
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tả Hữu giáp/củng Tài–Quan: y lộc phong doanh — quan tài cùng được nâng."
        },
        {
          "id": "QL-QNB-06",
          "pages": "274/463",
          "source": "QNB",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh: sau Thân/Mệnh phải xem Tài–Quan–Di; cả ba miếu vượng mới nói cát bền."
        }
      ]
    },
    "TÀI BẠCH": {
      "note": "TÀI BẠCH — tiền bạc, của cải, cách tạo/giữ tài. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "TB-BASE-01",
          "pages": "81/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận TÀI BẠCH: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ tiền bạc, của cải, cách tạo/giữ tài."
        },
        {
          "id": "TB-TPTC-01",
          "pages": "81/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở TÀI BẠCH; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "TB-TPTC-02",
          "pages": "81/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng TÀI BẠCH: cục liên quan tiền bạc, của cải, cách tạo/giữ tài được nâng rõ."
        },
        {
          "id": "TB-TPTC-03",
          "pages": "81/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về TÀI BẠCH (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên tiền bạc, của cải, cách tạo/giữ tài."
        },
        {
          "id": "TB-DH-01",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ TÀI BẠCH miếu/vượng: lực thuận mở cho tiền bạc, của cải, cách tạo/giữ tài; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TB-DH-02",
          "pages": "81/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ TÀI BẠCH hãm/bình: mặt khó lộ trước trên tiền bạc, của cải, cách tạo/giữ tài; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-VOID-01",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TÀI BẠCH đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "TB-VOID-02",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TÀI BẠCH tọa Không Vong mà thiếu cát tụ: tiền bạc, của cải, cách tạo/giữ tài dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "TB-VOID-TUAN",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TÀI BẠCH đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về tiền bạc, của cải, cách tạo/giữ tài."
        },
        {
          "id": "TB-VOID-TRIET",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TÀI BẠCH đúng cung Triệt Lộ Không Vong: đường liên quan tiền bạc, của cải, cách tạo/giữ tài dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "TB-VTS-01",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "TÀI BẠCH an Tràng Sinh/Đế Vượng: khí cường trên tiền bạc, của cải, cách tạo/giữ tài nếu không lạc Không Vong."
        },
        {
          "id": "TB-VTS-02",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "TÀI BẠCH an Quan Đới/Lâm Quan: khí trưởng thành — cửa tiền bạc, của cải, cách tạo/giữ tài dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "TB-VTS-03",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TÀI BẠCH an Mộc Dục/Suy: gần bại địa — tiền bạc, của cải, cách tạo/giữ tài dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "TB-VTS-04",
          "pages": "81/170",
          "source": "VTL",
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
          "text": "TÀI BẠCH an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên tiền bạc, của cải, cách tạo/giữ tài nếu thiếu cát miếu."
        },
        {
          "id": "TB-VTS-05",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TÀI BẠCH an Thai/Dưỡng: khí đầu thai còn non trên tiền bạc, của cải, cách tạo/giữ tài; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "TB-GIAP-01",
          "pages": "81/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp TÀI BẠCH: quý cách — hai bên kẹp nâng tiền bạc, của cải, cách tạo/giữ tài."
        },
        {
          "id": "TB-GIAP-02",
          "pages": "81/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp TÀI BẠCH: kỳ cách — danh/đà nâng liên quan tiền bạc, của cải, cách tạo/giữ tài."
        },
        {
          "id": "TB-GIAP-03",
          "pages": "81/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp TÀI BẠCH: văn khí/tên tuổi được nâng trên khung tiền bạc, của cải, cách tạo/giữ tài."
        },
        {
          "id": "TB-GIAP-04",
          "pages": "81/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp TÀI BẠCH: quý/phú then cho tiền bạc, của cải, cách tạo/giữ tài nếu không bị sát phá kèm."
        },
        {
          "id": "TB-GIAP-05",
          "pages": "81/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp TÀI BẠCH: quý cách — khí đế phủ kẹp ngoài ô TÀI BẠCH."
        },
        {
          "id": "TB-GIAP-06",
          "pages": "81/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp TÀI BẠCH: bại cục — cô độc/hao tổn đụng tiền bạc, của cải, cách tạo/giữ tài."
        },
        {
          "id": "TB-GIAP-07",
          "pages": "81/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp TÀI BẠCH: bại cục — lửa kẹp ngoài, tiền bạc, của cải, cách tạo/giữ tài dễ đứt đoạn."
        },
        {
          "id": "TB-GIAP-08",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà TÀI BẠCH có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "TB-VCD-01",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TÀI BẠCH vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "TB-VCD-02",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TÀI BẠCH vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên tiền bạc, của cải, cách tạo/giữ tài."
        },
        {
          "id": "TB-THAN-01",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại TÀI BẠCH: dụng gắn vào tiền bạc, của cải, cách tạo/giữ tài — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "TB-THAN-02",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại TÀI BẠCH mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên tiền bạc, của cải, cách tạo/giữ tài bị nhân rõ"
        },
        {
          "id": "TB-GD-BASE-M",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận TÀI BẠCH: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ tiền bạc, của cải, cách tạo/giữ tài — không đọc giống nữ."
        },
        {
          "id": "TB-GD-BASE-F",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận TÀI BẠCH: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ tiền bạc, của cải, cách tạo/giữ tài — không đọc giống nam."
        },
        {
          "id": "TB-ST-01",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tử Vi thủ TÀI BẠCH: thóc gạo đầy kho ; bị Dương Đà, Linh Hỏa bất vượng cùng Phá Quân trước khó sau dễ ; cung Thiên Đồng, Tài Bạch súc tích ; cùng Thiên Phủ no đủ suốt đồi, thêm Tả Hữu phú quý ; cùng Thất Sát hoạnh tài."
        },
        {
          "id": "TB-ST-01S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tử Vi"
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
          "text": "Tử Vi ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-02",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Cơ thủ TÀI BẠCH: lao tâm phí lực tính toán mới sinh tài ; cùng Cự Môn phải cựa quậy nhiều mới kiếm được ; cùng Thiên Lương thường dùng mánh khoé mà sinh ngoại tài ; cùng Thái Âm ổ hãm địa làm ăn dễ thất bại ; gặp Dương Đà, Linh Hỏa vốn phá sản."
        },
        {
          "id": "TB-ST-02S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Cơ"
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
          "text": "Thiên Cơ ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-02HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thiên Cơ thủ TÀI BẠCH hãm địa: ổ hãm địa làm ăn dễ thất bại — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-03",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Dương thủ TÀI BẠCH: nhập miếu no đủ sung túc, hãm địa vất vả khốn khó ; cùng Thái Âm thêm Tả Hữu phát tài lớn ; cùng Lộc Tồn đại phú ; cùng Cự Môn thành thành bại bại."
        },
        {
          "id": "TB-ST-03HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thái Dương thủ TÀI BẠCH hãm địa: hãm địa vất vả khốn khó — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-03MV",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Dương thủ TÀI BẠCH miếu/vượng: lực thuận mở trên tiền bạc, của cải, cách tạo/giữ tài; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TB-ST-04",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc thủ TÀI BẠCH: Hữu Cự vạn gia tư ; cùng Phá Quân đông lai tây khứ tiền vào tay phải ra tay trái ; cùng Thiên Tướng, Tài Bạch gặp nhiều quý nhân giúp đỗ ; cùng Thất Sát tay trắng làm nên ; cùng Tham Lang sau ba mươi tuổi mới phát đạt bị Dương Đà, Linh Hỏa tiền tài nan tụ ; Vũ Khúc ổ Tài Bạch…"
        },
        {
          "id": "TB-ST-04S",
          "pages": "81/170",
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
                "Địa Kiếp",
                "Hóa Kỵ"
              ]
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-05",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Đồng thủ TÀI BẠCH: tay trắng gây cơ đồ, phát đạt muộn ; cùng Cự Môn tài khí lúc tiến lúc thoái ; cùng Thiên Lương tiền tài đại vượng."
        },
        {
          "id": "TB-ST-06",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Liêm Trinh thủ TÀI BẠCH: Dần Thân nước đục buông câu phát tài sinh lội, hãm địa xấu ; cung Tham Lang hoạnh phát hoạnh phá ; thấy Dương Đà, Hỏa Linh dễ gặp tiền tài bất ngồ ; cùng Thất Sát là người giỏi xoay sổ ; cùng Thiên Tướng phú túc, thừa ăn thừa tiêu ; bị Song Hao, Không Kiếp thường phá nghiệp. […"
        },
        {
          "id": "TB-ST-06S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Liêm Trinh"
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
          "text": "Liêm Trinh ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-06HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Liêm Trinh thủ TÀI BẠCH hãm địa: hãm địa xấu — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-07",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Âm thủ TÀI BẠCH: nhập miếu tiền bạc đầy kho, ổ hãm địa tiền tài nan tụ ; cùng Thái Dương trước ít sau nhiều ; cùng Thiên Cơ tay trắng làm giàu ; cùng Thiên Đồng tài vượng ; cùng Lộc Tồn, Tả Hữu chủ đại phú."
        },
        {
          "id": "TB-ST-07HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thái Âm thủ TÀI BẠCH hãm địa: ổ hãm địa tiền tài nan tụ — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-07MV",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Âm thủ TÀI BẠCH miếu/vượng: lực thuận mở trên tiền bạc, của cải, cách tạo/giữ tài; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TB-ST-08",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tham Lang thủ TÀI BẠCH: miếu vượng dễ hoạnh phát, hãm địa bần cùng ; cùng Tử Vi nên cố thủ chố cựa lắm cho sẩy vẩy ; gặp Hỏa Tinh tam thập niên hậu hoạnh phát, trước ba mươi tuổi vất vả."
        },
        {
          "id": "TB-ST-08HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Tham Lang thủ TÀI BẠCH hãm địa: hãm địa bần cùng — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-08MV",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tham Lang thủ TÀI BẠCH miếu/vượng: lực thuận mở trên tiền bạc, của cải, cách tạo/giữ tài; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TB-ST-09",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cự Môn thủ TÀI BẠCH: tay trắng làm giàu rồi vì thường cao ngạo không tính toán kỹ càng mà hoang phá ; cùng Thiên Cơ làm đủ nghề ; cùng Thái Dương tiền bạc súc tích ; bị Dương Đà, Hỏa Linh, Không Kiếp phá nghiệp."
        },
        {
          "id": "TB-ST-09S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Cự Môn"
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
          "text": "Cự Môn ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-10",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Lương thủ TÀI BẠCH: nhập miếu thượng đẳng phú quý hãm địa làm ăn vất vả ; cùng Thiên Đồng, Bạch Thủ sinh tài ; cùng Thiên Cơ lao tâm khổ tứ mà tiền bạc chẳng có bao nhiêu hay biến đổi ; bị Dương Đà, Linh Hỏa, Không Kiếp chỉ đủ hai tay vầy lỗ miệng."
        },
        {
          "id": "TB-ST-10S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Lương"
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
          "text": "Thiên Lương ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-10HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thiên Lương thủ TÀI BẠCH hãm địa: hãm địa làm ăn vất vả — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-10MV",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Lương thủ TÀI BẠCH miếu/vượng: lực thuận mở trên tiền bạc, của cải, cách tạo/giữ tài; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TB-ST-11",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Tướng thủ TÀI BẠCH: phú túc ; cùng Tử Vi tài khí hoạnh phát ; cùng Vũ Khúc, thêm Tứ Sát làm cả trăm nghề kiếm tiền ; cùng Liêm Trinh là lái buôn ; bị Dương Đà, Linh Hỏa, Không Kiếp thành bại vô thường tài không tụ."
        },
        {
          "id": "TB-ST-11S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Tướng"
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
          "text": "Thiên Tướng ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-12",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ TÀI BẠCH: cư Tí Ngọ nhiều tiền bạc dễ kiếm ; ổ hãm địa bất tụ ; cùng Vũ Khúc ổ Tò Hội tiền vào cửa đông ra cửa tây ; cùng Tử Vi tiền tốn hao nhưng vào nhiều ; cùng Liêm Trinh vất vả mới kiếm được ; bị Dương Đà, Linh Hỏa, Không Kiếp nghèo khổ."
        },
        {
          "id": "TB-ST-12S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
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
          "text": "Phá Quân ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-12HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Phá Quân thủ TÀI BẠCH hãm địa: ổ hãm địa bất tụ — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-13",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Xương thủ TÀI BẠCH: giàu nếu gặp nhiều cát tinh thì tài khí vượng ; cùng Cự Môn miếu địa nhiều tiền ; bị Dương Đà, Linh Hỏa, Không Kiếp chỉ là loại hàn só, hàn nho."
        },
        {
          "id": "TB-ST-13S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Xương"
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
          "text": "Văn Xương ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-13MV",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Xương thủ TÀI BẠCH miếu/vượng: lực thuận mở trên tiền bạc, của cải, cách tạo/giữ tài; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TB-ST-14",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Khúc thủ TÀI BẠCH: miếu địa phú dụ, thêm sao tốt được quý nhân trợ giúp ; Tứ Sát và Không Kiếp chủ tiền tài bất tụ."
        },
        {
          "id": "TB-ST-14S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Khúc"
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
          "text": "Văn Khúc ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-14MV",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Khúc thủ TÀI BẠCH miếu/vượng: lực thuận mở trên tiền bạc, của cải, cách tạo/giữ tài; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TB-ST-15",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Lộc Tồn"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Lộc Tồn thủ TÀI BẠCH: tiền bạc đến tự nhiên ít mất công lao khó nhọc ; gặp Kình Đà, Không Kiếp làm việc gì cũng khó khăn lúc đầu rồi sau mới có tiền."
        },
        {
          "id": "TB-ST-15S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Lộc Tồn"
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
          "text": "Lộc Tồn ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-16",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình Dương thủ TÀI BẠCH: ổ Thìn Tuất Sửu Mùi thường hoạnh tài ; hãm địa phải vất vả mới kiếm được thêm Không Kiếp, Kình Đà nghèo khổ."
        },
        {
          "id": "TB-ST-16S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Kình Dương"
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
          "text": "Kình Dương ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-16HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Kình Dương thủ TÀI BẠCH hãm địa: hãm địa phải vất vả mới kiếm được thêm Không Kiếp, Kình Đà nghèo khổ — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-17",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Đà La thủ TÀI BẠCH: : cũng như có Kình Dương."
        },
        {
          "id": "TB-ST-17S",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Đà La"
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
          "text": "Đà La ở TÀI BẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên tiền bạc, của cải, cách tạo/giữ tài — giữ đúng mức sách, "
        },
        {
          "id": "TB-ST-18",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hỏa Tinh thủ TÀI BẠCH: độc thủ hoạnh phát cũng hoạnh phá, ổ hãm cung phải cực nhọc độ nhật nếu được cát tinh phù trợ mới kiếm được tiền."
        },
        {
          "id": "TB-ST-18HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Hỏa Tinh thủ TÀI BẠCH hãm địa: ổ hãm cung phải cực nhọc độ nhật nếu được cát tinh phù trợ mới kiếm được tiền — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-19",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Linh Tinh thủ TÀI BẠCH: nhập miếu độc thủ hoạnh phát, hãm địa cô hàn tàn khổ độ nhật."
        },
        {
          "id": "TB-ST-19HM",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Linh Tinh thủ TÀI BẠCH hãm địa: hãm địa cô hàn tàn khổ độ nhật — trên tiền bạc, của cải, cách tạo/giữ tài không kết phúc từ tên sao suông."
        },
        {
          "id": "TB-ST-19MV",
          "pages": "81/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Linh Tinh thủ TÀI BẠCH miếu/vượng: lực thuận mở trên tiền bạc, của cải, cách tạo/giữ tài; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TB-GD-01",
          "pages": "274/463",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh: Tài Bạch thuộc ba cường cung cùng Quan–Di — Tài miếu mới nói của bền."
        },
        {
          "id": "TB-GD-02",
          "pages": "274/463",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận Tài: của cải vẫn xét, nhưng không lấy Tài–Quan–Di làm then như nam."
        },
        {
          "id": "TB-QNB-01",
          "pages": "9/463",
          "source": "QNB",
          "when": {"anyVoidOnMenh":true},
          "requireHam": false,
          "severity": "hung",
          "text": "Tài cư Không Vong: muốn ba phải làm bốn — tài trí bị án ngữ, vất vả."
        },
        {
          "id": "TB-QNB-02",
          "pages": "36/463",
          "source": "QNB",
          "when": {"anyStars":["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Sát tại Tài Bạch: tâm ý cạnh tranh; của dễ như nước sôi đổ tuyết nếu hãm."
        },
        {
          "id": "TB-QNB-03",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Tài Bạch khí xấu: tan hết của."
        },
        {
          "id": "TB-QNB-04",
          "pages": "274/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nhật Nguyệt giáp Tài / Vũ thủ Tài: định phú cục then — Tài Bạch cùng hưởng."
        },
        {
          "id": "TB-QNB-05",
          "pages": "279/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Lộc Tồn",
              "Hóa Lộc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Lộc tọa Không Vong lại gặp Không Kiếp: lưỡng trùng hại lộc — của mất gốc."
        },
        {
          "id": "TB-QNB-06",
          "pages": "459/463",
          "source": "QNB",
          "when": {
            "requireAllGroups": [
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
          "text": "Kiếp Không lâm Tài/Phúc hướng: sinh lai bần tiện."
        }
      ]
    },
    "PHU THÊ": {
      "note": "PHU THÊ — hôn nhân, vợ chồng, duyên đôi. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "PT-BASE-01",
          "pages": "83/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận PHU THÊ: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ hôn nhân, vợ chồng, duyên đôi."
        },
        {
          "id": "PT-TPTC-01",
          "pages": "83/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở PHU THÊ; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "PT-TPTC-02",
          "pages": "83/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng PHU THÊ: cục liên quan hôn nhân, vợ chồng, duyên đôi được nâng rõ."
        },
        {
          "id": "PT-TPTC-03",
          "pages": "83/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về PHU THÊ (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên hôn nhân, vợ chồng, duyên đôi."
        },
        {
          "id": "PT-DH-01",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ PHU THÊ miếu/vượng: lực thuận mở cho hôn nhân, vợ chồng, duyên đôi; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PT-DH-02",
          "pages": "83/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ PHU THÊ hãm/bình: mặt khó lộ trước trên hôn nhân, vợ chồng, duyên đôi; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "PT-VOID-01",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHU THÊ đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "PT-VOID-02",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHU THÊ tọa Không Vong mà thiếu cát tụ: hôn nhân, vợ chồng, duyên đôi dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "PT-VOID-TUAN",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHU THÊ đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về hôn nhân, vợ chồng, duyên đôi."
        },
        {
          "id": "PT-VOID-TRIET",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHU THÊ đúng cung Triệt Lộ Không Vong: đường liên quan hôn nhân, vợ chồng, duyên đôi dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "PT-VTS-01",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "PHU THÊ an Tràng Sinh/Đế Vượng: khí cường trên hôn nhân, vợ chồng, duyên đôi nếu không lạc Không Vong."
        },
        {
          "id": "PT-VTS-02",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "PHU THÊ an Quan Đới/Lâm Quan: khí trưởng thành — cửa hôn nhân, vợ chồng, duyên đôi dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "PT-VTS-03",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHU THÊ an Mộc Dục/Suy: gần bại địa — hôn nhân, vợ chồng, duyên đôi dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "PT-VTS-04",
          "pages": "83/170",
          "source": "VTL",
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
          "text": "PHU THÊ an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên hôn nhân, vợ chồng, duyên đôi nếu thiếu cát miếu."
        },
        {
          "id": "PT-VTS-05",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHU THÊ an Thai/Dưỡng: khí đầu thai còn non trên hôn nhân, vợ chồng, duyên đôi; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "PT-GIAP-01",
          "pages": "83/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp PHU THÊ: quý cách — hai bên kẹp nâng hôn nhân, vợ chồng, duyên đôi."
        },
        {
          "id": "PT-GIAP-02",
          "pages": "83/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp PHU THÊ: kỳ cách — danh/đà nâng liên quan hôn nhân, vợ chồng, duyên đôi."
        },
        {
          "id": "PT-GIAP-03",
          "pages": "83/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp PHU THÊ: văn khí/tên tuổi được nâng trên khung hôn nhân, vợ chồng, duyên đôi."
        },
        {
          "id": "PT-GIAP-04",
          "pages": "83/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp PHU THÊ: quý/phú then cho hôn nhân, vợ chồng, duyên đôi nếu không bị sát phá kèm."
        },
        {
          "id": "PT-GIAP-05",
          "pages": "83/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp PHU THÊ: quý cách — khí đế phủ kẹp ngoài ô PHU THÊ."
        },
        {
          "id": "PT-GIAP-06",
          "pages": "83/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp PHU THÊ: bại cục — cô độc/hao tổn đụng hôn nhân, vợ chồng, duyên đôi."
        },
        {
          "id": "PT-GIAP-07",
          "pages": "83/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp PHU THÊ: bại cục — lửa kẹp ngoài, hôn nhân, vợ chồng, duyên đôi dễ đứt đoạn."
        },
        {
          "id": "PT-GIAP-08",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà PHU THÊ có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "PT-VCD-01",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHU THÊ vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "PT-VCD-02",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHU THÊ vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên hôn nhân, vợ chồng, duyên đôi."
        },
        {
          "id": "PT-THAN-01",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại PHU THÊ: dụng gắn vào hôn nhân, vợ chồng, duyên đôi — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "PT-THAN-02",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại PHU THÊ mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên hôn nhân, vợ chồng, duyên đôi bị nhân rõ"
        },
        {
          "id": "PT-GD-BASE-M",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận PHU THÊ: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ hôn nhân, vợ chồng, duyên đôi — không đọc giống nữ."
        },
        {
          "id": "PT-GD-BASE-F",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận PHU THÊ: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ hôn nhân, vợ chồng, duyên đôi — không đọc giống nam."
        },
        {
          "id": "PT-ST-01",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tử Vi thủ PHU THÊ: hơn nhân muộn, vợ hay chồng là người tính cương nghò ; cùng sao Thiên Phủ tốt đôi ; cùng sao Thiên Đồng vợ trẻ ; cùng Phá Quân hình khắc ; cùng Dương Đà, Linh Hỏa hình khắc ; cùng Tham Lang có cát tinh phù trợ hoà thuận."
        },
        {
          "id": "PT-ST-01S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tử Vi"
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
          "text": "Tử Vi ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-02",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Cơ thủ PHU THÊ: nên lấy vợ ít tuổi, trái lại đàn bà nên lấy chồng đứng tuổi. Bị Dương Đà, Hỏa Linh vợ chồng dễ bỏ nhau cho nên lấy vợ hay lấy chồng muộn mới tốt ; cùng Thiên Lương nên lấy người hơn tuổi ; cùng Thái Âm có vợ đẹp."
        },
        {
          "id": "PT-ST-02S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Cơ"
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
          "text": "Thiên Cơ ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-02F",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thiên Cơ thủ PHU THÊ — nữ: đàn bà nên lấy chồng đứng tuổi"
        },
        {
          "id": "PT-ST-03",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Dương thủ PHU THÊ: miếu vượng lấy vợ muộn tốt, lấy sốm khắc nhồ vợ mà sang ; cùng Thiên Lương thêm Tả Hữu thì vợ hiền và thông minh, giỏi giang ; cùng Thái Âm được bà nội trợ tháo vát ; cùng Cự Môn thêm Dương Đà, Hỏa Linh, Không Kiếp khắc ; gặp Hao thường lấy vợ theo phí lễ thành hôn."
        },
        {
          "id": "PT-ST-03S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Dương"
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
          "text": "Thái Dương ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-03MV",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Dương thủ PHU THÊ miếu/vượng: lực thuận mở trên hôn nhân, vợ chồng, duyên đôi; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PT-ST-04",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc thủ PHU THÊ: dễ bị bội khắc nên thành hơn muộn và lấy người bằng tuổi, lấy rồi làm ăn tiền vào ; cùng Thất Sát khắc tối hai ba vợ nếu lại thêm Dương Đà, Hỏa Linh, Không Kiếp nữa càng nặng."
        },
        {
          "id": "PT-ST-04S",
          "pages": "83/170",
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
                "Địa Kiếp",
                "Hóa Kỵ"
              ]
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-05",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Đồng thủ PHU THÊ: lấy vợ muộn nên chồng đứng tuổi, vợ nên thiếu ; bị Tứ Sát xung phá khắc hoặc sinh ly ; cùng Cự Môn thêm Sát Tinh khắc ; cùng Thái Âm vợ đẹp ; cùng Thiên Lương hai vợ chồng cùng đẹp tốt."
        },
        {
          "id": "PT-ST-05S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Đồng"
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
          "text": "Thiên Đồng ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-06",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Liêm Trinh thủ PHU THÊ: ba lần lấy vợ ; cùng Tham Lang càng khắc thê ; cùng Thất Sát cũng hình thê ; Dương Đà, Linh Hỏa dễ bỏ nhau ; cùng Thiên Phủ có thể trăm năm đầu bạc."
        },
        {
          "id": "PT-ST-06S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Liêm Trinh"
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
          "text": "Liêm Trinh ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-07",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thái Âm thủ PHU THÊ: nhập miếu vợ chồng đều đẹp thêm Xương Khúc càng đẹp không sợ Dương Đà, Linh Hỏa, Không Kiếp ; cùng Thiên Cơ nội trợ giỏi."
        },
        {
          "id": "PT-ST-07S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Âm"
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
          "text": "Thái Âm ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-07MV",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Âm thủ PHU THÊ miếu/vượng: lực thuận mở trên hôn nhân, vợ chồng, duyên đôi; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PT-ST-08",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tham Lang thủ PHU THÊ: vợ chồng đều thường không đẹp ba bốn lần làm chú rể, nhập miếu nên lấy muộn ; cùng Liêm Trinh hình khắc cùng Dương Đà, Linh Hỏa chủ chia lìa ; cùng Tử Vi nên lấy vợ lấy chồng hơn tuổi."
        },
        {
          "id": "PT-ST-08S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tham Lang"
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
          "text": "Tham Lang ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-08MV",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tham Lang thủ PHU THÊ miếu/vượng: lực thuận mở trên hôn nhân, vợ chồng, duyên đôi; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PT-ST-09",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cự Môn thủ PHU THÊ: nên lấy người nhiều tuổi ; cùng Thái Dương mà không bị Tứ Sát xung phá giai lão ; cùng Thiên Cơ vợ có nhan sắc ; cùng Thiên Đồng vợ thông minh, lanh lội ; cùng Dương Đà, Linh Hỏa, Không Kiếp phải qua nhiều đời vộ. Sách có câu : Cự Môn cư thê đa bất mãn hòai."
        },
        {
          "id": "PT-ST-09S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Cự Môn"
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
          "text": "Cự Môn ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-10",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Lương thủ PHU THÊ: thê nghi đại (?) nhan sắc ; cùng Thiên Đồng vợ chồng hòa thuận ; cùng Thiên Cơ đẹp mà hiền ; gặp Dương Đà, Linh Hỏa, Không Kiếp lục đục. [[PAGE:83]]"
        },
        {
          "id": "PT-ST-10S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Lương"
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
          "text": "Thiên Lương ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-11",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thất Sát thủ PHU THÊ: khắc sốm ; cùng Vũ Khúc cũng khắc ; cùng Liêm Trinh chia lìa, thêm Dương Đà, Linh Hỏa khắc ba đời vộ."
        },
        {
          "id": "PT-ST-11S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thất Sát"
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
          "text": "Thất Sát ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-12",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ PHU THÊ: nam khắc thê, nữ khắc phu, lấy nữa cũng ly dò ; cùng Vũ Khúc càng khắc ; cùng Tử Vi phải lấy vợ nhiều tuổi hơn mình."
        },
        {
          "id": "PT-ST-12F",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ PHU THÊ — nữ: nữ khắc phu"
        },
        {
          "id": "PT-ST-12M",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "gender": "Nam",
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ PHU THÊ — nam: nam khắc thê"
        },
        {
          "id": "PT-ST-13",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Văn Xương thủ PHU THÊ: vợ ít tuổi thông minh ; cùng Thiên Cơ, Thái Âm vợ đẹp ; rôi vào hãm địa gặp Dương Đà, Linh Hỏa tối kỵ, vợ lăng loàn, đàng điếm."
        },
        {
          "id": "PT-ST-13S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Xương"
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
          "text": "Văn Xương ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-13HM",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Văn Xương thủ PHU THÊ hãm địa: hãm địa gặp Dương Đà, Linh Hỏa tối kỵ, vợ lăng loàn, đàng điếm — trên hôn nhân, vợ chồng, duyên đôi không kết phúc từ tên sao suông."
        },
        {
          "id": "PT-ST-14",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Văn Khúc thủ PHU THÊ: lại thêm Văn Xương đa thê còn lắm thiếp ; gặp Dương Đà, Linh Hỏa hình khắc, hội Thiên Âm miếu địa rất hay."
        },
        {
          "id": "PT-ST-14S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Khúc"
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
          "text": "Văn Khúc ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-14MV",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Khúc thủ PHU THÊ miếu/vượng: lực thuận mở trên hôn nhân, vợ chồng, duyên đôi; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PT-ST-15",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Lộc Tồn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Lộc Tồn thủ PHU THÊ: nên lấy vợ ít tuổi và lấy vợ muộn ; nếu bị Dương Đà, Linh Hỏa hay Triệt Lộ, Không Vong cô độc."
        },
        {
          "id": "PT-ST-15S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Lộc Tồn"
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
          "text": "Lộc Tồn ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-16",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Tả Phù thủ PHU THÊ: Tả Phụ, Hữu Bật vợ chồng giai lão ; cùng Tham Lang, Liêm Trinh hay Dương Đà, Linh Hỏa thường lấy vợ dữ. (Theo tiền nhân ta thì Thê cung có Tả Phụ, Hữu Bật là người lắm vợ trong khi Tử Vi đẩu số toàn thư lại nói Xương Khúc đi cặp ổ Thê cung mới vậy)."
        },
        {
          "id": "PT-ST-16S",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tả Phù"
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
          "text": "Tả Phù ở PHU THÊ mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên hôn nhân, vợ chồng, duyên đôi — giữ đúng mức sách, "
        },
        {
          "id": "PT-ST-17",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hỏa Tinh thủ PHU THÊ: nhập miếu thêm sao tốt phù trợ thì vợ chồng hòa thuận, ổ hãm địa hình khắc."
        },
        {
          "id": "PT-ST-17HM",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Hỏa Tinh thủ PHU THÊ hãm địa: ổ hãm địa hình khắc — trên hôn nhân, vợ chồng, duyên đôi không kết phúc từ tên sao suông."
        },
        {
          "id": "PT-ST-17MV",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Hỏa Tinh thủ PHU THÊ miếu/vượng: lực thuận mở trên hôn nhân, vợ chồng, duyên đôi; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PT-ST-18",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Khôi"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Khôi thủ PHU THÊ: Thiên Việt vợ chồng đều đẹp. Phú nôm của tiền nhân về cung Phu Thê ra sao?"
        },
        {
          "id": "PT-PHU-01",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hồng Loan",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm PHU THÊ: Thiên Nguyệt Đức ngộ Đào Hồng / Trai lấy vợ đẹp gái chồng giàu sang."
        },
        {
          "id": "PT-PHU-02",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đào Hoa",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm PHU THÊ: Sao Thai mà Ngộ Đào Hoa / Tiền dân hậu thú mới ra vợ chồng."
        },
        {
          "id": "PT-PHU-03",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hồng Loan",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm PHU THÊ: Vộ chồng viễn phối tha phương / Đào Hồng đối chiếu vào làng Thiên Di."
        },
        {
          "id": "PT-PHU-04",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm PHU THÊ: Phu cung Hóa Kỵ một mình / Tô tình chưa dứt mới tình đã vui."
        },
        {
          "id": "PT-PHU-05",
          "pages": "83/170",
          "source": "VTL",
          "when": {"requireAllGroups":[["Thiên Riêu"],["Liêm Trinh"]]},
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm PHU THÊ: Thiên Riêu bất chính cả đôi / Liêm Trinh viễn phối ổ nôi bần hàn."
        },
        {
          "id": "PT-PHU-06",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ],
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm PHU THÊ: Triệt Tuần ngộ Mã Hinh thê vò / Vộ bỏ chồng Đào Tò tha hương."
        },
        {
          "id": "PT-PHU-07",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm PHU THÊ: Vộ chồng nay giận mai hồn / Phục Binh Hóa Kỵ nôi toà phu thê."
        },
        {
          "id": "PT-PHU-08",
          "pages": "83/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm PHU THÊ: Vộ về có của muôn vàn / Aân Quang, Nguyệt Đức, Thái Dương, Mã Đồng"
        },
        {
          "id": "PT-PHU-09",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hồng Loan",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm PHU THÊ: Ai mà Thiên Tướng, Đào Hồng / Ai mà Thiên Mã Lộc phùng Thanh Long."
        },
        {
          "id": "PT-GD-01",
          "pages": "82/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nữ mệnh Thiên Cơ thủ Phu Thê: nên lấy chồng đứng tuổi — ngược nam nên lấy vợ ít tuổi."
        },
        {
          "id": "PT-GD-02",
          "pages": "82/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nữ mệnh Thiên Tướng thủ Phu Thê: nên lấy chồng nhiều tuổi; cùng Tử Vi vợ chồng giai lão nếu không sát."
        },
        {
          "id": "PT-GD-03",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "gender": "Nam",
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Nam mệnh Phá Quân thủ Phu Thê: khắc thê — lấy nữa cũng ly dò; cùng Vũ càng khắc."
        },
        {
          "id": "PT-GD-04",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Nữ mệnh Phá Quân thủ Phu Thê: khắc phu — lấy nữa cũng ly dò; cùng Vũ càng khắc."
        },
        {
          "id": "PT-GD-05",
          "pages": "82/170",
          "source": "VTL",
          "when": {
            "gender": "Nam",
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Nam mệnh Liêm Trinh thủ Phu Thê: ba lần lấy vợ; cùng Tham càng khắc thê; cùng Thất hình thê."
        },
        {
          "id": "PT-GD-06",
          "pages": "82/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nữ mệnh: Phu Thê là cường cung then — Mệnh quý mà Phu xấu thì duyên khó trọn"
        },
        {
          "id": "PT-GD-07",
          "pages": "82/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Thiên Riêu"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Nữ: Thiên Riêu bất chính ở khung Phu Thê — duyên dễ lệch lễ; Liêm Trinh viễn phối càng nặng."
        },
        {
          "id": "PT-GD-08",
          "pages": "83/170",
          "source": "VTL",
          "when": {
            "gender": "Nam",
            "anyStars": [
              "Văn Khúc",
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nam: Văn Khúc thêm Văn Xương ở Phu Thê — đa thê còn lắm thiếp (theo phú VTL)."
        },
        {
          "id": "PT-QNB-01",
          "pages": "17/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thái Âm",
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Âm hợp Văn Khúc ở Thê: hàn lâm thanh dị — duyên thanh/cao."
        },
        {
          "id": "PT-QNB-02",
          "pages": "35/463",
          "source": "QNB",
          "when": {},
          "requireHam": false,
          "severity": "info",
          "text": "Một số cục xấu mà gặp Không Vong trên khí dâm/hoa: QNB cho đường hóa đoan chính."
        },
        {
          "id": "PT-QNB-03",
          "pages": "36/463",
          "source": "QNB",
          "when": {"anyStars":["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Sát tại Phu Thê: dễ bất chính, nhân duyên trắc trở, tới lui khó toàn."
        },
        {
          "id": "PT-QNB-04",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Phu Thê khí xấu: bất chính — nhân duyên khó trọn."
        },
        {
          "id": "PT-QNB-05",
          "pages": "93/463",
          "source": "QNB",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Xem nữ: Phu–Phúc–Tử là cường cung then; Mệnh quý mà ba cung này xấu thì vô dụng."
        },
        {
          "id": "PT-QNB-06",
          "pages": "118/463",
          "source": "QNB",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Nữ: sát thủ/chiếu + Phu xấu, thêm Mệnh vô chính — suốt đời ly khắc."
        },
        {
          "id": "PT-QNB-07",
          "pages": "456/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Hồng Loan",
              "Đào Hoa"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Hồng–Đào hội Phu Thê đắc: duyên đẹp/sớm nếu không sát phá."
        },
        {
          "id": "PT-QNB-08",
          "pages": "459/463",
          "source": "QNB",
          "when": {
            "requireAllGroups": [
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
          "text": "Kiếp–Không lâm Phu Thê: duyên dễ đứt, cô độc."
        },
        {
          "id": "PT-QNB-09",
          "pages": "17/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hóa Kỵ độc thủ Phu: tô tình chưa dứt mới tình đã vui — duyên loạn."
        }
      ]
    },
    "PHÚC ĐỨC": {
      "note": "PHÚC ĐỨC — phúc thọ, hưởng thụ, nền âm đức. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "PD-BASE-01",
          "pages": "84/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận PHÚC ĐỨC: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ phúc thọ, hưởng thụ, nền âm đức."
        },
        {
          "id": "PD-TPTC-01",
          "pages": "84/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở PHÚC ĐỨC; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "PD-TPTC-02",
          "pages": "84/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng PHÚC ĐỨC: cục liên quan phúc thọ, hưởng thụ, nền âm đức được nâng rõ."
        },
        {
          "id": "PD-TPTC-03",
          "pages": "84/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về PHÚC ĐỨC (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên phúc thọ, hưởng thụ, nền âm đức."
        },
        {
          "id": "PD-DH-01",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ PHÚC ĐỨC miếu/vượng: lực thuận mở cho phúc thọ, hưởng thụ, nền âm đức; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PD-DH-02",
          "pages": "84/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ PHÚC ĐỨC hãm/bình: mặt khó lộ trước trên phúc thọ, hưởng thụ, nền âm đức; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "PD-VOID-01",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHÚC ĐỨC đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "PD-VOID-02",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHÚC ĐỨC tọa Không Vong mà thiếu cát tụ: phúc thọ, hưởng thụ, nền âm đức dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "PD-VOID-TUAN",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHÚC ĐỨC đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về phúc thọ, hưởng thụ, nền âm đức."
        },
        {
          "id": "PD-VOID-TRIET",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHÚC ĐỨC đúng cung Triệt Lộ Không Vong: đường liên quan phúc thọ, hưởng thụ, nền âm đức dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "PD-VTS-01",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "PHÚC ĐỨC an Tràng Sinh/Đế Vượng: khí cường trên phúc thọ, hưởng thụ, nền âm đức nếu không lạc Không Vong."
        },
        {
          "id": "PD-VTS-02",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "PHÚC ĐỨC an Quan Đới/Lâm Quan: khí trưởng thành — cửa phúc thọ, hưởng thụ, nền âm đức dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "PD-VTS-03",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHÚC ĐỨC an Mộc Dục/Suy: gần bại địa — phúc thọ, hưởng thụ, nền âm đức dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "PD-VTS-04",
          "pages": "84/170",
          "source": "VTL",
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
          "text": "PHÚC ĐỨC an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên phúc thọ, hưởng thụ, nền âm đức nếu thiếu cát miếu."
        },
        {
          "id": "PD-VTS-05",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHÚC ĐỨC an Thai/Dưỡng: khí đầu thai còn non trên phúc thọ, hưởng thụ, nền âm đức; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "PD-GIAP-01",
          "pages": "84/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp PHÚC ĐỨC: quý cách — hai bên kẹp nâng phúc thọ, hưởng thụ, nền âm đức."
        },
        {
          "id": "PD-GIAP-02",
          "pages": "84/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp PHÚC ĐỨC: kỳ cách — danh/đà nâng liên quan phúc thọ, hưởng thụ, nền âm đức."
        },
        {
          "id": "PD-GIAP-03",
          "pages": "84/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp PHÚC ĐỨC: văn khí/tên tuổi được nâng trên khung phúc thọ, hưởng thụ, nền âm đức."
        },
        {
          "id": "PD-GIAP-04",
          "pages": "84/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp PHÚC ĐỨC: quý/phú then cho phúc thọ, hưởng thụ, nền âm đức nếu không bị sát phá kèm."
        },
        {
          "id": "PD-GIAP-05",
          "pages": "84/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp PHÚC ĐỨC: quý cách — khí đế phủ kẹp ngoài ô PHÚC ĐỨC."
        },
        {
          "id": "PD-GIAP-06",
          "pages": "84/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp PHÚC ĐỨC: bại cục — cô độc/hao tổn đụng phúc thọ, hưởng thụ, nền âm đức."
        },
        {
          "id": "PD-GIAP-07",
          "pages": "84/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp PHÚC ĐỨC: bại cục — lửa kẹp ngoài, phúc thọ, hưởng thụ, nền âm đức dễ đứt đoạn."
        },
        {
          "id": "PD-GIAP-08",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà PHÚC ĐỨC có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "PD-VCD-01",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHÚC ĐỨC vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "PD-VCD-02",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHÚC ĐỨC vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên phúc thọ, hưởng thụ, nền âm đức."
        },
        {
          "id": "PD-THAN-01",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại PHÚC ĐỨC: dụng gắn vào phúc thọ, hưởng thụ, nền âm đức — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "PD-THAN-02",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại PHÚC ĐỨC mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên phúc thọ, hưởng thụ, nền âm đức bị nhân rõ"
        },
        {
          "id": "PD-GD-BASE-M",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận PHÚC ĐỨC: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ phúc thọ, hưởng thụ, nền âm đức — không đọc giống nữ."
        },
        {
          "id": "PD-GD-BASE-F",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận PHÚC ĐỨC: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ phúc thọ, hưởng thụ, nền âm đức — không đọc giống nam."
        },
        {
          "id": "PD-ST-01",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tử Vi thủ PHÚC ĐỨC: hưởng phúc an lạc : cùng Thiên Phủ suốt đời tốt lành ; cùng Phá Quân lo nghó buồn phiền ; cùng Thiên Cơ hưởng phúc chung thân ; gặp Dương Đà, Linh Hỏa, Không Kiếp phúc phận kém. [[PAGE:84]]"
        },
        {
          "id": "PD-ST-01S",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tử Vi"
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
          "text": "Tử Vi ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-02",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Dương thủ PHÚC ĐỨC: hoạ trung gặp phúc ; cùng Thái Âm vui sướng ; cùng Cự Môn lo phiền; cùng Thiên Lương an ổn ; gặp Dương Đà, Linh Hỏa, Không Kiếp suốt đời gặp chướng ngại."
        },
        {
          "id": "PD-ST-02S",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Dương"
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
          "text": "Thái Dương ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-03",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc thủ PHÚC ĐỨC: nhập miếu an nhiên hưởng phúc, hãm địa lo phiền ; cùng Phá Quân bôn tẩu ; cùng Thất Sát đau ốm lo phiền ; gặp Hỏa Linh tốt, gặp Tham Lang hay."
        },
        {
          "id": "PD-ST-03S",
          "pages": "84/170",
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
                "Địa Kiếp",
                "Hóa Kỵ"
              ]
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-03HM",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Vũ Khúc thủ PHÚC ĐỨC hãm địa: hãm địa lo phiền — trên phúc thọ, hưởng thụ, nền âm đức không kết phúc từ tên sao suông."
        },
        {
          "id": "PD-ST-03MV",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Vũ Khúc thủ PHÚC ĐỨC miếu/vượng: lực thuận mở trên phúc thọ, hưởng thụ, nền âm đức; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PD-ST-04",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Đồng thủ PHÚC ĐỨC: an ổn sung sướng ; cùng Cự Môn nhiều buồn hơn vui ; cùng Thiên Lương thanh nhàn ; cùng Thái Âm hưởng phúc."
        },
        {
          "id": "PD-ST-05",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Liêm Trinh thủ PHÚC ĐỨC: độc thủ đắc địa co1 mả cứu bấn lúc bí lại thông ; cùng Thiên Đồng vừa phúc vừa thọ ; Cùng Thiên Phủ an lạc ; cùng Phá Quân bất an thêm Dương Đà Linh hoả lao khổ suốt đồi."
        },
        {
          "id": "PD-ST-05S",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Liêm Trinh"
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
          "text": "Liêm Trinh ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-06",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Phủ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Phủ thủ PHÚC ĐỨC: an tĩnh hưởng phúc ; cùng Tử Vi an dật ; cùng Liêm Trinh thân an tâm bất an ; cùng Vũ Khúc tuổi Trẻ gian nan về sau mới nhàn nhã ; bị Dương Đà, Linh Hỏa, Không Kiếp lao khổ độ nhật."
        },
        {
          "id": "PD-ST-06S",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Phủ"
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
          "text": "Thiên Phủ ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-07",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tham Lang thủ PHÚC ĐỨC: lao tâm khổ tứ ; cùng Liêm Trinh phận mỏng ; cùng Tử Vi mãn niên nhàn tản."
        },
        {
          "id": "PD-ST-08",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cự Môn thủ PHÚC ĐỨC: lao lực bất an ; cùng Thái Dương vui buồn thất thất thường ; cùng Thiên cô lao tâm ; cùng Thiên Đồng hưởng phúc ; bị Dương Đà, Linh Hỏa, Không Kiếp cuộc đời hay lo."
        },
        {
          "id": "PD-ST-08S",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Cự Môn"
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
          "text": "Cự Môn ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-09",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Tướng thủ PHÚC ĐỨC: an dật hưởng phúc hữu thọ ; cùng Tử Vi khoái lạc ; cùng Thiên Cơ trong khi thiên hạ lo thì mình an ; cùng Thái dương phúc thọ song toàn thêm Dương đà, Linh hoả, Không Kiếp không được nhàn tĩnh."
        },
        {
          "id": "PD-ST-09S",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Tướng"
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
          "text": "Thiên Tướng ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-10",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thất Sát thủ PHÚC ĐỨC: nhập miếu hưởng phúc, hãm địa thêm Dương đà , Linh Hỏa lao tâm phí lực ; cùng Vũ Khúc bất an ; cùng Liêm Trinh tân khổ ; cùng Tử Vi trước vất vả sau an nhàn, cuối đời mới như ý toại tâm. Nữ Mệnh nếu có sao thất Sát đơn thủ Phúc Đức cung tất sẽ làm nô tỳ hay kỹ nữ."
        },
        {
          "id": "PD-ST-10S",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thất Sát"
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
          "text": "Thất Sát ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-10HM",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thất Sát thủ PHÚC ĐỨC hãm địa: hãm địa thêm Dương đà , Linh Hỏa lao tâm phí lực — trên phúc thọ, hưởng thụ, nền âm đức không kết phúc từ tên sao suông."
        },
        {
          "id": "PD-ST-10MV",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thất Sát thủ PHÚC ĐỨC miếu/vượng: lực thuận mở trên phúc thọ, hưởng thụ, nền âm đức; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PD-ST-10F",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thất Sát thủ PHÚC ĐỨC — nữ: Nữ Mệnh nếu có sao thất Sát đơn thủ Phúc Đức cung tất sẽ làm nô tỳ hay kỹ nữ"
        },
        {
          "id": "PD-ST-11",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ PHÚC ĐỨC: lao tâm phí lực ; cùng Vũ Khúc vất vả ; cùng Liêm Trinh chăm chỉ chòu khó; cùng Tử Vi an lạc thêm Dương đà , Linh Hỏa cuộc sống nhiều buồn lo."
        },
        {
          "id": "PD-ST-11S",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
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
          "text": "Phá Quân ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-12",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tả Phù thủ PHÚC ĐỨC: Tả Phụ được cát tinh trợ hưởng phúc ; độc thủ về già sung sướng gặp Dương đà, Linh Hỏa, không Kiếp khổ sổ."
        },
        {
          "id": "PD-ST-12S",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tả Phù"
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
          "text": "Tả Phù ở PHÚC ĐỨC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên phúc thọ, hưởng thụ, nền âm đức — giữ đúng mức sách, "
        },
        {
          "id": "PD-ST-13",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Hỏa Tinh thủ PHÚC ĐỨC: tuổi trẻ nếm trải cay đắng, vãn niên mới khá."
        },
        {
          "id": "PD-ST-14",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Linh Tinh thủ PHÚC ĐỨC: độc thủ vất vả long đong. Đoán của tiền nhân ta về cung Phúc Đức ra sao?"
        },
        {
          "id": "PD-GD-01",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Nữ mệnh Thất Sát đơn thủ Phúc Đức: VTL nói sẽ làm nô tỳ hay kỹ nữ"
        },
        {
          "id": "PD-GD-02",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nữ mệnh: Phúc Đức là cường cung then cùng Phu–Tử; Phúc xấu thì hưởng thụ/âm đức mỏng."
        },
        {
          "id": "PD-GD-03",
          "pages": "84/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận Phúc Đức: phúc thọ gắn công danh–tài; không đọc như nữ (Phu–Phúc–Tử)."
        },
        {
          "id": "PD-QNB-01",
          "pages": "15/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Địa Kiếp"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phúc Đức gặp Địa Kiếp/Không Vong: lang thang vô định."
        },
        {
          "id": "PD-QNB-02",
          "pages": "36/463",
          "source": "QNB",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sát tại Phúc Đức: họa của nó có chỗ được coi nhẹ hơn vài cung khác — vẫn phải đọc đủ."
        },
        {
          "id": "PD-QNB-03",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Phúc Đức khí xấu: lắm tai nhiều nạn."
        },
        {
          "id": "PD-QNB-04",
          "pages": "201/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thất Sát đơn thủ Phúc Đức — nữ nhân thiết kỵ, không phù hợp."
        },
        {
          "id": "PD-QNB-05",
          "pages": "451/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Văn Xương",
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Xương Khúc + cát ở Phúc Đức: ngọc tụ thiên hương — phúc văn dày."
        },
        {
          "id": "PD-QNB-06",
          "pages": "459/463",
          "source": "QNB",
          "when": {
            "requireAllGroups": [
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
          "text": "Kiếp Không lâm Phúc hướng: bần tiện."
        },
        {
          "id": "PD-QNB-07",
          "pages": "274/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Hóa Lộc",
              "Hóa Khoa"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Lộc–Khoa hội Phúc: hưởng thụ/âm đức được nâng nếu không sát."
        },
        {
          "id": "PD-QNB-08",
          "pages": "36/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tham Lang hãm ở Phúc: lao tâm khổ tứ — phúc mỏng."
        }
      ]
    },
    "PHỤ MẪU": {
      "note": "PHỤ MẪU — cha mẹ, ân dưỡng và hình khắc phụ mẫu. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "PM-BASE-01",
          "pages": "87/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận PHỤ MẪU: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ cha mẹ, ân dưỡng và hình khắc phụ mẫu."
        },
        {
          "id": "PM-TPTC-01",
          "pages": "87/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở PHỤ MẪU; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "PM-TPTC-02",
          "pages": "87/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng PHỤ MẪU: cục liên quan cha mẹ, ân dưỡng và hình khắc phụ mẫu được nâng rõ."
        },
        {
          "id": "PM-TPTC-03",
          "pages": "87/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về PHỤ MẪU (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên cha mẹ, ân dưỡng và hình khắc phụ mẫu."
        },
        {
          "id": "PM-DH-01",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ PHỤ MẪU miếu/vượng: lực thuận mở cho cha mẹ, ân dưỡng và hình khắc phụ mẫu; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PM-DH-02",
          "pages": "87/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ PHỤ MẪU hãm/bình: mặt khó lộ trước trên cha mẹ, ân dưỡng và hình khắc phụ mẫu; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "PM-VOID-01",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHỤ MẪU đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "PM-VOID-02",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHỤ MẪU tọa Không Vong mà thiếu cát tụ: cha mẹ, ân dưỡng và hình khắc phụ mẫu dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "PM-VOID-TUAN",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHỤ MẪU đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về cha mẹ, ân dưỡng và hình khắc phụ mẫu."
        },
        {
          "id": "PM-VOID-TRIET",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHỤ MẪU đúng cung Triệt Lộ Không Vong: đường liên quan cha mẹ, ân dưỡng và hình khắc phụ mẫu dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "PM-VTS-01",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "PHỤ MẪU an Tràng Sinh/Đế Vượng: khí cường trên cha mẹ, ân dưỡng và hình khắc phụ mẫu nếu không lạc Không Vong."
        },
        {
          "id": "PM-VTS-02",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "PHỤ MẪU an Quan Đới/Lâm Quan: khí trưởng thành — cửa cha mẹ, ân dưỡng và hình khắc phụ mẫu dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "PM-VTS-03",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHỤ MẪU an Mộc Dục/Suy: gần bại địa — cha mẹ, ân dưỡng và hình khắc phụ mẫu dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "PM-VTS-04",
          "pages": "87/170",
          "source": "VTL",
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
          "text": "PHỤ MẪU an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên cha mẹ, ân dưỡng và hình khắc phụ mẫu nếu thiếu cát miếu."
        },
        {
          "id": "PM-VTS-05",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHỤ MẪU an Thai/Dưỡng: khí đầu thai còn non trên cha mẹ, ân dưỡng và hình khắc phụ mẫu; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "PM-GIAP-01",
          "pages": "87/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp PHỤ MẪU: quý cách — hai bên kẹp nâng cha mẹ, ân dưỡng và hình khắc phụ mẫu."
        },
        {
          "id": "PM-GIAP-02",
          "pages": "87/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp PHỤ MẪU: kỳ cách — danh/đà nâng liên quan cha mẹ, ân dưỡng và hình khắc phụ mẫu."
        },
        {
          "id": "PM-GIAP-03",
          "pages": "87/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp PHỤ MẪU: văn khí/tên tuổi được nâng trên khung cha mẹ, ân dưỡng và hình khắc phụ mẫu."
        },
        {
          "id": "PM-GIAP-04",
          "pages": "87/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp PHỤ MẪU: quý/phú then cho cha mẹ, ân dưỡng và hình khắc phụ mẫu nếu không bị sát phá kèm."
        },
        {
          "id": "PM-GIAP-05",
          "pages": "87/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp PHỤ MẪU: quý cách — khí đế phủ kẹp ngoài ô PHỤ MẪU."
        },
        {
          "id": "PM-GIAP-06",
          "pages": "87/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp PHỤ MẪU: bại cục — cô độc/hao tổn đụng cha mẹ, ân dưỡng và hình khắc phụ mẫu."
        },
        {
          "id": "PM-GIAP-07",
          "pages": "87/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp PHỤ MẪU: bại cục — lửa kẹp ngoài, cha mẹ, ân dưỡng và hình khắc phụ mẫu dễ đứt đoạn."
        },
        {
          "id": "PM-GIAP-08",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà PHỤ MẪU có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "PM-VCD-01",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "PHỤ MẪU vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "PM-VCD-02",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "PHỤ MẪU vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên cha mẹ, ân dưỡng và hình khắc phụ mẫu."
        },
        {
          "id": "PM-THAN-01",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại PHỤ MẪU: dụng gắn vào cha mẹ, ân dưỡng và hình khắc phụ mẫu — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "PM-THAN-02",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại PHỤ MẪU mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên cha mẹ, ân dưỡng và hình khắc phụ mẫu bị nhân rõ"
        },
        {
          "id": "PM-GD-BASE-M",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận PHỤ MẪU: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ cha mẹ, ân dưỡng và hình khắc phụ mẫu — không đọc giống nữ."
        },
        {
          "id": "PM-GD-BASE-F",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận PHỤ MẪU: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ cha mẹ, ân dưỡng và hình khắc phụ mẫu — không đọc giống nam."
        },
        {
          "id": "PM-ST-01",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tử Vi thủ PHỤ MẪU: không khắc phụ mẫu: cùng Thiên Phủ cũng không khắc; bị Dương Đà, Linh Hỏa, Không Kiếp và các ác sát hình khắc; cùng Thiên Đồng tốt; cùng tham lang vô ác sát không sao; cung Phá Quân khắc sốm."
        },
        {
          "id": "PM-ST-01S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tử Vi"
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
          "text": "Tử Vi ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-02",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Cơ thủ PHỤ MẪU: miếu địa tốt, hãm địa ngộ Không Kiếp, Dương Đà là con nuôi, hoặc ổ với mẹ có Dương Đà cùng Thiên Lương, Thiên Đồng tốt miễn là không gặp thêm ác sát tinh: cùng Cự Môn tảo khắc"
        },
        {
          "id": "PM-ST-02S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Cơ"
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
          "text": "Thiên Cơ ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-02HM",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thiên Cơ thủ PHỤ MẪU hãm địa: hãm địa ngộ Không Kiếp, Dương Đà là con nuôi, hoặc ổ với mẹ có Dương Đà cùng Thiên Lương, Thiên Đ — trên cha mẹ, ân dưỡng và hình khắc phụ mẫu không kết phúc từ tên sao suông."
        },
        {
          "id": "PM-ST-02MV",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Cơ thủ PHỤ MẪU miếu/vượng: lực thuận mở trên cha mẹ, ân dưỡng và hình khắc phụ mẫu; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PM-ST-03",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Dương thủ PHỤ MẪU: hãm địa khắc cha thêm Dương Đà, Linh Hỏa, Không Kiếp tảo khắc cả cha lẫn mẹ: cùng thái âm nếu không bị Dương Đà tấu hộp thì phụ mẫu song toàn; cùng Cự Môn tảo khắc"
        },
        {
          "id": "PM-ST-03S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Dương"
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
          "text": "Thái Dương ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-03HM",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thái Dương thủ PHỤ MẪU hãm địa: hãm địa khắc cha thêm Dương Đà, Linh Hỏa, Không Kiếp tảo khắc cả cha lẫn mẹ: cùng thái âm nếu khô — trên cha mẹ, ân dưỡng và hình khắc phụ mẫu không kết phúc từ tên sao suông."
        },
        {
          "id": "PM-ST-04",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Đồng thủ PHỤ MẪU: độc thủ miếu vượng tốt thêm Tứ Sát có cha mẹ nuôi: cùng Cự Môn bất hoà với cha mẹ : cùng thái Âm phụ mẫu song toàn bị Dương Đà, Linh Hỏa, Không Kiếp phụ mẫu bất toàn."
        },
        {
          "id": "PM-ST-04S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Đồng"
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
          "text": "Thiên Đồng ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-04MV",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Đồng thủ PHỤ MẪU miếu/vượng: lực thuận mở trên cha mẹ, ân dưỡng và hình khắc phụ mẫu; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PM-ST-05",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Phủ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Phủ thủ PHỤ MẪU: phụ mẫu song toàn ; cùng Tử Vi tốt: cùng Vũ Khắc Liêm Trinh miếu vượng tốt ; bị Dương Đa,ø Linh Hoa,û Không Kiếp khắc cha me."
        },
        {
          "id": "PM-ST-05S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Phủ"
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
          "text": "Thiên Phủ ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-05MV",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Phủ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Phủ thủ PHỤ MẪU miếu/vượng: lực thuận mở trên cha mẹ, ân dưỡng và hình khắc phụ mẫu; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PM-ST-06",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Âm thủ PHỤ MẪU: miếu vượng tốt : bị Dương Đa,ø Linh Hoa,û Không Kiếp khắc cha mẹ."
        },
        {
          "id": "PM-ST-06S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Âm"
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
          "text": "Thái Âm ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-06MV",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Âm thủ PHỤ MẪU miếu/vượng: lực thuận mở trên cha mẹ, ân dưỡng và hình khắc phụ mẫu; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PM-ST-07",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tham Lang thủ PHỤ MẪU: hãm làm con nuôi hoặc ổ với dượng ghẻ : cùng Liêm Trinh hãm xa rồi cha mẹ : cùng Tử Vi tốt ."
        },
        {
          "id": "PM-ST-08",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cự Môn thủ PHỤ MẪU: hãm địa khắc : cùng Thái Dương bất hoà ; bị Dương Đà, Linh Hỏa, Không Kiếp phụ mẫu bất chu toàn. [[PAGE:87]]"
        },
        {
          "id": "PM-ST-08S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Cự Môn"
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
          "text": "Cự Môn ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-08HM",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Cự Môn thủ PHỤ MẪU hãm địa: hãm địa khắc : cùng Thái Dương bất hoà — trên cha mẹ, ân dưỡng và hình khắc phụ mẫu không kết phúc từ tên sao suông."
        },
        {
          "id": "PM-ST-09",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Tướng thủ PHỤ MẪU: ổ miếu địa tốt : cùng Tử Vi tốt : cùng lieõm Trinh hình khắc: bị Tứ Sát xấu."
        },
        {
          "id": "PM-ST-09S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Tướng"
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
          "text": "Thiên Tướng ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-09MV",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Tướng thủ PHỤ MẪU miếu/vượng: lực thuận mở trên cha mẹ, ân dưỡng và hình khắc phụ mẫu; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PM-ST-10",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Lương thủ PHỤ MẪU: hãm địa bị Tứ Sát vào viện mồ còi nếu không thì phải đi làm con nuôi mới tránh được hình sát phụ mẫu ."
        },
        {
          "id": "PM-ST-10S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Lương"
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
          "text": "Thiên Lương ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-10HM",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thiên Lương thủ PHỤ MẪU hãm địa: hãm địa bị Tứ Sát vào viện mồ còi nếu không thì phải đi làm con nuôi mới tránh được hình sát phụ — trên cha mẹ, ân dưỡng và hình khắc phụ mẫu không kết phúc từ tên sao suông."
        },
        {
          "id": "PM-ST-11",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thất Sát thủ PHỤ MẪU: cô độc : cùng Vũ Khúc khắc :cùng Liêm Trinh hình."
        },
        {
          "id": "PM-ST-12",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ PHỤ MẪU: sốm xa gia đình bố mẹ mới tránh khỏi hình khắc: chỉ có Tử Vi mới giải được."
        },
        {
          "id": "PM-ST-13",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Xương thủ PHỤ MẪU: nhập miếu tốt ; gặp Tứ Sát, Dương Đa,ø Linh Hỏa làm con hai họ."
        },
        {
          "id": "PM-ST-13S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Xương"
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
          "text": "Văn Xương ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-13MV",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Xương thủ PHỤ MẪU miếu/vượng: lực thuận mở trên cha mẹ, ân dưỡng và hình khắc phụ mẫu; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PM-ST-14",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Khúc thủ PHỤ MẪU: độc phủ nhập miếu tốt : bị Dương Đà, Linh Hỏa phụ mẫu bất chu toàn."
        },
        {
          "id": "PM-ST-14S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Khúc"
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
          "text": "Văn Khúc ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-14MV",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Khúc thủ PHỤ MẪU miếu/vượng: lực thuận mở trên cha mẹ, ân dưỡng và hình khắc phụ mẫu; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "PM-ST-15",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Hữu Bật thủ PHỤ MẪU: độc thủ cũng như tả phụ."
        },
        {
          "id": "PM-ST-16",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Lộc Tồn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Lộc Tồn thủ PHỤ MẪU: tốt nếu bị Tứ Sát cha mẹ làm ăn lụn bại lúc mình còn nhỏ."
        },
        {
          "id": "PM-ST-16S",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Lộc Tồn"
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
          "text": "Lộc Tồn ở PHỤ MẪU mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên cha mẹ, ân dưỡng và hình khắc phụ mẫu — giữ đúng mức sách, "
        },
        {
          "id": "PM-ST-17",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Đà La thủ PHỤ MẪU: tuổi trẻ đã hình khắc phụ mẫu."
        },
        {
          "id": "PM-ST-18",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hỏa Tinh thủ PHỤ MẪU: có khắc, được cát tinh phù trợ bình hoà."
        },
        {
          "id": "PM-ST-19",
          "pages": "87/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Linh Tinh thủ PHỤ MẪU: có khắc."
        },
        {
          "id": "PM-GD-01",
          "pages": "77/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận Phụ Mẫu: hình khắc/ân dưỡng cha mẹ gắn tổ nghiệp — đối chiếu Điền/Tài."
        },
        {
          "id": "PM-GD-02",
          "pages": "77/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận Phụ Mẫu: vẫn xem ân dưỡng; không lấy Phụ làm cường cung then như Phu–Phúc–Tử."
        },
        {
          "id": "PM-QNB-01",
          "pages": "4/463",
          "source": "QNB",
          "when": {
            "requireAllGroups": [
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
          "text": "Hung tinh hội Phụ Mẫu: hình khắc cha mẹ, dễ phạt/thương, có cửa phát tán tổ."
        },
        {
          "id": "PM-QNB-02",
          "pages": "17/463",
          "source": "QNB",
          "when": {"anyStarsTptc":["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Hung tinh giao hội Tướng Mạo/Phụ Mẫu: thương hình kỳ diện — phụ mẫu/dung mạo bị khắc."
        },
        {
          "id": "PM-QNB-03",
          "pages": "36/463",
          "source": "QNB",
          "when": {"anyStars":["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Sát tại Phụ Mẫu: bị từ mặt — cắt đứt tình nghĩa cha mẹ–con cái."
        },
        {
          "id": "PM-QNB-04",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Phụ Mẫu khí xấu: hình khắc, có pha tướng."
        },
        {
          "id": "PM-QNB-05",
          "pages": "132/463",
          "source": "QNB",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Quyết đại hạn: dương nam âm nữ khởi thuận từ cung trước Mệnh (Phụ Mẫu) — dùng khi luận hạn, không xóa luận gốc cung."
        }
      ]
    },
    "NÔ BỘC": {
      "note": "NÔ BỘC — bạn bè, thuộc hạ, người đi cùng. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "NB-BASE-01",
          "pages": "88/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận NÔ BỘC: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ bạn bè, thuộc hạ, người đi cùng."
        },
        {
          "id": "NB-TPTC-01",
          "pages": "88/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở NÔ BỘC; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "NB-TPTC-02",
          "pages": "88/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng NÔ BỘC: cục liên quan bạn bè, thuộc hạ, người đi cùng được nâng rõ."
        },
        {
          "id": "NB-TPTC-03",
          "pages": "88/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về NÔ BỘC (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên bạn bè, thuộc hạ, người đi cùng."
        },
        {
          "id": "NB-DH-01",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ NÔ BỘC miếu/vượng: lực thuận mở cho bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-DH-02",
          "pages": "88/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ NÔ BỘC hãm/bình: mặt khó lộ trước trên bạn bè, thuộc hạ, người đi cùng; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "NB-VOID-01",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "NÔ BỘC đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "NB-VOID-02",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "NÔ BỘC tọa Không Vong mà thiếu cát tụ: bạn bè, thuộc hạ, người đi cùng dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "NB-VOID-TUAN",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "NÔ BỘC đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về bạn bè, thuộc hạ, người đi cùng."
        },
        {
          "id": "NB-VOID-TRIET",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "NÔ BỘC đúng cung Triệt Lộ Không Vong: đường liên quan bạn bè, thuộc hạ, người đi cùng dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "NB-VTS-01",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "NÔ BỘC an Tràng Sinh/Đế Vượng: khí cường trên bạn bè, thuộc hạ, người đi cùng nếu không lạc Không Vong."
        },
        {
          "id": "NB-VTS-02",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "NÔ BỘC an Quan Đới/Lâm Quan: khí trưởng thành — cửa bạn bè, thuộc hạ, người đi cùng dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "NB-VTS-03",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "NÔ BỘC an Mộc Dục/Suy: gần bại địa — bạn bè, thuộc hạ, người đi cùng dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "NB-VTS-04",
          "pages": "88/170",
          "source": "VTL",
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
          "text": "NÔ BỘC an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên bạn bè, thuộc hạ, người đi cùng nếu thiếu cát miếu."
        },
        {
          "id": "NB-VTS-05",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "NÔ BỘC an Thai/Dưỡng: khí đầu thai còn non trên bạn bè, thuộc hạ, người đi cùng; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "NB-GIAP-01",
          "pages": "88/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp NÔ BỘC: quý cách — hai bên kẹp nâng bạn bè, thuộc hạ, người đi cùng."
        },
        {
          "id": "NB-GIAP-02",
          "pages": "88/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp NÔ BỘC: kỳ cách — danh/đà nâng liên quan bạn bè, thuộc hạ, người đi cùng."
        },
        {
          "id": "NB-GIAP-03",
          "pages": "88/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp NÔ BỘC: văn khí/tên tuổi được nâng trên khung bạn bè, thuộc hạ, người đi cùng."
        },
        {
          "id": "NB-GIAP-04",
          "pages": "88/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp NÔ BỘC: quý/phú then cho bạn bè, thuộc hạ, người đi cùng nếu không bị sát phá kèm."
        },
        {
          "id": "NB-GIAP-05",
          "pages": "88/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp NÔ BỘC: quý cách — khí đế phủ kẹp ngoài ô NÔ BỘC."
        },
        {
          "id": "NB-GIAP-06",
          "pages": "88/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp NÔ BỘC: bại cục — cô độc/hao tổn đụng bạn bè, thuộc hạ, người đi cùng."
        },
        {
          "id": "NB-GIAP-07",
          "pages": "88/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp NÔ BỘC: bại cục — lửa kẹp ngoài, bạn bè, thuộc hạ, người đi cùng dễ đứt đoạn."
        },
        {
          "id": "NB-GIAP-08",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà NÔ BỘC có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "NB-VCD-01",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "NÔ BỘC vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "NB-VCD-02",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "NÔ BỘC vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên bạn bè, thuộc hạ, người đi cùng."
        },
        {
          "id": "NB-THAN-01",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại NÔ BỘC: dụng gắn vào bạn bè, thuộc hạ, người đi cùng — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "NB-THAN-02",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại NÔ BỘC mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên bạn bè, thuộc hạ, người đi cùng bị nhân rõ"
        },
        {
          "id": "NB-GD-BASE-M",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận NÔ BỘC: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ bạn bè, thuộc hạ, người đi cùng — không đọc giống nữ."
        },
        {
          "id": "NB-GD-BASE-F",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận NÔ BỘC: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ bạn bè, thuộc hạ, người đi cùng — không đọc giống nam."
        },
        {
          "id": "NB-ST-01",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tử Vi thủ NÔ BỘC: đắc lực sinh tài; Kinh Dương, Đà La, Linh Hỏa chỉ gặp toàn bọn láo khoét : bị Không Kiếp dễ chiêu oán thù phản bội."
        },
        {
          "id": "NB-ST-01S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tử Vi"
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
          "text": "Tử Vi ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-02",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Cơ thủ NÔ BỘC: miếu địa vượng chủ, hãm cung oán chủ ; cùng Thái Âm rong choi lười nhác ; bi Kinh Đà, Linh Hỏa, Kiếp Không gặp toàn loại phản phúc khó chôi."
        },
        {
          "id": "NB-ST-02S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Cơ"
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
          "text": "Thiên Cơ ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-02MV",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Cơ thủ NÔ BỘC miếu/vượng: lực thuận mở trên bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-ST-03",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Dương thủ NÔ BỘC: nhập miếu vượng chủ ; cùng Cự Môn dễ bị oán ; Dương Đà, Linh Hỏa, Kiếp Không luôn luôn bị phản."
        },
        {
          "id": "NB-ST-03S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Dương"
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
          "text": "Thái Dương ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-03MV",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Dương thủ NÔ BỘC miếu/vượng: lực thuận mở trên bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-ST-04",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Vũ Khúc thủ NÔ BỘC: miếu địa hô một tiếng cả trăm người thưa ; cùng Thiên Phủ càng nhiều gia nhân ; cùng Thất Sát bội chủ ; cùng Tham Lang chẳng giúp ích được việc gì."
        },
        {
          "id": "NB-ST-04MV",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Vũ Khúc thủ NÔ BỘC miếu/vượng: lực thuận mở trên bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-ST-05",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Đồng thủ NÔ BỘC: đắc lực ; cùng Thái Âm càng hay ; bị Dương Đà, Không Kiếp phản chủ."
        },
        {
          "id": "NB-ST-05S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Đồng"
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
          "text": "Thiên Đồng ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-06",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Liêm Trinh thủ NÔ BỘC: hãm địa gia nhân hay phản ; đắc địa nhất hô bách ứng ; cùng Thất Sát bội chủ ; bị Dương Đà, Linh Hỏa lường gạt."
        },
        {
          "id": "NB-ST-06S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Liêm Trinh"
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
          "text": "Liêm Trinh ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-06HM",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Liêm Trinh thủ NÔ BỘC hãm địa: hãm địa gia nhân hay phản — trên bạn bè, thuộc hạ, người đi cùng không kết phúc từ tên sao suông."
        },
        {
          "id": "NB-ST-07",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thái Âm thủ NÔ BỘC: miếu địa nhiều kẻ hầu người hạ cùng Thái Dương càng hay ; cùng Thiên Cơ rất phường vô dụng."
        },
        {
          "id": "NB-ST-07MV",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Âm thủ NÔ BỘC miếu/vượng: lực thuận mở trên bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-ST-08",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Phủ"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thiên Phủ thủ NÔ BỘC: nhất hô bách nặc ; cùng Tử Vi giúp chủ ; cùng Vũ Khúc gia nhân nhiều."
        },
        {
          "id": "NB-ST-09",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thiên Lương thủ NÔ BỘC: nhiều gia nhân ; cùng Thiên Đồng người thuộc hạ biết bảo vệ chủ ; cùng Thiên Cơ gia nhân kém trung thành."
        },
        {
          "id": "NB-ST-10",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thất Sát thủ NÔ BỘC: khi lăng chủ, có gia nhân rình rập để trợm cướp của chủ ; cùng Vũ Khúc phản chủ ; cùng Liêm Trinh bất đắc lực, bị Dương Đà, Linh Hỏa, Kiếp Không phải hết sức cẩn thận về kẻ ăn người làm. [[PAGE:88]]"
        },
        {
          "id": "NB-ST-10S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thất Sát"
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
          "text": "Thất Sát ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-11",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ NÔ BỘC: nhập miếu gia nhân đắc lực, hãm địa chiêu oán bội chủ ; cùng Vũ Khúc hay phản ; cùng Tử Vi tốt ; cùng Dương Đà, Hỏa Linh Không Kiếp nguy hiểm."
        },
        {
          "id": "NB-ST-11S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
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
          "text": "Phá Quân ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-11HM",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Phá Quân thủ NÔ BỘC hãm địa: hãm địa chiêu oán bội chủ — trên bạn bè, thuộc hạ, người đi cùng không kết phúc từ tên sao suông."
        },
        {
          "id": "NB-ST-11MV",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Phá Quân thủ NÔ BỘC miếu/vượng: lực thuận mở trên bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-ST-12",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Xương thủ NÔ BỘC: nhập miếu đơn thủ đắc lực trợ chủ ; thêm Dương Đà, Linh Hỏa phản chủ."
        },
        {
          "id": "NB-ST-12S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Xương"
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
          "text": "Văn Xương ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-12MV",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Xương thủ NÔ BỘC miếu/vượng: lực thuận mở trên bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-ST-13",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Văn Khúc thủ NÔ BỘC: miếu địa đắc lực ; hãm cung thêm Dương Đà, Linh Hỏa oán chủ đào tẩu."
        },
        {
          "id": "NB-ST-13S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Khúc"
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
          "text": "Văn Khúc ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-13MV",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Khúc thủ NÔ BỘC miếu/vượng: lực thuận mở trên bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-ST-14",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Tả Phù thủ NÔ BỘC: Tả Phụ độc thủ nhất hô bách ứng kèm với Tử Sát tối kỵ."
        },
        {
          "id": "NB-ST-15",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Hữu Bật thủ NÔ BỘC: độc thủ nhiều gia nhân ; gặp Dương Đà, Linh Hỏa, Không Kiếp phản bội ăn trợm rồi trốn."
        },
        {
          "id": "NB-ST-15S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Hữu Bật"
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
          "text": "Hữu Bật ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-16",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Lộc Tồn"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Lộc Tồn thủ NÔ BỘC: thuộc hạ nhiều, biết bảo vệ chủ, thấy Tứ Sát Hao toàn lũ ăn hại."
        },
        {
          "id": "NB-ST-16S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Lộc Tồn"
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
          "text": "Lộc Tồn ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-17",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình Dương thủ NÔ BỘC: bội chủ, chiêu oán, bất đắc lực."
        },
        {
          "id": "NB-ST-17S",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Kình Dương"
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
          "text": "Kình Dương ở NÔ BỘC mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bạn bè, thuộc hạ, người đi cùng — giữ đúng mức sách, "
        },
        {
          "id": "NB-ST-18",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Đà La thủ NÔ BỘC: oán chủ, nếu nhập miếu mới bốt xấu."
        },
        {
          "id": "NB-ST-18MV",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Đà La thủ NÔ BỘC miếu/vượng: lực thuận mở trên bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-ST-19",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hỏa Tinh thủ NÔ BỘC: độc thủ dễ chiêu oán."
        },
        {
          "id": "NB-ST-20",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Linh Tinh thủ NÔ BỘC: nhập miếu tốt, hãm địa hỏng."
        },
        {
          "id": "NB-ST-20HM",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Linh Tinh thủ NÔ BỘC hãm địa: hãm địa hỏng — trên bạn bè, thuộc hạ, người đi cùng không kết phúc từ tên sao suông."
        },
        {
          "id": "NB-ST-20MV",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Linh Tinh thủ NÔ BỘC miếu/vượng: lực thuận mở trên bạn bè, thuộc hạ, người đi cùng; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "NB-PHU-01",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hồng Loan",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm NÔ BỘC: Nô cung Hoa Cái, Hồng, Đào / Cùng là Phụ Bật chiếu vào cho nên"
        },
        {
          "id": "NB-PHU-02",
          "pages": "88/170",
          "source": "VTL",
          "when": {"anyStars":["Thái Dương","Thái Âm"]},
          "requireHam": true,
          "severity": "hung",
          "text": "Phú nôm NÔ BỘC: Con em lúc ở lúc đi / Bởi sao Nhật Nguyệt hãm vì Nô cung"
        },
        {
          "id": "NB-PHU-03",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đào Hoa",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm NÔ BỘC: Đào Hoa Nô lại tương phùng / Dối chồng mang tiếng bất trung ưu phiền."
        },
        {
          "id": "NB-PHU-04",
          "pages": "88/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm NÔ BỘC: Cung Nô mà có Hóa Quyền / Aét rằng vợ lẽ cướp quyền chính thê."
        },
        {
          "id": "NB-PHU-05",
          "pages": "88/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm NÔ BỘC: Dương Đà kỵ Phá hãm bên / Bạn bè tôi tố đảo điên khó lường."
        },
        {
          "id": "NB-GD-01",
          "pages": "77/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận Nô Bộc: thuộc hạ/bạn đi cùng gắn Quan–Tài khi xuất ngoại."
        },
        {
          "id": "NB-GD-02",
          "pages": "77/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận Nô Bộc: bạn bè/thuộc hạ; vẫn phụ sau Phu–Phúc–Tử."
        },
        {
          "id": "NB-QNB-01",
          "pages": "36/463",
          "source": "QNB",
          "when": {"anyStars":["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Sát tại Nô Bộc: kẻ dưới thường xuyên oán trách."
        },
        {
          "id": "NB-QNB-02",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Nô Bộc khí xấu: bị dưới chê bai, oán trách rồi bỏ đi."
        },
        {
          "id": "NB-QNB-03",
          "pages": "458/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Hóa Quyền",
              "Hóa Lộc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Quyền–Lộc cát tinh dồn Nô Bộc: quan quý cũng phải bôn ba."
        },
        {
          "id": "NB-QNB-04",
          "pages": "456/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Tả Phù",
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tả Hữu giúp khung thuộc hạ/bạn bè: dễ được người theo nếu không sát."
        }
      ]
    },
    "ĐIỀN TRẠCH": {
      "note": "ĐIỀN TRẠCH — nhà cửa, đất đai, cơ nghiệp. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "DT-BASE-01",
          "pages": "89/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận ĐIỀN TRẠCH: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ nhà cửa, đất đai, cơ nghiệp."
        },
        {
          "id": "DT-TPTC-01",
          "pages": "89/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở ĐIỀN TRẠCH; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "DT-TPTC-02",
          "pages": "89/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng ĐIỀN TRẠCH: cục liên quan nhà cửa, đất đai, cơ nghiệp được nâng rõ."
        },
        {
          "id": "DT-TPTC-03",
          "pages": "89/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về ĐIỀN TRẠCH (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên nhà cửa, đất đai, cơ nghiệp."
        },
        {
          "id": "DT-DH-01",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở cho nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-DH-02",
          "pages": "89/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ ĐIỀN TRẠCH hãm/bình: mặt khó lộ trước trên nhà cửa, đất đai, cơ nghiệp; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "DT-VOID-01",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "ĐIỀN TRẠCH đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "DT-VOID-02",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "ĐIỀN TRẠCH tọa Không Vong mà thiếu cát tụ: nhà cửa, đất đai, cơ nghiệp dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "DT-VOID-TUAN",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "ĐIỀN TRẠCH đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về nhà cửa, đất đai, cơ nghiệp."
        },
        {
          "id": "DT-VOID-TRIET",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "ĐIỀN TRẠCH đúng cung Triệt Lộ Không Vong: đường liên quan nhà cửa, đất đai, cơ nghiệp dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "DT-VTS-01",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "ĐIỀN TRẠCH an Tràng Sinh/Đế Vượng: khí cường trên nhà cửa, đất đai, cơ nghiệp nếu không lạc Không Vong."
        },
        {
          "id": "DT-VTS-02",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "ĐIỀN TRẠCH an Quan Đới/Lâm Quan: khí trưởng thành — cửa nhà cửa, đất đai, cơ nghiệp dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "DT-VTS-03",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "ĐIỀN TRẠCH an Mộc Dục/Suy: gần bại địa — nhà cửa, đất đai, cơ nghiệp dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "DT-VTS-04",
          "pages": "89/170",
          "source": "VTL",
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
          "text": "ĐIỀN TRẠCH an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên nhà cửa, đất đai, cơ nghiệp nếu thiếu cát miếu."
        },
        {
          "id": "DT-VTS-05",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "ĐIỀN TRẠCH an Thai/Dưỡng: khí đầu thai còn non trên nhà cửa, đất đai, cơ nghiệp; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "DT-GIAP-01",
          "pages": "89/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp ĐIỀN TRẠCH: quý cách — hai bên kẹp nâng nhà cửa, đất đai, cơ nghiệp."
        },
        {
          "id": "DT-GIAP-02",
          "pages": "89/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp ĐIỀN TRẠCH: kỳ cách — danh/đà nâng liên quan nhà cửa, đất đai, cơ nghiệp."
        },
        {
          "id": "DT-GIAP-03",
          "pages": "89/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp ĐIỀN TRẠCH: văn khí/tên tuổi được nâng trên khung nhà cửa, đất đai, cơ nghiệp."
        },
        {
          "id": "DT-GIAP-04",
          "pages": "89/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp ĐIỀN TRẠCH: quý/phú then cho nhà cửa, đất đai, cơ nghiệp nếu không bị sát phá kèm."
        },
        {
          "id": "DT-GIAP-05",
          "pages": "89/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp ĐIỀN TRẠCH: quý cách — khí đế phủ kẹp ngoài ô ĐIỀN TRẠCH."
        },
        {
          "id": "DT-GIAP-06",
          "pages": "89/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp ĐIỀN TRẠCH: bại cục — cô độc/hao tổn đụng nhà cửa, đất đai, cơ nghiệp."
        },
        {
          "id": "DT-GIAP-07",
          "pages": "89/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp ĐIỀN TRẠCH: bại cục — lửa kẹp ngoài, nhà cửa, đất đai, cơ nghiệp dễ đứt đoạn."
        },
        {
          "id": "DT-GIAP-08",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà ĐIỀN TRẠCH có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "DT-VCD-01",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "ĐIỀN TRẠCH vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "DT-VCD-02",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "ĐIỀN TRẠCH vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên nhà cửa, đất đai, cơ nghiệp."
        },
        {
          "id": "DT-THAN-01",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại ĐIỀN TRẠCH: dụng gắn vào nhà cửa, đất đai, cơ nghiệp — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "DT-THAN-02",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại ĐIỀN TRẠCH mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên nhà cửa, đất đai, cơ nghiệp bị nhân rõ"
        },
        {
          "id": "DT-GD-BASE-M",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận ĐIỀN TRẠCH: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ nhà cửa, đất đai, cơ nghiệp — không đọc giống nữ."
        },
        {
          "id": "DT-GD-BASE-F",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận ĐIỀN TRẠCH: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ nhà cửa, đất đai, cơ nghiệp — không đọc giống nam."
        },
        {
          "id": "DT-ST-01",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tử Vi thủ ĐIỀN TRẠCH: ruộng vườn tốt tươi ; bị Hỏa Linh, Dương Đà, Không Kiếp lúc còn lúc bán ; cùng Phá Quân dễ phá tổ nghiệp ; cùng Thiên Đồng xây dựng gia nghiệp nếu hội Tả Hữu, Xương Khúc."
        },
        {
          "id": "DT-ST-01S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tử Vi"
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
          "text": "Tử Vi ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-02",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Cơ thủ ĐIỀN TRẠCH: tự mình gây dựng nhà cửa không được hưởng của tiên tổ ; cùng Cự Môn tại Mão cung nhiều ruộng vườn nhà cửa ; ổ Dậu cung thường không giữ nổi nghiệp ông cha, trước lớn sau nhỏ ; cùng Thiên Lương đứng tuổi sẽ giàu ; cùng Thái Âm tốt."
        },
        {
          "id": "DT-ST-03",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Dương thủ ĐIỀN TRẠCH: nhập miếu thừa hưởng tổ nghiệp ; cùng Thái Âm thêm sao tốt ruộng vườn nhà cửa nhiều ; cùng Cự Môn ổ Dần cung rất vượng ; ổ Thân Cung làm hư tổ nghiệp ; Thái Dương cư hãm địa lại gặp Dương Đà, Linh Hỏa, Kiếp Không chẳng có tấc đất cắm dùi."
        },
        {
          "id": "DT-ST-03S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Dương"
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
          "text": "Thái Dương ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-03HM",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thái Dương thủ ĐIỀN TRẠCH hãm địa: hãm địa lại gặp Dương Đà, Linh Hỏa, Kiếp Không chẳng có tấc đất cắm dùi — trên nhà cửa, đất đai, cơ nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "DT-ST-03MV",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Dương thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở trên nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-ST-04",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc thủ ĐIỀN TRẠCH: đôn cư vượng địa được hưởng di sản lớn của ông cha ; hãm địa phá nghiệp ; cùng Phá Quân đại hao bán hết của cải của tổ tiên ; cùng Thiên Tướng phá rồi mới lập lại ; [[PAGE:89]] cùng Thiên Phủ gìn giữ gia nghiệp ; Vũ Khúc gặp hai sao Hỏa, Linh ổ Điền Trạch cực tốt, ruộng vườn v…"
        },
        {
          "id": "DT-ST-04S",
          "pages": "89/170",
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
                "Địa Kiếp",
                "Hóa Kỵ"
              ]
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-04HM",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Vũ Khúc thủ ĐIỀN TRẠCH hãm địa: hãm địa phá nghiệp — trên nhà cửa, đất đai, cơ nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "DT-ST-05",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thiên Đồng thủ ĐIỀN TRẠCH: trước ít sau nhiều ; cùng Cự Môn kém ; cùng Thái Âm nhập miếu gia cư đồ sợ ; cùng Thiên Lương bình thường ; gặp Dương Đà, Linh Hỏa, Không Kiếp chẳng bao giồ có nhà cửa."
        },
        {
          "id": "DT-ST-05S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Đồng"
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
          "text": "Thiên Đồng ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-05MV",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Đồng thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở trên nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-ST-06",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Liêm Trinh thủ ĐIỀN TRẠCH: phá tổ nghiệp ; cùng Tham Lang gìn giữ không được bao lâu ; cùng Thất Sát tự gây dựng ; cùng Thiên Phủ thành gia nghiệp."
        },
        {
          "id": "DT-ST-07",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Phủ"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Phủ thủ ĐIỀN TRẠCH: nhiều đất cát vườn ruộng ; cùng Tử Vi càng hay ; cùng Liêm Trinh, Vũ Khúc biết bảo vệ gia nghiệp."
        },
        {
          "id": "DT-ST-08",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Âm thủ ĐIỀN TRẠCH: nhập miếu nhà cao cửa rộng ; hãm địa thêm Dương Đà, Linh Hỏa suốt đời lêu bêu ; cùng Thiên Cơ tự tay gây dựng ; cùng Tả Hữu, Quyền Lộc hay Lộc Tồn nhiều ruộng vườn."
        },
        {
          "id": "DT-ST-08S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Âm"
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
          "text": "Thái Âm ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-08HM",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thái Âm thủ ĐIỀN TRẠCH hãm địa: hãm địa thêm Dương Đà, Linh Hỏa suốt đời lêu bêu — trên nhà cửa, đất đai, cơ nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "DT-ST-08MV",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thái Âm thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở trên nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-ST-09",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tham Lang thủ ĐIỀN TRẠCH: hãm phá tổ nghiệp ; miếu vượng về sau mới hay ; cùng Liêm Trinh tầm thường, Tham Lang gặp Hỏa hoặc Linh Tinh cực tốt nhưng hãy cẩn thận sẽ bị cháy nhà."
        },
        {
          "id": "DT-ST-09MV",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Tham Lang"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tham Lang thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở trên nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-ST-10",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cự Môn thủ ĐIỀN TRẠCH: miếu vượng hoạnh phát, hãm địa sẽ khốn khổ vì chuyện nhà cửa ruộng vườn ; cùng Thái Dương hãm địa đỗ hại ; gặp Tứ Sát không đất cắm dùi."
        },
        {
          "id": "DT-ST-10S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Cự Môn"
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
          "text": "Cự Môn ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-10HM",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Cự Môn thủ ĐIỀN TRẠCH hãm địa: hãm địa sẽ khốn khổ vì chuyện nhà cửa ruộng vườn — trên nhà cửa, đất đai, cơ nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "DT-ST-10MV",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Cự Môn thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở trên nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-ST-11",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Tướng thủ ĐIỀN TRẠCH: miếu vượng tốt ; cùng Tử Vi càng thêm hay ; cùng Liêm Trinh lại thấy cả Dương Đà, Linh Hỏa, Kiếp Không phiêu linh tổ nghiệp."
        },
        {
          "id": "DT-ST-11S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Tướng"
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
          "text": "Thiên Tướng ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-11MV",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Tướng thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở trên nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-ST-12",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Lương thủ ĐIỀN TRẠCH: nhập miếu vượng tổ nghiệp ; cùng Thiên Đồng ban đầu gian truân sau tốt; cùng Thiên cô sẽ có nhà của riêng mình."
        },
        {
          "id": "DT-ST-12MV",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Thiên Lương thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở trên nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-ST-13",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ ĐIỀN TRẠCH: ổ Tí Ngọ tổ nghiệp vinh xương nhưng kỵ Song Hao."
        },
        {
          "id": "DT-ST-14",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Văn Xương thủ ĐIỀN TRẠCH: nhà cửa rộng rãi nhưng chố gặp Tứ Sát."
        },
        {
          "id": "DT-ST-14S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Xương"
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
          "text": "Văn Xương ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-15",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Văn Khúc thủ ĐIỀN TRẠCH: vượng địa tốt."
        },
        {
          "id": "DT-ST-16",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tả Phù thủ ĐIỀN TRẠCH: Tả Phụ thừa hưởng tổ nghiệp, gặp Tứ Sát hư họai."
        },
        {
          "id": "DT-ST-16S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tả Phù"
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
          "text": "Tả Phù ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-17",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Lộc Tồn"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Lộc Tồn thủ ĐIỀN TRẠCH: tổ nghiệp vinh xương, hội Tứ Sát hư hoại."
        },
        {
          "id": "DT-ST-17S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Lộc Tồn"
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
          "text": "Lộc Tồn ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-18",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình Dương thủ ĐIỀN TRẠCH: nhập miếu trước phá sau thành, hãm địa phiêu linh."
        },
        {
          "id": "DT-ST-18S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Kình Dương"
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
          "text": "Kình Dương ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-18HM",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Kình Dương thủ ĐIỀN TRẠCH hãm địa: hãm địa phiêu linh — trên nhà cửa, đất đai, cơ nghiệp không kết phúc từ tên sao suông."
        },
        {
          "id": "DT-ST-18MV",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Kình Dương thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở trên nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-ST-19",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Đà La thủ ĐIỀN TRẠCH: rất xấu."
        },
        {
          "id": "DT-ST-20",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Linh Tinh thủ ĐIỀN TRẠCH: độc thủ điêu linh."
        },
        {
          "id": "DT-ST-21",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Hỏa Tinh thủ ĐIỀN TRẠCH: nhập miếu tốt. Gặp Tứ Sát, Kiếp Không chẳng ra gì."
        },
        {
          "id": "DT-ST-21S",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Hỏa Tinh"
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
          "text": "Hỏa Tinh ở ĐIỀN TRẠCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên nhà cửa, đất đai, cơ nghiệp — giữ đúng mức sách, "
        },
        {
          "id": "DT-ST-21MV",
          "pages": "89/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Hỏa Tinh thủ ĐIỀN TRẠCH miếu/vượng: lực thuận mở trên nhà cửa, đất đai, cơ nghiệp; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "DT-GD-01",
          "pages": "77/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận Điền: nhà đất gắn Tài–Quan; phá tổ thì của–danh cùng lung lay."
        },
        {
          "id": "DT-GD-02",
          "pages": "77/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận Điền: nhà cửa vẫn xét; cường cung then vẫn Phu–Phúc–Tử."
        },
        {
          "id": "DT-QNB-01",
          "pages": "17/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Lộc Tồn",
              "Hóa Lộc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Lộc thủ/chiếu Điền Trạch: lạn cốc đôi kim — thóc tiền đầy."
        },
        {
          "id": "DT-QNB-02",
          "pages": "36/463",
          "source": "QNB",
          "when": {"anyStars":["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Sát tại Điền Trạch: phá đãng tổ nghiệp."
        },
        {
          "id": "DT-QNB-03",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Điền Trạch hãm/khí xấu: phá đãng cơ nghiệp tổ tông."
        },
        {
          "id": "DT-QNB-04",
          "pages": "274/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Ấm Ấn củng Thân lâm Điền: Lương–Tướng xung củng thì hay — đừng tọa Không Vong."
        },
        {
          "id": "DT-QNB-05",
          "pages": "274/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thái Dương",
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nhật Nguyệt lâm Điền chiếu bích: hỉ cư Mộ cung — đất cát có chỗ dựa."
        },
        {
          "id": "DT-QNB-06",
          "pages": "112/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thiên Tướng",
              "Thiên Lương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tài Ấm giáp Ấn kiểu Tướng thủ / Lương–Vũ giáp: Điền cũng thế — phú cục then."
        }
      ]
    },
    "TẬT ÁCH": {
      "note": "TẬT ÁCH — bệnh tật, tai nạn, chỗ yếu thân. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "TA-BASE-01",
          "pages": "91/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận TẬT ÁCH: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ bệnh tật, tai nạn, chỗ yếu thân."
        },
        {
          "id": "TA-TPTC-01",
          "pages": "91/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở TẬT ÁCH; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "TA-TPTC-02",
          "pages": "91/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng TẬT ÁCH: cục liên quan bệnh tật, tai nạn, chỗ yếu thân được nâng rõ."
        },
        {
          "id": "TA-TPTC-03",
          "pages": "91/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về TẬT ÁCH (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên bệnh tật, tai nạn, chỗ yếu thân."
        },
        {
          "id": "TA-DH-01",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ TẬT ÁCH miếu/vượng: lực thuận mở cho bệnh tật, tai nạn, chỗ yếu thân; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TA-DH-02",
          "pages": "91/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ TẬT ÁCH hãm/bình: mặt khó lộ trước trên bệnh tật, tai nạn, chỗ yếu thân; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "TA-VOID-01",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TẬT ÁCH đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "TA-VOID-02",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TẬT ÁCH tọa Không Vong mà thiếu cát tụ: bệnh tật, tai nạn, chỗ yếu thân dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "TA-VOID-TUAN",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TẬT ÁCH đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về bệnh tật, tai nạn, chỗ yếu thân."
        },
        {
          "id": "TA-VOID-TRIET",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TẬT ÁCH đúng cung Triệt Lộ Không Vong: đường liên quan bệnh tật, tai nạn, chỗ yếu thân dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "TA-VTS-01",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "TẬT ÁCH an Tràng Sinh/Đế Vượng: khí cường trên bệnh tật, tai nạn, chỗ yếu thân nếu không lạc Không Vong."
        },
        {
          "id": "TA-VTS-02",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "TẬT ÁCH an Quan Đới/Lâm Quan: khí trưởng thành — cửa bệnh tật, tai nạn, chỗ yếu thân dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "TA-VTS-03",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TẬT ÁCH an Mộc Dục/Suy: gần bại địa — bệnh tật, tai nạn, chỗ yếu thân dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "TA-VTS-04",
          "pages": "91/170",
          "source": "VTL",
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
          "text": "TẬT ÁCH an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên bệnh tật, tai nạn, chỗ yếu thân nếu thiếu cát miếu."
        },
        {
          "id": "TA-VTS-05",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TẬT ÁCH an Thai/Dưỡng: khí đầu thai còn non trên bệnh tật, tai nạn, chỗ yếu thân; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "TA-GIAP-01",
          "pages": "91/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp TẬT ÁCH: quý cách — hai bên kẹp nâng bệnh tật, tai nạn, chỗ yếu thân."
        },
        {
          "id": "TA-GIAP-02",
          "pages": "91/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp TẬT ÁCH: kỳ cách — danh/đà nâng liên quan bệnh tật, tai nạn, chỗ yếu thân."
        },
        {
          "id": "TA-GIAP-03",
          "pages": "91/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp TẬT ÁCH: văn khí/tên tuổi được nâng trên khung bệnh tật, tai nạn, chỗ yếu thân."
        },
        {
          "id": "TA-GIAP-04",
          "pages": "91/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp TẬT ÁCH: quý/phú then cho bệnh tật, tai nạn, chỗ yếu thân nếu không bị sát phá kèm."
        },
        {
          "id": "TA-GIAP-05",
          "pages": "91/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp TẬT ÁCH: quý cách — khí đế phủ kẹp ngoài ô TẬT ÁCH."
        },
        {
          "id": "TA-GIAP-06",
          "pages": "91/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp TẬT ÁCH: bại cục — cô độc/hao tổn đụng bệnh tật, tai nạn, chỗ yếu thân."
        },
        {
          "id": "TA-GIAP-07",
          "pages": "91/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp TẬT ÁCH: bại cục — lửa kẹp ngoài, bệnh tật, tai nạn, chỗ yếu thân dễ đứt đoạn."
        },
        {
          "id": "TA-GIAP-08",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà TẬT ÁCH có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "TA-VCD-01",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TẬT ÁCH vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "TA-VCD-02",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TẬT ÁCH vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên bệnh tật, tai nạn, chỗ yếu thân."
        },
        {
          "id": "TA-THAN-01",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại TẬT ÁCH: dụng gắn vào bệnh tật, tai nạn, chỗ yếu thân — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "TA-THAN-02",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại TẬT ÁCH mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên bệnh tật, tai nạn, chỗ yếu thân bị nhân rõ"
        },
        {
          "id": "TA-GD-BASE-M",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận TẬT ÁCH: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ bệnh tật, tai nạn, chỗ yếu thân — không đọc giống nữ."
        },
        {
          "id": "TA-GD-BASE-F",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận TẬT ÁCH: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ bệnh tật, tai nạn, chỗ yếu thân — không đọc giống nam."
        },
        {
          "id": "TA-ST-01",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tử Vi thủ TẬT ÁCH: ít tai họa tật bệnh hiểm nghèo ; cùng Thiên Phủ tốt ; cùng Phá Quân thì huyết khí bất hoà ; gặp Dương Đà, Linh Hỏa thường có âm tật ; bi Không Kiếp hay có bệnh tim."
        },
        {
          "id": "TA-ST-01S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tử Vi"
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
          "text": "Tử Vi ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-02",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Cơ thủ TẬT ÁCH: lúc còn nằm trong nôi đã lắm tật bệnh ; ổ hãm địa đầu và mặt hơi lệch ; cùng Cự Môn bệnh tại huyết khí ; cùng Thiên Lương tật bệnh nôi hạ bộ ; cùng Thái Âm hay bị nhọt gặp Dương Đà, Linh Hỏa hãm địa tứ chi dễ suội bại hay đau mắt."
        },
        {
          "id": "TA-ST-02S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Cơ"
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
          "text": "Thiên Cơ ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-02HM",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Cơ"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thiên Cơ thủ TẬT ÁCH hãm địa: ổ hãm địa đầu và mặt hơi lệch — trên bệnh tật, tai nạn, chỗ yếu thân không kết phúc từ tên sao suông."
        },
        {
          "id": "TA-ST-03",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Dương thủ TẬT ÁCH: hay đau đầu ; cùng Thái Âm thêm Tứ Sát thương tích nôi mắt hoặc mắt mồ."
        },
        {
          "id": "TA-ST-03S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Dương"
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
          "text": "Thái Dương ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-04",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc thủ TẬT ÁCH: tai chuân khi còn quấn tã, tay chân đầu mặt dễ bị sẹo; cùng Dương Đà suất đời tai ương vặt như ngã chẹo xương, vỗ đầu; cùng Thiên Đồng có ám tật; cùng Tham Lang miếu vượng khoẻ mạnh nếu hãm địa thêm Tứ Sát hay có bệnh trĩ, nhọt"
        },
        {
          "id": "TA-ST-04S",
          "pages": "91/170",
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
                "Địa Kiếp",
                "Hóa Kỵ"
              ]
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Vũ Khúc ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-04HM",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Vũ Khúc thủ TẬT ÁCH hãm địa: hãm địa thêm Tứ Sát hay có bệnh trĩ, nhọt — trên bệnh tật, tai nạn, chỗ yếu thân không kết phúc từ tên sao suông."
        },
        {
          "id": "TA-ST-04MV",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true,
            "anyStars": [
              "Vũ Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Vũ Khúc thủ TẬT ÁCH miếu/vượng: lực thuận mở trên bệnh tật, tai nạn, chỗ yếu thân; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TA-ST-05",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Đồng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Đồng thủ TẬT ÁCH: ít tật bệnh tai hoạ ; cùng Cự Môn bệnh về tâm khí ; cùng Thái Âm Kinh Dương, Hỏa Tinh bệnh v62 huyết khí ; cùng Thiên Lương thêm Tứ Sát bệnh về tâm khí."
        },
        {
          "id": "TA-ST-05S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Đồng"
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
          "text": "Thiên Đồng ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-06",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Liêm Trinh thủ TẬT ÁCH: thủa đang ăn sữa đã lắm tật hay nhọt mụn ; cùng Tham Lang hãm địa nhãn tật ; cùng Thất Sát, Phá Quân, Thiên Phủ ít bệnh tật."
        },
        {
          "id": "TA-ST-06HM",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Liêm Trinh"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Liêm Trinh thủ TẬT ÁCH hãm địa: hãm địa nhãn tật — trên bệnh tật, tai nạn, chỗ yếu thân không kết phúc từ tên sao suông."
        },
        {
          "id": "TA-ST-07",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Phủ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Phủ thủ TẬT ÁCH: mạnh khỏe, gặp tai nạn dễ cứu ; cùng Tử Vi tốt, gặp Dương Đà, Hỏa Linh, Không Kiếp phong thấp ; cùng Liêm Trinh thêm Không Kiếp, Không Vong tàn tật."
        },
        {
          "id": "TA-ST-07S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Phủ"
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
          "text": "Thiên Phủ ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-08",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Âm thủ TẬT ÁCH: vượng địa mạnh khoẻ vô tật bệnh hãm địa hay lao phổi. Nữ Mệnh tàn tật ; cùng Thái Dương thêm Dương Đà, Hỏa Linh bị đau mắt ; gặp Không Kiếp phong tật."
        },
        {
          "id": "TA-ST-08S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thái Âm"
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
          "text": "Thái Âm ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-08HM",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Thái Âm thủ TẬT ÁCH hãm địa: hãm địa hay lao phổi — trên bệnh tật, tai nạn, chỗ yếu thân không kết phúc từ tên sao suông."
        },
        {
          "id": "TA-ST-08F",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thái Âm thủ TẬT ÁCH — nữ: Nữ Mệnh tàn tật"
        },
        {
          "id": "TA-ST-09",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cự Môn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cự Môn thủ TẬT ÁCH: tuổi trẻ hay bị máu xám ; cùng Thái Dương đau đầu ; cùng Thiên Đồng, bệnh nôi hạ bộ ; thêm Dương, Hỏa là bệnh do tửu sắc gây ra ; ngộ Hóa Kỵ nên cẩn thận con mắt, cái tai."
        },
        {
          "id": "TA-ST-09S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Cự Môn"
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
          "text": "Cự Môn ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-10",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Tướng"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thiên Tướng thủ TẬT ÁCH: ít tai nạn, thường có bệnh sũng da ; cùng Tử Vi tốt ; cùng Vũ Khúc thêm Tứ Sát hoặc gặp Phá Quân, Liêm Trinh thêm Không Kiếp tay chân bị thương."
        },
        {
          "id": "TA-ST-10S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thiên Tướng"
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
          "text": "Thiên Tướng ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-11",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thất Sát thủ TẬT ÁCH: lúc bé lắm tai nạn, lớn bị tró ; cùng Vũ Khúc thêm Tứ Sát tàn thương nôi tay chân ; cùng Liêm Trinh có mục tật ; gặp Kinh Đà, Linh Hỏa càng càng xấu."
        },
        {
          "id": "TA-ST-11S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Thất Sát"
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
          "text": "Thất Sát ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-12",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phá Quân thủ TẬT ÁCH: trẻ con ghẻ lổ ; cùng Vũ Khúc mắt hỏng ; cùng Tử Vi đỗ hại ; cùng Liêm Trinh thương tích tàn tật."
        },
        {
          "id": "TA-ST-13",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Văn Xương thủ TẬT ÁCH: đơn thủ sức khoẻ tốt ; gặp Tứ Sát xung phá đa tai chuân."
        },
        {
          "id": "TA-ST-13S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Xương"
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
          "text": "Văn Xương ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-14",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Văn Khúc thủ TẬT ÁCH: thêm cát tinh trợ suốt đời vô tai vô nạn ; gặp Tứ Sát và Kiếp Không hãm địa ngược lại."
        },
        {
          "id": "TA-ST-14S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Văn Khúc"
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
          "text": "Văn Khúc ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-14HM",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc"
            ]
          },
          "requireHam": true,
          "severity": "hung",
          "text": "Văn Khúc thủ TẬT ÁCH hãm địa: hãm địa ngược lại — trên bệnh tật, tai nạn, chỗ yếu thân không kết phúc từ tên sao suông."
        },
        {
          "id": "TA-ST-15",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tả Phù thủ TẬT ÁCH: Tả Phụ độc thủ bình thường ; gặp Tứ Sát dễ gặp tai nạn."
        },
        {
          "id": "TA-ST-15S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Tả Phù"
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
          "text": "Tả Phù ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-16",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hữu Bật thủ TẬT ÁCH: độc thủ cũng như trên."
        },
        {
          "id": "TA-ST-17",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Lộc Tồn"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Lộc Tồn thủ TẬT ÁCH: tuổi thiếu niên đa tai nạn nếu được cát tinh phù trợ đỗ hại, thấy Tứ Sát xung phá cẩn thận tay chân tàn tật."
        },
        {
          "id": "TA-ST-17S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Lộc Tồn"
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
          "text": "Lộc Tồn ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-18",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình Dương thủ TẬT ÁCH: đau đầu, tay chân tê bại."
        },
        {
          "id": "TA-ST-18S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Kình Dương"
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
          "text": "Kình Dương ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-ST-19",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Đà La thủ TẬT ÁCH: ấu niên đa tai, vết thương ổ đầu, ổ miệng, ổ mặt có bị tật mới thọ được. [[PAGE:91]]"
        },
        {
          "id": "TA-ST-20",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hỏa Tinh thủ TẬT ÁCH: đi cặp với Kình Dương người khỏe mạnh phi thường."
        },
        {
          "id": "TA-ST-20S",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "requireAllGroups": [
              [
                "Hỏa Tinh"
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
          "text": "Hỏa Tinh ở TẬT ÁCH mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên bệnh tật, tai nạn, chỗ yếu thân — giữ đúng mức sách, "
        },
        {
          "id": "TA-PHU-01",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm TẬT ÁCH: Triệt Tuần đóng tại Aùch cung / Tai nào cũng khỏi nạn nào cũng qua"
        },
        {
          "id": "TA-PHU-02",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TẬT ÁCH: Hình Dương Hoa Cái ngộ Đà / Hạn hành năm ấy đậu hoa phải phòng"
        },
        {
          "id": "TA-PHU-03",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh",
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TẬT ÁCH: Hỏa Linh Trì Mộc chiếu soi / Lánh mình lửa cháy nước sôi phải phòng"
        },
        {
          "id": "TA-PHU-04",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Địa Kiếp"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm TẬT ÁCH: Có bệnh đau mắt rất hung / Bổi vì Tật Aùch Bệnh phùng Kiếp Cô"
        },
        {
          "id": "TA-PHU-05",
          "pages": "91/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TẬT ÁCH: Aùch cung Bạch Hổ huyết hư / Aùch cung Thiên Khốc, Cự, Hư phong đàm."
        },
        {
          "id": "TA-PHU-06",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TẬT ÁCH: Dương Đà Hình hội mục tì / Âm Dương Riêu Kỵ cho nên mắt loà."
        },
        {
          "id": "TA-PHU-07",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TẬT ÁCH: Aùch cung Hóa Kỵ cho minh / Âm hư chứng ấy thường tình hiếm con."
        },
        {
          "id": "TA-PHU-08",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Thiên Khôi"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm TẬT ÁCH: Cung Giải Aùch ngộ Khôi Hình / Số ngừôi mắc phải pháp đình đau thương."
        },
        {
          "id": "TA-PHU-09",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Kình Dương",
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TẬT ÁCH: Thiên Hình, Dương Nhẫn (Kình Dương) Ngọ cung / Gặp sao Thất Sát ngục trung đội chồ."
        },
        {
          "id": "TA-PHU-10",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Thiên Việt"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TẬT ÁCH: Cự kỵ nên tránh đò sông / Phục binh, Hình Việt mắc vòng đao gươm."
        },
        {
          "id": "TA-PHU-11",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Địa Không",
              "Thiên Hình",
              "Thiên Việt"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TẬT ÁCH: Hỏa Linh Hình Việt khác nào / Không bị sét đánh búa dao có ngày."
        },
        {
          "id": "TA-PHU-12",
          "pages": "91/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù",
              "Hữu Bật",
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm TẬT ÁCH: Lộc Tồn ám tật miên trường / Tả Hữu Xương Khúc tai ương nên phòng."
        },
        {
          "id": "TA-GD-01",
          "pages": "90/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Thái Âm"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Nữ mệnh Thái Âm hãm ở Tật Ách: VTL nói tàn tật; vượng địa mới mạnh khỏe vô tật."
        },
        {
          "id": "TA-GD-02",
          "pages": "90/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận Tật Ách: đối chiếu Mệnh đắc/hãm + Tứ Sát trước khi kết bệnh/tai."
        },
        {
          "id": "TA-GD-03",
          "pages": "90/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Nữ mệnh Tật Ách nặng sát/hãm: hình thể/thai sản dễ bị khắc hơn nam trên cùng cục"
        },
        {
          "id": "TA-QNB-01",
          "pages": "4/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Cự Môn",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cự–Kỵ đồng cư Thân/Mệnh/Tật: mê muội, nghèo khổ, yếu ớt càng nhiều."
        },
        {
          "id": "TA-QNB-02",
          "pages": "13/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Kình Dương",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình Đà thủ Tật Ách: mắt kém/đau/mờ."
        },
        {
          "id": "TA-QNB-03",
          "pages": "15/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Hỏa Tinh",
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hỏa Linh đến khung Tật/Di: đường đời nhiều sóng dữ."
        },
        {
          "id": "TA-QNB-04",
          "pages": "36/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Tật Ách gặp Hình Kỵ: tai nạn cho mắt; sát lâm chủ tàn tật."
        },
        {
          "id": "TA-QNB-05",
          "pages": "39/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hình Kỵ Sát ở Tật Ách: chung thân tàn tật, cô độc, thọ khó dài."
        },
        {
          "id": "TA-QNB-06",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Tật Ách khí xấu: lưng gù chân khuyu — hình thể bị khắc."
        },
        {
          "id": "TA-QNB-07",
          "pages": "170/463",
          "source": "QNB",
          "when": {"anyVoidOnMenh":true,"anyStars":["Thái Dương","Thái Âm"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Nhật Nguyệt Tật Ách Mệnh có Không Vong: chắc chắn tật như lưng gù, mắt mù."
        }
      ]
    },
    "HUYNH ĐỆ": {
      "note": "HUYNH ĐỆ — anh chị em ruột thịt và bằng hữu thân. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "HD-BASE-01",
          "pages": "92/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận HUYNH ĐỆ: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ anh chị em ruột thịt và bằng hữu thân."
        },
        {
          "id": "HD-TPTC-01",
          "pages": "92/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở HUYNH ĐỆ; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "HD-TPTC-02",
          "pages": "92/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng HUYNH ĐỆ: cục liên quan anh chị em ruột thịt và bằng hữu thân được nâng rõ."
        },
        {
          "id": "HD-TPTC-03",
          "pages": "92/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về HUYNH ĐỆ (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên anh chị em ruột thịt và bằng hữu thân."
        },
        {
          "id": "HD-DH-01",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ HUYNH ĐỆ miếu/vượng: lực thuận mở cho anh chị em ruột thịt và bằng hữu thân; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "HD-DH-02",
          "pages": "92/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ HUYNH ĐỆ hãm/bình: mặt khó lộ trước trên anh chị em ruột thịt và bằng hữu thân; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "HD-VOID-01",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "HUYNH ĐỆ đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "HD-VOID-02",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "HUYNH ĐỆ tọa Không Vong mà thiếu cát tụ: anh chị em ruột thịt và bằng hữu thân dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "HD-VOID-TUAN",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "HUYNH ĐỆ đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về anh chị em ruột thịt và bằng hữu thân."
        },
        {
          "id": "HD-VOID-TRIET",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "HUYNH ĐỆ đúng cung Triệt Lộ Không Vong: đường liên quan anh chị em ruột thịt và bằng hữu thân dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "HD-VTS-01",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "HUYNH ĐỆ an Tràng Sinh/Đế Vượng: khí cường trên anh chị em ruột thịt và bằng hữu thân nếu không lạc Không Vong."
        },
        {
          "id": "HD-VTS-02",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "HUYNH ĐỆ an Quan Đới/Lâm Quan: khí trưởng thành — cửa anh chị em ruột thịt và bằng hữu thân dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "HD-VTS-03",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "HUYNH ĐỆ an Mộc Dục/Suy: gần bại địa — anh chị em ruột thịt và bằng hữu thân dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "HD-VTS-04",
          "pages": "92/170",
          "source": "VTL",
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
          "text": "HUYNH ĐỆ an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên anh chị em ruột thịt và bằng hữu thân nếu thiếu cát miếu."
        },
        {
          "id": "HD-VTS-05",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "HUYNH ĐỆ an Thai/Dưỡng: khí đầu thai còn non trên anh chị em ruột thịt và bằng hữu thân; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "HD-GIAP-01",
          "pages": "92/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp HUYNH ĐỆ: quý cách — hai bên kẹp nâng anh chị em ruột thịt và bằng hữu thân."
        },
        {
          "id": "HD-GIAP-02",
          "pages": "92/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp HUYNH ĐỆ: kỳ cách — danh/đà nâng liên quan anh chị em ruột thịt và bằng hữu thân."
        },
        {
          "id": "HD-GIAP-03",
          "pages": "92/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp HUYNH ĐỆ: văn khí/tên tuổi được nâng trên khung anh chị em ruột thịt và bằng hữu thân."
        },
        {
          "id": "HD-GIAP-04",
          "pages": "92/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp HUYNH ĐỆ: quý/phú then cho anh chị em ruột thịt và bằng hữu thân nếu không bị sát phá kèm."
        },
        {
          "id": "HD-GIAP-05",
          "pages": "92/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp HUYNH ĐỆ: quý cách — khí đế phủ kẹp ngoài ô HUYNH ĐỆ."
        },
        {
          "id": "HD-GIAP-06",
          "pages": "92/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp HUYNH ĐỆ: bại cục — cô độc/hao tổn đụng anh chị em ruột thịt và bằng hữu thân."
        },
        {
          "id": "HD-GIAP-07",
          "pages": "92/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp HUYNH ĐỆ: bại cục — lửa kẹp ngoài, anh chị em ruột thịt và bằng hữu thân dễ đứt đoạn."
        },
        {
          "id": "HD-GIAP-08",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà HUYNH ĐỆ có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "HD-VCD-01",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "HUYNH ĐỆ vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "HD-VCD-02",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "HUYNH ĐỆ vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên anh chị em ruột thịt và bằng hữu thân."
        },
        {
          "id": "HD-THAN-01",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại HUYNH ĐỆ: dụng gắn vào anh chị em ruột thịt và bằng hữu thân — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "HD-THAN-02",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại HUYNH ĐỆ mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên anh chị em ruột thịt và bằng hữu thân bị nhân rõ"
        },
        {
          "id": "HD-GD-BASE-M",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận HUYNH ĐỆ: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ anh chị em ruột thịt và bằng hữu thân — không đọc giống nữ."
        },
        {
          "id": "HD-GD-BASE-F",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận HUYNH ĐỆ: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ anh chị em ruột thịt và bằng hữu thân — không đọc giống nam."
        },
        {
          "id": "HD-PHU-01",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm HUYNH ĐỆ: Cung Huynh Đệ Triệt Tuần làm thủ / Chim đầu đàn vỗ cánh bay cao."
        },
        {
          "id": "HD-PHU-02",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Địa Kiếp",
              "Địa Không"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm HUYNH ĐỆ: Kiếp Không hai gã nên ngừa / Lâm vào Huynh Đệ đôn sô một mình."
        },
        {
          "id": "HD-PHU-03",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân",
              "Thiên Hình"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm HUYNH ĐỆ: Phá phùng Hình kỵ Huynh hương / Anh em bất thuận nhiều đường tương tranh."
        },
        {
          "id": "HD-PHU-04",
          "pages": "92/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm HUYNH ĐỆ: Tướng Quân Lộc Mã đồng cung / Anh em có kẻ triều trung quý quyền."
        },
        {
          "id": "HD-PHU-05",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù",
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm HUYNH ĐỆ: Tử Tang Tả Hữu cùng ngôi / Có chò em gái duyên ôi chẳng lành."
        },
        {
          "id": "HD-PHU-06",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tang Môn"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm HUYNH ĐỆ: Tang Môn ngộ Mã đinh ninh / Mỗi người mỗi xứ gia đình quạnh hiu."
        },
        {
          "id": "HD-PHU-07",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân",
              "Đào Hoa",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm HUYNH ĐỆ: Đào Hoa, Thai, Hổ trong cung / Phá Quân, Tướng, Phục chiếm xung ổ ngoài."
        },
        {
          "id": "HD-PHU-08",
          "pages": "92/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm HUYNH ĐỆ: Có chò em gái theo trai / Say mê đến nỗi hoang thai bỏ mình."
        },
        {
          "id": "HD-PHU-09",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hồng Loan",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm HUYNH ĐỆ: Trong thồi Tướng Phủ, Phục Binh / Ngoài thì Hoa Cái liên minh Đào Hồng"
        },
        {
          "id": "HD-PHU-10",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm HUYNH ĐỆ: Gặp sao Hóa Kỵ khiếm hoà / Thiên Hình xung khắc trong nhà ghét nhau."
        },
        {
          "id": "HD-PHU-11",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù",
              "Hữu Bật",
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm HUYNH ĐỆ: Tử Vi, Tả Hữu lâm vào / Có chò em gái say màu phấn son."
        },
        {
          "id": "HD-PHU-12",
          "pages": "92/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm HUYNH ĐỆ: Bào cung Tử Phủ ổ Thìn / Họ hàng có kẻ tìm phương lộn chồng."
        },
        {
          "id": "HD-GD-01",
          "pages": "77/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận Huynh Đệ: anh em/bằng hữu gắn giao tế–Quan khi cần trợ lực."
        },
        {
          "id": "HD-GD-02",
          "pages": "77/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận Huynh Đệ: anh chị em vẫn xét; không thay Phu–Phúc–Tử làm then."
        },
        {
          "id": "HD-QNB-01",
          "pages": "22/463",
          "source": "QNB",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Huynh Đệ là một trong các cung QNB nhắc khi xét hạn/âm dương khởi — luận anh em vẫn phải dựa phú nôm và sao thủ."
        },
        {
          "id": "HD-QNB-02",
          "pages": "36/463",
          "source": "QNB",
          "when": {"anyStars":["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Sát đụng bào cung: anh em bạn bè dễ bất hòa/hình khắc."
        },
        {
          "id": "HD-QNB-03",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Huynh Đệ khí xấu: anh em hình khắc, tình nghĩa mỏng."
        },
        {
          "id": "HD-QNB-04",
          "pages": "132/463",
          "source": "QNB",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Âm nam dương nữ khởi nghịch từ cung sau Mệnh (Huynh Đệ) khi an đại hạn — tách khỏi luận gốc cung."
        },
        {
          "id": "HD-QNB-05",
          "pages": "50/463",
          "source": "QNB",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "QNB có chỗ nhắc Huynh Đệ trong hệ hạn; không dùng hạn để xóa sao gốc trên cung."
        },
        {
          "id": "HD-QNB-06",
          "pages": "456/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Tả Phù",
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tả Hữu giáp/củng bào cung: anh em dễ nâng đỡ nhau nếu không sát phá."
        },
        {
          "id": "HD-QNB-07",
          "pages": "459/463",
          "source": "QNB",
          "when": {
            "requireAllGroups": [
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
          "text": "Kiếp–Không lâm Huynh Đệ: anh em dễ ly tán/cô độc."
        },
        {
          "id": "HD-QNB-08",
          "pages": "17/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Kình Dương",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình Đà hội bào cung: hình khắc anh em, tranh chấp nội bộ."
        }
      ]
    },
    "TỬ TỨC": {
      "note": "TỬ TỨC — con cái, dòng dõi. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
      "rules": [
        {
          "id": "TT-BASE-01",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Luận TỬ TỨC: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ con cái, dòng dõi."
        },
        {
          "id": "TT-TPTC-01",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Sao thủ phải ở TỬ TỨC; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ."
        },
        {
          "id": "TT-TPTC-02",
          "pages": "93/170",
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
          "text": "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng TỬ TỨC: cục liên quan con cái, dòng dõi được nâng rõ."
        },
        {
          "id": "TT-TPTC-03",
          "pages": "93/170",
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
          "text": "Sát tinh ở tam hợp/đối cung chiếu về TỬ TỨC (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên con cái, dòng dõi."
        },
        {
          "id": "TT-DH-01",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "requireMieuVuong": true
          },
          "requireHam": false,
          "severity": "info",
          "text": "Chính tinh thủ TỬ TỨC miếu/vượng: lực thuận mở cho con cái, dòng dõi; vẫn phải xem Tuần/Triệt và sát giáp/chiếu."
        },
        {
          "id": "TT-DH-02",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": true,
          "severity": "hung",
          "text": "Chính tinh thủ TỬ TỨC hãm/bình: mặt khó lộ trước trên con cái, dòng dõi; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông."
        },
        {
          "id": "TT-VOID-01",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TỬ TỨC đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then."
        },
        {
          "id": "TT-VOID-02",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TỬ TỨC tọa Không Vong mà thiếu cát tụ: con cái, dòng dõi dễ lận đận/đứt đoạn; thêm sát thì khó thành."
        },
        {
          "id": "TT-VOID-TUAN",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "tuanOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TỬ TỨC đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về con cái, dòng dõi."
        },
        {
          "id": "TT-VOID-TRIET",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "trietOnMenh": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TỬ TỨC đúng cung Triệt Lộ Không Vong: đường liên quan con cái, dòng dõi dễ bị cắt ngang; cần cát cứu mới nói gỡ."
        },
        {
          "id": "TT-VTS-01",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Tràng Sinh",
              "Đế Vượng"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "TỬ TỨC an Tràng Sinh/Đế Vượng: khí cường trên con cái, dòng dõi nếu không lạc Không Vong."
        },
        {
          "id": "TT-VTS-02",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Quan Đới",
              "Lâm Quan"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "TỬ TỨC an Quan Đới/Lâm Quan: khí trưởng thành — cửa con cái, dòng dõi dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng."
        },
        {
          "id": "TT-VTS-03",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Mộc Dục",
              "Suy"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TỬ TỨC an Mộc Dục/Suy: gần bại địa — con cái, dòng dõi dễ hoa sớm tàn nếu thiếu chế hóa."
        },
        {
          "id": "TT-VTS-04",
          "pages": "93/170",
          "source": "VTL",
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
          "text": "TỬ TỨC an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên con cái, dòng dõi nếu thiếu cát miếu."
        },
        {
          "id": "TT-VTS-05",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "trangSinh": [
              "Thai",
              "Dưỡng"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TỬ TỨC an Thai/Dưỡng: khí đầu thai còn non trên con cái, dòng dõi; cần cát nâng mới nói đắc thế."
        },
        {
          "id": "TT-GIAP-01",
          "pages": "93/170",
          "source": "VTL",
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
          "text": "Tả–Hữu giáp TỬ TỨC: quý cách — hai bên kẹp nâng con cái, dòng dõi."
        },
        {
          "id": "TT-GIAP-02",
          "pages": "93/170",
          "source": "VTL",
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
          "text": "Khôi–Việt giáp TỬ TỨC: kỳ cách — danh/đà nâng liên quan con cái, dòng dõi."
        },
        {
          "id": "TT-GIAP-03",
          "pages": "93/170",
          "source": "VTL",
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
          "text": "Xương–Khúc giáp TỬ TỨC: văn khí/tên tuổi được nâng trên khung con cái, dòng dõi."
        },
        {
          "id": "TT-GIAP-04",
          "pages": "93/170",
          "source": "VTL",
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
          "text": "Nhật–Nguyệt giáp TỬ TỨC: quý/phú then cho con cái, dòng dõi nếu không bị sát phá kèm."
        },
        {
          "id": "TT-GIAP-05",
          "pages": "93/170",
          "source": "VTL",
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
          "text": "Tử–Phủ giáp TỬ TỨC: quý cách — khí đế phủ kẹp ngoài ô TỬ TỨC."
        },
        {
          "id": "TT-GIAP-06",
          "pages": "93/170",
          "source": "VTL",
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
          "text": "Kiếp–Không giáp TỬ TỨC: bại cục — cô độc/hao tổn đụng con cái, dòng dõi."
        },
        {
          "id": "TT-GIAP-07",
          "pages": "93/170",
          "source": "VTL",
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
          "text": "Hỏa–Linh giáp TỬ TỨC: bại cục — lửa kẹp ngoài, con cái, dòng dõi dễ đứt đoạn."
        },
        {
          "id": "TT-GIAP-08",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "giapSplitPairs": [
              [
                "Kình Dương"
              ],
              [
                "Đà La"
              ]
            ],
            "anyStars": [
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Kình–Đà giáp mà TỬ TỨC có Hóa Kỵ: bại cục — sát ngoài + kỵ trong"
        },
        {
          "id": "TT-VCD-01",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "TỬ TỨC vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ."
        },
        {
          "id": "TT-VCD-02",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "voChinhDieu": true,
            "anyVoidOnMenh": true
          },
          "requireHam": false,
          "severity": "hung",
          "text": "TỬ TỨC vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên con cái, dòng dõi."
        },
        {
          "id": "TT-THAN-01",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "thanDong": true
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Thân đóng tại TỬ TỨC: dụng gắn vào con cái, dòng dõi — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống."
        },
        {
          "id": "TT-THAN-02",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "thanDong": true,
            "anyStars": [
              "Kình Dương",
              "Đà La",
              "Hỏa Tinh",
              "Linh Tinh",
              "Địa Không",
              "Địa Kiếp",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Thân tại TỬ TỨC mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên con cái, dòng dõi bị nhân rõ"
        },
        {
          "id": "TT-GD-BASE-M",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nam mệnh luận TỬ TỨC: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ con cái, dòng dõi — không đọc giống nữ."
        },
        {
          "id": "TT-GD-BASE-F",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh luận TỬ TỨC: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ con cái, dòng dõi — không đọc giống nam."
        },
        {
          "id": "TT-PHU-01",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Địa Kiếp",
              "Địa Không"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Tử Cung ngộ Kiếp Không gia / Nuôi con chẳng mát đã ba bốn lần."
        },
        {
          "id": "TT-PHU-02",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm TỬ TỨC: Khốc Hư đồng ngộ Dưỡng tinh / Sinh nhiều nuôi ít gian chuân thủa nào."
        },
        {
          "id": "TT-PHU-03",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Hình"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Hiếm hoi bổi tại Hình Hao / Qúi tinh trước cửa một hào đông con."
        },
        {
          "id": "TT-PHU-04",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Hình"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Thiên Hình Sát Hổ Tử cung / Đến già chẳng thấy tay bồng tay mang."
        },
        {
          "id": "TT-PHU-05",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Địa Kiếp",
              "Địa Không",
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Sinh con những giống ngẩn ngô / Tử Cung xung chiếu Sát Đà Kiếp Không."
        },
        {
          "id": "TT-PHU-06",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Địa Kiếp",
              "Địa Không"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm TỬ TỨC: Tử Cung Không Kiếp trùng giao / Bệnh phùng băng huyết thay bào phù hoa."
        },
        {
          "id": "TT-PHU-07",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Qui tinh hội họp cung Thân Dậu / Tối phật đường cầu tự mới sinh."
        },
        {
          "id": "TT-PHU-08",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Tràng sinh đế vượng đa nhân / Giáp chiếu Nhật Nguyệt có lần sinh đôi."
        },
        {
          "id": "TT-PHU-09",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Khôi"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Đế vương ngộ Thai Khôi cùng Tướng / Có dò bào hai ngả anh em."
        },
        {
          "id": "TT-PHU-10",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Sinh con số hiếm rõ ràng / Bổi sao Đà Kỵ làm hàng Tử cung."
        },
        {
          "id": "TT-PHU-11",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Địa Kiếp",
              "Địa Không"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Hổ Lang Không Kiếp Tang Giao / Sinh con chẳng mát đã ba bốn lần."
        },
        {
          "id": "TT-PHU-12",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Khôi",
              "Thiên Việt"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm TỬ TỨC: Sinh con Quyền Lộc hiển vinh / Sinh con Khôi Việt Văn tinh đỗ đầu."
        },
        {
          "id": "TT-PHU-13",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc",
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm TỬ TỨC: Sinh con Long Phượng sang giàu / Khúc Xương chiếu giáp thập hầu tặng phong."
        },
        {
          "id": "TT-PHU-14",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm TỬ TỨC: Hổ Thần hội với Phúc Tinh / Dương danh quý tử hiển vinh sang giàu."
        },
        {
          "id": "TT-PHU-15",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Tử cung Thai, Tướng Phục Binh"
        },
        {
          "id": "TT-PHU-16",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Vộ chồng ắt hẳn tư tình thủa nao."
        },
        {
          "id": "TT-PHU-17",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Cô Thần",
              "Quả Tú"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm TỬ TỨC: Cô Thần Quả Tú hai sao / Gian chuân vất vả về hài nhi sinh."
        },
        {
          "id": "TT-PHU-18",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Tả Phù",
              "Hữu Bật"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Thai cùng Tả Hữu hội trung / Sinh con có kẻ bên dòng tiểu tinh (vợ lẽ)"
        },
        {
          "id": "TT-PHU-19",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc",
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Vũ Xương hoặc Khúc cùng ngồi / Sinh con xinh đẹp hơn người chẳng ngoa."
        },
        {
          "id": "TT-PHU-20",
          "pages": "93/170",
          "source": "VTL",
          "when": {"anyStars":["Thiên Khốc","Thiên Hư"],"trangSinh":"Dưỡng"},
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm TỬ TỨC: Khốc Hư ngộ Dưỡng không đành / Tướng, Binh, xung phá hẳn đành hoang thai."
        },
        {
          "id": "TT-PHU-21",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Văn Khúc",
              "Văn Xương"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Cung Tử mà có Khúc Xương / Tuồng gì con cái những phường ăn chôi."
        },
        {
          "id": "TT-PHU-22",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hữu Bật",
              "Kình Dương"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Kình Dương mà gặp Thiên Hư / Hữu sinh vô dưỡng âu lo một đồi."
        },
        {
          "id": "TT-PHU-23",
          "pages": "93/170",
          "source": "VTL",
          "when": {},
          "requireHam": false,
          "severity": "info",
          "text": "Phú nôm TỬ TỨC: Đẩu Quân cung Tử hiếm con / Cát tinh giao hội may còn ước mong."
        },
        {
          "id": "TT-PHU-24",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Đà La"
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Phú nôm TỬ TỨC: Dương Đà ngộ Tuyệt phùng xung / Mão Dậu Tò Ngọ uổng công sinh thành."
        },
        {
          "id": "TT-PHU-25",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Hỏa Tinh",
              "Linh Tinh"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm TỬ TỨC: Hỏa Linh, Dương Nhẫn lâm vào / Có sinh con cũng liệt vào tật thương."
        },
        {
          "id": "TT-PHU-26",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Thất Sát"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm TỬ TỨC: Thất Sát hãm gặp Thiên Hình / Sinh con những giống lưu manh hoang tàng."
        },
        {
          "id": "TT-PHU-27",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "anyStars": [
              "Phá Quân"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Phú nôm TỬ TỨC: Phá Quân ba trẻ bất tài / Lộc Tồn gia Sát hiếm hoi vô cùng."
        },
        {
          "id": "TT-GD-01",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nữ mệnh: Tử Tức là cường cung then — xấu thì Mệnh quý cũng khó nói phúc dòng dõi trọn."
        },
        {
          "id": "TT-GD-02",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "requireAllGroups": [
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
          "text": "Nữ: Tử cung Kiếp–Không — nuôi con chẳng mát, đã ba bốn lần (phú VTL)."
        },
        {
          "id": "TT-GD-03",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "anyStars": [
              "Thiên Hình"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Nữ: Thiên Hình/Sát Hổ ở Tử cung — đến già chẳng thấy tay bồng tay mang."
        },
        {
          "id": "TT-GD-04",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "gender": "Nam"
          },
          "requireHam": false,
          "severity": "info",
          "text": "Nam mệnh luận Tử Tức: xem dòng dõi sau Tài–Quan; không lấy Phu–Phúc làm then như nữ."
        },
        {
          "id": "TT-GD-05",
          "pages": "93/170",
          "source": "VTL",
          "when": {
            "gender": "Nữ",
            "requireAllGroups": [
              [
                "Thai"
              ],
              [
                "Tả Phù",
                "Hữu Bật"
              ]
            ]
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ: Thai cùng Tả Hữu hội Tử — sinh con có kẻ bên dòng tiểu tinh (vợ lẽ)."
        },
        {
          "id": "TT-QNB-01",
          "pages": "36/463",
          "source": "QNB",
          "when": {"anyStars":["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ"]},
          "requireHam": false,
          "severity": "hung",
          "text": "Sát tại Tử Tức: chiêu chuốc tổn hại cho con; tuy có mà như không."
        },
        {
          "id": "TT-QNB-02",
          "pages": "41/463",
          "source": "QNB",
          "when": {},
          "requireHam": false,
          "severity": "info",
          "text": "Tử Tức khí trước thời tổn thất, sau thời mới thành đạt — chậm có con/yên."
        },
        {
          "id": "TT-QNB-03",
          "pages": "22/463",
          "source": "QNB",
          "when": {
            "gender": "Nữ"
          },
          "requireHam": false,
          "severity": "ref",
          "text": "Nữ mệnh: Tử Tức là cường cung then cùng Phu–Phúc; xấu thì Mệnh quý cũng khó nói phúc trọn."
        },
        {
          "id": "TT-QNB-04",
          "pages": "184/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Tử Vi"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Tử Vi đắc ở Tử Tức có cát tá: chủ sinh quý tử; độc thủ vô tướng tá thì ít ỏi cô đơn."
        },
        {
          "id": "TT-QNB-05",
          "pages": "39/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Thiên Hình",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Hình–Kỵ ở Tử Tức: sinh dưỡng gian; con dễ tổn nếu thêm sát."
        },
        {
          "id": "TT-QNB-06",
          "pages": "459/463",
          "source": "QNB",
          "when": {
            "requireAllGroups": [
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
          "text": "Kiếp–Không lâm Tử: nuôi con chẳng mát, bào thai khó toàn."
        },
        {
          "id": "TT-QNB-07",
          "pages": "456/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Văn Xương",
              "Văn Khúc"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Xương Khúc chiếu/giáp Tử: con dễ xinh/có văn nếu không sát."
        },
        {
          "id": "TT-QNB-08",
          "pages": "274/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Hóa Lộc",
              "Hóa Quyền"
            ]
          },
          "requireHam": false,
          "severity": "info",
          "text": "Lộc–Quyền hội Tử: con dễ hiển vinh hơn cục thường."
        },
        {
          "id": "TT-QNB-09",
          "pages": "93/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Cô Thần",
              "Quả Tú"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Cô Quả ở Tử: gian chuân vất vả về hài nhi sinh."
        },
        {
          "id": "TT-QNB-10",
          "pages": "93/463",
          "source": "QNB",
          "when": {
            "anyStars": [
              "Đà La",
              "Hóa Kỵ"
            ]
          },
          "requireHam": false,
          "severity": "hung",
          "text": "Đà–Kỵ làm hàng Tử cung: sinh con số hiếm rõ ràng."
        }
      ]
    }
  },
  "HOA_GIAI": {
    "available": false,
    "text": ""
  },
  "COVERAGE": {
    "status": "upgrade-gender-dacham-qnb-v1",
    "palaces": [
      "THIÊN DI",
      "QUAN LỘC",
      "TÀI BẠCH",
      "PHU THÊ",
      "PHÚC ĐỨC",
      "PHỤ MẪU",
      "NÔ BỘC",
      "ĐIỀN TRẠCH",
      "TẬT ÁCH",
      "HUYNH ĐỆ",
      "TỬ TỨC"
    ],
    "counts": {
      "THIÊN DI": 98,
      "QUAN LỘC": 103,
      "TÀI BẠCH": 86,
      "PHU THÊ": 98,
      "PHÚC ĐỨC": 69,
      "PHỤ MẪU": 78,
      "NÔ BỘC": 84,
      "ĐIỀN TRẠCH": 84,
      "TẬT ÁCH": 94,
      "HUYNH ĐỆ": 51,
      "TỬ TỨC": 71
    },
    "layers": [
      "chinh_tinh",
      "tam_phuong_tu_chinh",
      "tuan_triet_khong_vong",
      "vong_trang_sinh",
      "dac_ham",
      "dac_ham_per_star",
      "cung_giap",
      "vo_chinh_dieu",
      "than_dong_cung",
      "phu_nom",
      "qnb_then",
      "gender_nam_nu"
    ],
    "parity_with_menh": true,
    "excluded": [
      "Cung Mệnh (MenhVtlSynthRules)",
      "Chương vận hạn / đại tiểu hạn chi tiết"
    ],
    "note": "Upgrade: nam/nữ + requireHam/miếu per star + QNB then dày hơn (HD/TT/Phu/Phúc). Chưa gồm vận hạn."
  }
};

})();
