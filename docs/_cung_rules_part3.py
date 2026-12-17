# -*- coding: utf-8 -*-
"""Synth rules part 3: TẬT ÁCH, HUYNH ĐỆ, TỬ TỨC (Mệnh parity)."""
# Sources: docs/_cung-sources/vtl-*.txt, qnb-*.txt; style: _gen_menh_full_rules.py


def register(add):
    """Register TA / HD / TT rules via injected add()."""
    # ===== TẬT ÁCH (TA) =====
    add("TA-BASE-01", "90-91/170",
        "Luận TẬT ÁCH trước hết xem chính tinh thủ cung, đắc/hãm, rồi mới xét hội/chiếu tam phương tứ chính. Cung chủ về bệnh tật, tai nạn, chỗ yếu thân.",
        severity="ref", source="VTL")
    add("TA-BASE-02", "90/170 + 230/463",
        "VTL nhấn: khán Mệnh chính diệu (miếu/hãm, Tứ Sát xung) rồi mới ghép Mệnh và Tật Ách — không đọc Tật lô đẻ.",
        severity="ref", source="VTL+QNB")
    add("TA-BASE-03", "96/463 + 277/463",
        "QNB: Nhật–Nguyệt tại Tật Ách/Mệnh kèm Không Vong trên Mệnh — cửa lưng gù, mù mắt nặng; phải đọc hai cung cùng Tuần/Triệt.",
        severity="hung", source="QNB")
    add("TA-TPTC-01", "90-91/170",
        "Sao thủ phải ở TẬT ÁCH; sao hội/củng/chiếu xét trên tam phương tứ chính của cung này.",
        severity="ref", source="VTL")
    add("TA-TPTC-02", "90/170 + 64/170",
        "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng TẬT ÁCH: mặt bệnh tật, tai nạn, chỗ yếu thân được nâng. Cát chỉ tính khi còn lực sau đắc/hãm và Không Vong.",
        allGroups=[["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Văn Xương", "Văn Khúc"],
                 ["Tử Vi", "Thiên Phủ", "Thái Dương", "Thái Âm", "Thiên Cơ", "Thiên Đồng", "Thiên Lương", "Thiên Tướng", "Vũ Khúc", "Tham Lang", "Cự Môn", "Liêm Trinh", "Thất Sát", "Phá Quân"]],
        severity="info", source="VTL")
    add("TA-TPTC-03", "90/170 + 273/463",
        "Sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) từ tam hợp hoặc đối cung chiếu TẬT ÁCH: kể như cung bị xung phá — không chỉ nhìn sao trong ô.",
        allGroups=[['Tử Vi', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh', 'Thiên Phủ', 'Thái Âm', 'Cự Môn', 'Thiên Tướng', 'Thất Sát', 'Phá Quân'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL+QNB")
    add("TA-DH-01", "90-91/170 + 174/463",
        "Chính tinh thủ TẬT ÁCH miếu/vượng: lực thuận trên bệnh tật, tai nạn, chỗ yếu thân — vẫn xét Tuần/Triệt và sát giáp/chiếu.",
        requireMieuVuong=True, severity="info", source="QNB")
    add("TA-DH-02", "90-91/170",
        "Chính tinh thủ TẬT ÁCH hãm/bình: bệnh tật, tai nạn, chỗ yếu thân khó lộ trước; cần cát cứu/chế mới nói gỡ.",
        requireHam=True, severity="hung", source="VTL+QNB")
    add("TA-VOID-01", "170/463 + 90/170",
        "TẬT ÁCH đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy.",
        severity="hung", source="QNB", anyVoidOnMenh=True)
    add("TA-VOID-02", "170/463 + 90/170",
        "Cát/sát trên TẬT ÁCH lúc Không Vong: đắc–hãm thành then, không kết phúc cứng.",
        severity="ref", source="QNB", anyVoidOnMenh=True)
    add("TA-VOID-03", "170/463 + 90/170",
        "TẬT ÁCH lạc Không Vong mà thiếu cát cứu: bệnh tật, tai nạn, chỗ yếu thân dễ lận đận; thêm sát thì cục nặng.",
        severity="hung", source="QNB", anyVoidOnMenh=True)
    add("TA-VOID-04", "170/463 + 90/170",
        "Mã/Lộc hội TẬT ÁCH đang Tuần/Triệt: vong mã — động lực bệnh tật, tai nạn, chỗ yếu thân dễ hao tán.",
        severity="hung", source="QNB", anyVoidOnMenh=True)
    add("TA-VOID-05", "170/463 + 90/170",
        "TẬT ÁCH đúng cung Tuần Trung: ưu tiên xét cát còn lực trước khi kết.",
        severity="ref", source="QNB", tuanOnMenh=True)
    add("TA-VOID-06", "170/463 + 90/170",
        "TẬT ÁCH đúng cung Triệt Lộ: đường bệnh tật, tai nạn, chỗ yếu thân dễ bị chặn — cần cát cứu.",
        severity="ref", source="QNB", trietOnMenh=True)
    add("TA-VTS-01", "174/463 + 90/170",
        "TẬT ÁCH an Sinh–Vượng: khí cường hơn trên bệnh tật, tai nạn, chỗ yếu thân nếu không lạc Không Vong.", trangSinh=['Tràng Sinh', 'Đế Vượng'], severity="info", source="QNB")
    add("TA-VTS-02", "174/463 + 90/170",
        "Quan Đới/Lâm Quan tại TẬT ÁCH: khí trưởng thành, bệnh tật, tai nạn, chỗ yếu thân mở cửa hơn cung suy tuyệt.", trangSinh=['Quan Đới', 'Lâm Quan'], severity="info", source="QNB")
    add("TA-VTS-03", "174/463 + 90/170",
        "Mộc Dục/Suy tại TẬT ÁCH: gần bại — bệnh tật, tai nạn, chỗ yếu thân dễ thành hoa sớm tàn nếu thiếu chế.", trangSinh=['Mộc Dục', 'Suy'], severity="hung", source="QNB")
    add("TA-VTS-04", "174/463 + 90/170",
        "Bệnh/Tử/Mộ/Tuyệt tại TẬT ÁCH: bại tuyệt — bệnh tật, tai nạn, chỗ yếu thân nghiêng hung nếu thiếu cát miếu.", trangSinh=['Bệnh', 'Tử', 'Mộ', 'Tuyệt'], severity="hung", source="QNB")
    add("TA-GIAP-01", "454-459/463 + 90/170",
        "Tả–Hữu giáp TẬT ÁCH: quý cách — kẹp nâng bệnh tật, tai nạn, chỗ yếu thân.", giapSplitPairs=[['Tả Phù'], ['Hữu Bật']], severity="info", source="QNB")
    add("TA-GIAP-02", "454-459/463 + 90/170",
        "Khôi–Việt giáp TẬT ÁCH: danh vị/ quý nhân kẹp cửa bệnh tật, tai nạn, chỗ yếu thân.", giapSplitPairs=[['Thiên Khôi'], ['Thiên Việt']], severity="info", source="QNB")
    add("TA-GIAP-03", "454-459/463 + 90/170",
        "Xương–Khúc giáp TẬT ÁCH: văn khí/tên tuổi hỗ bệnh tật, tai nạn, chỗ yếu thân.", giapSplitPairs=[['Văn Xương'], ['Văn Khúc']], severity="info", source="QNB")
    add("TA-GIAP-04", "454-459/463 + 90/170",
        "Nhật–Nguyệt giáp TẬT ÁCH: quý/phú then cho bệnh tật, tai nạn, chỗ yếu thân.", giapSplitPairs=[['Thái Dương'], ['Thái Âm']], severity="info", source="QNB")
    add("TA-GIAP-05", "454-459/463 + 90/170",
        "Tử–Phủ giáp TẬT ÁCH: khí đế phủ kẹp ngoài ô.", giapSplitPairs=[['Tử Vi'], ['Thiên Phủ']], severity="info", source="QNB")
    add("TA-GIAP-06", "454-459/463 + 90/170",
        "Kiếp–Không giáp TẬT ÁCH: bại cục — cô độc/hao tổn đụng bệnh tật, tai nạn, chỗ yếu thân.", giapSplitPairs=[['Địa Kiếp'], ['Địa Không']], severity="hung", source="QNB")
    add("TA-GIAP-07", "454-459/463 + 90/170",
        "Hỏa–Linh giáp TẬT ÁCH: lửa kẹp ngoài — bệnh tật, tai nạn, chỗ yếu thân dễ đứt đoạn.", giapSplitPairs=[['Hỏa Tinh'], ['Linh Tinh']], severity="hung", source="QNB")
    add("TA-GIAP-08", "454-459/463 + 90/170",
        "Kình–Đà giáp TẬT ÁCH: sát ngoài kẹp — hung nếu không cát giáp cứu.", giapSplitPairs=[['Kình Dương'], ['Đà La']], severity="hung", source="QNB")
    add("TA-GIAP-09", "459/463",
        "Sát Kình–Đà/Hỏa–Linh/Kiếp–Không đóng giáp TẬT ÁCH: khí bại từ ngoài — cát giáp không cứu hết nếu sát chồng.",
        giapAnyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'], severity="hung", source="QNB")
    add("TA-GIAP-10", "458/463",
        "Khoa–Quyền–Lộc giáp/hội TẬT ÁCH: phú quý nếu không sát tụ làm hư danh trên bệnh tật, tai nạn, chỗ yếu thân.",
        giapAnyStars=["Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Lộc Tồn"], severity="info", source="QNB")
    add("TA-VCD-01", "459/463 + 90/170",
        "TẬT ÁCH vô chính diệu: mượn chính tinh đối cung, lực yếu hơn thủ.",
        voChinhDieu=True, severity="ref", source="VTL+QNB")
    add("TA-VCD-02", "459/463",
        "TẬT ÁCH vô chính lạc Không Vong: trống chồng án — chỉ còn nói gỡ nếu TPTC cát thực.",
        voChinhDieu=True, anyVoidOnMenh=True, severity="hung", source="QNB")
    add("TA-THAN-01", "90/170 + 64/170",
        "Thân đóng tại TẬT ÁCH: dụng gắn bệnh tật, tai nạn, chỗ yếu thân — tốt/xấu cung này ảnh hưởng biểu lộ đời sống.",
        thanDong=True, severity="ref", source="VTL")
    add("TA-THAN-02", "90/170",
        "Thân–TẬT ÁCH đồng cung sát tụ (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): xấu nhân đôi trên bệnh tật, tai nạn, chỗ yếu thân.",
        thanDong=True, anyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'], severity="hung", source="VTL")
    add("TA-QNB-01", "126/463",
        "Thiên Sứ an Tật Ách — cung bệnh tật có lớp then riêng trong hệ Thương/Sứ.",
        severity="ref", source="QNB")
    add("TA-QNB-02", "34/463",
        "Tham Lang là thần cung Tật Ách (Bắc Đẩu) — Tham ở TPTC liên quan mắt/huyết khí.",
        anyStarsTptc=["Tham Lang"], severity="ref", source="QNB")
    add("TA-QNB-03", "132/463",
        "QNB quyếtan: nhị Tài tam Tật Ách — Tật thướng nằm sớm trong khung lưu niên trẻ.",
        severity="ref", source="QNB")
    add("TA-QNB-04", "53/463",
        "Kình–Đà–Hỏa–Linh gặp Tật Ách: có cửa tăng đạo hưởng thóc vàng — không tô thành khỏe thường nếu sát chồng.",
        allGroups=[['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh']], severity="hung", source="QNB")
    add("TA-TV-01", "65/463",
        "Tử Vi thủ Tật Ách: ít tai họa tật hiểm. Cùng Thiên Phủ tốt; cùng Phá Quân huyết khí bất hòa.", anyStars=["Tử Vi"], severity="info", source="VTL")
    add("TA-TV-02", "65/463",
        "Tử Vi thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Tử Vi"], allGroups=[[ "Tử Vi" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-TC-01", "90/170",
        "Thiên Cơ Tật Ách: tật từ thuở bào thai; hãm đầu mặt hôi lệch. Cùng Cự huyết khí; Lương nội hạ; Âm hay nhọt.", anyStars=["Thiên Cơ"], severity="hung", source="VTL")
    add("TA-TC-02", "90/170",
        "Thiên Cơ thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Thiên Cơ"], allGroups=[[ "Thiên Cơ" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-TD-01", "90/170",
        "Thái Dương tại Tật Ách: hay đau đầu. Cùng Thái Âm thêm Tứ Sát: thương mắt hoặc mù.", anyStars=["Thái Dương"], severity="info", source="VTL")
    add("TA-TD-02", "90/170",
        "Thái Dương thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Thái Dương"], allGroups=[[ "Thái Dương" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-VK-01", "90/170",
        "Vũ Khúc Tật: tai chuân thuở nhỏ, tay chân mặt dễ sẹo. Dương–Đà suốt đời tai ương ngã gãy.", anyStars=["Vũ Khúc"], severity="hung", source="VTL")
    add("TA-VK-02", "90/170",
        "Vũ Khúc thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Vũ Khúc"], allGroups=[[ "Vũ Khúc" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-TĐ-01", "90/170",
        "Thiên Đồng Tật: ít tật bệnh nếu không phá. Cùng Cự tâm khí; Âm–Dương–Hỏa huyết khí; Lương + Tứ Sát tâm.", anyStars=["Thiên Đồng"], severity="info", source="VTL")
    add("TA-TĐ-02", "90/170",
        "Thiên Đồng thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Thiên Đồng"], allGroups=[[ "Thiên Đồng" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-LT-01", "90/170",
        "Liêm Trinh Tật: bú sữa đã nhiều tật/nhọt. Hãm cùng Tham nhãn tật; Sát/Phá/Phủ thì ít bệnh hơn.", anyStars=["Liêm Trinh"], severity="hung", source="VTL")
    add("TA-LT-02", "90/170",
        "Liêm Trinh thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Liêm Trinh"], allGroups=[[ "Liêm Trinh" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-TP-01", "90/170",
        "Thiên Phủ Tật: mạnh, tai nạn dễ cứu. Tử Vi tốt; Dương–Đà–Hỏa–Linh–Không Kiếp phong thấp.", anyStars=["Thiên Phủ"], severity="info", source="VTL")
    add("TA-TP-02", "90/170",
        "Thiên Phủ thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Thiên Phủ"], allGroups=[[ "Thiên Phủ" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-TAM-01", "90/170",
        "Thái Âm vượng Tật: khỏe vô tật; hãm hay lao phổi. Nữ mệnh tàn tật; Không Kiếp phong tật.", anyStars=["Thái Âm"], severity="hung", source="VTL")
    add("TA-TAM-02", "90/170",
        "Thái Âm thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Thái Âm"], allGroups=[[ "Thái Âm" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-CM-01", "90/170",
        "Cự Môn Tật: tuổi trẻ máu xám; Dương đau đầu; Đồng nội hạ; Dương–Hỏa do tửu sắc; Hóa Kỵ cẩn mắt tai.", anyStars=["Cự Môn"], severity="hung", source="VTL")
    add("TA-CM-02", "90/170",
        "Cự Môn thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Cự Môn"], allGroups=[[ "Cự Môn" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-TT-01", "90/170",
        "Thiên Tướng Tật: ít tai nạn, hay sưng da. Tử Vi tốt; Vũ + Tứ Sát hoặc Phá/Liêm + Không Kiếp tay chân thương.", anyStars=["Thiên Tướng"], severity="info", source="VTL")
    add("TA-TT-02", "90/170",
        "Thiên Tướng thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Thiên Tướng"], allGroups=[[ "Thiên Tướng" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-TS-01", "90/170",
        "Thất Sát Tật: bé nhiều tai nạn, lớn bị tró. Vũ + Tứ Sát tàn thương tay chân; Liêm mục; Kình–Đà–Hỏa–Linh càng xấu.", anyStars=["Thất Sát"], severity="hung", source="VTL")
    add("TA-TS-02", "90/170",
        "Thất Sát thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Thất Sát"], allGroups=[[ "Thất Sát" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-PQ-01", "90/170",
        "Phá Quân Tật: trẻ ghẻ lổ; Vũ mắt hỏng; Tử đỗ hại; Liêm thương tàn tật.", anyStars=["Phá Quân"], severity="hung", source="VTL")
    add("TA-PQ-02", "90/170",
        "Phá Quân thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Phá Quân"], allGroups=[[ "Phá Quân" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-VX-01", "90/170",
        "Văn Xương Tật: đôn thủ sức khoẻ. Tứ Sát xung phá đa tai chuân.", anyStars=["Văn Xương"], severity="info", source="VTL")
    add("TA-VX-02", "90/170",
        "Văn Xương thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Văn Xương"], allGroups=[[ "Văn Xương" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-VKH-01", "90/170",
        "Văn Khúc Tật: thêm cát trợ suốt đời vô tai nạn; Tứ Sát + Kiếp Không hãm đảo ngược.", anyStars=["Văn Khúc"], severity="info", source="VTL")
    add("TA-VKH-02", "90/170",
        "Văn Khúc thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Văn Khúc"], allGroups=[[ "Văn Khúc" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-TPF-01", "90/170",
        "Tả Phù độc thủ Tật: bình thường; Tứ Sát dễ tai nạn.", anyStars=["Tả Phù"], severity="ref", source="VTL")
    add("TA-TPF-02", "90/170",
        "Tả Phù thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Tả Phù"], allGroups=[[ "Tả Phù" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-HB-01", "90/170",
        "Hữu Bật độc thủ Tật: như Tả Phù — Tứ Sát dễ tai nạn.", anyStars=["Hữu Bật"], severity="ref", source="VTL")
    add("TA-HB-02", "90/170",
        "Hữu Bật thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Hữu Bật"], allGroups=[[ "Hữu Bật" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-LTN-01", "90/170",
        "Lộc Tồn Tật: thiếu niên đa tai nạn; cát phù đỗ hại; Tứ Sát cẩn tay chân tàn.", anyStars=["Lộc Tồn"], severity="hung", source="VTL")
    add("TA-LTN-02", "90/170",
        "Lộc Tồn thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Lộc Tồn"], allGroups=[[ "Lộc Tồn" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-KD-01", "90/170",
        "Kình Dương Tật: đau đầu, tay chân tê bại.", anyStars=["Kình Dương"], severity="hung", source="VTL")
    add("TA-KD-02", "90/170",
        "Kình Dương thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Kình Dương"], allGroups=[[ "Kình Dương" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-DL-01", "90/170",
        "Đà La Tật: ấu niên đa tai, vết đầu/miệng/mặt — có tật mới thọ được (lối VTL).", anyStars=["Đà La"], severity="hung", source="VTL")
    add("TA-DL-02", "90/170",
        "Đà La thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Đà La"], allGroups=[[ "Đà La" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-HT-01", "90/170",
        "Hỏa Tinh Tật đi cặp Kình: khỏe mạnh phi thường — ngoại lệ VTL, không áp mọi cục.", anyStars=["Hỏa Tinh"], severity="info", source="VTL")
    add("TA-HT-02", "90/170",
        "Hỏa Tinh thủ Tật Ách mà khung có sát hội/chiếu: sách không nói nhẹ — bệnh tật, tai nạn, chỗ yếu thân nghiêng bất lợi.",
        anyStars=["Hỏa Tinh"], allGroups=[[ "Hỏa Tinh" ], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL")
    add("TA-QNB-05", "13/463",
        "Thiên Tướng mạo Phụ Mẫu + hung TPTC: Tật Ách gặp Hóa Kỵ định có bệnh/tật (chân khều, lưng gù).", severity="hung", source="QNB", anyStars=['Hóa Kỵ'])
    add("TA-QNB-06", "15/463",
        "Kình–Đà thủ Tật: mắt kém, đau/mờ — Hỏa Linh chiếu Thiên Di càng chỉ đường đời.", severity="hung", source="QNB", anyStars=['Kình Dương', 'Đà La'])
    add("TA-QNB-07", "17/463",
        "Cự + Diêu Đà Kỵ ở Thân/Mệnh/Tật: thân hình gầy xấu; hung ở Tướng/Phụ chiếu tương ứng mặt Tật.", severity="hung", source="QNB", anyStars=['Cự Môn'])
    add("TA-QNB-08", "34/463",
        "Đà La tại Tật: mắt có tật; Hỏa Linh tai nạn; Tham/Sát tổn mắt.", severity="hung", source="QNB", anyStars=['Đà La'])
    add("TA-QNB-09", "35/463",
        "Tật Ách Kình–Đà–ám sát giao: bệnh tật do tửu sắc — không kết nhẹ.", severity="hung", source="QNB")
    add("TA-QNB-10", "39/463",
        "Hình–Kỵ Tật/Thiên Di: tàn tật, cô độc, thọ không dài.", severity="hung", source="QNB", anyStars=['Hóa Kỵ'])
    add("TA-QNB-11", "41/463",
        "Tật Ách hãm: lưng gù chân khều — Hóa Kỵ càng chắc.", severity="hung", source="QNB", anyStars=['Hóa Kỵ'])
    add("TA-QNB-12", "99/463",
        "Tham/Liêm/Kình/Đà/Không/Kiếp/Hỏa/Linh/Hóa Kỵ thủ–chiếu TPTC Tật: chủ tật ách, chết non.", severity="hung", source="QNB")
    add("TA-PHU-01", "91/170",
        "Phú nôm: Triệt Tuần thủ Tật Ách — tai nào cũng khỏi, nạn nào cũng qua (án ngữ làm giảm hung sát).", severity="ref", source="VTL", anyVoidOnMenh=True)
    add("TA-PHU-02", "91/170",
        "Phú nôm: Hình–Dương–Hoa Cái gặp Đà — hạn năm ấy đậu hoa, phòng tai mắt.",
        allGroups=[["Thiên Hình", "Kình Dương"], ["Đà La", "Đào Hoa"]], severity="hung", source="VTL")
    add("TA-PHU-03", "91/170",
        "Phú nôm: Hỏa Linh Trì Mộc chiếu — lánh cháy nước sôi, phòng tai nạn lửa.",
        allGroups=[["Hỏa Tinh", "Linh Tinh"]], severity="hung", source="VTL")
    add("TA-PHU-04", "91/170",
        "Phú nôm: Tật Ách Kiếp Cô — bệnh đau mắt rất hung.",
        allGroups=[["Địa Kiếp", "Địa Không"]], severity="hung", source="VTL")
    add("TA-PHU-05", "91/170",
        "Phú nôm: Bạch Hổ huyết hư tại Tật — Thiên Khốc, Cự, Hư phong đàm.",
        anyStars=["Thiên Khốc", "Cự Môn", "Thiên Hư"], severity="hung", source="VTL")
    add("TA-PHU-06", "91/170",
        "Phú nôm: Dương–Đà–Hình hội mục — Âm Dương Riêu Kỵ, mắt loà.",
        allGroups=[["Kình Dương", "Đà La"], ["Thiên Hình"]], severity="hung", source="VTL")
    add("TA-PHU-07", "91/170",
        "Phú nôm: Hóa Kỵ tại Tật — âm hư hiếm con, bệnh mạn tính.",
        anyStars=["Hóa Kỵ"], severity="hung", source="VTL")
    add("TA-PHU-08", "91/170",
        "Phú nôm: Cung Giải Tật gặp Khôi–Hình — dính pháp đình đau thương.",
        allGroups=[["Thiên Khôi"], ["Thiên Hình"]], severity="hung", source="VTL")
    add("TA-PHU-09", "91/170",
        "Phú nôm: Kình Ngọ Tật gặp Thất Sát — đội chồng ngực.",
        branches=["Ngọ"], allGroups=[["Kình Dương"], ["Thất Sát"]], severity="hung", source="VTL")
    add("TA-PHU-10", "91/170",
        "Phú nôm: Cự kè nên tránh đò sông; Phục binh–Hình–Việt mắc vòng đao.",
        allGroups=[["Cự Môn"], ["Thiên Hình", "Thiên Việt"]], severity="hung", source="VTL")
    add("TA-PHU-11", "91/170",
        "Phú nôm: Hỏa Linh–Hình–Việt — sét đánh, dao búa có ngày.",
        allGroups=[["Hỏa Tinh", "Linh Tinh"], ["Thiên Hình", "Thiên Việt"]], severity="hung", source="VTL")
    add("TA-PHU-12", "91/170",
        "Phú nôm: Lộc Tồn ám tật miên trường; Tả–Hữu–Xương–Khúc tai ương nên phòng.",
        anyStars=["Lộc Tồn", "Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc"], severity="info", source="VTL")
    add("TA-F-01", "19/463",
        "Nữ mệnh Thái Âm hãm tại Tật: tàn tật — sách nói thẳng, không né.",
        gender="Nữ", anyStars=["Thái Âm"], requireHam=True, severity="hung", source="VTL")
    # ===== HUYNH ĐỆ (HD) =====
    add("HD-BASE-01", "91-92/170",
        "Luận HUYNH ĐỆ trước hết xem chính tinh thủ cung, đắc/hãm, rồi mới xét hội/chiếu tam phương tứ chính. Cung chủ về anh chị em, bằng hữu ruột thịt.",
        severity="ref", source="VTL")
    add("HD-BASE-02", "91/170",
        "VTL thừa nhận lối Toàn Thư cho Huynh Đệ quá mỏng (chỉ đếm số người) — luận thực chiến ưu tiên phú nôm và QNB mục 44.2.",
        severity="ref", source="VTL")
    add("HD-TPTC-01", "91-92/170",
        "Sao thủ phải ở HUYNH ĐỆ; sao hội/củng/chiếu xét trên tam phương tứ chính của cung này.",
        severity="ref", source="VTL")
    add("HD-TPTC-02", "91/170 + 64/170",
        "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng HUYNH ĐỆ: mặt anh chị em, bằng hữu ruột thịt được nâng. Cát chỉ tính khi còn lực sau đắc/hãm và Không Vong.",
        allGroups=[["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Văn Xương", "Văn Khúc"],
                 ["Tử Vi", "Thiên Phủ", "Thái Dương", "Thái Âm", "Thiên Cơ", "Thiên Đồng", "Thiên Lương", "Thiên Tướng", "Vũ Khúc", "Tham Lang", "Cự Môn", "Liêm Trinh", "Thất Sát", "Phá Quân"]],
        severity="info", source="VTL")
    add("HD-TPTC-03", "91/170 + 273/463",
        "Sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) từ tam hợp hoặc đối cung chiếu HUYNH ĐỆ: kể như cung bị xung phá — không chỉ nhìn sao trong ô.",
        allGroups=[['Tử Vi', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh', 'Thiên Phủ', 'Thái Âm', 'Cự Môn', 'Thiên Tướng', 'Thất Sát', 'Phá Quân'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL+QNB")
    add("HD-DH-01", "91-92/170 + 174/463",
        "Chính tinh thủ HUYNH ĐỆ miếu/vượng: lực thuận trên anh chị em, bằng hữu ruột thịt — vẫn xét Tuần/Triệt và sát giáp/chiếu.",
        requireMieuVuong=True, severity="info", source="QNB")
    add("HD-DH-02", "91-92/170",
        "Chính tinh thủ HUYNH ĐỆ hãm/bình: anh chị em, bằng hữu ruột thịt khó lộ trước; cần cát cứu/chế mới nói gỡ.",
        requireHam=True, severity="hung", source="VTL+QNB")
    add("HD-VOID-01", "170/463 + 91/170",
        "HUYNH ĐỆ đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy.",
        severity="hung", source="QNB", anyVoidOnMenh=True)
    add("HD-VOID-02", "170/463 + 91/170",
        "Cát/sát trên HUYNH ĐỆ lúc Không Vong: đắc–hãm thành then, không kết phúc cứng.",
        severity="ref", source="QNB", anyVoidOnMenh=True)
    add("HD-VOID-03", "170/463 + 91/170",
        "HUYNH ĐỆ lạc Không Vong mà thiếu cát cứu: anh chị em, bằng hữu ruột thịt dễ lận đận; thêm sát thì cục nặng.",
        severity="hung", source="QNB", anyVoidOnMenh=True)
    add("HD-VOID-04", "170/463 + 91/170",
        "Mã/Lộc hội HUYNH ĐỆ đang Tuần/Triệt: vong mã — động lực anh chị em, bằng hữu ruột thịt dễ hao tán.",
        severity="hung", source="QNB", anyVoidOnMenh=True)
    add("HD-VOID-05", "170/463 + 91/170",
        "HUYNH ĐỆ đúng cung Tuần Trung: ưu tiên xét cát còn lực trước khi kết.",
        severity="ref", source="QNB", tuanOnMenh=True)
    add("HD-VOID-06", "170/463 + 91/170",
        "HUYNH ĐỆ đúng cung Triệt Lộ: đường anh chị em, bằng hữu ruột thịt dễ bị chặn — cần cát cứu.",
        severity="ref", source="QNB", trietOnMenh=True)
    add("HD-VTS-01", "174/463 + 91/170",
        "HUYNH ĐỆ an Sinh–Vượng: khí cường hơn trên anh chị em, bằng hữu ruột thịt nếu không lạc Không Vong.", trangSinh=['Tràng Sinh', 'Đế Vượng'], severity="info", source="QNB")
    add("HD-VTS-02", "174/463 + 91/170",
        "Quan Đới/Lâm Quan tại HUYNH ĐỆ: khí trưởng thành, anh chị em, bằng hữu ruột thịt mở cửa hơn cung suy tuyệt.", trangSinh=['Quan Đới', 'Lâm Quan'], severity="info", source="QNB")
    add("HD-VTS-03", "174/463 + 91/170",
        "Mộc Dục/Suy tại HUYNH ĐỆ: gần bại — anh chị em, bằng hữu ruột thịt dễ thành hoa sớm tàn nếu thiếu chế.", trangSinh=['Mộc Dục', 'Suy'], severity="hung", source="QNB")
    add("HD-VTS-04", "174/463 + 91/170",
        "Bệnh/Tử/Mộ/Tuyệt tại HUYNH ĐỆ: bại tuyệt — anh chị em, bằng hữu ruột thịt nghiêng hung nếu thiếu cát miếu.", trangSinh=['Bệnh', 'Tử', 'Mộ', 'Tuyệt'], severity="hung", source="QNB")
    add("HD-GIAP-01", "454-459/463 + 91/170",
        "Tả–Hữu giáp HUYNH ĐỆ: quý cách — kẹp nâng anh chị em, bằng hữu ruột thịt.", giapSplitPairs=[['Tả Phù'], ['Hữu Bật']], severity="info", source="QNB")
    add("HD-GIAP-02", "454-459/463 + 91/170",
        "Khôi–Việt giáp HUYNH ĐỆ: danh vị/ quý nhân kẹp cửa anh chị em, bằng hữu ruột thịt.", giapSplitPairs=[['Thiên Khôi'], ['Thiên Việt']], severity="info", source="QNB")
    add("HD-GIAP-03", "454-459/463 + 91/170",
        "Xương–Khúc giáp HUYNH ĐỆ: văn khí/tên tuổi hỗ anh chị em, bằng hữu ruột thịt.", giapSplitPairs=[['Văn Xương'], ['Văn Khúc']], severity="info", source="QNB")
    add("HD-GIAP-04", "454-459/463 + 91/170",
        "Nhật–Nguyệt giáp HUYNH ĐỆ: quý/phú then cho anh chị em, bằng hữu ruột thịt.", giapSplitPairs=[['Thái Dương'], ['Thái Âm']], severity="info", source="QNB")
    add("HD-GIAP-05", "454-459/463 + 91/170",
        "Tử–Phủ giáp HUYNH ĐỆ: khí đế phủ kẹp ngoài ô.", giapSplitPairs=[['Tử Vi'], ['Thiên Phủ']], severity="info", source="QNB")
    add("HD-GIAP-06", "454-459/463 + 91/170",
        "Kiếp–Không giáp HUYNH ĐỆ: bại cục — cô độc/hao tổn đụng anh chị em, bằng hữu ruột thịt.", giapSplitPairs=[['Địa Kiếp'], ['Địa Không']], severity="hung", source="QNB")
    add("HD-GIAP-07", "454-459/463 + 91/170",
        "Hỏa–Linh giáp HUYNH ĐỆ: lửa kẹp ngoài — anh chị em, bằng hữu ruột thịt dễ đứt đoạn.", giapSplitPairs=[['Hỏa Tinh'], ['Linh Tinh']], severity="hung", source="QNB")
    add("HD-GIAP-08", "454-459/463 + 91/170",
        "Kình–Đà giáp HUYNH ĐỆ: sát ngoài kẹp — hung nếu không cát giáp cứu.", giapSplitPairs=[['Kình Dương'], ['Đà La']], severity="hung", source="QNB")
    add("HD-GIAP-09", "459/463",
        "Sát Kình–Đà/Hỏa–Linh/Kiếp–Không đóng giáp HUYNH ĐỆ: khí bại từ ngoài — cát giáp không cứu hết nếu sát chồng.",
        giapAnyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'], severity="hung", source="QNB")
    add("HD-GIAP-10", "458/463",
        "Khoa–Quyền–Lộc giáp/hội HUYNH ĐỆ: phú quý nếu không sát tụ làm hư danh trên anh chị em, bằng hữu ruột thịt.",
        giapAnyStars=["Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Lộc Tồn"], severity="info", source="QNB")
    add("HD-VCD-01", "459/463 + 91/170",
        "HUYNH ĐỆ vô chính diệu: mượn chính tinh đối cung, lực yếu hơn thủ.",
        voChinhDieu=True, severity="ref", source="VTL+QNB")
    add("HD-VCD-02", "459/463",
        "HUYNH ĐỆ vô chính lạc Không Vong: trống chồng án — chỉ còn nói gỡ nếu TPTC cát thực.",
        voChinhDieu=True, anyVoidOnMenh=True, severity="hung", source="QNB")
    add("HD-THAN-01", "91/170 + 64/170",
        "Thân đóng tại HUYNH ĐỆ: dụng gắn anh chị em, bằng hữu ruột thịt — tốt/xấu cung này ảnh hưởng biểu lộ đời sống.",
        thanDong=True, severity="ref", source="VTL")
    add("HD-THAN-02", "91/170",
        "Thân–HUYNH ĐỆ đồng cung sát tụ (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): xấu nhân đôi trên anh chị em, bằng hữu ruột thịt.",
        thanDong=True, anyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'], severity="hung", source="VTL")
    add("HD-QNB-01", "22/463",
        "Huynh Đệ là một trong bốn nhược cung QNB — đắc trợ cũng khó gọi là phúc; chủ vấn vả, việc khó thành.",
        severity="hung", source="QNB")
    add("HD-QNB-02", "136/463",
        "Thiên Cơ là sao chủ Huynh Đệ (Nam đẩu, hóa Thiện) — Cơ đứng đắc/hãm ở TPTC quyết khí anh em.",
        anyStarsTptc=["Thiên Cơ"], severity="ref", source="QNB")
    add("HD-QNB-03", "132/463",
        "Âm nam Dương nữ khởi đại hạn từ Huynh Đệ — cung này là mốc hạn quan trọng, không đọc phụ.",
        severity="ref", source="QNB")
    add("HD-PHU-01", "91-92/170",
        "Phú nôm: Huynh Đệ Triệt Tuần thủ — chim đầu đàn vỗ cánh bay cao (một mình nổi bật, anh em ly tán ít hơn).", severity="info", source="VTL", anyVoidOnMenh=True)
    add("HD-PHU-02", "91-92/170",
        "Phú nôm: Kiếp–Không hai bên Huynh — chỉ còn đón một mình (hiếm anh em ruột).", severity="hung", source="VTL", allGroups=[['Địa Kiếp'], ['Địa Không']])
    add("HD-PHU-03", "91-92/170",
        "Phú nôm: Phá phùng Hình ở Huynh — anh em bất thuận, tranh nhau.", severity="hung", source="VTL")
    add("HD-PHU-04", "91-92/170",
        "Phú nôm: Tướng–Quân–Lộc–Mã đồng Huynh — có người triều trung quyền quý.", severity="info", source="VTL", anyStars=['Thiên Tướng', 'Lộc Tồn', 'Thiên Mã'])
    add("HD-PHU-05", "91-92/170",
        "Phú nôm: Tang–Môn gặp Mã — mỗi người một xứ, nhà quạnh hiu.", severity="hung", source="VTL")
    add("HD-PHU-06", "91-92/170",
        "Phú nôm: Đào Hoa–Thai–Hỷ trong Huynh; Phá/Tướng/Phục chiếm ngoài — em gái duyên không lành, dễ hoang thai.", severity="hung", source="VTL")
    add("HD-PHU-07", "91-92/170",
        "Phú nôm: Tử–Phủ ở Thìn bào cung — họ hàng có kẻ lộn chồng (ảnh hưởng khí anh em).", severity="hung", source="VTL", branches=['Thìn'])
    add("HD-PHU-08", "91-92/170",
        "Phú nôm: Hóa Kỵ + Thiên Hình xung khắc Huynh — trong nhà ghét nhau.", severity="hung", source="VTL")
    add("HD-PHU-09", "91-92/170",
        "Phú nôm: Tử Vi–Tả–Hữu lâm Huynh — có em gái say màu phấn son (khí em gái lệch).", severity="hung", source="VTL")
    add("HD-PHU-10", "91-92/170",
        "Phú nôm: Tướng–Phủ–Phục trong; Hoa Cái–Đào–Hồng ngoài + đối chiếu — anh em có kẻ tư thông.", severity="hung", source="VTL")
    add("HD-ST-TV", "218/463",
        "QNB: Tử Vi Huynh — được trông cậy anh chị như chỗ dựa; + Phủ ba người; + Tướng 3–4; + Phá ba hoặc dị bào.", anyStars=["Tử Vi"], severity="info", source="QNB")
    add("HD-ST-TV-S", "218/463",
        "Tử Vi Huynh mà Kình–Đà–Hỏa–Linh–Không–Kiếp: anh em khắc, ít hòa thuận.", anyStars=["Tử Vi"], severity="hung", source="QNB")
    add("HD-ST-TV-S-S", "218/463",
        "Tử Vi Huynh mà Kình–Đà–Hỏa–Linh–Không–Kiếp: anh em khắc, ít hòa thuận. Thêm sát TPTC: hung rõ.", allGroups=[["Tử Vi"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="QNB")
    add("HD-ST-LT", "218/463",
        "QNB: Linh miếu tương sinh có huynh đệ; thêm Kình–Đà–Không–Kiếp thì không có anh chị.", anyStars=["Linh Tinh"], severity="info", source="QNB")
    add("HD-ST-DQ", "218/463",
        "Đẩu Quân tại Huynh: cát thì hòa thuận; sát thì hình phạt hoặc tranh chấp.", anyStars=["Đẩu Quân"], severity="info", source="QNB")
    add("HD-ST-CM", "218/463",
        "QNB: Cự Môn Huynh — anh em tham gia thương nghiệp dễ bất hòa; thị phi ám muội làm tổn thương nhau.", anyStars=["Cự Môn"], severity="hung", source="QNB")
    add("HD-ST-PQ", "218/463",
        "Phá Quân Huynh: đối xử bạc với lục thân — khó cưng chiều anh em.", anyStars=["Phá Quân"], severity="hung", source="QNB")
    add("HD-ST-TS", "218/463",
        "Thất Sát Huynh: khí sát làm anh em cãi vã, dễ hình thương.", anyStars=["Thất Sát"], severity="hung", source="QNB")
    add("HD-ST-TC", "218/463",
        "Thiên Cơ chủ Huynh: cơ mưu — anh em thông minh nhưng dễ tính toán.", anyStars=["Thiên Cơ"], severity="info", source="QNB")
    add("HD-ST-TL", "218/463",
        "Tham Lang Huynh: ham hưởng, dễ tranh của/danh với anh em.", anyStars=["Tham Lang"], severity="hung", source="QNB")
    add("HD-ST-VK", "218/463",
        "Vũ Khúc Huynh: tranh quyền lợi, giữ tiền chặt — quan hệ anh em khô cứng.", anyStars=["Vũ Khúc"], severity="hung", source="QNB")
    add("HD-QNB-04", "219/463",
        "Huynh hòa thuận tình cảm thì số lượng anh em thường không đông — QNB cảnh báo đừng đếm người khi đã hòa.",
        severity="ref", source="QNB")
    add("HD-QNB-05", "54/463",
        "Phụ–Huynh nhị hạn gặp sát: xuất gia, dính pháp luật — đọc Huynh không tách khỏi Phụ.",
        severity="hung", source="QNB")
    add("HD-F-01", "120/170",
        "Nữ mệnh: anh chị em gái dễ duyên lệch nếu Hoa–Đào–Hỷ tụ Huynh (phú nôm VTL).",
        gender="Nữ", severity="hung", source="VTL")
    # ===== TỬ TỨC (TT) =====
    add("TT-BASE-01", "92-94/170",
        "Luận TỬ TỨC trước hết xem chính tinh thủ cung, đắc/hãm, rồi mới xét hội/chiếu tam phương tứ chính. Cung chủ về con cái, dòng dõi.",
        severity="ref", source="VTL")
    add("TT-BASE-02", "92/170 + 224/463",
        "VTL thay thế phần Toàn Thư mỏng bằng phú nôm Tử Tức; QNB: khán chính tinh thủ trước, rồi số con và phụ tinh Hình/Sát/Kỵ.",
        severity="ref", source="VTL+QNB")
    add("TT-BASE-03", "135/463",
        "Nữ mệnh: Tử Tức là cường cung — luận con phải xem cùng Phu, Phúc; Mệnh quý một mình không cứu cung Tử xấu.",
        gender="Nữ", severity="ref", source="QNB")
    add("TT-TPTC-01", "92-94/170",
        "Sao thủ phải ở TỬ TỨC; sao hội/củng/chiếu xét trên tam phương tứ chính của cung này.",
        severity="ref", source="VTL")
    add("TT-TPTC-02", "92/170 + 64/170",
        "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng TỬ TỨC: mặt con cái, dòng dõi được nâng. Cát chỉ tính khi còn lực sau đắc/hãm và Không Vong.",
        allGroups=[["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Văn Xương", "Văn Khúc"],
                 ["Tử Vi", "Thiên Phủ", "Thái Dương", "Thái Âm", "Thiên Cơ", "Thiên Đồng", "Thiên Lương", "Thiên Tướng", "Vũ Khúc", "Tham Lang", "Cự Môn", "Liêm Trinh", "Thất Sát", "Phá Quân"]],
        severity="info", source="VTL")
    add("TT-TPTC-03", "92/170 + 273/463",
        "Sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) từ tam hợp hoặc đối cung chiếu TỬ TỨC: kể như cung bị xung phá — không chỉ nhìn sao trong ô.",
        allGroups=[['Tử Vi', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh', 'Thiên Phủ', 'Thái Âm', 'Cự Môn', 'Thiên Tướng', 'Thất Sát', 'Phá Quân'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']], severity="hung", source="VTL+QNB")
    add("TT-DH-01", "92-94/170 + 174/463",
        "Chính tinh thủ TỬ TỨC miếu/vượng: lực thuận trên con cái, dòng dõi — vẫn xét Tuần/Triệt và sát giáp/chiếu.",
        requireMieuVuong=True, severity="info", source="QNB")
    add("TT-DH-02", "92-94/170",
        "Chính tinh thủ TỬ TỨC hãm/bình: con cái, dòng dõi khó lộ trước; cần cát cứu/chế mới nói gỡ.",
        requireHam=True, severity="hung", source="VTL+QNB")
    add("TT-VOID-01", "170/463 + 92/170",
        "TỬ TỨC đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy.",
        severity="hung", source="QNB", anyVoidOnMenh=True)
    add("TT-VOID-02", "170/463 + 92/170",
        "Cát/sát trên TỬ TỨC lúc Không Vong: đắc–hãm thành then, không kết phúc cứng.",
        severity="ref", source="QNB", anyVoidOnMenh=True)
    add("TT-VOID-03", "170/463 + 92/170",
        "TỬ TỨC lạc Không Vong mà thiếu cát cứu: con cái, dòng dõi dễ lận đận; thêm sát thì cục nặng.",
        severity="hung", source="QNB", anyVoidOnMenh=True)
    add("TT-VOID-04", "170/463 + 92/170",
        "Mã/Lộc hội TỬ TỨC đang Tuần/Triệt: vong mã — động lực con cái, dòng dõi dễ hao tán.",
        severity="hung", source="QNB", anyVoidOnMenh=True)
    add("TT-VOID-05", "170/463 + 92/170",
        "TỬ TỨC đúng cung Tuần Trung: ưu tiên xét cát còn lực trước khi kết.",
        severity="ref", source="QNB", tuanOnMenh=True)
    add("TT-VOID-06", "170/463 + 92/170",
        "TỬ TỨC đúng cung Triệt Lộ: đường con cái, dòng dõi dễ bị chặn — cần cát cứu.",
        severity="ref", source="QNB", trietOnMenh=True)
    add("TT-VTS-01", "174/463 + 92/170",
        "TỬ TỨC an Sinh–Vượng: khí cường hơn trên con cái, dòng dõi nếu không lạc Không Vong.", trangSinh=['Tràng Sinh', 'Đế Vượng'], severity="info", source="QNB")
    add("TT-VTS-02", "174/463 + 92/170",
        "Quan Đới/Lâm Quan tại TỬ TỨC: khí trưởng thành, con cái, dòng dõi mở cửa hơn cung suy tuyệt.", trangSinh=['Quan Đới', 'Lâm Quan'], severity="info", source="QNB")
    add("TT-VTS-03", "174/463 + 92/170",
        "Mộc Dục/Suy tại TỬ TỨC: gần bại — con cái, dòng dõi dễ thành hoa sớm tàn nếu thiếu chế.", trangSinh=['Mộc Dục', 'Suy'], severity="hung", source="QNB")
    add("TT-VTS-04", "174/463 + 92/170",
        "Bệnh/Tử/Mộ/Tuyệt tại TỬ TỨC: bại tuyệt — con cái, dòng dõi nghiêng hung nếu thiếu cát miếu.", trangSinh=['Bệnh', 'Tử', 'Mộ', 'Tuyệt'], severity="hung", source="QNB")
    add("TT-GIAP-01", "454-459/463 + 92/170",
        "Tả–Hữu giáp TỬ TỨC: quý cách — kẹp nâng con cái, dòng dõi.", giapSplitPairs=[['Tả Phù'], ['Hữu Bật']], severity="info", source="QNB")
    add("TT-GIAP-02", "454-459/463 + 92/170",
        "Khôi–Việt giáp TỬ TỨC: danh vị/ quý nhân kẹp cửa con cái, dòng dõi.", giapSplitPairs=[['Thiên Khôi'], ['Thiên Việt']], severity="info", source="QNB")
    add("TT-GIAP-03", "454-459/463 + 92/170",
        "Xương–Khúc giáp TỬ TỨC: văn khí/tên tuổi hỗ con cái, dòng dõi.", giapSplitPairs=[['Văn Xương'], ['Văn Khúc']], severity="info", source="QNB")
    add("TT-GIAP-04", "454-459/463 + 92/170",
        "Nhật–Nguyệt giáp TỬ TỨC: quý/phú then cho con cái, dòng dõi.", giapSplitPairs=[['Thái Dương'], ['Thái Âm']], severity="info", source="QNB")
    add("TT-GIAP-05", "454-459/463 + 92/170",
        "Tử–Phủ giáp TỬ TỨC: khí đế phủ kẹp ngoài ô.", giapSplitPairs=[['Tử Vi'], ['Thiên Phủ']], severity="info", source="QNB")
    add("TT-GIAP-06", "454-459/463 + 92/170",
        "Kiếp–Không giáp TỬ TỨC: bại cục — cô độc/hao tổn đụng con cái, dòng dõi.", giapSplitPairs=[['Địa Kiếp'], ['Địa Không']], severity="hung", source="QNB")
    add("TT-GIAP-07", "454-459/463 + 92/170",
        "Hỏa–Linh giáp TỬ TỨC: lửa kẹp ngoài — con cái, dòng dõi dễ đứt đoạn.", giapSplitPairs=[['Hỏa Tinh'], ['Linh Tinh']], severity="hung", source="QNB")
    add("TT-GIAP-08", "454-459/463 + 92/170",
        "Kình–Đà giáp TỬ TỨC: sát ngoài kẹp — hung nếu không cát giáp cứu.", giapSplitPairs=[['Kình Dương'], ['Đà La']], severity="hung", source="QNB")
    add("TT-GIAP-09", "459/463",
        "Sát Kình–Đà/Hỏa–Linh/Kiếp–Không đóng giáp TỬ TỨC: khí bại từ ngoài — cát giáp không cứu hết nếu sát chồng.",
        giapAnyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'], severity="hung", source="QNB")
    add("TT-GIAP-10", "458/463",
        "Khoa–Quyền–Lộc giáp/hội TỬ TỨC: phú quý nếu không sát tụ làm hư danh trên con cái, dòng dõi.",
        giapAnyStars=["Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Lộc Tồn"], severity="info", source="QNB")
    add("TT-VCD-01", "459/463 + 92/170",
        "TỬ TỨC vô chính diệu: mượn chính tinh đối cung, lực yếu hơn thủ.",
        voChinhDieu=True, severity="ref", source="VTL+QNB")
    add("TT-VCD-02", "459/463",
        "TỬ TỨC vô chính lạc Không Vong: trống chồng án — chỉ còn nói gỡ nếu TPTC cát thực.",
        voChinhDieu=True, anyVoidOnMenh=True, severity="hung", source="QNB")
    add("TT-THAN-01", "92/170 + 64/170",
        "Thân đóng tại TỬ TỨC: dụng gắn con cái, dòng dõi — tốt/xấu cung này ảnh hưởng biểu lộ đời sống.",
        thanDong=True, severity="ref", source="VTL")
    add("TT-THAN-02", "92/170",
        "Thân–TỬ TỨC đồng cung sát tụ (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): xấu nhân đôi trên con cái, dòng dõi.",
        thanDong=True, anyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'], severity="hung", source="VTL")
    add("TT-QNB-01", "224/463",
        "QNB khán Tử Tức: chính tinh quý (miếu/vượng) thủ cung thì con phồn thịnh quý hiển; Hình/Sát tùy theo có khắc.",
        severity="ref", source="QNB")
    add("TT-QNB-02", "227/463",
        "Đẩu Quân qua Tử Tức: cát thì con thịnh; hung thì hình khắc hoặc phá gia chi tử.",
        anyStars=["Đẩu Quân"], severity="ref", source="QNB")
    add("TT-QNB-03", "22/463",
        "Tử Tức nhược mà đắc: vẫn phải xem cát phù — không kết quý tử suông nếu Phụ–Phu cũng xấu.",
        severity="ref", source="QNB")
    add("TT-PHU-01", "92-94/170",
        "Phú nôm: Tử cung Kiếp–Không — nuôi con không mát đã ba bốn lần.", severity="hung", source="VTL", allGroups=[['Địa Kiếp'], ['Địa Không']])
    add("TT-PHU-02", "92-94/170",
        "Phú nôm: Khốc–Hư gặp Dưỡng — sinh nhiều nuôi ít, gian chuân.", severity="hung", source="VTL")
    add("TT-PHU-03", "92-94/170",
        "Phú nôm: Hình–Hao trước cửa — hiếm hoi đông con.", severity="hung", source="VTL")
    add("TT-PHU-04", "92-94/170",
        "Phú nôm: Thiên Hình–Sát Hổ tại Tử — đến già chẳng thấy bồng tay mang.", severity="hung", source="VTL")
    add("TT-PHU-05", "92-94/170",
        "Phú nôm: Tử xung chiếu Sát–Đà–Kiếp–Không — con ngẩn ngô.", severity="hung", source="VTL")
    add("TT-PHU-06", "92-94/170",
        "Phú nôm: Không–Kiếp trùng giao Tử — bệnh phùng băng huyết, thay bào phù hoa.", severity="hung", source="VTL")
    add("TT-PHU-07", "92-94/170",
        "Phú nôm: Quý tinh hội Thân–Dậu Tử — tối phật mới sinh (muộn con nhưng có).", severity="info", source="VTL", anyStars=['Thiên Khôi', 'Thiên Việt'])
    add("TT-PHU-08", "92-94/170",
        "Phú nôm: Tràng Sinh–Đế Vượng tại Tử — đa nhân; giáp Nhật Nguyệt có lần sinh đôi.", severity="info", source="VTL")
    add("TT-PHU-09", "92-94/170",
        "Phú nôm: Đế Vượng + Thai + Khôi + Tướng — có dò bào hai ngả anh em.", severity="info", source="VTL")
    add("TT-PHU-10", "92-94/170",
        "Phú nôm: Đà–Kỵ hàng Tử cung — sinh hiếm rõ.", severity="hung", source="VTL")
    add("TT-PHU-11", "92-94/170",
        "Phú nôm: Hổ Lang–Không–Kiếp–Tang — sinh không mát ba bốn lần.", severity="hung", source="VTL")
    add("TT-PHU-12", "92-94/170",
        "Phú nôm: Sinh con Quyền–Lộc–Khôi–Việt–Văn — hiển vinh, đỗ đầu.", severity="info", source="VTL", anyStars=['Hóa Quyền', 'Hóa Lộc', 'Thiên Khôi', 'Thiên Việt', 'Văn Xương', 'Văn Khúc'])
    add("TT-PHU-13", "92-94/170",
        "Phú nôm: Xương–Khúc giáp Tử — Long Phượng sang giàu, tặng phong.", severity="info", source="VTL")
    add("TT-PHU-14", "92-94/170",
        "Phú nôm: Tử Thai + Tướng + Phục Binh — vộ chồng tư tình.", severity="hung", source="VTL")
    add("TT-PHU-15", "92-94/170",
        "Phú nôm: Cô Thần–Quả Tú Tử cung — gian chuân vất vả sinh con.", severity="hung", source="VTL")
    add("TT-PHU-16", "92-94/170",
        "Phú nôm: Thai + Tả–Hữu — sinh có kẻ vộ lẽ (tiểu tinh bên dòng).", severity="hung", source="VTL")
    add("TT-PHU-17", "92-94/170",
        "Phú nôm: Vũ/Xương hoặc Khúc ngồi Tử — con xinh hơn người.", severity="info", source="VTL")
    add("TT-PHU-18", "92-94/170",
        "Phú nôm: Khốc–Hư + Dưỡng không đành; Tướng–Binh xung phá — hoang thai.", severity="hung", source="VTL")
    add("TT-PHU-19", "92-94/170",
        "Phú nôm: Tử có Khúc–Xương — con dễ ăn chơi (VTL phú cảnh báo).", severity="hung", source="VTL")
    add("TT-PHU-20", "92-94/170",
        "Phú nôm: Kình + Thiên Hư — hữu sinh vô dưỡng, lo một đời.", severity="hung", source="VTL", allGroups=[['Kình Dương'], ['Thiên Hư']])
    add("TT-PHU-21", "92-94/170",
        "Phú nôm: Đẩu Quân tại Tử — hiếm con; cát giao may còn mong.", severity="hung", source="VTL")
    add("TT-PHU-22", "92-94/170",
        "Phú nôm: Dương–Đà + Tuyệt xung Mão–Dậu–Tỵ–Ngọ — uổng công sinh thành.", severity="hung", source="VTL")
    add("TT-PHU-23", "92-94/170",
        "Phú nôm: Hỏa Linh–Kình lâm Tử — con sinh ra dễ liệt tật.", severity="hung", source="VTL")
    add("TT-PHU-24", "92-94/170",
        "Phú nôm: Thất Sát hãm + Thiên Hình — con lưu manh hoang tàng.", severity="hung", source="VTL")
    add("TT-PHU-25", "92-94/170",
        "Phú nôm: Phá Quân ba trẻ bất tài; Lộc + Sát gia Tử hiếm vô cùng.", severity="hung", source="VTL")
    add("TT-QNB-04", "13/463",
        "Kình Dương–Hao–Sát tại Tử Tức: nói con chủ yếu do Kình/Hao/Sát — hiếm con, khó nuôi.", severity="hung", source="QNB", anyStars=['Kình Dương'])
    add("TT-QNB-05", "15/463",
        "Hình sát Tử Tức: già không con chăm; chiếu Tài thì tiền tụt.", severity="hung", source="QNB")
    add("TT-QNB-06", "22/463",
        "Tử Tức đắc + cát phụ: sinh quý tử; độc thủ vô tướng tá: con ít, cô đơn.", severity="info", source="QNB")
    add("TT-QNB-07", "26/463",
        "Bát Tọa + cát miếu/vượng tại Tử: quý tử quyền binh.", severity="info", source="QNB", anyStars=['Bát Tọa'])
    add("TT-QNB-08", "36/463",
        "Tử Tức: Chiêu hung tổn con; cương mà như không — nói thẳng khi có Kỵ/sát.", severity="hung", source="QNB", anyStars=['Hóa Kỵ'])
    add("TT-QNB-09", "37/463",
        "Tử đắc: con thành đạt; đổi hung thành cát nếu Mệnh đắc và Phu không khuyết.", severity="info", source="QNB")
    add("TT-QNB-10", "39/463",
        "Tử Tức: con cô đơn; Phu chia lòng — đọc chung khung lục thân.", severity="hung", source="QNB")
    add("TT-QNB-11", "41/463",
        "Tử Tức trước tổn sau thành — Phá Quân thần hệ Phu–Tử.", severity="ref", source="QNB", anyStars=['Phá Quân'])
    add("TT-QNB-12", "224/463",
        "Tử Tức có Hình/Sát thủ: không khắc thì con phá gia chi tử, ngang ngược.", severity="hung", source="QNB")
    add("TT-QNB-13", "168/463",
        "Nữ Tham hãm: khắc Tử Tức — nuôi con gian nan (QNB thơ cảnh báo).", severity="hung", source="QNB", gender="Nữ", anyStars=['Tham Lang'])
    add("TT-QNB-14", "250/463",
        "Phụ–Phu–Tử đều Kiếp–Không–Sát–Kỵ: mệnh tăng đạo; không thì cô bần.", severity="hung", source="QNB")
    add("TT-QNB-15", "94/463",
        "Cô khắc lục thân: khắc Tử trong nhà — không tăng thì bần tiện.", severity="hung", source="QNB")
    add("TT-ST-TV", "224/463",
        "Tử Vi Tử Tức quý tinh: con phồn thịnh, có cửa quý tử nếu miếu/vượng.", anyStars=["Tử Vi"], severity="info", source="QNB")
    add("TT-ST-TV-S", "224/463",
        "Tử Vi tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Tử Vi"], allGroups=[["Tử Vi"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-ST-TL", "224/463",
        "Tham Tử: đa con nếu đắc; hãm nữ phi tường — khắc dưỡng con.", anyStars=["Tham Lang"], severity="info", source="QNB")
    add("TT-ST-TL-S", "224/463",
        "Tham Lang tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Tham Lang"], allGroups=[["Tham Lang"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-ST-PQ", "224/463",
        "Phá Quân thần Tử/Phu: con phá gia hoặc bất tài nếu thiếu cát.", anyStars=["Phá Quân"], severity="hung", source="QNB")
    add("TT-ST-PQ-S", "224/463",
        "Phá Quân tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Phá Quân"], allGroups=[["Phá Quân"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-ST-TC", "224/463",
        "Thiên Cơ hệ Tử: con thông minh, đông nếu cát — Mộc hóa thiện.", anyStars=["Thiên Cơ"], severity="info", source="QNB")
    add("TT-ST-TC-S", "224/463",
        "Thiên Cơ tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Thiên Cơ"], allGroups=[["Thiên Cơ"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-ST-CM", "224/463",
        "Cự Môn Tử: thị phi làm hại con; + Hình/Sát dễ hình khắc.", anyStars=["Cự Môn"], severity="hung", source="QNB")
    add("TT-ST-CM-S", "224/463",
        "Cự Môn tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Cự Môn"], allGroups=[["Cự Môn"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-ST-VK", "224/463",
        "Vũ Khúc Tử: con cứng cáp; + Quyền–Lộc quyền binh.", anyStars=["Vũ Khúc"], severity="info", source="QNB")
    add("TT-ST-VK-S", "224/463",
        "Vũ Khúc tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Vũ Khúc"], allGroups=[["Vũ Khúc"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-ST-LTG", "224/463",
        "Thiên Lương Tử: con hiếu thảo nếu đắc; hãm dễ muộn con.", anyStars=["Thiên Lương"], severity="info", source="QNB")
    add("TT-ST-LTG-S", "224/463",
        "Thiên Lương tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Thiên Lương"], allGroups=[["Thiên Lương"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-ST-TT", "224/463",
        "Thiên Tướng Tử: con hiếu, có cửa quan danh nếu cát tụ.", anyStars=["Thiên Tướng"], severity="info", source="QNB")
    add("TT-ST-TT-S", "224/463",
        "Thiên Tướng tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Thiên Tướng"], allGroups=[["Thiên Tướng"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-ST-TA", "224/463",
        "Thái Âm Tử: con gái nhiều hoặc âm thịnh; Dậu–Hợi đắc đẹp.", anyStars=["Thái Âm"], severity="info", source="QNB")
    add("TT-ST-TA-S", "224/463",
        "Thái Âm tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Thái Âm"], allGroups=[["Thái Âm"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-ST-TD", "224/463",
        "Thái Dương Tử: con nam quang đại nếu miếu; hãm dễ khắc.", anyStars=["Thái Dương"], severity="info", source="QNB")
    add("TT-ST-TD-S", "224/463",
        "Thái Dương tại Tử Tức có Hình/Sát/Kỵ TPTC: con phá giá hoặc hình khắc — không kết nhẹ.",
        anyStars=["Thái Dương"], allGroups=[["Thái Dương"], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ', 'Thiên Hình']], severity="hung", source="QNB")
    add("TT-F-01", "135/463",
        "Nữ mệnh: Tử Tức cường cung — cung Phu quý mới đáng kể cho đường con.",
        gender="Nữ", severity="ref", source="QNB")
    add("TT-F-02", "168/463",
        "Nữ Tham hãm khắc Tử: nuôi dưỡng con gian nan — nói thẳng theo QNB.",
        gender="Nữ", requireHam=True, anyStars=["Tham Lang"], severity="hung", source="QNB")

PART3_EXPECTED = {
    "TẬT ÁCH": 97,
    "HUYNH ĐỆ": 58,
    "TỬ TỨC": 94,
}
