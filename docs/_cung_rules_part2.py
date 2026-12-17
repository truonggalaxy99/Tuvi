# -*- coding: utf-8 -*-
"""Synth rules part 2 — PHÚC ĐỨC, PHỤ MẪU, NÔ BỘC, ĐIỀN TRẠCH (VTL + QNB, viết lại)."""


def register(add):

    # ========== PHÚC ĐỨC ==========
    add("PD-BASE-01", "84/170 + 57/463",
        "Luận PHÚC ĐỨC: đọc chính tinh thủ, đắc/hãm, rồi hội tụ cát–sát tam phương tứ chính — không kết từ một ô.",
        severity="ref",
        source="VTL+QNB"
    )
    add("PD-BASE-02", "57/463",
        "QNB: phân thể–dụng và căn nguyên lưu chuyển tam hợp khi khóa PHÚC ĐỨC.",
        severity="ref",
        source="QNB"
    )
    add("PD-BASE-03", "9/463 + 135/463",
        "Nam cư Sinh–Vượng trên Phúc cần đắc địa; nữ cư Tử–Tuyệt chuyên khán Phúc Đức — hai giới không đọc giống.",
        severity="ref",
        source="QNB"
    )
    add("PD-TPTC-01", "84-86/170",
        "Sao thủ phải ở ô PHÚC ĐỨC; sao chiếu/củng từ tam hợp + đối cung cùng được xét (TPTC).",
        severity="ref",
        source="VTL+QNB"
    )
    add("PD-TPTC-02", "84-86/170",
        "TPTC quanh PHÚC ĐỨC có Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc: cục thuận nâng rõ.",
        allGroups=[['Tử Vi', 'Thiên Phủ', 'Thái Dương', 'Thái Âm', 'Thiên Cơ', 'Thiên Đồng', 'Thiên Lương', 'Thiên Tướng', 'Vũ Khúc', 'Tham Lang', 'Cự Môn', 'Liêm Trinh', 'Thất Sát', 'Phá Quân'], ['Tả Phù', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt', 'Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc', 'Văn Xương', 'Văn Khúc']],
        source="VTL"
    )
    add("PD-TPTC-03", "84-86/170",
        "Sát ở tam hợp/đối chiếu về PHÚC ĐỨC: kể như cung bị xung phá.",
        severity="hung",
        allGroups=[['Tử Vi', 'Thiên Phủ', 'Thái Dương', 'Thái Âm', 'Thiên Cơ', 'Thiên Đồng', 'Thiên Lương', 'Thiên Tướng', 'Vũ Khúc', 'Tham Lang', 'Cự Môn', 'Liêm Trinh', 'Thất Sát', 'Phá Quân'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']],
        source="VTL+QNB"
    )

    # ----- PHÚC ĐỨC: Có sao VTL -----
    add("PD-TV-01", "84-86/170",
        "Tử Vi thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Hưởng phúc an lạc. Cùng Thiên Phủ suốt đời tốt lành. Cùng Phá Quân lo nghĩ buồn phiền. Cùng Thiên Cơ hưởng phúc chung thân. Gặp Kình/Đà, Hỏa/Linh, Không/Kiếp phúc phận kém.",
        severity="hung",
        scope="ban",
        anyStars=['Tử Vi'],
        source="VTL"
    )
    add("PD-TV-S01", "84-86/170",
        "Tử Vi tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Tử Vi'],
        allGroups=[['Tử Vi'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-TD-01", "84-86/170",
        "Thái Dương thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Hoạ trung gặp phúc. Cùng Thái Âm vui sướng. Cùng Cự Môn lo phiền. Cùng Thiên Lương an ổn. Gặp Kình/Đà, Hỏa/Linh, Không/Kiếp suốt đời gặp chướng ngại.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Dương'],
        source="VTL"
    )
    add("PD-TD-S01", "84-86/170",
        "Thái Dương tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Dương'],
        allGroups=[['Thái Dương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-VK-01", "84-86/170",
        "Vũ Khúc thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Nhập miếu an nhiên hưởng phúc, hãm địa lo phiền. Cùng Phá Quân bôn tẩu. Cùng Thất Sát đau ốm lo phiền. Gặp Hỏa Linh tốt, gặp Tham Lang hay.",
        severity="hung",
        scope="ban",
        anyStars=['Vũ Khúc'],
        source="VTL"
    )
    add("PD-VK-S01", "84-86/170",
        "Vũ Khúc tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Vũ Khúc'],
        allGroups=[['Vũ Khúc'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-TĐ-01", "84-86/170",
        "Thiên Đồng thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): An ổn sung sướng. Cùng Cự Môn nhiều buồn hơn vui. Cùng Thiên Lương thanh nhàn. Cùng Thái Âm hưởng phúc.",
        scope="ban",
        anyStars=['Thiên Đồng'],
        source="VTL"
    )
    add("PD-LT-01", "84-86/170",
        "Liêm Trinh thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Độc thủ đắc địa có mả cứu bấn lúc bí lại thông. Cùng Thiên Đồng vừa phúc vừa thọ. Cùng Thiên Phủ an lạc. Cùng Phá Quân bất an thêm Kình/Đà Linh hoả lao khổ suốt đồi.",
        severity="hung",
        scope="ban",
        anyStars=['Liêm Trinh'],
        source="VTL"
    )
    add("PD-LT-S01", "84-86/170",
        "Liêm Trinh tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Liêm Trinh'],
        allGroups=[['Liêm Trinh'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-TP-01", "84-86/170",
        "Thiên Phủ thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): An tĩnh hưởng phúc. Cùng Tử Vi an dật. Cùng Liêm Trinh thân an tâm bất an. Cùng Vũ Khúc tuổi Trẻ gian nan về sau mới nhàn nhã. Bị Kình/Đà, Hỏa/Linh, Không/Kiếp lao khổ độ nhật.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Phủ'],
        source="VTL"
    )
    add("PD-TP-S01", "84-86/170",
        "Thiên Phủ tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Phủ'],
        allGroups=[['Thiên Phủ'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-TL-01", "84-86/170",
        "Tham Lang thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Lao tâm khổ tứ. Cùng Liêm Trinh phận mỏng. Cùng Tử Vi mãn niên nhàn tản.",
        severity="hung",
        scope="ban",
        anyStars=['Tham Lang'],
        source="VTL"
    )
    add("PD-CM-01", "84-86/170",
        "Cự Môn thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Lao lực bất an. Cùng Thái Dương vui buồn thất thất thường. Cùng Thiên Cơ lao tâm. Cùng Thiên Đồng hưởng phúc. Bị Kình/Đà, Hỏa/Linh, Không/Kiếp cuộc đời hay lo.",
        severity="hung",
        scope="ban",
        anyStars=['Cự Môn'],
        source="VTL"
    )
    add("PD-CM-S01", "84-86/170",
        "Cự Môn tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Cự Môn'],
        allGroups=[['Cự Môn'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-TT-01", "84-86/170",
        "Thiên Tướng thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): An dật hưởng phúc hữu thọ. Cùng Tử Vi khoái lạc. Cùng Thiên Cơ trong khi thiên hạ lo thì mình an. Cùng Thái dương phúc thọ song toàn thêm Kình/Đà, Linh hoả, Không/Kiếp không được nhàn tĩnh.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Tướng'],
        source="VTL"
    )
    add("PD-TT-S01", "84-86/170",
        "Thiên Tướng tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Tướng'],
        allGroups=[['Thiên Tướng'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-TS-01", "84-86/170",
        "Thất Sát thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Nhập miếu hưởng phúc, hãm địa thêm Kình/Đà , Hỏa/Linh lao tâm phí lực. Cùng Vũ Khúc bất an. Cùng Liêm Trinh tân khổ. Cùng Tử Vi trước vất vả sau an nhàn, cuối đời mới như ý tọai tâm. Nữ Mệnh nếu có sao thất Sát đơn thủ Phúc Đức cung tất sẽ làm nô tỳ hay kỹ nữ.",
        severity="hung",
        scope="ban",
        anyStars=['Thất Sát'],
        source="VTL"
    )
    add("PD-TS-S01", "84-86/170",
        "Thất Sát tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thất Sát'],
        allGroups=[['Thất Sát'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-PQ-01", "84-86/170",
        "Phá Quân thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Lao tâm phí lực. Cùng Vũ Khúc vất vả. Cùng Liêm Trinh chăm chỉ chòu khó. Cùng Tử Vi an lạc thêm Kình/Đà , Hỏa/Linh cuộc sống nhiều buồn lo.",
        severity="hung",
        scope="ban",
        anyStars=['Phá Quân'],
        source="VTL"
    )
    add("PD-PQ-S01", "84-86/170",
        "Phá Quân tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Phá Quân'],
        allGroups=[['Phá Quân'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-VX-01", "84-86/170",
        "Văn Xương thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Được cát tinh phù trợ hưởng phúc. Hãm địa gặp Kình/Đà, Hỏa/Linh, Không/Kiếp số phận long đong.",
        severity="hung",
        scope="ban",
        anyStars=['Văn Xương'],
        source="VTL"
    )
    add("PD-VX-S01", "84-86/170",
        "Văn Xương tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Văn Xương'],
        allGroups=[['Văn Xương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-TPF-01", "84-86/170",
        "Tả Phù thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Được cát tinh trợ hưởng phúc. Độc thủ về già sung sướng gặp Kình/Đà, Hỏa/Linh, không Kiếp khổ sổ.",
        severity="hung",
        scope="ban",
        anyStars=['Tả Phù'],
        source="VTL"
    )
    add("PD-TPF-S01", "84-86/170",
        "Tả Phù tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Tả Phù'],
        allGroups=[['Tả Phù'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-HB-01", "84-86/170",
        "Hữu Bật thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Bình sinh phúc lộc toàn mỹ được cát tinh phù suốt đời không lo. Bị Kình/Đà, Linh hoả, Không/Kiếp lao tâm vất vả.",
        severity="hung",
        scope="ban",
        anyStars=['Hữu Bật'],
        source="VTL"
    )
    add("PD-HB-S01", "84-86/170",
        "Hữu Bật tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Hữu Bật'],
        allGroups=[['Hữu Bật'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-LTN-01", "84-86/170",
        "Lộc Tồn thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): Chung thân phúc lộc. Bị dương đà, Hỏa Linh ,Không/Kiếp cả thân lẫn tâm đều lo phiền.",
        severity="hung",
        scope="ban",
        anyStars=['Lộc Tồn'],
        source="VTL"
    )
    add("PD-LTN-S01", "84-86/170",
        "Lộc Tồn tại PHÚC ĐỨC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Lộc Tồn'],
        allGroups=[['Lộc Tồn'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-TK-01", "84-86/170",
        "Thiên Khôi thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): được làm bạn với quý nhân hưởng phúc",
        scope="ban",
        anyStars=['Thiên Khôi'],
        source="VTL"
    )
    add("PD-KD-01", "84-86/170",
        "Kình Dương thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): nhập miếu phúc đến trong thồi lao loạn, bó cực thái lai, hãm địa bôn tẩu phiêu bạt",
        severity="hung",
        scope="ban",
        anyStars=['Kình Dương'],
        source="VTL"
    )
    add("PD-HT-01", "84-86/170",
        "Hỏa Tinh thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): tuổi trẻ nếm trải cay đắng, vãn niên mới khá",
        severity="ref",
        scope="ban",
        anyStars=['Hỏa Tinh'],
        source="VTL"
    )
    add("PD-LTI-01", "84-86/170",
        "Linh Tinh thủ PHÚC ĐỨC (phúc thọ, hưởng thụ, nền âm đức): độc thủ vất vả long đong",
        severity="hung",
        scope="ban",
        anyStars=['Linh Tinh'],
        source="VTL"
    )
    add("PD-TS-F01", "84/170 + 245/463",
        "Nữ mệnh Thất Sát đơn thủ Phúc Đức: QNB/VTL ghi cửa tỳ thiếp/kỹ xướng — nói thẳng.",
        severity="hung",
        gender="Nữ",
        scope="ban",
        anyStars=['Thất Sát'],
        source="VTL+QNB"
    )
    add("PD-DH-01", "84-86/170",
        "Luận PHÚC ĐỨC: đắc/hãm chính tinh thủ là then; Không Vong làm đắc thất nặng hơn.",
        severity="ref",
        source="VTL+QNB"
    )
    add("PD-DH-02", "174/463",
        "Chính tinh thủ PHÚC ĐỨC miếu/vượng: lực thuận nếu không Tuần/Triệt và sát phá nặng.",
        requireMieuVuong=True,
        source="QNB"
    )
    add("PD-DH-03", "164/463",
        "Chính tinh thủ PHÚC ĐỨC hãm/bình: cát cứu mới được nói gỡ.",
        severity="hung",
        requireHam=True,
        source="VTL+QNB"
    )
    add("PD-VOID-01", "170/463",
        "PHÚC ĐỨC đóng Tuần/Triệt (Không Vong): cát giảm lực, sát giảm uy — đắc/hãm và cát cứu thành then.",
        severity="hung",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("PD-VOID-02", "174/463",
        "PHÚC ĐỨC tọa Không Vong: luận thăng trầm theo then yếu, không kết cứng.",
        severity="ref",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("PD-VOID-03", "201/463",
        "PHÚC ĐỨC Không Vong thiếu cát tụ: chủ đề cung dễ lận đận; thêm sát thì khó thành.",
        severity="hung",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("PD-VOID-TUAN", "293/463",
        "PHÚC ĐỨC đúng cung Tuần: ưu tiên cát còn lực trước khi kết.",
        severity="ref",
        tuanOnMenh=True,
        source="QNB"
    )
    add("PD-VOID-TRIET", "293/463",
        "PHÚC ĐỨC đúng cung Triệt: triệt cắt ngang — cần cát cứu.",
        severity="ref",
        trietOnMenh=True,
        source="QNB"
    )
    add("PD-VOID-05", "85/170",
        "Phú nôm Phúc: Kiếp Không, Tuần Triệt gia liên — mộ địa/ông mất mả (ref tiền nhân).",
        severity="ref",
        anyVoidOnMenh=True,
        allGroups=[['Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PD-VTS-01", "174/463",
        "PHÚC ĐỨC an Tràng Sinh/Đế Vượng: cường cung, thuận nếu không Không Vong.",
        trangSinh=['Tràng Sinh', 'Đế Vượng'],
        source="QNB"
    )
    add("PD-VTS-02", "174/463",
        "PHÚC ĐỨC an Quan Đới/Lâm Quan: danh/khí trưởng thành hơn cung suy.",
        trangSinh=['Quan Đới', 'Lâm Quan'],
        source="QNB"
    )
    add("PD-VTS-03", "164/463",
        "PHÚC ĐỨC an Mộc Dục/Suy: dễ hoa sớm tàn nếu thiếu cát.",
        severity="hung",
        trangSinh=['Mộc Dục', 'Suy'],
        source="QNB"
    )
    add("PD-VTS-04", "164/463",
        "PHÚC ĐỨC an Bệnh/Tử/Mộ/Tuyệt: bại tuyệt — hung nếu thiếu cát miếu.",
        severity="hung",
        trangSinh=['Bệnh', 'Tử', 'Mộ', 'Tuyệt'],
        source="QNB"
    )
    add("PD-VTS-05", "4/463",
        "PHÚC ĐỨC an Thai/Dưỡng: lực non — luận chậm hơn Sinh Vượng.",
        severity="ref",
        trangSinh=['Thai', 'Dưỡng'],
        source="QNB"
    )
    add("PD-VTS-06", "174/463",
        "PHÚC ĐỨC Sinh/Vượng mà Tuần/Triệt: Không Vong then — không kết phúc cứng.",
        severity="hung",
        anyVoidOnMenh=True,
        trangSinh=['Tràng Sinh', 'Đế Vượng'],
        source="QNB"
    )
    add("PD-GIAP-01", "456/463",
        "Tả–Hữu giáp PHÚC ĐỨC: quý cách.",
        giapSplitPairs=[['Tả Phù'], ['Hữu Bật']],
        source="QNB"
    )
    add("PD-GIAP-02", "455/463",
        "Khôi–Việt giáp PHÚC ĐỨC: kỳ cách.",
        giapSplitPairs=[['Thiên Khôi'], ['Thiên Việt']],
        source="QNB"
    )
    add("PD-GIAP-03", "454/463",
        "Xương–Khúc giáp PHÚC ĐỨC: văn khí nổi.",
        giapSplitPairs=[['Văn Xương'], ['Văn Khúc']],
        source="QNB"
    )
    add("PD-GIAP-04", "454/463",
        "Nhật–Nguyệt giáp PHÚC ĐỨC: quý/phú then.",
        giapSplitPairs=[['Thái Dương'], ['Thái Âm']],
        source="QNB"
    )
    add("PD-GIAP-05", "454/463",
        "Tử–Phủ giáp PHÚC ĐỨC: quý cách.",
        giapSplitPairs=[['Tử Vi'], ['Thiên Phủ']],
        source="QNB"
    )
    add("PD-GIAP-06", "458/463",
        "Khoa–Quyền–Lộc giáp/hội PHÚC ĐỨC: phú quý nếu không sát hư danh.",
        giapAnyStars=['Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc'],
        source="QNB"
    )
    add("PD-GIAP-07", "459/463",
        "Kiếp–Không giáp PHÚC ĐỨC: bại cục.",
        severity="hung",
        giapSplitPairs=[['Địa Kiếp'], ['Địa Không']],
        source="QNB"
    )
    add("PD-GIAP-08", "455/463",
        "Hỏa–Linh giáp PHÚC ĐỨC: bại cục.",
        severity="hung",
        giapSplitPairs=[['Hỏa Tinh'], ['Linh Tinh']],
        source="QNB"
    )
    add("PD-GIAP-09", "455/463",
        "Kình–Đà giáp PHÚC ĐỨC kèm Hóa Kỵ trong ô: bại cục.",
        severity="hung",
        anyStars=['Hóa Kỵ'],
        giapSplitPairs=[['Kình Dương'], ['Đà La']],
        source="QNB"
    )
    add("PD-VCD-01", "459/463",
        "PHÚC ĐỨC vô chính diệu: nhị tính diên sinh — mượn chính tinh đối cung, lực yếu hơn thủ.",
        severity="hung",
        voChinhDieu=True,
        source="QNB"
    )
    add("PD-VCD-02", "64/170 + 459/463",
        "VCD tại PHÚC ĐỨC: vẫn xét TPTC; tam phương Tử–Phủ–Tướng hội thì đỡ hơn VCD trống.",
        voChinhDieu=True,
        anyStarsTptc=['Tử Vi', 'Thiên Phủ', 'Thiên Tướng'],
        source="QNB"
    )
    add("PD-VCD-03", "459/463",
        "PHÚC ĐỨC vô chính lại Không Vong: trống chồng án ngữ — cát TPTC mới gỡ được.",
        severity="hung",
        anyVoidOnMenh=True,
        voChinhDieu=True,
        source="QNB"
    )
    add("PD-THAN-01", "64/170",
        "Thân đồng cung PHÚC ĐỨC: tốt tăng, xấu tăng — không tách thể–dụng.",
        severity="ref",
        thanDong=True,
        source="VTL"
    )
    add("PD-THAN-02", "64/170",
        "Thân–PHÚC ĐỨC đồng cung sát tụ: hung nhân đôi.",
        severity="hung",
        thanDong=True,
        anyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'],
        source="VTL"
    )
    add("PD-THAN-03", "64/170",
        "Thân đồng PHÚC ĐỨC có Tả/Hữu hoặc Khoa–Quyền–Lộc: thuận dày hơn cung đơn cát.",
        thanDong=True,
        anyStars=['Tả Phù', 'Hữu Bật', 'Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc', 'Lộc Tồn'],
        source="VTL+QNB"
    )

    # ----- PHÚC ĐỨC: phú nôm -----
    add("PD-PHU-01", "84-86/170",
        "Phú nôm PHÚC ĐỨC: sau đây:",
        severity="ref",
        source="VTL"
    )
    add("PD-PHU-02", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Phá Tí Ngọ trưởng phiêu lưu",
        severity="hung",
        source="VTL"
    )
    add("PD-PHU-03", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Thủy Kim hộp cách, Sửu Mùi Khúc Xương",
        severity="ref",
        source="VTL"
    )
    add("PD-PHU-04", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Dần Thân không Kiếp cô hàn",
        severity="hung",
        source="VTL"
    )
    add("PD-PHU-05", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Cự Cô Mão Dậu phúc càng thêm hay",
        severity="hung",
        source="VTL"
    )
    add("PD-PHU-06", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Thìn Tuất Tham Vũ cũng hay",
        severity="ref",
        source="VTL"
    )
    add("PD-PHU-07", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Chố ai Tò Hội phúc bầy Không Vong",
        severity="hung",
        source="VTL"
    )
    add("PD-PHU-08", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Thất Sát tròn thẳng mà dài",
        severity="ref",
        source="VTL"
    )
    add("PD-PHU-09", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Tham lang Phượng Cát là loài chim muông",
        severity="ref",
        source="VTL"
    )
    add("PD-PHU-10", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Liêm trinh ngộ Hỏa tiêm đầu",
        severity="ref",
        source="VTL"
    )
    add("PD-PHU-11", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Thiên Lương có chẩm gối đầu thảnh thôi",
        severity="ref",
        source="VTL"
    )
    add("PD-PHU-12", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Hai Quan Tướng Phá cùng ngồi",
        severity="hung",
        source="VTL"
    )
    add("PD-PHU-13", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Tướng trong là giáp tướng ngoài là chiêng",
        severity="ref",
        source="VTL"
    )
    add("PD-PHU-14", "84-86/170",
        "Phú nôm PHÚC ĐỨC: Tổ sốm Tử Phù một miền",
        severity="ref",
        source="VTL"
    )
    add("PD-PHU-NOTE", "93-96/170",
        "VTL tổng kết: phú nôm Phúc–mộ phần là trích Áo Bí, không phải lối luận chính của toàn thư VTL.",
        severity="ref",
        source="VTL"
    )

    # ----- PHÚC ĐỨC: QNB -----
    add("PD-QNB-01", "15/463",
        "QNB — PHÚC ĐỨC: Phúc Đức gặp Địa Kiếp/Không Vong: lang thang vô định; Tướng Mạo thêm Hình Sát thì hình khắc khó tránh.",
        severity="hung",
        source="QNB"
    )
    add("PD-QNB-02", "22/463",
        "QNB — PHÚC ĐỨC: Phúc Đức đối Tài: nam như hãm, nữ tướng tác — phùng cát đẹp, phùng hung nguy.",
        severity="hung",
        source="QNB"
    )
    add("PD-QNB-03", "48/463",
        "QNB — PHÚC ĐỨC: Hóa Lộc là thần phúc đức — thủ Phúc/Mệnh có cửa quý; gặp Khoa Quyền cao hơn.",
        severity="ref",
        source="QNB"
    )
    add("PD-QNB-04", "244/463",
        "QNB — PHÚC ĐỨC: Tử Vi tại Phúc Đức: an vui hưởng phúc dày.",
        severity="ref",
        source="QNB"
    )
    add("PD-QNB-05", "249/463",
        "QNB — PHÚC ĐỨC: Xét Phúc như đối Tài: Quyền Lộc miếu/hãm và Không Kiếp quyết định giàu nghèo nền.",
        severity="hung",
        source="QNB"
    )
    add("PD-QNB-06", "250/463",
        "QNB — PHÚC ĐỨC: Bát Tọa gồm Phúc Đức: cát chiếu đủ thì giàu quyền thọ.",
        severity="ref",
        source="QNB"
    )
    add("PD-QNB-07", "60/463",
        "QNB — PHÚC ĐỨC: Kiếp Không ở Tài+Phúc: chủ nghèo hèn; Thân–Mệnh gặp cùng cục.",
        severity="hung",
        source="QNB"
    )
    add("PD-QNB-08", "57/463",
        "QNB — PHÚC ĐỨC: Thứ nhất khán Phúc Đức, tái tam tế Di, phân thể–dụng đối cung, định căn tam hợp.",
        severity="ref",
        source="QNB"
    )

    # ========== PHỤ MẪU ==========
    add("PM-BASE-01", "86/170 + 57/463",
        "Luận PHỤ MẪU: đọc chính tinh thủ, đắc/hãm, rồi hội tụ cát–sát tam phương tứ chính — không kết từ một ô.",
        severity="ref",
        source="VTL+QNB"
    )
    add("PM-BASE-02", "57/463",
        "QNB: phân thể–dụng và căn nguyên lưu chuyển tam hợp khi khóa PHỤ MẪU.",
        severity="ref",
        source="QNB"
    )
    add("PM-BASE-03", "86/170",
        "Phụ Mẫu then Thái Dương (cha) và Thái Âm (mẹ): hãm từng sao hay mất sớm/ly khắc; cả hai hãm xét giờ sinh ban ngày/ban đêm.",
        severity="ref",
        source="VTL"
    )
    add("PM-TPTC-01", "86-87/170",
        "Sao thủ phải ở ô PHỤ MẪU; sao chiếu/củng từ tam hợp + đối cung cùng được xét (TPTC).",
        severity="ref",
        source="VTL+QNB"
    )
    add("PM-TPTC-02", "86-87/170",
        "TPTC quanh PHỤ MẪU có Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc: cục thuận nâng rõ.",
        allGroups=[['Tử Vi', 'Thiên Phủ', 'Thái Dương', 'Thái Âm', 'Thiên Cơ', 'Thiên Đồng', 'Thiên Lương', 'Thiên Tướng', 'Vũ Khúc', 'Tham Lang', 'Cự Môn', 'Liêm Trinh', 'Thất Sát', 'Phá Quân'], ['Tả Phù', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt', 'Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc', 'Văn Xương', 'Văn Khúc']],
        source="VTL"
    )
    add("PM-TPTC-03", "86-87/170",
        "Sát ở tam hợp/đối chiếu về PHỤ MẪU: kể như cung bị xung phá.",
        severity="hung",
        allGroups=[['Tử Vi', 'Thiên Phủ', 'Thái Dương', 'Thái Âm', 'Thiên Cơ', 'Thiên Đồng', 'Thiên Lương', 'Thiên Tướng', 'Vũ Khúc', 'Tham Lang', 'Cự Môn', 'Liêm Trinh', 'Thất Sát', 'Phá Quân'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']],
        source="VTL+QNB"
    )

    # ----- PHỤ MẪU: Có sao VTL -----
    add("PM-TV-01", "86-87/170",
        "Tử Vi thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): Không khắc phụ mẫu: cùng Thiên Phủ cũng không khắc. Bị Kình/Đà, Hỏa/Linh, Không/Kiếp và các ác sát hình khắc. Cùng Thiên Đồng tốt. Cùng tham lang vô ác sát không sao. Cung Phá Quân khắc sốm.",
        severity="hung",
        scope="ban",
        anyStars=['Tử Vi'],
        source="VTL"
    )
    add("PM-TV-S01", "86-87/170",
        "Tử Vi tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Tử Vi'],
        allGroups=[['Tử Vi'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TC-01", "86-87/170",
        "Thiên Cơ thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): miếu địa tốt, hãm địa ngộ Không/Kiếp, Kình/Đà là con nuôi, hoặc ổ với mẹ có Kình/Đà cùng Thiên Lương, Thiên Đồng tốt miễn là không gặp thêm ác sát tinh: cùng Cự Môn tảo khắc",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Cơ'],
        source="VTL"
    )
    add("PM-TC-S01", "86-87/170",
        "Thiên Cơ tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Cơ'],
        allGroups=[['Thiên Cơ'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TD-01", "86-87/170",
        "Thái Dương thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): Hãm địa khắc cha thêm Kình/Đà, Hỏa/Linh, Không/Kiếp tảo khắc cả cha lẫn mẹ: cùng thái âm nếu không bị Kình/Đà tấu hộp thì phụ mẫu song toàn. Cùng Cự Môn tảo khắc.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Dương'],
        source="VTL"
    )
    add("PM-TD-S01", "86-87/170",
        "Thái Dương tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Dương'],
        allGroups=[['Thái Dương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-VK-01", "86-87/170",
        "Vũ Khúc thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): sốm khắc cha mẹ, nhưng nếu xa cha mẹ thì khỏi khắc. Cùng Tham Lang hay Thất Sát thì khỏi khắc: cùng Tham Lang hay Thất Sát thì khỏi khắc. Cùng Tham Lang hay Thất Sát hay Thiên Tướng thẽm Kình/Đà, Hỏa/Linh, Không/Kiếp tính chất ly khắc sẽ nặng hôn",
        severity="hung",
        scope="ban",
        anyStars=['Vũ Khúc'],
        source="VTL"
    )
    add("PM-VK-S01", "86-87/170",
        "Vũ Khúc tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Vũ Khúc'],
        allGroups=[['Vũ Khúc'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TĐ-01", "86-87/170",
        "Thiên Đồng thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): độc thủ miếu vượng tốt thêm Tứ Sát có cha mẹ nuôi: cùng Cự Môn bất hoà với cha mẹ. Cùng thái Âm phụ mẫu song toàn bị Kình/Đà, Hỏa/Linh, Không/Kiếp phụ mẫu bất toàn",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Đồng'],
        source="VTL"
    )
    add("PM-TĐ-S01", "86-87/170",
        "Thiên Đồng tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Đồng'],
        allGroups=[['Thiên Đồng'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TP-01", "86-87/170",
        "Thiên Phủ thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): Phụ mẫu song toàn. Cùng Tử Vi tốt: cùng Vũ Khắc Liêm Trinh miếu vượng tốt. Bị Đà La Hỏa/Linh Không/Kiếp khắc cha me.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Phủ'],
        source="VTL"
    )
    add("PM-TP-S01", "86-87/170",
        "Thiên Phủ tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Phủ'],
        allGroups=[['Thiên Phủ'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TA-01", "86-87/170",
        "Thái Âm thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): miếu vượng tốt : bị Đà La Hỏa/Linh Không/Kiếp khắc cha mẹ",
        severity="hung",
        scope="ban",
        anyStars=['Thái Âm'],
        source="VTL"
    )
    add("PM-TA-S01", "86-87/170",
        "Thái Âm tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Âm'],
        allGroups=[['Thái Âm'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TA-02", "86-87/170",
        "Thái Âm thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): Miếu vượng tốt. Bị Kình/Đà Hỏa/Linh Không/Kiếp khắc cha mẹ. Cùng Thái Dương không bị Tứ Sát phụ mẫu song toàn.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Âm'],
        source="VTL"
    )
    add("PM-TA-S02", "86-87/170",
        "Thái Âm tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Âm'],
        allGroups=[['Thái Âm'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TL-01", "86-87/170",
        "Tham Lang thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): hãm làm con nuôi hoặc ổ với dượng ghẻ. Cùng Liêm Trinh hãm xa rồi cha mẹ. Cùng Tử Vi tốt",
        severity="hung",
        scope="ban",
        anyStars=['Tham Lang'],
        source="VTL"
    )
    add("PM-CM-01", "86-87/170",
        "Cự Môn thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): Hãm địa khắc. Cùng Thái Dương bất hoà. Bị Kình/Đà, Hỏa/Linh, Không/Kiếp phụ mẫu bất chu toàn.",
        severity="hung",
        scope="ban",
        anyStars=['Cự Môn'],
        source="VTL"
    )
    add("PM-CM-S01", "86-87/170",
        "Cự Môn tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Cự Môn'],
        allGroups=[['Cự Môn'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TT-01", "86-87/170",
        "Thiên Tướng thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): ổ miếu địa tốt. Cùng Tử Vi tốt. Cùng Liêm Trinh hình khắc: bị Tứ Sát xấu",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Tướng'],
        source="VTL"
    )
    add("PM-TT-S01", "86-87/170",
        "Thiên Tướng tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Tướng'],
        allGroups=[['Thiên Tướng'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TLG-01", "86-87/170",
        "Thiên Lương thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): hãm địa bị Tứ Sát vào viện mồ còi nếu không thì phải đi làm con nuôi mới tránh được hình sát phụ mẫu",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Lương'],
        source="VTL"
    )
    add("PM-TLG-S01", "86-87/170",
        "Thiên Lương tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Lương'],
        allGroups=[['Thiên Lương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-TS-01", "86-87/170",
        "Thất Sát thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): cô độc. Cùng Vũ Khúc khắc :cùng Liêm Trinh hình",
        severity="hung",
        scope="ban",
        anyStars=['Thất Sát'],
        source="VTL"
    )
    add("PM-PQ-01", "86-87/170",
        "Phá Quân thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): sốm xa gia đình bố mẹ mới tránh khỏi hình khắc: chỉ có Tử Vi mới giải được",
        severity="hung",
        scope="ban",
        anyStars=['Phá Quân'],
        source="VTL"
    )
    add("PM-VX-01", "86-87/170",
        "Văn Xương thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): Nhập miếu tốt. Gặp Tứ Sát, Đà La Hỏa/Linh làm con hai họ.",
        scope="ban",
        anyStars=['Văn Xương'],
        source="VTL"
    )
    add("PM-VX-S01", "86-87/170",
        "Văn Xương tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Văn Xương'],
        allGroups=[['Văn Xương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-VKH-01", "86-87/170",
        "Văn Khúc thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): độc phủ nhập miếu tốt : bị Kình/Đà, Hỏa/Linh phụ mẫu bất chu toàn",
        severity="hung",
        scope="ban",
        anyStars=['Văn Khúc'],
        source="VTL"
    )
    add("PM-VKH-S01", "86-87/170",
        "Văn Khúc tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Văn Khúc'],
        allGroups=[['Văn Khúc'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-HB-01", "86-87/170",
        "Hữu Bật thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): độc thủ cũng như tả phụ",
        severity="hung",
        scope="ban",
        anyStars=['Hữu Bật'],
        source="VTL"
    )
    add("PM-LTN-01", "86-87/170",
        "Lộc Tồn thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): tốt nếu bị Tứ Sát cha mẹ làm ăn lụn bại lúc mình còn nhỏ",
        severity="hung",
        scope="ban",
        anyStars=['Lộc Tồn'],
        source="VTL"
    )
    add("PM-LTN-S01", "86-87/170",
        "Lộc Tồn tại PHỤ MẪU: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Lộc Tồn'],
        allGroups=[['Lộc Tồn'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("PM-KD-01", "86-87/170",
        "Kình Dương thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): tảo hình khắc",
        severity="hung",
        scope="ban",
        anyStars=['Kình Dương'],
        source="VTL"
    )
    add("PM-DL-01", "86-87/170",
        "Đà La thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): tuổi trẻ đã hình khắc phụ mẫu",
        severity="hung",
        scope="ban",
        anyStars=['Đà La'],
        source="VTL"
    )
    add("PM-HT-01", "86-87/170",
        "Hỏa Tinh thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): có khắc, được cát tinh phù trợ bình hoà",
        severity="hung",
        scope="ban",
        anyStars=['Hỏa Tinh'],
        source="VTL"
    )
    add("PM-LTI-01", "86-87/170",
        "Linh Tinh thủ PHỤ MẪU (cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu): có khắc",
        severity="hung",
        scope="ban",
        anyStars=['Linh Tinh'],
        source="VTL"
    )
    add("PM-TD-PM01", "86/170",
        "Thái Dương hãm tại Phụ Mẫu: khắc cha; thêm Dương–Đà–Hỏa–Linh–Không–Kiếp tảo khắc cả cha lẫn mẹ.",
        severity="hung",
        requireHam=True,
        scope="ban",
        anyStars=['Thái Dương'],
        source="VTL"
    )
    add("PM-TA-PM01", "86-87/170",
        "Thái Âm miếu vượng tại Phụ Mẫu: tốt; kèm Thái Dương không Tứ Sát thì phụ mẫu song toàn.",
        scope="ban",
        anyStars=['Thái Âm'],
        source="VTL"
    )
    add("PM-DH-01", "86-87/170",
        "Luận PHỤ MẪU: đắc/hãm chính tinh thủ là then; Không Vong làm đắc thất nặng hơn.",
        severity="ref",
        source="VTL+QNB"
    )
    add("PM-DH-02", "174/463",
        "Chính tinh thủ PHỤ MẪU miếu/vượng: lực thuận nếu không Tuần/Triệt và sát phá nặng.",
        requireMieuVuong=True,
        source="QNB"
    )
    add("PM-DH-03", "164/463",
        "Chính tinh thủ PHỤ MẪU hãm/bình: cát cứu mới được nói gỡ.",
        severity="hung",
        requireHam=True,
        source="VTL+QNB"
    )
    add("PM-VOID-01", "170/463",
        "PHỤ MẪU đóng Tuần/Triệt (Không Vong): cát giảm lực, sát giảm uy — đắc/hãm và cát cứu thành then.",
        severity="hung",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("PM-VOID-02", "174/463",
        "PHỤ MẪU tọa Không Vong: luận thăng trầm theo then yếu, không kết cứng.",
        severity="ref",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("PM-VOID-03", "201/463",
        "PHỤ MẪU Không Vong thiếu cát tụ: chủ đề cung dễ lận đận; thêm sát thì khó thành.",
        severity="hung",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("PM-VOID-TUAN", "293/463",
        "PHỤ MẪU đúng cung Tuần: ưu tiên cát còn lực trước khi kết.",
        severity="ref",
        tuanOnMenh=True,
        source="QNB"
    )
    add("PM-VOID-TRIET", "293/463",
        "PHỤ MẪU đúng cung Triệt: triệt cắt ngang — cần cát cứu.",
        severity="ref",
        trietOnMenh=True,
        source="QNB"
    )
    add("PM-VOID-04", "87/170",
        "Phú nôm Phụ Mẫu: Âm Dương Tuần Triệt tại tiền — mẹ cha quy tiên sớm (ref).",
        severity="hung",
        anyVoidOnMenh=True,
        source="VTL"
    )
    add("PM-VTS-01", "174/463",
        "PHỤ MẪU an Tràng Sinh/Đế Vượng: cường cung, thuận nếu không Không Vong.",
        trangSinh=['Tràng Sinh', 'Đế Vượng'],
        source="QNB"
    )
    add("PM-VTS-02", "174/463",
        "PHỤ MẪU an Quan Đới/Lâm Quan: danh/khí trưởng thành hơn cung suy.",
        trangSinh=['Quan Đới', 'Lâm Quan'],
        source="QNB"
    )
    add("PM-VTS-03", "164/463",
        "PHỤ MẪU an Mộc Dục/Suy: dễ hoa sớm tàn nếu thiếu cát.",
        severity="hung",
        trangSinh=['Mộc Dục', 'Suy'],
        source="QNB"
    )
    add("PM-VTS-04", "164/463",
        "PHỤ MẪU an Bệnh/Tử/Mộ/Tuyệt: bại tuyệt — hung nếu thiếu cát miếu.",
        severity="hung",
        trangSinh=['Bệnh', 'Tử', 'Mộ', 'Tuyệt'],
        source="QNB"
    )
    add("PM-VTS-05", "4/463",
        "PHỤ MẪU an Thai/Dưỡng: lực non — luận chậm hơn Sinh Vượng.",
        severity="ref",
        trangSinh=['Thai', 'Dưỡng'],
        source="QNB"
    )
    add("PM-VTS-06", "174/463",
        "PHỤ MẪU Sinh/Vượng mà Tuần/Triệt: Không Vong then — không kết phúc cứng.",
        severity="hung",
        anyVoidOnMenh=True,
        trangSinh=['Tràng Sinh', 'Đế Vượng'],
        source="QNB"
    )
    add("PM-GIAP-01", "456/463",
        "Tả–Hữu giáp PHỤ MẪU: quý cách.",
        giapSplitPairs=[['Tả Phù'], ['Hữu Bật']],
        source="QNB"
    )
    add("PM-GIAP-02", "455/463",
        "Khôi–Việt giáp PHỤ MẪU: kỳ cách.",
        giapSplitPairs=[['Thiên Khôi'], ['Thiên Việt']],
        source="QNB"
    )
    add("PM-GIAP-03", "454/463",
        "Xương–Khúc giáp PHỤ MẪU: văn khí nổi.",
        giapSplitPairs=[['Văn Xương'], ['Văn Khúc']],
        source="QNB"
    )
    add("PM-GIAP-04", "454/463",
        "Nhật–Nguyệt giáp PHỤ MẪU: quý/phú then.",
        giapSplitPairs=[['Thái Dương'], ['Thái Âm']],
        source="QNB"
    )
    add("PM-GIAP-05", "454/463",
        "Tử–Phủ giáp PHỤ MẪU: quý cách.",
        giapSplitPairs=[['Tử Vi'], ['Thiên Phủ']],
        source="QNB"
    )
    add("PM-GIAP-06", "458/463",
        "Khoa–Quyền–Lộc giáp/hội PHỤ MẪU: phú quý nếu không sát hư danh.",
        giapAnyStars=['Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc'],
        source="QNB"
    )
    add("PM-GIAP-07", "459/463",
        "Kiếp–Không giáp PHỤ MẪU: bại cục.",
        severity="hung",
        giapSplitPairs=[['Địa Kiếp'], ['Địa Không']],
        source="QNB"
    )
    add("PM-GIAP-08", "455/463",
        "Hỏa–Linh giáp PHỤ MẪU: bại cục.",
        severity="hung",
        giapSplitPairs=[['Hỏa Tinh'], ['Linh Tinh']],
        source="QNB"
    )
    add("PM-GIAP-09", "455/463",
        "Kình–Đà giáp PHỤ MẪU kèm Hóa Kỵ trong ô: bại cục.",
        severity="hung",
        anyStars=['Hóa Kỵ'],
        giapSplitPairs=[['Kình Dương'], ['Đà La']],
        source="QNB"
    )
    add("PM-VCD-01", "459/463",
        "PHỤ MẪU vô chính diệu: nhị tính diên sinh — mượn chính tinh đối cung, lực yếu hơn thủ.",
        severity="hung",
        voChinhDieu=True,
        source="QNB"
    )
    add("PM-VCD-02", "64/170 + 459/463",
        "VCD tại PHỤ MẪU: vẫn xét TPTC; tam phương Tử–Phủ–Tướng hội thì đỡ hơn VCD trống.",
        voChinhDieu=True,
        anyStarsTptc=['Tử Vi', 'Thiên Phủ', 'Thiên Tướng'],
        source="QNB"
    )
    add("PM-VCD-03", "459/463",
        "PHỤ MẪU vô chính lại Không Vong: trống chồng án ngữ — cát TPTC mới gỡ được.",
        severity="hung",
        anyVoidOnMenh=True,
        voChinhDieu=True,
        source="QNB"
    )
    add("PM-THAN-01", "64/170",
        "Thân đồng cung PHỤ MẪU: tốt tăng, xấu tăng — không tách thể–dụng.",
        severity="ref",
        thanDong=True,
        source="VTL"
    )
    add("PM-THAN-02", "64/170",
        "Thân–PHỤ MẪU đồng cung sát tụ: hung nhân đôi.",
        severity="hung",
        thanDong=True,
        anyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'],
        source="VTL"
    )
    add("PM-THAN-03", "64/170",
        "Thân đồng PHỤ MẪU có Tả/Hữu hoặc Khoa–Quyền–Lộc: thuận dày hơn cung đơn cát.",
        thanDong=True,
        anyStars=['Tả Phù', 'Hữu Bật', 'Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc', 'Lộc Tồn'],
        source="VTL+QNB"
    )

    # ----- PHỤ MẪU: phú nôm -----
    add("PM-PHU-01", "86-87/170",
        "Phú nôm PHỤ MẪU: dưới đây:",
        severity="ref",
        source="VTL"
    )
    add("PM-PHU-02", "86-87/170",
        "Phú nôm PHỤ MẪU: Âm Dương Tuần Triệt tại tiền",
        severity="hung",
        source="VTL"
    )
    add("PM-PHU-03", "86-87/170",
        "Phú nôm PHỤ MẪU: Mẹ cha ắt đã quy tiên thủa nào",
        severity="ref",
        source="VTL"
    )
    add("PM-PHU-04", "86-87/170",
        "Phú nôm PHỤ MẪU: Mẹ cha đồng hưởng thọ trương an vui",
        severity="ref",
        source="VTL"
    )

    # ----- PHỤ MẪU: QNB -----
    add("PM-QNB-01", "86/170 + 94/463",
        "QNB — PHỤ MẪU: Khán Phụ Mẫu miếu/vượng có cát/hung gì — hãm thêm sát/Kỵ thì hình khắc chắc.",
        severity="hung",
        source="QNB"
    )
    add("PM-QNB-02", "27/463",
        "QNB — PHỤ MẪU: Thái Dương thủ Phụ Mẫu: tượng cha; sáng cát, thấm mờ khắc cha.",
        severity="hung",
        source="QNB"
    )
    add("PM-QNB-03", "10/463",
        "QNB — PHỤ MẪU: Đà+hao+Liêm thủ Phụ Mẫu: quyết khắc cha mẹ, phát tổ, hình thương.",
        severity="hung",
        source="QNB"
    )
    add("PM-QNB-04", "38/463",
        "QNB — PHỤ MẪU: Thái Âm hóa Phúc chủ Phụ Mẫu: nhân hậu uy nghiêm; hội Nhật ở Phúc thì quý cực.",
        severity="ref",
        source="QNB"
    )
    add("PM-QNB-05", "94/463",
        "QNB — PHỤ MẪU: Phụ Mẫu/Huynh Đệ nhị hạn gặp hung: xuất gia, pháp luật, lao ngục.",
        severity="hung",
        source="QNB"
    )
    add("PM-QNB-06", "96/463",
        "QNB — PHỤ MẪU: Phụ Mẫu có sát + Thiên Hình tam hợp Tật: thân thể tổ thương, phát tướng.",
        severity="hung",
        source="QNB"
    )
    add("PM-QNB-07", "132/463",
        "QNB — PHỤ MẪU: Dương nam/Nữ âm: khởi thuận từ trước Mệnh 1 cung là Phụ Mẫu.",
        severity="ref",
        source="QNB"
    )
    add("PM-QNB-08", "56/463",
        "QNB — PHỤ MẪU: Khốc Hư vào Phụ Mẫu: phá đãng, bán vườn tượng nhà.",
        severity="hung",
        source="QNB"
    )

    # ========== NÔ BỘC ==========
    add("NB-BASE-01", "87/170 + 57/463",
        "Luận NÔ BỘC: đọc chính tinh thủ, đắc/hãm, rồi hội tụ cát–sát tam phương tứ chính — không kết từ một ô.",
        severity="ref",
        source="VTL+QNB"
    )
    add("NB-BASE-02", "57/463",
        "QNB: phân thể–dụng và căn nguyên lưu chuyển tam hợp khi khóa NÔ BỘC.",
        severity="ref",
        source="QNB"
    )
    add("NB-BASE-03", "88/170",
        "VTL chỉ luận thuộc hạ/bè bạn; phú nôm còn nhắc duyên đôi — ghi ref, không mở rộng ngoài sách toàn thư.",
        severity="ref",
        source="VTL"
    )
    add("NB-TPTC-01", "87-88/170",
        "Sao thủ phải ở ô NÔ BỘC; sao chiếu/củng từ tam hợp + đối cung cùng được xét (TPTC).",
        severity="ref",
        source="VTL+QNB"
    )
    add("NB-TPTC-02", "87-88/170",
        "TPTC quanh NÔ BỘC có Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc: cục thuận nâng rõ.",
        allGroups=[['Tử Vi', 'Thiên Phủ', 'Thái Dương', 'Thái Âm', 'Thiên Cơ', 'Thiên Đồng', 'Thiên Lương', 'Thiên Tướng', 'Vũ Khúc', 'Tham Lang', 'Cự Môn', 'Liêm Trinh', 'Thất Sát', 'Phá Quân'], ['Tả Phù', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt', 'Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc', 'Văn Xương', 'Văn Khúc']],
        source="VTL"
    )
    add("NB-TPTC-03", "87-88/170",
        "Sát ở tam hợp/đối chiếu về NÔ BỘC: kể như cung bị xung phá.",
        severity="hung",
        allGroups=[['Tử Vi', 'Thiên Phủ', 'Thái Dương', 'Thái Âm', 'Thiên Cơ', 'Thiên Đồng', 'Thiên Lương', 'Thiên Tướng', 'Vũ Khúc', 'Tham Lang', 'Cự Môn', 'Liêm Trinh', 'Thất Sát', 'Phá Quân'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']],
        source="VTL+QNB"
    )

    # ----- NÔ BỘC: Có sao VTL -----
    add("NB-TV-01", "87-88/170",
        "Tử Vi thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Đắc lực sinh tài. Kình Dương, Đà La, Hỏa/Linh chỉ gặp toàn bọn láo khoét : bị Không/Kiếp dễ chiêu oán thù phản bội.",
        severity="hung",
        scope="ban",
        anyStars=['Tử Vi'],
        source="VTL"
    )
    add("NB-TV-S01", "87-88/170",
        "Tử Vi tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Tử Vi'],
        allGroups=[['Tử Vi'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-TC-01", "87-88/170",
        "Thiên Cơ thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Miếu địa vượng chủ, hãm cung oán chủ. Cùng Thái Âm rong choi lười nhác. Bi Kinh Đà, Hỏa/Linh, Kiếp Không gặp toàn loại phản phúc khó chôi.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Cơ'],
        source="VTL"
    )
    add("NB-TC-S01", "87-88/170",
        "Thiên Cơ tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Cơ'],
        allGroups=[['Thiên Cơ'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-TD-01", "87-88/170",
        "Thái Dương thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Nhập miếu vượng chủ. Cùng Cự Môn dễ bị oán. Kình/Đà, Hỏa/Linh, Kiếp Không luôn luôn bị phản.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Dương'],
        source="VTL"
    )
    add("NB-TD-S01", "87-88/170",
        "Thái Dương tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Dương'],
        allGroups=[['Thái Dương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-VK-01", "87-88/170",
        "Vũ Khúc thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Miếu địa hô một tiếng cả trăm người thưa. Cùng Thiên Phủ càng nhiều gia nhân. Cùng Thất Sát bội chủ. Cùng Tham Lang chẳng giúp ích được việc gì.",
        severity="hung",
        scope="ban",
        anyStars=['Vũ Khúc'],
        source="VTL"
    )
    add("NB-TĐ-01", "87-88/170",
        "Thiên Đồng thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Đắc lực. Cùng Thái Âm càng hay. Bị Kình/Đà, Không/Kiếp phản chủ.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Đồng'],
        source="VTL"
    )
    add("NB-TĐ-S01", "87-88/170",
        "Thiên Đồng tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Đồng'],
        allGroups=[['Thiên Đồng'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-LT-01", "87-88/170",
        "Liêm Trinh thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Hãm địa gia nhân hay phản. Đắc địa nhất hô bách ứng. Cùng Thất Sát bội chủ. Bị Kình/Đà, Hỏa/Linh lường gạt.",
        severity="hung",
        scope="ban",
        anyStars=['Liêm Trinh'],
        source="VTL"
    )
    add("NB-LT-S01", "87-88/170",
        "Liêm Trinh tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Liêm Trinh'],
        allGroups=[['Liêm Trinh'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-TP-01", "87-88/170",
        "Thiên Phủ thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Nhất hô bách nặc. Cùng Tử Vi giúp chủ. Cùng Vũ Khúc gia nhân nhiều.",
        severity="ref",
        scope="ban",
        anyStars=['Thiên Phủ'],
        source="VTL"
    )
    add("NB-TA-01", "87-88/170",
        "Thái Âm thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Miếu địa nhiều kẻ hầu người hạ cùng Thái Dương càng hay. Cùng Thiên Cơ rất phường vô dụng.",
        scope="ban",
        anyStars=['Thái Âm'],
        source="VTL"
    )
    add("NB-TA-S01", "87-88/170",
        "Thái Âm tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Âm'],
        allGroups=[['Thái Âm'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-TLG-01", "87-88/170",
        "Thiên Lương thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Nhiều gia nhân. Cùng Thiên Đồng người thuộc hạ biết bảo vệ chủ. Cùng Thiên Cơ gia nhân kém trung thành.",
        severity="ref",
        scope="ban",
        anyStars=['Thiên Lương'],
        source="VTL"
    )
    add("NB-TS-01", "87-88/170",
        "Thất Sát thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Khi lăng chủ, có gia nhân rình rập để trợm cướp của chủ. Cùng Vũ Khúc phản chủ. Cùng Liêm Trinh bất đắc lực, bị Kình/Đà, Hỏa/Linh, Kiếp Không phải hết sức cẩn thận về kẻ ăn người làm.",
        severity="hung",
        scope="ban",
        anyStars=['Thất Sát'],
        source="VTL"
    )
    add("NB-TS-S01", "87-88/170",
        "Thất Sát tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thất Sát'],
        allGroups=[['Thất Sát'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-PQ-01", "87-88/170",
        "Phá Quân thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Nhập miếu gia nhân đắc lực, hãm địa chiêu oán bội chủ. Cùng Vũ Khúc hay phản. Cùng Tử Vi tốt. Cùng Kình/Đà, Hỏa Linh Không/Kiếp nguy hiểm.",
        severity="hung",
        scope="ban",
        anyStars=['Phá Quân'],
        source="VTL"
    )
    add("NB-PQ-S01", "87-88/170",
        "Phá Quân tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Phá Quân'],
        allGroups=[['Phá Quân'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-VX-01", "87-88/170",
        "Văn Xương thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Nhập miếu đơn thủ đắc lực trợ chủ. Thêm Kình/Đà, Hỏa/Linh phản chủ.",
        severity="hung",
        scope="ban",
        anyStars=['Văn Xương'],
        source="VTL"
    )
    add("NB-VX-S01", "87-88/170",
        "Văn Xương tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Văn Xương'],
        allGroups=[['Văn Xương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-VKH-01", "87-88/170",
        "Văn Khúc thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Miếu địa đắc lực. Hãm cung thêm Kình/Đà, Hỏa/Linh oán chủ đào tẩu.",
        severity="hung",
        scope="ban",
        anyStars=['Văn Khúc'],
        source="VTL"
    )
    add("NB-VKH-S01", "87-88/170",
        "Văn Khúc tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Văn Khúc'],
        allGroups=[['Văn Khúc'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-TPF-01", "87-88/170",
        "Tả Phù thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): độc thủ nhất hô bách ứng kèm với Tử Sát tối kò",
        severity="ref",
        scope="ban",
        anyStars=['Tả Phù'],
        source="VTL"
    )
    add("NB-HB-01", "87-88/170",
        "Hữu Bật thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): Độc thủ nhiều gia nhân. Gặp Kình/Đà, Hỏa/Linh, Không/Kiếp phản bội ăn trợm rồi trốn.",
        severity="hung",
        scope="ban",
        anyStars=['Hữu Bật'],
        source="VTL"
    )
    add("NB-HB-S01", "87-88/170",
        "Hữu Bật tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Hữu Bật'],
        allGroups=[['Hữu Bật'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-LTN-01", "87-88/170",
        "Lộc Tồn thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): thuộc hạ nhiều, biết bảo vệ chủ, thấy Tứ Sát Hao toàn lũ ăn hại",
        scope="ban",
        anyStars=['Lộc Tồn'],
        source="VTL"
    )
    add("NB-LTN-S01", "87-88/170",
        "Lộc Tồn tại NÔ BỘC: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Lộc Tồn'],
        allGroups=[['Lộc Tồn'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("NB-KD-01", "87-88/170",
        "Kình Dương thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): bội chủ, chiêu oán, bất đắc lực",
        severity="hung",
        scope="ban",
        anyStars=['Kình Dương'],
        source="VTL"
    )
    add("NB-DL-01", "87-88/170",
        "Đà La thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): oán chủ, nếu nhập miếu mới bốt xấu",
        severity="hung",
        scope="ban",
        anyStars=['Đà La'],
        source="VTL"
    )
    add("NB-HT-01", "87-88/170",
        "Hỏa Tinh thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): độc thủ dễ chiêu oán",
        severity="hung",
        scope="ban",
        anyStars=['Hỏa Tinh'],
        source="VTL"
    )
    add("NB-LTI-01", "87-88/170",
        "Linh Tinh thủ NÔ BỘC (bạn bè, thuộc hạ, người giúp việc): nhập miếu tốt, hãm địa hỏng",
        severity="hung",
        scope="ban",
        anyStars=['Linh Tinh'],
        source="VTL"
    )
    add("NB-HQ-01", "88/170",
        "Phú nôm Nô Bộc: Hóa Quyền — dấu vộ lẽ/chiếm quyền trong quan hệ đôi (ref tiền nhân, VTL không mở rộng).",
        severity="ref",
        scope="ban",
        anyStars=['Hóa Quyền'],
        source="VTL"
    )
    add("NB-DH-01", "87-88/170",
        "Luận NÔ BỘC: đắc/hãm chính tinh thủ là then; Không Vong làm đắc thất nặng hơn.",
        severity="ref",
        source="VTL+QNB"
    )
    add("NB-DH-02", "174/463",
        "Chính tinh thủ NÔ BỘC miếu/vượng: lực thuận nếu không Tuần/Triệt và sát phá nặng.",
        requireMieuVuong=True,
        source="QNB"
    )
    add("NB-DH-03", "164/463",
        "Chính tinh thủ NÔ BỘC hãm/bình: cát cứu mới được nói gỡ.",
        severity="hung",
        requireHam=True,
        source="VTL+QNB"
    )
    add("NB-VOID-01", "170/463",
        "NÔ BỘC đóng Tuần/Triệt (Không Vong): cát giảm lực, sát giảm uy — đắc/hãm và cát cứu thành then.",
        severity="hung",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("NB-VOID-02", "174/463",
        "NÔ BỘC tọa Không Vong: luận thăng trầm theo then yếu, không kết cứng.",
        severity="ref",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("NB-VOID-03", "201/463",
        "NÔ BỘC Không Vong thiếu cát tụ: chủ đề cung dễ lận đận; thêm sát thì khó thành.",
        severity="hung",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("NB-VOID-TUAN", "293/463",
        "NÔ BỘC đúng cung Tuần: ưu tiên cát còn lực trước khi kết.",
        severity="ref",
        tuanOnMenh=True,
        source="QNB"
    )
    add("NB-VOID-TRIET", "293/463",
        "NÔ BỘC đúng cung Triệt: triệt cắt ngang — cần cát cứu.",
        severity="ref",
        trietOnMenh=True,
        source="QNB"
    )
    add("NB-VTS-01", "174/463",
        "NÔ BỘC an Tràng Sinh/Đế Vượng: cường cung, thuận nếu không Không Vong.",
        trangSinh=['Tràng Sinh', 'Đế Vượng'],
        source="QNB"
    )
    add("NB-VTS-02", "174/463",
        "NÔ BỘC an Quan Đới/Lâm Quan: danh/khí trưởng thành hơn cung suy.",
        trangSinh=['Quan Đới', 'Lâm Quan'],
        source="QNB"
    )
    add("NB-VTS-03", "164/463",
        "NÔ BỘC an Mộc Dục/Suy: dễ hoa sớm tàn nếu thiếu cát.",
        severity="hung",
        trangSinh=['Mộc Dục', 'Suy'],
        source="QNB"
    )
    add("NB-VTS-04", "164/463",
        "NÔ BỘC an Bệnh/Tử/Mộ/Tuyệt: bại tuyệt — hung nếu thiếu cát miếu.",
        severity="hung",
        trangSinh=['Bệnh', 'Tử', 'Mộ', 'Tuyệt'],
        source="QNB"
    )
    add("NB-VTS-05", "4/463",
        "NÔ BỘC an Thai/Dưỡng: lực non — luận chậm hơn Sinh Vượng.",
        severity="ref",
        trangSinh=['Thai', 'Dưỡng'],
        source="QNB"
    )
    add("NB-VTS-06", "174/463",
        "NÔ BỘC Sinh/Vượng mà Tuần/Triệt: Không Vong then — không kết phúc cứng.",
        severity="hung",
        anyVoidOnMenh=True,
        trangSinh=['Tràng Sinh', 'Đế Vượng'],
        source="QNB"
    )
    add("NB-GIAP-01", "456/463",
        "Tả–Hữu giáp NÔ BỘC: quý cách.",
        giapSplitPairs=[['Tả Phù'], ['Hữu Bật']],
        source="QNB"
    )
    add("NB-GIAP-02", "455/463",
        "Khôi–Việt giáp NÔ BỘC: kỳ cách.",
        giapSplitPairs=[['Thiên Khôi'], ['Thiên Việt']],
        source="QNB"
    )
    add("NB-GIAP-03", "454/463",
        "Xương–Khúc giáp NÔ BỘC: văn khí nổi.",
        giapSplitPairs=[['Văn Xương'], ['Văn Khúc']],
        source="QNB"
    )
    add("NB-GIAP-04", "454/463",
        "Nhật–Nguyệt giáp NÔ BỘC: quý/phú then.",
        giapSplitPairs=[['Thái Dương'], ['Thái Âm']],
        source="QNB"
    )
    add("NB-GIAP-05", "454/463",
        "Tử–Phủ giáp NÔ BỘC: quý cách.",
        giapSplitPairs=[['Tử Vi'], ['Thiên Phủ']],
        source="QNB"
    )
    add("NB-GIAP-06", "458/463",
        "Khoa–Quyền–Lộc giáp/hội NÔ BỘC: phú quý nếu không sát hư danh.",
        giapAnyStars=['Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc'],
        source="QNB"
    )
    add("NB-GIAP-07", "459/463",
        "Kiếp–Không giáp NÔ BỘC: bại cục.",
        severity="hung",
        giapSplitPairs=[['Địa Kiếp'], ['Địa Không']],
        source="QNB"
    )
    add("NB-GIAP-08", "455/463",
        "Hỏa–Linh giáp NÔ BỘC: bại cục.",
        severity="hung",
        giapSplitPairs=[['Hỏa Tinh'], ['Linh Tinh']],
        source="QNB"
    )
    add("NB-GIAP-09", "455/463",
        "Kình–Đà giáp NÔ BỘC kèm Hóa Kỵ trong ô: bại cục.",
        severity="hung",
        anyStars=['Hóa Kỵ'],
        giapSplitPairs=[['Kình Dương'], ['Đà La']],
        source="QNB"
    )
    add("NB-VCD-01", "459/463",
        "NÔ BỘC vô chính diệu: nhị tính diên sinh — mượn chính tinh đối cung, lực yếu hơn thủ.",
        severity="hung",
        voChinhDieu=True,
        source="QNB"
    )
    add("NB-VCD-02", "64/170 + 459/463",
        "VCD tại NÔ BỘC: vẫn xét TPTC; tam phương Tử–Phủ–Tướng hội thì đỡ hơn VCD trống.",
        voChinhDieu=True,
        anyStarsTptc=['Tử Vi', 'Thiên Phủ', 'Thiên Tướng'],
        source="QNB"
    )
    add("NB-VCD-03", "459/463",
        "NÔ BỘC vô chính lại Không Vong: trống chồng án ngữ — cát TPTC mới gỡ được.",
        severity="hung",
        anyVoidOnMenh=True,
        voChinhDieu=True,
        source="QNB"
    )
    add("NB-THAN-01", "64/170",
        "Thân đồng cung NÔ BỘC: tốt tăng, xấu tăng — không tách thể–dụng.",
        severity="ref",
        thanDong=True,
        source="VTL"
    )
    add("NB-THAN-02", "64/170",
        "Thân–NÔ BỘC đồng cung sát tụ: hung nhân đôi.",
        severity="hung",
        thanDong=True,
        anyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'],
        source="VTL"
    )
    add("NB-THAN-03", "64/170",
        "Thân đồng NÔ BỘC có Tả/Hữu hoặc Khoa–Quyền–Lộc: thuận dày hơn cung đơn cát.",
        thanDong=True,
        anyStars=['Tả Phù', 'Hữu Bật', 'Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc', 'Lộc Tồn'],
        source="VTL+QNB"
    )

    # ----- NÔ BỘC: phú nôm -----
    add("NB-PHU-01", "87-88/170",
        "Phú nôm NÔ BỘC: dưới đây :",
        severity="ref",
        source="VTL"
    )
    add("NB-PHU-02", "87-88/170",
        "Phú nôm NÔ BỘC: - Nô cung Hoa Cái, Hồng, Đào",
        severity="hung",
        source="VTL"
    )
    add("NB-PHU-03", "87-88/170",
        "Phú nôm NÔ BỘC: Cùng là Phụ Bật chiếu vào cho nên",
        severity="ref",
        source="VTL"
    )
    add("NB-PHU-04", "87-88/170",
        "Phú nôm NÔ BỘC: Chính thê thứ thiếp tiền duyên",
        severity="ref",
        source="VTL"
    )
    add("NB-PHU-05", "87-88/170",
        "Phú nôm NÔ BỘC: Khác nào dây cát, sánh bên cõi cù.",
        severity="ref",
        source="VTL"
    )
    add("NB-PHU-06", "87-88/170",
        "Phú nôm NÔ BỘC: - Con em lúc ổ lúc đi",
        severity="ref",
        source="VTL"
    )
    add("NB-PHU-07", "87-88/170",
        "Phú nôm NÔ BỘC: - Đào Hoa Nô lại tương phùng",
        severity="hung",
        source="VTL"
    )
    add("NB-PHU-08", "87-88/170",
        "Phú nôm NÔ BỘC: Dối chồng mang tiếng bất trung ưu phiền.",
        severity="ref",
        source="VTL"
    )
    add("NB-PHU-09", "87-88/170",
        "Phú nôm NÔ BỘC: - Cung Nô mà có Hóa Quyền",
        severity="ref",
        source="VTL"
    )
    add("NB-PHU-10", "87-88/170",
        "Phú nôm NÔ BỘC: Aét rằng vộ lẽ cướp quyền chính thê.",
        severity="ref",
        source="VTL"
    )
    add("NB-PHU-11", "87-88/170",
        "Phú nôm NÔ BỘC: - Dương Đà kò Phá hãm bên",
        severity="hung",
        source="VTL"
    )
    add("NB-PHU-12", "87-88/170",
        "Phú nôm NÔ BỘC: Bạn bè tôi tố đảo điên khó lường.",
        severity="ref",
        source="VTL"
    )

    # ----- NÔ BỘC: QNB -----
    add("NB-QNB-01", "235/463",
        "QNB — NÔ BỘC: Tử Vi tại Nô Bộc: nô có năng lực, chủ vượng sinh tài.",
        severity="ref",
        source="QNB"
    )
    add("NB-QNB-02", "235/463",
        "QNB — NÔ BỘC: Thiên Cơ miếu chủ nô đắc lực; hãm/Không Vong thì nô oán chủ.",
        severity="hung",
        source="QNB"
    )
    add("NB-QNB-03", "235/463",
        "QNB — NÔ BỘC: Thái Dương miếu vượng: nô hữu dụng; hãm thì oán bỏ.",
        severity="hung",
        source="QNB"
    )
    add("NB-QNB-04", "236/463",
        "QNB — NÔ BỘC: Thất Sát: nô khinh chủ, cương, hay trộm; thêm Kình Đà Hỏa Linh Không Kiếp khó chiêu nô.",
        severity="ref",
        source="QNB"
    )
    add("NB-QNB-05", "236/463",
        "QNB — NÔ BỘC: Thiên Lương nhiều nô; hội Thiên Đồng thì bảo vệ nhà cửa.",
        severity="ref",
        source="QNB"
    )
    add("NB-QNB-06", "22/463",
        "QNB — NÔ BỘC: Nô Bộc là nhược cung (cùng Tật, Huynh, Phụ Mẫu): vất vả, đắc trợ cũng không coi là phúc.",
        severity="ref",
        source="QNB"
    )
    add("NB-QNB-07", "250/463",
        "QNB — NÔ BỘC: Quyền Lộc xúc Nô Bộc: đường quan bôn ba vì nô bộc.",
        severity="ref",
        source="QNB"
    )
    add("NB-QNB-08", "164/463",
        "QNB — NÔ BỘC: Dần Cơ–Nguyệt–Xương–Khúc cát: nam làm nô bộc, nữ kỹ — sát xung thêm.",
        severity="ref",
        source="QNB"
    )

    # ========== ĐIỀN TRẠCH ==========
    add("DT-BASE-01", "88/170 + 57/463",
        "Luận ĐIỀN TRẠCH: đọc chính tinh thủ, đắc/hãm, rồi hội tụ cát–sát tam phương tứ chính — không kết từ một ô.",
        severity="ref",
        source="VTL+QNB"
    )
    add("DT-BASE-02", "57/463",
        "QNB: phân thể–dụng và căn nguyên lưu chuyển tam hợp khi khóa ĐIỀN TRẠCH.",
        severity="ref",
        source="QNB"
    )
    add("DT-BASE-03", "134/463",
        "Điền Trạch là cường cung (nam); nữ cũng coi Tài–Điền–Phúc là then phú quý.",
        severity="ref",
        source="QNB"
    )
    add("DT-TPTC-01", "88-90/170",
        "Sao thủ phải ở ô ĐIỀN TRẠCH; sao chiếu/củng từ tam hợp + đối cung cùng được xét (TPTC).",
        severity="ref",
        source="VTL+QNB"
    )
    add("DT-TPTC-02", "88-90/170",
        "TPTC quanh ĐIỀN TRẠCH có Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc: cục thuận nâng rõ.",
        allGroups=[['Tử Vi', 'Thiên Phủ', 'Thái Dương', 'Thái Âm', 'Thiên Cơ', 'Thiên Đồng', 'Thiên Lương', 'Thiên Tướng', 'Vũ Khúc', 'Tham Lang', 'Cự Môn', 'Liêm Trinh', 'Thất Sát', 'Phá Quân'], ['Tả Phù', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt', 'Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc', 'Văn Xương', 'Văn Khúc']],
        source="VTL"
    )
    add("DT-TPTC-03", "88-90/170",
        "Sát ở tam hợp/đối chiếu về ĐIỀN TRẠCH: kể như cung bị xung phá.",
        severity="hung",
        allGroups=[['Tử Vi', 'Thiên Phủ', 'Thái Dương', 'Thái Âm', 'Thiên Cơ', 'Thiên Đồng', 'Thiên Lương', 'Thiên Tướng', 'Vũ Khúc', 'Tham Lang', 'Cự Môn', 'Liêm Trinh', 'Thất Sát', 'Phá Quân'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ']],
        source="VTL+QNB"
    )

    # ----- ĐIỀN TRẠCH: Có sao VTL -----
    add("DT-TV-01", "88-90/170",
        "Tử Vi thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Ruộng vườn tốt tươi. Bị Hỏa Linh, Kình/Đà, Không/Kiếp lúc còn lúc bán. Cùng Phá Quân dễ phá tổ nghiệp. Cùng Thiên Đồng xây dựng gia nghiệp nếu hội Tả Hữu, Xương Khúc.",
        severity="hung",
        scope="ban",
        anyStars=['Tử Vi'],
        source="VTL"
    )
    add("DT-TV-S01", "88-90/170",
        "Tử Vi tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Tử Vi'],
        allGroups=[['Tử Vi'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-TC-01", "88-90/170",
        "Thiên Cơ thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Tự mình gây dựng nhà cửa không được hưởng của tiên tổ. Cùng Cự Môn tại Mão cung nhiều ruộng vườn nhà cửa. Ổ Dậu cung thường không giữ nổi nghiệp ông cha, trước lớn sau nhỏ. Cùng Thiên Lương đứng tuổi sẽ giàu. Cùng Thái Âm tốt.",
        scope="ban",
        anyStars=['Thiên Cơ'],
        source="VTL"
    )
    add("DT-TC-S01", "88-90/170",
        "Thiên Cơ tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Cơ'],
        allGroups=[['Thiên Cơ'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-TD-01", "88-90/170",
        "Thái Dương thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Nhập miếu thừa hưởng tổ nghiệp. Cùng Thái Âm thêm sao tốt ruộng vườn nhà cửa nhiều. Cùng Cự Môn ổ Dần cung rất vượng. Ổ Thân Cung làm hư tổ nghiệp. Thái Dương cư hãm địa lại gặp Kình/Đà, Hỏa/Linh, Kiếp Không chẳng có tấc đất cắm dùi.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Dương'],
        source="VTL"
    )
    add("DT-TD-S01", "88-90/170",
        "Thái Dương tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Dương'],
        allGroups=[['Thái Dương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-VK-01", "88-90/170",
        "Vũ Khúc thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Đơn cư vượng địa được hưởng di sản lớn của ông cha. Hãm địa phá nghiệp. Cùng Phá Quân đại hao bán hết của cải của tổ tiên. Cùng Thiên Tướng phá rồi mới lập lại. Cùng Thiên Phủ gìn giữ gia nghiệp. Vũ Khúc gặp hai sao Hỏa, Linh ổ Điền Trạch cực tốt, ruộng vườn vượng thònh. Gặp Không/Kiếp vô thường lúc còn lúc hết sạch.",
        severity="hung",
        scope="ban",
        anyStars=['Vũ Khúc'],
        source="VTL"
    )
    add("DT-VK-S01", "88-90/170",
        "Vũ Khúc tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Vũ Khúc'],
        allGroups=[['Vũ Khúc'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-TĐ-01", "88-90/170",
        "Thiên Đồng thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Trước ít sau nhiều. Cùng Cự Môn kém. Cùng Thái Âm nhập miếu gia cư đồ sợ. Cùng Thiên Lương bình thường. Gặp Kình/Đà, Hỏa/Linh, Không/Kiếp chẳng bao giồ có nhà cửa.",
        severity="ref",
        scope="ban",
        anyStars=['Thiên Đồng'],
        source="VTL"
    )
    add("DT-TĐ-S01", "88-90/170",
        "Thiên Đồng tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Đồng'],
        allGroups=[['Thiên Đồng'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-LT-01", "88-90/170",
        "Liêm Trinh thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Phá tổ nghiệp. Cùng Tham Lang gìn giữ không được bao lâu. Cùng Thất Sát tự gây dựng. Cùng Thiên Phủ thành gia nghiệp.",
        severity="hung",
        scope="ban",
        anyStars=['Liêm Trinh'],
        source="VTL"
    )
    add("DT-LT-S01", "88-90/170",
        "Liêm Trinh tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Liêm Trinh'],
        allGroups=[['Liêm Trinh'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-TP-01", "88-90/170",
        "Thiên Phủ thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Nhiều đất cát vườn ruộng. Cùng Tử Vi càng hay. Cùng Liêm Trinh, Vũ Khúc biết bảo vệ gia nghiệp.",
        scope="ban",
        anyStars=['Thiên Phủ'],
        source="VTL"
    )
    add("DT-TA-01", "88-90/170",
        "Thái Âm thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Nhập miếu nhà cao cửa rộng. Hãm địa thêm Kình/Đà, Hỏa/Linh suốt đời lêu bêu. Cùng Thiên Cơ tự tay gây dựng. Cùng Tả Hữu, Quyền Lộc hay Lộc Tồn nhiều ruộng vườn.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Âm'],
        source="VTL"
    )
    add("DT-TA-S01", "88-90/170",
        "Thái Âm tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thái Âm'],
        allGroups=[['Thái Âm'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-TL-01", "88-90/170",
        "Tham Lang thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Hãm phá tổ nghiệp. Miếu vượng về sau mới hay. Cùng Liêm Trinh tầm thường, Tham Lang gặp Hỏa hoặc Linh Tinh cực tốt nhưng hãy cẩn thận sẽ bị cháy nhà.",
        severity="hung",
        scope="ban",
        anyStars=['Tham Lang'],
        source="VTL"
    )
    add("DT-TL-S01", "88-90/170",
        "Tham Lang tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Tham Lang'],
        allGroups=[['Tham Lang'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-CM-01", "88-90/170",
        "Cự Môn thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Miếu vượng hoạnh phát, hãm địa sẽ khốn khổ vì chuyện nhà cửa ruộng vườn. Cùng Thái Dương hãm địa đỗ hại. Gặp Tứ Sát không đất cắm dùi.",
        severity="hung",
        scope="ban",
        anyStars=['Cự Môn'],
        source="VTL"
    )
    add("DT-CM-S01", "88-90/170",
        "Cự Môn tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Cự Môn'],
        allGroups=[['Cự Môn'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-TT-01", "88-90/170",
        "Thiên Tướng thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Miếu vượng tốt. Cùng Tử Vi càng thêm hay. Cùng Liêm Trinh lại thấy cả Kình/Đà, Hỏa/Linh, Kiếp Không phiêu linh tổ nghiệp.",
        scope="ban",
        anyStars=['Thiên Tướng'],
        source="VTL"
    )
    add("DT-TT-S01", "88-90/170",
        "Thiên Tướng tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Thiên Tướng'],
        allGroups=[['Thiên Tướng'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-TLG-01", "88-90/170",
        "Thiên Lương thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): Nhập miếu vượng tổ nghiệp. Cùng Thiên Đồng ban đầu gian truân sau tốt. Cùng Thiên Cơ sẽ có nhà của riêng mình.",
        scope="ban",
        anyStars=['Thiên Lương'],
        source="VTL"
    )
    add("DT-PQ-01", "88-90/170",
        "Phá Quân thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): ổ Tí Ngọ tổ nghiệp vinh xương nhưng kò Song Hao",
        scope="ban",
        anyStars=['Phá Quân'],
        source="VTL"
    )
    add("DT-VX-01", "88-90/170",
        "Văn Xương thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): nhà cửa rộng rãi nhưng chố gặp Tứ Sát",
        severity="ref",
        scope="ban",
        anyStars=['Văn Xương'],
        source="VTL"
    )
    add("DT-VX-S01", "88-90/170",
        "Văn Xương tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Văn Xương'],
        allGroups=[['Văn Xương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-VKH-01", "88-90/170",
        "Văn Khúc thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): vượng địa tốt",
        scope="ban",
        anyStars=['Văn Khúc'],
        source="VTL"
    )
    add("DT-TPF-01", "88-90/170",
        "Tả Phù thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): thừa hưởng tổ nghiệp, gặp Tứ Sát hư họai",
        severity="hung",
        scope="ban",
        anyStars=['Tả Phù'],
        source="VTL"
    )
    add("DT-TPF-S01", "88-90/170",
        "Tả Phù tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Tả Phù'],
        allGroups=[['Tả Phù'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-LTN-01", "88-90/170",
        "Lộc Tồn thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): tổ nghiệp vinh xương, hội Tứ Sát hư hoại",
        severity="hung",
        scope="ban",
        anyStars=['Lộc Tồn'],
        source="VTL"
    )
    add("DT-LTN-S01", "88-90/170",
        "Lộc Tồn tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Lộc Tồn'],
        allGroups=[['Lộc Tồn'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-KD-01", "88-90/170",
        "Kình Dương thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): nhập miếu trước phá sau thành, hãm địa phiêu linh",
        severity="hung",
        scope="ban",
        anyStars=['Kình Dương'],
        source="VTL"
    )
    add("DT-KD-S01", "88-90/170",
        "Kình Dương tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Kình Dương'],
        allGroups=[['Kình Dương'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-DL-01", "88-90/170",
        "Đà La thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): rất xấu",
        severity="ref",
        scope="ban",
        anyStars=['Đà La'],
        source="VTL"
    )
    add("DT-HT-01", "88-90/170",
        "Hỏa Tinh thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): nhập miếu tốt. Gặp Tứ Sát, Kiếp Không chẳng ra gì",
        scope="ban",
        anyStars=['Hỏa Tinh'],
        source="VTL"
    )
    add("DT-HT-S01", "88-90/170",
        "Hỏa Tinh tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Hỏa Tinh'],
        allGroups=[['Hỏa Tinh'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-LTI-01", "88-90/170",
        "Linh Tinh thủ ĐIỀN TRẠCH (nhà cửa, đất đai, cơ nghiệp): độc thủ điêu linh",
        severity="ref",
        scope="ban",
        anyStars=['Linh Tinh'],
        source="VTL"
    )
    add("DT-LTI-S01", "88-90/170",
        "Linh Tinh tại ĐIỀN TRẠCH: sách kèm Dương–Đà–Hỏa–Linh–Không–Kiếp — đọc như sát phá chủ đề cung, không bỏ qua.",
        severity="hung",
        scope="ban",
        anyStars=['Linh Tinh'],
        allGroups=[['Linh Tinh'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp']],
        source="VTL"
    )
    add("DT-VK-FIRE", "89/170",
        "Vũ Khúc gặp Hỏa–Linh tại Điền Trạch: VTL ghi cực tốt ruộng vườn; Tham–Hỏa–Linh cần cẩn thận cháy nhà.",
        scope="ban",
        allGroups=[['Vũ Khúc'], ['Hỏa Tinh', 'Linh Tinh']],
        source="VTL"
    )
    add("DT-DH-01", "88-90/170",
        "Luận ĐIỀN TRẠCH: đắc/hãm chính tinh thủ là then; Không Vong làm đắc thất nặng hơn.",
        severity="ref",
        source="VTL+QNB"
    )
    add("DT-DH-02", "174/463",
        "Chính tinh thủ ĐIỀN TRẠCH miếu/vượng: lực thuận nếu không Tuần/Triệt và sát phá nặng.",
        requireMieuVuong=True,
        source="QNB"
    )
    add("DT-DH-03", "164/463",
        "Chính tinh thủ ĐIỀN TRẠCH hãm/bình: cát cứu mới được nói gỡ.",
        severity="hung",
        requireHam=True,
        source="VTL+QNB"
    )
    add("DT-VOID-01", "170/463",
        "ĐIỀN TRẠCH đóng Tuần/Triệt (Không Vong): cát giảm lực, sát giảm uy — đắc/hãm và cát cứu thành then.",
        severity="hung",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("DT-VOID-02", "174/463",
        "ĐIỀN TRẠCH tọa Không Vong: luận thăng trầm theo then yếu, không kết cứng.",
        severity="ref",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("DT-VOID-03", "201/463",
        "ĐIỀN TRẠCH Không Vong thiếu cát tụ: chủ đề cung dễ lận đận; thêm sát thì khó thành.",
        severity="hung",
        anyVoidOnMenh=True,
        source="QNB"
    )
    add("DT-VOID-TUAN", "293/463",
        "ĐIỀN TRẠCH đúng cung Tuần: ưu tiên cát còn lực trước khi kết.",
        severity="ref",
        tuanOnMenh=True,
        source="QNB"
    )
    add("DT-VOID-TRIET", "293/463",
        "ĐIỀN TRẠCH đúng cung Triệt: triệt cắt ngang — cần cát cứu.",
        severity="ref",
        trietOnMenh=True,
        source="QNB"
    )
    add("DT-VOID-04", "89/170",
        "Phú nôm: Triệt Tuần đóng Điền Trạch — tổ điền không truyền vẹn (ref phú).",
        severity="hung",
        anyVoidOnMenh=True,
        source="VTL"
    )
    add("DT-VTS-01", "174/463",
        "ĐIỀN TRẠCH an Tràng Sinh/Đế Vượng: cường cung, thuận nếu không Không Vong.",
        trangSinh=['Tràng Sinh', 'Đế Vượng'],
        source="QNB"
    )
    add("DT-VTS-02", "174/463",
        "ĐIỀN TRẠCH an Quan Đới/Lâm Quan: danh/khí trưởng thành hơn cung suy.",
        trangSinh=['Quan Đới', 'Lâm Quan'],
        source="QNB"
    )
    add("DT-VTS-03", "164/463",
        "ĐIỀN TRẠCH an Mộc Dục/Suy: dễ hoa sớm tàn nếu thiếu cát.",
        severity="hung",
        trangSinh=['Mộc Dục', 'Suy'],
        source="QNB"
    )
    add("DT-VTS-04", "164/463",
        "ĐIỀN TRẠCH an Bệnh/Tử/Mộ/Tuyệt: bại tuyệt — hung nếu thiếu cát miếu.",
        severity="hung",
        trangSinh=['Bệnh', 'Tử', 'Mộ', 'Tuyệt'],
        source="QNB"
    )
    add("DT-VTS-05", "4/463",
        "ĐIỀN TRẠCH an Thai/Dưỡng: lực non — luận chậm hơn Sinh Vượng.",
        severity="ref",
        trangSinh=['Thai', 'Dưỡng'],
        source="QNB"
    )
    add("DT-VTS-06", "174/463",
        "ĐIỀN TRẠCH Sinh/Vượng mà Tuần/Triệt: Không Vong then — không kết phúc cứng.",
        severity="hung",
        anyVoidOnMenh=True,
        trangSinh=['Tràng Sinh', 'Đế Vượng'],
        source="QNB"
    )
    add("DT-GIAP-01", "456/463",
        "Tả–Hữu giáp ĐIỀN TRẠCH: quý cách.",
        giapSplitPairs=[['Tả Phù'], ['Hữu Bật']],
        source="QNB"
    )
    add("DT-GIAP-02", "455/463",
        "Khôi–Việt giáp ĐIỀN TRẠCH: kỳ cách.",
        giapSplitPairs=[['Thiên Khôi'], ['Thiên Việt']],
        source="QNB"
    )
    add("DT-GIAP-03", "454/463",
        "Xương–Khúc giáp ĐIỀN TRẠCH: văn khí nổi.",
        giapSplitPairs=[['Văn Xương'], ['Văn Khúc']],
        source="QNB"
    )
    add("DT-GIAP-04", "454/463",
        "Nhật–Nguyệt giáp ĐIỀN TRẠCH: quý/phú then.",
        giapSplitPairs=[['Thái Dương'], ['Thái Âm']],
        source="QNB"
    )
    add("DT-GIAP-05", "454/463",
        "Tử–Phủ giáp ĐIỀN TRẠCH: quý cách.",
        giapSplitPairs=[['Tử Vi'], ['Thiên Phủ']],
        source="QNB"
    )
    add("DT-GIAP-06", "458/463",
        "Khoa–Quyền–Lộc giáp/hội ĐIỀN TRẠCH: phú quý nếu không sát hư danh.",
        giapAnyStars=['Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc'],
        source="QNB"
    )
    add("DT-GIAP-07", "459/463",
        "Kiếp–Không giáp ĐIỀN TRẠCH: bại cục.",
        severity="hung",
        giapSplitPairs=[['Địa Kiếp'], ['Địa Không']],
        source="QNB"
    )
    add("DT-GIAP-08", "455/463",
        "Hỏa–Linh giáp ĐIỀN TRẠCH: bại cục.",
        severity="hung",
        giapSplitPairs=[['Hỏa Tinh'], ['Linh Tinh']],
        source="QNB"
    )
    add("DT-GIAP-09", "455/463",
        "Kình–Đà giáp ĐIỀN TRẠCH kèm Hóa Kỵ trong ô: bại cục.",
        severity="hung",
        anyStars=['Hóa Kỵ'],
        giapSplitPairs=[['Kình Dương'], ['Đà La']],
        source="QNB"
    )
    add("DT-VCD-01", "459/463",
        "ĐIỀN TRẠCH vô chính diệu: nhị tính diên sinh — mượn chính tinh đối cung, lực yếu hơn thủ.",
        severity="hung",
        voChinhDieu=True,
        source="QNB"
    )
    add("DT-VCD-02", "64/170 + 459/463",
        "VCD tại ĐIỀN TRẠCH: vẫn xét TPTC; tam phương Tử–Phủ–Tướng hội thì đỡ hơn VCD trống.",
        voChinhDieu=True,
        anyStarsTptc=['Tử Vi', 'Thiên Phủ', 'Thiên Tướng'],
        source="QNB"
    )
    add("DT-VCD-03", "459/463",
        "ĐIỀN TRẠCH vô chính lại Không Vong: trống chồng án ngữ — cát TPTC mới gỡ được.",
        severity="hung",
        anyVoidOnMenh=True,
        voChinhDieu=True,
        source="QNB"
    )
    add("DT-THAN-01", "64/170",
        "Thân đồng cung ĐIỀN TRẠCH: tốt tăng, xấu tăng — không tách thể–dụng.",
        severity="ref",
        thanDong=True,
        source="VTL"
    )
    add("DT-THAN-02", "64/170",
        "Thân–ĐIỀN TRẠCH đồng cung sát tụ: hung nhân đôi.",
        severity="hung",
        thanDong=True,
        anyStars=['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'],
        source="VTL"
    )
    add("DT-THAN-03", "64/170",
        "Thân đồng ĐIỀN TRẠCH có Tả/Hữu hoặc Khoa–Quyền–Lộc: thuận dày hơn cung đơn cát.",
        thanDong=True,
        anyStars=['Tả Phù', 'Hữu Bật', 'Hóa Khoa', 'Hóa Quyền', 'Hóa Lộc', 'Lộc Tồn'],
        source="VTL+QNB"
    )

    # ----- ĐIỀN TRẠCH: phú nôm -----
    add("DT-PHU-01", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: dưới đây :",
        severity="ref",
        source="VTL"
    )
    add("DT-PHU-02", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Tư Cô cha mẹ không truyền đến cho",
        severity="hung",
        source="VTL"
    )
    add("DT-PHU-03", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Phá Quân sao ấy tán tài",
        severity="hung",
        source="VTL"
    )
    add("DT-PHU-04", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Lâm trạch bán hết lưu lai tổ điền",
        severity="ref",
        source="VTL"
    )
    add("DT-PHU-05", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Tang Môn ngộ Hỏa xấu sao",
        severity="hung",
        source="VTL"
    )
    add("DT-PHU-06", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Chiếu soi phương nào chốn ấy hoả tai",
        severity="ref",
        source="VTL"
    )
    add("DT-PHU-07", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Aân quang gặp Đào Hồng điền Trạch",
        severity="hung",
        source="VTL"
    )
    add("DT-PHU-08", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Aáy cô dì lưu lại ruộng nương",
        severity="hung",
        source="VTL"
    )
    add("DT-PHU-09", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Long Trì Địa Kiếp đồng hương",
        severity="hung",
        source="VTL"
    )
    add("DT-PHU-10", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Giếng bồi ao lấp ổ bên nhà này",
        severity="ref",
        source="VTL"
    )
    add("DT-PHU-11", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Cô Lương tương hội Tuất Thìn",
        severity="hung",
        source="VTL"
    )
    add("DT-PHU-12", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Mộc làm tổ nghiệp đến hồi lai sinh",
        severity="ref",
        source="VTL"
    )
    add("DT-PHU-13", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Khốc Hư Tang hội chẳng lành",
        severity="hung",
        source="VTL"
    )
    add("DT-PHU-14", "88-90/170",
        "Phú nôm ĐIỀN TRẠCH: Tổn người hại của chẳng yên được nào.",
        severity="ref",
        source="VTL"
    )

    # ----- ĐIỀN TRẠCH: QNB -----
    add("DT-QNB-01", "241/463",
        "QNB — ĐIỀN TRẠCH: Tử Vi chủ Điền: thịnh vượng, tự gây thêm đất; Kình Đà Hỏa Linh Không Kiếp: xây rồi mất.",
        severity="hung",
        source="QNB"
    )
    add("DT-QNB-02", "243/463",
        "QNB — ĐIỀN TRẠCH: Phá Quân Tý/Ngọ: giữ tổ nghiệp thịnh nhưng lên xuống; Kình Đà Hỏa thì suy.",
        severity="hung",
        source="QNB"
    )
    add("DT-QNB-03", "243/463",
        "QNB — ĐIỀN TRẠCH: Lộc Tồn chủ điền: vượng, tự gây dựng; cát thì thừa hưởng; sát thì ít điền.",
        severity="ref",
        source="QNB"
    )
    add("DT-QNB-04", "243/463",
        "QNB — ĐIỀN TRẠCH: Thiên Cơ không Kình Đà… cuối đời vẫn có điền trạch.",
        severity="ref",
        source="QNB"
    )
    add("DT-QNB-05", "33/463",
        "QNB — ĐIỀN TRẠCH: Thái Âm chủ Điền Trạch (hóa Phú); hãm tại Điền: phá tổ, trước giàu sau nghèo.",
        severity="hung",
        source="QNB"
    )
    add("DT-QNB-06", "26/463",
        "QNB — ĐIỀN TRẠCH: Điền Trạch được hưởng ấm trạch cha ông tổ tông.",
        severity="ref",
        source="QNB"
    )
    add("DT-QNB-07", "22/463",
        "QNB — ĐIỀN TRẠCH: Tài–Điền Tả Hữu thủ, Vũ–Âm đồng độ không ác tinh: giàu hoặc quan giữ của.",
        severity="ref",
        source="QNB"
    )
    add("DT-QNB-08", "112/463",
        "QNB — ĐIỀN TRẠCH: Ấm Ấn/Thân/ Lương Tướng xung củng Điền: quý — đừng tọa Không Vong.",
        severity="ref",
        source="QNB"
    )


PART2_EXPECTED = {
    "PHÚC ĐỨC": 92,
    "PHỤ MẪU": 86,
    "NÔ BỘC": 88,
    "ĐIỀN TRẠCH": 96,
    "total": 362,
    "min_per_palace": 50,
    "palaces": ['PHÚC ĐỨC', 'PHỤ MẪU', 'NÔ BỘC', 'ĐIỀN TRẠCH'],
}
