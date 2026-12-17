# -*- coding: utf-8 -*-
"""Synth rules part 1 — Thiên Di, Quan Lộc, Tài Bạch, Phu Thê (VTL + QNB, mô típ Mệnh).

def register(add):
    add(rid, pages, text, severity="info", anyStars=None, allGroups=None,
        branches=None, requireHam=False, gender=None, source="VTL",
        tuanOnMenh=False, trietOnMenh=False, anyVoidOnMenh=False,
        trangSinh=None, scope=None, voChinhDieu=False, thanDong=None,
        requireMieuVuong=False, anyNhanCung=False, nhanCungStars=None,
        giapAnyStars=None, giapSplitPairs=None, anyStarsTptc=None)
"""

SAT_TPTC = [
    "Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh",
    "Địa Không", "Địa Kiếp", "Hóa Kỵ",
]
CAT_TPTC = [
    "Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt",
    "Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Văn Xương", "Văn Khúc",
]
CHINH_TPTC = [
    "Tử Vi", "Thiên Phủ", "Thái Dương", "Thái Âm", "Thiên Cơ", "Thiên Đồng",
    "Thiên Lương", "Thiên Tướng", "Vũ Khúc", "Tham Lang", "Cự Môn",
    "Liêm Trinh", "Thất Sát", "Phá Quân",
]

PALACES = {
    "THIÊN DI": {
        "code": "TD",
        "pages": "77-78/170",
        "theme": "xuất ngoại, giao tế bên ngoài, đi lại và môi trường xa nhà",
    },
    "QUAN LỘC": {
        "code": "QL",
        "pages": "79-80/170",
        "theme": "công danh, chức vị, đường sự nghiệp",
    },
    "TÀI BẠCH": {
        "code": "TB",
        "pages": "81-82/170",
        "theme": "tiền bạc, của cải, cách kiếm và giữ tài",
    },
    "PHU THÊ": {
        "code": "PT",
        "pages": "82-83/170",
        "theme": "hôn nhân, vợ/chồng, duyên đôi",
    },
}


