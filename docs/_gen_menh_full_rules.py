# -*- coding: utf-8 -*-
"""Generate complete Mệnh synth rules from VTL + QNB (rewritten)."""
from pathlib import Path
import json

SOURCE = {
  "book": "Vũ Tài Lục + Quách Ngọc Bội (Toàn Thư)",
  "files": [
    "tu-vi-dau-so-toan-thu-1772701327.pdf",
    "Tu Vi Dau So Toan Thu  - Quach Ngoc Boi.pdf",
  ],
  "section": "Cung Mệnh — tổng hợp đủ hai nguồn",
  "note": "Viết lại theo ý sách, không trích nguyên câu. Giai đoạn quán chiếu: hoàn thiện cung Mệnh trước.",
}

rules = []


def add(rid, pages, text, severity="info", anyStars=None, allGroups=None,
        branches=None, requireHam=False, gender=None, source="VTL",
        tuanOnMenh=False, trietOnMenh=False, anyVoidOnMenh=False,
        trangSinh=None, scope=None, voChinhDieu=False, thanDong=None,
        requireMieuVuong=False, anyNhanCung=False, nhanCungStars=None,
        giapAnyStars=None, giapSplitPairs=None, anyStarsTptc=None):
  when = {}
  if anyStars:
    when["anyStars"] = anyStars
  if anyStarsTptc:
    when["anyStarsTptc"] = anyStarsTptc
  if allGroups:
    when["requireAllGroups"] = allGroups
  if branches:
    when["branches"] = branches
  if gender:
    when["gender"] = gender
  if tuanOnMenh:
    when["tuanOnMenh"] = True
  if trietOnMenh:
    when["trietOnMenh"] = True
  if anyVoidOnMenh:
    when["anyVoidOnMenh"] = True
  if trangSinh is not None:
    when["trangSinh"] = trangSinh
  if scope:
    when["scope"] = scope
  if voChinhDieu:
    when["voChinhDieu"] = True
  if thanDong is True:
    when["thanDong"] = True
  if thanDong is False:
    when["thanDong"] = False
  if requireMieuVuong:
    when["requireMieuVuong"] = True
  if anyNhanCung:
    when["anyNhanCung"] = True
  if nhanCungStars:
    when["nhanCungStars"] = nhanCungStars
  if giapAnyStars:
    when["giapAnyStars"] = giapAnyStars
  if giapSplitPairs:
    when["giapSplitPairs"] = giapSplitPairs
  rules.append({
    "id": rid,
    "pages": pages,
    "source": source,
    "when": when,
    "requireHam": requireHam,
    "severity": severity,
    "text": text,
  })


# ========== NỀN ==========
add("MENH-BASE-01", "107/170",
    "Hai nguồn đều nhấn: luận Mệnh phải nhìn chính tinh thủ Mệnh, đắc/hãm, rồi mới xét hội tụ cát–sát theo tam phương tứ chính. Nam/nữ không đọc giống hệt nhau.",
    severity="ref", source="VTL+QNB")

add("MENH-TPTC-01", "63-64/170 + thực hành",
    "Khi luận Mệnh: sao thủ phải ở cung Mệnh; sao hội/củng/chiếu (Tả Hữu, Khoa Quyền Lộc, sát xung…) được xét trên cả tam phương tứ chính (hai cung tam hợp + đối cung).",
    severity="ref", source="VTL+QNB")

add("MENH-TPTC-02", "64-71/170",
    "Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng Mệnh: cục tốt được nâng rõ. Ngược lại sát (Kình Đà Hỏa Linh Không Kiếp) chiếu phá từ tam phương/đối cung cũng tính là xung phá Mệnh.",
    allGroups=[
      ["Tử Vi", "Thiên Phủ", "Thái Dương", "Thái Âm", "Thiên Cơ", "Thiên Đồng", "Thiên Lương", "Thiên Tướng", "Vũ Khúc", "Tham Lang", "Cự Môn", "Liêm Trinh", "Thất Sát", "Phá Quân"],
      ["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Văn Xương", "Văn Khúc"],
    ],
    severity="info", source="VTL")

add("MENH-TPTC-03", "65-71/170 + 273-274/463",
    "Sát tinh ở tam hợp hoặc đối cung chiếu về Mệnh (Kình/Đà/Hỏa/Linh/Không/Kiếp/Hóa Kỵ): kể như Mệnh bị xung phá — không chỉ nhìn sao nằm trong ô Mệnh.",
    allGroups=[
      ["Tử Vi", "Thiên Phủ", "Thái Dương", "Thái Âm", "Thiên Cơ", "Thiên Đồng", "Thiên Lương", "Thiên Tướng", "Vũ Khúc", "Tham Lang", "Cự Môn", "Liêm Trinh", "Thất Sát", "Phá Quân"],
      ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"],
    ],
    severity="hung", source="VTL+QNB")

# ========== TỬ VI ==========
add("MENH-TV-01", "64-65/170",
    "Tử Vi thủ Mệnh là gốc tốt: phúc tài dễ mở, chỗ đứng rõ. Có Tả/Hữu/Tướng hội thì phú quý kèm danh.",
    anyStars=["Tử Vi"])
add("MENH-TV-02", "65/170",
    "Tử Vi gặp Không/Kiếp: thọ kém, cục tốt bị cắt. Không được nói nhẹ.",
    allGroups=[["Tử Vi"], ["Địa Không", "Địa Kiếp"]], severity="hung")
add("MENH-TV-03", "65/170",
    "Tử Vi bị Kình/Đà kèm Hỏa/Linh: sách nghiêng cửa xuất thế hơn công danh đời.",
    allGroups=[["Tử Vi"], ["Kình Dương", "Đà La"], ["Hỏa Tinh", "Linh Tinh"]], severity="hung")
add("MENH-TV-04", "65/170",
    "Tử–Phá ở Thìn/Tuất: có của nhưng danh dễ hư, tiếng không sạch.",
    branches=["Thìn", "Tuất"], allGroups=[["Tử Vi"], ["Phá Quân"]], severity="hung")
add("MENH-TV-05", "65/170",
    "Tử Vi gặp Tham ở Mão/Dậu: khí cách dễ nghiêng về hầu hạ bất trung.",
    branches=["Mão", "Dậu"], allGroups=[["Tử Vi"], ["Tham Lang"]], severity="hung")
add("MENH-TV-F01", "107/170",
    "Nữ mệnh Tử Vi ở Thân/Mệnh kèm Thiên Phủ và cát: phúc lộc dày, dễ được phong tặng.",
    gender="Nữ", allGroups=[["Tử Vi"], ["Thiên Phủ"]], severity="info")
add("MENH-TV-F02", "107/170",
    "Nữ mệnh Tử–Phá–Tham hội, hoặc thêm Đào Hoa: duyên dễ gian truân, khí dâm/sảo tăng. Nói thẳng theo sách.",
    gender="Nữ", allGroups=[["Tử Vi"], ["Phá Quân", "Tham Lang"]], severity="hung")

# ========== THIÊN CƠ ==========
add("MENH-TC-01", "65/170",
    "Thiên Cơ hội Âm/Lương với Nhật đắc chỗ: từ thường cũng có cửa giàu nhà. Có Khoa–Quyền–Lộc thì chức vị mở cao.",
    allGroups=[["Thiên Cơ"], ["Thái Âm", "Thiên Lương"], ["Thái Dương"]])
add("MENH-TC-02", "65/170",
    "Thiên Cơ gặp Hóa Kỵ ở Tỵ: tài chức dễ trôi, đời nghiêng phiêu bạt/cửa đạo.",
    branches=["Tỵ"], allGroups=[["Thiên Cơ"], ["Hóa Kỵ"]], severity="hung")
add("MENH-TC-F01", "108/170",
    "Nữ mệnh Thiên Cơ có cát nâng: việc giỏi, có khi hơn đấng trượng phu; thêm Quyền–Lộc thì vinh rõ.",
    gender="Nữ", anyStars=["Thiên Cơ"])
add("MENH-TC-F02", "108/170",
    "Nữ mệnh Thiên Cơ đi với Thái Âm: đẹp nhưng dễ lãng–dâm, có của vẫn lệch duyên (thiếp/ca kỹ).",
    gender="Nữ", allGroups=[["Thiên Cơ"], ["Thái Âm"]], severity="hung")

# ========== THÁI DƯƠNG ==========
add("MENH-TD-01", "65-66/170",
    "Thái Dương thủ Mệnh: phúc thọ nền dày. Có Quyền–Lộc và Khôi/Xương/Tả/Hữu thì phú quý lớn.",
    anyStars=["Thái Dương"])
add("MENH-TD-02", "66/170",
    "Thái Dương ở Sửu/Mùi thiếu Khoa–Quyền–Lộc: phúc mỏng; thêm sát dễ bần, sự nghiệp kém.",
    branches=["Sửu", "Mùi"], anyStars=["Thái Dương"], severity="hung")
add("MENH-TD-03", "66/170",
    "Thái Dương hãm gặp Hóa Kỵ: việc tối, trục trặc, có cửa phá sản bất ngờ.",
    requireHam=True, allGroups=[["Thái Dương"], ["Hóa Kỵ"]], severity="hung")
add("MENH-TD-F01", "108-109/170",
    "Nữ mệnh Thái Dương chính chiếu Thân/Mệnh: sắc đẹp, đoan trang; có cát dễ thành mệnh phụ.",
    gender="Nữ", anyStars=["Thái Dương"])