def _layers(add, palace, meta):
    code, theme, pg = meta["code"], meta["theme"], meta["pages"]
    add(f"{code}-BASE-01", pg,
        f"Luận {palace}: chính tinh thủ cung, đắc/hãm, rồi hội/chiếu tam phương tứ chính. Cung chủ {theme}.",
        severity="ref", source="VTL+QNB")
    add(f"{code}-TPTC-01", pg,
        f"Sao thủ ở {palace}; sao hội/chiếu (Tả Hữu, Khoa Quyền Lộc, sát…) xét trên tam phương tứ chính của cung.",
        severity="ref", source="VTL")
    add(f"{code}-TPTC-02", pg,
        f"Tam phương nhiều cát củng {palace}: cục tốt nâng rõ trên {theme}.",
        allGroups=[CHINH_TPTC, CAT_TPTC], severity="info", source="VTL")
    add(f"{code}-TPTC-03", pg,
        f"Sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) chiếu phá {palace}: kể như cung bị xung — không chỉ nhìn sao trong ô.",
        allGroups=[CHINH_TPTC, SAT_TPTC], severity="hung", source="VTL+QNB")
    add(f"{code}-DH-01", pg,
        f"Chính tinh thủ {palace} miếu/vượng: lực thuận mở cho {theme} — vẫn xét Tuần/Triệt và sát giáp/chiếu.",
        requireMieuVuong=True, severity="info", source="VTL+QNB")
    add(f"{code}-DH-02", pg,
        f"Chính tinh thủ {palace} hãm/bình: khó lộ trước trên {theme}; cát cứu mới gỡ, không kết cứng theo tên sao.",
        requireHam=True, severity="hung", source="VTL+QNB")
    add(f"{code}-VOID-01", pg,
        f"{palace} đóng Tuần/Triệt: lực sao bị án ngữ — cát giảm, sát mất uy; đắc/hãm lúc này thành then.",
        anyVoidOnMenh=True, severity="hung", source="QNB")
    add(f"{code}-VOID-02", pg,
        f"{palace} tọa Không Vong: luận thăng trầm theo then yếu, không kết một chiều.",
        anyVoidOnMenh=True, severity="ref", source="QNB")
    add(f"{code}-VOID-03", pg,
        f"{palace} Không Vong mà thiếu cát tụ: {theme} dễ lận đận; thêm sát khó thành.",
        anyVoidOnMenh=True, severity="hung", source="QNB")
    add(f"{code}-VTS-01", pg,
        f"{palace} an Tràng Sinh/Đế Vượng: khí cường hơn trên {theme} nếu không lạc Không Vong.",
        trangSinh=["Tràng Sinh", "Đế Vượng"], severity="info", source="QNB")
    add(f"{code}-VTS-02", pg,
        f"{palace} an Quan Đới/Lâm Quan: khí trưởng thành — {theme} dễ mở hơn cung suy tuyệt, vẫn cần chính tinh và cát.",
        trangSinh=["Quan Đới", "Lâm Quan"], severity="info", source="QNB")
    add(f"{code}-VTS-03", pg,
        f"{palace} an Mộc Dục/Suy: gần bại — phát dễ hoa sớm tàn trên {theme} nếu thiếu chế hóa và cát.",
        trangSinh=["Mộc Dục", "Suy"], severity="hung", source="QNB")
    add(f"{code}-VTS-04", pg,
        f"{palace} an Bệnh/Tử/Mộ/Tuyệt: bại tuyệt — {theme} dễ hung nếu thiếu cát miếu; có cát vẫn chỉ cầm cự.",
        trangSinh=["Bệnh", "Tử", "Mộ", "Tuyệt"], severity="hung", source="QNB")
    add(f"{code}-GIAP-01", pg,
        f"Tả–Hữu giáp {palace}: quý cách — hai bên kẹp nâng {theme}.",
        giapSplitPairs=[["Tả Phù"], ["Hữu Bật"]], severity="info", source="QNB")
    add(f"{code}-GIAP-02", pg,
        f"Khôi–Việt giáp {palace}: kỳ cách — danh vị dễ mở nếu không sát phá kèm.",
        giapSplitPairs=[["Thiên Khôi"], ["Thiên Việt"]], severity="info", source="QNB")
    add(f"{code}-GIAP-03", pg,
        f"Xương–Khúc giáp {palace}: văn khí đặc sắc — tên tuổi được nâng trên {theme}.",
        giapSplitPairs=[["Văn Xương"], ["Văn Khúc"]], severity="info", source="QNB")
    add(f"{code}-GIAP-04", pg,
        f"Nhật–Nguyệt giáp {palace}: quý/phú then — cát thêm thì {theme} dễ hanh thông.",
        giapSplitPairs=[["Thái Dương"], ["Thái Âm"]], severity="info", source="QNB")
    add(f"{code}-GIAP-05", pg,
        f"Tử–Phủ giáp {palace}: quý cách — khí đế phủ kẹp ngoài ô cung.",
        giapSplitPairs=[["Tử Vi"], ["Thiên Phủ"]], severity="info", source="QNB")
    add(f"{code}-GIAP-06", pg,
        f"Kiếp–Không giáp {palace}: bại cục — cô độc, hao tổn đụng {theme}.",
        giapSplitPairs=[["Địa Kiếp"], ["Địa Không"]], severity="hung", source="QNB")
    add(f"{code}-GIAP-07", pg,
        f"Hỏa–Linh giáp {palace}: bại cục — lửa kẹp ngoài, {theme} dễ đứt đoạn/bạo tàn.",
        giapSplitPairs=[["Hỏa Tinh"], ["Linh Tinh"]], severity="hung", source="QNB")
    add(f"{code}-GIAP-08", pg,
        f"Kình–Đà giáp {palace} mà cung có Hóa Kỵ: sát ngoài + kỵ trong — không nói nhẹ.",
        giapSplitPairs=[["Kình Dương"], ["Đà La"]], anyStars=["Hóa Kỵ"],
        severity="hung", source="QNB")
    add(f"{code}-VCD-01", pg,
        f"{palace} vô chính diệu: mượn chính tinh đối cung, lực yếu hơn thủ; vẫn đối chiếu đắc/hãm sao mượn.",
        voChinhDieu=True, severity="ref", source="VTL+QNB")
    add(f"{code}-THAN-01", pg,
        f"Thân đồng cung {palace}: tốt tăng tốt, xấu tăng xấu — {theme} biểu lộ rõ qua Thân.",
        thanDong=True, severity="ref", source="VTL")


def _sat_companion(add, code, pg, palace, theme, star, star_key):
    add(f"{code}-{star_key}-S", pg,
        f"{star} ở {palace} mà khung có sát hội/chiếu: sách nghiêng bất lợi trên {theme} — không giảm.",
        allGroups=[[star], SAT_TPTC], severity="hung", source="VTL")