add("MENH-TD-F02", "108-109/170",
    "Nữ mệnh Thái Dương hãm bị sát: phải thận trọng tiến lui. Phản bối: tâm bất nhất, đoản thọ, khắc chồng/con — sách khuyên phận lẽ để giảm sóng gió.",
    gender="Nữ", requireHam=True, anyStars=["Thái Dương"], severity="hung")

# ========== VŨ KHÚC ==========
add("MENH-VK-01", "66/170",
    "Vũ Khúc thủ Mệnh: quyền, chí khí mạnh. Cát nâng thì phúc thọ khá trọn.",
    anyStars=["Vũ Khúc"])
add("MENH-VK-02", "66/170",
    "Vũ Khúc bị sát xung nhiều: giàu cũng dễ lụn. Không kết thành 'ý chí thắng hết'.",
    allGroups=[["Vũ Khúc"], ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"]],
    severity="hung")
add("MENH-VK-F01", "109/170",
    "Nữ mệnh Vũ Khúc: tính khác thường, dễ tranh quyền với chồng nếu khí cường không được chế.",
    gender="Nữ", anyStars=["Vũ Khúc"], severity="hung")

# ========== THIÊN ĐỒNG ==========
add("MENH-TĐ-01", "67/170",
    "Thiên Đồng thủ Mệnh: ôn hòa, phúc lộc, thọ. Miếu/vượng + cát thì thông minh, việc dễ thành.",
    anyStars=["Thiên Đồng"])
add("MENH-TĐ-02", "67/170",
    "Thiên Đồng yếu/hãm bị Hỏa–Đà: rất hung; có Nguyệt/Lương cứu cũng chỉ nên an phận.",
    requireHam=True, allGroups=[["Thiên Đồng"], ["Hỏa Tinh", "Đà La"]], severity="hung")
add("MENH-TĐ-F01", "109-110/170",
    "Nữ mệnh Thiên Đồng: phúc hậu hơn nếu không bị sát phá duyên.",
    gender="Nữ", anyStars=["Thiên Đồng"])

# ========== LIÊM TRINH ==========
add("MENH-LT-01", "67/170",
    "Liêm Trinh thủ Mệnh: khí phi thường, thích đường tranh đột phá mới dễ lên lớn.",
    anyStars=["Liêm Trinh"])
add("MENH-LT-02", "67/170",
    "Liêm hội Tham/Phá/Kình: giàu chập chờn, nay còn mai mất.",
    allGroups=[["Liêm Trinh"], ["Tham Lang", "Phá Quân", "Kình Dương"]], severity="hung")
add("MENH-LT-03", "67/170",
    "Liêm hãm Tỵ/Hợi: dù cát vây vẫn hung; nặng thì thương tật, sát nặng nguy tính mạng.",
    requireHam=True, branches=["Tỵ", "Hợi"], anyStars=["Liêm Trinh"], severity="hung")
add("MENH-LT-F01", "110/170",
    "Nữ mệnh Liêm Trinh thủ Thân/Mệnh: thông minh sắc sảo nhưng duyên dễ sóng gió nếu gặp sát/Tham.",
    gender="Nữ", anyStars=["Liêm Trinh"], severity="hung")

# ========== THIÊN PHỦ ==========
add("MENH-TP-01", "67-68/170",
    "Thiên Phủ có Lộc/Quyền và văn/Tả Hữu: dễ dựa thế quyền quý mà có vị.",
    allGroups=[["Thiên Phủ"], ["Hóa Quyền", "Hóa Lộc", "Lộc Tồn"], ["Văn Xương", "Thiên Khôi", "Tả Phù", "Hữu Bật"]])
add("MENH-TP-02", "68/170",
    "Thiên Phủ bị Hỏa–Linh–Kình–Đà: gian trá, đời lận đận; Không/Kiếp phá thì phúc nghiêng cửa thiền.",
    allGroups=[["Thiên Phủ"], ["Hỏa Tinh", "Linh Tinh", "Kình Dương", "Đà La"]], severity="hung")
add("MENH-TP-F01", "110/170",
    "Nữ mệnh Thiên Phủ: thông minh sắc đẹp; có Tử Vi càng nổi. Phú nôm xem là bậc khó ai bì về phúc sắc nếu không sát phá.",
    gender="Nữ", anyStars=["Thiên Phủ"])

# ========== THÁI ÂM ==========
add("MENH-TA-01", "68/170",
    "Thái Âm đắc Dậu/Tuất/Hợi: sáng, có tiếng; nhập miếu dễ thành khí quyền, thanh tú.",
    branches=["Dậu", "Tuất", "Hợi"], anyStars=["Thái Âm"])
add("MENH-TA-02", "68/170",
    "Thái Âm tại Dần hội Thiên Cơ: khó nên cơ nghiệp lớn; nam dễ ở thế hầu hạ; thêm sát thì bần dai.",
    branches=["Dần"], allGroups=[["Thái Âm"], ["Thiên Cơ"]], severity="hung")
add("MENH-TA-F01", "110-111/170",
    "Nữ mệnh Thái Âm vượng: số sang, dễ quý. Hãm/phản thì duyên và phúc giảm rõ.",
    gender="Nữ", anyStars=["Thái Âm"])

# ========== THAM LANG ==========
add("MENH-TL-01", "68-69/170",
    "Tham ở tứ mộ: tốt. Hội Hỏa dễ oai danh võ/công. Có Tả Hữu dễ phú; thêm Khoa–Quyền–Lộc văn võ đủ.",
    branches=["Thìn", "Tuất", "Sửu", "Mùi"], anyStars=["Tham Lang"])
add("MENH-TL-02", "68/170",
    "Tham + Kình lại bị Đà/Sát: đời khốn cùng.",
    allGroups=[["Tham Lang"], ["Kình Dương"], ["Đà La", "Thất Sát"]], severity="hung")
add("MENH-TL-03", "68/170",
    "Tham–Vũ vướng Liêm/Phá/Không–Kiếp: nghề nào cũng khó ra nghề, đời vất vả.",
    allGroups=[["Tham Lang"], ["Vũ Khúc"], ["Liêm Trinh", "Phá Quân", "Địa Không", "Địa Kiếp"]],
    severity="hung")
add("MENH-TL-F01", "111/170 + 120/170",
    "Nữ mệnh Tham Lang đôn thủ: sách xếp khí dâm mạnh, duyên dễ lệch. Nói thẳng, không né.",
    gender="Nữ", anyStars=["Tham Lang"], severity="hung")

# ========== CỰ MÔN ==========
add("MENH-CM-01", "69/170",
    "Cự ở Tý/Ngọ: dễ vinh. Tam phương Khoa–Quyền–Lộc thì quan lộ rất cao.",
    branches=["Tý", "Ngọ"], anyStars=["Cự Môn"])
add("MENH-CM-02", "69/170",
    "Cự hãm bị hung: miệng tiếng, thương miệng, tính thô.",
    requireHam=True, anyStars=["Cự Môn"], severity="hung")
add("MENH-CM-03", "69/170",
    "Cự gặp Kình và Hỏa/Linh: bất tường, nóng điên đảo; nữ dễ cô độc phòng không.",
    allGroups=[["Cự Môn"], ["Kình Dương"], ["Linh Tinh", "Hỏa Tinh"]], severity="hung")
add("MENH-CM-F01", "120/170",
    "Nữ mệnh Cự (nhất là hội Cơ): dù đắc cũng dễ phá đãng duyên–danh. Sách khuyên nữ tránh Cự thủ Mệnh.",
    gender="Nữ", anyStars=["Cự Môn"], severity="hung")

# ========== THIÊN TƯỚNG ==========
add("MENH-TT-01", "69/170",
    "Thiên Tướng thủ Mệnh: rất đáng mừng — tự chủ, chức vị, giàu sang.",
    anyStars=["Thiên Tướng"])
add("MENH-TT-02", "69/170",
    "Tướng vướng Vũ/Phá và Dương–Đà–Hỏa–Linh: nếu không thợ/thương thì nghiêng cửa tăng ni.",
    allGroups=[["Thiên Tướng"], ["Vũ Khúc", "Phá Quân"], ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"]],
    severity="hung")
add("MENH-TT-F01", "111/170",
    "Nữ mệnh Thiên Tướng: thông minh giỏi, y lộc tài bạch phong; là dấu tốt rõ.",
    gender="Nữ", anyStars=["Thiên Tướng"])

# ========== THIÊN LƯƠNG ==========
add("MENH-TLG-01", "70/170",
    "Thiên Lương thủ Mệnh: nền tốt, ôn hậu. Có Tả Hữu/Xương dễ quan và phú.",
    anyStars=["Thiên Lương"])
add("MENH-TLG-02", "70/170",
    "Lương hội Cơ/Nhật với Xương/Tả Hữu ở Tý–Ngọ–Dần–Thân: quan tư thanh, cửa bậc cao.",
    branches=["Tý", "Ngọ", "Dần", "Thân"],
    allGroups=[["Thiên Lương"], ["Thiên Cơ", "Thái Dương"], ["Văn Xương", "Tả Phù", "Hữu Bật"]])
add("MENH-TLG-03", "70/170",
    "Lương gặp Hỏa ở thế yếu lại Đà/Sát: bệnh, hao, phá nghiệp, dễ làm thuê.",
    allGroups=[["Thiên Lương"], ["Hỏa Tinh"], ["Đà La", "Thất Sát"]], severity="hung")
add("MENH-TLG-04", "70/170",
    "Cơ–Lương Thìn/Tuất: xấu. Phá ở Mão/Dậu cùng hệ xấu; nữ dễ cô độc khắc chồng con.",
    branches=["Thìn", "Tuất"], allGroups=[["Thiên Cơ", "Thiên Lương"]], severity="hung")

# ========== THẤT SÁT ==========
add("MENH-TS-01", "71/170",
    "Thất Sát Dần/Thân/Tý/Ngọ: khí anh hùng. Có Khôi–Việt/Tả–Hữu thì danh lộc mở.",
    branches=["Dần", "Thân", "Tý", "Ngọ"], anyStars=["Thất Sát"])
add("MENH-TS-02", "71/170",
    "Thất Sát hãm: họa nặng; sát quá mạnh không chế có thể nguy đến chết.",
    requireHam=True, anyStars=["Thất Sát"], severity="hung")
add("MENH-TS-03", "71/170",
    "Sát yếu thêm Cự và Dương/Đà: dễ gãy xương/chấn thương; sách nghiêng tu tỉnh giảm nghiệp.",
    allGroups=[["Thất Sát"], ["Cự Môn"], ["Kình Dương", "Đà La"]], severity="hung")
add("MENH-TS-F01", "111-112/170 + 120/170",
    "Nữ mệnh Thất Sát đôn thủ: đáng buồn — lanh lợi nhưng phúc kém vinh; khí trầm, duyên dễ sóng gió.",
    gender="Nữ", anyStars=["Thất Sát"], severity="hung")
add("MENH-TS-F02", "112/170",
    "Nữ mệnh Thất Sát ở Ngọ/Tý: sách vẫn ghi có cửa phúc thọ hơn hãm địa, nhưng không xóa khí sát.",
    gender="Nữ", branches=["Ngọ", "Tý"], anyStars=["Thất Sát"])

# ========== PHÁ QUÂN ==========
add("MENH-PQ-01", "71/170",
    "Phá–Sát–Tham miếu hội Mệnh: khí anh hùng. Quan tới tướng; dân giàu ruộng vườn.",
    allGroups=[["Phá Quân"], ["Thất Sát"], ["Tham Lang"]])
add("MENH-PQ-02", "71/170",
    "Phá Tý/Ngọ có Văn Xương và Tả Hữu: khảng khái, của dày, cửa công thần.",
    branches=["Tý", "Ngọ"], allGroups=[["Phá Quân"], ["Văn Xương"], ["Tả Phù", "Hữu Bật"]])
add("MENH-PQ-03", "71/170",
    "Phá hãm: bỏ tổ nghiệp, tha hương cầu thực. Độc thủ kém; có Khoa–Quyền–Lộc mới đỡ.",
    requireHam=True, anyStars=["Phá Quân"], severity="hung")
add("MENH-PQ-04", "71/170",
    "Phá bị Dương–Đà–Hỏa–Linh: thương tật/yểu; nghiêng đường tu hơn tranh đời.",
    allGroups=[["Phá Quân"], ["Kình Dương", "Đà La"], ["Hỏa Tinh", "Linh Tinh"]], severity="hung")

# ========== VĂN / TẢ HỮU / LỘC ==========
add("MENH-VX-01", "72/170",
    "Văn Xương vượng thủ Mệnh: chí lớn, học cao, đường tiến mở.",
    anyStars=["Văn Xương"])
add("MENH-VX-02", "72/170",
    "Văn Xương gặp Hóa Kỵ (nhất năm xung): thương tật hoặc yểu — phải nói thẳng.",
    allGroups=[["Văn Xương"], ["Hóa Kỵ"]], severity="hung")
add("MENH-VX-F01", "112/170",
    "Nữ mệnh Văn Xương: thông minh, phúc sắc dễ mở nếu không sát phá nặng.",
    gender="Nữ", anyStars=["Văn Xương"])
add("MENH-VKH-01", "72/170",
    "Văn Khúc thủ Mệnh: tướng đường đường, chí ngang; thường dân cũng phúc hậu.",
    anyStars=["Văn Khúc"])
add("MENH-VKH-02", "72/170",
    "Văn Khúc gặp Kỵ/Hỏa: miệng giỏi nhưng tam phương ác sát thì chiêu họa.",
    allGroups=[["Văn Khúc"], ["Hóa Kỵ", "Hỏa Tinh"]], severity="hung")
add("MENH-VKH-F01", "112/170",
    "Nữ mệnh Văn Khúc: đẹp, thông minh, dễ hưởng phúc nếu không bị sát phá duyên.",
    gender="Nữ", anyStars=["Văn Khúc"])
add("MENH-TPF-01", "72-73/170",
    "Tả Phù: đôn hậu, hiểu rộng. Hội Tử/Phủ/Lộc–Quyền/Tham–Vũ thì văn võ có cửa hiển.",
    anyStars=["Tả Phù"])
add("MENH-TPF-02", "73/170",
    "Tả Phù bị Liêm/Phá/Cự: tàn tật/yểu. Dương–Đà–Hỏa–Linh nhiều thì tiền chức không bền.",
    allGroups=[["Tả Phù"], ["Liêm Trinh", "Phá Quân", "Cự Môn"]], severity="hung")
add("MENH-HB-01", "73/170",
    "Hữu Bật: mưu, thông minh, bệ vệ. Không bị Hỏa/Kỵ/Dương–Đà phá thì tiền danh dễ tới.",
    anyStars=["Hữu Bật"])
add("MENH-HB-02", "73/170",
    "Hữu Bật bị nhiều sát Dương–Đà–Không–Kiếp: mang tật mới mong tránh họa lớn.",
    allGroups=[["Hữu Bật"], ["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp"]], severity="hung")
add("MENH-TH-F01", "112-113/170",
    "Nữ mệnh Tả/Hữu: hiền lương, quán xuyến. Có Tử/Phủ/Khôi–Tướng nâng thì phúc càng rõ.",
    gender="Nữ", anyStars=["Tả Phù", "Hữu Bật"])
add("MENH-LTN-01", "47+73/170",
    "Lộc Tồn thủ Mệnh: quyết đoán, việc dễ thành, nhà cửa sung. Không có hãm địa cố định như sao khác.",
    anyStars=["Lộc Tồn"])
add("MENH-LTN-02", "47/170",
    "Song Lộc (Lộc Tồn + Hóa Lộc) thủ Mệnh: suốt đời giàu sang, quyền lực dễ nắm — kể cả nữ.",
    allGroups=[["Lộc Tồn"], ["Hóa Lộc"]])
add("MENH-LTN-03", "73/170",
    "Lộc Tồn kỵ Thiên Cơ với Không/Kiếp, sợ Dương–Đà vây: nghiêng cửa chùa hơn tranh danh.",
    allGroups=[["Lộc Tồn"], ["Thiên Cơ"], ["Địa Không", "Địa Kiếp"]], severity="hung")
add("MENH-LTN-F01", "113/170",
    "Nữ mệnh Lộc Tồn hội Tử/Phủ/Đồng: phúc lộc và chỗ đứng tốt rõ.",
    gender="Nữ", allGroups=[["Lộc Tồn"], ["Tử Vi", "Thiên Phủ", "Thiên Đồng"]])

# ========== HÓA LỘC / MÃ / KHÔI VIỆT / THÁI TUẾ ==========
add("MENH-HL-01", "48/170",
    "Hóa Lộc thủ Mệnh/Thân: thần phúc đức. Gặp Khoa–Quyền dễ tới bậc lớn. Không sợ Đà–Hỏa–Kỵ xung như nhiều sao khác.",
    anyStars=["Hóa Lộc"])
add("MENH-HL-F01", "48+120/170",
    "Nữ mệnh Hóa Lộc: dấu đại cát; có cát tấu hợp dễ thành mệnh phụ. Sách xếp Hóa Lộc rất vinh cho nữ.",
    gender="Nữ", anyStars=["Hóa Lộc"])
add("MENH-TM-01", "47-48/170",
    "Thiên Mã vào Thân/Mệnh là dịch mã: cần Lộc/Tử/Phủ/Xương Khúc mới tốt. Lộc–Mã giao trì là cách hay; Mã gặp Không thì suốt đời bôn ba.",
    anyStars=["Thiên Mã"])
add("MENH-TM-02", "48/170",
    "Thiên Mã gặp Không/Vong: chạy ngược xuôi cả đời.",
    allGroups=[["Thiên Mã"], ["Địa Không", "Địa Kiếp"]], severity="hung")
add("MENH-KV-01", "73/170",
    "Khôi/Việt ở Mệnh–Thân: tốt cho cả nam nữ. Hạn gặp Văn Xương: người thường cũng đủ lương; người có vị dễ thăng.",
    anyStars=["Thiên Khôi", "Thiên Việt"])
add("MENH-TTUE-01", "76/170",
    "Thái Tuế vào Mệnh mang khí hung tai. Nếu thiếu cát cứu, chức vị/hạn dễ phù trầm ầm ĩ.",
    anyStars=["Thái Tuế"], severity="hung")

# ========== SÁT / HÓA ==========
add("MENH-KD-01", "74/170",
    "Kình ở tứ mộ: cứng nhưng thọ hơn; có Tử/Phủ dễ đầy của. Nhà võ gặp Kình trước Lộc thường thêm quyền.",
    branches=["Thìn", "Tuất", "Sửu", "Mùi"], anyStars=["Kình Dương"])
add("MENH-KD-02", "74/170",
    "Kình đơn độc nhân/hãm bị Đà–Hỏa và Không–Kiếp: rất hung, có cửa chết đường.",
    allGroups=[["Kình Dương"], ["Đà La", "Hỏa Tinh"], ["Địa Không", "Địa Kiếp"]], severity="hung")
add("MENH-KD-F01", "51/170",
    "Nữ mệnh Kình nhập: dễ hạ cách nếu không cát cứu; thêm Kỵ/Không–Kiếp dễ tàn tật.",
    gender="Nữ", anyStars=["Kình Dương"], severity="hung")
add("MENH-DL-01", "74/170",
    "Đà ở tứ mộ đỡ hơn; có Tử/Phủ thì tiền danh còn đường.",
    branches=["Thìn", "Tuất", "Sửu", "Mùi"], anyStars=["Đà La"])
add("MENH-DL-02", "74/170",
    "Đà hãm: thị phi miệng tiếng, tiền mất người xa, việc chẳng toại.",
    requireHam=True, anyStars=["Đà La"], severity="hung")
add("MENH-DL-F01", "113/170",
    "Nữ mệnh Đà La: hạ cách. Dù có cát cũng dễ nghiêng khí dâm; y lộc không bền đẹp.",
    gender="Nữ", anyStars=["Đà La"], severity="hung")
add("MENH-HLN-01", "74/170",
    "Hỏa/Linh miếu cần Tham hoặc Tử/Phủ hội mới thành uy.",
    allGroups=[["Hỏa Tinh", "Linh Tinh"], ["Tham Lang", "Tử Vi", "Thiên Phủ"]])
add("MENH-HLN-F01", "120/170",
    "Nữ mệnh kỵ Dương–Đà–Hỏa–Linh–Không–Kiếp thủ/xung Mệnh: sách liệt vào nhóm không nên gặp.",
    gender="Nữ",
    anyStars=["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"],
    severity="hung")
add("MENH-KK-01", "74-75/170",
    "Không thủ Mệnh: nghiêng số xuất gia. Có Xương/Tướng và nhiều cát mới nói phúc ấm tổ; không thì đừng tô 'tâm linh cao'.",
    anyStars=["Địa Không"], severity="hung")
add("MENH-DK-01", "75/170",
    "Kiếp vào Mệnh: tật sớm, đời cực. Gặp Dương–Đà càng tàn khổ.",
    anyStars=["Địa Kiếp"], severity="hung")
add("MENH-HQ-01", "48+75/170",
    "Hóa Quyền cần cát nâng mới hiên ngang. Hội Khoa–Lộc: xuất tướng nhập tướng. Hội Cự/Vũ dễ nghiêng biên quyền.",
    anyStars=["Hóa Quyền"])
add("MENH-HQ-F01", "48/170",
    "Nữ mệnh Hóa Quyền: trong ngoài cân, có cửa mệnh phụ nếu không sát phá nặng.",
    gender="Nữ", anyStars=["Hóa Quyền"])
add("MENH-HKH-01", "48+76/170",
    "Hóa Khoa thủ Mệnh: khí văn, cửa khoa bảng/hiển đạt. Hội Xương/Khôi Việt càng sáng. Gặp ác sát vẫn thuộc loại văn vượt chúng.",
    anyStars=["Hóa Khoa"])
add("MENH-HKH-F01", "48+119/170",
    "Nữ mệnh Hóa Khoa: luôn tốt — đức độ, thanh cao; không sợ ác tinh như nhiều sao khác.",
    gender="Nữ", anyStars=["Hóa Khoa"])
add("MENH-HKY-01", "49+76/170",
    "Hóa Kỵ không nên gặp. Có cát cứu vẫn giàu trong lo. Đại/tiểu hạn gặp Kỵ dễ lận đận dài. Tham/Phá hãm dù Kỵ đắc cũng bất lợi.",
    anyStars=["Hóa Kỵ"], severity="hung")
add("MENH-HKY-F01", "119/170",
    "Nữ mệnh Hóa Kỵ: khí bất thường, duyên và lòng người dễ lệch; thêm sát thì đời không yên.",
    gender="Nữ", anyStars=["Hóa Kỵ"], severity="hung")

# ========== PHÚ NÔM THÂN MỆNH (chọn then) ==========
add("MENH-PHU-01", "76/170",
    "Phú nôm: Hồng Loan/Bát Tọa sáng ở Thân–Mệnh — cửa công danh sớm. Phủ gặp Không thì tài suy, khó giữ của truyền đời.",
    anyStars=["Hồng Loan", "Bát Tọa", "Thiên Phủ", "Địa Không"], severity="ref")

# ========== QNB — CA QUYẾT THEO CHI (viết lại) ==========
QNB_HOP = {
  "Tý": "Mệnh Tý: QNB ưa Tham/Sát/Thái Âm và Cơ–Lương–Tướng chiếu phúc. Người Canh/Tân/Ất/Quý dễ đẹp cục phú quý.",
  "Sửu": "Mệnh Sửu: Nhật–Nguyệt triều là then. Người Bính (và hệ Tuất) dễ phúc lộc; chính tọa bình thường thì luận trung cục, đối chiếu mới ra phú.",
  "Dần": "Mệnh Dần: Cự–Nhật tốt; Sát–Lương trăm sự thông. Thân/Tỵ/Canh dễ cát; nam quan nữ phong.",
  "Mão": "Mệnh Mão: Cơ–Cự–Vũ hội tốt. Tân/Ất dễ phúc; nam lộc kho, nữ hưởng phong.",
  "Thìn": "Mệnh Thìn (và Mùi trong câu): Cơ–Lương tọa, Phủ ở Tuất là cực phong — phú quý lâu.",
  "Tỵ": "Mệnh Tỵ (và Mùi): Cơ–Tướng lâm, Tử–Phủ triều thì phúc sâu. Mậu/Tân/Nhâm/Bính dễ quý, đời thuận ít tai.",
  "Ngọ": "Mệnh Ngọ: Tử–Phủ–Nhật; Đồng/Cơ/Lương/Phá/Sát ưa hội. Giáp/Đinh/Kỷ/Quý dễ phúc lộc dày.",
  "Mùi": "Mệnh Mùi: Tử–Vũ–Liêm–Đồng; Nhật–Nguyệt–Cự ưa hội. Nữ phúc thọ; nam có cửa tam công.",
  "Thân": "Mệnh Thân: Tử–Trinh–Lương–Đồng; Vũ–Cự ưa hội. Giáp/Canh/Quý dễ đắc chí phú quý.",
  "Dậu": "Mệnh Dậu: rất ưa Thái Âm; Cự–Nhật nên ở xung. Tân/Ất dễ quý cách, phúc lộc dài.",
  "Tuất": "Mệnh Tuất Tử Vi xung Thìn: phú mà dễ bất quý, danh hư. Canh + cát mới nhiều quyền lộc — nghiêng thương mại hơn quan.",
  "Hợi": "Mệnh Hợi rất ưa Thái Âm: phúc lộc mở, nam nữ đều xứng, phú quý bền.",
}
QNB_PHA = {
  "Tý": "Mệnh Tý/Ngọ gặp Thiên Cơ lạc hãm (và Sửu Cự–Linh): dù hóa cát vẫn khó an bình — phú quý mà bất ninh.",
  "Sửu": "Mệnh Sửu Cự–Linh lạc hãm: cùng hệ bất ninh dù hóa cát.",
  "Dần": "Mệnh Dần Cơ–Xương–Khúc–Nguyệt hội: dù cát cũng chẳng phong; nam dễ tôi mọi, nữ xướng tỳ; không yểu thì bần.",
  "Mão": "Mệnh Mão Âm gặp Kình: hóa cát cũng không toàn; thêm sát thì đầu hung.",
  "Thìn": "Mệnh Thìn Cự–Tử–Đồng: hóa cát chưa toàn; thêm sát thì hung đầu.",
  "Tỵ": "Mệnh Tỵ Vũ–Nguyệt–Lương–Cự và Tham–Liêm đến: dù cát chiếu tam phương cũng bất quý, hạ tiện bần.",
  "Ngọ": "Mệnh Ngọ Tham–Cự–Nguyệt–Xương kỵ Dương/Nhận tam hợp: hóa cát đường quan cũng chợt thành chợt bại, già dễ cùng.",
  "Mùi": "Mệnh Mùi Cự–Nhật: dễ khắc thương, bôn ba quan sự; hoặc nghiêng tiện nhân/xuất thế.",
  "Thân": "Mệnh Thân Cơ–Cự là phá cách: nam lãng, nữ bần. Thân/Dậu thấy Tham thì chẳng hiển.",
  "Dậu": "Mệnh Thân–Dậu thấy Tham: nam nữ đều khó hiển vinh.",
  "Tuất": "Mệnh Tuất Tử–Phá hội; Đồng–Nhật cũng hung: cô hàn/yểu hoặc cần khổ mới khỏi bần.",
  "Hợi": "Mệnh Hợi Tham–Hỏa–Lương–Đồng: phiêu lãng; phú quý dễ yểu, không thì lệ bộc/bần.",
}

for chi, text in QNB_HOP.items():
  add(f"MENH-QNB-HOP-{chi}", "262-266/463", text, severity="ref", branches=[chi], source="QNB")

for chi, text in QNB_PHA.items():
  add(f"MENH-QNB-PHA-{chi}", "266-269/463", text, severity="ref", branches=[chi], source="QNB")

# QNB phá cách — kích hoạt hung khi đủ sao then trong câu
add("MENH-QNB-PHA-ACT-TY", "266/463",
    "Mệnh Tý/Ngọ có Thiên Cơ hãm: dù hóa cát vẫn bất ninh — phú quý khó an.",
    branches=["Tý", "Ngọ"], requireHam=True, anyStars=["Thiên Cơ"], severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-SUU", "266/463",
    "Mệnh Sửu có Cự kèm Linh hãm: cùng hệ bất ninh.",
    branches=["Sửu"], allGroups=[["Cự Môn"], ["Linh Tinh"]], severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-DAN", "266-267/463",
    "Mệnh Dần có Cơ hội Xương/Khúc/Nguyệt: dù cát cũng chẳng phong; dễ tôi mọi/xướng tỳ, không yểu thì bần.",
    branches=["Dần"], allGroups=[["Thiên Cơ"], ["Văn Xương", "Văn Khúc", "Thái Âm"]], severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-MAO", "267/463",
    "Mệnh Mão Thái Âm gặp Kình: hóa cát cũng không toàn; thêm sát thì hung đầu.",
    branches=["Mão"], allGroups=[["Thái Âm"], ["Kình Dương"]], severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-THIN", "267/463",
    "Mệnh Thìn có Cự với Tử/Đồng: hóa cát chưa toàn; thêm sát thì hung.",
    branches=["Thìn"], allGroups=[["Cự Môn"], ["Tử Vi", "Thiên Đồng"]], severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-TY2", "267/463",
    "Mệnh Tỵ có Vũ/Nguyệt/Lương/Cự và Tham–Liêm: dù cát tam phương cũng bất quý, hạ tiện.",
    branches=["Tỵ"],
    allGroups=[["Vũ Khúc", "Thái Âm", "Thiên Lương", "Cự Môn"], ["Tham Lang", "Liêm Trinh"]],
    severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-NGO", "268/463",
    "Mệnh Ngọ Tham–Cự–Nguyệt–Xương kỵ Kình tam hợp: quan lộ chợt thành chợt bại, già dễ cùng.",
    branches=["Ngọ"],
    allGroups=[["Tham Lang", "Cự Môn", "Thái Âm", "Văn Xương"], ["Kình Dương"]],
    severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-MUI", "268/463",
    "Mệnh Mùi có Cự–Nhật: khắc thương, bôn ba quan sự; nghiêng tiện nhân hoặc xuất thế.",
    branches=["Mùi"], allGroups=[["Cự Môn"], ["Thái Dương"]], severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-THAN", "268/463",
    "Mệnh Thân Cơ–Cự: phá cách — nam lãng nữ bần. Có Tham càng chẳng hiển.",
    branches=["Thân"], allGroups=[["Thiên Cơ"], ["Cự Môn"]], severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-DAU", "268/463",
    "Mệnh Dậu/Thân thấy Tham: nam nữ khó hiển vinh.",
    branches=["Dậu", "Thân"], anyStars=["Tham Lang"], severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-TUAT", "269/463",
    "Mệnh Tuất Tử–Phá; Đồng/Nhật cũng hung: cô hàn/yểu hoặc cần khổ mới khỏi bần.",
    branches=["Tuất"], allGroups=[["Tử Vi"], ["Phá Quân"]], severity="hung", source="QNB")
add("MENH-QNB-PHA-ACT-HOI", "269/463",
    "Mệnh Hợi Tham–Hỏa–Lương–Đồng: phiêu lãng; phú quý dễ yểu, không thì lệ bộc/bần.",
    branches=["Hợi"],
    allGroups=[["Tham Lang"], ["Hỏa Tinh"], ["Thiên Lương", "Thiên Đồng"]],
    severity="hung", source="QNB")

# QNB thất hãm then (áp Mệnh)
add("MENH-QNB-01", "273/463",
    "Mão/Dậu gặp Kình (Dương Nhận): QNB xếp bất hỉ — hung then rõ.",
    branches=["Mão", "Dậu"], anyStars=["Kình Dương"], severity="hung", source="QNB")
add("MENH-QNB-02", "273/463",
    "Thìn/Tuất có đủ Tử và Phá: QNB xếp triều La Võng — bất lợi.",
    branches=["Thìn", "Tuất"], allGroups=[["Tử Vi"], ["Phá Quân"]], severity="hung", source="QNB")
add("MENH-QNB-03", "273/463",
    "Ngọ có Âm và Cự: QNB nói bất kham xưng.",
    branches=["Ngọ"], allGroups=[["Thái Âm"], ["Cự Môn"]], severity="hung", source="QNB")
add("MENH-QNB-04", "273/463",
    "Dậu có Cơ và Cự: Nhật vô tinh — hạ cách/thất hãm.",
    branches=["Dậu"], allGroups=[["Thiên Cơ"], ["Cự Môn"]], severity="hung", source="QNB")
add("MENH-QNB-05", "273/463",
    "Tỵ/Hợi có Tham và Sát: cư hãm địa.",
    branches=["Tỵ", "Hợi"], allGroups=[["Tham Lang"], ["Thất Sát"]], severity="hung", source="QNB")
add("MENH-QNB-06", "273/463",
    "Phá Quân Mão/Dậu: bất vi thanh.",
    branches=["Mão", "Dậu"], anyStars=["Phá Quân"], severity="hung", source="QNB")
add("MENH-QNB-07", "274/463",
    "Mệnh nhược/hãm gặp Kỵ: yểu hoặc hạ tiện — lục súc chi mệnh bất khả bình.",
    requireHam=True, anyStars=["Hóa Kỵ"], severity="hung", source="QNB")
add("MENH-QNB-08", "274/463",
    "Không + Kiếp + Kình + (Hỏa hoặc Linh) trên Mệnh yếu: cùng hệ yểu/hạ tiện.",
    requireHam=True,
    allGroups=[["Địa Không"], ["Địa Kiếp"], ["Kình Dương"], ["Hỏa Tinh", "Linh Tinh"]],
    severity="hung", source="QNB")
add("MENH-QNB-09", "279/463",
    "Phá Quân thủ Mệnh lại hãm: định bần tiện — nhất sinh cô bần.",
    requireHam=True, anyStars=["Phá Quân"], severity="hung", source="QNB")
add("MENH-QNB-10", "279/463",
    "Lộc Tồn/Hóa Lộc tọa Mệnh nhưng gặp Không và Kiếp: lưỡng trùng hoa cái — lộc bị hại kép.",
    allGroups=[["Lộc Tồn", "Hóa Lộc"], ["Địa Không"], ["Địa Kiếp"]], severity="hung", source="QNB")
add("MENH-QNB-11", "273/463",
    "Mão–Thìn–Tỵ–Ngọ gặp Thái Âm: QNB không ưa. Tuất–Hợi gặp Thái Dương cũng bất dung.",
    branches=["Mão", "Thìn", "Tỵ", "Ngọ"], anyStars=["Thái Âm"], severity="hung", source="QNB")
add("MENH-QNB-12", "273/463",
    "Tuất/Hợi gặp Thái Dương: QNB xếp bất dung.",
    branches=["Tuất", "Hợi"], anyStars=["Thái Dương"], severity="hung", source="QNB")
add("MENH-QNB-13", "273/463",
    "Thân hội Vũ: QNB xếp hạ cách.",
    branches=["Thân"], anyStars=["Vũ Khúc"], severity="hung", source="QNB")
add("MENH-QNB-14", "273/463",
    "Tham hóa Lộc cư tứ mộ: dù gặp cát cũng chỉ trung bình — không được phóng đại thành đại cục.",
    branches=["Thìn", "Tuất", "Sửu", "Mùi"], allGroups=[["Tham Lang"], ["Hóa Lộc"]], severity="info", source="QNB")

# QNB định cục (chỉ cục gắn Mệnh — viết lại)
add("MENH-QNB-CUC-01", "275/463",
    "Kim xán quang huy: Thái Dương đơn thủ, Mệnh tại Ngọ — quý cách theo QNB.",
    branches=["Ngọ"], anyStars=["Thái Dương"], severity="info", source="QNB")
add("MENH-QNB-CUC-02", "275/463",
    "Nguyệt lạc Hợi: Thái Âm thủ Mệnh tại Hợi — quý cách (Nguyệt lãng thiên môn).",
    branches=["Hợi"], anyStars=["Thái Âm"], severity="info", source="QNB")
add("MENH-QNB-CUC-03", "275/463",
    "Nhật xuất Phù Tang: Thái Dương tại Mão thủ Mệnh — quý cách.",
    branches=["Mão"], anyStars=["Thái Dương"], severity="info", source="QNB")
add("MENH-QNB-CUC-04", "276/463",
    "Quân thần khánh hội: Tử Vi với Tả/Hữu cùng thủ Mệnh — quý; thêm Vũ/Tướng/Âm càng đẹp.",
    allGroups=[["Tử Vi"], ["Tả Phù", "Hữu Bật"]], severity="info", source="QNB")
add("MENH-QNB-CUC-05", "276/463",
    "Tọa quý hướng quý: Khôi Việt tại Mệnh cùng tọa/củng — quý cách.",
    allGroups=[["Thiên Khôi"], ["Thiên Việt"]], severity="info", source="QNB")
add("MENH-QNB-CUC-06", "277/463",
    "Vũ Khúc thủ viên: Vũ Khúc thủ Mệnh tại Mão mới đúng cách này; chỗ khác không tính.",
    branches=["Mão"], anyStars=["Vũ Khúc"], severity="info", source="QNB")
add("MENH-QNB-CUC-07", "278/463",
    "Quyền Lộc sinh phùng: Hóa Quyền + Hóa Lộc thủ Mệnh miếu/vượng — quý; hãm thì không.",
    allGroups=[["Hóa Quyền"], ["Hóa Lộc"]], severity="info", source="QNB")
add("MENH-QNB-CUC-08", "278/463",
    "Dương Nhận nhập miếu: Kình ở Thìn/Tuất/Sửu/Mùi thủ Mệnh có cát — cách này mới thành.",
    branches=["Thìn", "Tuất", "Sửu", "Mùi"], anyStars=["Kình Dương"], severity="info", source="QNB")
add("MENH-QNB-CUC-09", "278/463",
    "Kim dư phù giá: Tử Vi thủ Mệnh, Nhật–Nguyệt giáp trước sau — phù giá xe vàng.",
    allGroups=[["Tử Vi"], ["Thái Dương"], ["Thái Âm"]], severity="info", source="QNB")
add("MENH-QNB-CUC-10", "279/463",
    "Sinh bất phùng thời: Mệnh tọa Không/Vong gặp Liêm — bần tiện cục.",
    allGroups=[["Liêm Trinh"], ["Địa Không", "Địa Kiếp"]], severity="hung", source="QNB")
add("MENH-QNB-CUC-11", "279/463",
    "Tài dữ Tù cừu: Vũ Khúc và Liêm cùng thủ Thân/Mệnh — thù địch, không êm.",
    allGroups=[["Vũ Khúc"], ["Liêm Trinh"]], severity="hung", source="QNB")
add("MENH-QNB-CUC-12", "279/463",
    "Quân tử tại dã: tứ sát thủ Thân/Mệnh lại hãm — phải ở chốn quê mùa/thấp.",
    requireHam=True,
    allGroups=[["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"]],
    severity="hung", source="QNB")

# ===== BỔ SUNG NỮ MỆNH CÒN THIẾU (VTL) =====
add("MENH-PQ-F01", "112/170",
    "Nữ mệnh Phá ở Tý/Ngọ (nhập miếu): tính mạnh, vẫn có cửa phúc thọ hơn chỗ khác.",
    gender="Nữ", branches=["Tý", "Ngọ"], anyStars=["Phá Quân"])
add("MENH-PQ-F02", "112+120/170",
    "Nữ mệnh Phá đôn thủ: tính cô độc khó rõ ràng; sách bảo bất nghi phùng nếu không đúng miếu.",
    gender="Nữ", anyStars=["Phá Quân"], severity="hung")
add("MENH-TLG-F01", "111/170",
    "Nữ mệnh Thiên Lương thủ: phúc dày nếu không dính Cơ–Lương Thìn/Tuất hay Phá Mão/Dậu.",
    gender="Nữ", anyStars=["Thiên Lương"])
add("MENH-TLG-F02", "111+120/170",
    "Nữ: Cơ–Lương Thìn/Tuất xấu; Âm hãm gặp Lương dễ dâm–bần. Nói thẳng theo sách.",
    gender="Nữ", branches=["Thìn", "Tuất"], allGroups=[["Thiên Cơ", "Thiên Lương"]], severity="hung")
add("MENH-TĐ-F02", "109-110/170",
    "Nữ mệnh Thiên Đồng: thông minh linh lợi; nếu khí lệch sách cũng ghi cửa dâm/sảo — phải xem sát kèm.",
    gender="Nữ", anyStars=["Thiên Đồng"], severity="info")
add("MENH-VK-F02", "109+120/170",
    "Nữ mệnh Vũ Khúc: quả tú/cô độc; gặp Quyền dễ tranh quyền chồng. Không tô thành 'mạnh mẽ đáng khen' nếu sách đang cảnh báo.",
    gender="Nữ", anyStars=["Vũ Khúc"], severity="hung")
add("MENH-LT-F02", "110/170",
    "Nữ Liêm gặp Tham/Phá/Vũ thêm Đà–Hỏa: cực tiện dụng / duyên thấp — hung rõ.",
    gender="Nữ",
    allGroups=[["Liêm Trinh"], ["Tham Lang", "Phá Quân", "Vũ Khúc"], ["Đà La", "Hỏa Tinh"]],
    severity="hung")
add("MENH-TT-F02", "111/170",
    "Nữ Tướng hội Sát/Phá và Dương–Đà–Hỏa–Linh: sát chồng — phải luận nặng.",
    gender="Nữ",
    allGroups=[["Thiên Tướng"], ["Thất Sát", "Phá Quân"], ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"]],
    severity="hung")
add("MENH-VX-F02", "112/170",
    "Nữ Văn Xương gặp Liêm/Phá hãm thêm Kình/Hỏa/Kỵ: duyên và thân dễ tổn.",
    gender="Nữ",
    allGroups=[["Văn Xương"], ["Liêm Trinh", "Phá Quân"], ["Kình Dương", "Hỏa Tinh", "Hóa Kỵ"]],
    severity="hung")
add("MENH-TH-F02", "112-113/170",
    "Nữ Tả/Hữu gặp Hỏa–Đà, Sát/Phá: yểu, lấy chồng không ổn vị.",
    gender="Nữ",
    allGroups=[["Tả Phù", "Hữu Bật"], ["Hỏa Tinh", "Đà La", "Thất Sát", "Phá Quân"]],
    severity="hung")
add("MENH-LTN-F02", "113/170",
    "Nữ Lộc ở thế xấu bị Không–Kiếp–Linh–Hỏa không có cát cứu: vợ/chồng và nhà cửa nghiêng tai.",
    gender="Nữ",
    allGroups=[["Lộc Tồn"], ["Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh"]],
    severity="hung")
add("MENH-KD-F02", "113/170",
    "Nữ Kình gặp Hỏa/Cơ/Cự/Kỵ: thường dung / duyên tạp — hạ cách dễ thành.",
    gender="Nữ",
    allGroups=[["Kình Dương"], ["Hỏa Tinh", "Thiên Cơ", "Cự Môn", "Hóa Kỵ"]],
    severity="hung")
add("MENH-HLN-F02", "114/170",
    "Nữ Hỏa–Linh cần Tham đắc địa/tam hợp mới đỡ. Đôn thủ bị ác sát: gái non yểu. Hai sao này nhập mệnh nữ rất khó đương.",
    gender="Nữ", anyStars=["Hỏa Tinh", "Linh Tinh"], severity="hung")
add("MENH-HQ-F02", "114/170",
    "Nữ Hóa Quyền: ưa đoạt quyền chồng — nói thẳng, không né.",
    gender="Nữ", anyStars=["Hóa Quyền"], severity="hung")
add("MENH-CM-F02", "110/170",
    "Nữ Cự đắc cách vẫn có cửa quý, nhưng hội Cơ dễ phá đãng; sách vẫn cảnh báo Cự với nữ.",
    gender="Nữ", anyStars=["Cự Môn"], severity="info")
add("MENH-NU-BASE", "107+120/170",
    "Nữ mệnh quý nhu thuận; cương động thường vất vả. Thứ tự xem khác nam: sau Thân/Mệnh đến Phúc, rồi Phu. Kỵ Dương–Đà–Hỏa–Linh–Không–Kiếp–Cự thủ/xung.",
    gender="Nữ", severity="ref")

# Phú nôm then thêm
add("MENH-PHU-02", "76/170",
    "Phú nôm Thân–Mệnh: có Hồng Loan/Bát Tọa sáng — công danh sớm. Thiếu cát mà Phủ dính Không — tài suy, khó để của.",
    anyStars=["Hồng Loan", "Bát Tọa"], severity="info")
add("MENH-PHU-03", "120/170",
    "Nữ: Phủ–Tướng triều thì chồng hiền con quý; Nhật thủ nữ sớm gặp chồng hay nếu không hãm. Khôi/Tả–Hữu/Tướng là phúc thọ then.",
    gender="Nữ",
    anyStars=["Thiên Phủ", "Thiên Tướng", "Thái Dương", "Thiên Khôi", "Tả Phù", "Hữu Bật"],
    severity="info")

# ========== TUẦN / TRIỆT (KHÔNG VONG) ==========
# QNB gọi rõ Tuần Trung Không Vong + Triệt/Tiệt Lộ Không Vong (an theo can/tuần năm).
# VTL: Thiên Không còn tên Không Vong; nữ mệnh có chỗ Tuần Triệt hóa đoan trinh.
add("MENH-VOID-01", "170/463 + 293/463",
    "Mệnh đóng chỗ Tuần hoặc Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm và cát cứu lúc này thành then, không luận như cung thường.",
    anyVoidOnMenh=True, severity="hung", source="QNB")
add("MENH-VOID-02", "174/463",
    "Thân/Mệnh tọa Không Vong: sách bảo luận thăng trầm theo then yếu (cát tụ hay sát phá), không kết cứng một chiều.",
    anyVoidOnMenh=True, severity="ref", source="QNB")
add("MENH-VOID-03", "201/463",
    "Mệnh và khí cách Không Vong mà thiếu cát tụ: công danh dễ lận đận; thêm sát thì khó thành tựu.",
    anyVoidOnMenh=True, severity="hung", source="QNB")
add("MENH-VOID-04", "164/463 + 279/463",
    "Thiên Mã thủ/hội Mệnh mà Mệnh đang Tuần/Triệt (Không Vong): vong mã — suốt đời bôn ba; Lộc xung hội cũng khó cứu hết.",
    anyVoidOnMenh=True, anyStars=["Thiên Mã"], severity="hung", source="QNB")
add("MENH-VOID-05", "273/463 + 5/463",
    "Cơ hoặc Lương thủ Mệnh mà cung đang Không Vong (Tuần/Triệt): sách nghiêng cửa tăng đạo / xuất thế hơn tranh danh đời.",
    anyVoidOnMenh=True, anyStars=["Thiên Cơ", "Thiên Lương"], severity="hung", source="QNB")
add("MENH-VOID-06", "278/463",
    "Mệnh tọa Không Vong gặp Liêm Trinh: cục sinh bất phùng thời — bần tiện, không tô nhẹ.",
    anyVoidOnMenh=True, anyStars=["Liêm Trinh"], severity="hung", source="QNB")
add("MENH-VOID-07", "279/463",
    "Lộc Tồn/Hóa Lộc trên Mệnh đang Tuần/Triệt lại gặp Không–Kiếp: lưỡng trùng hại lộc — của cải dễ mất gốc.",
    anyVoidOnMenh=True,
    allGroups=[["Lộc Tồn", "Hóa Lộc"], ["Địa Không", "Địa Kiếp"]],
    severity="hung", source="QNB")
add("MENH-VOID-08", "197/463 + 105/170",
    "Nữ mệnh gặp khí dâm/hoa mà có Tuần Triệt án ngữ: sách có đường hóa đoan trinh — void cắt lực hoa hơn là thêm họa.",
    gender="Nữ", anyVoidOnMenh=True,
    anyStars=["Đào Hoa", "Hồng Loan", "Thiên Hỷ", "Tham Lang"],
    severity="info", source="VTL+QNB")
add("MENH-VOID-TUAN", "293/463",
    "Mệnh đúng cung Tuần Trung Không Vong: tuần không án ngữ riêng — ưu tiên xét cát có còn lực hay không trước khi kết phúc.",
    tuanOnMenh=True, severity="ref", source="QNB")
add("MENH-VOID-TRIET", "293/463",
    "Mệnh đúng cung Triệt Lộ Không Vong: triệt lộ cắt ngang — đường công danh/đi lại dễ bị chặn, cần cát cứu mới nói gỡ.",
    trietOnMenh=True, severity="ref", source="QNB")

# ========== VÒNG TRÀNG SINH (TRÊN MỆNH) ==========
# VTL: vòng không phải tinh đẩu; luận trong ngũ hành / cường cung.
# QNB: Mệnh cư Sinh Vượng định phú quý; Đế Vượng = vượng cung vòng tràng sinh; Bại Tuyệt + Không Vong hung.
add("MENH-VTS-01", "174/463 + 184/463",
    "Mệnh an ở Sinh–Vượng (Tràng Sinh / Đế Vượng): cường cung, sách nghiêng phú quý nếu không lạc Không Vong và có cát phù.",
    trangSinh=["Tràng Sinh", "Đế Vượng"], severity="info", source="QNB")
add("MENH-VTS-02", "174/463 + 193/463",
    "Mệnh an Quan Đới / Lâm Quan: khí trưởng thành, cửa danh dễ mở hơn các cung suy tuyệt — vẫn phải có chính tinh và cát chứng.",
    trangSinh=["Quan Đới", "Lâm Quan"], severity="info", source="QNB")
add("MENH-VTS-03", "164/463 + 200/463",
    "Mệnh an Mộc Dục / Suy: gần bại địa — phát dễ thành hoa sớm tàn nếu thiếu chế hóa và cát cứu.",
    trangSinh=["Mộc Dục", "Suy"], severity="hung", source="QNB")
add("MENH-VTS-04", "164/463 + 280/463",
    "Mệnh an Bệnh / Tử / Mộ / Tuyệt: hình sát bại tuyệt — hung nếu thiếu cát miếu; có cát miếu vẫn chỉ là cầm cự, không nói suông hanh thông.",
    trangSinh=["Bệnh", "Tử", "Mộ", "Tuyệt"], severity="hung", source="QNB")
add("MENH-VTS-05", "164/463",
    "Mệnh an Thai / Dưỡng: khí đầu thai, lực còn non — luận chậm chín hơn Sinh Vượng; cần cát nâng mới nói đắc thế.",
    trangSinh=["Thai", "Dưỡng"], severity="ref", source="QNB")
add("MENH-VTS-06", "4/463",
    "Tham Lang đồng cung Tràng Sinh: sách cho thọ cách (thọ như Bành Tổ) — chỉ khi đúng Tràng Sinh trên Mệnh.",
    trangSinh="Tràng Sinh", anyStars=["Tham Lang"], severity="info", source="QNB")
add("MENH-VTS-07", "88/170 + 4/463",
    "Thiên Mã hội Tràng Sinh trên khung Mệnh/TPTC: dịch mã gặp đất sinh — động mà có chỗ dựa, hơn Mã lạc Không Vong.",
    trangSinh="Tràng Sinh", anyStars=["Thiên Mã"], severity="info", source="VTL+QNB")
add("MENH-VTS-08", "174/463 + 170/463",
    "Mệnh Sinh/Vượng nhưng đang Tuần/Triệt: sách vẫn lấy Không Vong làm then — đắc thất phải xem lại, không kết phú quý cứng.",
    anyVoidOnMenh=True, trangSinh=["Tràng Sinh", "Đế Vượng"], severity="hung", source="QNB")
add("MENH-VTS-09", "200/463 + 280/463",
    "Mệnh Bại/Tuyệt lại thêm Tuần/Triệt: hình sát bại tuyệt chồng Không Vong — cục nặng, chỉ còn nói gỡ nếu có nhiều cát miếu thực sự.",
    anyVoidOnMenh=True, trangSinh=["Mộc Dục", "Suy", "Bệnh", "Tử", "Mộ", "Tuyệt"],
    severity="hung", source="QNB")

# ========== ĐẮC / HÃM ==========
add("MENH-DH-01", "63-64/170 + 174/463",
    "Trước mọi cách cục: đọc đắc/hãm chính tinh thủ Mệnh. Miếu–vượng khác hãm–bình; Không Vong càng làm đắc thất thành then.",
    severity="ref", source="VTL+QNB")
add("MENH-DH-02", "174/463 + 184/463",
    "Chính tinh thủ Mệnh đang miếu/vượng: lực thuận mở — chỉ vững khi không bị Tuần/Triệt án ngữ và không bị sát giáp/chiếu phá nặng.",
    requireMieuVuong=True, severity="info", source="QNB")
add("MENH-DH-03", "164/463 + 170/463",
    "Chính tinh thủ Mệnh đang hãm/bình: mặt khó lộ trước; cát cứu và chế hóa mới được nói gỡ, không kết phúc từ tên sao suông.",
    requireHam=True, severity="hung", source="VTL+QNB")

# ========== VÔ CHÍNH DIỆU ==========
add("MENH-VCD-01", "459/463",
    "Mệnh vô chính diệu: nhị tính diên sinh — dễ mang hai họ/hai hệ, rời nhà, ở rể, hoặc sinh nơi kế/lẻ; không đọc như Mệnh có chính tinh thủ.",
    voChinhDieu=True, severity="hung", source="QNB")
add("MENH-VCD-02", "64/170 + 459/463",
    "Mệnh trống chính tinh thì mượn chính tinh Thiên Di (đối cung) mà luận, lực yếu hơn thủ; vẫn phải đối chiếu đắc/hãm sao mượn.",
    voChinhDieu=True, severity="ref", source="VTL+QNB")
add("MENH-VCD-03", "456/463",
    "Thân/Mệnh vô chính mà tam phương có Tử Vi–Thiên Phủ–Thiên Tướng hội: sách vẫn cho cửa cát, đỡ hơn VCD trống hội.",
    voChinhDieu=True,
    anyStarsTptc=["Tử Vi", "Thiên Phủ", "Thiên Tướng"],
    severity="info", source="QNB")
add("MENH-VCD-04", "118/170",
    "Nữ mệnh vô chính lại gặp sát thủ/chiếu: suốt đời ly khắc nặng — sách không nói nhẹ.",
    gender="Nữ", voChinhDieu=True,
    anyStarsTptc=["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"],
    severity="hung", source="VTL")
add("MENH-VCD-05", "118/170",
    "Nữ mệnh vô chính diệu: đáng chê hơn Mệnh có chính; duyên–phu dễ nghiêng tiểu/lệch chính thất nếu khung Phu cũng xấu.",
    gender="Nữ", voChinhDieu=True, severity="hung", source="VTL")
add("MENH-VCD-06", "459/463 + 293/463",
    "Mệnh vô chính lại đóng Tuần/Triệt (Không Vong): trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC, không kết cứng một chiều.",
    voChinhDieu=True, anyVoidOnMenh=True, severity="hung", source="QNB")

# ========== CUNG GIÁP MỆNH ==========
add("MENH-GIAP-01", "456/463",
    "Tả Phụ–Hữu Bật giáp Mệnh: quý cách — hai bên kẹp Mệnh là bệ đỡ lớn.",
    giapSplitPairs=[["Tả Phù"], ["Hữu Bật"]], severity="info", source="QNB")
add("MENH-GIAP-02", "455/463",
    "Khôi–Việt giáp Mệnh: kỳ cách — danh vị dễ mở nếu không bị sát phá kèm.",
    giapSplitPairs=[["Thiên Khôi"], ["Thiên Việt"]], severity="info", source="QNB")
add("MENH-GIAP-03", "454/463",
    "Xương–Khúc giáp Mệnh: cực kỳ đặc sắc — văn khí/tên tuổi được nâng.",
    giapSplitPairs=[["Văn Xương"], ["Văn Khúc"]], severity="info", source="QNB")
add("MENH-GIAP-04", "275/463 + 454/463",
    "Nhật–Nguyệt giáp Mệnh: quý/phú then — có cát thêm thì không quyền cũng dễ giàu.",
    giapSplitPairs=[["Thái Dương"], ["Thái Âm"]], severity="info", source="QNB")
add("MENH-GIAP-05", "454/463",
    "Tử–Phủ giáp Mệnh: quý cách — khí đế phủ kẹp ngoài ô Mệnh.",
    giapSplitPairs=[["Tử Vi"], ["Thiên Phủ"]], severity="info", source="QNB")
add("MENH-GIAP-06", "458/463",
    "Khoa–Quyền–Lộc hội/giáp Mệnh: phú quý song toàn nếu không bị sát tụ làm hư danh.",
    giapAnyStars=["Hóa Khoa", "Hóa Quyền", "Hóa Lộc"], severity="info", source="QNB")
add("MENH-GIAP-07", "459/463",
    "Kiếp–Không giáp Mệnh: bại cục — cô độc, nghèo khổ, dễ hình thương khi hạn tới chỗ giáp.",
    giapSplitPairs=[["Địa Kiếp"], ["Địa Không"]], severity="hung", source="QNB")
add("MENH-GIAP-08", "455/463",
    "Hỏa–Linh giáp Mệnh: bại cục — lửa kẹp ngoài, việc dễ đứt đoạn/bạo phát bạo tàn.",
    giapSplitPairs=[["Hỏa Tinh"], ["Linh Tinh"]], severity="hung", source="QNB")
add("MENH-GIAP-09", "455/463",
    "Kình–Đà giáp mà Mệnh có Hóa Kỵ: bại cục — sát ngoài + kỵ trong, không nói nhẹ.",
    giapSplitPairs=[["Kình Dương"], ["Đà La"]], anyStars=["Hóa Kỵ"],
    severity="hung", source="QNB")
add("MENH-GIAP-10", "459/463",
    "Có sát thuộc hệ Kình–Đà / Hỏa–Linh / Kiếp–Không đóng ở cung giáp Mệnh: khí bại từ ngoài kẹp vào — phải đọc cùng cát giáp nếu có; hung nhiều thì cát cũng tàng hung.",
    giapAnyStars=["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"],
    severity="hung", source="QNB")
add("MENH-GIAP-11", "119/170",
    "Phú nôm: giáp Nhật / giáp Nguyệt / giáp Tả / giáp Hữu — cửa quý nhân vui vầy; thiếu các giáp cát này thì đừng tự tô quý.",
    giapAnyStars=["Thái Dương", "Thái Âm", "Tả Phù", "Hữu Bật"],
    severity="ref", source="VTL")

# ========== THÂN ĐỒNG MỆNH ==========
add("MENH-THAN-01", "64/170",
    "Thân đồng cung Mệnh: tốt tăng tốt, xấu tăng xấu — thể–dụng một chỗ, không tách được.",
    thanDong=True, severity="ref", source="VTL")
add("MENH-THAN-02", "64/170",
    "Mệnh là thể, Thân là dụng. Đồng cung mà cát tụ: thể dụng cùng hay. Đồng cung mà sát tụ: thể dụng cùng đổ.",
    thanDong=True, severity="ref", source="VTL")
add("MENH-THAN-03", "64/170 + 456/463",
    "Thân–Mệnh đồng cung có Tả/Hữu hoặc Khoa–Quyền–Lộc: phúc dễ dày hơn Mệnh đơn cát.",
    thanDong=True,
    anyStars=["Tả Phù", "Hữu Bật", "Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Lộc Tồn"],
    severity="info", source="VTL+QNB")
add("MENH-THAN-04", "64/170",
    "Thân–Mệnh đồng cung lại vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu bị nhân đôi — không được nói giảm.",
    thanDong=True,
    anyStars=["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"],
    severity="hung", source="VTL")

# ========== NHÂN CUNG (VTL) ==========
add("MENH-NC-01", "63/170",
    "Có chính tinh thủ Mệnh đang đóng nhân cung (bảng VTL): khả năng tốt giảm mạnh, dễ thành tính kỳ quặc/hỏng việc — bóng thất võ thất nghiệp.",
    anyNhanCung=True, severity="hung", source="VTL")
add("MENH-NC-02", "63/170",
    "Vũ Khúc tại Thân là nhân cung: khí võ tài bị kẹt kiểu nhàn/thất — đừng luận như Vũ miếu.",
    nhanCungStars=["Vũ Khúc"], severity="hung", source="VTL")
add("MENH-NC-03", "63/170",
    "Thiên Tướng tại Thìn/Tuất là nhân cung: tướng khí bị giảm lực trên Mệnh.",
    nhanCungStars=["Thiên Tướng"], severity="hung", source="VTL")
add("MENH-NC-04", "63/170",
    "Thất Sát tại Thìn/Hợi là nhân cung: sát khí lệch sang nhàn/thất, không còn thế anh hùng đất miếu.",
    nhanCungStars=["Thất Sát"], severity="hung", source="VTL")
add("MENH-NC-05", "63/170",
    "Thiên Lương/Thiên Cơ tại Tỵ là nhân cung: cơ–lương mất phần thanh quý vốn có.",
    nhanCungStars=["Thiên Lương", "Thiên Cơ"], severity="hung", source="VTL")
add("MENH-NC-06", "63/170",
    "Phá Quân tại Tỵ/Thân là nhân cung: phá khí thành kiểu thất nghiệp hơn phá cách hữu dụng.",
    nhanCungStars=["Phá Quân"], severity="hung", source="VTL")
add("MENH-NC-07", "74/170",
    "Kình Dương đơn thủ mà lại lạc thế nhân/hãm, thêm Đà–Hỏa và Kiếp–Không: rất hung, có cửa chết đường.",
    allGroups=[["Kình Dương"], ["Đà La", "Hỏa Tinh"], ["Địa Không", "Địa Kiếp"]],
    requireHam=True, severity="hung", source="VTL")

HOA_GIAI = {
  "available": False,
  "text": "Cả Vũ Tài Lục lẫn QNB (phần Mệnh) không nêu quy trình hóa giải cụ thể. Chỉ có hướng tu tỉnh/cửa thiền trong vài cục nặng — không bịa thêm cách giải hạn.",
}

payload = {
  "SOURCE": SOURCE,
  "MENH_RULES": rules,
  "HOA_GIAI": HOA_GIAI,
  "COVERAGE": {
    "status": "complete-menh-static",
    "chinh_tinh_nam": True,
    "chinh_tinh_nu": True,
    "phu_then": True,
    "tam_phuong_tu_chinh": True,
    "hoa_loc_ma_khoi_viet_thai_tue": True,
    "qnb_chi_hop_pha": True,
    "qnb_pha_kich_hoat_sao": True,
    "qnb_that_ham_then": True,
    "qnb_dinh_cuc_menh": True,
    "phu_nom_then": True,
    "tuan_triet_khong_vong": True,
    "vong_trang_sinh": True,
    "dac_ham": True,
    "vo_chinh_dieu": True,
    "cung_giap_menh": True,
    "than_dong_menh": True,
    "nhan_cung_vtl": True,
    "excluded": [
      "Chương vận hạn / đại tiểu hạn chi tiết (sách tách riêng khỏi luận Mệnh gốc)",
      "Case study nhân vật minh họa cuối chương nữ mệnh (không phải rule)",
      "Luận ngũ hành sâu kiểu Tử Bình (VTL nói thất truyền trong Tử Vi)",
      "Bảng nhân cung đầy đủ mọi chính tinh (VTL ghi thất lạc một phần)",
    ],
    "note": "100% luận Mệnh tĩnh từ 2 PDF: sao + TPTC + Tuần/Triệt + Tràng Sinh + đắc/hãm + VCD + giáp + Thân đồng + nhân cung. Không gồm vận hạn.",
  },
}

js = f"""/* =========================================================
   CUNG MỆNH — RULE TỔNG HỢP ĐỦ 2 PDF
   - Vũ Tài Lục: Nam/Nữ Mệnh + chủ tinh then
   - Quách Ngọc Bội: ca quyết chi + thất hãm then
   Viết lại theo ý sách, không trích nguyên câu.
========================================================= */

(() => {{
  "use strict";

  window.MenhVtlSynthRules = {json.dumps(payload, ensure_ascii=False, indent=2)};

}})();
"""

out = Path(r"D:\Tuvi\knowledge\menh-vtl-synth-rules.js")
out.write_text(js, encoding="utf-8")
print("rules", len(rules))
print("wrote", out, "bytes", out.stat().st_size)