# --- Star rules (rewritten, 1–2 câu) ---
STAR_RULES = {
    "THIÊN DI": [
        ("TV", "Tử Vi", "77/170", "info", False,
         "Tử Vi thủ Thiên Di: Tả Hữu thì xuất ngoại có quý nhân phù trợ phát phúc; hội Phủ thì xuất nhập thông; Tướng thì xuất tài; Phá Quân thì thân với quý nhân."),
        ("TC", "Thiên Cơ", "77/170", "info", True,
         "Thiên Cơ xuất ngoại gặp quý nhân nhưng ở nhà dễ thị phi. Cự cần hoạt động mới hay; Lương xứng ý; Âm dễ gặp hoang mang."),
        ("TDU", "Thái Dương", "77/170", "info", True,
         "Thái Dương: nên xuất ngoại mới phát phúc, không tĩnh thủ. Âm xuất ngoại lúc cấp bách chuyển hay; Cự lao tâm."),
        ("VK", "Vũ Khúc", "77/170", "info", True,
         "Vũ Khúc đối ngoại nên tĩnh thủ, đừng lật đật lúc cấp bách. Tham là tay kinh doanh lớn; Thất Sát/Phá ưa hoạt động táo cấp."),
        ("TD", "Thiên Đồng", "77/170", "info", True,
         "Thiên Đồng xuất ngoại có quý nhân. Cự lao tâm; đồng cung Âm tàn khổ; Lương dễ thân quý nhân."),
        ("LT", "Liêm Trinh", "77/170", "info", True,
         "Liêm xuất ngoại thông đạt cận quý, không nên vì thế bỏ bê trong nhà. Tham thả câu lúc nước đục; Thất Sát ra ngoài sinh tài."),
        ("TP", "Thiên Phủ", "77/170", "info", False,
         "Thiên Phủ xuất ngoại có quý nhân; Tử Vi phát phúc. Liêm/Vũ lúc thiên hạ hoang mang mà mình hoạt động dễ phát tài — tay cự thương."),
        ("TA", "Thái Âm", "77/170", "info", True,
         "Thái Âm nhập miếu xuất ngoại gặp quý hoạnh phát tài; hãm dễ thị phi. Nhật rất tốt; Đồng miếu vượng tay trắng làm nên cơ đồ."),
        ("TL", "Tham Lang", "77/170", "info", True,
         "Tham độc thủ ngoại lao bác, hay gặp dịp hoạnh tài mới liều. Liêm+Tứ Sát tân khổ; Vũ doanh thương."),
        ("CM", "Cự Môn", "77/170", "hung", True,
         "Cự Môn ra ngoài lao tâm bất an, luôn gặp thị phi."),
        ("TT", "Thiên Tướng", "77/170", "info", True,
         "Thiên Tướng xuất ngoại có người đề bạt. Tử Vi càng tốt; Vũ phát tài; Liêm kèm Dương Đà/Linh Hỏa dễ thị phi."),
        ("TLG", "Thiên Lương", "77/170", "info", False,
         "Thiên Lương xuất ngoại cận quý. Đồng phúc hậu; Cơ thường ra đời nhờ nghệ thuật."),
        ("TS", "Thất Sát", "77/170", "info", True,
         "Thất Sát sống ổ ngoài hơn trong nhà. Vũ nên hoạt động; Liêm sinh tài; Tử Vi toại chí."),
        ("PQ", "Phá Quân", "77/170", "hung", True,
         "Phá Quân xuất ngoại lao bác, cuộc sống bấp bênh dù miếu. Xương Khúc/Vũ thì rất tháo vát."),
        ("VX", "Văn Xương", "78/170", "info", True,
         "Văn Xương xuất ngoại ngộ quý phát đạt."),
        ("VKH", "Văn Khúc", "78/170", "info", True,
         "Văn Khúc tại ngoại tận quý; cát phù thì đắc tài."),
        ("TPF", "Tả Phù", "78/170", "info", True,
         "Tả Phù cần hoạt động luôn mới gặp quý nhân phù trợ."),
        ("HB", "Hữu Bật", "78/170", "info", True,
         "Hữu Bật xuất ngoại ngộ quý phát đạt, không nên tĩnh thủ."),
        ("LTN", "Lộc Tồn", "78/170", "info", True,
         "Lộc Tồn xuất ngoại y lộc toại tâm — QNB: chủ xuất ngoại xứng ý nếu không Kình Đà Hỏa Linh."),
        ("KD", "Kình Dương", "78/170", "info", True,
         "Kình nhập miếu ra ngoài áo mũ bổng lộc, phát tài bằng quấy đảo; hãm chỉ loại tay sai dao búa."),
        ("DL", "Đà La", "78/170", "hung", True,
         "Đà La: cát thì ngộ quý đắc tài; hãm kèm Kiếp Không/Linh Hỏa/Kình dính thị phi, cư nhân hạ."),
        ("HT", "Hỏa Tinh", "78/170", "info", True,
         "Hỏa độc thủ xuất ngoại bất an; cát phù thì hoạnh tài."),
        ("LTN2", "Linh Tinh", "78/170", "info", True,
         "Linh được cát trợ lực thì xuất ngoại tốt."),
    ],
    "QUAN LỘC": [
        ("TV", "Tử Vi", "79/170", "info", True,
         "Tử Vi miếu vượng hội Xương Khúc Tả Hữu Khôi Việt: chức vị đến phong hầu bá. Phủ quyền quý danh lộc; Tướng nội ngoại quyền quý; Phá náo trung an thân."),
        ("TC", "Thiên Cơ", "79/170", "info", True,
         "Thiên Cơ nhập miếu quyền quý, Văn Khúc lương thần; kiến Dương Đà Hỏa Linh mới tốt (võ nghiệp). Lương tài kiêm văn võ; Âm danh chấn biên; hãm thoái quan."),
        ("TDU", "Thái Dương", "79/170", "info", True,
         "Thái Dương nhập miếu văn võ đều hay, miễn không Hỏa Linh Dương Đà xung. Âm quy hiển; Tả Hữu Xương Khúc Khôi Việt + KQL: tối bậc tể tướng."),
        ("TD", "Thiên Đồng", "79/170", "info", True,
         "Thiên Đồng văn võ có khả năng nhưng kỵ Dương Đà Linh Hỏa. Cự làm ăn trước nhỏ sau lớn; Tả Hữu Xương Khúc Khôi càng hay; Lương quyền quý; Âm hãm rất xấu."),
        ("VK", "Vũ Khúc", "79/170", "info", True,
         "Vũ miếu đồng cung Tả Hữu Xương: võ chức dễ lớn, KQL càng giàu. Tham tham ô; Phá tạo nghiệp quân lữ; Thất Sát lập công đặc biệt; hãm công danh vô phận."),
        ("LT", "Liêm Trinh", "79/170", "info", False,
         "Liêm nhập miếu: võ chức quyền quý lâu. Tham leo quyền trong thời loạn."),
        ("TP", "Thiên Phủ", "79/170", "info", True,
         "Thiên Phủ nhập miếu văn võ hay nếu không Dương Đà Linh Kiếp Không. Tử văn võ thành danh; Liêm/Vũ quyền quý."),
        ("TA", "Thái Âm", "79/170", "info", True,
         "Thái Âm nhập miếu quy hiển; hãm kiêu căng khó hiển. Nhật+Âm+Xương Tả Hữu: tam phẩm; Đồng văn võ; Cơ náo trung tiến thân."),
        ("TL", "Tham Lang", "79/170", "info", True,
         "Tham nhập miếu ngộ Hỏa Linh: võ chức đại quyền. Tử Vi quyền quý văn võ; hãm tham ô."),
        ("CM", "Cự Môn", "79/170", "info", True,
         "Cự nhập miếu võ quyền quý, văn chức không lâu. Nhật tấn thoái vô thường; Cơ Mão rất tốt, Dậu hay khó bền; hãm lận đận."),
        ("TT", "Thiên Tướng", "79/170", "info", True,
         "Tướng nhập miếu văn võ hay, thực lộc thiên chung; hãm thành bại vô thường. Tử quyền quý; Xương Tả Hữu hiển; Vũ trấn biên; Liêm quyền."),
        ("TLG", "Thiên Lương", "79/170", "info", True,
         "Lương miếu Ngọ hội Tả Hữu Khôi Việt: văn võ chi tài. Đồng quyền quý; Cơ quý hiển."),
        ("TS", "Thất Sát", "79/170", "info", False,
         "Thất Sát miếu vượng võ quyền quý; văn nhân kém. Vũ có chức; Liêm công danh hiển."),
        ("PQ", "Phá Quân", "79/170", "info", True,
         "Phá miếu vượng võ hiên ngang. Vũ+quyền lộc Xương hiển; Tử đồng cung tiếng tăm; Liêm không tốt đường văn."),
        ("VX", "Văn Xương", "79/170", "info", False,
         "Văn Xương nhập miếu hội Nhật càng hay; Phủ/Văn Khúc phú quý song toàn."),
        ("VKH", "Văn Khúc", "79/170", "info", True,
         "Văn Khúc miếu vượng văn võ tốt; rơi hãm+Cơ/Âm thường hiển qua đường hung ác. Tử+Tả Hữu hay gặp vua."),
        ("TPF", "Tả Phù", "79/170", "info", True,
         "Tả Phù nhập miếu văn võ chi tài, võ chức tối vượng; cát phù hiển vinh."),
        ("HB", "Hữu Bật", "79/170", "info", True,
         "Hữu Bật làm nên võ chức; Tử Xương tài quan song mỹ; hãm mất chức."),
        ("LTN", "Lộc Tồn", "79/170", "info", False,
         "Lộc Tồn gặp cát văn võ: cách tài quan song mỹ."),
        ("KD", "Kình Dương", "79/170", "info", True,
         "Kình nhập miếu lợi võ nghiệp + cát quyền quý; hãm danh hư."),
        ("DL", "Đà La", "79/170", "ref", False,
         "Đà La độc thủ Quan Lộc: danh hão — sách ghi đóng Mệnh tốt hơn Quan Lộc."),
        ("HT", "Hỏa Tinh", "79/170", "info", True,
         "Hỏa lớn tuổi công danh mới toại; trẻ long đong. Tử/Tham rất tốt; hãm hư."),
        ("LTN2", "Linh Tinh", "80/170", "info", False,
         "Linh độc thủ vượng cung tốt; hãm xấu."),
    ],
    "TÀI BẠCH": [
        ("TV", "Tử Vi", "81/170", "info", True,
         "Tử Vi thóc gạo đầy kho. Phá trước khó sau dễ; Đồng súc tích; Phủ no đủ + Tả Hữu phú quý; Thất Sát hoạnh tài."),
        ("TC", "Thiên Cơ", "81/170", "info", True,
         "Thiên Cơ lao tâm tính toán mới sinh tài. Cự phải cựa quậy; Lương dùng mánh ngoại tài; Âm hãm dễ thất bại."),
        ("TDU", "Thái Dương", "81/170", "info", True,
         "Thái Dương miếu no đủ; hãm vất vả. Âm+Tả Hữu phát lớn; Lộc đại phú; Cự thành bại."),
        ("VK", "Vũ Khúc", "81/170", "info", True,
         "Vũ Hữu Cự vạn gia tư. Phá đông lai tây khứ; Tướng nhiều quý nhân; Thất Sát tay trắng; Tham sau 30 tuổi mới phát. Tài Bạch kỵ Không Vong."),
        ("TD", "Thiên Đồng", "81/170", "info", False,
         "Thiên Đồng tay trắng gây cơ đồ, phát muộn. Cự tài tiến thoái; Lương đại vượng."),
        ("LT", "Liêm Trinh", "81/170", "info", True,
         "Liêm Dần Thân nước đục buông câu phát tài; hãm xấu. Tham hoạnh phát hoạnh phá; Thất Sát giỏi xoay sổ; Tướng phú túc."),
        ("TP", "Thiên Phủ", "81/170", "info", True,
         "Thiên Phủ no ấm. Tử có của ăn của để; Liêm/Vũ+Quyền Lộc phú ông."),
        ("TA", "Thái Âm", "81/170", "info", True,
         "Thái Âm miếu tiền đầy kho; hãm nan tụ. Nhật trước ít sau nhiều; Cơ tay trắng; Đồng vượng; Lộc Tả Hữu đại phú."),
        ("TL", "Tham Lang", "81/170", "info", True,
         "Tham miếu vượng hoạnh phát; hãm bần. Tử nên cố thủ; Hỏa sau 30 tuổi hoạnh phát, trước vất vả."),
        ("CM", "Cự Môn", "81/170", "hung", True,
         "Cự tay trắng giàu rồi vì ngạo mà hoang phá. Cơ đủ nghề; Nhật súc tích."),
        ("TLG", "Thiên Lương", "81/170", "info", True,
         "Lương miếu thượng đẳng phú quý; hãm vất vả. Đồng Bạch Hổ sinh tài; Cơ lao tâm ít tiền."),
        ("TT", "Thiên Tướng", "81/170", "info", True,
         "Tướng phú túc. Tử hoạnh phát; Vũ+Tứ Sát trăm nghề; Liêm lái buôn."),
        ("TS", "Thất Sát", "81/170", "info", False,
         "Thất Sát (trong đoạn VTL chung): giỏi xoay sổ tiền bạc khi hội Liêm/Tham."),
        ("PQ", "Phá Quân", "81/170", "info", True,
         "Phá Tý Ngọ nhiều tiền dễ kiếm; hãm bất tụ. Vũ Hội tiền đông ra tây; Tử hao nhiều vào; Liêm vất vả mới được."),
        ("VX", "Văn Xương", "81/170", "info", True,
         "Văn Xương giàu nếu nhiều cát; Cự miếu nhiều tiền."),
        ("VKH", "Văn Khúc", "81/170", "info", True,
         "Văn Khúc miếu phú dụ + cát được trợ; Tứ Sát Không Kiếp tiền bất tụ."),
        ("LTN", "Lộc Tồn", "81/170", "info", True,
         "Lộc Tồn tiền đến tự nhiên ít khó nhọc; Kình Đà Kiếp khó đầu sau mới có."),
        ("KD", "Kình Dương", "81/170", "info", True,
         "Kình Thìn Tuất Sửu Mùi hoạnh tài; hãm vất vả, thêm Kiếp/Đà nghèo."),
        ("DL", "Đà La", "81/170", "ref", False,
         "Đà La tại Tài: sách xếp tương tự Kình — vất vả hoặc hoạnh tùy đắc hãm."),
        ("HT", "Hỏa Tinh", "81/170", "hung", True,
         "Hỏa độc thủ hoạnh phát cũng hoạnh phá; hãm cực nhọc mới kiếm được nếu có cát."),
        ("LTN2", "Linh Tinh", "81/170", "info", True,
         "Linh miếu độc thủ hoạnh phát; hãm cô hàn tàn khổ."),
        ("KV", "Thiên Khôi", "81/170", "info", False,
         "Khôi Việt tại Tài: sống thanh cao vẫn phong túc, tiền dễ kiếm."),
    ],
    "PHU THÊ": [
        ("TV", "Tử Vi", "82/170", "info", True,
         "Tử Vi: kết hôn muộn, vợ/chồng cương nghị. Phủ tốt đôi; Đồng vộ trẻ; Phá/Dương Đà hình khắc; Tham+cát hòa thuận."),
        ("TC", "Thiên Cơ", "82/170", "info", True,
         "Thiên Cơ: nên lấy vợ ít tuổi, nữ lấy chồng đứng tuổi. Dương Đà dễ ly; Lương lấy người hơn tuổi; Âm vợ đẹp."),
        ("TDU", "Thái Dương", "82/170", "info", True,
         "Thái Dương miếu vượng: lấy vợ muộn tốt, sớm khắc. Lương+Tả Hữu vợ hiền thông minh; Âm nội trợ tháo; Cự+sát khắc."),
        ("TDU2", "Thái Dương", "82/170", "info", True,
         "Nữ Thái Dương Phu Thê: vợ yêu thương chồng; Dương Đà Linh Hỏa thì nên lấy muộn mới tốt."),
        ("VK", "Vũ Khúc", "82/170", "hung", True,
         "Vũ Khúc dễ bội khắc — nên muộn, bằng tuổi, làm ăn chung. Thất Sát khắc hai ba lần."),
        ("TD", "Thiên Đồng", "82/170", "info", True,
         "Thiên Đồng: muộn nên chồng đứng tuổi, vợ nên trẻ. Tứ Sát khắc ly; Cự+sát; Âm vợ đẹp; Lương hai lần đều đẹp."),
        ("LT", "Liêm Trinh", "82/170", "hung", True,
         "Liêm Trinh ba lần lấy vợ. Tham càng khắc; Thất Sát hình thê; Dương Đà dễ bỏ nhau; Phủ có thể đầu bạc trăm năm."),
        ("TP", "Thiên Phủ", "82/170", "info", False,
         "Thiên Phủ (trong đoạn Liêm): có thể hôn nhân bền đến đầu bạc nếu không sát phá."),
        ("TA", "Thái Âm", "82/170", "info", True,
         "Thái Âm miếu vợ/chồng đẹp, Xương Khúc càng đẹp. Cơ nội trợ giỏi."),
        ("TL", "Tham Lang", "82/170", "hung", True,
         "Tham vợ/chồng thường không đẹp, ba bốn lần chú rể; miếu nên muộn. Liêm hình khắc; Tử lấy người hơn tuổi."),
        ("CM", "Cự Môn", "82/170", "hung", True,
         "Cự nên lấy người nhiều tuổi. Nhật không Tứ Sát giai lão; Cơ vợ có sắc; Đồng vợ lanh lợi. Sách: Cự cư thê đa bất mãn hoài."),
        ("TT", "Thiên Tướng", "82/170", "info", True,
         "Tướng vợ đẹp hiền thục; nữ lấy chồng nhiều tuổi. Tử giai lão; Vũ hay bất hòa."),
        ("TLG", "Thiên Lương", "82/170", "info", True,
         "Thiên Lương thê nghi đại nhan sắc (QNB: vợ tuyệt đẹp). Đồng hòa thuận; Cơ đẹp hiền."),
        ("TS", "Thất Sát", "82/170", "hung", True,
         "Thất Sát khắc sớm. Vũ cũng khắc; Liêm chia lìa, thêm Dương Đà khắc ba đời."),
        ("PQ", "Phá Quân", "82/170", "hung", True,
         "Phá nam khắc thê nữ khắc phu, nửa chừng cũng ly. Vũ càng khắc; Tử lấy vợ nhiều tuổi hơn."),
        ("VX", "Văn Xương", "82/170", "info", True,
         "Văn Xương vợ trẻ thông minh. Cơ/Âm vợ đẹp; hãm+sát lăng loàn."),
        ("VKH", "Văn Khúc", "82/170", "hung", True,
         "Văn Khúc thêm Xương đa thê nhiều thiếp; Dương Đà hình khắc; Âm miếu hay."),
        ("LTN", "Lộc Tồn", "82/170", "info", True,
         "Lộc Tồn nên vợ trẻ và kết muộn; Dương Đà Triệt Lộ Không Vong cô độc."),
        ("TPF", "Tả Phù", "82/170", "info", True,
         "Tả Phù vợ/chồng giai lão. Tham/Liêm/Dương Đà thường lấy vợ dữ — sách tranh luận Xương Khúc đôi Thê."),
        ("HB", "Hữu Bật", "82/170", "info", True,
         "Hữu Bật vợ/chồng giai lão — cùng ý Tả Phù tại Phu Thê."),
        ("HT", "Hỏa Tinh", "82/170", "info", True,
         "Hỏa miếu+cát: hòa thuận; hãm hình khắc."),
        ("KV", "Thiên Khôi", "82/170", "info", False,
         "Khôi Việt vợ/chồng đều đẹp; QNB: tọa Thê cát thêm thì vợ giàu."),
    ],
}

PHU_RULES = {
    "THIÊN DI": [
        ("TD-PHU-01", "78/170", "ref",
         "Thiên Di mã binh ngồi — đánh đông dẹp bắc, phô cõi ngoài (Mã mạnh xuất ngoại)."),
        ("TD-PHU-02", "78/170", "hung",
         "Long đong đông tẩy tây trì — Thiên Mã Thiên Di hãm, người lang thang."),
        ("TD-PHU-03", "78/170", "info",
         "Thiên Di Nhật Nguyệt giáp đôi — nhất sinh xuất ngoại nhiều nơi thế thân."),
        ("TD-PHU-04", "78/170", "hung",
         "Thiên Di Hóa Kỵ ra ngoài — kẻ thù oán, chẳng ai gần."),
        ("TD-PHU-05", "78/170", "hung",
         "Thiên Di Địa Kiếp cô Liêm — quỷ phách lạc, tiên lánh phàm."),
        ("TD-PHU-06", "78/170", "hung",
         "Quan cung ngộ Hồng Đào, Thiên Di tối gặp Kiếp Không lâm vào — duyên xa bất lợi."),
        ("TD-PHU-07", "78/170", "info",
         "Thiên Di Hoa Cái hội Thần, Phụ Bật — quý nhân yêu việc xuất ngoại."),
        ("TD-PHU-08", "78/170", "ref",
         "Chôi bồi du thủy du sơn — Thiên Di ngộ Mã gặp chằng Đà La (Mã + Đà, cẩn thận thị phi)."),
    ],
    "QUAN LỘC": [
        ("QL-PHU-01", "80/170", "info",
         "Mộ phùng Tả Hữu đồng lai — thăng quan tiến chức miếu đài hiển vinh."),
        ("QL-PHU-02", "80/170", "info",
         "Đồng Lương hội chiếu Dần Thân — tay trắng nay sang giàu (văn võ lên chức)."),
        ("QL-PHU-03", "80/170", "info",
         "Lộc phùng Tử Mã nhất ban — phong vân tế hội Mã Long Hồng Đồng (quan lộ động)."),
    ],
    "TÀI BẠCH": [
        ("TB-PHU-01", "82/170", "hung",
         "Song Hao hội Phúc Tài — tán nhiều tụ ít, khó giàu bền."),
        ("TB-PHU-02", "82/170", "info",
         "Vũ Lộc Thiên Mã chiếu hòa Tài cung — tài động mà có lộc."),
        ("TB-PHU-03", "82/170", "info",
         "Thiên Mã hội Tràng Sinh chiếu Tài — danh tiếng đồn vì tài khí động."),
        ("TB-PHU-04", "82/170", "ref",
         "Phá Quân đóng ổ Tài — đồng tiền lên xuống tựa dòng nước suối."),
        ("TB-PHU-05", "82/170", "hung",
         "Nghèo bổi Kiếp Không, Dương Đà Linh Hỏa long đong — tiền không tụ."),
        ("TB-PHU-06", "82/170", "info",
         "Tứ Sát đóng ổ Hội — hết lại có, vơi lại đầy (tài qua cựa quậy)."),
        ("TB-PHU-07", "82/170", "info",
         "Tả Hữu hội Đế tinh — danh lội thong dong trên Tài."),
    ],
    "PHU THÊ": [
        ("PT-PHU-01", "83/170", "info",
         "Thiên Nguyệt Đức ngộ Đào Hồng — trai vợ đẹp, gái chồng giàu sang."),
        ("PT-PHU-02", "83/170", "ref",
         "Sao Thai ngộ Đào Hoa — tiền dân hậu thú mới ra vợ chồng."),
        ("PT-PHU-03", "83/170", "hung",
         "Vợ/chồng viễn phối tha phương — Đào Hồng chiếu Thiên Di."),
        ("PT-PHU-04", "83/170", "hung",
         "Phu cung Hóa Kỵ một mình — tình chưa dứt đã tình mới."),
        ("PT-PHU-05", "83/170", "hung",
         "Thiên Riêu bất chính — Liêm viễn phối nơi bần hàn."),
        ("PT-PHU-06", "83/170", "hung",
         "Triệt Tuần ngộ Mã hình thê — bỏ chồng Đào Tò tha hương."),
        ("PT-PHU-07", "83/170", "hung",
         "Vợ/chồng nay giận mai hồn — Phục Binh Hóa Kỵ tòa phu thê."),
        ("PT-PHU-08", "83/170", "info",
         "Ân Quang Nguyệt Đức Thái Dương Mã Đồng — về có của muôn vàn."),
        ("PT-PHU-09", "83/170", "info",
         "Thiên Tướng Đào Hồng; Thiên Mã Lộc phùng Thanh Long — phu thê quý đẹp."),
    ],
}

QNB_RULES = {
    "THIÊN DI": [
        ("TD-QNB-01", "4/463", "info",
         "Tài Ấm tạo vu Thiên Di: cự thương cao cổ — buôn lớn phát tài.", "QNB"),
        ("TD-QNB-02", "4/463", "hung",
         "Hung tinh hội Phụ Mẫu Thiên Di: hình thương, phá tổ.", "QNB"),
        ("TD-QNB-03", "4/463", "hung",
         "Quan Phù gia Hình Sát vu Thiên Di: ly hương tảo phối.", "QNB"),
        ("TD-QNB-04", "17/463", "hung",
         "Hỏa Linh đến Thiên Di: đường đời phía trước cô đơn vắng vẻ.", "QNB"),
        ("TD-QNB-05", "17/463", "info",
         "Tài Ấm cư Thiên Di: thương gia hào phóng.", "QNB"),
        ("TD-QNB-06", "22/463", "ref",
         "Thiên Di cường cung: cần tướng tá phù trì và cát chiếu Mệnh mới giữ tổ nghiệp.", "QNB"),
        ("TD-QNB-07", "234/463", "ref",
         "Lộc Tồn chủ xuất ngoại y lộc toại tâm — hội Kình Đà Hỏa Linh thì thua.", "VTL+QNB"),
        ("TD-QNB-08", "272/463", "info",
         "Thiên Lương gia cát tọa Thiên Di: thần thương cao cổ.", "QNB"),
        ("TD-QNB-09", "278/463", "info",
         "Vũ Khúc Thiên Di cự thương cao cổ.", "QNB"),
        ("TD-QNB-10", "282/463", "hung",
         "Liêm Trinh Thất Sát Phá hội Thiên Di: tử ư ngoại đạo — QNB nói thẳng.", "QNB"),
        ("TD-QNB-11", "294/463", "info",
         "Lộc Tồn Tý Ngọ vị Thiên Di Thân Mệnh phùng chi lợi lộc.", "QNB"),
    ],
    "PHU THÊ": [
        ("PT-QNB-01", "4/463", "info",
         "Thái Âm hội Văn Khúc vu Thê: thiềm cung chiết quế, văn chương toàn thịnh.", "QNB"),
        ("PT-QNB-02", "26/463", "ref",
         "Phu Thê cường cung: nam có cát tụ thì nhờ vợ sang quý; cảnh giác nô bộc phá tán.", "QNB"),
        ("PT-QNB-03", "221/463", "info",
         "Tử Vi Phu Thê: kết muộn, hòa hợp tới già, phối ngẫu cương nghị.", "QNB"),
        ("PT-QNB-04", "222/463", "hung",
         "Tham Lang nhập Phu Thê: nam nữ đều không đẹp, ba lần tân lang; miếu nên muộn.", "VTL+QNB"),
        ("PT-QNB-05", "223/463", "info",
         "Thiên Tướng Phu Thê: phối ngẫu hiền thục, nhiều tuổi hơn hoặc con thứ.", "QNB"),
        ("PT-QNB-06", "223/463", "hung",
         "Phá Quân Phu Thê: nam nữ đều khắc chia cách; Vũ Khúc khắc tới ba vợ.", "QNB"),
        ("PT-QNB-07", "295/463", "info",
         "Thiên Mã tứ Sinh Thê cung: phú quý hoàn đương phong tặng.", "QNB"),
    ],
}


def _expected_counts():
    out = {}
    for palace in PALACES:
        n = 23  # shared layers
        for _key, _star, _pg, _sev, has_sat, _text in STAR_RULES[palace]:
            n += 1 + (1 if has_sat else 0)
        n += len(PHU_RULES[palace])
        n += len(QNB_RULES.get(palace, []))
        out[palace] = n
    return out


def register(add):
  """Đăng ký rule part 1 — gọi add(...) cho từng rule."""
  for palace, meta in PALACES.items():
    code = meta["code"]
    theme = meta["theme"]
    _layers(add, palace, meta)

    for key, star, pages, sev, has_sat, text in STAR_RULES[palace]:
      add(f"{code}-{key}-01", pages,
          f"{star} thủ {palace} ({theme}): {text}",
          severity=sev, anyStars=[star])
      if has_sat:
        _sat_companion(add, code, pages, palace, theme, star, key)

    for rid, pages, sev, text in PHU_RULES[palace]:
      add(rid, pages, text, severity=sev, source="VTL")

    for rid, pages, sev, text, src in QNB_RULES.get(palace, []):
      add(rid, pages, text, severity=sev, source=src)


PART1_EXPECTED = _expected_counts()